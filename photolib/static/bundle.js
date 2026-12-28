var io = Array.isArray, Mu = Array.prototype.indexOf, Ks = Array.prototype.includes, co = Array.from, Eu = Object.defineProperty, Aa = Object.getOwnPropertyDescriptor, Tu = Object.getOwnPropertyDescriptors, $i = Object.prototype, Au = Array.prototype, pl = Object.getPrototypeOf, ql = Object.isExtensible;
function Ru(e) {
  return typeof e == "function";
}
const Tt = () => {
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
function la(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const mn = 2, Oa = 4, uo = 8, tc = 1 << 24, Vn = 16, Qn = 32, Nr = 64, Uo = 128, Jn = 512, un = 1024, dn = 2048, lr = 4096, Rn = 8192, Bn = 16384, va = 32768, Ko = 1 << 25, Ir = 65536, Ws = 1 << 17, zu = 1 << 18, Ba = 1 << 19, Cu = 1 << 20, pr = 1 << 25, fa = 65536, Gs = 1 << 21, Ra = 1 << 22, Ur = 1 << 23, ia = Symbol("$state"), Ou = Symbol("legacy props"), Lu = Symbol(""), nc = Symbol("attributes"), Wo = Symbol("class"), Go = Symbol("style"), Xo = Symbol("text"), Fs = Symbol("form reset"), ms = new class extends Error {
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
const Gu = 1, Xu = 2, ac = 4, Vu = 8, Zu = 16, Ju = 1, Qu = 4, $u = 8, ed = 16, td = 1, nd = 2, rd = 4, sc = 1, ad = 2, cn = Symbol("uninitialized"), sd = "http://www.w3.org/1999/xhtml";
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
  return js(e, /* @__PURE__ */ new Map(), "", ud, null, r);
}
function js(e, t, r, a, s = null, o = !1) {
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
    if (io(e)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(e.length)
      );
      t.set(e, i), s !== null && t.set(s, i);
      for (var c = 0; c < e.length; c += 1) {
        var d = e[c];
        c in e && (i[c] = js(d, t, r, a, null, o));
      }
      return i;
    }
    if (pl(e) === $i) {
      i = {}, t.set(e, i), s !== null && t.set(s, i);
      for (var u of Object.keys(e))
        i[u] = js(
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
      return js(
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
function La(e) {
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
      xt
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
      Tc(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, _n = t.p, e ?? /** @type {T} */
  {};
}
function ic() {
  return !0;
}
let sa = [];
function cc() {
  var e = sa;
  sa = [], Pu(e);
}
function ar(e) {
  if (sa.length === 0 && !us) {
    var t = sa;
    queueMicrotask(() => {
      t === sa && cc();
    });
  }
  sa.push(e);
}
function dd() {
  for (; sa.length > 0; )
    cc();
}
function uc(e) {
  var t = xt;
  if (t === null)
    return Et.f |= Ur, e;
  if ((t.f & va) === 0 && (t.f & Oa) === 0)
    throw e;
  Yr(e, t);
}
function Yr(e, t) {
  if (!(t !== null && (t.f & Bn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Uo) !== 0) {
        if ((t.f & va) === 0)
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
function en(e, t) {
  e.f = e.f & fd | t;
}
function bl(e) {
  (e.f & Jn) !== 0 || e.deps === null ? en(e, un) : en(e, lr);
}
function dc(e) {
  if (e !== null)
    for (const t of e)
      (t.f & mn) === 0 || (t.f & fa) === 0 || (t.f ^= fa, dc(
        /** @type {Derived} */
        t.deps
      ));
}
function fc(e, t, r) {
  (e.f & dn) !== 0 ? t.add(e) : (e.f & lr) !== 0 && r.add(e), dc(e.deps), en(e, un);
}
let Cs = !1;
function hd(e) {
  var t = Cs;
  try {
    return Cs = !1, [e(), Cs];
  } finally {
    Cs = t;
  }
}
function hc(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, ar(() => {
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
            t[Fs]?.();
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
  ws(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function _r(e) {
  var t = Et, r = xt;
  $n(null), br(null);
  try {
    return e();
  } finally {
    $n(t), br(r);
  }
}
function pd(e, t, r, a = r) {
  e.addEventListener(t, () => _r(r));
  const s = (
    /** @type {any} */
    e[Fs]
  );
  s ? e[Fs] = () => {
    s(), a(!0);
  } : e[Fs] = () => a(!0), vd();
}
function vc(e) {
  let t = 0, r = ha(0), a;
  return () => {
    xl() && (n(r), fo(() => (t === 0 && (a = an(() => e(() => ds(r)))), t += 1, () => {
      ar(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, ds(r));
      });
    })));
  };
}
var md = Ir | Ba;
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
  #b = vc(() => (this.#d = ha(this.#g), () => {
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
      l.b = this, l.f |= Uo, a(o);
    }, this.parent = /** @type {Effect} */
    xt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ha(() => {
      this.#h();
    }, md);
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
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    ar(s), r && (this.#i = Gn(() => {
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
      r = !0, a && Wu(), this.#i !== null && ua(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Yr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#r = Gn(() => t(this.#e)), ar(() => {
      var r = this.#s = document.createDocumentFragment(), a = Cr();
      r.append(a), this.#o = this.#v(() => Gn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ua(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Gn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Sl(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Gn(() => r(this.#e));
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
    var r = xt, a = Et, s = _n;
    br(this.#a), $n(this.#a), La(this.#a.ctx);
    try {
      return Kr.ensure(), t();
    } catch (o) {
      return uc(o), null;
    } finally {
      br(r), $n(a), La(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && ua(this.#r, () => {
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
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, ar(() => {
      this.#u = !1, this.#d && Na(this.#d, this.#g);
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
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Gn(() => {
            var i = (
              /** @type {Effect} */
              xt
            );
            i.b = this, i.f |= Uo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Yr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    ar(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Yr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Yr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function wd(e, t, r, a) {
  const s = hs;
  var o = e.filter((v) => !v.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    xt
  ), c = yd(), d = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((v) => v.promise)) : null;
  function u(v) {
    if ((i.f & Bn) === 0) {
      c();
      try {
        a([...l, ...v]);
      } catch (w) {
        Yr(w, i);
      }
      Xs();
    }
  }
  var f = gc();
  if (r.length === 0) {
    d.then(() => u([])).finally(f);
    return;
  }
  function h() {
    Promise.all(r.map((v) => /* @__PURE__ */ xd(v))).then(u).catch((v) => Yr(v, i)).finally(f);
  }
  d ? d.then(() => {
    c(), h(), Xs();
  }) : h();
}
function yd() {
  var e = (
    /** @type {Effect} */
    xt
  ), t = Et, r = _n, a = (
    /** @type {Batch} */
    yt
  );
  return function(o = !0) {
    br(e), $n(t), La(r), o && (e.f & Bn) === 0 && (a?.activate(), a?.apply());
  };
}
function Xs(e = !0) {
  br(null), $n(null), La(null), e && yt?.deactivate();
}
function gc() {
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
function hs(e) {
  var t = mn | dn;
  return xt !== null && (xt.f |= Ba), {
    ctx: _n,
    deps: null,
    effects: null,
    equals: oc,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      cn
    ),
    wv: 0,
    parent: xt,
    ac: null
  };
}
const ss = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function xd(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    xt
  );
  a === null && Iu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ha(
    /** @type {V} */
    cn
  ), l = !Et, i = /* @__PURE__ */ new Set();
  return Fd(() => {
    var c = (
      /** @type {Effect} */
      xt
    ), d = ec();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (v) => {
        v !== ms && d.reject(v);
      }).finally(Xs);
    } catch (v) {
      d.reject(v), Xs();
    }
    var u = (
      /** @type {Batch} */
      yt
    );
    if (l) {
      if ((c.f & va) !== 0)
        var f = gc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        u.async_deriveds.get(c)?.reject(ss);
      else
        for (const v of i.values())
          v.reject(ss);
      i.add(d), u.async_deriveds.set(c, d);
    }
    const h = (v, w = void 0) => {
      f?.(), i.delete(d), w !== ss && (u.activate(), w ? (o.f |= Ur, Na(o, w)) : ((o.f & Ur) !== 0 && (o.f ^= Ur), Na(o, v)), u.deactivate());
    };
    d.promise.then(h, (v) => h(null, v || "unknown"));
  }), ws(() => {
    for (const c of i)
      c.reject(ss);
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
function F(e) {
  const t = /* @__PURE__ */ hs(e);
  return Cc(t), t;
}
// @__NO_SIDE_EFFECTS__
function bs(e) {
  const t = /* @__PURE__ */ hs(e);
  return t.equals = lc, t;
}
function kd(e) {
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
function _l(e) {
  var t, r = xt, a = e.parent;
  if (!Dr && a !== null && e.v !== cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Bn | Rn)) !== 0)
    return od(), e.v;
  br(a);
  try {
    e.f &= ~fa, kd(e), t = Ic(e);
  } finally {
    br(r);
  }
  return t;
}
function pc(e) {
  var t = _l(e);
  if (!e.equals(t) && (e.wv = Lc(), (!yt?.is_fork || e.deps === null) && (yt !== null ? (yt.capture(e, t, !0), Vo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    en(e, un);
    return;
  }
  Dr || (sr !== null ? (xl() || yt?.is_fork) && sr.set(e, t) : bl(e));
}
function Sd(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && _r(() => {
        t.ac.abort(ms), t.ac = null;
      }), t.fn !== null && (t.teardown = Tt), vs(t, 0), kl(t));
}
function mc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ia(t);
}
let ko = null, ya = null, yt = null, Vo = null, sr = null, Zo = null, us = !1, So = !1, Ea = null, Bs = null;
var Ul = 0;
let Md = 1;
class Kr {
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
    ya === null ? ko = ya = this : (ya.#t = this, this.#n = ya), ya = this;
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
        en(s, dn), r(s);
      for (s of a.m)
        en(s, lr), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Ul++ > 1e3 && (this.#v(), Td());
    for (const c of this.#c)
      this.#u.delete(c), en(c, dn), this.schedule(c);
    for (const c of this.#u)
      en(c, lr), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Ea = [], a = [], s = Bs = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (d) {
        throw wc(c), this.#b() || this.discard(), d;
      }
    if (yt = null, s.length > 0) {
      var o = Kr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ea = null, Bs = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [c, d] of this.#f)
        _c(c, d);
      s.length > 0 && /** @type {unknown} */
      yt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Vo = this, Kl(a), Kl(r), Vo = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      yt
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
    t.f ^= un;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Qn | Nr)) !== 0, i = l && (o & un) !== 0, c = i || (o & Rn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= un : (o & Oa) !== 0 ? r.push(s) : ys(s) && ((o & Vn) !== 0 && this.#u.add(s), Ia(s));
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
      if (s !== null && !((a.f & mn) !== 0 && (a.f & (dn | lr)) === 0))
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
            o & (Ra | Vn) && !this.async_deriveds.has(l) && (this.#u.delete(l), en(l, dn), this.schedule(l));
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
    t.v !== cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Ur) === 0 && (this.current.set(t, [r, a]), sr?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    yt = this;
  }
  deactivate() {
    yt = null, sr = null;
  }
  flush() {
    try {
      So = !0, yt = this, this.#m();
    } finally {
      Ul = 0, Zo = null, Ea = null, Bs = null, So = !1, yt = null, sr = null, ca.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(ss);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let f = ko; f !== null; f = f.#t) {
      var t = f.id < this.id, r = [];
      for (const [h, [v, w]] of this.current) {
        if (f.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            f.current.get(h)[0]
          );
          if (t && v !== a)
            f.current.set(h, [v, w]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, v] of this.async_deriveds) {
          const w = f.async_deriveds.get(h);
          w && v.promise.then(w.resolve).catch(w.reject);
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
                (v.f & (Vn | Ra)) !== 0 ? f.schedule(v) : f.#h([v]);
              });
          f.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            bc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var d = [...f.current].filter(([h, v]) => {
            const w = this.current.get(h);
            return w ? w[0] !== v[0] || w[1] !== v[1] : !0;
          }).map(([h]) => h);
          if (d.length > 0)
            for (const h of this.#g)
              (h.f & (Bn | Rn | Ws)) === 0 && wl(h, d, i) && ((h.f & (Ra | Vn)) !== 0 ? (en(h, dn), f.schedule(h)) : f.#c.add(h));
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
    this.#d || (this.#d = !0, ar(() => {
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
    if (yt === null) {
      const t = yt = new Kr();
      !So && !us && ar(() => {
        t.#e || t.flush();
      });
    }
    return yt;
  }
  apply() {
    {
      sr = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Zo = t, t.b?.is_pending && (t.f & (Oa | uo | tc)) !== 0 && (t.f & va) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Ea !== null && r === xt && (Et === null || (Et.f & mn) === 0))
        return;
      if ((a & (Nr | Qn)) !== 0) {
        if ((a & un) === 0)
          return;
        r.f ^= un;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? ko = r : t.#t = r, r === null ? ya = t : r.#n = t, this.linked = !1;
    }
  }
}
function Ed(e) {
  var t = us;
  us = !0;
  try {
    for (var r; ; ) {
      if (dd(), yt === null)
        return (
          /** @type {T} */
          r
        );
      yt.flush();
    }
  } finally {
    us = t;
  }
}
function Td() {
  try {
    qu();
  } catch (e) {
    Yr(e, Zo);
  }
}
let Er = null;
function Kl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Bn | Rn)) === 0 && ys(a) && (Er = /* @__PURE__ */ new Set(), Ia(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Rc(a), Er?.size > 0)) {
        ca.clear();
        for (const s of Er) {
          if ((s.f & (Bn | Rn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Er.has(l) && (Er.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Bn | Rn)) === 0 && Ia(c);
          }
        }
        Er.clear();
      }
    }
    Er = null;
  }
}
function bc(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & mn) !== 0 ? bc(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Ra | Vn)) !== 0 && (o & dn) === 0 && wl(s, t, a) && (en(s, dn), yl(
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
      if (Ks.call(t, s))
        return !0;
      if ((s.f & mn) !== 0 && wl(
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
  yt.schedule(e);
}
function _c(e, t) {
  if (!((e.f & Qn) !== 0 && (e.f & un) !== 0)) {
    (e.f & dn) !== 0 ? t.d.push(e) : (e.f & lr) !== 0 && t.m.push(e), en(e, un);
    for (var r = e.first; r !== null; )
      _c(r, t), r = r.next;
  }
}
function wc(e) {
  en(e, un);
  for (var t = e.first; t !== null; )
    wc(t), t = t.next;
}
let Vs = /* @__PURE__ */ new Set();
const ca = /* @__PURE__ */ new Map();
let yc = !1;
function ha(e, t) {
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
function se(e, t) {
  const r = ha(e);
  return Cc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ad(e, t = !1, r = !0) {
  const a = ha(e);
  return t || (a.equals = lc), a;
}
function y(e, t, r = !1) {
  Et !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!or || (Et.f & Ws) !== 0) && ic() && (Et.f & (mn | Vn | Ra | Ws)) !== 0 && (mr === null || !mr.has(e)) && Ku();
  let a = r ? zt(t) : t;
  return Na(e, a, Bs);
}
function Na(e, t, r = null) {
  if (!e.equals(t)) {
    ca.set(e, Dr ? t : e.v);
    var a = Kr.ensure();
    if (a.capture(e, t), (e.f & mn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & dn) !== 0 && _l(s), sr === null && bl(s);
    }
    e.wv = Lc(), xc(e, dn, r), xt !== null && (xt.f & un) !== 0 && (xt.f & (Qn | Nr)) === 0 && (Kn === null ? qd([e]) : Kn.push(e)), !a.is_fork && Vs.size > 0 && !yc && Rd();
  }
  return t;
}
function Rd() {
  yc = !1;
  for (const e of Vs) {
    (e.f & un) !== 0 && en(e, lr);
    let t;
    try {
      t = ys(e);
    } catch {
      t = !0;
    }
    t && Ia(e);
  }
  Vs.clear();
}
function Pd(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function ds(e) {
  y(e, e.v + 1);
}
function xc(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & dn) === 0;
      if (c && en(l, t), (i & Ws) !== 0)
        Vs.add(
          /** @type {Effect} */
          l
        );
      else if ((i & mn) !== 0) {
        var d = (
          /** @type {Derived} */
          l
        );
        sr?.delete(d), (i & fa) === 0 && (i & Jn && (xt === null || (xt.f & Gs) === 0) && (l.f |= fa), xc(d, lr, r));
      } else if (c) {
        var u = (
          /** @type {Effect} */
          l
        );
        (i & Vn) !== 0 && Er !== null && Er.add(u), r !== null ? r.push(u) : yl(u);
      }
    }
}
function zt(e) {
  if (typeof e != "object" || e === null || ia in e)
    return e;
  const t = pl(e);
  if (t !== $i && t !== Au)
    return e;
  var r = /* @__PURE__ */ new Map(), a = io(e), s = /* @__PURE__ */ se(0), o = da, l = (i) => {
    if (da === o)
      return i();
    var c = Et, d = da;
    $n(null), Xl(o);
    var u = i();
    return $n(c), Xl(d), u;
  };
  return a && r.set("length", /* @__PURE__ */ se(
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
          var f = /* @__PURE__ */ se(d.value);
          return r.set(c, f), f;
        }) : y(u, d.value, !0), !0;
      },
      deleteProperty(i, c) {
        var d = r.get(c);
        if (d === void 0) {
          if (c in i) {
            const u = l(() => /* @__PURE__ */ se(cn));
            r.set(c, u), ds(s);
          }
        } else
          y(d, cn), ds(s);
        return !0;
      },
      get(i, c, d) {
        if (c === ia)
          return e;
        var u = r.get(c), f = c in i;
        if (u === void 0 && (!f || Aa(i, c)?.writable) && (u = l(() => {
          var v = zt(f ? i[c] : cn), w = /* @__PURE__ */ se(v);
          return w;
        }), r.set(c, u)), u !== void 0) {
          var h = n(u);
          return h === cn ? void 0 : h;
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
          if (f !== void 0 && h !== cn)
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
        if (c === ia)
          return !0;
        var d = r.get(c), u = d !== void 0 && d.v !== cn || Reflect.has(i, c);
        if (d !== void 0 || xt !== null && (!u || Aa(i, c)?.writable)) {
          d === void 0 && (d = l(() => {
            var h = u ? zt(i[c]) : cn, v = /* @__PURE__ */ se(h);
            return v;
          }), r.set(c, d));
          var f = n(d);
          if (f === cn)
            return !1;
        }
        return u;
      },
      set(i, c, d, u) {
        var f = r.get(c), h = c in i;
        if (a && c === "length")
          for (var v = d; v < /** @type {Source<number>} */
          f.v; v += 1) {
            var w = r.get(v + "");
            w !== void 0 ? y(w, cn) : v in i && (w = l(() => /* @__PURE__ */ se(cn)), r.set(v + "", w));
          }
        if (f === void 0)
          (!h || Aa(i, c)?.writable) && (f = l(() => /* @__PURE__ */ se(void 0)), y(f, zt(d)), r.set(c, f));
        else {
          h = f.v !== cn;
          var m = l(() => zt(d));
          y(f, m);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(u, d), !h) {
          if (a && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= x.v && y(x, k + 1);
          }
          ds(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((f) => {
          var h = r.get(f);
          return h === void 0 || h.v !== cn;
        });
        for (var [d, u] of r)
          u.v !== cn && !(d in i) && c.push(d);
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
    if (e !== null && typeof e == "object" && ia in e)
      return e[ia];
  } catch {
  }
  return e;
}
function zd(e, t) {
  return Object.is(Wl(e), Wl(t));
}
var fn, kc, Sc, Mc;
function Cd() {
  if (fn === void 0) {
    fn = window, kc = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Sc = Aa(t, "firstChild").get, Mc = Aa(t, "nextSibling").get, ql(e) && (e[Wo] = void 0, e[nc] = null, e[Go] = void 0, e.__e = void 0), ql(r) && (r[Xo] = void 0);
  }
}
function Cr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Tr(e) {
  return (
    /** @type {TemplateNode | null} */
    Sc.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function _s(e) {
  return (
    /** @type {TemplateNode | null} */
    Mc.call(e)
  );
}
function g(e, t) {
  return /* @__PURE__ */ Tr(e);
}
function Qe(e, t = !1) {
  {
    var r = /* @__PURE__ */ Tr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ _s(r) : r;
  }
}
function b(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ _s(a);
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
  xt === null && (Et === null && Bu(), ju()), Dr && Fu();
}
function Id(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Fr(e, t) {
  var r = xt;
  r !== null && (r.f & Rn) !== 0 && (e |= Rn);
  var a = {
    ctx: _n,
    deps: null,
    nodes: null,
    f: e | dn | Jn,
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
  if ((e & Oa) !== 0)
    Ea !== null ? Ea.push(a) : Kr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ia(a);
    } catch (l) {
      throw In(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ba) === 0 && (s = s.first, (e & Vn) !== 0 && (e & Ir) !== 0 && s !== null && (s.f |= Ir));
  }
  if (s !== null && (s.parent = r, r !== null && Id(s, r), Et !== null && (Et.f & mn) !== 0 && (e & Nr) === 0)) {
    var o = (
      /** @type {Derived} */
      Et
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function xl() {
  return Et !== null && !or;
}
function ws(e) {
  const t = Fr(uo, null);
  return en(t, un), t.teardown = e, t;
}
function Ct(e) {
  Nd();
  var t = (
    /** @type {Effect} */
    xt.f
  ), r = !Et && (t & Qn) !== 0 && _n !== null && !_n.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      _n
    );
    (a.e ??= []).push(e);
  } else
    return Tc(e);
}
function Tc(e) {
  return Fr(Oa | Cu, e);
}
function Dd(e) {
  Kr.ensure();
  const t = Fr(Nr | Ba, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ua(t, () => {
      In(t), a(void 0);
    }) : (In(t), a(void 0));
  });
}
function qa(e) {
  return Fr(Oa, e);
}
function Fd(e) {
  return Fr(Ra | Ba, e);
}
function fo(e, t = 0) {
  return Fr(uo | t, e);
}
function q(e, t = [], r = [], a = []) {
  wd(a, t, r, (s) => {
    Fr(uo, () => {
      e(...s.map(n));
    });
  });
}
function Ha(e, t = 0) {
  var r = Fr(Vn | t, e);
  return r;
}
function Gn(e) {
  return Fr(Qn | Ba, e);
}
function Ac(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Dr, a = Et;
    Gl(!0), $n(null);
    try {
      t.call(null);
    } finally {
      Gl(r), $n(a);
    }
  }
}
function kl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && _r(() => {
      s.abort(ms);
    });
    var a = r.next;
    (r.f & Nr) !== 0 ? r.parent = null : In(r, t), r = a;
  }
}
function jd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Qn) === 0 && In(t), t = r;
  }
}
function In(e, t = !0) {
  var r = !1;
  (t || (e.f & zu) !== 0) && e.nodes !== null && e.nodes.end !== null && (Bd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Ko, kl(e, t && !r), vs(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ac(e), e.f ^= Ko, e.f |= Bn;
  var s = e.parent;
  s !== null && s.first !== null && Rc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Bd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ _s(e);
    e.remove(), e = r;
  }
}
function Rc(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ua(e, t, r = !0) {
  var a = [];
  Pc(e, a, !0);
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
function Pc(e, t, r) {
  if ((e.f & Rn) === 0) {
    e.f ^= Rn;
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
        Pc(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Zs(e) {
  zc(e, !0);
}
function zc(e, t) {
  if ((e.f & Rn) !== 0) {
    e.f ^= Rn, (e.f & un) === 0 && (en(e, dn), Kr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Ir) !== 0 || (r.f & Qn) !== 0;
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
      var s = r === a ? null : /* @__PURE__ */ _s(r);
      t.append(r), r = s;
    }
}
let qs = !1, Dr = !1;
function Gl(e) {
  Dr = e;
}
let Et = null, or = !1;
function $n(e) {
  Et = e;
}
let xt = null;
function br(e) {
  xt = e;
}
let mr = null;
function Cc(e) {
  Et !== null && (mr ??= /* @__PURE__ */ new Set()).add(e);
}
let Nn = null, jn = 0, Kn = null;
function qd(e) {
  Kn = e;
}
let Oc = 1, oa = 0, da = oa;
function Xl(e) {
  da = e;
}
function Lc() {
  return ++Oc;
}
function ys(e) {
  var t = e.f;
  if ((t & dn) !== 0)
    return !0;
  if (t & mn && (e.f &= ~fa), (t & lr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ys(
        /** @type {Derived} */
        o
      ) && pc(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Jn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    sr === null && en(e, un);
  }
  return !1;
}
function Nc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(mr !== null && mr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & mn) !== 0 ? Nc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? en(o, dn) : (o.f & un) !== 0 && en(o, lr), yl(
        /** @type {Effect} */
        o
      ));
    }
}
function Ic(e) {
  var t = Nn, r = jn, a = Kn, s = Et, o = mr, l = _n, i = or, c = da, d = e.f;
  Nn = /** @type {null | Value[]} */
  null, jn = 0, Kn = null, Et = (d & (Qn | Nr)) === 0 ? e : null, mr = null, La(e.ctx), or = !1, da = ++oa, e.ac !== null && (_r(() => {
    e.ac.abort(ms);
  }), e.ac = null);
  try {
    e.f |= Gs;
    var u = (
      /** @type {Function} */
      e.fn
    ), f = u();
    e.f |= va;
    var h = e.deps, v = yt?.is_fork;
    if (Nn !== null) {
      var w;
      if (v || vs(e, jn), h !== null && jn > 0)
        for (h.length = jn + Nn.length, w = 0; w < Nn.length; w++)
          h[jn + w] = Nn[w];
      else
        e.deps = h = Nn;
      if (xl() && (e.f & Jn) !== 0)
        for (w = jn; w < h.length; w++)
          (h[w].reactions ??= []).push(e);
    } else !v && h !== null && jn < h.length && (vs(e, jn), h.length = jn);
    if (ic() && Kn !== null && !or && h !== null && (e.f & (mn | lr | dn)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Kn.length; w++)
        Nc(
          Kn[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (oa++, s.deps !== null)
        for (let m = 0; m < r; m += 1)
          s.deps[m].rv = oa;
      if (t !== null)
        for (const m of t)
          m.rv = oa;
      Kn !== null && (a === null ? a = Kn : a.push(.../** @type {Source[]} */
      Kn));
    }
    return (e.f & Ur) !== 0 && (e.f ^= Ur), f;
  } catch (m) {
    return uc(m);
  } finally {
    e.f ^= Gs, Nn = t, jn = r, Kn = a, Et = s, mr = o, La(l), or = i, da = c;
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
  if (r === null && (t.f & mn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Nn === null || !Ks.call(Nn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Jn) !== 0 && (o.f ^= Jn, o.f &= ~fa), o.v !== cn && bl(o), o.ac !== null && _r(() => {
      o.ac.abort(ms), o.ac = null, en(o, dn);
    }), Sd(o), vs(o, 0);
  }
}
function vs(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Hd(e, r[a]);
}
function Ia(e) {
  var t = e.f;
  if ((t & Bn) === 0) {
    en(e, un);
    var r = xt, a = qs;
    xt = e, qs = (t & (Qn | Nr)) === 0;
    try {
      (t & (Vn | tc)) !== 0 ? jd(e) : kl(e), Ac(e);
      var s = Ic(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Oc;
      var o;
    } finally {
      qs = a, xt = r;
    }
  }
}
async function Wr() {
  await Promise.resolve(), Ed();
}
function n(e) {
  var t = e.f, r = (t & mn) !== 0;
  if (Et !== null && !or) {
    var a = xt !== null && (xt.f & Bn) !== 0;
    if (!a && (mr === null || !mr.has(e))) {
      var s = Et.deps;
      if ((Et.f & Gs) !== 0)
        e.rv < oa && (e.rv = oa, Nn === null && s !== null && s[jn] === e ? jn++ : Nn === null ? Nn = [e] : Nn.push(e));
      else {
        Et.deps ??= [], Ks.call(Et.deps, e) || Et.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Et] : Ks.call(o, Et) || o.push(Et);
      }
    }
  }
  if (Dr && ca.has(e))
    return ca.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Dr) {
      var i = l.v;
      return ((l.f & un) === 0 && l.reactions !== null || Fc(l)) && (i = _l(l)), ca.set(l, i), i;
    }
    var c = (l.f & Jn) === 0 && !or && Et !== null && (qs || (Et.f & Jn) !== 0), d = (l.f & va) === 0;
    ys(l) && (c && (l.f |= Jn), pc(l)), c && !d && (mc(l), Dc(l));
  }
  if (sr?.has(e))
    return sr.get(e);
  if ((e.f & Ur) !== 0)
    throw e.v;
  return e.v;
}
function Dc(e) {
  if (e.f |= Jn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & mn) !== 0 && (t.f & Jn) === 0 && (mc(
        /** @type {Derived} */
        t
      ), Dc(
        /** @type {Derived} */
        t
      ));
}
function Fc(e) {
  if (e.v === cn) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ca.has(t) || (t.f & mn) !== 0 && Fc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function an(e) {
  var t = or;
  try {
    return or = !0, e();
  } finally {
    or = t;
  }
}
const Yd = ["touchstart", "touchmove"];
function Ud(e) {
  return Yd.includes(e);
}
const os = Symbol("events"), jc = /* @__PURE__ */ new Set(), Jo = /* @__PURE__ */ new Set();
function Bc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Qo.call(t, o), !o.cancelBubble)
      return _r(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? ar(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Kd(e, t, r, a = {}) {
  var s = Bc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function jt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Bc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && ws(() => {
    t.removeEventListener(e, l, o);
  });
}
function Z(e, t, r) {
  (t[os] ??= {})[e] = r;
}
function Lt(e) {
  for (var t = 0; t < e.length; t++)
    jc.add(e[t]);
  for (var r of Jo)
    r(e);
}
let Vl = null;
function Qo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Vl = e;
  var l = 0, i = Vl === e && e[os];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[os] = t;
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
    var u = Et, f = xt;
    $n(null), br(null);
    try {
      for (var h, v = []; o !== null && o !== t; ) {
        try {
          var w = o[os]?.[a];
          w != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && w.call(o, e);
        } catch (m) {
          h ? v.push(m) : h = m;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let m of v)
          queueMicrotask(() => {
            throw m;
          });
        throw h;
      }
    } finally {
      e[os] = t, delete e.currentTarget, $n(u), br(f);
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
function Da(e, t) {
  var r = (
    /** @type {Effect} */
    xt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function R(e, t) {
  var r = (t & sc) !== 0, a = (t & ad) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = qc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Tr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || kc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Tr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Da(i, c);
    } else
      Da(l, l);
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
    var d = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Tr(d)
      ), f = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Da(u, f);
    } else
      Da(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function Dn(e, t) {
  return /* @__PURE__ */ Xd(e, t, "svg");
}
function hn(e = "") {
  {
    var t = Cr(e + "");
    return Da(t, t), t;
  }
}
function Zn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Cr();
  return e.append(t, r), Da(t, r), e;
}
function S(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let $o = !0;
function B(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Xo] ??= e.nodeValue) && (e[Xo] = r, e.nodeValue = `${r}`);
}
function Vd(e, t) {
  return Zd(e, t);
}
const Os = /* @__PURE__ */ new Map();
function Zd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Cd();
  var c = void 0, d = Dd(() => {
    var u = r ?? t.appendChild(Cr());
    bd(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (v) => {
        Rt({});
        var w = (
          /** @type {ComponentContext} */
          _n
        );
        o && (w.c = o), s && (a.$$events = s), $o = l, c = e(v, a) || {}, $o = !0, Pt();
      },
      i
    );
    var f = /* @__PURE__ */ new Set(), h = (v) => {
      for (var w = 0; w < v.length; w++) {
        var m = v[w];
        if (!f.has(m)) {
          f.add(m);
          var p = Ud(m);
          for (const A of [t, document]) {
            var x = Os.get(A);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Os.set(A, x));
            var k = x.get(m);
            k === void 0 ? (A.addEventListener(m, Qo, { passive: p }), x.set(m, 1)) : x.set(m, k + 1);
          }
        }
      }
    };
    return h(co(jc)), Jo.add(h), () => {
      for (var v of f)
        for (const p of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Os.get(p)
          ), m = (
            /** @type {number} */
            w.get(v)
          );
          --m == 0 ? (p.removeEventListener(v, Qo), w.delete(v), w.size === 0 && Os.delete(p)) : w.set(v, m);
        }
      Jo.delete(h), u !== r && u.parentNode?.removeChild(u);
    };
  });
  return Jd.set(c, d), c;
}
let Jd = /* @__PURE__ */ new WeakMap();
class ho {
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
        Zs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Zs(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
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
            var d = document.createDocumentFragment();
            Sl(l, d), d.append(Cr()), this.#t.set(o, { effect: l, fragment: d });
          } else
            In(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ua(l, i, !1)) : i();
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
    ), s = Ec();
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
function ee(e, t, r = !1) {
  var a = new ho(e), s = r ? Ir : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ha(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Qd = Symbol("NaN");
function el(e, t, r) {
  var a = new ho(e);
  Ha(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Qd), a.ensure(s, r);
  });
}
function rr(e, t) {
  return t;
}
function $d(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let f = t[i];
    ua(
      f,
      () => {
        if (o) {
          if (o.pending.delete(f), o.done.add(f), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            tl(e, co(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
    tl(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function tl(e, t, r = !0) {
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
      o.f |= pr;
      const l = document.createDocumentFragment();
      Sl(o, l);
    } else
      In(t[s], r);
  }
}
var Zl;
function mt(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & ac) !== 0;
  if (c) {
    var d = (
      /** @type {Element} */
      e
    );
    l = d.appendChild(Cr());
  }
  var u = null, f = /* @__PURE__ */ bs(() => {
    var A = r();
    return (
      /** @type {V[]} */
      io(A) ? A : A == null ? [] : co(A)
    );
  }), h, v = /* @__PURE__ */ new Map(), w = !0;
  function m(A) {
    (k.effect.f & Bn) === 0 && (k.pending.delete(A), k.fallback = u, ef(k, h, l, t, a), u !== null && (h.length === 0 ? (u.f & pr) === 0 ? Zs(u) : (u.f ^= pr, ls(u, null, l)) : ua(u, () => {
      u = null;
    })));
  }
  function p(A) {
    k.pending.delete(A);
  }
  var x = Ha(() => {
    h = /** @type {V[]} */
    n(f);
    for (var A = h.length, P = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      yt
    ), I = Ec(), Y = 0; Y < A; Y += 1) {
      var C = h[Y], O = a(C, Y), T = w ? null : i.get(O);
      T ? (T.v && Na(T.v, C), T.i && Na(T.i, Y), I && L.unskip_effect(T.e)) : (T = tf(
        i,
        w ? l : Zl ??= Cr(),
        C,
        O,
        Y,
        s,
        t,
        r
      ), w || (T.e.f |= pr), i.set(O, T)), P.add(O);
    }
    if (A === 0 && o && !u && (w ? u = Gn(() => o(l)) : (u = Gn(() => o(Zl ??= Cr())), u.f |= pr)), A > P.size && Du(), !w)
      if (v.set(L, P), I) {
        for (const [H, j] of i)
          P.has(H) || L.skip_effect(j.e);
        L.oncommit(m), L.ondiscard(p);
      } else
        m(L);
    n(f);
  }), k = { effect: x, items: i, pending: v, outrogroups: null, fallback: u };
  w = !1;
}
function ts(e) {
  for (; e !== null && (e.f & Qn) === 0; )
    e = e.next;
  return e;
}
function ef(e, t, r, a, s) {
  var o = (a & Vu) !== 0, l = t.length, i = e.items, c = ts(e.effect.first), d, u = null, f, h = [], v = [], w, m, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      w = t[x], m = s(w, x), p = /** @type {EachItem} */
      i.get(m).e, (p.f & pr) === 0 && (p.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (w = t[x], m = s(w, x), p = /** @type {EachItem} */
    i.get(m).e, e.outrogroups !== null)
      for (const T of e.outrogroups)
        T.pending.delete(p), T.done.delete(p);
    if ((p.f & Rn) !== 0 && (Zs(p), o && (p.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & pr) !== 0)
      if (p.f ^= pr, p === c)
        ls(p, null, r);
      else {
        var k = u ? u.next : c;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Br(e, u, p), Br(e, p, k), ls(p, k, r), u = p, h = [], v = [], c = ts(u.next);
        continue;
      }
    if (p !== c) {
      if (d !== void 0 && d.has(p)) {
        if (h.length < v.length) {
          var A = v[0], P;
          u = A.prev;
          var L = h[0], I = h[h.length - 1];
          for (P = 0; P < h.length; P += 1)
            ls(h[P], A, r);
          for (P = 0; P < v.length; P += 1)
            d.delete(v[P]);
          Br(e, L.prev, I.next), Br(e, u, L), Br(e, I, A), c = A, u = I, x -= 1, h = [], v = [];
        } else
          d.delete(p), ls(p, c, r), Br(e, p.prev, p.next), Br(e, p, u === null ? e.effect.first : u.next), Br(e, u, p), u = p;
        continue;
      }
      for (h = [], v = []; c !== null && c !== p; )
        (d ??= /* @__PURE__ */ new Set()).add(c), v.push(c), c = ts(c.next);
      if (c === null)
        continue;
    }
    (p.f & pr) === 0 && h.push(p), u = p, c = ts(p.next);
  }
  if (e.outrogroups !== null) {
    for (const T of e.outrogroups)
      T.pending.size === 0 && (tl(e, co(T.done)), e.outrogroups?.delete(T));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || d !== void 0) {
    var Y = [];
    if (d !== void 0)
      for (p of d)
        (p.f & Rn) === 0 && Y.push(p);
    for (; c !== null; )
      (c.f & Rn) === 0 && c !== e.fallback && Y.push(c), c = ts(c.next);
    var C = Y.length;
    if (C > 0) {
      var O = (a & ac) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < C; x += 1)
          Y[x].nodes?.a?.measure();
        for (x = 0; x < C; x += 1)
          Y[x].nodes?.a?.fix();
      }
      $d(e, Y, O);
    }
  }
  o && ar(() => {
    if (f !== void 0)
      for (p of f)
        p.nodes?.a?.apply();
  });
}
function tf(e, t, r, a, s, o, l, i) {
  var c = (l & Gu) !== 0 ? (l & Zu) === 0 ? /* @__PURE__ */ Ad(r, !1, !1) : ha(r) : null, d = (l & Xu) !== 0 ? ha(s) : null;
  return {
    v: c,
    i: d,
    e: Gn(() => (o(t, c ?? r, d ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ls(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & pr) === 0 ? (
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
function Br(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function xs(e, t, ...r) {
  var a = new ho(e);
  Ha(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Ir);
}
function nf(e, t, r) {
  var a = new ho(e);
  Ha(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Ir);
}
const rf = () => performance.now(), Ar = {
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
  const e = Ar.now();
  Ar.tasks.forEach((t) => {
    t.c(e) || (Ar.tasks.delete(t), t.f());
  }), Ar.tasks.size !== 0 && Ar.tick(Hc);
}
function af(e) {
  let t;
  return Ar.tasks.size === 0 && Ar.tick(Hc), {
    promise: new Promise((r) => {
      Ar.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Ar.tasks.delete(t);
    }
  };
}
function Ls(e, t) {
  _r(() => {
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
        const d = t()(this.element, { from: o, to: l }, r?.());
        i = Js(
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
            var w = `translate(${o.left - v.left}px, ${o.top - v.top}px)`;
            h.transform = h.transform ? `${h.transform} ${w}` : w;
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
function ir(e, t, r, a) {
  var s = (e & td) !== 0, o = (e & nd) !== 0, l = s && o, i = (e & rd) !== 0, c = l ? "both" : s ? "in" : "out", d, u = t.inert, f = t.style.overflow, h, v;
  function w() {
    return _r(() => d ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var m = {
    is_global: i,
    in() {
      if (t.inert = u, !s) {
        v?.abort(), v?.reset?.();
        return;
      }
      o || h?.abort(), h = Js(
        t,
        w(),
        v,
        1,
        () => {
          Ls(t, "introstart");
        },
        () => {
          Ls(t, "introend"), h?.abort(), h = d = void 0, t.style.overflow = f;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), d = void 0;
        return;
      }
      t.inert = !0, v = Js(
        t,
        w(),
        h,
        0,
        () => {
          Ls(t, "outrostart");
        },
        () => {
          Ls(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      h?.abort(), v?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    xt
  );
  if ((p.nodes.t ??= []).push(m), s && $o) {
    var x = i;
    if (!x) {
      for (var k = (
        /** @type {Effect | null} */
        p.parent
      ); k && (k.f & Ir) !== 0; )
        for (; (k = k.parent) && (k.f & Vn) === 0; )
          ;
      x = !k || (k.f & va) !== 0;
    }
    x && qa(() => {
      an(() => m.in());
    });
  }
}
function Js(e, t, r, a, s, o) {
  var l = a === 1;
  if (Ru(t)) {
    var i, c = !1;
    return ar(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Js(e, x, r, a, s, o);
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
  const { delay: d = 0, css: u, tick: f, easing: h = of } = t;
  var v = [];
  if (l && r === void 0 && (f && f(0, 1), u)) {
    var w = Jl(u(0, 1));
    v.push(w, w);
  }
  var m = () => 1 - a, p = e.animate(v, { duration: d, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var k = a - x, A = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), P = [];
    if (A > 0) {
      var L = !1;
      if (u)
        for (var I = Math.ceil(A / 16.666666666666668), Y = 0; Y <= I; Y += 1) {
          var C = x + k * h(Y / I), O = Jl(u(C, 1 - C));
          P.push(O), L ||= O.overflow === "hidden";
        }
      L && (e.style.overflow = "hidden"), m = () => {
        var T = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + k * h(T / A);
      }, f && af(() => {
        if (p.playState !== "running") return !1;
        var T = m();
        return f(T, 1 - T), !0;
      });
    }
    p = e.animate(P, { duration: A, fill: "forwards" }), p.onfinish = () => {
      m = () => a, f?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Tt);
    },
    deactivate: () => {
      o = Tt;
    },
    reset: () => {
      a === 0 && f?.(1, 0);
    },
    t: () => m()
  };
}
function on(e, t, r) {
  qa(() => {
    var a = an(() => t(e, r?.()) || {});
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
function vo(e) {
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
function He(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Wo]
  );
  if (l !== r || l === void 0) {
    var i = uf(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Wo] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var d = !!o[c];
      (s == null || d !== !!s[c]) && e.classList.toggle(c, d);
    }
  return o;
}
function Mo(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function It(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Go]
  );
  if (s !== t) {
    var o = df(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Go] = t;
  } else a && (Array.isArray(a) ? (Mo(e, r?.[0], a[0]), Mo(e, r?.[1], a[1], "important")) : Mo(e, r, a));
  return a;
}
function is(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!io(t))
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
function Ns(e) {
  var t = new MutationObserver(() => {
    "__value" in e && is(e, e.__value);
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
  }), ws(() => {
    t.disconnect();
  });
}
function ei(e) {
  return "__value" in e ? e.__value : e.value;
}
const ff = Symbol("is custom element"), hf = Symbol("is html"), vf = Nu ? "progress" : "PROGRESS";
function Rr(e, t) {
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
function ue(e, t, r, a) {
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
    if (o = Eo(e) ? To(o) : o, r(o), yt !== null && a.add(yt), await Wr(), o !== (o = t())) {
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
  an(t) == null && e.value && (r(Eo(e) ? To(e.value) : e.value), yt !== null && a.add(yt)), fo(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        yt
      );
      if (a.has(o))
        return;
    }
    Eo(e) && s === To(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Eo(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function To(e) {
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
function Gr(e, t, r) {
  var a = mf.observe(e, () => r(e[t]));
  qa(() => (an(() => r(e[t])), a));
}
function Ao(e, t) {
  return e === t || e?.[ia] === t;
}
function Sn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    _n.r
  ), o = (
    /** @type {Effect} */
    xt
  );
  return qa(() => {
    var l, i;
    return fo(() => {
      l = i, i = [], an(() => {
        Ao(r(...i), e) || (t(e, ...i), l && Ao(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ko; )
        c = c.parent;
      const d = () => {
        i && Ao(r(...i), e) && t(null, ...i);
      }, u = c.teardown;
      c.teardown = () => {
        d(), u?.();
      };
    };
  }), e;
}
function bf(e, t, r = t) {
  var a = e === "x", s = () => _r(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  fo(() => {
    var d = t();
    c ? c = !1 : !o && d != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, d), l = setTimeout(i, 100));
  }), qa(s), ws(() => {
    removeEventListener("scroll", s);
  });
}
function Kc(e, t) {
  gd(window, ["resize"], () => _r(() => t(window[e])));
}
function $(e, t, r, a) {
  var s = !0, o = (r & $u) !== 0, l = (r & ed) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), u = () => l && s ? (d ??= /* @__PURE__ */ hs(
    /** @type {() => V} */
    a
  ), n(d)) : (c && (c = !1, i = l ? an(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let f;
  if (o) {
    var h = ia in e || Ou in e;
    f = Aa(e, t)?.set ?? (h && t in e ? (P) => e[t] = P : void 0);
  }
  var v, w = !1;
  o ? [v, w] = hd(() => (
    /** @type {V} */
    e[t]
  )) : v = /** @type {V} */
  e[t], v === void 0 && a !== void 0 && (v = u(), f && (Hu(), f(v)));
  var m;
  if (m = () => {
    var P = (
      /** @type {V} */
      e[t]
    );
    return P === void 0 ? u() : (c = !0, P);
  }, (r & Qu) === 0)
    return m;
  if (f) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(P, L) {
        return arguments.length > 0 ? ((!L || p || w) && f(L ? m() : P), P) : m();
      })
    );
  }
  var x = !1, k = ((r & Ju) !== 0 ? hs : bs)(() => (x = !1, m()));
  o && n(k);
  var A = (
    /** @type {Effect} */
    xt
  );
  return (
    /** @type {() => V} */
    (function(P, L) {
      if (arguments.length > 0) {
        const I = L ? n(k) : o ? zt(P) : P;
        return y(k, I), x = !0, i !== void 0 && (i = I), P;
      }
      return Dr && x || (A.f & Bn) !== 0 ? k.v : n(k);
    })
  );
}
function wn(e) {
  _n === null && rc(), Ct(() => {
    const t = an(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function _f(e) {
  _n === null && rc(), wn(() => () => an(e));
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
async function gr(e, t = {}) {
  const r = await fetch(e + yf(t));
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
function ni(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Gt = {
  // --- reads
  photos: (e) => gr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => gr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => gr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => gr("/api/triage/counts", { ...ni(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => gr("/api/triage/files"),
  screen: (e, t = {}) => gr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => gr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => gr("/api/triage/page", { ...ni(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => gr("/api/triage/probe"),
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
  rebuildStatus: () => gr("/api/triage/rebuild")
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
function qn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < ri.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ri[r]}`;
}
function wt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [kf, Sf] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Or(e, t = "long") {
  return (t === "long" ? kf : Sf).format(go(e));
}
const Mf = new Intl.DateTimeFormat(void 0, { month: "long" }), Tl = new Intl.DateTimeFormat(void 0, { month: "short" }), Ef = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Gc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function go(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Tf(e) {
  return e ? { name: Tl.format(go(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Af(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = go(e);
  return {
    month: Tl.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Gc.format(r)
  };
}
function Rf(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = go(e), s = e.slice(0, 4), o = Ef.format(a), l = Gc.format(a);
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
const ai = 2e3, Wn = {
  status: () => Sr(""),
  drives: () => Sr("/drives"),
  shots: () => Sr("/shots"),
  pick: () => Sr("/pick", {}),
  scan: (e) => Sr("/scan", e === void 0 ? {} : { source: e }),
  add: () => Sr("/add", {}),
  stop: () => Sr("/stop", {}),
  drop: () => Sr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += ai)
      await Sr("/choose", { [e]: t.slice(r, r + ai) });
  }
}, nl = (e) => `/api/import/t/${e.s}.webp`, Cf = (e) => `/api/import/p/${e.s}.webp`, Of = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Qs = (e) => Of[e.hint], Vc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", rl = (e) => e ? Or(e) : "No reliable date";
function Lf(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function po(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const al = (e, t, r = t + "s") => `${wt(e)} ${e === 1 ? t : r}`, sl = (e, t) => [e && al(e, "photo"), t && al(t, "video")].filter(Boolean).join(" and "), ol = "http://www.w3.org/2000/svg", na = {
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
  ...na,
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
  { dark: "tint", light: "tintLight", base: na },
  { dark: "sheet", light: "sheetLight", base: Pr },
  { dark: "control", light: "controlLight", base: Pr },
  { dark: "ink", light: "inkLight", base: Pr },
  { dark: "tally", light: "tallyLight", base: Pr },
  { dark: "tallyInk", light: "tallyInkLight", base: Pr }
], ll = /* @__PURE__ */ new Set();
let Xn = { ...Pr };
function If() {
  return Xn;
}
function Ro(e) {
  Xn = jf(e), Rl();
  for (const t of ll) t(Xn);
  return Xn;
}
function Df(e) {
  return ll.add(e), () => ll.delete(e);
}
function cs(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Ff(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: pn(cs(e.r, t.r), 0, 255),
    g: pn(cs(e.g, t.g), 0, 255),
    b: pn(cs(e.b, t.b), 0, 255),
    a: pn(cs(e.a, t.a), 0, 1)
  };
}
function jf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Pr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Ff(t[a], s) : r[a] = cs(t[a], s);
  return r;
}
function Un({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${$t(a, 3)})`;
}
function $t(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function si(e, t) {
  const r = 0.4 + pn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - pn(t, 0, 100) / 100) };
}
function oi(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? pn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return pn(o ** (0.1 + pn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Bf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function qf(e, t, r) {
  const a = pn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, d = 8, u = [];
  for (let v = 0; v <= d; v++) {
    const w = v / d * (Math.PI / 2);
    u.push([l * Math.cos(w) ** (2 / a), l * Math.sin(w) ** (2 / a)]);
  }
  const f = [], h = (v, w, m, p) => {
    let x = Math.atan2(v, -w);
    x < 0 && (x += Math.PI * 2);
    let k = Math.atan2(p, m);
    k < 0 && (k += Math.PI * 2);
    const A = $t(oi(k, r), 3);
    f.push(`rgba(255, 255, 255, ${A}) ${$t(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [v, w, m] of Bf)
    for (let p = 0; p <= d; p++) {
      const [x, k] = u[m ? d - p : p];
      h(v * (i + x), w * (c + k), v * x ** (a - 1), -w * k ** (a - 1));
    }
  return f.push(`rgba(255, 255, 255, ${$t(oi(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${f.join(", ")})`;
}
function Rl() {
  const e = Xn, t = document.documentElement.style, r = si(e.refFresnelRange, e.refFresnelHardness), a = si(e.glareRange, e.glareHardness);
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
function Hf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), d = Math.max(i, 0), u = o === 2 ? Math.hypot(c, d) : (c ** o + d ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + u - s;
}
const Yf = 0.75;
function Uf(e, t, r) {
  const a = e / 2, s = t / 2, o = pn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), d = (h, v) => Hf(h - a, v - s, a, s, l, o), u = 256, f = new Float32Array(u + 1);
  for (let h = 0; h <= u; h++) {
    const v = 1 - h / u, w = Math.asin(pn(v * v, 0, 1)), m = Math.asin(pn(Math.sin(w) / c, 0, 1));
    f[h] = Math.tan(w - m) * i;
  }
  return (h, v) => {
    const w = Math.max(-d(h, v), Yf);
    if (w >= i) return null;
    const m = f[Math.round(w / i * u)];
    if (m === 0) return null;
    const p = 0.75, x = d(h + p, v) - d(h - p, v), k = d(h, v + p) - d(h, v - p), A = Math.hypot(x, k);
    if (A === 0) return null;
    const P = -m / A;
    return { dx: x * P, dy: k * P };
  };
}
function Kf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), d = c.data, u = s * o, f = new Float32Array(u), h = new Float32Array(u);
  let v = 0;
  for (let m = 0; m < o; m++)
    for (let p = 0; p < s; p++) {
      const x = a((p + 0.5) / r, (m + 0.5) / r);
      if (!x) continue;
      const k = m * s + p;
      f[k] = x.dx, h[k] = x.dy;
      const A = Math.hypot(x.dx, x.dy);
      A > v && (v = A);
    }
  const w = v > 0 ? 127 / v : 0;
  for (let m = 0; m < u; m++) {
    const p = m * 4;
    d[p] = 128 + pn(Math.round(f[m] * w), -127, 127), d[p + 1] = 128 + pn(Math.round(h[m] * w), -127, 127), d[p + 2] = 128, d[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: v * 2 };
}
const Po = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function zo(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${$t(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Wf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let xa = null, Gf = 0;
function Xf() {
  if (xa) return xa;
  const e = document.createElementNS(ol, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), xa = document.createElementNS(ol, "defs"), e.appendChild(xa), document.body.appendChild(e), xa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Wf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, xa;
}
function ln(e) {
  const t = `glass-refract-${++Gf}`, r = document.createElementNS(ol, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Xf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let d = null, u = "";
  const f = matchMedia("(pointer: coarse)").matches;
  function h() {
    e.style.setProperty("--glass-pre", Xn.blurEdge ? "" : u), e.style.setProperty("--glass-post", Xn.blurEdge ? u : "");
  }
  function v() {
    const L = getComputedStyle(e), I = L.borderTopLeftRadius, Y = Number.parseFloat(L.getPropertyValue("--glass-roundness"));
    return {
      ...Xn,
      shapeRadius: I.endsWith("px") ? Number.parseFloat(I) : Xn.shapeRadius,
      shapeRoundness: Y ? 2 ** Y : Xn.shapeRoundness
    };
  }
  function w() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", qf(a, s, v()));
  }
  function m() {
    if (a < 2 || s < 2) return;
    const L = v(), I = Kf(a, s, o, Uf(a, s, L)), Y = L.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${I.url}" result="map"/>` + zo(I.scale * (1 + Y), Po[0], "r") + zo(I.scale, Po[1], "g") + zo(I.scale * (1 - Y), Po[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, u = `url(#${r.id})`, h();
    const C = getComputedStyle(e).backdropFilter.includes("url(");
    C || (u = "", h()), e.classList.toggle("bends", C), d = c.map((O) => Xn[O]).join(" ");
  }
  function p() {
    f || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const x = new ResizeObserver(([L]) => {
    const I = L.borderBoxSize?.[0], Y = I ? { w: Math.round(I.inlineSize), h: Math.round(I.blockSize) } : { w: Math.round(L.contentRect.width), h: Math.round(L.contentRect.height) };
    Y.w === a && Y.h === s || (a = Y.w, s = Y.h, w(), p());
  });
  x.observe(e);
  let k = null;
  function A() {
    k?.removeEventListener("change", A), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", A), p();
  }
  A();
  const P = Df(() => {
    w(), c.map((L) => Xn[L]).join(" ") !== d ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), x.disconnect(), k.removeEventListener("change", A), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Vf = /* @__PURE__ */ R('<h2 class="svelte-6fjrsh"> </h2>'), Zf = /* @__PURE__ */ R("<section><!> <!></section>");
function Pl(e, t) {
  let r = $(t, "title", 3, ""), a = $(t, "middle", 3, !1);
  var s = Zf();
  let o;
  var l = g(s);
  {
    var i = (d) => {
      var u = Vf(), f = g(u);
      q(() => B(f, r())), S(d, u);
    };
    ee(l, (d) => {
      r() && d(i);
    });
  }
  var c = b(l, 2);
  xs(c, () => t.children), on(s, (d) => ln?.(d)), q(() => o = He(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), S(e, s);
}
var Jf = /* @__PURE__ */ R('<span class="where svelte-7wjaef"> </span>'), Qf = /* @__PURE__ */ Dn('<path d="m15 25 6.5 6.5L34 18"></path>'), $f = /* @__PURE__ */ Dn('<path d="M24 14v13M24 33.5v.1"></path>'), eh = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), th = /* @__PURE__ */ R(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), nh = /* @__PURE__ */ R('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), rh = /* @__PURE__ */ R('<li class="dim svelte-7wjaef"> </li>'), ah = /* @__PURE__ */ R('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), sh = /* @__PURE__ */ R('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), oh = /* @__PURE__ */ R('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function lh(e, t) {
  Rt(t, !0);
  const r = (i) => {
    var c = Jf(), d = g(c);
    q(
      (u) => {
        ue(c, "title", t.batch.source), B(d, u);
      },
      [() => po(t.batch.source)]
    ), S(i, c);
  }, a = /* @__PURE__ */ F(() => t.batch.summary), s = /* @__PURE__ */ F(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ F(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ F(() => [
    [
      "Added",
      sl(n(a).photos, n(a).videos) || "Nothing new"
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
  Pl(e, {
    middle: !0,
    children: (i, c) => {
      var d = oh(), u = Qe(d);
      let f;
      var h = b(g(u));
      {
        var v = (C) => {
          var O = Qf();
          S(C, O);
        }, w = (C) => {
          var O = $f();
          S(C, O);
        };
        ee(h, (C) => {
          n(a).complete ? C(v) : C(w, -1);
        });
      }
      var m = b(u, 2);
      {
        var p = (C) => {
          var O = eh(), T = b(Qe(O), 2), H = b(g(T));
          r(H), S(C, O);
        }, x = (C) => {
          var O = th(), T = b(Qe(O), 2), H = g(T);
          r(H), S(C, O);
        }, k = (C) => {
          var O = ah(), T = b(Qe(O), 2), H = g(T), j = b(H);
          r(j);
          var X = b(j), V = b(T, 2), xe = g(V);
          mt(xe, 17, () => n(a).problems, (oe) => oe.name + oe.why, (oe, ge) => {
            var Ee = nh(), ne = g(Ee), fe = g(ne), ae = b(ne, 2), be = g(ae);
            q(() => {
              B(fe, n(ge).name), B(be, n(ge).why);
            }), S(oe, Ee);
          });
          var te = b(xe, 2);
          {
            var le = (oe) => {
              var ge = rh(), Ee = g(ge);
              q((ne) => B(Ee, `and ${ne ?? ""} more`), [
                () => wt(n(a).problem_count - n(a).problems.length)
              ]), S(oe, ge);
            };
            ee(te, (oe) => {
              n(a).problem_count > n(a).problems.length && oe(le);
            });
          }
          q(
            (oe) => {
              B(H, `${oe ?? ""} in `), B(X, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => al(n(a).problem_count, "file")]
          ), S(C, O);
        };
        ee(m, (C) => {
          n(a).complete ? C(p) : n(a).checked ? C(k, -1) : C(x, 1);
        });
      }
      var A = b(m, 2);
      mt(A, 21, () => n(l), ([C, O]) => C, (C, O) => {
        var T = /* @__PURE__ */ F(() => la(n(O), 2));
        let H = () => n(T)[0], j = () => n(T)[1];
        var X = sh(), V = g(X), xe = g(V), te = b(V), le = g(te);
        q(() => {
          B(xe, H()), B(le, j());
        }), S(C, X);
      });
      var P = b(A, 2), L = g(P), I = b(L, 2), Y = g(I);
      q(() => {
        f = He(u, 0, "mark svelte-7wjaef", null, f, { bad: !n(a).complete }), B(Y, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Z("click", L, function(...C) {
        t.onread?.apply(this, C);
      }), Z("click", I, () => {
        t.onread(), location.assign("/");
      }), S(i, d);
    },
    $$slots: { default: !0 }
  }), Pt();
}
Lt(["click"]);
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
  const o = ns(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, d] = ih[e.key] ?? [];
    if (!c) return;
    const u = t.closest("[data-row]");
    if (u && c === "x") i = ns(u)[ns(u).indexOf(t) + d];
    else if (u) {
      const f = ns(u);
      i = o[o.indexOf(d > 0 ? f[f.length - 1] : f[0]) + d];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + d];
    else {
      const f = [...r.querySelectorAll("[data-col]")], h = f[f.indexOf(s) + d], v = h ? ns(h) : [];
      i = v.find((w) => w.dataset.current === "true") ?? v[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function ns(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function $s(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function eo(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var ch = /* @__PURE__ */ R('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), uh = /* @__PURE__ */ R('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Zc(e, t) {
  Rt(t, !0);
  let r = $(t, "items", 19, () => []), a = $(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ se(null), o = /* @__PURE__ */ se(0), l = /* @__PURE__ */ se(0);
  Ct(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), wn(() => {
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
  jt("pointerdown", fn, (u) => n(s) && !n(s).contains(u.target) && a()()), jt("scroll", fn, () => a()()), jt("blur", fn, () => a()()), jt("keydown", fn, (u) => (u.key === "Escape" || u.key === "Tab") && a()());
  let d;
  mt(c, 21, r, (u) => u.label, (u, f) => {
    var h = ch(), v = g(h), w = g(v);
    q(() => B(w, n(f).label)), Z("click", h, () => i(n(f))), S(u, h);
  }), Sn(c, (u) => y(s, u), () => n(s)), on(c, (u) => ln?.(u)), q(() => d = It(c, "", d, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Z("keydown", c, function(...u) {
    zl?.apply(this, u);
  }), Z("contextmenu", c, (u) => u.preventDefault()), ir(1, c, () => $s, () => ({ duration: 140 })), ir(2, c, () => $s, () => ({ duration: 90 })), S(e, c), Pt();
}
Lt(["keydown", "contextmenu", "click"]);
var dh = /* @__PURE__ */ R('<button class="menu svelte-boz1c"> </button>'), fh = /* @__PURE__ */ R('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Co(e, t) {
  Rt(t, !0);
  let r = $(t, "no", 3, "Keep reviewing"), a = $(t, "lasting", 3, !1), s = /* @__PURE__ */ se(void 0);
  Ct(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = fh(), l = g(o), i = g(l), c = g(i), d = b(i, 2);
  xs(d, () => t.children);
  var u = b(d, 2), f = g(u);
  {
    var h = (p) => {
      var x = dh(), k = g(x);
      q(() => B(k, r())), Z("click", x, function(...A) {
        t.onno?.apply(this, A);
      }), S(p, x);
    };
    ee(f, (p) => {
      r() && p(h);
    });
  }
  var v = b(f, 2);
  let w;
  var m = g(v);
  on(o, (p) => ln?.(p)), Sn(o, (p) => y(s, p), () => n(s)), q(() => {
    ue(o, "aria-label", t.title), B(c, t.title), w = He(v, 1, "menu svelte-boz1c", null, w, { go: !a(), lasting: a() }), B(m, t.yes);
  }), jt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), Z("click", o, (p) => p.target === n(s) && t.onno()), Z("keydown", o, (p) => p.stopPropagation()), Z("click", v, function(...p) {
    t.onyes?.apply(this, p);
  }), S(e, o), Pt();
}
Lt(["click", "keydown"]);
const $r = 236, hh = 300, Ta = 6, Hs = 8, il = 12, vh = 42, li = 58, Jc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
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
      if (ea([f], t) < $r * 0.8) {
        o();
        const w = [[]];
        for (const p of u.items)
          ea([{ unit: u, items: w.at(-1) }], t) <= $r && w.push([]), w.at(-1).push(p);
        const m = ea([{ unit: u, items: w[0] }], t);
        w.forEach((p, x) => {
          const k = x === w.length - 1;
          a = ii(r, [{ unit: u, items: p, first: !x, last: k }], a, t, m);
        });
        continue;
      }
      const h = ea(s, t), v = ea([...s, f], t);
      s.length && v < $r && $r / v > h / $r && o(), s.push(f), ea(s, t) <= $r && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Pa = (e) => e.unit.items.length > 1;
function $c(e, t) {
  return Pa(e) || Pa(t) ? il : Ta;
}
function ea(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Ta * (s.items.length - 1) + (Pa(s) ? Hs * 2 : 0), o && (r -= $c(e[o - 1], s));
    for (const l of s.items) a += Jc(l);
  }), a ? r / a : 1 / 0;
}
function ii(e, t, r, a, s = 0) {
  const o = ea(t, a), l = s ? Math.min(o, s) : o <= hh ? o : $r, i = Math.round(l), c = t.some(Pa), { first: d, last: u } = t[0], f = c && d ? vh : 0, h = u ? Hs : Ta;
  c && e.at(-1)?.panels?.length === 0 && (r += il - Ta);
  const v = [], w = [];
  let m = 0;
  t.forEach((x, k) => {
    k && (m += $c(t[k - 1], x));
    const A = Math.round(m);
    if (Pa(x) && (m += Hs), x.items.forEach((P, L) => {
      L && (m += Ta);
      const I = Math.round(m);
      m += Jc(P) * l, v.push({ index: P.index, twin: P.twin, x: I, y: f, w: Math.round(m) - I, h: i });
    }), Pa(x)) {
      m += Hs;
      const { g: P, size: L } = x.unit, I = s ? a : Math.round(m) - A;
      w.push({ g: P, size: L, x: A, w: I, h: f + i + h, label: d, last: u });
    }
  });
  const p = f + i + (c ? h : 0);
  return e.push({ top: r, height: p, tiles: v, panels: w }), r + p + (c ? u ? il : 0 : Ta);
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
function Oo(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ys = {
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
  const s = t.filter((l) => Ys[e].has(l, a, r)), o = Qc(s);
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
    const t = Uint8Array.from(atob(e), (j) => j.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, d = (a >> 3 & 63) / 63, u = (a >> 9 & 63) / 63, f = a >> 15, h = Math.max(3, f ? c ? 5 : 7 : a & 7), v = Math.max(3, f ? a & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, m = 0;
    const p = (j, X, V) => {
      const xe = [];
      for (let te = 0; te < X; te++)
        for (let le = te ? 0 : 1; le * X < j * (X - te); le++) {
          const oe = t[w + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          xe.push((oe / 7.5 - 1) * V);
        }
      return xe;
    }, x = p(h, v, i), k = p(3, 3, d * 1.25), A = p(3, 3, u * 1.25), P = h / v, L = Math.max(1, Math.round(P > 1 ? 32 : 32 * P)), I = Math.max(1, Math.round(P > 1 ? 32 / P : 32)), Y = document.createElement("canvas");
    Y.width = L, Y.height = I;
    const C = Y.getContext("2d", { willReadFrequently: !0 }), O = C.createImageData(L, I), T = [], H = [];
    for (let j = 0, X = 0; j < I; j++)
      for (let V = 0; V < L; V++, X += 4) {
        let xe = s, te = o, le = l;
        for (let ne = 0; ne < h; ne++) T[ne] = Math.cos(Math.PI / L * (V + 0.5) * ne);
        for (let ne = 0; ne < v; ne++) H[ne] = Math.cos(Math.PI / I * (j + 0.5) * ne);
        for (let ne = 0, fe = 0; ne < v; ne++)
          for (let ae = ne ? 0 : 1; ae * v < h * (v - ne); ae++, fe++)
            xe += x[fe] * T[ae] * H[ne] * 2;
        for (let ne = 0, fe = 0; ne < 3; ne++)
          for (let ae = ne ? 0 : 1; ae < 3 - ne; ae++, fe++) {
            const be = T[ae] * H[ne] * 2;
            te += k[fe] * be, le += A[fe] * be;
          }
        const oe = xe - 2 / 3 * te, ge = (3 * xe - oe + le) / 2, Ee = ge - le;
        O.data[X] = Math.max(0, Math.min(255, Math.round(255 * ge))), O.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * Ee))), O.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * oe))), O.data[X + 3] = 255;
      }
    return C.putImageData(O, 0, 0), Y.toDataURL();
  } catch {
    return null;
  }
}
var wh = /* @__PURE__ */ R("<span> </span>"), yh = /* @__PURE__ */ R('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), xh = /* @__PURE__ */ R('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function kh(e, t) {
  Rt(t, !0);
  const r = /* @__PURE__ */ F(() => [
    t.best && "Best",
    Qs(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = xh();
  let s, o;
  var l = g(a), i = g(l), c = b(l, 2);
  mt(c, 20, () => n(r), (v) => v, (v, w) => {
    var m = wh();
    let p;
    var x = g(m);
    q(
      (k) => {
        p = He(m, 1, "svelte-1q5l86f", null, p, k), B(x, w);
      },
      [
        () => ({ best: w === "Best", hint: w === Qs(t.shot) })
      ]
    ), S(v, m);
  });
  var d = b(c, 2), u = g(d);
  {
    var f = (v) => {
      var w = hn("Discard");
      S(v, w);
    }, h = (v) => {
      var w = yh(), m = Qe(w), p = g(m);
      q(() => B(p, t.shot.old ? "Turned down before" : "Discarded")), S(v, w);
    };
    ee(u, (v) => {
      t.kept ? v(f) : v(h, -1);
    });
  }
  q(
    (v, w) => {
      s = He(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ue(a, "data-shot", t.shot.s), ue(a, "data-at", t.box.index), o = It(a, "", o, v), ue(l, "aria-label", t.shot.files[0]), ue(i, "src", w), ue(d, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${tu(t.shot.th)})` : null
      }),
      () => nl(t.shot)
    ]
  ), Z("contextmenu", a, function(...v) {
    t.onmenu?.apply(this, v);
  }), Z("click", l, function(...v) {
    t.onopen?.apply(this, v);
  }), Z("click", d, function(...v) {
    t.onflip?.apply(this, v);
  }), S(e, a), Pt();
}
Lt(["contextmenu", "click"]);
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
var Mh = /* @__PURE__ */ Dn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Eh = /* @__PURE__ */ Dn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Th = /* @__PURE__ */ R('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function cl(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ se(zt(Cl()));
  const a = /* @__PURE__ */ F(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Th(), o = g(s), l = g(o);
  {
    var i = (d) => {
      var u = Mh();
      S(d, u);
    }, c = (d) => {
      var u = Eh();
      S(d, u);
    };
    ee(l, (d) => {
      n(r) === "dark" ? d(i) : d(c, -1);
    });
  }
  q(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), Z("click", s, () => y(r, Ol(n(r) === "dark" ? "light" : "dark"), !0)), S(e, s), Pt();
}
Lt(["click"]);
var Ah = /* @__PURE__ */ R('<h1 class="svelte-1i8pk67">Add photos</h1>'), Rh = /* @__PURE__ */ R('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function au(e, t) {
  Rt(t, !0);
  let r = $(t, "children", 3, void 0), a = $(t, "wide", 3, !1), s = $(t, "height", 15, 0);
  var o = Rh();
  let l;
  var i = g(o), c = g(i), d = g(c), u = b(c, 2), f = g(u);
  {
    var h = (p) => {
      var x = Zn(), k = Qe(x);
      xs(k, r), S(p, x);
    }, v = (p) => {
      var x = Ah();
      S(p, x);
    };
    ee(f, (p) => {
      r() ? p(h) : p(v, -1);
    });
  }
  var w = b(u, 2), m = g(w);
  cl(m, {}), on(i, (p) => ln?.(p)), qa(() => Gr(i, "clientHeight", s)), q(() => l = He(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Z("click", d, () => location.assign("/")), S(e, o), Pt();
}
Lt(["click"]);
var Ph = /* @__PURE__ */ R('<span class="hint svelte-nogjv9"> </span>'), zh = /* @__PURE__ */ R('<img alt="" decoding="sync" draggable="false"/>'), Ch = /* @__PURE__ */ R('<figcaption class="svelte-nogjv9">New</figcaption>'), Oh = /* @__PURE__ */ R('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Lh = /* @__PURE__ */ R('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Nh = /* @__PURE__ */ R('<span class="best svelte-nogjv9">Best</span> ', 1), Ih = /* @__PURE__ */ R('<span class="which svelte-nogjv9"><!> alike</span>'), Dh = /* @__PURE__ */ R('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Fh = /* @__PURE__ */ R('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function jh(e, t) {
  Rt(t, !0);
  const r = 15, a = /* @__PURE__ */ F(() => t.members[t.index]), s = /* @__PURE__ */ F(() => n(a).twin ?? t.group.find((K) => K.twin)?.twin), o = /* @__PURE__ */ F(() => {
    const K = t.members.findIndex((rt) => rt.g === n(a).g), Ce = t.members.filter((rt) => rt.g === n(a).g).length, $e = Ce > r ? t.index : K + Math.floor((Ce - 1) / 2), ut = Math.max(0, Math.min($e - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(ut, ut + r).map((rt, Ge) => ({ item: rt, at: ut + Ge }));
  }), l = /* @__PURE__ */ F(() => t.members.map((K, Ce) => ({ item: K, at: Ce })).filter(({ item: K, at: Ce }) => Math.abs(Ce - t.index) < 2 || K.g === n(a).g && Math.abs(Ce - t.index) < 12));
  let i = /* @__PURE__ */ se(0), c = /* @__PURE__ */ se(0);
  function d(K) {
    if (!K.w || !K.h) return { w: n(i), h: n(c) };
    const Ce = Math.min(n(i) / K.w, n(c) / K.h);
    return { w: Math.round(K.w * Ce), h: Math.round(K.h * Ce) };
  }
  let u = /* @__PURE__ */ se(null);
  Ct(() => {
    n(u).showModal(), n(u).focus();
  });
  let f = /* @__PURE__ */ se(null);
  Ct(() => {
    t.index, n(f)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Fh(), v = g(h), w = g(v), m = g(w), p = b(w, 2), x = g(p), k = b(p, 2);
  {
    var A = (K) => {
      var Ce = Ph(), $e = g(Ce);
      q((ut) => B($e, ut), [() => Qs(n(a))]), S(K, Ce);
    }, P = /* @__PURE__ */ F(() => Qs(n(a)));
    ee(k, (K) => {
      n(P) && K(A);
    });
  }
  var L = b(k, 4), I = g(L), Y = b(L, 2);
  on(Y, (K) => ln?.(K));
  var C = b(v, 2), O = g(C);
  on(O, (K) => ln?.(K));
  var T = b(O, 2);
  let H;
  var j = g(T);
  mt(j, 21, () => n(l), ({ item: K, at: Ce }) => K.s, (K, Ce) => {
    let $e = () => n(Ce).item, ut = () => n(Ce).at;
    const rt = /* @__PURE__ */ F(() => d($e()));
    var Ge = zh();
    let nt, et;
    q(
      (dt, ht) => {
        ue(Ge, "src", dt), nt = He(Ge, 1, "svelte-nogjv9", null, nt, { now: ut() === t.index }), et = It(Ge, "", et, ht);
      },
      [
        () => Cf($e()),
        () => ({
          width: `${n(rt).w ?? ""}px`,
          height: `${n(rt).h ?? ""}px`,
          "background-image": `url(${nl($e()) ?? ""})`
        })
      ]
    ), S(K, Ge);
  });
  var X = b(j, 2);
  {
    var V = (K) => {
      var Ce = Ch();
      S(K, Ce);
    };
    ee(X, (K) => {
      n(s) && K(V);
    });
  }
  var xe = b(T, 2);
  {
    var te = (K) => {
      const Ce = /* @__PURE__ */ F(() => d(n(s)));
      var $e = Oh(), ut = g($e), rt = g(ut);
      let Ge;
      var nt = b(ut, 2), et = g(nt);
      q(
        (dt) => {
          ue(rt, "src", `/d/${n(s).s ?? ""}.webp`), Ge = It(rt, "", Ge, {
            width: `${n(Ce).w ?? ""}px`,
            height: `${n(Ce).h ?? ""}px`
          }), B(et, `Already in your library${dt ?? ""}`);
        },
        [
          () => n(s).t ? `, ${rl(n(s).t.slice(0, 10))}` : ""
        ]
      ), S(K, $e);
    };
    ee(xe, (K) => {
      n(s) && K(te);
    });
  }
  var le = b(xe, 2);
  on(le, (K) => ln?.(K));
  var oe = b(C, 2), ge = g(oe);
  mt(ge, 21, () => n(o), ({ item: K, at: Ce }) => K.s, (K, Ce) => {
    let $e = () => n(Ce).item, ut = () => n(Ce).at;
    var rt = Lh();
    let Ge;
    var nt = g(rt);
    q(
      (et) => {
        Ge = He(rt, 1, "small svelte-nogjv9", null, Ge, {
          now: ut() === t.index,
          out: !t.kept[$e().s],
          linked: ut() > 0 && t.members[ut() - 1].g === $e().g
        }), ue(rt, "aria-label", $e().files[0]), ue(nt, "src", et);
      },
      [() => nl($e())]
    ), Z("click", rt, () => t.ongo(ut() - t.index)), S(K, rt);
  }), Sn(ge, (K) => y(f, K), () => n(f));
  var Ee = b(ge, 2), ne = g(Ee);
  {
    var fe = (K) => {
      var Ce = Ih(), $e = g(Ce);
      {
        var ut = (Ge) => {
          var nt = Nh(), et = b(Qe(nt));
          q(() => B(et, ` of ${t.group.length ?? ""}`)), S(Ge, nt);
        }, rt = (Ge) => {
          var nt = hn();
          q((et) => B(nt, `${et ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), S(Ge, nt);
        };
        ee($e, (Ge) => {
          t.best ? Ge(ut) : Ge(rt, -1);
        });
      }
      S(K, Ce);
    };
    ee(ne, (K) => {
      t.group.length > 1 && K(fe);
    });
  }
  var ae = b(ne, 2);
  let be;
  var ke = g(ae), Se = b(ae, 2), _e = g(Se), Le = b(_e), Te = g(Le), we = b(Se, 2);
  {
    var Pe = (K) => {
      var Ce = Dh();
      Z("click", Ce, function(...$e) {
        t.onbest?.apply(this, $e);
      }), S(K, Ce);
    };
    ee(we, (K) => {
      t.group.length > 1 && K(Pe);
    });
  }
  on(Ee, (K) => ln?.(K)), Sn(h, (K) => y(u, K), () => n(u)), q(
    (K, Ce, $e, ut) => {
      ue(h, "aria-label", n(a).files[0]), B(m, K), B(x, `${Ce ?? ""}${$e ?? ""} · ${ut ?? ""}`), B(I, `${t.index + 1} of ${t.members.length ?? ""}`), O.disabled = t.index === 0, H = He(T, 1, "svelte-nogjv9", null, H, { out: !t.kept[n(a).s] }), le.disabled = t.index === t.members.length - 1, be = He(ae, 1, "state svelte-nogjv9", null, be, { gone: !t.kept[n(a).s] }), B(ke, t.kept[n(a).s] ? "Keeping" : "Discarded"), B(_e, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), B(Te, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => rl(Vc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => qn(n(a).bytes)
    ]
  ), jt("cancel", h, (K) => {
    K.preventDefault(), t.onclose();
  }), jt("wheel", h, (K) => K.preventDefault()), Z("click", Y, function(...K) {
    t.onclose?.apply(this, K);
  }), Z("click", O, () => t.ongo(-1)), Gr(j, "clientWidth", (K) => y(i, K)), Gr(j, "clientHeight", (K) => y(c, K)), Z("click", le, () => t.ongo(1)), Z("click", Se, function(...K) {
    t.onflip?.apply(this, K);
  }), S(e, h), Pt();
}
Lt(["click"]);
var Bh = /* @__PURE__ */ R('<button> <span class="size svelte-1bn1j5r"> </span></button>'), qh = /* @__PURE__ */ R('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Hh = /* @__PURE__ */ R('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Yh = /* @__PURE__ */ R("<div><!></div>"), Uh = /* @__PURE__ */ R('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Kh = /* @__PURE__ */ R('<div class="row svelte-1bn1j5r"><!> <!></div>'), Wh = /* @__PURE__ */ R('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Gh = /* @__PURE__ */ R('<p class="empty svelte-1bn1j5r"> </p>'), Xh = /* @__PURE__ */ R('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Vh = /* @__PURE__ */ R('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ui = /* @__PURE__ */ R("<li> </li>"), Zh = /* @__PURE__ */ R('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Jh = /* @__PURE__ */ R("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Qh = /* @__PURE__ */ R('<kbd class="svelte-1bn1j5r"> </kbd>'), $h = /* @__PURE__ */ R('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ev = /* @__PURE__ */ R('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), tv = /* @__PURE__ */ R('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function nv(e, t) {
  Rt(t, !0);
  let r = $(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ se([]), o = /* @__PURE__ */ se(zt({})), l = /* @__PURE__ */ se(!1), i = /* @__PURE__ */ se(""), c = /* @__PURE__ */ se("all"), d = /* @__PURE__ */ se([]), u = /* @__PURE__ */ se(
    0
    // what a key acts on
  ), f = /* @__PURE__ */ se(
    !1
    // drawn round it once a key has been used
  ), h = !1, v = /* @__PURE__ */ se(!1), w = /* @__PURE__ */ se(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ se([]), p = /* @__PURE__ */ se(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ se(0), k = /* @__PURE__ */ se(0), A = /* @__PURE__ */ se(800), P = /* @__PURE__ */ se(56);
  const L = /* @__PURE__ */ F(() => eu(n(s))), I = /* @__PURE__ */ F(() => new Set([...n(L).values()].filter((W) => W.length > 1).map((W) => Oo(W).s))), Y = /* @__PURE__ */ F(() => gh(n(d), n(x))), C = /* @__PURE__ */ F(() => n(Y).rows.filter((W) => W.top + W.height > n(k) - a && W.top < n(k) + n(A) + a)), O = /* @__PURE__ */ F(() => {
    const W = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const J of n(s))
      n(o)[J.s] ? (W.keeping += 1, W.bytes += J.bytes, J.k === "video" && (W.videos += 1)) : J.old || (W.discarding += 1);
    return W;
  }), T = /* @__PURE__ */ F(() => sl(n(O).keeping - n(O).videos, n(O).videos)), H = /* @__PURE__ */ F(() => Object.keys(Ys).map((W) => [
    W,
    n(s).reduce((J, ye) => J + (Ys[W].has(ye, n(L), n(o)) ? 1 : 0), 0)
  ]));
  async function j() {
    try {
      y(s, bh((await Wn.shots()).shots)), y(o, Object.fromEntries(n(s).map((W) => [W.s, W.keep])), !0), n(l) ? y(d, ci(n(c), n(s), n(o))) : await te(V.view ?? n(c)), y(l, !0);
    } catch (W) {
      y(i, W.message, !0);
    }
  }
  const X = "photos.import.places";
  let V = {};
  const xe = () => {
    n(l) && (V = {
      ...V,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(X, JSON.stringify(V)));
  };
  wn(() => {
    const W = JSON.parse(sessionStorage.getItem(X) ?? "{}");
    W.of === t.batch.created_at && (V = W), j();
  });
  async function te(W) {
    xe();
    const J = W === n(c) && n(l) ? 0 : V[W] ?? 0;
    y(c, W, !0), y(d, ci(W, n(s), n(o), n(L))), y(u, 0), y(f, h = !1, !0), await Wr(), scrollTo(0, J);
  }
  let le = Promise.resolve();
  function oe(W) {
    for (const [J, ye] of W) n(o)[J] = ye;
    le = le.then(async () => {
      try {
        for (const J of [!0, !1]) {
          const ye = W.filter((Oe) => Oe[1] === J).map((Oe) => Oe[0]);
          ye.length && await Wn.choose(J ? "keep" : "discard", ye);
        }
        y(i, "");
      } catch (J) {
        await j(), y(i, `That was not saved. ${J.message}`);
      }
    });
  }
  function ge(W) {
    const J = W.filter(([ye, Oe]) => n(o)[ye.s] !== Oe).map(([ye, Oe]) => [ye.s, Oe]);
    return J.length ? (y(m, [
      ...n(m),
      J.map(([ye, Oe]) => [ye, !Oe])
    ]), oe(J), !0) : !1;
  }
  function Ee() {
    const W = n(m).at(-1);
    if (!W) return;
    y(m, n(m).slice(0, -1)), oe(W);
    const J = n(d).findIndex((ye) => ye.s === W[0][0]);
    J >= 0 && ke(J);
  }
  const ne = (W, J) => ge(n(L).get(W).map((ye) => [ye, J]));
  function fe(W) {
    const J = Oo(n(L).get(W));
    ge(n(L).get(W).map((ye) => [ye, ye === J])), n(v) && n(d).includes(J) && ke(n(d).indexOf(J));
  }
  function ae(W) {
    y(u, W, !0), h = y(v, !0);
  }
  function be(W) {
    const J = [
      { label: "Open", run: () => ae(n(d).indexOf(W)) },
      {
        label: n(o)[W.s] ? "Discard" : "Keep",
        run: () => ge([[W, !n(o)[W.s]]])
      }
    ];
    return n(L).get(W.g).length < 2 ? J : [
      ...J,
      {
        label: "Keep only the best alike",
        run: () => fe(W.g)
      },
      { label: "Keep all alike", run: () => ne(W.g, !0) },
      { label: "Discard all alike", run: () => ne(W.g, !1) }
    ];
  }
  async function ke(W) {
    y(u, Math.min(Math.max(W, 0), n(d).length - 1), !0), y(f, h = !0, !0), n(
      v
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Wr();
    const J = Se(n(u));
    if (!J) return;
    const ye = n(P) + 30;
    J.top < scrollY ? scrollTo({ top: J.top - 12 }) : J.top + J.height + ye > scrollY + innerHeight - 90 && scrollTo({ top: J.top + J.height + ye - innerHeight + 90 });
  }
  const Se = (W) => n(Y).rows.find((J) => J.tiles?.some((ye) => ye.index === W));
  function _e() {
    const W = Se(n(u)), J = W && W.top + n(P) + 30 - scrollY;
    return h && W && J + W.height > n(P) && J < innerHeight;
  }
  function Le(W) {
    if (!W.movementX && !W.movementY) return;
    const J = W.target.closest("[data-shot]");
    J && (y(u, Number(J.dataset.at), !0), h = !0, y(f, !1));
  }
  function Te(W) {
    if (n(w) || n(p) || !n(d).length || W.altKey || W.metaKey) return;
    const J = W.key.length === 1 ? W.key.toLowerCase() : W.key, ye = n(d)[n(u)];
    if (W.ctrlKey) {
      if (J !== "z") return;
      Ee();
    } else if (J === "Escape") y(v, !1);
    else if (J === "?") y(w, "keys");
    else if (J === "u") Ee();
    else {
      if ((J === "Enter" || J === " ") && W.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (we.has(J)) {
        if (!n(v) && !_e()) ke(K());
        else if (n(v) && (J === "ArrowUp" || J === "ArrowDown"))
          ke(mh(n(d), n(u), J === "ArrowDown" ? 1 : -1));
        else if (J.startsWith("Arrow")) ke(ph(n(Y).rows, n(u), J));
        else if (J === "Enter" || J === " ")
          y(v, !n(v)), y(f, !0);
        else if (J === "a") ne(ye.g, !0);
        else if (J === "b") fe(ye.g);
        else if (J === "k") ge([[ye, !0]]);
        else if ((J === "x" || J === "Delete") && W.shiftKey) ne(ye.g, !1);
        else if (J === "x" || J === "Delete") {
          const Oe = n(o)[ye.s];
          ge([[ye, !Oe]]), Oe && n(v) && ke(n(u) + 1);
        }
      } else return;
    }
    !n(v) && !W.ctrlKey && J.length === 1 && y(f, h, !0), W.preventDefault();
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
  function Pe(W) {
    const J = W.filter((ye) => n(d)[ye].k === "video").length;
    return sl(W.length - J, J);
  }
  function K() {
    return n(Y).rows.find((J) => J.tiles?.some((ye) => ye.index !== void 0) && J.top >= scrollY)?.tiles.find((J) => J.index !== void 0).index ?? 0;
  }
  function Ce(W) {
    const J = n(L).get(W.g), ye = J.filter((st) => n(o)[st.s]), Oe = W.size < J.length ? `${W.size} of ${J.length} alike` : `${J.length} alike`;
    return {
      several: J.length > 1,
      says: J.length > 1 ? Oe : "Like one you have",
      twin: J.length > 1 && J.some((st) => st.twin) ? "and like one you have" : "",
      keeping: ye.length < J.length ? `keeping ${ye.length ? wt(ye.length) : "none"}` : "",
      best: ye.length === 1 && ye[0] === Oo(J),
      all: ye.length === J.length,
      none: !ye.length
    };
  }
  var $e = tv();
  jt("keydown", fn, Te), jt("pagehide", fn, xe);
  var ut = Qe($e);
  au(ut, {
    wide: !0,
    get height() {
      return n(P);
    },
    set height(W) {
      y(P, W, !0);
    },
    children: (W, J) => {
      var ye = Zn(), Oe = Qe(ye);
      mt(Oe, 17, () => n(H), ([st, ot]) => st, (st, ot) => {
        var Ve = /* @__PURE__ */ F(() => la(n(ot), 2));
        let D = () => n(Ve)[0], pe = () => n(Ve)[1];
        var Ae = Zn(), Q = Qe(Ae);
        {
          var ce = (me) => {
            var U = Bh();
            let he;
            var Ye = g(U), Xe = b(Ye), Fe = g(Xe);
            q(
              (Ie) => {
                he = He(U, 1, "menu", null, he, { on: n(c) === D() }), ue(U, "aria-pressed", n(c) === D()), B(Ye, `${Ys[D()].label ?? ""} `), B(Fe, Ie);
              },
              [() => wt(pe())]
            ), Z("click", U, () => te(D())), S(me, U);
          };
          ee(Q, (me) => {
            (pe() || D() === "all" || D() === n(c)) && me(ce);
          });
        }
        S(st, Ae);
      }), S(W, ye);
    },
    $$slots: { default: !0 }
  });
  var rt = b(ut, 2);
  let Ge;
  var nt = g(rt);
  let et;
  mt(nt, 21, () => n(C), (W) => W.top, (W, J) => {
    var ye = Zn(), Oe = Qe(ye);
    {
      var st = (Ve) => {
        var D = Kh();
        let pe;
        var Ae = g(D);
        mt(Ae, 17, () => n(J).panels, (ce) => ce.x, (ce, me) => {
          var U = Yh();
          let he, Ye;
          var Xe = g(U);
          {
            var Fe = (Ie) => {
              const je = /* @__PURE__ */ F(() => Ce(n(me)));
              var Ue = Hh(), De = Qe(Ue), ct = g(De), vt = g(ct), at = b(ct, 2);
              {
                var gt = (Nt) => {
                  var Yt = hn();
                  q((de) => B(Yt, de), [
                    () => [n(je).twin, n(je).keeping].filter(Boolean).join(", ")
                  ]), S(Nt, Yt);
                };
                ee(at, (Nt) => {
                  n(me).w > 480 && Nt(gt);
                });
              }
              var Bt = b(De, 2);
              {
                var Xt = (Nt) => {
                  var Yt = qh(), de = Qe(Yt), Ne = b(de, 2), We = b(Ne, 2);
                  q(() => {
                    de.disabled = n(je).best, Ne.disabled = n(je).all, We.disabled = n(je).none;
                  }), Z("click", de, () => fe(n(me).g)), Z("click", Ne, () => ne(n(me).g, !0)), Z("click", We, () => ne(n(me).g, !1)), S(Nt, Yt);
                };
                ee(Bt, (Nt) => {
                  n(je).several && Nt(Xt);
                });
              }
              q(() => B(vt, n(je).says)), S(Ie, Ue);
            };
            ee(Xe, (Ie) => {
              n(me).label && Ie(Fe);
            });
          }
          q(() => {
            he = He(U, 1, "panel svelte-1bn1j5r", null, he, { first: n(me).label, last: n(me).last }), Ye = It(U, "", Ye, {
              left: `${n(me).x ?? ""}px`,
              width: `${n(me).w ?? ""}px`,
              height: `${n(me).h ?? ""}px`
            });
          }), S(ce, U);
        });
        var Q = b(Ae, 2);
        mt(Q, 17, () => n(J).tiles, (ce) => ce.twin ? `twin ${ce.x}` : n(d)[ce.index].s, (ce, me) => {
          var U = Zn(), he = Qe(U);
          {
            var Ye = (Fe) => {
              var Ie = Uh();
              let je;
              var Ue = g(Ie);
              q(() => {
                je = It(Ie, "", je, {
                  left: `${n(me).x ?? ""}px`,
                  top: `${n(me).y ?? ""}px`,
                  width: `${n(me).w ?? ""}px`,
                  height: `${n(me).h ?? ""}px`
                }), ue(Ue, "src", `/t/${n(me).twin.s ?? ""}.webp`);
              }), S(Fe, Ie);
            }, Xe = (Fe) => {
              const Ie = /* @__PURE__ */ F(() => n(d)[n(me).index]);
              {
                let je = /* @__PURE__ */ F(() => n(I).has(n(Ie).s)), Ue = /* @__PURE__ */ F(() => n(f) && n(u) === n(me).index);
                kh(Fe, {
                  get shot() {
                    return n(Ie);
                  },
                  get box() {
                    return n(me);
                  },
                  get kept() {
                    return n(o)[n(Ie).s];
                  },
                  get best() {
                    return n(je);
                  },
                  get focused() {
                    return n(Ue);
                  },
                  onopen: () => ae(n(me).index),
                  onflip: () => ge([[n(Ie), !n(o)[n(Ie).s]]]),
                  onmenu: (De) => {
                    De.preventDefault(), y(u, n(me).index, !0), y(p, { x: De.clientX, y: De.clientY, shot: n(Ie) });
                  }
                });
              }
            };
            ee(he, (Fe) => {
              n(me).twin ? Fe(Ye) : Fe(Xe, -1);
            });
          }
          S(ce, U);
        }), q(() => pe = It(D, "", pe, {
          top: `${n(J).top ?? ""}px`,
          height: `${n(J).height ?? ""}px`
        })), S(Ve, D);
      }, ot = (Ve) => {
        var D = Wh();
        let pe;
        var Ae = g(D), Q = b(Ae), ce = g(Q);
        q(
          (me, U) => {
            pe = It(D, "", pe, { top: `${n(J).top ?? ""}px` }), B(Ae, `${me ?? ""} `), B(ce, U);
          },
          [
            () => rl(n(J).day),
            () => Pe(n(J).indices)
          ]
        ), S(Ve, D);
      };
      ee(Oe, (Ve) => {
        n(J).tiles ? Ve(st) : Ve(ot, -1);
      });
    }
    S(W, ye);
  });
  var dt = b(nt, 2);
  {
    var ht = (W) => {
      var J = Gh(), ye = g(J);
      q(() => B(ye, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), S(W, J);
    };
    ee(dt, (W) => {
      n(l) && !n(d).length && W(ht);
    });
  }
  var St = b(rt, 2);
  {
    var ze = (W) => {
      var J = Vh(), ye = g(J);
      {
        var Oe = (Fe) => {
          var Ie = Xh(), je = g(Ie);
          q(() => B(je, n(i) || r())), S(Fe, Ie);
        };
        ee(ye, (Fe) => {
          (n(i) || r()) && Fe(Oe);
        });
      }
      var st = b(ye, 2), ot = g(st);
      let Ve;
      var D = b(g(ot)), pe = g(D), Ae = b(D, 4);
      let Q;
      var ce = g(Ae), me = b(ot, 2), U = b(me, 2), he = b(U, 2), Ye = b(he, 2), Xe = g(Ye);
      on(st, (Fe) => ln?.(Fe)), q(
        (Fe, Ie, je) => {
          Ve = It(ot, "", Ve, Fe), B(pe, Ie), Q = He(Ae, 1, "svelte-1bn1j5r", null, Q, { some: n(O).discarding }), B(ce, je), he.disabled = !n(m).length, Ye.disabled = !n(l), B(Xe, n(T) ? `Add ${n(T)}` : "Finish");
        },
        [
          () => ({ "--digits": `${wt(n(s).length).length ?? ""}ch` }),
          () => wt(n(O).keeping),
          () => wt(n(O).discarding)
        ]
      ), Z("click", me, () => y(w, "cancel")), Z("click", U, () => y(w, "keys")), Z("click", he, Ee), Z("click", Ye, () => y(w, "add")), S(W, J);
    };
    ee(St, (W) => {
      (n(l) || n(i)) && W(ze);
    });
  }
  var tt = b(St, 2);
  {
    var Je = (W) => {
      {
        let J = /* @__PURE__ */ F(() => be(n(p).shot));
        Zc(W, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(J);
          },
          onclose: () => y(p, null)
        });
      }
    };
    ee(tt, (W) => {
      n(p) && W(Je);
    });
  }
  var ft = b(tt, 2);
  {
    var qe = (W) => {
      const J = /* @__PURE__ */ F(() => n(L).get(n(d)[n(u)].g));
      {
        let ye = /* @__PURE__ */ F(() => n(I).has(n(d)[n(u)].s));
        jh(W, {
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
            return n(ye);
          },
          get group() {
            return n(J);
          },
          ongo: (Oe) => ke(n(u) + Oe),
          onflip: () => ge([
            [
              n(d)[n(u)],
              !n(o)[n(d)[n(u)].s]
            ]
          ]),
          onbest: () => fe(n(d)[n(u)].g),
          onclose: () => y(v, !1)
        });
      }
    };
    ee(ft, (W) => {
      n(v) && n(d)[n(u)] && W(qe);
    });
  }
  var Ke = b(ft, 2);
  {
    var _t = (W) => {
      {
        let J = /* @__PURE__ */ F(() => n(T) ? `Add ${n(T)}?` : "Finish without adding any?"), ye = /* @__PURE__ */ F(() => n(T) ? `Add ${n(T)}` : "Finish");
        Co(W, {
          get title() {
            return n(J);
          },
          get yes() {
            return n(ye);
          },
          onno: () => y(w, ""),
          onyes: async () => {
            y(w, ""), await le, t.onadd();
          },
          children: (Oe, st) => {
            var ot = Zh(), Ve = g(ot);
            {
              var D = (U) => {
                var he = ui(), Ye = g(he);
                q((Xe) => B(Ye, `${Xe ?? ""} will be copied into the library.`), [() => qn(n(O).bytes)]), S(U, he);
              };
              ee(Ve, (U) => {
                n(T) && U(D);
              });
            }
            var pe = b(Ve, 2);
            {
              var Ae = (U) => {
                var he = ui(), Ye = g(he);
                q((Xe) => B(Ye, `The ${Xe ?? ""} discarded will be remembered as turned down.`), [() => wt(n(O).discarding)]), S(U, he);
              };
              ee(pe, (U) => {
                n(O).discarding && U(Ae);
              });
            }
            var Q = b(pe, 2), ce = b(g(Q)), me = g(ce);
            q(
              (U) => {
                ue(ce, "title", t.batch.source), B(me, U);
              },
              [() => po(t.batch.source)]
            ), S(Oe, ot);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ot = (W) => {
      Co(W, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(w, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (J, ye) => {
          var Oe = Jh();
          S(J, Oe);
        },
        $$slots: { default: !0 }
      });
    }, Ht = (W) => {
      Co(W, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(w, ""),
        onyes: () => y(w, ""),
        children: (J, ye) => {
          var Oe = ev(), st = Qe(Oe);
          mt(
            st,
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
            ([ot, Ve]) => ot,
            (ot, Ve) => {
              var D = /* @__PURE__ */ F(() => la(Ve, 2));
              let pe = () => n(D)[0], Ae = () => n(D)[1];
              var Q = $h(), ce = Qe(Q);
              mt(ce, 20, () => pe().split(" "), (he) => he, (he, Ye) => {
                var Xe = Qh(), Fe = g(Xe);
                q(() => B(Fe, Ye)), S(he, Xe);
              });
              var me = b(ce, 2), U = g(me);
              q(() => B(U, Ae())), S(ot, Q);
            }
          ), S(J, Oe);
        },
        $$slots: { default: !0 }
      });
    };
    ee(Ke, (W) => {
      n(w) === "add" ? W(_t) : n(w) === "cancel" ? W(Ot, 1) : n(w) === "keys" && W(Ht, 2);
    });
  }
  q(() => {
    Ge = It(rt, "", Ge, { "padding-top": `${n(P) + 30}px` }), et = It(nt, "", et, { height: `${n(Y).height ?? ""}px` });
  }), bf("y", () => n(k), (W) => y(k, W, !0)), Kc("innerHeight", (W) => y(A, W, !0)), Z("pointermove", nt, Le), Gr(nt, "clientWidth", (W) => y(x, W)), S(e, $e), Pt();
}
Lt(["click", "pointermove"]);
var rv = /* @__PURE__ */ R('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), av = /* @__PURE__ */ R('<div class="drive none svelte-n43wxv"> </div>'), sv = /* @__PURE__ */ R('<p class="error svelte-n43wxv" role="alert"> </p>'), ov = /* @__PURE__ */ R(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function lv(e, t) {
  Rt(t, !0);
  let r = $(t, "error", 3, ""), a = /* @__PURE__ */ se(""), s = /* @__PURE__ */ se(
    null
    // until the first answer
  ), o = /* @__PURE__ */ se(!1), l = /* @__PURE__ */ se(""), i = /* @__PURE__ */ se(""), c = /* @__PURE__ */ se(void 0);
  async function d() {
    y(s, (await Wn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  wn(() => {
    d();
    const h = setInterval(d, 4e3);
    return () => clearInterval(h);
  });
  async function u() {
    y(o, !0), y(i, "");
    try {
      const h = (await Wn.pick()).path;
      h && (y(a, h, !0), await Wr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      y(i, h.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function f(h) {
    y(l, h, !0), y(i, ""), await t.onscan(h), y(l, "");
  }
  Pl(e, {
    title: "Where are the new photos?",
    children: (h, v) => {
      var w = ov(), m = b(Qe(w), 2);
      mt(
        m,
        17,
        () => n(s) ?? [],
        (T) => T.path,
        (T, H) => {
          var j = rv(), X = b(g(j), 2), V = g(X), xe = g(V), te = b(V, 2), le = g(te), oe = b(X, 2), ge = g(oe);
          q(
            (Ee, ne) => {
              j.disabled = !!n(l), ue(j, "title", n(H).path), B(xe, n(H).label || "Card"), B(le, `${Ee ?? ""} · ${ne ?? ""} on it`), B(ge, n(l) === n(H).path ? "Starting…" : "Find new photos");
            },
            [
              () => po(n(H).path, 40),
              () => qn(n(H).used)
            ]
          ), Z("click", j, () => f(n(H).path)), S(T, j);
        },
        (T) => {
          var H = av(), j = g(H);
          q(() => B(j, n(s) ? "Put a card in and it will show up here." : "")), S(T, H);
        }
      );
      var p = b(m, 2), x = b(g(p), 2), k = g(x);
      hc(k);
      var A = b(k, 2), P = g(A), L = b(A, 2);
      let I;
      var Y = g(L);
      Sn(L, (T) => y(c, T), () => n(c));
      var C = b(p, 2);
      {
        var O = (T) => {
          var H = sv(), j = g(H);
          q(() => B(j, n(i) || r())), S(T, H);
        };
        ee(C, (T) => {
          (n(i) || r()) && T(O);
        });
      }
      q(
        (T, H) => {
          ue(k, "title", n(a)), A.disabled = n(o), B(P, n(o) ? "Choosing…" : "Choose…"), I = He(L, 1, "menu", null, I, T), L.disabled = H, B(Y, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), jt("submit", p, (T) => {
        T.preventDefault(), f(n(a));
      }), Uc(k, () => n(a), (T) => y(a, T)), Z("click", A, u), S(h, w);
    },
    $$slots: { default: !0 }
  }), Pt();
}
Lt(["click"]);
var iv = /* @__PURE__ */ R('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), cv = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), uv = /* @__PURE__ */ R('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), dv = /* @__PURE__ */ R('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), fv = /* @__PURE__ */ R('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), hv = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), vv = /* @__PURE__ */ R('<button class="menu">Cancel import</button>'), gv = /* @__PURE__ */ R('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), pv = /* @__PURE__ */ R('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), mv = /* @__PURE__ */ R('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function bv(e, t) {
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
  ], s = /* @__PURE__ */ F(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ F(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ F(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ F(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ F(() => n(l)?.step === "reading" || n(l)?.step === "copying"), d = (w) => n(c) ? qn(w) : wt(w), u = /* @__PURE__ */ F(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), f = /* @__PURE__ */ F(() => n(u) > 0.05 ? Lf(n(l).left) : ""), h = /* @__PURE__ */ F(() => a.filter(([w]) => w === "new" || t.batch?.counts[w])), v = /* @__PURE__ */ F(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ F(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Pl(e, {
      get title() {
        return n(w);
      },
      children: (m, p) => {
        var x = mv(), k = Qe(x), A = g(k), P = b(k, 2);
        {
          var L = (I) => {
            var Y = pv(), C = Qe(Y);
            el(C, () => n(i), (Ee) => {
              var ne = iv();
              let fe;
              var ae = g(ne);
              let be;
              q(
                (ke) => {
                  fe = He(ne, 1, "track svelte-1p70u5a", null, fe, { unknown: t.running && !n(u) }), ue(ne, "aria-label", r[n(o)[n(i)]]), ue(ne, "aria-valuenow", ke), be = It(ae, "", be, {
                    width: `${(n(u) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(u) === null ? void 0 : Math.round(n(u) * 100)
                ]
              ), S(Ee, ne);
            });
            var O = b(C, 2), T = g(O), H = g(T), j = b(T, 2), X = g(j), V = b(O, 2);
            mt(V, 22, () => n(o), (Ee) => Ee, (Ee, ne, fe) => {
              var ae = uv();
              let be;
              var ke = g(ae), Se = g(ke);
              {
                var _e = (Te) => {
                  var we = cv();
                  S(Te, we);
                };
                ee(Se, (Te) => {
                  n(fe) < n(i) && Te(_e);
                });
              }
              var Le = b(ke);
              q(() => {
                ue(ae, "aria-current", n(fe) === n(i) ? "step" : void 0), be = He(ae, 1, "svelte-1p70u5a", null, be, {
                  done: n(fe) < n(i),
                  now: n(fe) === n(i),
                  still: !t.running
                }), B(Le, ` ${r[ne] ?? ""}`);
              }), S(Ee, ae);
            });
            var xe = b(V, 2);
            {
              var te = (Ee) => {
                var ne = fv(), fe = g(ne), ae = g(fe), be = g(ae), ke = b(ae), Se = g(ke), _e = b(fe, 2);
                mt(_e, 17, () => n(h), ([Le, Te]) => Le, (Le, Te) => {
                  var we = /* @__PURE__ */ F(() => la(n(Te), 2));
                  let Pe = () => n(we)[0], K = () => n(we)[1];
                  var Ce = dv(), $e = g(Ce), ut = g($e), rt = b($e), Ge = g(rt);
                  q(
                    (nt) => {
                      He(Ce, 1, vo(Pe()), "svelte-1p70u5a"), B(ut, nt), B(Ge, K());
                    },
                    [
                      () => t.batch?.files ? wt(t.batch.counts[Pe()] ?? 0) : "–"
                    ]
                  ), S(Le, Ce);
                }), q(
                  (Le, Te) => {
                    B(be, Le), B(Se, `found${Te ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? wt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${qn(t.batch.bytes)}` : ""
                  ]
                ), S(Ee, ne);
              };
              ee(xe, (Ee) => {
                n(s) || Ee(te);
              });
            }
            var le = b(xe, 2);
            {
              var oe = (Ee) => {
                var ne = hv(), fe = b(g(ne), 2);
                Z("click", fe, function(...ae) {
                  t.onstop?.apply(this, ae);
                }), S(Ee, ne);
              }, ge = (Ee) => {
                var ne = gv(), fe = g(ne);
                let ae;
                var be = g(fe), ke = b(fe, 2);
                {
                  var Se = (Le) => {
                    var Te = vv();
                    Z("click", Te, function(...we) {
                      t.oncancel?.apply(this, we);
                    }), S(Le, Te);
                  };
                  ee(ke, (Le) => {
                    n(s) || Le(Se);
                  });
                }
                var _e = b(ke, 2);
                q(
                  (Le) => {
                    ae = He(fe, 1, "svelte-1p70u5a", null, ae, Le), B(be, n(v));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(v)) })
                  ]
                ), Z("click", _e, function(...Le) {
                  t.oncontinue?.apply(this, Le);
                }), S(Ee, ne);
              };
              ee(le, (Ee) => {
                t.running ? Ee(oe) : Ee(ge, -1);
              });
            }
            q(
              (Ee) => {
                B(H, `${Ee ?? ""} `), B(X, t.running ? n(f) : "");
              },
              [
                () => n(l)?.total ? `${d(n(l).done)} of ${d(n(l).total)}` : ""
              ]
            ), S(I, Y);
          };
          ee(P, (I) => {
            t.running !== "drop" && I(L);
          });
        }
        q(
          (I) => {
            ue(k, "title", t.batch?.source), B(A, `${I ?? ""} `);
          },
          [
            () => t.batch ? po(t.batch.source, 72) : ""
          ]
        ), S(m, x);
      },
      $$slots: { default: !0 }
    });
  }
  Pt();
}
Lt(["click"]);
var _v = /* @__PURE__ */ R('<p class="quiet svelte-1aecffl"> </p>'), wv = /* @__PURE__ */ R("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), yv = /* @__PURE__ */ R('<!> <main class="svelte-1aecffl"><!></main>', 1);
function xv(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ se(null), a = /* @__PURE__ */ se("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ se(zt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ F(() => n(r)?.batch ?? null), i = /* @__PURE__ */ F(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      y(r, await Wn.status(), !0), y(a, "");
    } catch (m) {
      y(a, m.message, !0);
    }
  }
  async function d(m) {
    try {
      await m(), await c();
    } catch (p) {
      await c(), y(a, p.message, !0);
    }
  }
  Ct(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = m ? `${m}…` : p ?? "Add photos";
  }), wn(() => {
    let m = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), m = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(m);
  });
  function u() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var f = Zn(), h = Qe(f);
  {
    var v = (m) => {
      {
        let p = /* @__PURE__ */ F(() => n(r).error || n(a));
        nv(m, {
          get batch() {
            return n(l);
          },
          onadd: () => d(Wn.add),
          oncancel: () => d(Wn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, w = (m) => {
      var p = yv(), x = Qe(p);
      au(x, {});
      var k = b(x, 2), A = g(k);
      {
        var P = (O) => {
          var T = _v(), H = g(T);
          q(() => B(H, n(a) || "Loading…")), S(O, T);
        }, L = (O) => {
          var T = wv();
          S(O, T);
        }, I = (O) => {
          {
            let T = /* @__PURE__ */ F(() => n(a) || n(r).error);
            lv(O, {
              onscan: (H) => d(() => Wn.scan(H)),
              get error() {
                return n(T);
              }
            });
          }
        }, Y = (O) => {
          lh(O, {
            get batch() {
              return n(l);
            },
            onread: u
          });
        }, C = (O) => {
          {
            let T = /* @__PURE__ */ F(() => n(i) === "start" ? null : n(l)), H = /* @__PURE__ */ F(() => n(a) || n(r).error);
            bv(O, {
              get batch() {
                return n(T);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(H);
              },
              onstop: () => d(Wn.stop),
              oncontinue: () => d(() => n(i) === "adding" ? Wn.add() : Wn.scan()),
              oncancel: () => d(Wn.drop)
            });
          }
        };
        ee(A, (O) => {
          n(r) === null ? O(P) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? O(I, 2) : n(i) === "done" && !n(r).running ? O(Y, 3) : O(C, -1) : O(L, 1);
        });
      }
      S(m, p);
    };
    ee(h, (m) => {
      n(i) === "review" && !n(r).running ? m(v) : m(w, -1);
    });
  }
  S(e, f), Pt();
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
const Fa = "G:\\photos", di = [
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
      value: t ? `${Fa}\\${t}\\${e.key}` : `${Fa}\\${e.key}`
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
  const r = e.slice(0, t), a = Fa.toLowerCase();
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
function to(e) {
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
const Is = (e, t = Tt, r = Tt, a = Tt, s = Tt) => {
  var o = Rv(), l = g(o), i = g(l), c = b(l, 2), d = g(c), u = g(d), f = b(d, 2), h = g(f);
  q(
    (v, w) => {
      He(l, 1, vo(t()), "svelte-1vgp6n7"), B(i, r()), B(u, v), B(h, w);
    },
    [
      () => a() === void 0 ? "…" : wt(a()),
      () => a() === void 0 ? "" : qn(s())
    ]
  ), S(e, o);
};
var Rv = /* @__PURE__ */ R('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Pv = /* @__PURE__ */ R('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function zv(e, t) {
  Rt(t, !0);
  let r = $(t, "counts", 3, null), a = $(t, "files", 3, null), s = $(t, "filesAt", 3, null), o = $(t, "stale", 3, !1), l = $(t, "busy", 3, !1);
  const i = /* @__PURE__ */ F(() => a() === "loading");
  var c = Pv(), d = g(c);
  let u;
  var f = b(g(d), 2), h = g(f);
  Is(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var v = b(h, 2);
  Is(v, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var w = b(d, 2), m = b(g(w), 2), p = g(m);
  let x;
  var k = g(p);
  Is(k, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var A = b(k, 2);
  Is(A, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var P = b(p, 2), L = g(P), I = b(m, 2);
  let Y;
  var C = g(I);
  {
    var O = (X) => {
      var V = hn("This can take half a minute.");
      S(X, V);
    }, T = (X) => {
      var V = hn("Rules changed since this count. Recounting can take half a minute.");
      S(X, V);
    }, H = (X) => {
      var V = hn();
      q(() => B(V, `Saved rules only, counted at ${s() ?? ""}.`)), S(X, V);
    }, j = (X) => {
      var V = hn("Not counted yet.");
      S(X, V);
    };
    ee(C, (X) => {
      n(i) ? X(O) : o() ? X(T, 1) : a() ? X(H, 2) : X(j, -1);
    });
  }
  q(() => {
    u = He(d, 1, "svelte-1vgp6n7", null, u, { busy: l() }), x = He(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(i) }), P.disabled = n(i), B(L, n(i) ? "Counting…" : "Recount"), Y = He(I, 1, "svelte-1vgp6n7", null, Y, { stale: o() });
  }), Z("click", P, function(...X) {
    t.onfiles?.apply(this, X);
  }), S(e, c), Pt();
}
Lt(["click"]);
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
var Lv = /* @__PURE__ */ R('<span class="badge"> </span>'), Nv = /* @__PURE__ */ R('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Iv = /* @__PURE__ */ R('<button class="link">Clear</button>'), Dv = /* @__PURE__ */ R('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Fv = /* @__PURE__ */ R('<span class="n"> </span>'), jv = /* @__PURE__ */ R('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Bv = /* @__PURE__ */ R('<p class="quiet svelte-19tg5h7"> </p>'), qv = /* @__PURE__ */ R('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Hv = /* @__PURE__ */ R('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function cu(e, t) {
  Rt(t, !0);
  let r = $(t, "dimensions", 19, () => []), a = $(t, "filters", 19, () => ({})), s = $(t, "onfilter", 3, () => {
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
  }, i = (P) => {
    const [L, I] = [
      l[r()[P - 1]?.name],
      l[r()[P].name]
    ];
    return L !== void 0 && I !== void 0 && L !== I;
  };
  let c = /* @__PURE__ */ se(zt(hi)), d = /* @__PURE__ */ se("");
  const u = (P) => a()[P] ?? [], f = /* @__PURE__ */ F(() => r().find((P) => P.name === n(c)) ?? r().find((P) => u(P.name).length > 0) ?? r().find(({ one: P, options: L }) => !P && L.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ F(() => n(d).trim().toLowerCase().split(/\s+/)), v = /* @__PURE__ */ F(() => (n(f)?.options ?? []).filter((P) => n(h).every((L) => P.label.toLowerCase().includes(L))));
  function w(P) {
    y(c, hi = P, !0), y(d, "");
  }
  function m(P) {
    P.key !== "Escape" || !n(d) || (P.preventDefault(), P.stopPropagation(), y(d, ""));
  }
  var p = Hv(), x = g(p);
  mt(x, 23, r, (P) => P.name, (P, L, I, Y) => {
    const C = /* @__PURE__ */ F(() => u(n(L).name).length);
    var O = Nv();
    let T;
    var H = g(O), j = g(H), X = b(H, 2);
    {
      var V = (xe) => {
        var te = Lv(), le = g(te);
        q(() => B(le, n(C))), S(xe, te);
      };
      ee(X, (xe) => {
        n(C) && xe(V);
      });
    }
    q(
      (xe) => {
        T = He(O, 1, "item kind svelte-19tg5h7", null, T, xe), ue(O, "aria-selected", n(L) === n(f)), ue(O, "data-current", n(L) === n(f)), B(j, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(f),
          starts: i(n(I))
        })
      ]
    ), Z("click", O, () => w(n(L).name)), S(P, O);
  });
  var k = b(x, 2);
  {
    var A = (P) => {
      var L = qv(), I = g(L), Y = g(I), C = g(Y), O = b(Y, 2);
      {
        var T = (xe) => {
          var te = Iv();
          Z("click", te, () => s()(n(f).name, [])), S(xe, te);
        }, H = /* @__PURE__ */ F(() => u(n(f).name).length);
        ee(O, (xe) => {
          n(H) && xe(T);
        });
      }
      var j = b(I, 2);
      {
        var X = (xe) => {
          var te = Dv();
          q(() => ue(te, "aria-label", `Search ${n(f).title ?? ""}`)), Z("keydown", te, m), Uc(te, () => n(d), (le) => y(d, le)), S(xe, te);
        };
        ee(j, (xe) => {
          n(f).options.length > o && xe(X);
        });
      }
      var V = b(j, 2);
      mt(
        V,
        21,
        () => n(v),
        (xe) => xe.value,
        (xe, te) => {
          const le = /* @__PURE__ */ F(() => Cv(n(f), a(), n(te).value));
          var oe = jv();
          let ge;
          var Ee = g(oe), ne = b(Ee, 2), fe = g(ne), ae = b(ne, 2);
          {
            var be = (ke) => {
              var Se = Fv(), _e = g(Se);
              q((Le) => B(_e, Le), [() => wt(n(te).count)]), S(ke, Se);
            };
            ee(ae, (ke) => {
              n(te).count !== null && ke(be);
            });
          }
          q(() => {
            ge = He(oe, 1, "item", null, ge, { on: n(le) }), ue(oe, "role", n(f).one ? "radio" : "checkbox"), ue(oe, "aria-checked", n(le)), ue(oe, "title", n(te).label), He(Ee, 1, vo(n(f).one ? "tickmark" : "box")), B(fe, n(te).label);
          }), Z("click", oe, () => s()(n(f).name, Ov(n(f), a(), n(te).value))), S(xe, oe);
        },
        (xe) => {
          var te = Bv(), le = g(te);
          q((oe) => B(le, oe), [
            () => n(d) ? `Nothing matches “${n(d).trim()}”` : "Nothing here"
          ]), S(xe, te);
        }
      ), q(() => {
        ue(L, "aria-label", n(f).title), B(C, n(f).title), ue(V, "role", n(f).one ? "radiogroup" : null), ue(V, "aria-label", n(f).one ? n(f).title : null);
      }), S(P, L);
    };
    ee(k, (P) => {
      n(f) && P(A);
    });
  }
  S(e, p), Pt();
}
Lt(["click", "keydown"]);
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
var Zv = /* @__PURE__ */ R('<button class="link">Reset</button>'), Jv = /* @__PURE__ */ R('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Qv = /* @__PURE__ */ R('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), $v = /* @__PURE__ */ R('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function fu(e, t) {
  Rt(t, !0);
  let r = $(t, "groups", 19, () => []), a = $(t, "mix", 19, () => ({})), s = $(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ se(zt({ ...a() }));
  const l = Wc((x) => s()(x), 220);
  _f(() => l.now(Hl(n(o))));
  const i = /* @__PURE__ */ F(() => r().flatMap((x) => x.sliders));
  function c(x, k) {
    y(o, Uv(n(o), x, k), !0), l(Hl(n(o)));
  }
  function d(x) {
    y(o, x, !0), l.now(x);
  }
  var u = $v(), f = g(u), h = b(g(f), 2), v = b(h, 2);
  {
    var w = (x) => {
      var k = Zv();
      Z("click", k, () => d({})), S(x, k);
    }, m = /* @__PURE__ */ F(() => du(n(o)));
    ee(v, (x) => {
      n(m) && x(w);
    });
  }
  var p = b(f, 2);
  mt(p, 21, r, (x) => x.title, (x, k) => {
    var A = Qv(), P = g(A), L = g(P), I = b(P, 2);
    mt(I, 17, () => n(k).sliders, (Y) => Y.name, (Y, C) => {
      const O = /* @__PURE__ */ F(() => Yv(n(o), n(C)));
      var T = Jv();
      let H;
      var j = g(T), X = g(j), V = b(j, 2);
      let xe;
      var te = g(V);
      q(
        (le) => {
          ue(T, "title", n(C).about), H = He(T, 1, "svelte-1t49skv", null, H, { moved: n(C).name in n(o) }), B(X, n(C).label), xe = It(V, "", xe, { "--at": (n(O) + 100) / 200 }), Rr(te, n(O)), ue(te, "aria-label", n(C).label), ue(te, "aria-valuetext", le);
        },
        [
          () => n(O) === 0 ? "Not counted" : `${Math.abs(n(O))}% ${n(O) < 0 ? "less" : "more"}`
        ]
      ), Z("input", te, (le) => c(n(C), le.currentTarget.valueAsNumber)), Z("dblclick", te, () => c(n(C), n(C).start)), S(Y, T);
    }), q(() => B(L, n(k).title)), S(x, A);
  }), Z("click", h, () => d(Gv(n(i)))), S(e, u), Pt();
}
Lt(["click", "input", "dblclick"]);
var eg = /* @__PURE__ */ R('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function rs(e, t) {
  Rt(t, !0);
  let r = $(t, "left", 3, 0), a = /* @__PURE__ */ se(null);
  wn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = eg();
  let o;
  var l = g(s);
  xs(l, () => t.children), Sn(s, (i) => y(a, i), () => n(a)), on(s, (i) => ln?.(i)), q(() => {
    ue(s, "aria-label", t.label), o = It(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    zl?.apply(this, i);
  }), ir(1, s, () => $s, () => ({ duration: 180 })), ir(2, s, () => $s, () => ({ duration: 110 })), S(e, s), Pt();
}
Lt(["keydown"]);
var tg = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), ng = /* @__PURE__ */ R('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), rg = /* @__PURE__ */ R('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), ag = /* @__PURE__ */ R("<!> <!>", 1), sg = /* @__PURE__ */ R('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), og = /* @__PURE__ */ R('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function hu(e, t) {
  Rt(t, !0);
  let r = $(t, "offered", 3, null), a = $(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = $(t, "none", 3, !1), o = $(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ F(() => r()?.levels ?? []), i = /* @__PURE__ */ F(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ se(null);
  function d(A) {
    const P = { ...t.stacking, ...A };
    a().photos > 0 ? y(c, P, !0) : o()(P);
  }
  function u(A) {
    A !== n(i) && d({ level: A === r().default ? null : A });
  }
  var f = og(), h = g(f), v = b(g(h), 2);
  let w;
  var m = b(h, 2);
  {
    var p = (A) => {
      var P = ag(), L = Qe(P);
      {
        var I = (O) => {
          var T = ng(), H = b(g(T), 2);
          mt(H, 21, () => n(l), (V) => V.value, (V, xe) => {
            var te = tg();
            let le;
            var oe = g(te);
            q(() => {
              le = He(te, 1, "segment", null, le, { on: n(xe).value === n(i) }), ue(te, "aria-checked", n(xe).value === n(i)), B(oe, n(xe).label);
            }), Z("click", te, () => u(n(xe).value)), S(V, te);
          });
          var j = b(H, 2), X = g(j);
          q((V) => B(X, V), [
            () => n(l).find((V) => V.value === n(i))?.hint ?? ""
          ]), S(O, T);
        };
        ee(L, (O) => {
          n(l).length && O(I);
        });
      }
      var Y = b(L, 2);
      {
        var C = (O) => {
          var T = rg();
          S(O, T);
        };
        ee(Y, (O) => {
          s() && O(C);
        });
      }
      S(A, P);
    };
    ee(m, (A) => {
      t.stacking.on && A(p);
    });
  }
  var x = b(m, 2);
  {
    var k = (A) => {
      var P = sg(), L = g(P), I = g(L), Y = b(L, 2), C = g(Y), O = b(C, 2);
      q(
        (T) => B(I, `This clears your selection of ${T ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => wt(a().photos)]
      ), Z("click", C, () => y(c, null)), Z("click", O, () => {
        const T = n(c);
        y(c, null), o()(T);
      }), S(A, P);
    };
    ee(x, (A) => {
      n(c) && A(k);
    });
  }
  q(() => {
    ue(h, "aria-checked", t.stacking.on), w = He(v, 1, "switch", null, w, { on: t.stacking.on });
  }), Z("click", h, () => d({ on: !t.stacking.on })), S(e, f), Pt();
}
Lt(["click"]);
const sn = 4, Ya = 220, vu = 380, no = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, vi = 384, lg = 0.9;
function ig(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= vi ? !1 : Math.max(t, r) * a >= vi * lg;
}
const cg = 3;
function gu(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (no[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function mo(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const Nl = 28, ul = 34, ug = 24, ro = 28, pu = 14, gi = 6, dg = 2, fg = 0.375, hg = 0.95, vg = 2e-3, gg = 0.01, pg = 0.12, mg = 960, bg = 0.02, _g = 800, wg = 640, yg = 1.5, xg = 3, Il = 8;
function zr(e, t, r) {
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
  let d = s && t > 0 ? zr(e, t - 1, s) : void 0;
  for (let f = t; f < e.length; f++) {
    const h = Math.round(mo(e[f]) * pi) / pi, v = s ? zr(e, f, s) : d;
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
      const v = u(f + 1, h), w = o ? (ro + sn) * u(f, h) + pu * v : (Nl - sn) * v;
      return (r - sn * (h - f - 1) - w + i[h - t] - i[f - t]) / (l[h - t] - l[f - t]);
    }
  };
}
function Sg(e, t, r, a, s, { fill: o, starts: l, started: i }) {
  const c = t - e, d = new Uint8Array(c);
  for (let m = e, p; m < t; m = p) {
    for (p = m + 1; p < t && !l(p); ) p++;
    (s || !l(m) || o(m, p) < r * hg) && d.fill(1, m - e, p - e);
  }
  const u = (m) => m === e || m === t || l(m) || d[m - e] === 1, f = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), v = new Uint8Array(c + 1);
  f[0] = 0;
  for (let m = e + 1; m <= t; m++) {
    if (!u(m)) continue;
    const p = m === t ? a : l(m), x = d[m - 1 - e];
    for (let k = m - 1; k >= e && !(d[k - e] !== x || x && !s && i(k + 1, m)); k--) {
      if (!u(k)) continue;
      const A = o(k, m);
      let P = Math.log(A / r) ** 2;
      if (A < r && P >= f[m - e]) break;
      let L = 0;
      if (A > r) {
        const Y = vg + (p ? gg : pg) * (1 - r / A);
        m === t && !a ? P = 0 : !s && Y < P && ([P, L] = [Y, 1]);
      }
      s && !l(k) && i(k + 1, m) && (P += bg);
      const I = f[k - e] + P;
      I < f[m - e] && (f[m - e] = I, h[m - e] = k, v[m - e] = L);
    }
  }
  const w = [];
  for (let m = t; m > e; m = w[0].from) {
    const p = h[m - e];
    w.unshift({ from: p, to: m, height: o(p, m), short: v[m - e] === 1 });
  }
  return w;
}
function Mg(e, t, r, a, s, o, l, i, c) {
  const d = a || !l ? e.length : e.length - Il, u = kg(e, t, r, o, l, i), f = r <= wg && c >= vu, h = f ? r * yg : c / (1 + fg * c / r), v = f ? r * xg : _g, w = r <= mg;
  let m = t, p = t;
  for (; m < d; ) {
    for (; p < d && u.wide(m, p) * h < r * gi; ) p++;
    const x = u.wide(m, p) * h < r * gi;
    if (x && !a) break;
    const k = Sg(m, p, h, x, w, u);
    x || (k.length = Math.max(1, k.length - dg));
    for (const A of k) {
      const P = A.short || A.height > v;
      s(A.from, A.to, Math.round(P ? h : A.height), P), m = A.to;
    }
  }
  return m;
}
function dl(e, t, r, a, s, o, l = null, i = !1, c = Ya) {
  const d = e[e.length - 1];
  let u = d ? d.top + d.height + sn : 0;
  return Mg(t, r, a, s, (h, v, w, m = !1) => {
    const p = [];
    for (let k = h; l && k < v; k++) {
      const A = zr(t, k, l), P = k > 0 ? zr(t, k - 1, l) : void 0;
      A !== P && p.push({ at: k, day: A, month: P === void 0 || A?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const x = p.length && !i ? ul + (h > 0 ? ug : 0) : 0;
    e.push({ top: u + x, height: w, from: h, to: v, lead: x, loose: m, days: p, beside: i }), u += x + w + sn;
  }, o, l, i, c);
}
function Lr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((u) => u.at === l) && (e.beside ? o += ro + sn + (l > e.from ? pu : 0) : l > e.from && (o += Nl - sn));
    const i = gu(a, t[l]), c = Math.round(mo(t[l]) * (e.height - i)), d = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: d, dy: i }), o += d + sn;
  }
  return s;
}
function Lo(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Lr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - sn - ro;
    return { ...o, beside: !0, leads: l === 0, x: i, w: ro, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], d = c ? s[c.at - e.from].x - Nl / 2 : r;
    return { ...o, x: i.x, w: d - i.x, top: e.top - ul, height: ul };
  });
}
function Eg(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function fl(e, t) {
  return no[e] ? Eg(t, no[e].steps.length) : [];
}
function Dl(e, t, r, a) {
  const { steps: s, lean: o } = no[e], l = Math.min(o, r * 0.1 / s.reduce((c, d) => c + d, 0));
  let i = 0;
  return s.slice(0, t).map((c, d) => {
    i += c;
    const u = 1 - 2 * i * l / r, f = (h) => ({ y: -h - a * (1 - u) / 2, s: u });
    return { rest: f(i), open: f(i + cg * (d + 1) / t) };
  });
}
function No(e, t, r, a, s) {
  const o = xn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const d of Lr(c, t, r, s))
        c.top + d.dy > a.bottom || d.x <= a.right && d.x + d.w >= a.left && l.push(d.index);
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
const ja = [95, 125, 165, Ya, 290, vu], Fl = ja.flatMap((e, t) => t ? [Math.round(Math.sqrt(ja[t - 1] * e)), e] : [e]);
function za(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return Fl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const gs = ja[0], jl = ja[ja.length - 1], mu = "photos.zoom";
function fs(e, t, r = ja) {
  const a = za(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function bu(e) {
  return 100 * Math.log(e / gs) / Math.log(jl / gs);
}
function _u(e) {
  return Math.round(gs * (jl / gs) ** (e / 100));
}
function Tg() {
  const e = Number(localStorage.getItem(mu));
  return e >= gs && e <= jl ? e : Ya;
}
function Ag(e) {
  return localStorage.setItem(mu, String(e)), e;
}
var Rg = /* @__PURE__ */ R('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Pg = /* @__PURE__ */ R('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function mi(e, t) {
  Rt(t, !0);
  const r = (f, h = Tt, v = Tt, w = Tt, m = Tt, p = Tt, x = Tt, k = Tt, A = Tt) => {
    const P = /* @__PURE__ */ F(() => fs(t.size, h()));
    var L = Rg(), I = g(L), Y = g(I);
    q(() => {
      ue(L, "title", w()), ue(L, "aria-label", v()), ue(L, "aria-disabled", n(P) === null), ue(Y, "x", m()), ue(Y, "y", p()), ue(Y, "width", x()), ue(Y, "height", k()), ue(Y, "rx", A());
    }), Z("click", L, () => n(P) !== null && t.onzoom(n(P))), S(f, L);
  }, a = /* @__PURE__ */ F(() => bu(t.size));
  function s(f) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[f.key];
    if (!h) return;
    f.preventDefault();
    const v = fs(t.size, h, Fl);
    v !== null && t.onzoom(v);
  }
  var o = Pg(), l = g(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = b(l, 2);
  let c;
  var d = b(g(i), 6), u = b(i, 2);
  r(u, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (f) => {
      c = It(i, "", c, { "--at": n(a) / 100 }), ue(d, "aria-valuetext", `${f ?? ""} pixels tall`), Rr(d, n(a));
    },
    [() => za(t.size)]
  ), Z("keydown", d, s), Z("input", d, (f) => t.onzoom(_u(f.currentTarget.valueAsNumber))), S(e, o), Pt();
}
Lt(["click", "keydown", "input"]);
var zg = /* @__PURE__ */ R('<span class="badge"> </span>'), Cg = /* @__PURE__ */ R("Filters<!>", 1), Og = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Lg = /* @__PURE__ */ R('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Ng = /* @__PURE__ */ R('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Ig = /* @__PURE__ */ R('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Dg = /* @__PURE__ */ R('<button class="link svelte-zne36e">Clear all</button>'), Fg = /* @__PURE__ */ R("<div><!> <!></div>"), jg = /* @__PURE__ */ R('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Bg = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qg = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), Hg = /* @__PURE__ */ R('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Yg = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Ug = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Kg = /* @__PURE__ */ R('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Wg = /* @__PURE__ */ R('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Gg = /* @__PURE__ */ R('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Xg = /* @__PURE__ */ R('<button class="menu go">Stack these</button>'), Vg = /* @__PURE__ */ R('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Zg = /* @__PURE__ */ R('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Jg = /* @__PURE__ */ R('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Qg = /* @__PURE__ */ R('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function $g(e, t) {
  Rt(t, !0);
  const r = (U, he = Tt, Ye) => {
    let Xe = /* @__PURE__ */ bs(() => ml(Ye?.(), !1));
    var Fe = Og();
    let Ie;
    var je = g(Fe);
    {
      var Ue = (at) => {
        var gt = hn();
        q(() => B(gt, n(ke))), S(at, gt);
      }, De = (at) => {
        var gt = hn("Style");
        S(at, gt);
      }, ct = (at) => {
        var gt = Cg(), Bt = b(Qe(gt));
        {
          var Xt = (Nt) => {
            var Yt = zg(), de = g(Yt);
            q(() => B(de, n(Se))), S(Nt, Yt);
          };
          ee(Bt, (Nt) => {
            n(Se) && Nt(Xt);
          });
        }
        S(at, gt);
      }, vt = (at) => {
        var gt = hn();
        q(() => B(gt, i().on ? "Stacks" : "Stacks off")), S(at, gt);
      };
      ee(je, (at) => {
        he() === "sort" ? at(Ue) : he() === "mix" ? at(De, 1) : he() === "filters" ? at(ct, 2) : at(vt, -1);
      });
    }
    q(() => {
      Ie = He(Fe, 1, "menu svelte-zne36e", null, Ie, { open: n(le) === he(), on: n(Xe) }), ue(Fe, "aria-expanded", n(le) === he());
    }), Z("click", Fe, (at) => $e(he(), at)), S(U, Fe);
  };
  let a = $(t, "facets", 3, null), s = $(t, "filters", 19, () => ({})), o = $(t, "sort", 3, "newest"), l = $(t, "dates", 3, null), i = $(t, "stacking", 19, () => ({ on: !1, level: null })), c = $(t, "total", 3, null), d = $(t, "tiles", 3, null), u = $(t, "stacked", 3, null), f = $(t, "loading", 3, !1), h = $(t, "day", 3, null), v = $(t, "selecting", 3, !1), w = $(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = $(t, "onfilter", 3, () => {
  }), p = $(t, "onsort", 3, () => {
  }), x = $(t, "mixes", 3, null), k = $(t, "mix", 19, () => ({})), A = $(t, "onmix", 3, () => {
  }), P = $(t, "ondates", 3, () => {
  }), L = $(t, "onstack", 3, () => {
  }), I = $(t, "onzoom", 3, () => {
  }), Y = $(t, "onclear", 3, () => {
  }), C = $(t, "onday", 3, () => {
  }), O = $(t, "onleaveday", 3, () => {
  }), T = $(t, "onselecting", 3, () => {
  }), H = $(t, "oncopy", 3, () => {
  }), j = $(t, "ondeselect", 3, () => {
  }), X = $(t, "onstackthese", 3, null), V = $(t, "fixing", 3, !1), xe = $(t, "ontriage", 3, () => {
  }), te = $(t, "onsignout", 3, null), le = /* @__PURE__ */ se(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), oe = /* @__PURE__ */ se(null), ge = /* @__PURE__ */ se(0), Ee = /* @__PURE__ */ se(null);
  const ne = /* @__PURE__ */ F(() => d() ?? c()), fe = /* @__PURE__ */ F(() => i().on ? u() ?? 0 : 0), ae = /* @__PURE__ */ F(() => lu(a(), s())), be = /* @__PURE__ */ F(() => a()?.sorts ?? []), ke = /* @__PURE__ */ F(() => n(be).find((U) => U.value === o())?.label ?? o()), Se = /* @__PURE__ */ F(() => Object.values(s()).reduce((U, he) => U + he.length, 0)), _e = /* @__PURE__ */ F(() => iu(n(ae), s()));
  function Le(U) {
    m()(U.dimension, s()[U.dimension].filter((he) => he !== U.value));
  }
  let Te = /* @__PURE__ */ se(!1);
  const we = /* @__PURE__ */ F(() => n(le) === "filters" ? n(Te) : n(_e).length > 0), Pe = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, K = /* @__PURE__ */ F(() => Math.min(Pe[n(le)] ?? 0, n(ge))), Ce = /* @__PURE__ */ F(() => Math.max(0, Math.min((n(Ee)?.offsetLeft ?? 0) - 13, n(ge) - n(K))));
  function $e(U, he) {
    y(Ee, he.currentTarget, !0), y(Te, n(_e).length > 0), y(le, n(le) === U ? "" : U, !0);
  }
  function ut() {
    y(le, ""), n(Ee)?.focus({ preventScroll: !0 });
  }
  function rt(U) {
    U.key === "Escape" && n(le) && ut();
  }
  function Ge(U) {
    n(le) && !U.target.closest(".popover, [aria-haspopup]") && y(le, "");
  }
  function nt(U) {
    n(le) && !U.target.closest(".popover, [aria-haspopup]") && y(le, "");
  }
  Ct(() => {
    h()?.day, y(le, "");
  }), wn(() => {
    const U = new ResizeObserver(([he]) => {
      const Ye = Math.round(he.borderBoxSize?.[0]?.blockSize ?? he.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ye + "px");
    });
    return U.observe(n(oe)), () => {
      U.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var et = Qg();
  jt("keydown", fn, rt), jt("pointerdown", fn, Ge), jt("focusin", fn, nt);
  var dt = Qe(et), ht = g(dt), St = g(ht);
  let ze;
  var tt = g(St), Je = g(tt), ft = g(Je), qe = b(Je, 2), Ke = g(qe), _t = b(qe, 2);
  {
    var Ot = (U) => {
      var he = Lg(), Ye = b(Qe(he), 2), Xe = g(Ye), Fe = b(Ye, 2), Ie = g(Fe);
      q(
        (je) => {
          B(Xe, je), B(Ie, n(fe) === 1 ? "stack" : "stacks");
        },
        [() => wt(n(fe))]
      ), S(U, he);
    };
    ee(_t, (U) => {
      n(fe) && U(Ot);
    });
  }
  on(St, (U) => ln?.(U));
  var Ht = b(ht, 2), W = g(Ht);
  let J;
  var ye = g(W);
  {
    var Oe = (U) => {
      var he = Ng(), Ye = Qe(he), Xe = g(Ye), Fe = b(Ye, 2), Ie = g(Fe), je = b(Ie, 2), Ue = g(je), De = b(je, 2), ct = b(Fe, 2), vt = g(ct);
      r(vt, () => "stacks", () => !i().on);
      var at = b(vt, 2);
      mi(at, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return I();
        }
      });
      var gt = b(at, 2);
      cl(gt, {}), q(
        (Bt, Xt, Nt) => {
          ue(Ie, "title", Bt), Ie.disabled = !h().previous, B(Ue, Xt), ue(De, "title", Nt), De.disabled = !h().next;
        },
        [
          () => h().previous ? Or(h().previous) : "No earlier photos",
          () => Or(h().day),
          () => h().next ? Or(h().next) : "No later photos"
        ]
      ), Z("click", Xe, () => O()()), Z("click", Ie, () => C()(h().previous)), Z("click", De, () => C()(h().next)), S(U, he);
    }, st = (U) => {
      var he = jg(), Ye = Qe(he), Xe = g(Ye);
      r(Xe, () => "sort");
      var Fe = b(Xe, 2);
      {
        var Ie = (de) => {
          {
            let Ne = /* @__PURE__ */ F(() => du(k()));
            r(de, () => "mix", () => n(Ne));
          }
        };
        ee(Fe, (de) => {
          x() && de(Ie);
        });
      }
      var je = b(Fe, 2);
      r(je, () => "filters", () => n(Se) > 0);
      var Ue = b(je, 2);
      r(Ue, () => "stacks", () => !i().on);
      var De = b(Ue, 2);
      let ct;
      var vt = b(De, 2);
      {
        var at = (de) => {
          var Ne = Fg();
          let We;
          var kt = g(Ne);
          mt(kt, 17, () => n(_e), (At) => At.dimension + " " + At.value, (At, Ut) => {
            var Pn = Ig(), Fn = g(Pn), Re = g(Fn);
            q(() => {
              ue(Pn, "title", `${n(Ut).title ?? ""}: ${n(Ut).label ?? ""}`), ue(Pn, "aria-label", `Remove ${n(Ut).title ?? ""}: ${n(Ut).label ?? ""}`), B(Re, n(Ut).label);
            }), Z("click", Pn, () => Le(n(Ut))), S(At, Pn);
          });
          var Vt = b(kt, 2);
          {
            var Jt = (At) => {
              var Ut = Dg();
              Z("click", Ut, () => Y()()), S(At, Ut);
            };
            ee(Vt, (At) => {
              n(_e).length > 1 && At(Jt);
            });
          }
          q(() => We = He(Ne, 1, "chips svelte-zne36e", null, We, { waiting: !n(we) })), S(de, Ne);
        };
        ee(vt, (de) => {
          (n(_e).length || n(we)) && de(at);
        });
      }
      var gt = b(Ye, 2), Bt = g(gt);
      mi(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return I();
        }
      });
      var Xt = b(Bt, 2);
      cl(Xt, {});
      var Nt = b(Xt, 2);
      let Yt;
      q(() => {
        ct = He(De, 1, "menu svelte-zne36e", null, ct, { on: v() }), ue(De, "aria-checked", v()), Yt = He(Nt, 1, "menu round svelte-zne36e", null, Yt, { open: n(le) === "more" }), ue(Nt, "aria-expanded", n(le) === "more");
      }), Z("click", De, () => T()(!v())), Z("click", Nt, (de) => $e("more", de)), S(U, he);
    };
    ee(ye, (U) => {
      h() ? U(Oe) : U(st, -1);
    });
  }
  on(W, (U) => ln?.(U));
  var ot = b(W, 2);
  {
    var Ve = (U) => {
      rs(U, {
        label: "Sort",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (he, Ye) => {
          var Xe = Yg(), Fe = Qe(Xe);
          mt(Fe, 23, () => n(be), (Ue) => Ue.value, (Ue, De, ct) => {
            var vt = Bg();
            let at;
            var gt = g(vt), Bt = g(gt);
            q(() => {
              at = He(vt, 1, "item svelte-zne36e", null, at, {
                pair: n(ct) > 0 && n(ct) % 2 === 0,
                on: n(De).value === o()
              }), ue(vt, "aria-checked", n(De).value === o()), ue(vt, "data-current", n(De).value === o()), B(Bt, n(De).label);
            }), Z("click", vt, () => {
              p()(n(De).value), ut();
            }), S(Ue, vt);
          });
          var Ie = b(Fe, 2);
          {
            var je = (Ue) => {
              var De = Hg(), ct = b(g(De), 2);
              mt(ct, 21, () => Al, (vt) => vt.value, (vt, at) => {
                var gt = qg();
                let Bt;
                var Xt = g(gt);
                q(() => {
                  Bt = He(gt, 1, "segment", null, Bt, { on: n(at).value === l() }), ue(gt, "aria-checked", n(at).value === l()), B(Xt, n(at).label);
                }), Z("click", gt, () => P()(n(at).value)), S(vt, gt);
              }), S(Ue, De);
            };
            ee(Ie, (Ue) => {
              l() !== null && Ue(je);
            });
          }
          S(he, Xe);
        },
        $$slots: { default: !0 }
      });
    }, D = (U) => {
      rs(U, {
        label: "Style",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (he, Ye) => {
          fu(he, {
            get groups() {
              return x();
            },
            get mix() {
              return k();
            },
            get onmix() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, pe = (U) => {
      rs(U, {
        label: "Filters",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (he, Ye) => {
          cu(he, {
            get dimensions() {
              return n(ae);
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
    }, Ae = (U) => {
      rs(U, {
        label: "Stacks",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (he, Ye) => {
          {
            let Xe = /* @__PURE__ */ F(() => a()?.stacking), Fe = /* @__PURE__ */ F(() => !f() && c() !== null && c() === d());
            hu(he, {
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
                return n(Fe);
              },
              get onstack() {
                return L();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Q = (U) => {
      rs(U, {
        label: "More",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (he, Ye) => {
          var Xe = Wg(), Fe = g(Xe);
          {
            var Ie = (Ue) => {
              var De = Ug();
              Z("click", De, () => te()()), S(Ue, De);
            }, je = (Ue) => {
              var De = Kg(), ct = Qe(De), vt = b(ct, 2);
              Z("click", ct, () => location.assign("/add")), Z("click", vt, () => xe()()), S(Ue, De);
            };
            ee(Fe, (Ue) => {
              te() ? Ue(Ie) : Ue(je, -1);
            });
          }
          S(he, Xe);
        },
        $$slots: { default: !0 }
      });
    };
    ee(ot, (U) => {
      n(le) === "sort" ? U(Ve) : n(le) === "mix" && x() ? U(D, 1) : n(le) === "filters" ? U(pe, 2) : n(le) === "stacks" ? U(Ae, 3) : n(le) === "more" && U(Q, 4);
    });
  }
  Sn(dt, (U) => y(oe, U), () => n(oe));
  var ce = b(dt, 2);
  {
    var me = (U) => {
      var he = Jg(), Ye = g(he);
      {
        var Xe = (Ie) => {
          var je = Vg(), Ue = Qe(je), De = g(Ue), ct = g(De), vt = b(De, 2), at = g(vt), gt = b(vt, 2);
          {
            var Bt = (Ne) => {
              var We = Gg(), kt = b(Qe(We), 2), Vt = g(kt), Jt = b(kt, 2), At = g(Jt);
              q(
                (Ut) => {
                  B(Vt, Ut), B(At, w().stacks === 1 ? "stack" : "stacks");
                },
                [() => wt(w().stacks)]
              ), S(Ne, We);
            };
            ee(gt, (Ne) => {
              w().stacks && Ne(Bt);
            });
          }
          var Xt = b(Ue, 2);
          {
            var Nt = (Ne) => {
              var We = Xg();
              q(() => We.disabled = V()), Z("click", We, () => X()()), S(Ne, We);
            };
            ee(Xt, (Ne) => {
              X() && Ne(Nt);
            });
          }
          var Yt = b(Xt, 2), de = b(Yt, 2);
          q(
            (Ne) => {
              B(ct, Ne), B(at, w().photos === 1 ? "photo" : "photos");
            },
            [() => wt(w().photos)]
          ), Z("click", Yt, () => H()()), Z("click", de, () => j()()), S(Ie, je);
        }, Fe = (Ie) => {
          var je = Zg(), Ue = b(Qe(je), 2);
          Z("click", Ue, () => T()(!1)), S(Ie, je);
        };
        ee(Ye, (Ie) => {
          w().photos ? Ie(Xe) : Ie(Fe, -1);
        });
      }
      on(he, (Ie) => ln?.(Ie)), ir(1, he, () => eo, () => ({ duration: 180 })), ir(2, he, () => eo, () => ({ duration: 120 })), S(U, he);
    };
    ee(ce, (U) => {
      v() && !h() && U(me);
    });
  }
  q(
    (U) => {
      ze = He(St, 1, "glass lifts tally svelte-zne36e", null, ze, { paired: i().on, loading: f() }), ue(St, "aria-busy", f()), B(ft, U), B(Ke, n(ne) === 1 ? "photo" : "photos"), J = He(W, 1, "glass lifts bar svelte-zne36e", null, J, { chipped: n(we) });
    },
    [() => n(ne) === null ? "…" : wt(n(ne))]
  ), Gr(Ht, "clientWidth", (U) => y(ge, U)), S(e, et), Pt();
}
Lt(["click"]);
function ep(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function tp(e, { delay: t = 0, duration: r = 400, easing: a = ep, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), d = s === "y" ? ["top", "bottom"] : ["left", "right"], u = d.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), f = parseFloat(o[`padding${u[0]}`]), h = parseFloat(o[`padding${u[1]}`]), v = parseFloat(o[`margin${u[0]}`]), w = parseFloat(o[`margin${u[1]}`]), m = parseFloat(
    o[`border${u[0]}Width`]
  ), p = parseFloat(
    o[`border${u[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${d[0]}: ${x * f}px;padding-${d[1]}: ${x * h}px;margin-${d[0]}: ${x * v}px;margin-${d[1]}: ${x * w}px;border-${d[0]}-width: ${x * m}px;border-${d[1]}-width: ${x * p}px;min-${i}: 0`
  };
}
var np = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function ps(e, t) {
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
  q(() => ue(s, "d", r[t.name])), S(e, a);
}
var rp = /* @__PURE__ */ R('<div role="dialog" tabindex="-1"><!></div>');
function as(e, t) {
  Rt(t, !0);
  let r = $(t, "slim", 3, !1), a = /* @__PURE__ */ se(null);
  wn(() => n(a).focus({ preventScroll: !0 }));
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
  xs(i, () => t.children), Sn(o, (c) => y(a, c), () => n(a)), on(o, (c) => ln?.(c)), q(() => {
    l = He(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ue(o, "aria-label", t.label);
  }), Z("keydown", o, function(...c) {
    zl?.apply(this, c);
  }), ir(1, o, () => s, () => ({ duration: 240 })), ir(2, o, () => s, () => ({ duration: 120 })), S(e, o), Pt();
}
Lt(["keydown"]);
var ap = /* @__PURE__ */ R('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function sp(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ se(!1);
  const a = /* @__PURE__ */ F(() => bu(t.size) / 100);
  function s(m) {
    const p = fs(t.size, m);
    p !== null && t.onzoom(p);
  }
  function o(m) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    p && (m.preventDefault(), m.stopPropagation(), s(p));
  }
  var l = ap();
  let i, c;
  var d = g(l), u = g(d);
  ps(u, { name: "smaller" });
  var f = b(d, 2), h = b(g(f), 4), v = b(f, 2), w = g(v);
  ps(w, { name: "larger" }), q(
    (m, p) => {
      i = He(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = It(l, "", c, { "--at": n(a) }), d.disabled = m, ue(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), Rr(h, n(a) * 100), v.disabled = p;
    },
    [
      () => fs(t.size, -1) === null,
      () => fs(t.size, 1) === null
    ]
  ), Z("click", d, () => s(-1)), Z("input", h, (m) => t.onzoom(_u(m.currentTarget.valueAsNumber))), Z("keydown", h, o), Z("pointerdown", h, () => y(r, !0)), Z("pointerup", h, () => y(r, !1)), jt("pointercancel", h, () => y(r, !1)), Z("change", h, () => y(r, !1)), Z("click", v, () => s(1)), S(e, l), Pt();
}
Lt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ka = (e, t = Tt, r = Tt, a = Tt, s) => {
  let o = /* @__PURE__ */ bs(() => ml(s?.(), !1));
  var l = ip(), i = g(l);
  ps(i, {
    get name() {
      return t();
    }
  }), q(() => {
    ue(l, "aria-label", r()), l.disabled = n(o);
  }), Z("click", l, function(...c) {
    a()?.apply(this, c);
  }), S(e, l);
}, bi = (e, t = Tt, r = Tt, a = Tt, s = Tt) => {
  var o = dp();
  mt(o, 21, r, (l) => l.value, (l, i) => {
    var c = up();
    let d;
    var u = g(c);
    q(() => {
      d = He(c, 1, "segment svelte-cmxzsd", null, d, { on: n(i).value === a() }), ue(c, "aria-checked", n(i).value === a()), B(u, n(i).label);
    }), Z("click", c, () => s()(n(i).value)), S(l, c);
  }), q(() => ue(o, "aria-label", t())), S(e, o);
};
var op = /* @__PURE__ */ R('<span class="badge svelte-cmxzsd"> </span>'), lp = /* @__PURE__ */ R('<button aria-haspopup="dialog"><!> <!></button>'), ip = /* @__PURE__ */ R('<button class="tool svelte-cmxzsd"><!></button>'), cp = /* @__PURE__ */ R("<!> <!> <!>", 1), up = /* @__PURE__ */ R('<button role="radio" data-item=""> </button>'), dp = /* @__PURE__ */ R('<div class="segments" role="radiogroup" data-row=""></div>'), fp = /* @__PURE__ */ R('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), hp = /* @__PURE__ */ R('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), vp = /* @__PURE__ */ R('<div class="chips svelte-cmxzsd"></div>'), gp = /* @__PURE__ */ R('<small class="svelte-cmxzsd"> </small>'), pp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd"> </strong> <!>', 1), mp = /* @__PURE__ */ R('<strong class="svelte-cmxzsd">Tap photos</strong>'), bp = /* @__PURE__ */ R('<button class="word go svelte-cmxzsd">Stack</button>'), _p = /* @__PURE__ */ R('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), wp = /* @__PURE__ */ R('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), yp = /* @__PURE__ */ R("<!> <!> <!> <!>", 1), xp = /* @__PURE__ */ R("<!> <!> <!> <!> <!>", 1), kp = /* @__PURE__ */ R('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Sp = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Mp = /* @__PURE__ */ R('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Ep = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><!></section>'), Tp = /* @__PURE__ */ R('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Ap = /* @__PURE__ */ R('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Rp = /* @__PURE__ */ R('<div class="styles svelte-cmxzsd"><!></div>'), Pp = /* @__PURE__ */ R('<div class="stacks svelte-cmxzsd"><!></div>'), zp = /* @__PURE__ */ R('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Cp(e, t) {
  Rt(t, !0);
  const r = (Q, ce = Tt, me = Tt, U = Tt, he) => {
    let Ye = /* @__PURE__ */ bs(() => ml(he?.(), 0));
    var Xe = lp();
    let Fe;
    var Ie = g(Xe);
    ps(Ie, {
      get name() {
        return me();
      }
    });
    var je = b(Ie, 2);
    {
      var Ue = (De) => {
        var ct = op(), vt = g(ct);
        q(() => B(vt, n(Ye))), S(De, ct);
      };
      ee(je, (De) => {
        n(Ye) && De(Ue);
      });
    }
    q(() => {
      Fe = He(Xe, 1, "tool svelte-cmxzsd", null, Fe, { on: n(te) === ce() }), ue(Xe, "aria-label", U()), ue(Xe, "aria-expanded", n(te) === ce());
    }), Z("click", Xe, (De) => $e(ce(), De)), S(Q, Xe);
  }, a = (Q) => {
    var ce = cp(), me = Qe(ce);
    r(me, () => "stacks", () => "stacks", () => "Stacks");
    var U = b(me, 2);
    r(U, () => "zoom", () => "zoom", () => "Zoom");
    var he = b(U, 2);
    ka(he, () => n(Ee) === "dark" ? "sun" : "moon", () => n(Ee) === "dark" ? "White background" : "Black background", () => () => y(Ee, Ol(n(Ee) === "dark" ? "light" : "dark"), !0)), S(Q, ce);
  };
  let s = $(t, "facets", 3, null), o = $(t, "filters", 19, () => ({})), l = $(t, "sort", 3, "newest"), i = $(t, "dates", 3, null), c = $(t, "stacking", 19, () => ({ on: !1, level: null })), d = $(t, "total", 3, null), u = $(t, "tiles", 3, null), f = $(t, "stacked", 3, null), h = $(t, "loading", 3, !1), v = $(t, "day", 3, null), w = $(t, "selecting", 3, !1), m = $(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = $(t, "onfilter", 3, () => {
  }), x = $(t, "onsort", 3, () => {
  }), k = $(t, "mixes", 3, null), A = $(t, "mix", 19, () => ({})), P = $(t, "onmix", 3, () => {
  }), L = $(t, "ondates", 3, () => {
  }), I = $(t, "onstack", 3, () => {
  }), Y = $(t, "onzoom", 3, () => {
  }), C = $(t, "onclear", 3, () => {
  }), O = $(t, "onday", 3, () => {
  }), T = $(t, "onleaveday", 3, () => {
  }), H = $(t, "onselecting", 3, () => {
  }), j = $(t, "oncopy", 3, () => {
  }), X = $(t, "onstackthese", 3, null), V = $(t, "fixing", 3, !1), xe = $(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), te = /* @__PURE__ */ se(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), le = /* @__PURE__ */ se(0), oe = null, ge = /* @__PURE__ */ se(null), Ee = /* @__PURE__ */ se(zt(Cl())), ne = /* @__PURE__ */ se(
    !1
    // the corner's icon has opened into its words
  );
  const fe = /* @__PURE__ */ F(() => u() ?? d()), ae = /* @__PURE__ */ F(() => c().on ? f() ?? 0 : 0), be = /* @__PURE__ */ F(() => lu(s(), o())), ke = /* @__PURE__ */ F(() => iu(n(be), o())), Se = /* @__PURE__ */ F(() => w() && !v()), _e = (Q, ce) => `${wt(Q)} ${Q === 1 ? ce : ce + "s"}`, Le = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Te = /* @__PURE__ */ F(() => s()?.sorts ?? []), we = /* @__PURE__ */ F(() => n(Te).flatMap((Q, ce) => ce % 2 ? [] : [
    {
      name: Le[Q.value] ?? Q.label,
      ways: n(Te).slice(ce, ce + 2)
    }
  ])), Pe = /* @__PURE__ */ F(() => n(we).find(({ ways: Q }) => Q.some((ce) => ce.value === l()))), K = /* @__PURE__ */ F(() => n(Te).find((Q) => Q.value === l())?.label ?? "");
  function Ce(Q) {
    p()(Q.dimension, o()[Q.dimension].filter((ce) => ce !== Q.value));
  }
  function $e(Q, ce) {
    oe = ce.currentTarget;
    const { left: me, width: U } = oe.getBoundingClientRect();
    y(le, me + U / 2), y(te, n(te) === Q ? "" : Q, !0);
  }
  function ut(Q) {
    Q.key !== "Escape" || !n(te) || (y(te, ""), oe?.focus({ preventScroll: !0 }));
  }
  function rt() {
    n(ne) && xe()(), y(ne, !n(ne));
  }
  Ct(() => {
    if (!n(ne)) return;
    const Q = setTimeout(() => y(ne, !1), 5e3);
    return () => clearTimeout(Q);
  });
  function Ge(Q) {
    Q.target.closest(".out") || y(ne, !1), !(!n(te) || Q.target.closest(".popover, .pill")) && (Q.preventDefault(), Q.stopPropagation(), y(te, ""));
  }
  Ct(() => {
    v()?.day, n(Se), y(te, "");
  }), Ct(() => document.documentElement.style.setProperty("--rail", n(te) ? "hidden" : "visible"));
  const nt = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  wn(() => {
    const Q = document.documentElement.style, ce = new ResizeObserver(() => Q.setProperty("--header-h", `calc(${n(ge).offsetHeight}px - var(--header-top))`));
    ce.observe(n(ge));
    for (const [me, U] of Object.entries(nt)) Q.setProperty(me, U);
    return () => {
      ce.disconnect();
      for (const me in nt) Q.removeProperty(me);
    };
  });
  var et = zp();
  jt("keydown", fn, ut), jt("click", fn, Ge, !0);
  var dt = Qe(et), ht = g(dt);
  let St;
  var ze = g(ht), tt = b(ht, 2), Je = g(tt), ft = b(tt, 2);
  {
    var qe = (Q) => {
      var ce = fp();
      let me;
      var U = g(ce);
      ps(U, { name: "out" }), q(() => {
        me = He(ce, 1, "out svelte-cmxzsd", null, me, { open: n(ne) }), ue(ce, "aria-expanded", n(ne));
      }), Z("click", ce, rt), S(Q, ce);
    };
    ee(ft, (Q) => {
      xe() && !v() && Q(qe);
    });
  }
  var Ke = b(ft, 2);
  {
    var _t = (Q) => {
      var ce = vp();
      mt(ce, 21, () => n(ke), (me) => me.dimension + " " + me.value, (me, U) => {
        var he = hp(), Ye = g(he), Xe = g(Ye);
        q(() => {
          ue(he, "aria-label", `Remove ${n(U).title ?? ""}: ${n(U).label ?? ""}`), B(Xe, n(U).label);
        }), Z("click", he, () => Ce(n(U))), S(me, he);
      }), S(Q, ce);
    };
    ee(Ke, (Q) => {
      n(ke).length && !v() && Q(_t);
    });
  }
  Sn(dt, (Q) => y(ge, Q), () => n(ge));
  var Ot = b(dt, 2);
  let Ht;
  var W = g(Ot);
  {
    var J = (Q) => {
      var ce = wp(), me = Qe(ce);
      ka(me, () => "close", () => "Stop selecting", () => () => H()(!1));
      var U = b(me, 2), he = g(U);
      {
        var Ye = (je) => {
          var Ue = pp(), De = Qe(Ue), ct = g(De), vt = b(De, 2);
          {
            var at = (gt) => {
              var Bt = gp(), Xt = g(Bt);
              q((Nt) => B(Xt, Nt), [() => _e(m().stacks, "stack")]), S(gt, Bt);
            };
            ee(vt, (gt) => {
              m().stacks && gt(at);
            });
          }
          q((gt) => B(ct, gt), [() => _e(m().photos, "photo")]), S(je, Ue);
        }, Xe = (je) => {
          var Ue = mp();
          S(je, Ue);
        };
        ee(he, (je) => {
          m().photos ? je(Ye) : je(Xe, -1);
        });
      }
      var Fe = b(U, 2);
      {
        var Ie = (je) => {
          var Ue = _p(), De = Qe(Ue), ct = b(De, 2);
          {
            var vt = (at) => {
              var gt = bp();
              q(() => gt.disabled = V()), Z("click", gt, () => X()()), S(at, gt);
            };
            ee(ct, (at) => {
              X() && at(vt);
            });
          }
          Z("click", De, () => j()()), S(je, Ue);
        };
        ee(Fe, (je) => {
          m().photos && je(Ie);
        });
      }
      S(Q, ce);
    }, ye = (Q) => {
      var ce = yp(), me = Qe(ce);
      ka(me, () => "close", () => "Back to all photos", () => () => T()());
      var U = b(me, 2);
      ka(U, () => "back", () => "Previous day", () => () => O()(v().previous), () => !v().previous);
      var he = b(U, 2);
      ka(he, () => "next", () => "Next day", () => () => O()(v().next), () => !v().next);
      var Ye = b(he, 2);
      a(Ye), S(Q, ce);
    }, Oe = (Q) => {
      var ce = xp(), me = Qe(ce);
      r(me, () => "filters", () => "filter", () => "Filters", () => n(ke).length);
      var U = b(me, 2);
      r(U, () => "sort", () => "sort", () => "Sort");
      var he = b(U, 2);
      {
        var Ye = (Ie) => {
          r(Ie, () => "mix", () => "mix", () => "Style");
        };
        ee(he, (Ie) => {
          k() && Ie(Ye);
        });
      }
      var Xe = b(he, 2);
      a(Xe);
      var Fe = b(Xe, 2);
      ka(Fe, () => "select", () => "Select", () => () => H()(!0)), S(Q, ce);
    };
    ee(W, (Q) => {
      n(Se) ? Q(J) : v() ? Q(ye, 1) : Q(Oe, -1);
    });
  }
  on(Ot, (Q) => ln?.(Q));
  var st = b(Ot, 2);
  {
    var ot = (Q) => {
      as(Q, {
        label: "Filters",
        get from() {
          return n(le);
        },
        children: (ce, me) => {
          var U = Sp(), he = Qe(U), Ye = b(g(he), 2);
          {
            var Xe = (je) => {
              var Ue = kp(), De = Qe(Ue), ct = g(De), vt = b(De, 2);
              q((at) => B(ct, at), [
                () => n(fe) === null ? "" : _e(n(fe), "photo")
              ]), Z("click", vt, () => C()()), S(je, Ue);
            };
            ee(Ye, (je) => {
              n(ke).length && je(Xe);
            });
          }
          var Fe = b(he, 2), Ie = g(Fe);
          cu(Ie, {
            get dimensions() {
              return n(be);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), S(ce, U);
        },
        $$slots: { default: !0 }
      });
    }, Ve = (Q) => {
      as(Q, {
        label: "Sort",
        get from() {
          return n(le);
        },
        children: (ce, me) => {
          var U = Ap(), he = b(Qe(U), 2), Ye = g(he);
          mt(Ye, 21, () => n(we), (Ue) => Ue.name, (Ue, De) => {
            var ct = Mp();
            let vt;
            var at = g(ct), gt = g(at);
            q(() => {
              vt = He(ct, 1, "item svelte-cmxzsd", null, vt, { on: n(De) === n(Pe) }), ue(ct, "aria-checked", n(De) === n(Pe)), B(gt, n(De).name);
            }), Z("click", ct, () => n(De) !== n(Pe) && x()(n(De).ways[0].value)), S(Ue, ct);
          });
          var Xe = b(Ye, 2);
          {
            var Fe = (Ue) => {
              var De = Ep(), ct = g(De);
              bi(ct, () => "Order", () => n(Pe).ways, l, x), S(Ue, De);
            };
            ee(Xe, (Ue) => {
              n(Pe) && Ue(Fe);
            });
          }
          var Ie = b(Xe, 2);
          {
            var je = (Ue) => {
              var De = Tp(), ct = b(g(De), 2);
              bi(ct, () => "Dates", () => Al, i, L), ir(3, De, () => tp, () => ({ duration: 200 })), S(Ue, De);
            };
            ee(Ie, (Ue) => {
              i() !== null && Ue(je);
            });
          }
          S(ce, U);
        },
        $$slots: { default: !0 }
      });
    }, D = (Q) => {
      as(Q, {
        label: "Style",
        get from() {
          return n(le);
        },
        children: (ce, me) => {
          var U = Rp(), he = g(U);
          fu(he, {
            get groups() {
              return k();
            },
            get mix() {
              return A();
            },
            get onmix() {
              return P();
            }
          }), S(ce, U);
        },
        $$slots: { default: !0 }
      });
    }, pe = (Q) => {
      as(Q, {
        label: "Stacks",
        get from() {
          return n(le);
        },
        children: (ce, me) => {
          var U = Pp(), he = g(U);
          {
            let Ye = /* @__PURE__ */ F(() => s()?.stacking), Xe = /* @__PURE__ */ F(() => !h() && d() !== null && d() === u());
            hu(he, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Ye);
              },
              get selected() {
                return m();
              },
              get none() {
                return n(Xe);
              },
              get onstack() {
                return I();
              }
            });
          }
          S(ce, U);
        },
        $$slots: { default: !0 }
      });
    }, Ae = (Q) => {
      as(Q, {
        label: "Zoom",
        get from() {
          return n(le);
        },
        slim: !0,
        children: (ce, me) => {
          sp(ce, {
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
    ee(st, (Q) => {
      n(te) === "filters" ? Q(ot) : n(te) === "sort" ? Q(Ve, 1) : n(te) === "mix" && k() ? Q(D, 2) : n(te) === "stacks" ? Q(pe, 3) : n(te) === "zoom" && Q(Ae, 4);
    });
  }
  q(
    (Q, ce) => {
      ue(ht, "aria-busy", h()), St = He(ht, 1, "svelte-cmxzsd", null, St, { loading: h() }), B(ze, Q), B(Je, ce), Ht = He(Ot, 1, "glass pill svelte-cmxzsd", null, Ht, { picking: n(Se) });
    },
    [
      () => v() ? Or(v().day, "short") : n(fe) === null ? "Photos" : _e(n(fe), "photo"),
      () => [
        v() ? n(fe) !== null && _e(n(fe), "photo") : n(K),
        n(ae) > 0 && _e(n(ae), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), S(e, et), Pt();
}
Lt(["click"]);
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
  var { delay: s = 0, duration: o = (I) => Math.sqrt(I) * 120, easing: l = Ip } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [d, u] = i.transformOrigin.split(" ").map(parseFloat);
  d /= e.clientWidth, u /= e.clientHeight;
  var f = Fp(e), h = e.clientWidth / r.width / f, v = e.clientHeight / r.height / f, w = t.left + t.width * d, m = t.top + t.height * u, p = r.left + r.width * d, x = r.top + r.height * u, k = (w - p) * h, A = (m - x) * v, P = t.width / r.width, L = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + A * A)) : o,
    easing: l,
    css: (I, Y) => {
      var C = Y * k, O = Y * A, T = I + Y * P, H = I + Y * L;
      return `transform: ${c} translate(${C}px, ${O}px) scale(${T}, ${H});`;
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
    const l = mo(o) * r;
    s + sn + l > t && (a.push([]), s = -sn), a.at(-1).push(l), s += sn + l;
  }
  return a;
}
function xi(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(mo)));
  const o = (u) => {
    const f = yi(e, t, u).length;
    return f * u + sn * (f - 1) <= r;
  };
  o(s) && (a = s);
  for (let u = 0; u < Up && a < s; u++) {
    const f = (a + s) / 2;
    o(f) ? a = f : s = f;
  }
  const l = yi(e, t, a), i = (u) => u.reduce((f, h) => f + h, 0) + sn * (u.length - 1), c = (t - Math.max(...l.map(i))) / 2, d = (r - l.length * a - sn * (l.length - 1)) / 2;
  return l.flatMap((u, f) => {
    let h = c;
    return u.map((v) => {
      const w = {
        x: Math.round(h),
        y: Math.round(d + f * (a + sn)),
        w: Math.round(v),
        h: Math.round(a)
      };
      return h += v + sn, w;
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
const Us = [768, 1536], Wp = 0.9, kn = globalThis.document?.documentElement.dataset.hosted !== void 0, hl = (e, t = kn) => t ? `/p/384/${e}` : `/t/${e}.webp`, Si = (e, t = kn) => t ? `/p/160/${e}` : `/t/${e}.webp`, ra = (e) => Us.find((t) => e * Wp <= t) ?? Us[Us.length - 1], ao = (e, t = 1 / 0, r = kn) => r ? `/p/${ra(t)}/${e}` : `/${ra(t) === Us[0] ? "m" : "d"}/${e}.webp`, Io = (e) => {
  var t = Gp();
  S(e, t);
};
var Gp = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Xp = /* @__PURE__ */ R('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Vp = /* @__PURE__ */ R('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Zp = /* @__PURE__ */ R('<div class="picture svelte-5g1i2z"><!></div>'), Jp = /* @__PURE__ */ R('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Qp = /* @__PURE__ */ R('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), $p = /* @__PURE__ */ R('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), e1 = /* @__PURE__ */ R("<div><!> <!></div>"), t1 = /* @__PURE__ */ R('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), n1 = /* @__PURE__ */ R('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), r1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), a1 = /* @__PURE__ */ R('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), s1 = /* @__PURE__ */ R('<button class="reset svelte-5g1i2z" type="button"> </button>'), o1 = /* @__PURE__ */ R('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function l1(e, t) {
  Rt(t, !0);
  const r = (de, Ne = Tt, We = Tt, kt = Tt) => {
    var Vt = Xp(), Jt = Qe(Vt), At = b(Jt, 2);
    let Ut;
    q(
      (Pn, Fn, Re) => {
        ue(Jt, "src", Pn), ue(Jt, "decoding", kn && !kt() ? "async" : "sync"), ue(At, "src", Fn), ue(At, "decoding", n(oe) >= 0 ? "sync" : "async"), Ut = He(At, 1, "svelte-5g1i2z", null, Ut, Re);
      },
      [
        () => hl(Ne().s),
        () => ao(Ne().s, Math.max(We().w, We().h) * devicePixelRatio),
        () => ({ loaded: n(X).has(Ne().id) })
      ]
    ), jt("load", At, () => y(X, new Set(n(X)).add(Ne().id), !0)), S(de, Vt);
  };
  let a = $(t, "frames", 19, () => []), s = $(t, "cover", 3, null), o = $(t, "origin", 3, null), l = $(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = $(t, "caption", 3, async () => null), c = $(t, "onsameday", 3, null), d = $(t, "name", 3, null), u = $(t, "onfix", 3, () => {
  }), f = $(t, "fixing", 3, !1), h = $(t, "still", 3, !1), v = $(t, "back", 3, !1), w = $(t, "forward", 3, !1), m = $(t, "onstep", 3, () => {
  }), p = $(t, "onreveal", 3, null), x = $(t, "onclose", 3, () => {
  }), k = /* @__PURE__ */ se(zt(document.documentElement.clientWidth)), A = /* @__PURE__ */ se(zt(document.documentElement.clientHeight));
  const P = 84, L = 44, I = /* @__PURE__ */ F(() => n(k) < 640), Y = /* @__PURE__ */ F(() => n(I) ? 64 : 28), C = /* @__PURE__ */ F(() => n(I) ? 12 : 72), O = /* @__PURE__ */ F(() => a().length > 1), T = /* @__PURE__ */ F(() => n(O) ? `${a().length} photos in this stack` : "One photo"), H = /* @__PURE__ */ F(() => a().findIndex((de) => de.id === s()));
  let j = /* @__PURE__ */ se(null), X = /* @__PURE__ */ se(zt(/* @__PURE__ */ new Set()));
  const V = /* @__PURE__ */ F(() => Math.max(0, n(k) - n(C) * 2)), xe = /* @__PURE__ */ F(() => Math.max(0, n(A) - n(Y) - P)), te = /* @__PURE__ */ F(() => xi(a(), n(V), n(xe)));
  let le = /* @__PURE__ */ se(null);
  const oe = /* @__PURE__ */ F(() => Kp(a(), n(le))), ge = /* @__PURE__ */ F(() => n(te).map((de, Ne) => Ne === n(oe) ? xi([a()[Ne]], n(V), n(xe))[0] : de)), Ee = /* @__PURE__ */ F(() => n(oe) >= 0 ? `${n(oe) + 1} of ${a().length}` : `${a().length} photos`), ne = /* @__PURE__ */ F(() => a()[n(oe) >= 0 ? n(oe) : Math.max(0, n(H))]);
  function fe(de, Ne, We) {
    const kt = de.id === s() || We === n(oe) ? o() : l().get(de.id);
    return kt ? ki(
      {
        x: kt.left - n(C),
        y: kt.top - n(be) - n(Y),
        w: kt.width,
        h: kt.height
      },
      Ne
    ) : null;
  }
  let ae = window.scrollY, be = /* @__PURE__ */ se(0);
  Ct(() => {
    o(), ae = window.scrollY;
  });
  let ke = /* @__PURE__ */ se(null);
  const Se = /* @__PURE__ */ F(() => n(ne)?.id);
  Ct(() => {
    const de = n(Se);
    let Ne = !0;
    const We = setTimeout(
      async () => {
        const kt = await i()(de);
        Ne && y(ke, kt, !0);
      },
      90
    );
    return () => {
      Ne = !1, clearTimeout(We);
    };
  });
  const _e = 220, Le = 110, Te = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let we = /* @__PURE__ */ se(null), Pe = null, K = 0;
  const Ce = (de) => n(j)?.querySelectorAll(".frame")[de];
  function $e() {
    Pe?.cancel(), Pe = null, y(we, null);
  }
  async function ut(de, Ne) {
    const We = n(j).querySelector(".frames").getBoundingClientRect(), kt = Ce(de).getBoundingClientRect();
    if ($e(), y(le, Ne, !0), Te() || (y(we, a()[de].id, !0), await Wr(), !n(
      j
      // closed meanwhile
    ))) return;
    const Vt = {
      x: kt.left - We.left,
      y: kt.top - We.top,
      w: kt.width,
      h: kt.height
    }, Jt = Ce(de)?.animate({ transform: [ki(Vt, n(ge)[de]) ?? "none", "none"] }, {
      duration: _e,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Jt) return $e();
    Pe = Jt, Jt.onfinish = () => Pe === Jt && $e();
  }
  let rt = !1;
  function Ge(de, Ne) {
    n(Je) || (rt = Ne, ut(de, { id: a()[de].id, at: de }), n(j).focus({ preventScroll: !0 }));
  }
  async function nt() {
    const de = n(oe);
    await ut(de, null), rt && n(j) && Ce(de)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function et(de) {
    const Ne = n(oe) + de;
    Ne < 0 || Ne >= a().length || ($e(), y(le, { id: a()[Ne].id, at: Ne }, !0));
  }
  Ct(() => {
    n(oe), a().length < 2 && y(le, null), Wr().then(() => {
      document.activeElement === document.body && n(j)?.focus({ preventScroll: !0 });
    });
  });
  const dt = 1600;
  let ht = /* @__PURE__ */ se(!1), St = 0;
  function ze() {
    y(ht, !1), clearTimeout(St), St = setTimeout(() => y(ht, !0), dt);
  }
  const tt = 220;
  let Je = /* @__PURE__ */ se(!1), ft = 0;
  function qe() {
    n(Je) || ($e(), y(be, window.scrollY - ae), y(Je, !0), ft = setTimeout(x(), tt));
  }
  function Ke(de, Ne = !1) {
    if (n(Je)) return;
    if (n(oe) < 0) {
      m()(de, Ne);
      return;
    }
    const We = performance.now();
    Ne && We - K < Le || (K = We, et(de));
  }
  function _t(de) {
    const Ne = [...n(j).querySelectorAll("button:not(:disabled)")].filter((Vt) => Vt.checkVisibility({ visibilityProperty: !0 })), We = Ne.indexOf(document.activeElement), kt = We >= 0 || document.activeElement === n(j);
    (de.shiftKey ? We > 0 : kt && We < Ne.length - 1) || (de.preventDefault(), Ne.at(de.shiftKey ? -1 : 0)?.focus());
  }
  function Ot(de) {
    if (!(de.altKey || de.ctrlKey || de.metaKey)) {
      if (de.key === "Tab") {
        _t(de);
        return;
      }
      if (de.key === "Escape") {
        n(oe) >= 0 && !n(Je) ? nt() : qe();
        return;
      }
      if ((de.key === "Enter" || de.key === " ") && de.target === n(j)) {
        if (de.preventDefault(), de.repeat || !n(O)) return;
        n(oe) >= 0 ? nt() : Ge(Math.max(0, n(H)), !1);
        return;
      }
      de.key !== "ArrowLeft" && de.key !== "ArrowRight" || (de.preventDefault(), Ke(de.key === "ArrowLeft" ? -1 : 1, de.repeat));
    }
  }
  function Ht(de) {
    de.button !== 0 || !n(j).contains(de.target) || de.target.closest(".frame, .lane, .actions") || qe();
  }
  wn(() => (n(j)?.focus(), ze(), () => {
    Pe?.cancel(), clearTimeout(St), clearTimeout(ft);
  }));
  var W = o1();
  jt("keydown", fn, Ot), jt("pointerdown", fn, Ht), jt("pointermove", fn, ze);
  let J;
  It(W, "", {}, { "--leave": "220ms" });
  var ye = g(W);
  let Oe, st;
  mt(ye, 31, a, (de) => de.id, (de, Ne, We) => {
    var kt = e1();
    let Vt, Jt;
    var At = g(kt);
    {
      var Ut = (nn) => {
        var bn = Vp(), er = g(bn);
        r(er, () => n(Ne), () => n(ge)[n(We)], () => n(We) === n(H)), q(() => ue(bn, "aria-label", n(We) === n(oe) ? "Back to the whole stack" : `Enlarge photo ${n(We) + 1} of ${a().length}${n(We) === n(H) ? ", the cover" : ""}`)), Z("click", bn, (Hn) => n(We) === n(oe) ? nt() : Ge(n(We), Hn.detail === 0)), S(nn, bn);
      }, Pn = (nn) => {
        var bn = Zp(), er = g(bn);
        r(er, () => n(Ne), () => n(ge)[n(We)], () => !0), S(nn, bn);
      };
      ee(At, (nn) => {
        n(O) ? nn(Ut) : nn(Pn, -1);
      });
    }
    var Fn = b(At, 2);
    {
      var Re = (nn) => {
        var bn = $p();
        let er;
        var Hn = g(bn);
        {
          var cr = (zn) => {
            var Cn = Jp(), wr = g(Cn);
            Io(wr), S(zn, Cn);
          }, ga = (zn) => {
            var Cn = Qp(), wr = g(Cn);
            Io(wr), Z("click", Cn, () => u()("cover", n(Ne))), S(zn, Cn);
          };
          ee(Hn, (zn) => {
            n(We) === n(H) ? zn(cr) : zn(ga, -1);
          });
        }
        var Ua = b(Hn, 2);
        q(() => er = He(bn, 1, "tools svelte-5g1i2z", null, er, {
          small: n(ge)[n(We)].w < 264,
          tiny: n(ge)[n(We)].w < 130
        })), Z("click", Ua, () => u()("remove", n(Ne))), S(nn, bn);
      };
      ee(Fn, (nn) => {
        n(O) && d() && nn(Re);
      });
    }
    q(
      (nn, bn) => {
        Vt = He(kt, 1, "frame svelte-5g1i2z", null, Vt, nn), Jt = It(kt, "", Jt, bn);
      },
      [
        () => ({
          cover: n(We) === n(H),
          large: n(We) === n(oe),
          top: n(Ne).id === n(we),
          flies: n(We) === n(H) || l().has(n(Ne).id) || n(Je) && n(We) === n(oe)
        }),
        () => ({
          left: `${n(ge)[n(We)].x ?? ""}px`,
          top: `${n(ge)[n(We)].y ?? ""}px`,
          width: `${n(ge)[n(We)].w ?? ""}px`,
          height: `${n(ge)[n(We)].h ?? ""}px`,
          "--flight": fe(n(Ne), n(ge)[n(We)], n(We))
        })
      ]
    ), lf(kt, () => Dp, () => ({ duration: n(oe) >= 0 || Te() ? 0 : 220 })), S(de, kt);
  });
  var ot = b(ye, 2);
  let Ve;
  var D = g(ot);
  {
    var pe = (de) => {
      var Ne = t1(), We = g(Ne);
      q(() => B(We, n(Ee))), S(de, Ne);
    };
    ee(D, (de) => {
      n(O) && de(pe);
    });
  }
  var Ae = b(D, 2), Q = g(Ae), ce = b(Ae, 2);
  {
    var me = (de) => {
      var Ne = n1(), We = Qe(Ne);
      let kt;
      var Vt = g(We);
      Io(Vt);
      var Jt = b(Vt, 1, !0), At = b(We, 2), Ut = g(At);
      q(() => {
        kt = He(We, 1, "crown svelte-5g1i2z", null, kt, { on: n(oe) === n(H) }), ue(We, "aria-disabled", n(oe) === n(H)), B(Jt, n(oe) === n(H) ? "Cover" : "Make cover"), B(Ut, n(I) ? "Take out" : "Take out of stack");
      }), Z("click", We, () => n(oe) !== n(H) && u()("cover", n(ne))), Z("click", At, () => u()("remove", n(ne))), S(de, Ne);
    }, U = (de) => {
      var Ne = r1(), We = b(g(Ne)), kt = g(We);
      q(
        (Vt) => {
          Ne.disabled = !n(ke)?.day, B(kt, Vt);
        },
        [() => n(ke)?.day ? wt(n(ke).count) : ""]
      ), Z("click", Ne, () => c()(s())), S(de, Ne);
    };
    ee(ce, (de) => {
      n(oe) >= 0 && d() ? de(me) : c() && de(U, 1);
    });
  }
  var he = b(ce, 2);
  {
    var Ye = (de) => {
      var Ne = a1();
      q(() => ue(Ne, "title", n(O) && n(oe) < 0 ? "Show the cover in its folder" : null)), Z("click", Ne, () => p()(n(ne))), S(de, Ne);
    };
    ee(he, (de) => {
      p() && !(n(I) && n(oe) >= 0) && de(Ye);
    });
  }
  var Xe = b(he, 2);
  {
    var Fe = (de) => {
      var Ne = s1(), We = g(Ne);
      q(() => B(We, n(O) ? "Reset stack" : "Put back in stack")), Z("click", Ne, () => u()("reset")), S(de, Ne);
    }, Ie = /* @__PURE__ */ F(() => n(oe) < 0 && d() && (n(O) || Yp(d())));
    ee(Xe, (de) => {
      n(Ie) && de(Fe);
    });
  }
  on(ot, (de) => ln?.(de));
  var je = b(ot, 2);
  let Ue, De;
  var ct = g(je);
  on(ct, (de) => ln?.(de));
  var vt = b(je, 2);
  let at, gt;
  var Bt = g(vt);
  on(Bt, (de) => ln?.(de));
  var Xt = b(vt, 2);
  let Nt;
  var Yt = g(Xt);
  on(Yt, (de) => ln?.(de)), Sn(W, (de) => y(j, de), () => n(j)), q(
    (de) => {
      J = He(W, 1, "glass pane svelte-5g1i2z", null, J, {
        resting: n(ht),
        leaving: n(Je),
        still: h(),
        fixing: f()
      }), ue(W, "aria-label", n(T)), Oe = He(ye, 1, "frames svelte-5g1i2z", null, Oe, { one: n(oe) >= 0, moving: n(we) !== null }), st = It(ye, "", st, { inset: `${n(Y) ?? ""}px ${n(C) ?? ""}px 84px` }), Ve = He(ot, 1, "glass actions svelte-5g1i2z", null, Ve, { narrow: n(I) }), B(Q, de), Ue = He(je, 1, "lane svelte-5g1i2z", null, Ue, { narrow: n(I) }), De = It(je, "", De, {
        width: "44px",
        left: `${(n(I) ? n(C) : (n(C) - L) / 2) ?? ""}px`
      }), ue(ct, "title", `${n(oe) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(ct, "aria-label", n(oe) >= 0 ? "Previous in this stack" : "Previous"), ct.disabled = n(oe) >= 0 ? n(oe) === 0 : !v(), at = He(vt, 1, "lane svelte-5g1i2z", null, at, { narrow: n(I) }), gt = It(vt, "", gt, {
        width: "44px",
        right: `${(n(I) ? n(C) : (n(C) - L) / 2) ?? ""}px`
      }), ue(Bt, "title", `${n(oe) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(Bt, "aria-label", n(oe) >= 0 ? "Next in this stack" : "Next"), Bt.disabled = n(oe) >= 0 ? n(oe) === a().length - 1 : !w(), Nt = It(Xt, "", Nt, {
        width: "44px",
        right: `${(n(I) ? n(C) : (n(C) - L) / 2) ?? ""}px`
      }), ue(Yt, "title", n(oe) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(ke)?.day ? Or(n(ke).day, n(I) ? "short" : "long") : ""
    ]
  ), Z("click", ct, () => Ke(-1)), Z("click", Bt, () => Ke(1)), Z("click", Yt, qe), Gr(W, "clientWidth", (de) => y(k, de)), Gr(W, "clientHeight", (de) => y(A, de)), S(e, W), Pt();
}
Lt(["click"]);
var i1 = /* @__PURE__ */ R('<span class="err svelte-uzy12d"> </span>'), c1 = /* @__PURE__ */ R('<span class="muted svelte-uzy12d"> </span>'), u1 = /* @__PURE__ */ R(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), d1 = /* @__PURE__ */ R('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function f1(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ se(null), a = /* @__PURE__ */ se(!1), s = /* @__PURE__ */ se(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Gt.probe(), !0);
    } catch (h) {
      y(s, String(h), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = d1(), i = g(l), c = g(i), d = b(i, 2);
  {
    var u = (h) => {
      var v = i1(), w = g(v);
      q(() => B(w, n(s))), S(h, v);
    }, f = (h) => {
      var v = Zn(), w = Qe(v);
      {
        var m = (x) => {
          var k = c1(), A = g(k);
          q(
            (P) => B(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${P ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), S(x, k);
        }, p = (x) => {
          var k = u1(), A = g(k), P = g(A), L = b(A, 2), I = g(L);
          q(
            (Y) => {
              B(P, Y), B(I, n(r).command);
            },
            [() => wt(n(r).worklist)]
          ), S(x, k);
        };
        ee(w, (x) => {
          n(r).worklist === 0 ? x(m) : x(p, -1);
        });
      }
      S(h, v);
    };
    ee(d, (h) => {
      n(s) ? h(u) : n(r) && h(f, 1);
    });
  }
  q(() => {
    i.disabled = n(a), B(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), S(e, l), Pt();
}
Lt(["click"]);
var h1 = /* @__PURE__ */ R("<button> </button>"), v1 = /* @__PURE__ */ R('<p class="bad svelte-1xjbga"> </p>'), g1 = /* @__PURE__ */ R('<p class="muted svelte-1xjbga"> </p>'), p1 = /* @__PURE__ */ Dn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), m1 = /* @__PURE__ */ Dn('<path d="m4 4 8 8M12 4l-8 8"></path>'), b1 = /* @__PURE__ */ Dn('<circle cx="8" cy="8"></circle>'), _1 = /* @__PURE__ */ R('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), w1 = /* @__PURE__ */ R('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), y1 = /* @__PURE__ */ R(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), x1 = /* @__PURE__ */ R('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function k1(e, t) {
  Rt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ se(null), s = /* @__PURE__ */ se(!1), o = /* @__PURE__ */ se(null), l = /* @__PURE__ */ se(null), i = /* @__PURE__ */ se(null);
  const c = /* @__PURE__ */ F(() => n(a)?.state === "running"), d = /* @__PURE__ */ F(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), u = /* @__PURE__ */ F(() => n(a)?.steps.find((ae) => ae.state === "failed"));
  Ct(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function f() {
    try {
      const ae = await Gt.rebuildStatus();
      y(a, ae, !0), y(o, null), ae.state === "done" && ae.started_at !== n(i) && (y(i, ae.started_at, !0), t.oncomplete?.());
    } catch (ae) {
      y(o, String(ae), !0);
    }
  }
  wn(() => {
    f();
  }), Ct(() => {
    if (!n(c)) return;
    const ae = setInterval(f, 700);
    return () => clearInterval(ae);
  });
  async function h() {
    y(s, !0), y(o, null);
    try {
      y(a, await Gt.rebuild(), !0);
    } catch (ae) {
      y(o, String(ae), !0);
    }
  }
  var v = x1(), w = Qe(v), m = g(w), p = g(m), x = b(m, 2);
  {
    var k = (ae) => {
      var be = h1();
      let ke;
      var Se = g(be);
      q(() => {
        ke = He(be, 1, "link svelte-1xjbga", null, ke, { bad: n(a).state === "failed" }), B(Se, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", be, () => y(s, !0)), S(ae, be);
    };
    ee(x, (ae) => {
      n(a) && n(a).state !== "idle" && ae(k);
    });
  }
  var A = b(w, 2), P = g(A), L = g(P), I = g(L), Y = b(L, 2);
  {
    var C = (ae) => {
      var be = v1(), ke = g(be);
      q(() => B(ke, n(o))), S(ae, be);
    };
    ee(Y, (ae) => {
      n(o) && ae(C);
    });
  }
  var O = b(Y, 2), T = g(O);
  {
    var H = (ae) => {
      var be = hn();
      q(() => B(be, `${n(u) ? `Stopped at “${r[n(u).name] ?? n(u).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), S(ae, be);
    }, j = (ae) => {
      var be = hn("The grid now matches your rules.");
      S(ae, be);
    }, X = (ae) => {
      var be = hn("This can take a few minutes. You can close this and it carries on.");
      S(ae, be);
    };
    ee(T, (ae) => {
      n(a)?.state === "failed" ? ae(H) : n(a)?.state === "done" ? ae(j, 1) : n(c) && ae(X, 2);
    });
  }
  var V = b(O, 2);
  {
    var xe = (ae) => {
      var be = g1(), ke = g(be);
      q(() => B(ke, n(a).error)), S(ae, be);
    };
    ee(V, (ae) => {
      n(a)?.state === "failed" && ae(xe);
    });
  }
  var te = b(V, 2);
  mt(te, 21, () => n(a)?.steps ?? [], rr, (ae, be) => {
    var ke = w1(), Se = g(ke), _e = g(Se), Le = g(_e);
    {
      var Te = (dt) => {
        var ht = p1();
        S(dt, ht);
      }, we = (dt) => {
        var ht = m1();
        S(dt, ht);
      }, Pe = (dt) => {
        var ht = b1();
        q(() => ue(ht, "r", n(be).state === "running" ? 4 : 2)), S(dt, ht);
      };
      ee(Le, (dt) => {
        n(be).state === "done" ? dt(Te) : n(be).state === "failed" ? dt(we, 1) : dt(Pe, -1);
      });
    }
    var K = b(Se, 2), Ce = g(K), $e = b(Ce), ut = g($e), rt = b(K, 2), Ge = g(rt), nt = b(rt, 2);
    {
      var et = (dt) => {
        var ht = _1(), St = b(g(ht), 2), ze = g(St);
        q(
          (tt) => {
            ht.open = n(be).state === "failed", B(ze, tt);
          },
          [() => n(be).log.join(`
`)]
        ), S(dt, ht);
      };
      ee(nt, (dt) => {
        n(be).log.length && dt(et);
      });
    }
    q(() => {
      He(ke, 1, vo(n(be).state), "svelte-1xjbga"), B(Ce, r[n(be).name] ?? n(be).name), B(ut, `, ${n(be).state ?? ""}`), B(Ge, n(be).seconds === null ? "" : n(be).seconds + " s");
    }), S(ae, ke);
  });
  var le = b(te, 2);
  {
    var oe = (ae) => {
      var be = y1(), ke = b(g(be), 6), Se = g(ke);
      q(() => B(Se, `python -m photolib.restore_state ${n(d) ?? ""}`)), S(ae, be);
    };
    ee(le, (ae) => {
      n(d) && ae(oe);
    });
  }
  var ge = b(le, 2), Ee = g(ge), ne = g(Ee), fe = b(Ee, 2);
  hc(fe), Sn(A, (ae) => y(l, ae), () => n(l)), q(() => {
    m.disabled = n(c), B(p, n(c) ? "Applying…" : "Apply to grid"), B(I, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(ne, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", m, h), jt("close", A, () => y(s, !1)), Z("click", A, (ae) => ae.target === n(l) && y(s, !1)), Z("click", fe, () => y(s, !1)), S(e, v), Pt();
}
Lt(["click"]);
var S1 = /* @__PURE__ */ R('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Mi = /* @__PURE__ */ R("<option> </option>"), M1 = /* @__PURE__ */ R('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), E1 = /* @__PURE__ */ R('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function T1(e, t) {
  Rt(t, !0);
  let r = $(t, "candidate", 3, null), a = $(t, "saving", 3, !1), s = $(t, "counts", 3, null), o = $(t, "busy", 3, !1);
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
  }, u = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), f = /* @__PURE__ */ F(() => r() ? i[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ F(() => !!r() && r().op !== "is null"), v = /* @__PURE__ */ F(() => (r()?.decision ?? "exclude") === "exclude"), w = /* @__PURE__ */ F(() => {
    if (!s())
      return o() ? "Counting…" : n(v) ? "Excludes these files." : "Keeps these files.";
    const P = s().candidate_excluded_paths - s().excluded_paths, L = qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!P) return "Changes nothing with your current rules.";
    const I = `${wt(Math.abs(P))} ${Math.abs(P) === 1 ? "file" : "files"} (${L})`;
    return P > 0 ? `Excludes ${I} more.` : `Brings back ${I}.`;
  });
  function m(P, L) {
    const I = { ...r(), [P]: L };
    if (P === "column") {
      const Y = i[L] ?? ["="];
      Y.includes(I.op) || (I.op = Y[0]), I.value = u.has(L) ? 0 : "";
    }
    P === "op" && L === "is null" && (I.value = null), P === "value" && u.has(I.column) && (I.value = Number(L) || 0), t.onedit(I);
  }
  var p = Zn(), x = Qe(p);
  {
    var k = (P) => {
      var L = S1(), I = g(L), Y = g(I), C = b(I, 2);
      q((O) => B(Y, `Showing ${O ?? ""}.`), [() => to(r()).toLowerCase()]), Z("click", C, function(...O) {
        t.onclear?.apply(this, O);
      }), S(P, L);
    }, A = (P) => {
      var L = E1(), I = g(L), Y = g(I), C = g(Y);
      C.value = C.__value = "exclude";
      var O = b(C);
      O.value = O.__value = "include";
      var T;
      Ns(Y);
      var H = b(Y, 2);
      mt(H, 21, () => l, rr, (we, Pe) => {
        var K = Mi(), Ce = g(K), $e = {};
        q(() => {
          B(Ce, c[n(Pe)]), $e !== ($e = n(Pe)) && (K.value = (K.__value = n(Pe)) ?? "");
        }), S(we, K);
      });
      var j;
      Ns(H);
      var X = b(H, 2);
      mt(X, 21, () => n(f), rr, (we, Pe) => {
        var K = Mi(), Ce = g(K), $e = {};
        q(() => {
          B(Ce, d[n(Pe)]), $e !== ($e = n(Pe)) && (K.value = (K.__value = n(Pe)) ?? "");
        }), S(we, K);
      });
      var V;
      Ns(X);
      var xe = b(X, 2);
      {
        var te = (we) => {
          var Pe = M1();
          q(() => Rr(Pe, r().value ?? "")), Z("input", Pe, (K) => m("value", K.currentTarget.value)), S(we, Pe);
        };
        ee(xe, (we) => {
          n(h) && we(te);
        });
      }
      var le = b(xe, 2), oe = g(le);
      oe.value = oe.__value = "end";
      var ge = b(oe);
      ge.value = ge.__value = "0";
      var Ee;
      Ns(le);
      var ne = b(I, 2), fe = g(ne), ae = g(fe), be = g(ae), ke = b(ae, 2), Se = g(ke), _e = b(fe, 2), Le = g(_e), Te = b(_e, 2);
      q(
        (we, Pe, K) => {
          T !== (T = r().decision ?? "exclude") && (Y.value = (Y.__value = r().decision ?? "exclude") ?? "", is(Y, r().decision ?? "exclude")), j !== (j = r().column) && (H.value = (H.__value = r().column) ?? "", is(H, r().column)), V !== (V = r().op) && (X.value = (X.__value = r().op) ?? "", is(X, r().op)), Ee !== (Ee = we) && (le.value = (le.__value = we) ?? "", is(le, we)), B(be, n(w)), ue(ke, "title", Pe), B(Se, K), _e.disabled = a(), B(Le, a() ? "Saving…" : n(v) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Tv(r()),
          () => to(r())
        ]
      ), Z("change", Y, (we) => m("decision", we.currentTarget.value)), Z("change", H, (we) => m("column", we.currentTarget.value)), Z("change", X, (we) => m("op", we.currentTarget.value)), Z("change", le, (we) => m("at", we.currentTarget.value)), Z("click", _e, function(...we) {
        t.onconfirm?.apply(this, we);
      }), Z("click", Te, function(...we) {
        t.onclear?.apply(this, we);
      }), S(P, L);
    };
    ee(x, (P) => {
      r() && t.screen.rule === !1 ? P(k) : r() && P(A, 1);
    });
  }
  S(e, p), Pt();
}
Lt(["click", "change", "input"]);
var A1 = /* @__PURE__ */ R('<span class="svelte-aof9c2"> </span>'), R1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), P1 = /* @__PURE__ */ R('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), z1 = /* @__PURE__ */ R('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function C1(e, t) {
  Rt(t, !0);
  let r = $(t, "rules", 19, () => []), a = $(t, "unmatched", 3, null), s = $(t, "busy", 3, !1);
  var o = z1(), l = g(o), i = b(g(l));
  {
    var c = (m) => {
      var p = A1(), x = g(p);
      q(() => B(x, r().length)), S(m, p);
    };
    ee(i, (m) => {
      r().length && m(c);
    });
  }
  var d = b(l, 2), u = g(d), f = b(d, 2), h = g(f);
  mt(h, 19, r, (m) => m.id, (m, p, x) => {
    var k = R1(), A = g(k), P = g(A), L = b(A, 2), I = g(L), Y = b(L, 2);
    let C;
    var O = g(Y), T = b(Y, 2), H = g(T), j = b(T, 2), X = g(j), V = b(X, 2), xe = b(V, 2);
    q(
      (te, le, oe) => {
        B(P, n(x) + 1), ue(L, "title", n(p).predicate), B(I, te), C = He(Y, 1, "dec svelte-aof9c2", null, C, { exclude: n(p).decision === "exclude" }), B(O, n(p).decision === "exclude" ? "Exclude" : "Keep"), B(H, `${le ?? ""} files · ${oe ?? ""}`), X.disabled = s() || n(x) === 0, ue(X, "aria-label", `Move rule ${n(x) + 1} up`), V.disabled = s() || n(x) === r().length - 1, ue(V, "aria-label", `Move rule ${n(x) + 1} down`), xe.disabled = s(), ue(xe, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => to(n(p).term),
        () => wt(n(p).paths),
        () => qn(n(p).bytes)
      ]
    ), Z("click", X, () => t.onmove(n(p), n(x) - 1)), Z("click", V, () => t.onmove(n(p), n(x) + 1)), Z("click", xe, () => t.ondelete(n(p))), S(m, k);
  });
  var v = b(h, 2);
  {
    var w = (m) => {
      var p = P1(), x = b(g(p), 6), k = g(x);
      q((A, P) => B(k, `${A ?? ""} files · ${P ?? ""}`), [
        () => wt(a().paths),
        () => qn(a().bytes)
      ]), S(m, p);
    };
    ee(v, (m) => {
      a() && m(w);
    });
  }
  q(() => B(u, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), S(e, o), Pt();
}
Lt(["click"]);
function so(e) {
  return e.k ?? e.s;
}
function Sa(e) {
  const t = e.m ?? [e];
  return {
    key: so(e),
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
function Do(e, t, r) {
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
    update(c, d, u, f, h = null, v = !1, w = Ya) {
      (!(d === a && u === s && h === o && v === l && w === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = d, s = u, o = h, l = v, i = w), e = c, !(a <= 0) && (r = dl(t, e, r, a, f, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const d = xn(t, c, c);
      return d ? zr(e, t[d[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[yu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const d = xn(t, c, c);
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
  else if (o === "PageUp") f = Math.min(u - 1, p(e[u].top - l));
  else if (o === "PageDown") f = Math.max(u + 1, p(e[u].top + l));
  else return null;
  const h = Lr(e[u], t, r, a)[s - e[u].from], v = i ?? h.x + h.w / 2;
  if (f < 0 || f >= e.length) return { at: s, goal: v };
  const w = (x) => Math.max(x.x - v, v - x.x - x.w, 0);
  return { at: Lr(e[f], t, r, a).reduce(
    (x, k) => w(k) < w(x) ? k : x
  ).index, goal: v };
  function p(x) {
    return xn(e, x, x)[0];
  }
}
function B1(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: m, top: p }, x) => {
    if (!m) return;
    const k = m.slice(0, 4);
    s.at(-1)?.year !== k && s.push({ year: k, held: [] }), s.at(-1).held.push({ day: m, top: p, end: Math.max(p, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), d = Math.min(36, Math.floor((r - 12 * c) / i));
  const u = d >= 14;
  u || (c = 14, d = Math.min(36, r / i));
  const f = u ? s.find((m) => m.year === a) ?? s[0] : null, h = i * d + (u ? 12 * c : 0) - Math.max(0, d - c);
  let v = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((m) => {
    const p = { year: m.year, y: v, tall: d + (m === f ? 12 * c : 0), slots: Array(12).fill(null) }, x = m === f ? c : Math.max(0, d - c) / 12;
    for (const k of m.held) {
      const A = Number(k.day.slice(5, 7)) - 1, P = l ? 11 - A : A;
      p.slots[P] = { ...k, y: v + c + P * x, tall: x };
    }
    return v += p.tall, p;
  }), pitch: c, named: u, newest: l };
}
function Fo({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var q1 = /* @__PURE__ */ R("<b> </b>"), H1 = /* @__PURE__ */ R("<div><span> </span> <!></div>"), Y1 = /* @__PURE__ */ R('<div role="presentation" aria-hidden="true"></div>');
function U1(e, t) {
  Rt(t, !0);
  let r = $(t, "months", 19, () => []), a = $(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ se(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ se(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ se(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ se(!1), d = /* @__PURE__ */ se(
    !1
    // the pointer is at the edge
  ), u = /* @__PURE__ */ se(
    null
    // the year that is open
  );
  const f = /* @__PURE__ */ F(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ F(() => B1(r(), n(f), n(l), n(u))), v = /* @__PURE__ */ F(() => n(h).rungs), w = /* @__PURE__ */ F(() => n(i) === null || !n(v).length ? null : Fo(n(h), n(i))), m = /* @__PURE__ */ F(() => {
    const H = Array.from({ length: 12 }, (j, X) => Tf(`2001-${String(X + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? H.reverse() : H;
  });
  Ct(() => {
    const H = n(o)?.slice(0, 4);
    if (n(c) || !H) return;
    const j = setTimeout(() => y(u, H, !0), s);
    return () => clearTimeout(j);
  });
  let p = null;
  Ct(() => {
    a() || !r().length || (p = null, an(k));
  });
  function x({ day: H, top: j }) {
    window.scrollTo(0, j), p = { day: H, y: window.scrollY }, k();
  }
  function k() {
    p?.y !== window.scrollY && (p = null);
    const H = p ? p.day : t.dayAt(window.scrollY);
    H !== void 0 && H?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, H, !0), n(o) && y(u, n(u) ?? n(o).slice(0, 4), !0);
  }
  Ct(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), wn(() => (window.addEventListener("scroll", k, { passive: !0 }), () => window.removeEventListener("scroll", k)));
  const A = (H) => Math.max(0, Math.min(n(l), H.clientY - H.currentTarget.getBoundingClientRect().top));
  function P(H) {
    H.button !== 0 || !n(v).length || (H.preventDefault(), H.currentTarget.setPointerCapture(H.pointerId), y(c, !0), y(i, A(H), !0), x(Fo(n(h), n(i))));
  }
  function L(H) {
    const j = n(i);
    y(i, A(H), !0), n(c) && n(i) !== j && x(Fo(n(h), n(i)));
  }
  function I(H) {
    y(c, !1), y(i, null), H.pointerType !== "mouse" && y(d, !1);
  }
  function Y() {
    n(c) || (y(d, !1), y(i, null));
  }
  var C = Y1();
  let O, T;
  mt(C, 21, () => r().length > 1 ? n(v) : [], (H) => H.year, (H, j) => {
    const X = /* @__PURE__ */ F(() => n(o)?.startsWith(n(j).year));
    var V = H1();
    let xe, te;
    var le = g(V);
    let oe;
    var ge = g(le), Ee = b(le, 2);
    mt(Ee, 17, () => n(j).slots, rr, (ne, fe, ae) => {
      var be = q1();
      let ke;
      It(be, "", {}, { "--slot": ae + 1 });
      var Se = g(be);
      q(
        (_e) => {
          ke = He(be, 1, "svelte-13u5rpl", null, ke, _e), B(Se, n(fe) ? n(m)[ae] : "");
        },
        [
          () => ({
            none: !n(fe),
            here: n(X) && n(fe)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(fe) && n(fe).day === n(w)?.day
          })
        ]
      ), S(ne, be);
    }), q(
      (ne, fe) => {
        xe = He(V, 1, "rung svelte-13u5rpl", null, xe, { open: n(h).named && n(j).year === n(u) }), te = It(V, "", te, { "--y": `${n(j).y ?? ""}px` }), oe = He(le, 1, "svelte-13u5rpl", null, oe, ne), B(ge, fe);
      },
      [
        () => ({
          here: n(X),
          aim: n(w)?.day.startsWith(n(j).year)
        }),
        () => n(j).year.slice(2)
      ]
    ), S(H, V);
  }), q(() => {
    O = He(C, 1, "edge svelte-13u5rpl", null, O, { using: n(d) }), ue(C, "hidden", a()), T = It(C, "", T, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), jt("pointerenter", C, () => y(d, !0)), Z("pointerdown", C, P), Z("pointermove", C, L), Z("pointerup", C, I), jt("pointercancel", C, I), jt("pointerleave", C, Y), Gr(C, "clientHeight", (H) => y(l, H)), S(e, C), Pt();
}
Lt(["pointerdown", "pointermove", "pointerup"]);
const aa = 640, K1 = aa * aa / 2, Mr = 32, Ti = 24, Ai = 8, W1 = 3, G1 = 15e3, X1 = 2, V1 = 4, Z1 = 80;
function J1(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), d = [], u = [];
  let f = [], h = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), m = 0, p = 0, x = 0, k = 0, A = !1, P = !1;
  function L(j) {
    if (!P) {
      f = j.slice(0, Mr * (A ? s.length : Ti)), h = new Set(f);
      for (let X = f.length - 1; X >= 0; X--) {
        const V = o.get(f[X]);
        V !== void 0 && (o.delete(f[X]), o.set(f[X], V));
      }
      I();
    }
  }
  function I() {
    const j = performance.now();
    for (; !P && x < W1 && d.length < Ai * 2; ) {
      const X = [];
      for (const V of f)
        if (!(o.has(V) || i.has(V) || j - (c.get(V) ?? -1 / 0) < G1) && X.push(V) === Ai)
          break;
      if (!X.length) return;
      for (const V of X) i.add(V);
      Y(X);
    }
  }
  async function Y(j) {
    x++;
    try {
      const X = await fetch("/g?l=" + j.join("."));
      if (!X.ok) throw new Error(String(X.status));
      const V = new Uint8Array(await X.arrayBuffer());
      let xe = j.length;
      j.forEach((te, le) => {
        if (V[le] !== 1) {
          c.set(te, performance.now()), i.delete(te);
          return;
        }
        d.push({ hash: te, data: V.subarray(xe, xe += K1) });
      });
    } catch {
      for (const X of j)
        c.set(X, performance.now()), i.delete(X);
    }
    x--, !P && (d.length && !k && (k = requestAnimationFrame(T)), I());
  }
  function C() {
    for (; !A; ) O();
    if (l.length) return l.pop();
    for (const [j, X] of o)
      if (!(h.has(j) || v.has(j)))
        return o.delete(j), X;
    return null;
  }
  function O() {
    const j = e.createTexture();
    if (e.bindTexture(a, j), e.texStorage3D(a, 1, t, aa, aa, Mr), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(j), A = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const X = s.push(j) * Mr - Mr;
    for (let V = Mr - 1; V >= 0; V--) l.push(X + V);
    A = s.length === Ti;
  }
  function T() {
    if (k = 0, P) return;
    for (; u.length && e.getSyncParameter(u[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(u.shift());
    const j = performance.now() + 2;
    for (; d.length && u.length < V1 && performance.now() < j; ) {
      for (let X = 0; X < X1 && d.length; ) {
        const { hash: V, data: xe } = d.shift();
        if (i.delete(V), !h.has(V)) continue;
        const te = C();
        if (te === null) {
          c.set(V, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(te / Mr)]), e.compressedTexSubImage3D(a, 0, 0, 0, te % Mr, aa, aa, 1, t, xe), o.set(V, te), w.add(V), X++;
      }
      u.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    d.length && (k = requestAnimationFrame(T)), w.size && !p && (p = setTimeout(H, Math.max(0, m + Z1 - performance.now()))), I();
  }
  function H() {
    p = 0, m = performance.now();
    const j = w;
    w = /* @__PURE__ */ new Set(), r(j);
  }
  return {
    SIDE: aa,
    want: L,
    /** Where a photograph's is, or null. */
    find(j) {
      const X = o.get(j);
      return X === void 0 ? null : { texture: s[Math.floor(X / Mr)], layer: X % Mr };
    },
    /** These stay where they are until something else is pinned. */
    pin(j) {
      v = j;
    },
    stop() {
      P = !0, cancelAnimationFrame(k), clearTimeout(p), d.length = 0, o.clear();
    }
  };
}
const Hr = 256, Ri = Hr * Hr / 2, Q1 = 0.9, Ma = 256, $1 = 128, em = 64, Pi = 2, tm = 2, nm = 5e3, rm = 8, am = 16, sm = 4, om = 5, zi = 1, Ci = [4, 4, 4, 4, 3, 2], jo = 21, Bl = {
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
const gl = (e) => e > Hr * Q1;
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
  let v = 0, w = !1, m = !1;
  a.useProgram(o);
  const p = (ze) => a.getUniformLocation(o, ze), x = p("size"), k = p("from"), A = p("to"), P = p("turn"), L = p("spread"), I = p("side"), Y = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, Y);
  for (const ze of Ci.keys())
    a.enableVertexAttribArray(ze), a.vertexAttribDivisor(ze, 1);
  a.enable(a.BLEND);
  const C = J1(a, l, (ze) => {
    for (const tt of ze) Le.has(tt) && (we = !0);
    we && t.arrived();
  }), O = [];
  let T = 0, H = !1, j = 0, X = 0;
  function V() {
    for (; !m && !w && !H && T < Pi && T + O.length < Pi + tm; ) {
      const ze = t.next(em);
      if (!ze.length) break;
      for (const tt of ze) u.add(tt);
      te(ze);
    }
    m || T || O.length || (f.size && !w && !X && j < rm && (X = setTimeout(xe, nm * 2 ** Math.min(j++, 4))), t.idle());
  }
  function xe() {
    clearTimeout(X), X = 0, H = !1;
    for (const ze of f) u.delete(ze);
    f.clear(), V();
  }
  async function te(ze) {
    T++;
    try {
      const tt = await fetch("/g?s=" + ze.join("."));
      if (!tt.ok) throw new Error(String(tt.status));
      const Je = new Uint8Array(await tt.arrayBuffer()), ft = ze.filter((qe, Ke) => Je[Ke] === 1);
      ft.length && (O.push({ hashes: ft, data: Je.subarray(ze.length) }), j = 0), ze.forEach((qe, Ke) => Je[Ke] === 1 || f.add(qe));
    } catch {
      for (const tt of ze) f.add(tt);
      H = !0;
    }
    T--, !m && (O.length && ge(), V());
  }
  const le = [];
  let oe = 0;
  function ge() {
    !oe && !m && (oe = requestAnimationFrame(Ee));
  }
  function Ee() {
    if (oe = 0, m) return;
    for (; le.length && a.getSyncParameter(le[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(le.shift());
    const ze = performance.now() + 2;
    let tt = !1;
    for (; O.length && !w && le.length < sm && performance.now() < ze; ) {
      const Je = O[0], ft = v % Ma;
      if (ft === 0 && !ne()) break;
      const qe = Math.min(am, Je.hashes.length, Ma - ft);
      a.bindTexture(i, h[Math.floor(v / Ma)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ft,
        Hr,
        Hr,
        qe,
        l,
        Je.data.subarray(0, qe * Ri)
      );
      for (const Ke of Je.hashes.splice(0, qe))
        d.set(Ke, v++), _e.has(Ke) && (we = !0);
      Je.data = Je.data.subarray(qe * Ri), Je.hashes.length || O.shift(), le.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), tt = !0;
    }
    w && (O.length = 0), tt && t.arrived(), O.length && ge(), V();
  }
  function ne() {
    if (h.length >= $1)
      return w = !0, !1;
    const ze = a.createTexture();
    return a.bindTexture(i, ze), a.texStorage3D(i, 1, l, Hr, Hr, Ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(ze), w = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(ze), !0);
  }
  let fe = 0, ae = 0, be = 0, ke = 0, Se = !0;
  const _e = /* @__PURE__ */ new Set(), Le = /* @__PURE__ */ new Set();
  let Te = /* @__PURE__ */ new Set(), we = !1, Pe = "";
  function K() {
    const ze = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (ze === Pe && !Se) return !1;
    Pe = ze;
    const { rim: tt, ink: Je, drops: ft, shine: qe, dim: Ke } = Bl[Pe];
    return a.uniform1f(p("px"), ke), a.uniform4fv(p("rim"), tt), a.uniform3fv(p("shadow"), Je), a.uniform3fv(p("drops"), ft), a.uniform1f(p("shine"), qe), a.uniform1f(p("dim"), Ke), !0;
  }
  function Ce(ze, tt, Je) {
    tt === ae && ze === be && Je === ke || (ae = tt, be = ze, ke = Je, r.width = Math.round(ze * Je), r.height = Math.round(tt * Je), r.style.width = ze + "px", r.style.height = tt + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), Se = !0);
  }
  function $e({ rows: ze, items: tt, width: Je, look: ft, top: qe, upward: Ke, vh: _t, whole: Ot, between: Ht }) {
    if (m || Je <= 0) return;
    const W = window.devicePixelRatio || 1, J = Math.min(_t * om, Math.ceil(Ot), Math.floor(c / W));
    if (r.hidden = J <= 0, r.hidden) return;
    Ce(Je, J, W), K() && (Se = !0);
    const ye = um(qe, _t, ae, Ot, Ke), Oe = qe - fe < _t * (Ke ? 2 : 0.25) && fe > 0 || fe + ae - qe - _t < _t * (Ke ? 0.25 : 2) && fe + ae < Ot;
    if (!Se && (!Oe || ye === fe)) return;
    Se = !1, fe = ye, r.style.transform = "translateY(" + fe + "px)";
    const st = [], ot = Ht(fe, fe + ae);
    for (let D = ot ? ot[0] : 0; ot && D <= ot[1]; D++) {
      const { top: pe, height: Ae } = ze[D];
      for (const { index: Q, x: ce, w: me, dy: U } of Lr(ze[D], tt, Je, ft)) {
        const he = { x: ce, y: pe + U, w: me, h: Ae - U };
        st.push({ index: Q, a: he, b: he, fade: 0 });
      }
    }
    const Ve = ut(st, tt, ft, fe, fe);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, Y), a.bufferData(a.ARRAY_BUFFER, Ve.data, a.STREAM_DRAW), rt(Ve);
  }
  function ut(ze, tt, Je, ft, qe) {
    const Ke = ke;
    _e.clear(), Le.clear(), Te = /* @__PURE__ */ new Set(), we = !1;
    const _t = [[], []];
    let Ot = 0;
    const Ht = (Oe, st, ot, Ve, D, pe, Ae) => {
      let Q = d.get(Oe.s);
      Q === void 0 && (_e.add(Oe.s), Q = d.get(st.s), Oe = st);
      let ce = Q === void 0 ? null : h[Math.floor(Q / Ma)], me = Q === void 0 ? -1 : Q % Ma;
      const U = gl(Math.max(Ve.w, Ve.h, D.w, D.h) * Ke);
      if (pe <= 0 && (U || Q === void 0)) {
        const Ue = C.find(Oe.s);
        Ue && ({ texture: ce, layer: me } = Ue), U && (Ue ? Te : Le).add(Oe.s);
      }
      const [he, Ye] = vl(Oe, Ve.w, Ve.h), [Xe, Fe] = Ve === D ? [he, Ye] : vl(Oe, D.w, D.h), Ie = _t[Ae ? 0 : 1][Math.max(0, pe)] ??= /* @__PURE__ */ new Map();
      let je = Ie.get(ce);
      je || Ie.set(ce, je = []), je.push(
        Ve.x * Ke,
        (Ve.y - ft) * Ke,
        Ve.w * Ke,
        Ve.h * Ke,
        D.x * Ke,
        (D.y - qe) * Ke,
        D.w * Ke,
        D.h * Ke,
        he,
        Ye,
        Xe,
        Fe,
        me,
        (pe < 0 ? 3 : 5) * Ke,
        pe,
        Ae,
        ot[0],
        ot[1],
        ot[2],
        Math.min(Ve.shown ?? Ve.h, Ve.h) * Ke,
        Math.min(D.shown ?? D.h, D.h) * Ke
      ), Ot++;
    };
    for (const { index: Oe, a: st, b: ot, fade: Ve } of ze) {
      const D = tt[Oe], pe = d.has(D.s) ? [0, 0, 0] : t.colour(D);
      if (!pe) {
        _e.add(D.s);
        continue;
      }
      const Ae = fl(Je, D);
      if (Ht(D, D, pe, st, ot, Ae.length ? 0 : -1, Ve), !Ae.length) continue;
      const Q = Oi(Je, Ae.length, st), ce = st === ot ? Q : Oi(Je, Ae.length, ot);
      Ae.forEach((me, U) => Ht(me, D, pe, Q[U], ce[U], U + 1, Ve));
    }
    for (const Oe of _t) Oe.reverse();
    const W = new Float32Array(Ot * jo);
    let J = 0;
    for (const Oe of _t.flat())
      for (const st of Oe?.values() ?? [])
        W.set(st, J), J += st.length;
    const ye = _t.map(
      (Oe) => Oe.filter(Boolean).map(
        (st) => [...st].map(([ot, Ve]) => ({ texture: ot, floats: Ve.length }))
      )
    );
    return { data: W, passes: ye };
  }
  function rt({ passes: ze }) {
    let tt = 0;
    for (const Je of ze)
      for (const ft of Je) {
        Je.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, lm * ke), Ge(tt, ft.reduce((qe, { floats: Ke }) => qe + Ke, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, 0);
        for (const { texture: qe, floats: Ke } of ft)
          a.bindTexture(i, qe), a.uniform1f(I, h.includes(qe) ? Hr : C.SIDE), Ge(tt, Ke), tt += Ke;
      }
  }
  function Ge(ze, tt) {
    let Je = ze * 4;
    Ci.forEach((ft, qe) => {
      a.vertexAttribPointer(qe, ft, a.FLOAT, !1, jo * 4, Je), Je += ft * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, tt / jo);
  }
  const nt = a.createBuffer();
  let et = null;
  function dt(ze, tt, Je, { width: ft, top: qe, vh: Ke }) {
    if (m) return;
    const _t = window.devicePixelRatio || 1;
    r.hidden = !1, Ce(ft, Math.max(ae, Ke), _t), (qe < fe || qe + Ke > fe + ae) && (fe = qe < fe ? qe : qe + Ke - ae, r.style.transform = "translateY(" + fe + "px)"), K(), Se = !0, a.bindBuffer(a.ARRAY_BUFFER, nt), (et?.near !== ze.near || we) && (et = { near: ze.near, set: ut(ze.near, ze.items, ze.look, ...ze.down) }, a.bufferData(a.ARRAY_BUFFER, et.set.data, a.STATIC_DRAW), C.pin(Te)), a.uniform1f(k, (tt[0] + qe - fe) * _t), a.uniform1f(A, (tt[1] + qe - fe) * _t), a.uniform1f(P, Je), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((fe + ae - qe - Ke) * _t), r.width, Math.ceil(Ke * _t) + 1), rt(et.set), a.disable(a.SCISSOR_TEST);
  }
  function ht() {
    et = null, C.pin(/* @__PURE__ */ new Set()), a.uniform1f(k, 0), a.uniform1f(P, 0), Se = !0;
  }
  function St() {
    m = !0, clearTimeout(X), cancelAnimationFrame(oe), O.length = 0, d.clear(), C.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    m || (St(), t.lost());
  }), e.prepend(r), {
    paint: $e,
    glide: dt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ht,
    /** Whether a photograph's picture is here to draw. */
    has: (ze) => d.has(ze),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: C.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (ze) => Te.has(ze),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ze) => u.has(ze),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      j = 0, H ? xe() : V();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Se = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return we && (Se = !0), we;
    },
    destroy() {
      St(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const rn = 8, ta = 18, qr = 5, oo = 24, hm = 1, vm = 400, gm = 380, Li = 50, pm = 16, xu = (e, t, r) => e + (t - e) * r;
function Bo(e, t, r, a, s = () => 0) {
  return Dl(e, t, r, a).map(({ rest: o, open: l }, i) => {
    const c = xu(o.y, l.y, s(i));
    return { x: r * (1 - o.s) / 2, y: c + a * (1 - o.s) / 2, w: r * o.s, h: a * o.s };
  });
}
const Ca = ([e, t, r], a = 1) => `rgb(${e * 255} ${t * 255} ${r * 255} / ${a})`, Ni = /* @__PURE__ */ new Map();
function mm(e, t) {
  const r = `${e} ${t}`;
  let a = Ni.get(r);
  if (a) return a;
  const { rim: s, ink: o, drops: l } = Bl[e];
  a = document.createElement("canvas"), a.width = Math.round((oo * 2 + 1) * t), a.height = Math.round((rn * 2 + ta + 24) * t);
  const i = a.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (d) => {
    i.beginPath(), i.roundRect(rn - d, rn - d, oo * 2 + 1 - (rn - d) * 2, 200, qr + d);
  };
  c(0), i.fillStyle = Ca(o);
  for (const [d, u, f] of [l.slice(3), l.slice(0, 3)])
    f && (i.shadowColor = Ca(o, f), i.shadowOffsetY = d * t, i.shadowBlur = u * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ca(s, s[3]), i.fill(), Ni.set(r, a), a;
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
      const w = await fetch(e(u), { priority: "low", signal: h.signal });
      w.ok && (v = await createImageBitmap(await w.blob()));
    } catch {
    }
    if (!h.signal.aborted) {
      r.delete(u), v && (t.set(u, v), t.size > vm && t.delete(t.keys().next().value));
      for (const w of f) w.came(u);
    }
  }
  function d() {
    const u = document.createElement("canvas");
    u.className = "deck", u.setAttribute("aria-hidden", "true"), u.hidden = !0;
    const f = u.getContext("2d", { willReadFrequently: !0 }), h = /* @__PURE__ */ new Set();
    let v = null, w = !1, m = 0, p = 0, x = [], k = [];
    const A = { came: P, draw: L };
    function P(C) {
      h.delete(C), h.size || i(A);
    }
    function L(C, O = !1) {
      if (!v) return;
      const { frames: T, w: H, h: j, look: X, tint: V } = v;
      let xe = !1;
      k = T.map((ke, Se) => {
        const _e = Math.min(1, Math.max(0, (C - p - Li - (Se + 1) * pm) / gm));
        return xe ||= _e < 1 && x[Se] !== m, xu(x[Se] ?? 0, m, 1 - (1 - _e) ** 3);
      }), xe ? s.add(A) : s.delete(A);
      const te = window.devicePixelRatio || 1, le = Bo(X, T.length, H, j, () => 1), oe = Math.ceil(rn - le[le.length - 1].y), ge = Math.round((H + rn * 2) * te), Ee = Math.round((oe + ta) * te);
      (u.width !== ge || u.height !== Ee) && (u.width = ge, u.height = Ee, u.style.width = H + rn * 2 + "px", u.style.height = oe + ta + "px", u.style.top = -oe + "px", u.style.left = -rn + "px");
      const ne = document.documentElement.dataset.theme === "light" ? "light" : "dark", fe = w ? getComputedStyle(u).getPropertyValue("--accent") : "";
      f.setTransform(1, 0, 0, 1, 0, 0), f.clearRect(0, 0, ge, Ee), f.setTransform(te, 0, 0, te, rn * te, oe * te);
      const ae = Bo(X, T.length, H, j, (ke) => k[ke]);
      for (let ke = ae.length - 1; ke >= 0; ke--)
        I(ae[ke], T[ke], V, ke + 1, ne, te, fe, O);
      if (O) return;
      const be = f.createLinearGradient(0, qr - 1, 0, ta);
      be.addColorStop(0, "rgb(0 0 0 / 0)"), be.addColorStop(1, "rgb(0 0 0 / 1)"), f.globalCompositeOperation = "destination-out", f.fillStyle = be, f.fillRect(-rn, qr - 1, H + rn * 2, ta), f.globalCompositeOperation = "source-over";
    }
    function I({ x: C, y: O, w: T, h: H }, j, X, V, xe, te, le, oe) {
      const { shine: ge, dim: Ee, rim: ne } = Bl[xe];
      if (oe) {
        const Le = (Te, we) => {
          f.beginPath(), f.roundRect(C - Te, O - Te, T + Te * 2, ta - O + qr * 2, qr + Te), f.fillStyle = we, f.fill();
        };
        Le(1, Ca(ne, ne[3])), Le(0, Ca(X.map((Te) => Te * (1 - Ee * V))));
        return;
      }
      const fe = mm(xe, te), ae = Math.min(oo, T / 2 + rn) * te, be = Math.min(H, ta - O), ke = (Le, Te, we, Pe, K) => f.drawImage(fe, Le, 0, Te, K * te, we, O - rn, Pe, K);
      ke(0, ae, C - rn, ae / te, rn + be), ke(oo * te, te, C - rn + ae / te, T + rn * 2 - ae * 2 / te, rn + 1), ke(fe.width - ae, ae, C + T + rn - ae / te, ae / te, rn + be);
      const Se = (Le = 0) => f.roundRect(C, O + Le, T, be + qr, [qr, qr, 0, 0]);
      f.save(), f.beginPath(), Se(), f.fillStyle = Ca(X), f.fill(), f.clip();
      const _e = t.get(j.s);
      if (_e) {
        const [Le, Te] = vl({ w: _e.width, h: _e.height }, T, H), [we, Pe] = [_e.width * Le, _e.height * Te], [K, Ce] = [(_e.width - we) / 2, (_e.height - Pe) / 2];
        f.drawImage(_e, K, Ce, we, Pe * be / H, C, O, T, be);
      }
      f.globalAlpha = le ? 0.5 : Ee * V, f.fillStyle = le || "#000", f.fillRect(C, O, T, be), ge && (f.beginPath(), Se(), Se(1), f.globalAlpha = ge, f.fillStyle = "#fff", f.fill("evenodd")), f.restore();
    }
    function Y() {
      for (const C of h) {
        const O = r.get(C);
        O && (O.decks.delete(A), !O.decks.size && (O.halt.abort(), r.delete(C)));
      }
      h.clear();
    }
    return {
      el: u,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. */
      show(C, O, T, H, j) {
        Y(), v = { frames: C, w: O, h: T, look: H, tint: j ?? [0.12, 0.12, 0.14] }, u.hidden = !1, o.add(A), [m, p, x] = [0, 0, C.map(() => 0)];
        for (const { s: X } of C) {
          const V = t.get(X);
          if (V) {
            t.delete(X), t.set(X, V);
            continue;
          }
          h.add(X), r.has(X) ? r.get(X).decks.add(A) : c(X, /* @__PURE__ */ new Set([A]));
        }
        L(performance.now(), h.size > 0);
      },
      /** The cover is another size. */
      resize(C, O) {
        v && (Object.assign(v, { w: C, h: O }), L(performance.now()));
      },
      hide() {
        v && (Y(), v = null, w = !1, u.hidden = !0, o.delete(A), a.delete(A), s.delete(A));
      },
      /** Pointed at, or not any more. */
      open(C) {
        !v || m === Number(C) || ([x, m, p] = [k, Number(C), performance.now()], C || (p -= Li), s.add(A), i(A));
      },
      /** Selected, or not any more. */
      wash(C) {
        w !== C && (w = C, v && i(A));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!v) return /* @__PURE__ */ new Map();
        const C = Bo(v.look, v.frames.length, v.w, v.h, (O) => k[O]);
        return new Map(v.frames.map(({ id: O }, T) => [O, C[T]]));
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
  const s = (m, p) => {
    const x = m.rows[p];
    return Lr(x, m.items, m.width, m.look).map(({ index: k, x: A, w: P, dy: L }) => ({
      index: k,
      x: A,
      y: x.top + L,
      w: P,
      h: x.height - L,
      top: x.top
    }));
  }, o = xn(e.rows, ...r), l = xn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: d, ofB: u } = Rm(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), f = [], h = ({ x: m, w: p }) => m + p <= 0 || m >= e.width, v = (m, [p, x]) => m.top + m.height >= p && m.top <= x;
  for (const [m, p] of d) {
    if (!v(e.rows[m], r) && !v(t.rows[p], a)) continue;
    const x = s(e, m), k = s(t, p), A = Math.max(x[0].index, k[0].index), P = Math.min(x[x.length - 1].index, k[k.length - 1].index), L = (I, Y) => I[Y - I[0].index];
    for (const I of x) {
      const { index: Y } = I, C = Y >= A && Y <= P, O = Y < A ? A : P, T = C ? L(k, Y) : Fi(I, L(x, O), L(k, O));
      f.push({ index: Y, a: I, b: T, only: C ? 0 : -1, fade: C || h(T) ? 0 : -1 });
    }
    for (const I of k) {
      const { index: Y } = I;
      if (Y >= A && Y <= P) continue;
      const C = Y < A ? A : P, O = Fi(I, L(k, C), L(x, C));
      f.push({ index: Y, a: O, b: I, only: 1, fade: h(O) ? 0 : 1 });
    }
  }
  const w = (m, p, x, k, A) => {
    const [P, L] = lo(m.rows, i, c);
    for (let I = P; I <= L; I++) {
      if (k.has(I) || !v(m.rows[I], x)) continue;
      const Y = Pm(m, p, k, I);
      for (const C of s(m, I)) {
        const O = Y(C);
        f.push({ index: C.index, a: A < 0 ? C : O, b: A < 0 ? O : C, only: A, fade: A });
      }
    }
  };
  return w(e, t, r, d, -1), w(t, e, a, u, 1), f;
}
function lo(e, t, r) {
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
  let [a] = lo(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function Rm(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = lo(e, r, a), [c, d] = lo(t, r, a), u = [];
  for (let v = l, w = c; v <= i && w <= d; ) {
    const m = Math.min(e[v].to, t[w].to) - Math.max(e[v].from, t[w].from), p = Math.abs(e[v].top + e[v].height / 2 - s);
    m > 0 && u.push({ i: v, j: w, worth: m / (1 + 2 * p / o) }), e[v].to < t[w].to ? v++ : w++;
  }
  u.sort((v, w) => w.worth - v.worth);
  const f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: v, j: w } of u)
    f.has(v) || h.has(w) || (f.set(v, w), h.set(w, v));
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
const ji = 2500, zm = 6e4, Bi = 2, Cm = 200, qi = 0.5, Om = 2, Lm = 2, Nm = 3e3, Im = 4, Hi = 1, qo = 2, Yi = 4, Dm = 3e7, Ho = 1.2, Ds = 110, Fm = 40, jm = 2200, Ui = 120, Bm = 450, qm = 4, Hm = 80, Ki = 150, Wi = 4, Gi = 1, Ym = 200, tn = /* @__PURE__ */ new WeakMap();
function Um(e) {
  return tn.get(e).photo.getBoundingClientRect();
}
function Km(e) {
  const { cards: t, photo: r, deck: a } = tn.get(e), s = /* @__PURE__ */ new Map(), o = r.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: d, h: u }] of a?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, d, u));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Wm(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], d = [];
  let u = null;
  const f = bm(Si);
  let h = 0, v = r.look ?? "plain", w = v, m = r.order ?? null, p = r.beside ?? !1, x = r.tall ?? Ya, k = za(x), A = 0, P = null, L = null, I = null, Y = null, C = !1, O = !1, T = 0, H = 0, j = 0, X = r.onState || (() => {
  }), V = !0, xe = 0, te = !1, le = !1, oe = !1;
  function ge(_) {
    if (T <= 0) return;
    const M = s.length, z = Re ? Re.began : k;
    if (h = dl(s, a, h, T, _, v, m, p, z), s.length > M) {
      const N = s[s.length - 1];
      A = N.top + N.height + sn;
      for (const G of s.slice(M)) o.push(...Lo(G, a, T, v));
    }
    ne();
  }
  function Ee() {
    if (L === null || C || T <= 0 || h >= L) return 0;
    const _ = s.length ? h / s.length : Math.max(1, T / k), M = s.length ? A / s.length : k + sn, z = Math.round((L - h) / _ * M);
    return Math.max(0, Math.min(z, Dm - A));
  }
  function ne() {
    e.style.height = A + Ee() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function fe() {
    return window.scrollY - e.offsetTop;
  }
  function ae(_) {
    for (const G of [c, i])
      for (let ie = G.length - 1; ie >= 0; ie--)
        if (G[ie].classList.contains("stacked") === _) return G.splice(ie, 1)[0];
    const M = document.createElement("div");
    M.className = _ ? "tile stacked" : "tile", M.tabIndex = -1;
    const z = document.createElement("div");
    z.className = "tile-photo";
    const N = document.createElement("img");
    return N.decoding = "async", N.draggable = !1, N.addEventListener("load", () => {
      tn.get(M).thumbed = !0, nt(M);
    }), N.addEventListener("error", () => M.classList.add("missing")), z.appendChild(N), M.appendChild(z), tn.set(M, { img: N, photo: z, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), r.extend && r.extend(M), M;
  }
  function be(_, M, z = !1) {
    const N = tn.get(M);
    for (const G of [N.img, ...N.cards.map((ie) => ie.firstChild)])
      G.complete || G.removeAttribute("src");
    if (Ge(N), N.deck?.hide(), N.asked = N.thumbed = !1, M.classList.remove("loaded", "missing", "error", "found"), N.photo.style.backgroundImage = "", l.delete(_), ce.delete(_), N.kept = z && !M.contains(document.activeElement), N.kept) {
      c.push(M);
      return;
    }
    M.remove(), i.push(M);
  }
  function ke(_) {
    const M = tn.get(_);
    if (!M.asked) return;
    M.cards.slice(0, M.frames.length).every((N) => N.firstChild.complete) && _.classList.add("dealt");
  }
  function Se(_, M) {
    const z = tn.get(_);
    for (!u && !z.deck && (z.deck = f.create(), _.insertBefore(z.deck.el, z.photo)); u && z.cards.length < M; ) {
      const N = document.createElement("div");
      N.className = "print", N.hidden = !0;
      const G = document.createElement("img");
      G.decoding = "async", G.draggable = !1, G.fetchPriority = "low", G.addEventListener("load", () => {
        N.classList.add("in"), ke(_);
      }), G.addEventListener("error", () => ke(_)), N.appendChild(G), _.insertBefore(N, _.firstChild), N.style.setProperty("--deep", String(z.cards.length + 1)), z.cards.push(N);
    }
    z.tally || (z.tally = document.createElement("span"), z.tally.className = "tally-chip", z.tally.textContent = "0", z.photo.appendChild(z.tally));
  }
  function _e(_, M, z, N, G) {
    const ie = tn.get(_);
    z.length && Se(_, z.length), _.classList.remove("dealt"), ie.frames = u ? z : [], ie.w = N, ie.h = G, !u && z.length && ie.deck.show(z, N, G, v, W(M));
    for (const Me of ie.cards)
      Me.hidden || (Me.hidden = !0, Me.className = "print");
    ie.tally && (ie.tally.firstChild.data = String(M.n));
  }
  function Le(_, M) {
    const z = Dl(v, _.frames.length, _.w, _.h);
    _.frames.forEach((N, G) => {
      const ie = _.cards[G];
      ie.dataset.id = String(N.id), ie.className = M ? "print" : "print prompt", ie.style.setProperty("--rest", St(z[G].rest)), ie.style.setProperty("--open", St(z[G].open)), ie.hidden = !1, ie.firstChild.src = Si(N.s);
    });
  }
  const Te = /* @__PURE__ */ new Set(), we = /* @__PURE__ */ new Map();
  let Pe = 0;
  const K = (_, M) => r.sharp && !Te.has(_.s) && ig(_, M.w, M.h, devicePixelRatio);
  function Ce(_ = fe(), M = window.innerHeight) {
    if (!r.sharp || !V || Re || u && qe >= Ho) return;
    const z = u ? 0 : Math.min(M, qe * Ki) * (te ? -1 : 1), N = [];
    for (const [G, ie] of l) {
      const Me = tn.get(ie), Be = a[G];
      if (!Me.edge && !K(Be, Me)) continue;
      const lt = Me.y + Me.h / 2 - _ - M / 2, it = Math.abs(lt - z) - Me.h / 2, Mt = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && it > M * 2 ? (Ge(Me), nt(ie)) : ra(Mt) > Me.edge && it < M && N.push({ el: ie, item: Be, away: it, long: Mt });
    }
    N.sort((G, ie) => G.away - ie.away);
    for (const { el: G, item: ie, long: Me } of N.slice(0, qm - Pe)) $e(G, ie.s, Me);
  }
  async function $e(_, M, z) {
    const N = tn.get(_), G = new Image();
    rt(N), N.coming = G;
    const ie = new Promise((Me, Be) => N.halt = Be);
    N.edge = ra(z), G.alt = "", G.draggable = !1, G.src = ao(M, z), Pe++;
    try {
      const Me = G.decode().catch((Be) => {
        if (N.coming !== G || kn || N.edge === ra(1 / 0)) throw Be;
        return N.edge = ra(1 / 0), G.src = ao(M), G.decode();
      });
      await Promise.race([Me, ie]), N.coming === G && ut(N, M, G);
    } catch {
      N.coming === G && (N.coming = null, N.sharp || (N.edge = 0, Te.add(M)));
    }
    nt(_), Pe--, Ce(Ke.top, Ke.vh);
  }
  function ut(_, M, z) {
    _.sharp?.remove(), _.sharp = z, _.coming = null, _.img.after(z), we.delete(M), we.set(M, { img: z, edge: _.edge }), we.size > Hm && we.delete(we.keys().next().value);
  }
  function rt(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function Ge(_) {
    _.sharp?.remove(), rt(_), _.sharp = null, _.edge = 0;
  }
  function nt(_) {
    const M = tn.get(_), z = a[Number(_.dataset.index)];
    if (!z || !M.thumbed) return;
    const N = !M.sharp && _.classList.contains("backed") && u?.clear(z.s) && K(z, M);
    _.classList.toggle("loaded", !N);
  }
  let et = null, dt = 0;
  function ht(_, M) {
    if (!u) return;
    const z = qe === 0;
    if (clearTimeout(dt), z || (dt = setTimeout(() => {
      !V || Re || (qe = 0, ht(fe(), window.innerHeight));
    }, Ds)), et && et.tall === k && et.still === z && et.count === s.length && Math.abs(et.top - _) < M / 4) return;
    et = { top: _, tall: k, still: z, count: s.length };
    const G = te ? -1 : 1, ie = _ + M / 2 + qe * Ki * G, [Me, Be] = te ? [Wi, Gi] : [Gi, Wi], lt = xn(s, ie - M * (0.5 + Me), ie + M * (0.5 + Be));
    if (!lt) return u.want([]);
    const it = [];
    for (let Dt = lt[0]; Dt <= lt[1]; Dt++) {
      const E = s[Dt], re = (E.top + E.height / 2 - ie) * G;
      it.push({ row: E, away: re < 0 ? -re * 2 : re });
    }
    it.sort((Dt, E) => Dt.away - E.away);
    const Mt = [];
    for (const { row: Dt } of it)
      for (const { index: E, w: re } of Lr(Dt, a, T, v))
        (gl(Math.max(re, Dt.height) * devicePixelRatio) || z && Mt.length < Ym) && Mt.push(a[E].s);
    u.want(Mt);
  }
  const St = ({ y: _, s: M }) => `translateY(${_.toFixed(2)}px) scale(${M.toFixed(4)})`;
  let ze = 0;
  function tt(_ = fe()) {
    if (clearTimeout(ze), ze = 0, v === "plain" || !V || !u) return;
    const M = window.innerHeight, z = _ - M / 2, N = xn(s, z, z + M * 2);
    if (N)
      for (let G = s[N[0]].from; G < s[N[1]].to; G++) {
        const ie = tn.get(l.get(G));
        if (!ie || ie.asked || (ie.asked = !0, !ie.frames.length)) continue;
        const Me = l.get(G).classList.contains("backed");
        Le(ie, qe === 0 && !ie.kept && !Me && me.has(G));
      }
  }
  let Je = 0, ft = 0, qe = 0, Ke = { top: 0, vh: window.innerHeight };
  function _t({ top: _, vh: M }) {
    qe < Ho ? (tt(_), Ce(_, M)) : (u || Ce(_, M), clearTimeout(ze), ze = setTimeout(() => {
      qe = 0, tt(), Ce();
    }, Ds));
  }
  function Ot(_, M, z, N, G, ie) {
    let Me = l.get(_);
    const Be = a[_];
    if (ce.delete(_)) {
      const lt = tn.get(Me);
      lt.w = N, lt.h = G, lt.deck?.resize(N, G), Me.classList.contains("loaded") || d.push(_);
    }
    if (!Me) {
      const lt = fl(v, Be);
      Me = ae(lt.length > 0), Me.dataset.index = String(_);
      const it = tn.get(Me).img;
      _e(Me, Be, lt, N, G), it.fetchPriority = ie ? "high" : "low", Me.classList.remove("loaded", "missing"), it.src = hl(Be.s);
      const Mt = u?.has(Be.s) ?? !1;
      Me.classList.toggle("backed", Mt);
      const Dt = K(Be, tn.get(Me)) ? we.get(Be.s) : null;
      Dt && !Dt.img.isConnected && Dt.edge >= ra(Math.max(N, G) * devicePixelRatio) && (tn.get(Me).edge = Dt.edge, ut(tn.get(Me), Be.s, Dt.img)), Mt || d.push(_), r.fill && r.fill(Me, Be), Ht(Me), Me.isConnected || e.appendChild(Me), l.set(_, Me);
    }
    tn.get(Me).y = z, Me.style.width = N + "px", Me.style.height = G + "px", Me.style.transform = "translate(" + M + "px," + z + "px)";
  }
  function Ht(_) {
    tn.get(_).deck?.wash(_.dataset.selected === "on" && e.classList.contains("selecting"));
  }
  function W(_) {
    return _.tint === void 0 && (_.tint = _.th ? r.average(_.th) : null), _.tint;
  }
  function J(_, M) {
    M.th && (M.url === void 0 && (M.url = r.thumbHash(M.th)), M.url && (tn.get(_).photo.style.backgroundImage = "url(" + M.url + ")"));
  }
  function ye() {
    j = 0;
    const _ = performance.now() + Im, M = [];
    for (const N of d) {
      const G = l.get(N);
      G && !G.classList.contains("loaded") && M.push(N);
    }
    M.sort((N, G) => Number(me.has(G)) - Number(me.has(N)));
    let z = 0;
    for (; z < M.length && performance.now() < _; ) {
      const N = M[z++];
      J(l.get(N), a[N]);
    }
    d.length = 0;
    for (const N of M.slice(z)) d.push(N);
    d.length && (j = requestAnimationFrame(ye));
  }
  const Oe = /* @__PURE__ */ new Map(), st = [];
  let ot = "";
  function Ve(_, M) {
    const z = o.length ? xn(o, _ - M, _ + M * 2) : null, N = z ? z.join() : "";
    if (N !== ot) {
      ot = N;
      for (const [G, ie] of Oe)
        z && G >= z[0] && G <= z[1] || (Oe.delete(G), ie.remove(), st.push(ie));
      for (let G = z?.[0] ?? 0; z && G <= z[1]; G++) {
        if (Oe.has(G)) continue;
        const ie = o[G], Me = st.pop() ?? r.makeHead();
        Me.dataset.head = String(G), D(Me, ie), e.appendChild(Me), Oe.set(G, Me);
      }
    }
  }
  function D(_, M) {
    _.style.width = M.w + "px", _.style.height = M.height + "px", _.style.transform = "translate(" + M.x + "px," + M.top + "px)", r.fillHead(_, M, Ae(M.at));
  }
  function pe() {
    for (const _ of Oe.values())
      _.remove(), st.push(_);
    Oe.clear(), o.length = 0, ot = "";
  }
  function Ae(_) {
    const M = zr(a, _, m);
    let z = _ + 1;
    for (; z < a.length && zr(a, z, m) === M; ) z++;
    return a.slice(_, z);
  }
  let Q = 0;
  const ce = /* @__PURE__ */ new Set(), me = /* @__PURE__ */ new Set();
  let U = 0, he = 0;
  function Ye(_, M, z) {
    cancelAnimationFrame(U), U = 0;
    const N = z ? 1 / 0 : performance.now() + Lm, G = s[_[0]].from, ie = s[_[1]].to, Me = [];
    for (const ve of l.keys()) (ve < G || ve >= ie) && Me.push(ve);
    const Be = [];
    for (let ve = _[0]; ve <= _[1]; ve++) Be.push(ve);
    const lt = window.innerHeight, it = (ve) => ve.top < M + lt && ve.top + ve.height > M, Mt = (ve) => it(ve) ? 0 : ve.top < M === te ? 1 : 2;
    Be.sort((ve, Ze) => Mt(s[ve]) - Mt(s[Ze]) || (te ? Ze - ve : ve - Ze)), me.clear();
    for (const ve of Be) {
      if (!it(s[ve])) break;
      for (let Ze = s[ve].from; Ze < s[ve].to; Ze++) me.add(Ze);
    }
    let Dt = !1, E = 0;
    const re = !Ie(M, lt);
    for (const ve of Be) {
      const Ze = s[ve];
      if (!(!ce.size && l.has(Ze.from) && l.has(Ze.to - 1))) {
        if (!(re && it(Ze)) && N < 1 / 0 && (Dt = E++ >= Om || performance.now() > N))
          break;
        for (let bt = Ze.from; bt < Ze.to && Me.length; bt++) {
          const Kt = Me.pop();
          be(Kt, l.get(Kt), !0);
        }
        Xe(Ze, it(Ze));
      }
    }
    for (const ve of c) ve.remove();
    for (i.push(...c.splice(0)); Me.length && !(Dt ||= performance.now() > N); ) {
      const ve = Me.pop();
      be(ve, l.get(ve));
    }
    Dt && (U = requestAnimationFrame(() => Fe())), d.length && !j && (j = requestAnimationFrame(ye));
  }
  function Xe(_, M) {
    for (const z of Lr(_, a, T, v))
      Ot(z.index, z.x, _.top + z.dy, z.w, _.height - z.dy, M);
  }
  function Fe(_ = !1) {
    if (!V || Re) return;
    const M = window.innerHeight, z = window.scrollY, N = z - e.offsetTop, G = performance.now();
    if (Ke = { top: N, vh: M }, z !== Je) {
      te = z > 0 && z < Je;
      const it = Math.max(1, G - ft);
      qe += (Math.abs(z - Je) / it - qe) * (1 - Math.exp(-it / Fm)), Je = xe = z, ft = G;
    } else G - ft >= Ds && (qe = 0);
    u?.paint({
      rows: s,
      items: a,
      width: T,
      look: v,
      top: N,
      upward: te,
      vh: M,
      whole: A,
      between: (it, Mt) => xn(s, it, Mt)
    }), ht(N, M), Ve(N, M);
    const ie = Ie(N, M), Me = ie ? qi : te ? qo : Hi, Be = ie ? qi : te ? Hi : qo, lt = xn(s, N - M * Me, N + M * (1 + Be));
    if (lt) {
      if (z !== Q && (Q = z, Yt = te ? Math.max(0, s[lt[0]].from - Cm) : s[lt[0]].from), clearTimeout(he), !_ && qe >= Ho && ie) {
        clearTimeout(ze), he = setTimeout(Fe, Ds);
        return;
      }
      Ye(lt, N, _), _t(Ke);
    }
  }
  function Ie(_, M) {
    const z = u && xn(s, _, _ + M);
    if (!z) return !1;
    const N = s[z[0]].from, G = s[z[1]].to;
    let ie = 0;
    for (let Me = N; Me < G; Me++) u.has(a[Me].s) || ie++;
    return ie <= (G - N) * 0.1;
  }
  function je(_ = fe()) {
    return T <= 0 || !V ? !1 : A - (_ + window.innerHeight) < ji;
  }
  function Ue() {
    return r.readAhead && V && T > 0 && !C && a.length < zm;
  }
  function De() {
    Ue() ? at(!0) : u ? u.load() : ct();
  }
  function ct() {
    for (let _ = 0; _ < Bi; _++) kt();
  }
  let vt = Promise.resolve();
  function at(_ = !1) {
    return O || C || oe || (O = !0, vt = Bt(_)), vt;
  }
  function gt(_) {
    typeof _.stacks == "number" ? (L = _.stacks, I = typeof _.total == "number" ? _.total : null, Y = _.stacked ?? null) : typeof _.total == "number" && (L = _.total);
  }
  async function Bt(_) {
    const M = H;
    let z = !1;
    X({ loading: !_, count: a.length, exhausted: C, total: L, tiles: I, stacked: Y });
    try {
      do {
        const N = await r.fetchPage(P);
        if (M !== H) return;
        for (const G of N.photos) a.push(G);
        P = N.next, C = P === null, gt(N), ge(C), u?.spoil(), Fe(), u?.load(), X({ loading: !_, count: a.length, exhausted: C, total: L, tiles: I, stacked: Y });
      } while (!C && je());
    } catch (N) {
      z = !0, M === H && X({ error: String(N) });
    } finally {
      M === H && (O = !1, X({ loading: !1, count: a.length, exhausted: C, total: L, tiles: I, stacked: Y }), z || De());
    }
  }
  const Xt = /* @__PURE__ */ new Set();
  let Nt = 0, Yt = 0;
  function de(_) {
    for (let M = 0; M < a.length; M++) {
      Yt >= a.length && (Yt = 0);
      const z = _(a[Yt]);
      if (z) return z;
      Yt++;
    }
    return null;
  }
  const Ne = () => de(({ s: _ }) => Xt.has(_) || u?.has(_) ? null : _);
  function We(_) {
    const M = /* @__PURE__ */ new Set(), z = ({ s: ie }) => !M.has(ie) && !u.asked(ie), N = (ie) => z(ie) ? ie.s : null, G = (ie) => fl(v, ie).find(z)?.s;
    for (const ie of [N, G])
      for (let Me; M.size < _ && (Me = de(ie)); ) M.add(Me);
    return [...M];
  }
  async function kt() {
    if (!r.readAhead || r.sparing || Nt >= Bi) return;
    Nt++;
    let _ = 0;
    for (let M; V && !O && _ < 3 && (M = Ne()) !== null; ) {
      Xt.add(M);
      try {
        await (await fetch(hl(M), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Xt.delete(M), await new Promise((z) => setTimeout(z, 1e3));
      }
    }
    Nt--;
  }
  let Vt = 0;
  function Jt() {
    V && (xe = window.scrollY, !Vt && (Vt = requestAnimationFrame(() => {
      Vt = 0;
      const _ = fe();
      Fe(), qt && _a(), je(_) && at();
    })));
  }
  let At = null;
  function Ut() {
    const _ = xn(s, fe(), fe() + window.innerHeight), M = [];
    if (_)
      for (const z of s.slice(_[0], _[1] + 1))
        for (let N = z.from; N < z.to; N++)
          M.push({ id: a[N].id, at: N, offset: z.top - fe() });
    return M;
  }
  function Pn() {
    if (At?.y === window.scrollY) return [At.anchor];
    const _ = Ut(), M = _.filter((z) => z.offset >= e.offsetTop);
    return M.length ? M : _;
  }
  function Fn(_, M = null) {
    Xr(), nn = et = null;
    const z = M ?? Ut(), N = !u && !_ && v === w;
    w = v;
    for (const [Be, lt] of Array.from(l))
      N && !lt.classList.contains("backed") ? ce.add(Be) : be(Be, lt);
    s.length = 0, pe(), d.length = 0, h = 0, A = 0, u?.spoil();
    const G = z.find((Be) => Be.offset >= e.offsetTop) ?? z[0];
    let ie = At && At.y === window.scrollY ? At.anchor : G;
    if (_) {
      _();
      const Be = new Map(a.flatMap((it, Mt) => (it.m ?? [it]).map((Dt) => [Dt.id, Mt]))), lt = z.filter((it) => Be.has(it.id)).map((it) => ({ ...it, at: Be.get(it.id), by: Math.abs(Be.get(it.id) - it.at) }));
      ie = lt.reduce((it, Mt) => Mt.by < it.by ? Mt : it, lt[0]);
    }
    ge(C);
    const Me = ie && s.find((Be) => Be.to > ie.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + e.offsetTop - ie.offset), At = { anchor: ie, y: window.scrollY }) : At = null, Fe(!0);
    for (const Be of ce) be(Be, l.get(Be));
    r.laid?.(), je() && at();
  }
  let Re = null, nn = null;
  const bn = () => V && u !== null && Ie(fe(), window.innerHeight);
  function er(_, M) {
    const z = _.rows.find((N) => N.to > M.at) ?? _.rows[_.rows.length - 1];
    return _.middle = M.at < 0 ? 0 : z.top + z.height / 2, _;
  }
  function Hn(_) {
    const M = -zn(_), z = xn(_.rows, M, M + window.innerHeight) ?? [0, 0], { from: N } = _.rows[z[0]], { to: G } = _.rows[z[1]];
    return (ie) => Am(cr(ie).rows, N, G);
  }
  function cr(_) {
    let M = Re.views.get(_);
    if (M) return M;
    M = _ === Re.began ? { rows: s, packed: h } : { rows: [] }, M.packed ??= dl(M.rows, a, 0, T, C, v, m, p, _);
    const z = M.rows[M.rows.length - 1];
    return Object.assign(M, { size: _, items: a, width: T, look: v, whole: z.top + z.height + sn }), Re.views.set(_, er(M, Re.anchor)), M;
  }
  function ga() {
    const _ = window.scrollY;
    if (!Re && nn?.y === _) return nn.anchor;
    if (_ <= 0) return { at: -1, y: e.offsetTop };
    const M = (e.offsetTop + window.innerHeight) / 2, [z] = xn(s, fe() + M, fe() + M), N = (ie) => Math.abs(ie.x + ie.w / 2 - T / 2), { index: G } = Lr(s[z], a, T, v).reduce((ie, Me) => N(Me) < N(ie) ? Me : ie);
    return { at: G, y: s[z].top + s[z].height / 2 - fe() };
  }
  function Ua(_) {
    const M = performance.now();
    if (!Re) {
      const z = ga(), N = e.offsetTop;
      Re = {
        began: k,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: z,
        size: k,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: M,
        head: N,
        foot: document.documentElement.scrollHeight - N - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(wr)
      }, Re.a = cr(k), clearTimeout(he), clearTimeout(ze), cancelAnimationFrame(U);
    }
    Re.dragged = M - Re.since < Ui, Re.since = M, x = _, k = za(_);
  }
  const zn = (_) => Em({
    middle: _.middle,
    y: Re.anchor.y,
    whole: _.whole,
    head: Re.head,
    foot: C ? Re.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Cn(_) {
    const M = Re.dragged && _ - Re.since < Ui;
    let z = M ? x : k;
    if (Re.b && !M) {
      const { a: { size: N }, b: { size: G } } = Re;
      if (z > Math.min(N, G) && z < Math.max(N, G)) {
        const ie = Hn(Re.a);
        z = Di(ie(k), ie(N), ie(G)) < 0.5 ? N : G;
      }
    }
    for (Object.assign(Re, Sm(Re, z, Math.min(40, _ - Re.then), M), { then: _ }); ; ) {
      if (!Re.b) {
        const { size: G, a: ie } = Re;
        if (G === ie.size) return 0;
        const Me = G > ie.size ? Math.max(G, z) : Math.min(G, z), Be = Ii(ie.size, Me, M ? Hn(ie) : null);
        if (Be === null) return 0;
        Re.b = cr(Be);
      }
      const N = Di(Re.size, Re.a.size, Re.b.size);
      if (N > 0 && N < 1) return N;
      N >= 1 && (Re.a = Re.b), Re.b = null;
    }
  }
  function wr() {
    const _ = performance.now(), M = window.innerHeight, z = window.scrollY;
    if (Math.abs(z - Re.y) > M) {
      Re.anchor = ga();
      for (const Mt of Re.views.values()) er(Mt, Re.anchor);
      Re.near = Re.ahead = null;
    } else z !== Re.y && (Re.anchor = { ...Re.anchor, y: Re.anchor.y - (z - Re.y) });
    Re.y = z;
    const N = Cn(_), { a: G } = Re, ie = Re.b ?? G, Me = [G, ie].map(zn), Be = (Mt) => Mt?.a === G && Mt.b === ie && Mt.spans.every(([Dt, E], re) => -Me[re] >= Dt && M - Me[re] <= E);
    Be(Re.near) ? Re.b && _o(M) : (Re.near = Be(Re.ahead) ? Re.ahead : ks(G, ie, M), Re.ahead = null, bo(Re.near, M), Ss());
    const { near: lt } = Re, it = z - Re.head;
    e.classList.add("zooming"), u.glide(lt, Me.map((Mt, Dt) => Mt + lt.down[Dt]), N, { width: T, top: it, vh: M }), wo(Me, N, it), !Re.b && Re.size === k && _ - Re.since > Bm ? pa() : Re.frame = requestAnimationFrame(wr);
  }
  function ks(_, M, z) {
    const N = z * 0.4, G = [_, M].map(zn).map((Be) => [-Be - N, z - Be + N]), ie = Tm(_, M, G[0], G[1]), Me = Ms(M, 1, ie);
    return _ !== M && Me.push(...Ms(_, 0, ie)), { a: _, b: M, near: ie, items: a, look: v, down: G.map(([Be]) => Be), spans: G, signs: Me };
  }
  function bo(_, M) {
    const [{ down: z }, N] = [_, M / 2 + M * 0.4], G = [];
    for (const { index: ie, a: Me, b: Be } of _.near)
      gl(Math.max(Me.w, Me.h, Be.w, Be.h) * devicePixelRatio) && G.push({ s: a[ie].s, away: Math.abs(Be.y + Be.h / 2 - z[1] - N) });
    et = null, u.want(G.sort((ie, Me) => ie.away - Me.away).map(({ s: ie }) => ie));
  }
  function _o(_) {
    if (Re.ahead) return;
    const { a: M, b: z } = Re, N = z.size > M.size ? 1 / 0 : 0;
    let G = !1;
    const ie = Hn(z), Me = Ii(z.size, N, (Be) => Re.views.has(Be) ? ie(Be) : G ? N : (G = !0, ie(Be)));
    Me !== null && !G && (Re.ahead = ks(z, cr(Me), _));
  }
  function Ss() {
    for (const { el: _ } of Re.signs) _.remove();
    Re.signs = Re.near.signs, e.append(...Re.signs.map(({ el: _ }) => _));
  }
  function Ms(_, M, z) {
    const N = /* @__PURE__ */ new Map();
    for (const lt of z)
      (M ? lt.only >= 0 : lt.only < 0) && N.set(lt.index, lt);
    const G = [];
    if (!N.size) return G;
    const ie = Math.max(...N.keys()), Me = Math.min(...N.keys()), Be = _.rows.filter((lt) => lt.to > Me && lt.from <= ie);
    for (const lt of Be.flatMap((it) => Lo(it, a, T, v))) {
      const it = N.get(lt.at);
      if (!it) continue;
      const Mt = r.makeHead();
      Mt.classList.add("adrift"), D(Mt, lt);
      const Dt = M ? it.b : it.a;
      G.push({ el: Mt, box: it, right: lt.x - Dt.x, down: lt.top - Dt.top });
    }
    return G;
  }
  function wo(_, M, z) {
    for (const { el: N, box: G, right: ie, down: Me } of Re.signs) {
      const Be = G.a.top + _[0], lt = G.a.x + (G.b.x - G.a.x) * M + ie, it = Be + (G.b.top + _[1] - Be) * M + Me + z;
      N.style.transform = "translate(" + lt.toFixed(2) + "px," + it.toFixed(2) + "px)", G.only && (N.style.opacity = Mm(G.only, M).toFixed(3));
    }
  }
  function Xr() {
    if (Re) {
      cancelAnimationFrame(Re.frame);
      for (const { el: _ } of Re.signs) _.remove();
      Re = null, e.classList.remove("zooming"), u?.rest();
    }
  }
  function pa() {
    const { a: _, anchor: M } = Re, z = Math.round(Re.head - zn(_));
    if (Xr(), _.rows !== s) {
      for (const [N, G] of Array.from(l)) be(N, G);
      pe(), d.length = 0, s.length = 0;
      for (const N of _.rows) {
        s.push(N);
        for (const G of Lo(N, a, T, v)) o.push(G);
      }
      h = _.packed, A = _.whole, ge(C);
    }
    if (At = null, !V) {
      xe = z;
      return;
    }
    window.scrollY !== z && window.scrollTo(0, z), Je = xe = window.scrollY, ft = performance.now(), qe = 0, nn = { anchor: M, y: window.scrollY }, Fe(), r.laid?.(), je() && at();
  }
  function yr() {
    Re && (Re.a = cr(k), pa());
  }
  async function ma() {
    const _ = ++H;
    O = !0, X({ loading: !0 });
    const M = () => {
      if (!r.readAhead) return a.length;
      const Be = xn(s, fe(), fe() + window.innerHeight * (1 + qo));
      return Be ? s[Be[1]].to : 0;
    }, z = [], N = /* @__PURE__ */ new Map(), G = () => {
      if (!oe || window.scrollY <= 0) return z.length >= M();
      const Be = Pn(), lt = Be.filter((it) => N.has(it.id)).map((it) => N.get(it.id));
      return lt.length * 2 > Be.length && z.length >= Math.max(...lt) + 2 * Ut().length;
    };
    let ie = null, Me = !1;
    try {
      do {
        const lt = await r.fetchPage(ie);
        if (_ !== H) return;
        for (const it of lt.photos) {
          if (oe) for (const Mt of it.m ?? [it]) N.set(Mt.id, z.length);
          z.push(it);
        }
        ie = lt.next, gt(lt);
      } while (ie !== null && !G());
      const Be = oe ? Pn() : null;
      oe = !1, O = !1, P = ie, C = ie === null, Fn(() => {
        a.length = 0;
        for (const lt of z) a.push(lt);
      }, Be);
    } catch (Be) {
      Me = !0, _ === H && X({ error: String(Be) });
    } finally {
      _ === H && (Me && (O = !1), X({ loading: !1, count: a.length, exhausted: C, total: L, tiles: I, stacked: Y }), Me || De());
    }
  }
  function Vr() {
    if (!V) return;
    const _ = e.clientWidth;
    _ === T || _ <= 0 || (T = _, Fn());
  }
  let Ka = !1, qt = null, xr = 0, Mn = null, ba = !1;
  function Wa(_, M) {
    const z = e.getBoundingClientRect();
    return { x: _ - z.left, y: M - z.top };
  }
  function yo(_) {
    Mn || (Mn = document.createElement("div"), Mn.className = "marquee", e.appendChild(Mn)), Mn.hidden = !1, Mn.style.width = _.right - _.left + "px", Mn.style.height = _.bottom - _.top + "px", Mn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function _a() {
    if (!qt) return;
    const { x: _, y: M } = Wa(qt.cx, qt.cy);
    if (!qt.live) {
      if (Math.abs(_ - qt.ax) < Yi && Math.abs(M - qt.ay) < Yi) return;
      qt.live = !0, r.sweepStart(qt.index === null ? null : a[qt.index], qt.index);
    }
    const z = {
      left: Math.min(qt.ax, _),
      right: Math.max(qt.ax, _),
      top: Math.min(qt.ay, M),
      bottom: Math.max(qt.ay, M)
    };
    yo(z), r.sweepMove(No(s, a, T, z, v).map((N) => a[N]));
  }
  function Ga(_) {
    if (yr(), ba = !1, !Ka || _.button !== 0 || _.shiftKey) return;
    const { x: M, y: z } = Wa(_.clientX, _.clientY), G = No(s, a, T, { left: M, top: z, right: M, bottom: z }, v);
    qt = {
      ax: M,
      ay: z,
      cx: _.clientX,
      cy: _.clientY,
      index: G.length ? G[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Xa), window.addEventListener("pointerup", jr), window.addEventListener("pointercancel", jr);
  }
  function Xa(_) {
    qt && (qt.cx = _.clientX, qt.cy = _.clientY, !xr && (xr = requestAnimationFrame(() => {
      xr = 0, _a();
    })));
  }
  function jr(_) {
    if (!qt) return;
    window.removeEventListener("pointermove", Xa), window.removeEventListener("pointerup", jr), window.removeEventListener("pointercancel", jr), cancelAnimationFrame(xr), xr = 0, qt.cx = _.clientX, qt.cy = _.clientY, _a();
    const M = qt.live;
    qt = null, Mn && (Mn.hidden = !0), M && (ba = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Ga);
  function Va(_) {
    const M = _.target.closest(".tile");
    if (M || !u) return M;
    const { x: z, y: N } = Wa(_.clientX, _.clientY), [G] = No(s, a, T, { left: z, top: N, right: z, bottom: N }, v);
    return G === void 0 ? null : (Fe(!0), l.get(G) ?? null);
  }
  function Es(_) {
    if (ba) {
      ba = !1;
      return;
    }
    const M = _.target.closest(".day");
    if (M) {
      r.head(o[Number(M.dataset.head)], _);
      return;
    }
    const z = Va(_);
    if (!z || !e.contains(z)) return;
    const N = Number(z.dataset.index), G = a[N];
    G && r.activate && r.activate(G, _, z, N);
  }
  e.addEventListener("click", Es);
  let Zr = null;
  const Ts = matchMedia("(prefers-reduced-motion: reduce)");
  function Jr(_) {
    const M = tn.get(_.target.closest(".tile"));
    for (const N of M?.cards ?? []) N.classList.remove("prompt");
    const z = _.type === "pointerover" && _.pointerType === "mouse" && !Ts.matches ? M?.deck : null;
    z !== Zr && (Zr?.open(!1), z?.open(!0), Zr = z);
  }
  e.addEventListener("pointerover", Jr), e.addEventListener("pointerleave", Jr);
  const As = new MutationObserver(f.redraw);
  As.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Rs(_) {
    const M = r.menu && Va(_);
    if (!M) return;
    const z = Number(M.dataset.index);
    a[z] && r.menu(a[z], _, M, z);
  }
  e.addEventListener("contextmenu", Rs), window.addEventListener("scroll", Jt, { passive: !0 });
  let wa = 0;
  const Ps = new ResizeObserver(() => {
    clearTimeout(wa), wa = setTimeout(Vr, 100);
  });
  Ps.observe(e);
  const Za = new IntersectionObserver(
    (_) => {
      V && _.some((M) => M.isIntersecting) && at();
    },
    { rootMargin: "0px 0px " + ji + "px 0px" }
  );
  Za.observe(t);
  let xo = 3, Ja = 0;
  function zs() {
    !r.readAhead || r.sparing || xo-- <= 0 || (et = null, u = fm(e, {
      next: (_) => V ? We(_) : [],
      colour: W,
      arrived: () => {
        u.freshen() && Fe();
      },
      idle: ct,
      lost: () => {
        u = null, Xr(), Fn(), De(), Ja = setTimeout(() => {
          zs(), De();
        }, Nm);
      }
    }));
  }
  return T = e.clientWidth, at(), zs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, M = !1) {
      H++, Xr(), m = _, p = M, O = !1, oe = !1;
      for (const [z, N] of Array.from(l)) be(z, N);
      a.length = 0, s.length = 0, pe(), d.length = 0, h = 0, A = 0, At = nn = null, P = null, L = null, I = null, Y = null, C = !1, e.style.height = "0px", u?.spoil(), window.scrollTo(0, 0), Fe(), at();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const M = typeof _ == "number" ? _ : null;
      M !== L && (L = M, ne(), X({ total: L }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, M] of Oe) r.fillHead(M, o[_], Ae(o[_].at));
      if (r.fill)
        for (const [_, M] of l)
          r.fill(M, a[_]), Ht(M);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, M = x, z = m, N = p) {
      const G = _ === v && z === m && N === p;
      if (!(G && M === x)) {
        if (G && (Re || bn())) {
          Ua(M);
          return;
        }
        v = _, x = M, k = za(M), m = z, p = N, T = e.clientWidth, Fn(), De();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== V && (V = _, yr(), clearTimeout(ze), _ && (window.scrollTo(0, xe), Vr(), Fe(!0), le ? this.refresh() : je() ? at() : De()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return le = !V, le ? Promise.resolve() : (vt = ma(), vt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return oe = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: a[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const M = (N) => N.id === _ || N.m?.some((G) => G.id === _);
      let z = 0;
      for (; ; ) {
        for (; z < a.length; z++) if (M(a[z])) return z;
        if (C) return -1;
        const N = a.length;
        if (await at(), a.length === N) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      Re && (yr(), Fe(!0));
      const M = l.get(_);
      M && (M.classList.add("found"), setTimeout(() => M.classList.remove("found"), jm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (yr(); _ >= h && !C; ) {
        const G = h;
        if (await at(), h === G) break;
      }
      const M = s.find((G) => G.to > _);
      if (!M) return null;
      const z = Math.max(0, (window.innerHeight - M.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + M.top - z)), Fe(!0);
      const N = l.get(_);
      return N ? { item: a[_], tile: N } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: yr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      Ka = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const M = H, z = zr(a, _, m);
      let N = _;
      for (; N > 0 && zr(a, N - 1, m) === z; ) N--;
      for (; ; ) {
        const G = Ae(N), ie = a.length;
        if (C || N + G.length < ie - Il) return { from: N, day: z, items: G };
        if (await at(), M !== H || a.length === ie) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, M) {
      return a.slice(Math.min(_, M), Math.max(_, M) + 1);
    },
    destroy() {
      H++, V = !1, e.removeEventListener("click", Es), e.removeEventListener("pointerover", Jr), e.removeEventListener("pointerleave", Jr), As.disconnect(), f.destroy(), e.removeEventListener("contextmenu", Rs), clearTimeout(ze), e.removeEventListener("pointerdown", Ga), window.removeEventListener("pointermove", Xa), window.removeEventListener("pointerup", jr), window.removeEventListener("pointercancel", jr), window.removeEventListener("scroll", Jt), Ps.disconnect(), Za.disconnect(), clearTimeout(wa), clearTimeout(he), clearTimeout(Ja), cancelAnimationFrame(U), cancelAnimationFrame(j), Xr(), u?.destroy(), cancelAnimationFrame(xr), Mn?.remove();
    }
  };
}
var Gm = /* @__PURE__ */ R('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Xi(e, t) {
  Rt(t, !0);
  let r = $(t, "key", 3, ""), a = $(t, "grouped", 3, ""), s = $(t, "total", 3, null), o = $(t, "triage", 3, !1), l = $(t, "look", 3, "plain"), i = $(t, "tall", 3, Ya), c = $(t, "active", 3, !0), d = $(t, "dated", 3, null), u = $(t, "dates", 3, "above"), f = $(t, "excludedDirs", 19, () => []), h = $(t, "selecting", 3, !1), v = $(t, "selectedKeys", 19, () => []), w = $(t, "onActivate", 3, () => {
  }), m = $(t, "onMenu", 3, null), p = $(t, "onDay", 3, () => {
  }), x = $(t, "onOverride", 3, async () => null), k = $(t, "onExcludeFolder", 3, () => {
  }), A = $(t, "onState", 3, () => {
  }), P = $(t, "onSweepStart", 3, () => {
  }), L = $(t, "onSweepMove", 3, () => {
  }), I = $(t, "onSweepEnd", 3, () => {
  }), Y = /* @__PURE__ */ se(null), C = /* @__PURE__ */ se(null), O = /* @__PURE__ */ se(null), T = null, H = "", j = "";
  const X = /* @__PURE__ */ F(() => new Set(v())), V = { null: "exclude", exclude: "include", include: "clear" };
  function xe(D) {
    const pe = D.toLowerCase().startsWith(Fa.toLowerCase()) ? D.slice(Fa.length + 1) : D;
    return pe.length > 64 ? "…" + pe.slice(-64) : pe;
  }
  function te(D) {
    const pe = document.createElement("div");
    pe.className = "tile-path", D.appendChild(pe);
    const Ae = document.createElement("button");
    Ae.className = "chip", Ae.type = "button", D.appendChild(Ae);
    const Q = document.createElement("button");
    Q.className = "dirchip", Q.type = "button", Q.textContent = "Exclude folder", D.appendChild(Q);
  }
  function le(D, pe) {
    const Ae = D.querySelector(".tile-path");
    Ae && (Ae.textContent = pe.p ? xe(pe.p) : "");
    const Q = D.querySelector(".dirchip");
    if (Q) {
      const me = su(pe.p ?? ""), U = me !== "" && Ll(f(), me);
      Q.hidden = me === "", Q.disabled = U, Q.dataset.state = U ? "exclude" : "none", Q.title = U ? `Already excluded: ${me}` : `Exclude everything in ${me}, subfolders too`;
    }
    const ce = D.querySelector(".chip");
    ce && (ce.dataset.state = pe.o || "none", ce.textContent = pe.o === "exclude" ? "Excluded" : pe.o === "include" ? "Kept" : "Exclude this file", ce.title = pe.o === "exclude" ? "You excluded this file. Click to keep it" : pe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ F(() => u() === "off" ? null : d()), ge = /* @__PURE__ */ F(() => u() === "beside"), Ee = F1();
  let ne = !0, fe = !1;
  function ae() {
    if (ne && n(Y).clientWidth > 0) {
      const D = za(i());
      Ee.update(T.itemsBetween(0, 1 / 0), n(Y).clientWidth, l(), fe, n(oe), n(ge), D), ne = !1;
    }
    return Ee;
  }
  const be = (D) => c() ? ae().dayAt(D) : void 0;
  let ke = /* @__PURE__ */ se(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Se() {
    ne = !0, n(oe) && requestIdleCallback(() => {
      n(Y) && n(oe) && y(ke, ae() && fe ? Ee.months() : []);
    });
  }
  let _e = null;
  function Le(D) {
    const pe = D.target.closest(".tile");
    if (!pe || D.ctrlKey || D.altKey || D.metaKey) return;
    const Ae = Number(pe.dataset.index);
    if (D.key === "Tab" && D.shiftKey) {
      n(O).tabIndex = -1, setTimeout(() => n(O).tabIndex = 0);
      return;
    }
    if (D.key === "Enter" || D.key === " " && h()) {
      D.preventDefault(), D.repeat || w()(T.at(Ae).item, pe, Ae, D.shiftKey);
      return;
    }
    const Q = ae().step(Ae, D.key, window.innerHeight - n(Y).offsetTop, _e);
    Q && (D.preventDefault(), _e = Q.goal, Q.at !== Ae && Te(Q.at));
  }
  async function Te(D) {
    we(D), T.at(D).tile || await T.walkTo(D), T.focus(D);
  }
  function we(D) {
    const { top: pe, height: Ae, lead: Q } = Ee.rowOf(D), ce = pe - Q, me = Ae + Q, U = h() ? 78 : 14, he = ce + me + n(Y).offsetTop + U - window.innerHeight;
    window.scrollY > ce ? window.scrollTo(0, ce) : window.scrollY < he && window.scrollTo(0, he);
  }
  function Pe() {
    T.finishZoom();
    const D = ae().firstBelow(window.scrollY);
    D >= 0 && Te(D);
  }
  function K(D) {
    const pe = D.target.closest(".tile"), Ae = pe && T.at(Number(pe.dataset.index)).item;
    if (!Ae) return;
    const Q = Ae.d ? Or(Ae.d) : "No date";
    pe.setAttribute("role", "button"), pe.setAttribute("aria-label", Ae.n > 1 ? `${Q}, stack of ${Ae.n}` : Q);
  }
  function Ce() {
    n(O).tabIndex = 0, n(O).addEventListener("focus", Pe), n(Y).addEventListener("keydown", Le), n(Y).addEventListener("pointerdown", () => _e = null), n(Y).addEventListener("focusin", K);
  }
  function $e(D) {
    const pe = document.createElement("span");
    pe.className = "tick", D.appendChild(pe);
  }
  function ut(D, pe) {
    D.dataset.selected = n(X).has(so(pe)) ? "on" : "off";
  }
  function rt() {
    const D = document.createElement("div");
    D.className = "day", D.setAttribute("role", "heading"), D.setAttribute("aria-level", "2");
    const pe = document.createElement("button");
    pe.type = "button", pe.className = "day-name", pe.tabIndex = -1;
    const Ae = document.createElement("button");
    return Ae.type = "button", Ae.className = "day-all", Ae.tabIndex = -1, D.append(pe, Ae), D;
  }
  function Ge(D, pe, Ae, Q) {
    const ce = Af(pe, Ae);
    D.replaceChildren(...["date", "weekday", "month", "year"].map((me) => {
      const U = document.createElement("span");
      return U.className = me, U.textContent = ce[me], U;
    })), D.classList.toggle("first", Ae), D.classList.toggle("leads", Q);
  }
  function nt(D, { day: pe, month: Ae, w: Q, beside: ce, leads: me }, U) {
    D.classList.toggle("beside", ce === !0);
    const [he, Ye] = D.children;
    ce ? Ge(he, pe, Ae, me) : he.replaceChildren(...Rf(pe, Ae, Q).flatMap(([je, Ue], De) => {
      const ct = document.createElement("strong");
      return ct.textContent = je, [De ? " · " : "", ct, Ue && " " + Ue];
    }));
    const Xe = pe ? Or(pe) : "No date";
    he.title = h() || !pe ? "" : `See only ${Xe}`;
    const Fe = h() ? U.filter((je) => n(X).has(so(je))).length : 0, Ie = Fe ? Fe === U.length ? "all" : "some" : "none";
    Ye.dataset.state = Ie, Ye.title = Ie === "all" ? "Deselect the whole day" : "Select the whole day", Ye.setAttribute("aria-label", `Select the whole day, ${Xe}`), Ye.setAttribute("aria-pressed", Ie === "some" ? "mixed" : String(Ie === "all"));
  }
  wn(() => (T = Wm(n(Y), n(C), {
    fetchPage: (D) => t.fetchPage(D),
    thumbHash: tu,
    average: _h,
    readAhead: !o(),
    sparing: kn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? te : $e,
    fill: o() ? le : ut,
    look: an(() => l()),
    tall: an(() => i()),
    order: an(() => n(oe)),
    beside: an(() => n(ge)),
    makeHead: rt,
    fillHead: nt,
    head: ({ day: D, at: pe }, Ae) => {
      Ae.target.closest(".day-all, .day-name") && p()(D, pe);
    },
    laid: Se,
    menu: m() ? (D, pe, Ae, Q) => {
      pe.preventDefault(), m()(D, Ae, Q, pe.clientX, pe.clientY);
    } : null,
    onState: (D) => {
      fe = D.exhausted ?? fe, Se(), A()(D);
    },
    sweepStart: (D, pe) => P()(D, pe),
    sweepMove: (D) => L()(D),
    sweepEnd: () => I()(),
    activate: async (D, pe, Ae, Q) => {
      if (pe.target.closest(".dirchip")) {
        k()(D);
        return;
      }
      if (!pe.target.closest(".chip")) {
        w()(D, Ae, Q, pe.shiftKey);
        return;
      }
      const ce = V[D.o ?? "null"];
      D.o = await x()(D, ce), le(Ae, D);
    }
  }), H = r(), j = a(), T.setSweeping(h()), T.setActive(c()), o() || Ce(), () => T?.destroy())), Ct(() => {
    T?.setSweeping(h());
  }), Ct(() => {
    const D = r(), pe = a(), Ae = s(), Q = c(), ce = l(), me = i(), U = n(oe), he = n(ge);
    T && (T.setActive(Q), Q && (ne = !0, D !== H ? (H = D, y(ke, []), T.setLook(ce, me), T.reset(U, he)) : (T.setLook(ce, me, U, he), pe !== j && T.regroup()), j = pe, Ae !== null && T.setTotal(Ae)));
  });
  function et() {
    T?.finishZoom();
  }
  function dt(D) {
    return T?.walkTo(D);
  }
  function ht() {
    return T?.refresh();
  }
  function St(D) {
    return T?.at(D);
  }
  function ze(D) {
    T?.focus(D);
  }
  async function tt(D) {
    return await T?.indexOf(D) ?? -1;
  }
  function Je(D) {
    T?.flash(D);
  }
  function ft(D, pe) {
    return T?.itemsBetween(D, pe) ?? [];
  }
  async function qe(D) {
    return await T?.dayAround(D) ?? { from: D, day: null, items: [] };
  }
  let Ke = "";
  Ct(() => {
    const D = f().join(`
`);
    !T || D === Ke || (Ke = D, T.refill());
  });
  let _t = null, Ot = !1;
  Ct(() => {
    const D = v(), pe = h();
    !T || D === _t && pe === Ot || (_t = D, Ot = pe, T.refill());
  });
  var Ht = {
    finishZoom: et,
    walkTo: dt,
    refresh: ht,
    tileAt: St,
    focusTile: ze,
    indexOf: tt,
    flash: Je,
    itemsBetween: ft,
    dayAround: qe
  }, W = Gm();
  jt("resize", fn, () => ne = !0);
  var J = Qe(W);
  {
    var ye = (D) => {
      {
        let pe = /* @__PURE__ */ F(() => !c());
        U1(D, {
          dayAt: be,
          get months() {
            return n(ke);
          },
          get hidden() {
            return n(pe);
          }
        });
      }
    };
    ee(J, (D) => {
      n(oe) && D(ye);
    });
  }
  var Oe = b(J, 2);
  Sn(Oe, (D) => y(O, D), () => n(O));
  var st = b(Oe, 2);
  let ot;
  var Ve = g(st);
  return Sn(Ve, (D) => y(C, D), () => n(C)), Sn(st, (D) => y(Y, D), () => n(Y)), q(() => {
    ue(Oe, "hidden", !c()), ot = He(st, 1, "canvas", null, ot, { selecting: h() }), ue(st, "hidden", !c());
  }), S(e, W), Pt(Ht);
}
const ku = "photos.stack", Vi = { on: !0, level: null };
function Xm(e) {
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
function Vm() {
  return Xm(localStorage.getItem(ku));
}
function Zi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(ku, JSON.stringify(r)), r;
}
function Zm(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Ji(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Jm = /* @__PURE__ */ R('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Qm = /* @__PURE__ */ R('<th class="num svelte-1v3p82v"> </th>'), $m = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), e0 = /* @__PURE__ */ R('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), t0 = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), n0 = /* @__PURE__ */ R('<button type="button" class="pick svelte-1v3p82v"> </button>'), r0 = /* @__PURE__ */ R('<td class="num svelte-1v3p82v"> </td>'), a0 = /* @__PURE__ */ R('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), s0 = /* @__PURE__ */ R('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function o0(e, t) {
  Rt(t, !0);
  let r = $(t, "rows", 19, () => []), a = $(t, "rules", 19, () => []), s = $(t, "root", 3, null), o = $(t, "picked", 3, null), l = $(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ F(() => t.screen.rule !== !1);
  function c(w) {
    const m = t.screen.id === 0 && a().find((p) => p.predicate === w.key)?.term;
    return m ? to(m) : t.screen.label ? t.screen.label(w) : w.key;
  }
  const d = /* @__PURE__ */ F(() => new Map(r().map((w) => [
    w.key,
    t.screen.rule === !1 ? null : ou(a(), t.screen.toRule(w, s()))
  ]))), u = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var f = Zn(), h = Qe(f);
  {
    var v = (w) => {
      var m = s0(), p = g(m), x = g(p), k = g(x);
      {
        var A = (O) => {
          var T = Jm();
          S(O, T);
        };
        ee(k, (O) => {
          n(i) && O(A);
        });
      }
      var P = b(k), L = g(P), I = b(P, 3);
      {
        var Y = (O) => {
          var T = Qm(), H = g(T);
          q(() => B(H, t.screen.heading[1])), S(O, T);
        };
        ee(I, (O) => {
          t.screen.heading[1] && O(Y);
        });
      }
      var C = b(p);
      mt(C, 21, r, rr, (O, T, H) => {
        const j = /* @__PURE__ */ F(() => n(d).get(n(T).key));
        var X = a0();
        let V;
        var xe = g(X);
        {
          var te = (we) => {
            const Pe = /* @__PURE__ */ F(() => l().has(n(T).key));
            var K = e0(), Ce = g(K);
            let $e;
            var ut = g(Ce);
            {
              var rt = (Ge) => {
                var nt = $m();
                S(Ge, nt);
              };
              ee(ut, (Ge) => {
                n(Pe) && Ge(rt);
              });
            }
            q(
              (Ge) => {
                $e = He(Ce, 1, "check svelte-1v3p82v", null, $e, { on: n(Pe) }), ue(Ce, "aria-checked", n(Pe)), ue(Ce, "aria-label", `Tick ${Ge ?? ""}`);
              },
              [() => c(n(T))]
            ), Z("click", Ce, (Ge) => {
              Ge.stopPropagation(), t.oncheck(n(T), H, Ge.shiftKey);
            }), S(we, K);
          };
          ee(xe, (we) => {
            n(i) && we(te);
          });
        }
        var le = b(xe), oe = g(le), ge = g(oe);
        {
          var Ee = (we) => {
            var Pe = t0(), K = g(Pe);
            q(() => {
              ue(Pe, "aria-label", u[n(j)]), ue(K, "d", n(j) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), S(we, Pe);
          };
          ee(ge, (we) => {
            n(j) && we(Ee);
          });
        }
        var ne = b(oe, 2);
        {
          var fe = (we) => {
            var Pe = n0(), K = g(Pe);
            q(
              (Ce) => {
                ue(Pe, "aria-pressed", o() === n(T).key), B(K, Ce);
              },
              [() => c(n(T))]
            ), S(we, Pe);
          }, ae = (we) => {
            var Pe = hn();
            q((K) => B(Pe, K), [() => c(n(T))]), S(we, Pe);
          };
          ee(ne, (we) => {
            t.screen.sheet !== !1 ? we(fe) : we(ae, -1);
          });
        }
        var be = b(le), ke = g(be), Se = b(be), _e = g(Se), Le = b(Se);
        {
          var Te = (we) => {
            var Pe = r0(), K = g(Pe);
            q(() => B(K, n(T).detail ?? "")), S(we, Pe);
          };
          ee(Le, (we) => {
            t.screen.heading[1] && we(Te);
          });
        }
        q(
          (we, Pe) => {
            V = He(X, 1, "svelte-1v3p82v", null, V, {
              picked: o() === n(T).key,
              clickable: t.screen.sheet !== !1
            }), He(oe, 1, `mark ${n(j) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(oe, "title", u[n(j)] ?? ""), B(ke, we), B(_e, Pe);
          },
          [() => wt(n(T).paths), () => qn(n(T).bytes)]
        ), Z("click", X, () => t.onpick(n(T))), S(O, X);
      }), q(() => B(L, t.screen.heading[0] ?? "")), S(w, m);
    };
    ee(h, (w) => {
      r().length && w(v);
    });
  }
  S(e, f), Pt();
}
Lt(["click"]);
var l0 = /* @__PURE__ */ Dn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), i0 = /* @__PURE__ */ R('<button class="menu svelte-1q6vvua"> </button>'), c0 = /* @__PURE__ */ R('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), u0 = /* @__PURE__ */ R('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Qi(e, t) {
  Rt(t, !0);
  let r = $(t, "error", 3, !1), a = $(t, "action", 3, null), s = $(t, "onclose", 3, () => {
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
  var d = u0();
  let u;
  var f = g(d);
  {
    var h = (A) => {
      var P = l0();
      S(A, P);
    };
    ee(f, (A) => {
      r() && A(h);
    });
  }
  var v = b(f, 2), w = g(v), m = b(v, 2);
  {
    var p = (A) => {
      var P = i0(), L = g(P);
      q(() => B(L, a().label)), Z("click", P, () => {
        a().run(), s()();
      }), S(A, P);
    };
    ee(m, (A) => {
      a() && A(p);
    });
  }
  var x = b(m, 2);
  {
    var k = (A) => {
      var P = c0();
      Z("click", P, () => s()()), S(A, P);
    };
    ee(x, (A) => {
      r() && A(k);
    });
  }
  on(d, (A) => ln?.(A)), q(() => {
    u = He(d, 1, "glass foot toast svelte-1q6vvua", null, u, { error: r() }), B(w, t.text);
  }), jt("pointerenter", d, i), jt("pointerleave", d, c), Z("focusin", d, i), Z("focusout", d, c), ir(1, d, () => eo, () => ({ duration: 180 })), ir(2, d, () => eo, () => ({ duration: 120 })), S(e, d), Pt();
}
Lt(["focusin", "focusout", "click"]);
var d0 = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), f0 = /* @__PURE__ */ R('<button class="twisty svelte-pucy57"><!></button>'), h0 = /* @__PURE__ */ R('<span class="twisty svelte-pucy57"></span>'), v0 = /* @__PURE__ */ R('<span class="name root svelte-pucy57"> </span>'), g0 = /* @__PURE__ */ R('<button class="name svelte-pucy57"> </button>'), p0 = /* @__PURE__ */ R('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), m0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), b0 = /* @__PURE__ */ R('<div class="note svelte-pucy57"> </div>'), _0 = /* @__PURE__ */ R('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), w0 = /* @__PURE__ */ R('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), y0 = /* @__PURE__ */ R('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function x0(e, t) {
  Rt(t, !0);
  let r = $(t, "version", 3, 0), a = $(t, "excludedDirs", 19, () => []), s = $(t, "picked", 3, null), o = $(t, "busy", 3, !1), l = /* @__PURE__ */ se(zt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ se(zt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ se(zt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ se(zt(/* @__PURE__ */ new Set()));
  async function u(x) {
    y(c, new Set(n(c)).add(x), !0);
    const k = await t.onload(x), A = new Map(n(l)), P = new Set(n(d));
    k ? (A.set(x, k), P.delete(x)) : P.add(x), y(l, A, !0), y(d, P, !0), y(c, new Set([...n(c)].filter((L) => L !== x)), !0);
  }
  function f(x) {
    if (n(i).has(x)) {
      y(i, new Set([...n(i)].filter((k) => k !== x)), !0);
      return;
    }
    y(i, new Set(n(i)).add(x), !0), n(l).has(x) || u(x);
  }
  let h = -1;
  Ct(() => {
    const x = r();
    if (x !== h) {
      h = x, n(i).has(t.root) || y(i, new Set(n(i)).add(t.root), !0);
      for (const k of n(i)) u(k);
    }
  });
  const v = /* @__PURE__ */ F(() => {
    const x = [], k = (I, Y, C, O, T, H) => {
      const j = n(l).get(I), X = n(i).has(I);
      if (x.push({
        key: I,
        name: Y,
        depth: C,
        paths: O,
        bytes: T,
        deeper: H,
        expanded: X,
        here: j?.here ?? null,
        truncated: !!j?.truncated,
        loading: n(c).has(I),
        failed: n(d).has(I),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ll(a(), I)
      }), !(!X || !j))
        for (const V of j.children)
          k(V.path, V.name, C + 1, V.paths, V.bytes, V.deeper);
    }, A = n(l).get(t.root), P = A ? A.children.reduce((I, Y) => I + Y.paths, 0) + A.here.paths : 0, L = A ? A.children.reduce((I, Y) => I + Y.bytes, 0) + A.here.bytes : 0;
    return k(t.root, t.root, 0, P, L, !0), x;
  }), w = 8;
  var m = y0(), p = b(g(m), 2);
  mt(p, 17, () => n(v), (x) => x.key, (x, k) => {
    var A = w0(), P = Qe(A);
    let L;
    var I = g(P);
    let Y;
    var C = b(I, 2);
    {
      var O = (Se) => {
        var _e = f0(), Le = g(_e);
        {
          var Te = (Pe) => {
            var K = hn("…");
            S(Pe, K);
          }, we = (Pe) => {
            var K = d0(), Ce = g(K);
            q(() => ue(Ce, "d", n(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), S(Pe, K);
          };
          ee(Le, (Pe) => {
            n(k).loading ? Pe(Te) : Pe(we, -1);
          });
        }
        q(() => {
          ue(_e, "aria-expanded", n(k).expanded), ue(_e, "aria-label", `${n(k).expanded ? "Close" : "Open"} ${n(k).name ?? ""}`), ue(_e, "title", n(k).expanded ? "Close" : "Open");
        }), Z("click", _e, () => f(n(k).key)), S(Se, _e);
      }, T = (Se) => {
        var _e = h0();
        S(Se, _e);
      };
      ee(C, (Se) => {
        n(k).deeper ? Se(O) : Se(T, -1);
      });
    }
    var H = b(C, 2);
    {
      var j = (Se) => {
        var _e = v0(), Le = g(_e);
        q(() => B(Le, n(k).key)), S(Se, _e);
      }, X = (Se) => {
        var _e = g0(), Le = g(_e);
        q(() => {
          ue(_e, "title", `Show the kept files in ${n(k).key ?? ""}`), B(Le, n(k).name);
        }), Z("click", _e, () => t.onpick(n(k))), S(Se, _e);
      };
      ee(H, (Se) => {
        n(k).depth === 0 ? Se(j) : Se(X, -1);
      });
    }
    var V = b(H, 2), xe = g(V), te = b(V, 2), le = g(te), oe = b(te, 2), ge = g(oe);
    {
      var Ee = (Se) => {
        var _e = p0();
        q(() => {
          _e.disabled = o() || n(k).excluded, ue(_e, "aria-label", `Exclude ${n(k).name ?? ""}`), ue(_e, "title", n(k).excluded ? "Already excluded" : `Exclude everything in ${n(k).key}, subfolders included. Saved at once.`);
        }), Z("click", _e, () => t.onexclude(n(k))), S(Se, _e);
      };
      ee(ge, (Se) => {
        n(k).depth > 0 && Se(Ee);
      });
    }
    var ne = b(P, 2);
    {
      var fe = (Se) => {
        var _e = m0();
        let Le;
        q((Te) => Le = It(_e, "", Le, Te), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, w) * 11 + 24}px`
          })
        ]), S(Se, _e);
      }, ae = (Se) => {
        var _e = b0();
        let Le;
        var Te = g(_e);
        q(
          (we, Pe, K) => {
            Le = It(_e, "", Le, we), B(Te, `${Pe ?? ""} files directly inside · ${K ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(k).depth, w) * 11 + 24}px`
            }),
            () => wt(n(k).here.paths),
            () => qn(n(k).here.bytes)
          ]
        ), S(Se, _e);
      };
      ee(ne, (Se) => {
        n(k).expanded && n(k).failed ? Se(fe) : n(k).expanded && n(k).here && n(k).here.paths > 0 && Se(ae, 1);
      });
    }
    var be = b(ne, 2);
    {
      var ke = (Se) => {
        var _e = _0();
        let Le;
        q((Te) => Le = It(_e, "", Le, Te), [
          () => ({
            "padding-left": `${Math.min(n(k).depth, w) * 11 + 24}px`
          })
        ]), S(Se, _e);
      };
      ee(be, (Se) => {
        n(k).truncated && Se(ke);
      });
    }
    q(
      (Se, _e, Le) => {
        L = He(P, 1, "row svelte-pucy57", null, L, {
          picked: s() === n(k).key,
          gone: n(k).excluded
        }), Y = It(I, "", Y, Se), B(xe, _e), B(le, Le);
      },
      [
        () => ({ width: `${Math.min(n(k).depth, w) * 11}px` }),
        () => wt(n(k).paths),
        () => qn(n(k).bytes)
      ]
    ), S(x, A);
  }), S(e, m), Pt();
}
Lt(["click"]);
var k0 = /* @__PURE__ */ R('<button title="Back to its default">↺</button>'), S0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), M0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), E0 = /* @__PURE__ */ R('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), T0 = /* @__PURE__ */ R('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), A0 = /* @__PURE__ */ R('<li><code class="svelte-1hh0fwb"> </code> </li>'), R0 = /* @__PURE__ */ R(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), P0 = /* @__PURE__ */ R('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function z0(e, t) {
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
        ["headerSide", "Sides", 0, (j) => Math.floor(j / 2), 1],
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
  let i = /* @__PURE__ */ se(zt(If())), c = /* @__PURE__ */ se(!0), d = /* @__PURE__ */ se(!1), u = /* @__PURE__ */ se(zt(Cl())), f = /* @__PURE__ */ se(zt(window.innerWidth));
  const h = (j) => n(u) === "light" ? j.light : j.dark, v = (j) => j in na ? na : Pr, w = (j) => `rgba(${j.r}, ${j.g}, ${j.b}, ${j.a})`, m = /* @__PURE__ */ F(() => JSON.stringify(n(i), null, 2));
  wn(() => {
    const j = localStorage.getItem(r);
    if (j)
      try {
        y(i, Ro(JSON.parse(j)), !0);
        return;
      } catch {
      }
    Rl();
  });
  function p(j) {
    y(i, Ro({ ...n(i), ...j }), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(d, !1);
  }
  function x(j) {
    y(i, Ro(j), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(d, !1);
  }
  function k(j) {
    p({ [j]: v(j)[j] });
  }
  function A() {
    y(u, Ol(n(u) === "dark" ? "light" : "dark"), !0);
  }
  async function P() {
    await navigator.clipboard.writeText(n(m)), y(d, !0);
  }
  var L = P0();
  let I;
  var Y = g(L), C = b(g(Y), 4), O = g(C), T = b(Y, 2);
  {
    var H = (j) => {
      var X = R0();
      {
        const $e = (rt, Ge = Tt, nt = Tt, et = Tt) => {
          var dt = k0();
          let ht;
          q(() => {
            ht = He(dt, 1, "undo svelte-1hh0fwb", null, ht, { idle: !nt() }), ue(dt, "aria-label", `Reset ${Ge() ?? ""}`);
          }), Z("click", dt, function(...St) {
            et()?.apply(this, St);
          }), S(rt, dt);
        };
        var V = b(g(X), 2);
        mt(V, 17, () => a, rr, (rt, Ge) => {
          var nt = M0(), et = g(nt), dt = g(et), ht = b(et, 2), St = g(ht), ze = b(ht, 2);
          mt(ze, 17, () => n(Ge).rows, rr, (tt, Je) => {
            var ft = /* @__PURE__ */ F(() => la(n(Je), 5));
            let qe = () => n(ft)[0], Ke = () => n(ft)[1], _t = () => n(ft)[2], Ot = () => n(ft)[3], Ht = () => n(ft)[4];
            const W = /* @__PURE__ */ F(() => n(i)[qe()] !== v(qe())[qe()]), J = /* @__PURE__ */ F(() => typeof Ot() == "function" ? Ot()(n(f)) : Ot());
            var ye = S0();
            let Oe;
            var st = g(ye), ot = g(st), Ve = b(st, 2), D = b(Ve, 2), pe = b(D, 2);
            $e(pe, Ke, () => n(W), () => () => k(qe())), q(() => {
              Oe = He(ye, 1, "row svelte-1hh0fwb", null, Oe, { moved: n(W) }), B(ot, Ke()), ue(Ve, "min", _t()), ue(Ve, "max", n(J)), ue(Ve, "step", Ht()), ue(Ve, "aria-label", Ke()), Rr(Ve, n(i)[qe()]), ue(D, "min", _t()), ue(D, "max", n(J)), ue(D, "step", Ht()), ue(D, "aria-label", `${Ke() ?? ""} value`), Rr(D, n(i)[qe()]);
            }), Z("input", Ve, (Ae) => p({ [qe()]: Number(Ae.currentTarget.value) })), Z("input", D, (Ae) => p({ [qe()]: Number(Ae.currentTarget.value) })), S(tt, ye);
          }), q(() => {
            B(dt, n(Ge).title), B(St, n(Ge).note);
          }), S(rt, nt);
        });
        var xe = b(V, 2), te = g(xe), le = b(xe, 2), oe = g(le), ge = b(le, 2);
        mt(ge, 17, () => Nf, rr, (rt, Ge) => {
          const nt = /* @__PURE__ */ F(() => h(n(Ge))), et = /* @__PURE__ */ F(() => n(i)[n(nt)]), dt = /* @__PURE__ */ F(() => n(Ge).base[n(nt)]);
          var ht = T0(), St = g(ht), ze = g(St), tt = b(ze), Je = g(tt), ft = b(St, 2), qe = g(ft), Ke = b(ft, 2);
          mt(Ke, 17, () => o, rr, (W, J) => {
            var ye = /* @__PURE__ */ F(() => la(n(J), 3));
            let Oe = () => n(ye)[0], st = () => n(ye)[1], ot = () => n(ye)[2];
            const Ve = /* @__PURE__ */ F(() => n(et)[Oe()] !== n(dt)[Oe()]);
            var D = E0();
            let pe;
            var Ae = g(D), Q = g(Ae), ce = b(Ae, 2), me = b(ce, 2), U = b(me, 2);
            $e(U, st, () => n(Ve), () => () => p({
              [n(nt)]: { ...n(et), [Oe()]: n(dt)[Oe()] }
            })), q(() => {
              pe = He(D, 1, "row svelte-1hh0fwb", null, pe, { moved: n(Ve) }), B(Q, st()), ue(ce, "max", ot()), ue(ce, "step", ot() === 1 ? 0.01 : 1), ue(ce, "aria-label", `${n(u) ?? ""} ${s[n(Ge).dark].title ?? ""} ${st() ?? ""}`), Rr(ce, n(et)[Oe()]), ue(me, "max", ot()), ue(me, "step", ot() === 1 ? 0.01 : 1), ue(me, "aria-label", `${n(u) ?? ""} ${s[n(Ge).dark].title ?? ""} ${st() ?? ""} value`), Rr(me, n(et)[Oe()]);
            }), Z("input", ce, (he) => p({
              [n(nt)]: {
                ...n(et),
                [Oe()]: Number(he.currentTarget.value)
              }
            })), Z("input", me, (he) => p({
              [n(nt)]: {
                ...n(et),
                [Oe()]: Number(he.currentTarget.value)
              }
            })), S(W, D);
          });
          var _t = b(Ke, 2);
          let Ot;
          var Ht = g(_t);
          q(
            (W, J) => {
              B(ze, `${s[n(Ge).dark].title ?? ""} `), B(Je, n(u)), B(qe, s[n(Ge).dark].note), Ot = It(_t, "", Ot, W), B(Ht, J);
            },
            [
              () => ({ background: w(n(et)) }),
              () => w(n(et))
            ]
          ), S(rt, ht);
        });
        var Ee = b(ge, 2), ne = b(g(Ee), 4);
        let ut;
        var fe = g(ne), ae = g(fe), be = b(fe, 2);
        $e(be, () => "Blur at the edge", () => n(i).blurEdge !== na.blurEdge, () => () => k("blurEdge"));
        var ke = b(Ee, 2), Se = b(g(ke), 4);
        mt(Se, 21, () => l, rr, (rt, Ge) => {
          var nt = /* @__PURE__ */ F(() => la(n(Ge), 2));
          let et = () => n(nt)[0], dt = () => n(nt)[1];
          var ht = A0(), St = g(ht), ze = g(St), tt = b(St);
          q(() => {
            B(ze, et()), B(tt, ` — ${dt() ?? ""}`);
          }), S(rt, ht);
        });
        var _e = b(ke, 2), Le = b(g(_e), 4), Te = g(Le), we = b(Te, 2), Pe = b(we, 2), K = g(Pe), Ce = b(Le, 2);
        q(() => {
          B(te, `The five colours below are per theme, and you are editing the ${n(u) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(oe, `Edit the ${n(u) === "dark" ? "light" : "dark"} colours`), ut = He(ne, 1, "row toggle svelte-1hh0fwb", null, ut, { moved: n(i).blurEdge !== na.blurEdge }), gf(ae, n(i).blurEdge), B(K, n(d) ? "Copied" : "Copy"), Rr(Ce, n(m));
        }), Z("click", le, A), Z("change", ae, (rt) => p({ blurEdge: rt.currentTarget.checked })), Z("click", Te, () => x(Pr)), Z("click", we, () => x(na)), Z("click", Pe, P);
      }
      S(j, X);
    };
    ee(T, (j) => {
      n(c) && j(H);
    });
  }
  q(() => {
    I = He(L, 1, "tuner svelte-1hh0fwb", null, I, { folded: !n(c) }), ue(C, "title", n(c) ? "Fold away" : "Open"), B(O, n(c) ? "–" : "+");
  }), Kc("innerWidth", (j) => y(f, j, !0)), Z("click", C, () => y(c, !n(c))), S(e, L), Pt();
}
Lt(["click", "input", "change"]);
function Yo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var C0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), O0 = /* @__PURE__ */ R('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), L0 = /* @__PURE__ */ R('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), N0 = /* @__PURE__ */ R('<button><span class="n svelte-1n46o8q"> </span> </button>'), I0 = /* @__PURE__ */ R("<h2> </h2>"), D0 = /* @__PURE__ */ R('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), F0 = /* @__PURE__ */ R('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), j0 = /* @__PURE__ */ R('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), B0 = /* @__PURE__ */ R('<div class="tablehead svelte-1n46o8q"><!></div>'), q0 = /* @__PURE__ */ R('<div class="muted pad svelte-1n46o8q">Loading…</div>'), H0 = /* @__PURE__ */ R("<!> <!> <!>", 1), Y0 = /* @__PURE__ */ R('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), U0 = /* @__PURE__ */ R('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), K0 = /* @__PURE__ */ R(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), W0 = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), G0 = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), X0 = /* @__PURE__ */ R('<div class="empty svelte-1n46o8q"><!></div>'), V0 = /* @__PURE__ */ R('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Z0 = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), J0 = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Q0 = /* @__PURE__ */ R('<button class="svelte-1n46o8q">Add photos</button>'), $0 = /* @__PURE__ */ R('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), eb = /* @__PURE__ */ R('<div class="nothing svelte-1n46o8q"><!></div>'), tb = /* @__PURE__ */ R('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function nb(e, t) {
  Rt(t, !0);
  const r = location.pathname === "/tune", a = new Ev("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ F(() => a.current ? Cp : $g);
  let o = /* @__PURE__ */ se("grid"), l = /* @__PURE__ */ se(0), i = /* @__PURE__ */ se(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ se(zt([])), d = /* @__PURE__ */ se(null), u = /* @__PURE__ */ se(null), f = /* @__PURE__ */ se(zt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ se(null), v = /* @__PURE__ */ se(null), w = /* @__PURE__ */ se(null), m = /* @__PURE__ */ se(null), p = /* @__PURE__ */ se(null), x = /* @__PURE__ */ se(!1), k = /* @__PURE__ */ se(!1), A = /* @__PURE__ */ se(!1), P = /* @__PURE__ */ se(!1), L = /* @__PURE__ */ se(zt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), I = /* @__PURE__ */ se(null), Y = /* @__PURE__ */ se(null), C = /* @__PURE__ */ se(null), O = /* @__PURE__ */ se(0), T = /* @__PURE__ */ se(null), H = /* @__PURE__ */ se(zt({})), j = /* @__PURE__ */ se("newest");
  const X = /* @__PURE__ */ F(() => n(j) === "newest" || n(j) === "oldest");
  let V = /* @__PURE__ */ se(zt(
    Xv()
    // how much each style counts in Best photos, remembered too
  ));
  const xe = /* @__PURE__ */ F(() => n(T)?.mix?.sorts.includes(n(j)) ? n(T).mix.groups : null);
  let te = /* @__PURE__ */ se(zt(
    Pf()
    // "above" their days, "beside" them, or "off"
  )), le = /* @__PURE__ */ se(zt(Vm())), oe = /* @__PURE__ */ se(zt(
    Tg()
    // how large the photographs are drawn, remembered too
  )), ge = /* @__PURE__ */ se(null), Ee = /* @__PURE__ */ se(null), ne = /* @__PURE__ */ se(null), fe = /* @__PURE__ */ se(null), ae = /* @__PURE__ */ se(zt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const be = /* @__PURE__ */ F(() => n(ne) ? n(fe) : n(Ee)), ke = /* @__PURE__ */ F(() => n(ne) ? n(ae) : n(L)), Se = /* @__PURE__ */ F(() => n(o) === "grid" && !n(ne) && n(L).total === null ? n(Y) : null);
  let _e = /* @__PURE__ */ se(null), Le = /* @__PURE__ */ se(!1), Te = /* @__PURE__ */ se(zt([])), we = /* @__PURE__ */ se(null), Pe = null;
  const K = /* @__PURE__ */ F(() => di[n(l)]), Ce = /* @__PURE__ */ F(() => n(K).table !== !1), $e = /* @__PURE__ */ F(() => n(Ce) || n(K).tree === !0), ut = /* @__PURE__ */ F(() => n(K).sheet !== !1 && (n(u) !== null || !n($e))), rt = /* @__PURE__ */ F(() => ({
    sort: n(j),
    ...n(xe) && { mix: Wv(Kv(n(V), n(xe))) },
    ...Object.fromEntries(Object.entries(n(H)).filter(([, E]) => E.length > 0))
  })), Ge = /* @__PURE__ */ F(() => ({ ...n(rt), ...Ji(n(le)) })), nt = /* @__PURE__ */ F(() => n(H).kind?.length ? { kind: n(H).kind } : {}), et = /* @__PURE__ */ F(() => ({ sort: "oldest", day: n(ne)?.day, ...n(nt) })), dt = /* @__PURE__ */ F(() => ({ ...n(et), ...Ji(n(le)) })), ht = /* @__PURE__ */ F(() => n(le).on ? "deck" : "plain"), St = /* @__PURE__ */ F(() => n(Te).map((E) => E.key)), ze = /* @__PURE__ */ F(() => N1(n(Te))), tt = /* @__PURE__ */ F(() => wu(n(le)));
  Ct(() => {
    n(tt), an(() => {
      y(Te, [], !0), n(
        C
        // it would bring back stacks that are gone
      )?.undo && y(C, null);
    });
  }), Ct(() => {
    n(Ge), an(() => {
      y(we, null);
    });
  });
  const Je = (E) => n(o) === "grid" ? `grid:${JSON.stringify(E)}` : `triage:${n(l)}:${JSON.stringify(n(u))}`, ft = /* @__PURE__ */ F(() => Je(n(rt))), qe = /* @__PURE__ */ F(() => Je(n(Ge))), Ke = /* @__PURE__ */ F(() => n(K).rule === !1 || n(f).size === 0 ? [] : n(c).filter((E) => n(f).has(E.key)).map((E) => n(K).toRule(E, n(i))).filter((E) => E && ou(n(v)?.rules ?? [], E) !== "exclude")), _t = /* @__PURE__ */ F(() => (n(v)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ot = xf();
  function Ht(E, re = null) {
    const { text: ve, again: Ze, soon: bt } = Np(E, kn);
    if (kn && re && Ze && n(o) === "grid" && !n(ne) && n(L).total === null) {
      const Wt = String(E).includes("/api/") ? "Your photos did not load" : ve;
      y(
        Y,
        {
          text: Wt,
          soon: bt,
          retries: new Set(n(Y)?.retries).add(re)
        },
        !0
      );
      return;
    }
    const Kt = new Set(n(I)?.retries);
    re && Ze && Kt.add(re), y(I, { text: ve, retries: Kt }, !0);
  }
  function W() {
    const { retries: E } = n(I);
    y(I, null);
    for (const re of E) re();
  }
  function J() {
    for (const E of n(Y).retries) E();
  }
  Ct(() => {
    if (!n(Se)?.soon) return;
    const E = setInterval(() => document.hidden || J(), 2e4);
    return () => clearInterval(E);
  });
  async function ye(E, re = null) {
    try {
      return n(I)?.retries.size || y(I, null), await E();
    } catch (ve) {
      return Ht(ve, re), null;
    }
  }
  function Oe(E, { undo: re = null } = {}) {
    y(C, { text: E, undo: re }, !0);
  }
  const st = () => n(be)?.refresh();
  async function ot(E) {
    const re = await E;
    return n(I)?.retries.has(st) && y(I, null), re;
  }
  function Ve({ error: E, ...re }) {
    return E && Ht(E, st), re;
  }
  const D = Wc(
    () => {
      y(k, !0), ye(async () => {
        const E = n(u), re = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: ve, value: Ze } = await Ot(() => Gt.counts(E, re));
        ve || (y(v, Ze, !0), y(w, E, !0));
      }).finally(() => {
        y(k, !1);
      });
    },
    220
  );
  async function pe() {
    y(m, "loading");
    const E = await ye(() => Gt.files());
    y(m, E, !0), y(x, !1), y(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ae(E = !1) {
    if (n(o) !== "triage" || !n(Ce)) {
      y(c, [], !0);
      return;
    }
    y(P, !0);
    const re = n(K).name === "source_folder" && n(i) ? { root: n(i) } : {};
    E && (re.live = "1");
    const ve = await ye(() => Gt.screen(n(K).name, re));
    y(c, ve?.rows ?? [], !0), y(P, !1);
  }
  let Q = !1;
  Ct(() => {
    n(l), n(o), an(() => {
      y(d, null), y(u, null), y(i, null), Ye(), n(o) === "triage" && (Ae(), D.now(), Q || (Q = !0, pe()));
    });
  }), Ct(() => {
    n(i), an(() => {
      n(o) === "triage" && (Ye(), Ae());
    });
  });
  async function ce() {
    await ye(
      async () => {
        y(T, await Gt.facets(), !0);
      },
      ce
    );
  }
  wn(ce), Ct(() => {
    if (!n(T)) return;
    const E = n(T).stacking?.levels ?? [];
    an(() => {
      const re = Zm(n(le), E);
      re !== n(le) && y(le, Zi(re), !0);
    });
  });
  function me(E, re) {
    y(H, { ...n(H), [E]: re }, !0);
  }
  function U(E) {
    if (n(K).sheet !== !1) {
      if (n(K).drill && !n(i)) {
        y(d, E.key, !0), y(
          u,
          {
            ...n(K).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, E.key, !0), D();
        return;
      }
      y(d, E.key, !0), y(
        u,
        {
          ...n(K).toRule(E, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), D();
    }
  }
  function he(E, re, ve) {
    const Ze = new Set(n(f)), bt = !Ze.has(E.key), Kt = ve && n(h) !== null ? n(c).findIndex((pt) => pt.key === n(h)) : -1, [Wt, Ft] = Kt < 0 ? [re, re] : Kt < re ? [Kt, re] : [re, Kt];
    for (let pt = Wt; pt <= Ft; pt++)
      bt ? Ze.add(n(c)[pt].key) : Ze.delete(n(c)[pt].key);
    y(f, Ze, !0), y(h, E.key, !0);
  }
  function Ye() {
    y(f, /* @__PURE__ */ new Set(), !0), y(h, null);
  }
  function Xe(E) {
    y(u, E, !0), y(
      d,
      null
      // it no longer corresponds to a row
    ), D();
  }
  function Fe(E = !1) {
    y(u, null), y(d, null), E && y(i, null), D.now();
  }
  async function Ie() {
    y(
      x,
      !0
      // the distinct-content number now says so on its face
    ), Pd(O), await Ae(), D.now();
  }
  async function je() {
    if (!n(u)) return;
    y(A, !0);
    const E = n(u).at === "end" ? void 0 : 0, re = await ye(() => Gt.addRule(
      {
        column: n(u).column,
        op: n(u).op,
        value: n(u).value,
        decision: n(u).decision ?? "exclude",
        note: `screen ${n(K).id} ${n(K).title}`
      },
      E
    ));
    y(A, !1), re && (y(u, null), y(d, null), await Ie());
  }
  async function Ue() {
    const E = n(Ke);
    if (!E.length) {
      Ye();
      return;
    }
    y(A, !0);
    for (const re of E)
      if (!await ye(() => Gt.addRule({
        column: re.column,
        op: re.op,
        value: re.value,
        decision: "exclude",
        note: `screen ${n(K).id} ${n(K).title}`
      }))) break;
    y(A, !1), Ye(), y(u, null), y(d, null), await Ie();
  }
  async function De(E) {
    if (!E || Ll(n(_t), E)) return;
    y(A, !0);
    const re = await ye(() => Gt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(K).id} ${n(K).title}`
    }));
    y(A, !1), re && await Ie();
  }
  const ct = (E) => De(su(E.p ?? "")), vt = (E) => De(E.key);
  async function at(E) {
    y(A, !0), await ye(() => Gt.deleteRule(E.id)), y(A, !1), await Ie();
  }
  async function gt(E, re) {
    y(A, !0), await ye(() => Gt.moveRule(E.id, re)), y(A, !1), await Ie();
  }
  async function Bt() {
    await ye(async () => {
      y(T, await Gt.facets(), !0);
    });
  }
  async function Xt(E, re) {
    const ve = await ye(() => Gt.override(E.s, re));
    return ve ? (y(x, !0), D(), ve.decision) : E.o ?? null;
  }
  async function Nt(E) {
    if (n(o) !== "grid") return Gt.page(n(u), E);
    const re = n(qe), ve = E ? 1e3 : 200, Ze = await ot(Gt.photos({ limit: ve, ...n(Ge), ...E || {} }));
    return n(Te).length && re === n(qe) && y(Te, O1(n(Te), Ze.photos.map(Sa)), !0), Ze;
  }
  const Yt = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function de(E, re, ve, Ze = !1) {
    if (n(o) === "grid") {
      if (n(Le) && !n(ne)) {
        if (Ze && n(we) !== null) {
          const bt = n(Ee)?.itemsBetween(n(we), ve) ?? [];
          y(Te, Do(n(Te), bt.map(Sa), !We(E)), !0);
        } else
          y(Te, Ei(n(Te), Sa(E)), !0);
        y(we, ve, !0);
        return;
      }
      Ne(E, re, ve);
      return;
    }
    ye(() => Gt.revealOrigin(E.id));
  }
  function Ne(E, re, ve) {
    y(
      ge,
      {
        name: E.k ?? null,
        frames: Yt(E),
        cover: E.id,
        origin: re && Um(re),
        prints: re ? Km(re) : /* @__PURE__ */ new Map(),
        at: ve,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const We = (E) => n(Te).some((re) => re.key === so(E));
  function kt(E, re) {
    Pe = {
      from: n(Te),
      adding: E === null || !We(E)
    }, re !== null && y(we, re, !0);
  }
  function Vt(E) {
    y(Te, Do(Pe.from, E.map(Sa), Pe.adding), !0);
  }
  function Jt() {
    Pe = null;
  }
  function At() {
    y(Te, [], !0), y(we, null);
  }
  function Ut() {
    const E = n(Te);
    At(), !(E.length < 2) && Oe("Selection cleared", {
      undo: () => {
        y(Le, !0), y(Te, E, !0);
      }
    });
  }
  function Pn(E, re) {
    y(Le, !0), y(Te, Ei(n(Te), Sa(E)), !0), y(we, re, !0);
  }
  async function Fn(E, re = !1) {
    const ve = n(qe), { from: Ze, items: bt } = await n(Ee)?.dayAround(E) ?? { from: E, items: [] };
    !bt.length || ve !== n(qe) || (y(Le, !0), y(Te, Do(n(Te), bt.map(Sa), re || !bt.every(We)), !0), y(we, Ze, !0));
  }
  function Re(E, re) {
    n(Le) ? Fn(re) : E && Vr({ day: E }, re);
  }
  const nn = /* @__PURE__ */ F(() => n(ge) !== null && Yo(n(ge).at, -1, n(ke).count, n(ke).exhausted) !== null), bn = /* @__PURE__ */ F(() => n(ge) !== null && Yo(n(ge).at, 1, n(ke).count, n(ke).exhausted) !== null), er = 120;
  let Hn = !1, cr = 0;
  async function ga(E, re = !1) {
    const ve = performance.now();
    if (!n(ge) || Hn || re && ve - cr < er) return;
    const Ze = Yo(n(ge).at, E, n(ke).count, n(ke).exhausted);
    if (Ze !== null) {
      cr = ve, Hn = !0;
      try {
        const bt = await n(be)?.walkTo(Ze);
        if (!bt || !n(ge)) return;
        Ne(bt.item, bt.tile, Ze), n(ge).still = !0;
      } finally {
        Hn = !1;
      }
    }
  }
  Ct(() => {
    const E = n(ge)?.at;
    if (E === void 0 || kn && !n(ge).still) return;
    const re = setTimeout(
      () => {
        for (const ve of [E + 1, E - 1]) {
          const Ze = ve >= 0 && ve < n(ke).count ? n(be)?.tileAt(ve)?.item : null;
          Ze && !(kn && Ze.m) && (new Image().src = ao(Ze.s));
        }
      },
      200
    );
    return () => clearTimeout(re);
  });
  async function Ua() {
    const E = n(ge)?.at ?? null;
    y(ge, null), await Wr(), E !== null && n(be)?.focusTile(E);
  }
  function zn(E) {
    ye(() => Gt.revealPhoto(E.id));
  }
  let Cn = /* @__PURE__ */ se(!1);
  async function wr(E) {
    if (n(Cn)) return !1;
    y(Cn, !0);
    try {
      return await ye(async () => (await Gt.fixStack(E), !0)) ? (n(
        ne
        // hidden, so it waits until it is shown
      ) && n(Ee)?.refresh(), await n(be)?.refresh(), !0) : !1;
    } finally {
      y(Cn, !1);
    }
  }
  async function ks(E, re) {
    const { frames: ve, cover: Ze, taken: bt } = n(ge), Kt = E === "cover" ? Bp(ve, re) : E === "remove" ? qp(re) : Hp(ve, bt);
    if (!await wr(Kt) || (Oe(E === "reset" && ve.length === 1 ? "Put back in its stack" : bo[E]), !n(ge))) return;
    const Wt = E === "remove" ? ve.filter((On) => On.id !== re.id) : ve, Ft = E === "cover" ? re : Wt.find((On) => On.id === Ze) ?? Wt[0], pt = await n(be)?.indexOf(Ft.id) ?? -1;
    if (!n(ge)) return;
    if (pt < 0) {
      y(ge, null);
      return;
    }
    const { item: yn, tile: Yn } = n(be).tileAt(pt);
    Ne(yn, Yn, pt), n(ge).still = !0, n(ge).taken = E === "remove" ? [...bt, re.s] : E === "reset" ? [] : bt;
  }
  const bo = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function _o() {
    const [E] = n(Te)[0].ids, { photos: re } = n(ze);
    if (!await wr(jp(n(Te)))) return;
    At(), Oe(`Stacked ${wt(re)} photos`);
    const ve = await n(Ee)?.indexOf(E) ?? -1;
    ve >= 0 && n(Ee).flash(ve);
  }
  function Ss(E, re, ve, Ze, bt) {
    y(_e, { item: E, tile: re, at: ve, x: Ze, y: bt }, !0);
  }
  function Ms() {
    const E = n(_e)?.at ?? null;
    y(_e, null), E !== null && n(be)?.focusTile(E);
  }
  function wo({ item: E, tile: re, at: ve }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ne(E, re, ve)
      },
      ...n(ne) ? [] : [
        {
          label: "Same day",
          run: () => Vr({ photo: E.id }, ve)
        }
      ],
      ...kn ? [] : [{ label: "Show in folder", run: () => zn(E) }],
      ...n(ne) ? [] : [
        {
          label: We(E) ? "Deselect" : "Select",
          run: () => Pn(E, ve)
        }
      ],
      ...n(Le) && !n(ne) && n(X) && n(te) !== "off" ? [{ label: "Select whole day", run: () => Fn(ve, !0) }] : []
    ];
  }
  const Xr = (E) => Gt.day({ photo: E, ...n(nt) }).catch(() => null), pa = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function yr(E, re) {
    const ve = await ye(() => Gt.day({ ...E, ...n(nt) }), re);
    return ve && !ve.day && Oe("That photo has no date, so it is not in any day"), ve?.day ? ve : null;
  }
  let ma = null;
  async function Vr(E, re) {
    const ve = await yr(E, () => Vr(E, re));
    if (!ve || n(ne)) return;
    const Ze = E.photo ?? null;
    y(ge, null), ma = re, n(
      Ee
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: Ze, entered: !0 }, "", pa(ve.day)), y(ne, { ...ve, photo: Ze }, !0);
  }
  async function Ka(E) {
    const re = await yr({ day: E }, () => Ka(E));
    !re || !n(ne) || (history.replaceState({ ...history.state, photo: null }, "", pa(re.day)), y(ne, { ...re, photo: null }, !0));
  }
  function qt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", pa(null)), xr();
  }
  async function xr() {
    y(ge, null), y(_e, null), n(ne) && (y(ne, null), await Wr(), ma !== null && n(Ee)?.flash(ma), ma = null);
  }
  async function Mn() {
    const E = new URLSearchParams(location.search).get("day"), re = E ? await yr({ day: E }, Mn) : null;
    if (!re) {
      xr();
      return;
    }
    y(ge, null), y(_e, null), y(ne, { ...re, photo: history.state?.photo ?? null }, !0);
  }
  wn(Mn), Ct(() => {
    const E = n(ne)?.photo, re = n(fe);
    !E || !re || an(async () => {
      const ve = await re.indexOf(E);
      ve < 0 || n(ne)?.photo !== E || (await re.walkTo(ve), re.flash(ve));
    });
  });
  const ba = (E) => ot(Gt.photos({ limit: 500, ...n(dt), ...E || {} }));
  async function Wa() {
    const { photos: E } = n(ze);
    try {
      await navigator.clipboard.writeText(D1(
        {
          stacking: n(le),
          sort: n(j),
          filters: n(H)
        },
        n(Te)
      )), Oe(`Copied the ${E === 1 ? "id" : "ids"} of ${wt(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        I,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function yo(E) {
    E.key !== "Escape" || n(o) !== "grid" || n(ge) || n(_e) || document.querySelector(".popover") || (n(ne) ? qt() : n(Te).length ? Ut() : y(Le, !1));
  }
  Ct(() => {
    document.title = n(ne) ? `${Or(n(ne).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var _a = tb();
  jt("popstate", fn, Mn), jt("keydown", fn, yo, !0);
  var Ga = Qe(_a);
  {
    var Xa = (E) => {
      var re = L0(), ve = g(re);
      {
        var Ze = (Wt) => {
          var Ft = C0();
          S(Wt, Ft);
        }, bt = (Wt) => {
          var Ft = O0(), pt = Qe(Ft), yn = g(pt), Yn = b(pt, 2);
          q(() => B(yn, n(Se).text)), Z("click", Yn, J), S(Wt, Ft);
        };
        ee(ve, (Wt) => {
          n(Se).soon ? Wt(Ze) : Wt(bt, -1);
        });
      }
      var Kt = b(ve, 2);
      Z("click", Kt, () => ye(Gt.signOut)), S(E, re);
    }, jr = (E) => {
      var re = Zn(), ve = Qe(re);
      {
        let Ze = /* @__PURE__ */ F(() => n(X) ? n(te) : null), bt = /* @__PURE__ */ F(() => !kn && n(le).on && n(Te).length > 1 ? _o : null), Kt = /* @__PURE__ */ F(() => kn ? () => ye(Gt.signOut) : null);
        nf(ve, () => n(s), (Wt, Ft) => {
          Ft(Wt, {
            get facets() {
              return n(T);
            },
            get filters() {
              return n(H);
            },
            get sort() {
              return n(j);
            },
            get dates() {
              return n(Ze);
            },
            get stacking() {
              return n(le);
            },
            get total() {
              return n(ke).total;
            },
            get tiles() {
              return n(ke).tiles;
            },
            get stacked() {
              return n(ke).stacked;
            },
            get loading() {
              return n(ke).loading;
            },
            get day() {
              return n(ne);
            },
            onday: Ka,
            onleaveday: qt,
            get selecting() {
              return n(Le);
            },
            get selectedTally() {
              return n(ze);
            },
            onfilter: me,
            onsort: (pt) => y(j, pt, !0),
            get mixes() {
              return n(xe);
            },
            get mix() {
              return n(V);
            },
            onmix: (pt) => y(V, Vv(pt), !0),
            ondates: (pt) => y(te, zf(pt), !0),
            onstack: (pt) => y(le, Zi(pt), !0),
            get size() {
              return n(oe);
            },
            onzoom: (pt) => y(oe, Ag(pt), !0),
            onclear: () => y(H, {}, !0),
            onselecting: (pt) => {
              y(Le, pt, !0), pt || Ut();
            },
            oncopy: Wa,
            get onstackthese() {
              return n(bt);
            },
            get fixing() {
              return n(Cn);
            },
            ondeselect: Ut,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return n(Kt);
            }
          });
        });
      }
      S(E, re);
    };
    ee(Ga, (E) => {
      n(Se) ? E(Xa) : n(o) === "grid" && E(jr, 1);
    });
  }
  var Va = b(Ga, 2);
  {
    var Es = (E) => {
      z0(E, {});
    };
    ee(Va, (E) => {
      r && E(Es);
    });
  }
  var Zr = b(Va, 2);
  let Ts;
  var Jr = g(Zr);
  {
    var As = (E) => {
      var re = Y0(), ve = g(re), Ze = b(ve, 4);
      mt(Ze, 21, () => di, rr, (Qt, vn, ur) => {
        var Zt = N0();
        let Ln;
        var tr = g(Zt), kr = g(tr), gn = b(tr, 1, !0);
        q(() => {
          Ln = He(Zt, 1, "nav svelte-1n46o8q", null, Ln, { on: ur === n(l) }), ue(Zt, "aria-current", ur === n(l) ? "page" : void 0), B(kr, n(vn).id), B(gn, n(vn).title);
        }), Z("click", Zt, () => y(l, ur, !0)), S(Qt, Zt);
      });
      var bt = b(Ze, 2);
      {
        var Kt = (Qt) => {
          var vn = I0(), ur = g(vn);
          q(() => B(ur, n(K).picker)), S(Qt, vn);
        };
        ee(bt, (Qt) => {
          n(K).picker && Qt(Kt);
        });
      }
      var Wt = b(bt, 2);
      {
        var Ft = (Qt) => {
          var vn = H0(), ur = Qe(vn);
          {
            var Zt = (gn) => {
              var En = B0(), Tn = g(En);
              {
                var nr = (fr) => {
                  var hr = D0(), An = Qe(hr), vr = /* @__PURE__ */ F(() => Fe.bind(null, !0)), Qa = b(An, 2), $a = g(Qa);
                  q(() => B($a, `in ${n(i) ?? ""}`)), Z("click", An, function(...es) {
                    n(vr)?.apply(this, es);
                  }), S(fr, hr);
                }, dr = (fr) => {
                  var hr = j0(), An = Qe(hr), vr = g(An), Qa = b(An, 2);
                  {
                    var $a = (es) => {
                      var Su = F0();
                      S(es, Su);
                    };
                    ee(Qa, (es) => {
                      n(c)[0]?.scope === "whole inventory" && es($a);
                    });
                  }
                  q(() => B(vr, n(K).relive)), Z("click", An, () => Ae(!0)), S(fr, hr);
                };
                ee(Tn, (fr) => {
                  n(K).drill && n(i) ? fr(nr) : fr(dr, -1);
                });
              }
              S(gn, En);
            };
            ee(ur, (gn) => {
              (n(K).drill && n(i) || n(K).relive) && gn(Zt);
            });
          }
          var Ln = b(ur, 2);
          {
            var tr = (gn) => {
              var En = q0();
              S(gn, En);
            };
            ee(Ln, (gn) => {
              n(P) && gn(tr);
            });
          }
          var kr = b(Ln, 2);
          {
            let gn = /* @__PURE__ */ F(() => n(v)?.rules ?? []);
            o0(kr, {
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
                return n(f);
              },
              get rules() {
                return n(gn);
              },
              get picked() {
                return n(d);
              },
              onpick: U,
              oncheck: he
            });
          }
          S(Qt, vn);
        };
        ee(Wt, (Qt) => {
          n(Ce) && Qt(Ft);
        });
      }
      var pt = b(Wt, 2);
      {
        var yn = (Qt) => {
          x0(Qt, {
            get root() {
              return Fa;
            },
            get version() {
              return n(O);
            },
            get excludedDirs() {
              return n(_t);
            },
            get picked() {
              return n(d);
            },
            get busy() {
              return n(A);
            },
            onload: (vn) => ye(() => Gt.tree(vn)),
            onpick: U,
            onexclude: vt
          });
        };
        ee(pt, (Qt) => {
          n(K).tree && Qt(yn);
        });
      }
      var Yn = b(pt, 2);
      {
        let Qt = /* @__PURE__ */ F(() => n(v)?.rules ?? []), vn = /* @__PURE__ */ F(() => n(v)?.unmatched ?? null);
        C1(Yn, {
          get rules() {
            return n(Qt);
          },
          get unmatched() {
            return n(vn);
          },
          get busy() {
            return n(A);
          },
          ondelete: at,
          onmove: gt
        });
      }
      var On = b(Yn, 2);
      k1(On, { oncomplete: Bt }), Z("click", ve, () => y(o, "grid")), S(E, re);
    };
    ee(Jr, (E) => {
      n(o) === "triage" && E(As);
    });
  }
  var Rs = b(Jr, 2), wa = g(Rs);
  {
    var Ps = (E) => {
      var re = V0(), ve = Qe(re), Ze = g(ve), bt = b(ve, 2), Kt = g(bt), Wt = b(bt, 2);
      zv(Wt, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(m);
        },
        get filesAt() {
          return n(p);
        },
        get stale() {
          return n(x);
        },
        get busy() {
          return n(k);
        },
        onfiles: pe
      });
      var Ft = b(Wt, 2);
      {
        var pt = (Zt) => {
          f1(Zt, {});
        };
        ee(Ft, (Zt) => {
          n(K).name === "dimensions" && Zt(pt);
        });
      }
      var yn = b(Ft, 2);
      {
        var Yn = (Zt) => {
          var Ln = U0(), tr = g(Ln), kr = g(tr), gn = b(tr, 2), En = g(gn);
          {
            var Tn = (An) => {
              var vr = hn("Already excluded.");
              S(An, vr);
            }, nr = (An) => {
              var vr = hn();
              q(
                (Qa, $a) => B(vr, `Saves ${Qa ?? ""} exclude ${n(Ke).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${$a ?? ""}`),
                [
                  () => wt(n(Ke).length),
                  () => n(Ke).length < n(f).size ? ` ${wt(n(f).size - n(Ke).length)} already excluded.` : ""
                ]
              ), S(An, vr);
            };
            ee(En, (An) => {
              n(Ke).length ? An(nr, -1) : An(Tn);
            });
          }
          var dr = b(gn, 2), fr = g(dr), hr = b(dr, 2);
          q(
            (An, vr) => {
              B(kr, `${An ?? ""} ticked`), dr.disabled = n(A) || !n(Ke).length, B(fr, vr), hr.disabled = n(A);
            },
            [
              () => wt(n(f).size),
              () => n(A) ? "Saving…" : `Exclude ${wt(n(Ke).length)}`
            ]
          ), Z("click", dr, Ue), Z("click", hr, Ye), S(Zt, Ln);
        };
        ee(yn, (Zt) => {
          n(f).size && Zt(Yn);
        });
      }
      var On = b(yn, 2);
      {
        let Zt = /* @__PURE__ */ F(() => n(w) === n(u) ? n(v) : null);
        T1(On, {
          get candidate() {
            return n(u);
          },
          get screen() {
            return n(K);
          },
          get saving() {
            return n(A);
          },
          get counts() {
            return n(Zt);
          },
          get busy() {
            return n(k);
          },
          onedit: Xe,
          onconfirm: je,
          onclear: Fe
        });
      }
      var Qt = b(On, 2);
      {
        var vn = (Zt) => {
          var Ln = K0(), tr = g(Ln), kr = g(tr);
          {
            var gn = (Tn) => {
              var nr = hn("No kept files match.");
              S(Tn, nr);
            }, En = (Tn) => {
              var nr = hn();
              q((dr) => B(nr, `${dr ?? ""} files${n(L).loading ? " · loading…" : ""}`), [() => wt(n(L).total ?? n(L).count)]), S(Tn, nr);
            };
            ee(kr, (Tn) => {
              n(L).exhausted && !n(L).count ? Tn(gn) : Tn(En, -1);
            });
          }
          S(Zt, Ln);
        }, ur = (Zt) => {
          var Ln = X0(), tr = g(Ln);
          {
            var kr = (En) => {
              var Tn = W0();
              S(En, Tn);
            }, gn = (En) => {
              var Tn = G0(), nr = Qe(Tn), dr = g(nr), fr = b(nr, 2), hr = g(fr);
              q(() => {
                B(dr, `${n(K).prompt ?? ""} on the left`), B(hr, `Its files appear here${n(K).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), S(En, Tn);
            };
            ee(tr, (En) => {
              n(K).sheet === !1 ? En(kr) : En(gn, -1);
            });
          }
          S(Zt, Ln);
        };
        ee(Qt, (Zt) => {
          n(ut) ? Zt(vn) : Zt(ur, -1);
        });
      }
      q(() => {
        B(Ze, n(K).title), B(Kt, n(K).blurb);
      }), S(E, re);
    };
    ee(wa, (E) => {
      n(o) === "triage" && E(Ps);
    });
  }
  var Za = b(wa, 2);
  {
    var xo = (E) => {
      var re = Zn(), ve = Qe(re);
      el(ve, () => n(o), (Ze) => {
        {
          let bt = /* @__PURE__ */ F(() => n(o) === "grid" ? n(tt) : ""), Kt = /* @__PURE__ */ F(() => n(o) === "grid" ? null : n(v)?.page_paths ?? null), Wt = /* @__PURE__ */ F(() => n(o) === "triage"), Ft = /* @__PURE__ */ F(() => n(o) === "grid" && n(Le)), pt = /* @__PURE__ */ F(() => n(o) === "grid" ? n(ht) : "plain"), yn = /* @__PURE__ */ F(() => n(o) === "grid" ? n(oe) : void 0), Yn = /* @__PURE__ */ F(() => !n(ne)), On = /* @__PURE__ */ F(() => n(o) === "grid" && n(X) ? n(j) : null), Qt = /* @__PURE__ */ F(() => n(o) === "grid" ? Ss : null);
          Sn(
            Xi(Ze, {
              get key() {
                return n(ft);
              },
              get grouped() {
                return n(bt);
              },
              fetchPage: Nt,
              get total() {
                return n(Kt);
              },
              get triage() {
                return n(Wt);
              },
              get excludedDirs() {
                return n(_t);
              },
              get selecting() {
                return n(Ft);
              },
              get selectedKeys() {
                return n(St);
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
                return n(te);
              },
              onDay: Re,
              get onMenu() {
                return n(Qt);
              },
              onActivate: de,
              onOverride: Xt,
              onExcludeFolder: ct,
              onSweepStart: kt,
              onSweepMove: Vt,
              onSweepEnd: Jt,
              onState: (vn) => y(L, { ...n(L), ...Ve(vn) }, !0)
            }),
            (vn) => y(Ee, vn, !0),
            () => n(Ee)
          );
        }
      }), S(E, re);
    };
    ee(Za, (E) => {
      (n(ut) || n(o) === "grid") && E(xo);
    });
  }
  var Ja = b(Za, 2);
  {
    var zs = (E) => {
      var re = eb(), ve = g(re);
      {
        var Ze = (Ft) => {
          var pt = Z0(), yn = b(Qe(pt), 2);
          Z("click", yn, qt), S(Ft, pt);
        }, bt = (Ft) => {
          var pt = J0(), yn = b(Qe(pt), 2);
          Z("click", yn, () => y(H, {}, !0)), S(Ft, pt);
        }, Kt = /* @__PURE__ */ F(() => Object.values(n(H)).some((Ft) => Ft.length)), Wt = (Ft) => {
          var pt = $0(), yn = b(Qe(pt), 2);
          {
            var Yn = (On) => {
              var Qt = Q0();
              Z("click", Qt, () => location.assign("/add")), S(On, Qt);
            };
            ee(yn, (On) => {
              kn || On(Yn);
            });
          }
          S(Ft, pt);
        };
        ee(ve, (Ft) => {
          n(ne) ? Ft(Ze) : n(Kt) ? Ft(bt, 1) : Ft(Wt, -1);
        });
      }
      S(E, re);
    };
    ee(Ja, (E) => {
      n(o) === "grid" && n(ke).total === 0 && !n(ke).loading && E(zs);
    });
  }
  var _ = b(Ja, 2);
  {
    var M = (E) => {
      {
        let re = /* @__PURE__ */ F(() => JSON.stringify(n(et)));
        Sn(
          Xi(E, {
            get key() {
              return n(re);
            },
            get grouped() {
              return n(tt);
            },
            fetchPage: ba,
            get look() {
              return n(ht);
            },
            get tall() {
              return n(oe);
            },
            onMenu: Ss,
            onActivate: de,
            onState: (ve) => y(ae, { ...n(ae), ...Ve(ve) }, !0)
          }),
          (ve) => y(fe, ve, !0),
          () => n(fe)
        );
      }
    };
    ee(_, (E) => {
      n(ne) && E(M);
    });
  }
  var z = b(Zr, 2);
  {
    var N = (E) => {
      {
        let re = /* @__PURE__ */ F(() => kn ? null : n(ge).name), ve = /* @__PURE__ */ F(() => n(ne) ? null : (bt) => Vr({ photo: bt }, n(ge).at)), Ze = /* @__PURE__ */ F(() => kn ? null : zn);
        l1(E, {
          get frames() {
            return n(ge).frames;
          },
          get cover() {
            return n(ge).cover;
          },
          get origin() {
            return n(ge).origin;
          },
          get prints() {
            return n(ge).prints;
          },
          get name() {
            return n(re);
          },
          get still() {
            return n(ge).still;
          },
          get fixing() {
            return n(Cn);
          },
          onfix: ks,
          caption: Xr,
          get onsameday() {
            return n(ve);
          },
          get back() {
            return n(nn);
          },
          get forward() {
            return n(bn);
          },
          onstep: ga,
          get onreveal() {
            return n(Ze);
          },
          onclose: Ua
        });
      }
    };
    ee(z, (E) => {
      n(ge) && E(N);
    });
  }
  var G = b(z, 2);
  {
    var ie = (E) => {
      {
        let re = /* @__PURE__ */ F(() => wo(n(_e)));
        Zc(E, {
          get x() {
            return n(_e).x;
          },
          get y() {
            return n(_e).y;
          },
          get items() {
            return n(re);
          },
          onclose: Ms
        });
      }
    };
    ee(G, (E) => {
      n(_e) && E(ie);
    });
  }
  var Me = b(G, 2);
  let Be;
  var lt = g(Me);
  {
    var it = (E) => {
      {
        let re = /* @__PURE__ */ F(() => n(I)?.text), ve = /* @__PURE__ */ F(() => n(I)?.retries.size ? { label: "Try again", run: W } : null);
        Qi(E, {
          error: !0,
          get text() {
            return n(re);
          },
          get action() {
            return n(ve);
          },
          onclose: () => y(I, null)
        });
      }
    };
    ee(lt, (E) => {
      n(I) && E(it);
    });
  }
  var Mt = b(lt, 2);
  {
    var Dt = (E) => {
      var re = Zn(), ve = Qe(re);
      el(ve, () => n(C), (Ze) => {
        {
          let bt = /* @__PURE__ */ F(() => n(C)?.text), Kt = /* @__PURE__ */ F(() => n(C)?.undo ? { label: "Undo", run: n(C).undo } : null);
          Qi(Ze, {
            get text() {
              return n(bt);
            },
            get action() {
              return n(Kt);
            },
            onclose: () => y(C, null)
          });
        }
      }), S(E, re);
    };
    ee(Mt, (E) => {
      n(C) && E(Dt);
    });
  }
  q(() => {
    Ts = He(Zr, 1, "shell", null, Ts, { bare: n(o) === "grid" }), Be = He(Me, 1, "status", null, Be, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(ge) || n(Le) && !n(ne))
    });
  }), S(e, _a), Pt();
}
Lt(["click"]);
Sh();
Rl();
Vd(location.pathname === "/add" ? xv : nb, { target: document.getElementById("app") });
