var vl = Array.isArray, Ff = Array.prototype.indexOf, Zo = Array.prototype.includes, hl = Array.from, Bf = Object.defineProperty, jr = Object.getOwnPropertyDescriptor, Hf = Object.getOwnPropertyDescriptors, Cu = Object.prototype, qf = Array.prototype, ki = Object.getPrototypeOf, nc = Object.isExtensible;
function Ps(n) {
  return typeof n == "function";
}
const Zt = () => {
};
function Wf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Nu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function Si(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function gs(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Vn = 2, Fs = 4, gl = 8, Iu = 1 << 24, Ca = 16, Ia = 32, Sr = 64, Xl = 128, Na = 512, Fn = 1024, Bn = 2048, Ya = 4096, ua = 8192, Ma = 16384, xs = 32768, Jl = 1 << 25, Mr = 65536, Qo = 1 << 17, Uf = 1 << 18, Xs = 1 << 19, Yf = 1 << 20, er = 1 << 25, _s = 65536, $o = 1 << 21, Cs = 1 << 22, Fr = 1 << 23, Br = Symbol("$state"), Du = Symbol("legacy props"), Kf = Symbol(""), ju = Symbol("attributes"), Zl = Symbol("class"), Ql = Symbol("style"), $l = Symbol("text"), qo = Symbol("form reset"), So = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Gf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Fu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Vf() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Xf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Jf(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Zf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Qf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function $f() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ev(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function tv() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function nv() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function av() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function rv() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const sv = 1, ov = 2, Bu = 4, lv = 8, iv = 16, cv = 1, uv = 4, dv = 8, fv = 16, vv = 1, hv = 2, gv = 4, Hu = 1, pv = 2, jn = Symbol("uninitialized"), mv = "http://www.w3.org/1999/xhtml";
function wv() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function _v() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function bv() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function qu(n) {
  return n === this.v;
}
function yv(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Wu(n) {
  return !yv(n, this.v);
}
const xv = [];
function ac(n, t = !1, a = !1) {
  return Wo(n, /* @__PURE__ */ new Map(), "", xv, null, a);
}
function Wo(n, t, a, r, s = null, o = !1) {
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
    if (vl(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var u = 0; u < n.length; u += 1) {
        var c = n[u];
        u in n && (i[u] = Wo(c, t, a, r, null, o));
      }
      return i;
    }
    if (ki(n) === Cu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Wo(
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
      return Wo(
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
let ea = null;
function Bs(n) {
  ea = n;
}
function zt(n, t = !1, a) {
  ea = {
    p: ea,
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
function Ot(n) {
  var t = (
    /** @type {ComponentContext} */
    ea
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      cd(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, ea = t.p, n ?? /** @type {T} */
  {};
}
function Uu() {
  return !0;
}
let fs = [];
function Yu() {
  var n = fs;
  fs = [], Wf(n);
}
function qa(n) {
  if (fs.length === 0 && !po) {
    var t = fs;
    queueMicrotask(() => {
      t === fs && Yu();
    });
  }
  fs.push(n);
}
function kv() {
  for (; fs.length > 0; )
    Yu();
}
function Ku(n) {
  var t = Gt;
  if (t === null)
    return nn.f |= Fr, n;
  if ((t.f & xs) === 0 && (t.f & Fs) === 0)
    throw n;
  Nr(n, t);
}
function Nr(n, t) {
  if (!(t !== null && (t.f & Ma) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Xl) !== 0) {
        if ((t.f & xs) === 0)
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
const Sv = -7169;
function zn(n, t) {
  n.f = n.f & Sv | t;
}
function Mi(n) {
  (n.f & Na) !== 0 || n.deps === null ? zn(n, Fn) : zn(n, Ya);
}
function Gu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Vn) === 0 || (t.f & _s) === 0 || (t.f ^= _s, Gu(
        /** @type {Derived} */
        t.deps
      ));
}
function Vu(n, t, a) {
  (n.f & Bn) !== 0 ? t.add(n) : (n.f & Ya) !== 0 && a.add(n), Gu(n.deps), zn(n, Fn);
}
let Lo = !1;
function Mv(n) {
  var t = Lo;
  try {
    return Lo = !1, [n(), Lo];
  } finally {
    Lo = t;
  }
}
function pl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, qa(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let rc = !1;
function Tv() {
  rc || (rc = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[qo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ev(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  Eo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function or(n) {
  var t = nn, a = Gt;
  Da(null), rr(null);
  try {
    return n();
  } finally {
    Da(t), rr(a);
  }
}
function Xu(n, t, a, r = a) {
  n.addEventListener(t, () => or(a));
  const s = (
    /** @type {any} */
    n[qo]
  );
  s ? n[qo] = () => {
    s(), r(!0);
  } : n[qo] = () => r(!0), Tv();
}
function Ju(n) {
  let t = 0, a = bs(0), r;
  return () => {
    zi() && (e(a), Ao(() => (t === 0 && (r = pn(() => n(() => mo(a)))), t += 1, () => {
      qa(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, mo(a));
      });
    })));
  };
}
var Av = Mr | Xs;
function Rv(n, t, a, r) {
  new Pv(n, t, a, r);
}
class Pv {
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
  #w = Ju(() => (this.#d = bs(this.#g), () => {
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
      l.b = this, l.f |= Xl, r(o);
    }, this.parent = /** @type {Effect} */
    Gt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Zs(() => {
      this.#v();
    }, Av);
  }
  #m() {
    try {
      this.#o = Oa(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    qa(s), a && (this.#i = Oa(() => {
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
  #_(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        bv();
        return;
      }
      a = !0, r && rv(), this.#i !== null && ms(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Nr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Oa(() => t(this.#e)), qa(() => {
      var a = this.#s = document.createDocumentFragment(), r = yr();
      a.append(r), this.#o = this.#h(() => Oa(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ms(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#b(
        /** @type {Batch} */
        Kt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Oa(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Li(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Oa(() => a(this.#e));
      } else
        this.#b(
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
  #b(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Vu(t, this.#f, this.#p);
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
    var a = Gt, r = nn, s = ea;
    rr(this.#r), Da(this.#r), Bs(this.#r.ctx);
    try {
      return Hr.ensure(), t();
    } catch (o) {
      return Ku(o), null;
    } finally {
      rr(a), Da(r), Bs(s);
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
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && ms(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, qa(() => {
      this.#u = !1, this.#d && Hs(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#w(), e(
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
    this.#o && (wa(this.#o), this.#o = null), this.#a && (wa(this.#a), this.#a = null), this.#i && (wa(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Oa(() => {
            var i = (
              /** @type {Effect} */
              Gt
            );
            i.b = this, i.f |= Xl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Nr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    qa(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Nr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Nr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function zv(n, t, a, r) {
  const s = bo;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), u = Ov(), c = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & Ma) === 0) {
      u();
      try {
        r([...l, ...m]);
      } catch (k) {
        Nr(k, i);
      }
      el();
    }
  }
  var p = Zu();
  if (a.length === 0) {
    c.then(() => d([])).finally(p);
    return;
  }
  function g() {
    Promise.all(a.map((m) => /* @__PURE__ */ Lv(m))).then(d).catch((m) => Nr(m, i)).finally(p);
  }
  c ? c.then(() => {
    u(), g(), el();
  }) : g();
}
function Ov() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = nn, a = ea, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    rr(n), Da(t), Bs(a), o && (n.f & Ma) === 0 && (r?.activate(), r?.apply());
  };
}
function el(n = !0) {
  rr(null), Da(null), Bs(null), n && Kt?.deactivate();
}
function Zu() {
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
function bo(n) {
  var t = Vn | Bn;
  return Gt !== null && (Gt.f |= Xs), {
    ctx: ea,
    deps: null,
    effects: null,
    equals: qu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      jn
    ),
    wv: 0,
    parent: Gt,
    ac: null
  };
}
const co = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Lv(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Gt
  );
  r === null && Vf();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = bs(
    /** @type {V} */
    jn
  ), l = !nn, i = /* @__PURE__ */ new Set();
  return Vv(() => {
    var u = (
      /** @type {Effect} */
      Gt
    ), c = Nu();
    s = c.promise;
    try {
      Promise.resolve(n()).then(c.resolve, (m) => {
        m !== So && c.reject(m);
      }).finally(el);
    } catch (m) {
      c.reject(m), el();
    }
    var d = (
      /** @type {Batch} */
      Kt
    );
    if (l) {
      if ((u.f & xs) !== 0)
        var p = Zu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(u)?.reject(co);
      else
        for (const m of i.values())
          m.reject(co);
      i.add(c), d.async_deriveds.set(u, c);
    }
    const g = (m, k = void 0) => {
      p?.(), i.delete(c), k !== co && (d.activate(), k ? (o.f |= Fr, Hs(o, k)) : ((o.f & Fr) !== 0 && (o.f ^= Fr), Hs(o, m)), d.deactivate());
    };
    c.promise.then(g, (m) => g(null, m || "unknown"));
  }), Eo(() => {
    for (const u of i)
      u.reject(co);
  }), new Promise((u) => {
    function c(d) {
      function p() {
        d === s ? u(o) : c(s);
      }
      d.then(p, p);
    }
    c(s);
  });
}
// @__NO_SIDE_EFFECTS__
function U(n) {
  const t = /* @__PURE__ */ bo(n);
  return hd(t), t;
}
// @__NO_SIDE_EFFECTS__
function Mo(n) {
  const t = /* @__PURE__ */ bo(n);
  return t.equals = Wu, t;
}
function Cv(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      wa(
        /** @type {Effect} */
        t[a]
      );
  }
}
function Ti(n) {
  var t, a = Gt, r = n.parent;
  if (!Tr && r !== null && n.v !== jn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Ma | ua)) !== 0)
    return wv(), n.v;
  rr(r);
  try {
    n.f &= ~_s, Cv(n), t = wd(n);
  } finally {
    rr(a);
  }
  return t;
}
function Qu(n) {
  var t = Ti(n);
  if (!n.equals(t) && (n.wv = pd(), (!Kt?.is_fork || n.deps === null) && (Kt !== null ? (Kt.capture(n, t, !0), ei?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    zn(n, Fn);
    return;
  }
  Tr || (Wa !== null ? (zi() || Kt?.is_fork) && Wa.set(n, t) : Mi(n));
}
function Nv(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && or(() => {
        t.ac.abort(So), t.ac = null;
      }), t.fn !== null && (t.teardown = Zt), yo(t, 0), Oi(t));
}
function $u(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && qs(t);
}
let Sl = null, Ss = null, Kt = null, ei = null, Wa = null, ti = null, po = !1, Ml = !1, zs = null, Uo = null;
var sc = 0;
let Iv = 1;
class Hr {
  id = Iv++;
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
    Ss === null ? Sl = Ss = this : (Ss.#t = this, this.#n = Ss), Ss = this;
  }
  #w() {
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
        zn(s, Bn), a(s);
      for (s of r.m)
        zn(s, Ya), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, sc++ > 1e3 && (this.#h(), jv());
    for (const u of this.#c)
      this.#u.delete(u), zn(u, Bn), this.schedule(u);
    for (const u of this.#u)
      zn(u, Ya), this.schedule(u);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = zs = [], r = [], s = Uo = [];
    for (const u of t)
      try {
        this.#y(u, a, r);
      } catch (c) {
        throw nd(u), this.#w() || this.discard(), c;
      }
    if (Kt = null, s.length > 0) {
      var o = Hr.ensure();
      for (const u of s)
        o.schedule(u);
    }
    if (zs = null, Uo = null, this.#w()) {
      this.#v(r), this.#v(a);
      for (const [u, c] of this.#f)
        td(u, c);
      s.length > 0 && /** @type {unknown} */
      Kt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const u of this.#l) u(this);
    this.#l.clear(), ei = this, oc(r), oc(a), ei = null, this.#i?.resolve();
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
    t.f ^= Fn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Ia | Sr)) !== 0, i = l && (o & Fn) !== 0, u = i || (o & ua) !== 0 || this.#f.has(s);
      if (!u && s.fn !== null) {
        l ? s.f ^= Fn : (o & Fs) !== 0 ? a.push(s) : Ro(s) && ((o & Ca) !== 0 && this.#u.add(s), qs(s));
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
  #_() {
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
      if (s !== null && !((r.f & Vn) !== 0 && (r.f & (Bn | Ya)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Vn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Cs | Ca) && !this.async_deriveds.has(l) && (this.#u.delete(l), zn(l, Bn), this.schedule(l));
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
      Vu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== jn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Fr) === 0 && (this.current.set(t, [a, r]), Wa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Kt = this;
  }
  deactivate() {
    Kt = null, Wa = null;
  }
  flush() {
    try {
      Ml = !0, Kt = this, this.#m();
    } finally {
      sc = 0, ti = null, zs = null, Uo = null, Ml = !1, Kt = null, Wa = null, ps.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(co);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #b() {
    for (let p = Sl; p !== null; p = p.#t) {
      var t = p.id < this.id, a = [];
      for (const [g, [m, k]] of this.current) {
        if (p.current.has(g)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(g)[0]
          );
          if (t && m !== r)
            p.current.set(g, [m, k]);
          else
            continue;
        }
        a.push(g);
      }
      if (t)
        for (const [g, m] of this.async_deriveds) {
          const k = p.async_deriveds.get(g);
          k && m.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...p.current.keys()].filter(
        (g) => !/** @type {[any, boolean]} */
        p.current.get(g)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((g) => !this.current.has(g));
        if (o.length === 0)
          t && p.discard();
        else if (a.length > 0) {
          if (t)
            for (const g of this.#p)
              p.unskip_effect(g, (m) => {
                (m.f & (Ca | Cs)) !== 0 ? p.schedule(m) : p.#v([m]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var u of a)
            ed(u, o, l, i);
          i = /* @__PURE__ */ new Map();
          var c = [...p.current].filter(([g, m]) => {
            const k = this.current.get(g);
            return k ? k[0] !== m[0] || k[1] !== m[1] : !0;
          }).map(([g]) => g);
          if (c.length > 0)
            for (const g of this.#g)
              (g.f & (Ma | ua | Qo)) === 0 && Ei(g, c, i) && ((g.f & (Cs | Ca)) !== 0 ? (zn(g, Bn), p.schedule(g)) : p.#c.add(g));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var d of p.#s)
              p.#y(d, [], []);
            p.#s = [];
          }
          p.deactivate();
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
    this.#d || (this.#d = !0, qa(() => {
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
    return (this.#i ??= Nu()).promise;
  }
  static ensure() {
    if (Kt === null) {
      const t = Kt = new Hr();
      !Ml && !po && qa(() => {
        t.#e || t.flush();
      });
    }
    return Kt;
  }
  apply() {
    {
      Wa = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (ti = t, t.b?.is_pending && (t.f & (Fs | gl | Iu)) !== 0 && (t.f & xs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (zs !== null && a === Gt && (nn === null || (nn.f & Vn) === 0))
        return;
      if ((r & (Sr | Ia)) !== 0) {
        if ((r & Fn) === 0)
          return;
        a.f ^= Fn;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? Sl = a : t.#t = a, a === null ? Ss = t : a.#n = t, this.linked = !1;
    }
  }
}
function Dv(n) {
  var t = po;
  po = !0;
  try {
    for (var a; ; ) {
      if (kv(), Kt === null)
        return (
          /** @type {T} */
          a
        );
      Kt.flush();
    }
  } finally {
    po = t;
  }
}
function jv() {
  try {
    $f();
  } catch (n) {
    Nr(n, ti);
  }
}
let gr = null;
function oc(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (Ma | ua)) === 0 && Ro(r) && (gr = /* @__PURE__ */ new Set(), qs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && dd(r), gr?.size > 0)) {
        ps.clear();
        for (const s of gr) {
          if ((s.f & (Ma | ua)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            gr.has(l) && (gr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const u = o[i];
            (u.f & (Ma | ua)) === 0 && qs(u);
          }
        }
        gr.clear();
      }
    }
    gr = null;
  }
}
function ed(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Vn) !== 0 ? ed(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Cs | Ca)) !== 0 && (o & Bn) === 0 && Ei(s, t, r) && (zn(s, Bn), Ai(
        /** @type {Effect} */
        s
      ));
    }
}
function Ei(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Zo.call(t, s))
        return !0;
      if ((s.f & Vn) !== 0 && Ei(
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
function Ai(n) {
  Kt.schedule(n);
}
function td(n, t) {
  if (!((n.f & Ia) !== 0 && (n.f & Fn) !== 0)) {
    (n.f & Bn) !== 0 ? t.d.push(n) : (n.f & Ya) !== 0 && t.m.push(n), zn(n, Fn);
    for (var a = n.first; a !== null; )
      td(a, t), a = a.next;
  }
}
function nd(n) {
  zn(n, Fn);
  for (var t = n.first; t !== null; )
    nd(t), t = t.next;
}
let tl = /* @__PURE__ */ new Set();
const ps = /* @__PURE__ */ new Map();
let ad = !1;
function bs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: qu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(n, t) {
  const a = bs(n);
  return hd(a), a;
}
// @__NO_SIDE_EFFECTS__
function Fv(n, t = !1, a = !0) {
  const r = bs(n);
  return t || (r.equals = Wu), r;
}
function h(n, t, a = !1) {
  nn !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ua || (nn.f & Qo) !== 0) && Uu() && (nn.f & (Vn | Ca | Cs | Qo)) !== 0 && (ar === null || !ar.has(n)) && av();
  let r = a ? Ht(t) : t;
  return Hs(n, r, Uo);
}
function Hs(n, t, a = null) {
  if (!n.equals(t)) {
    ps.set(n, Tr ? t : n.v);
    var r = Hr.ensure();
    if (r.capture(n, t), (n.f & Vn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Bn) !== 0 && Ti(s), Wa === null && Mi(s);
    }
    n.wv = pd(), rd(n, Bn, a), Gt !== null && (Gt.f & Fn) !== 0 && (Gt.f & (Ia | Sr)) === 0 && (Pa === null ? Zv([n]) : Pa.push(n)), !r.is_fork && tl.size > 0 && !ad && Bv();
  }
  return t;
}
function Bv() {
  ad = !1;
  for (const n of tl) {
    (n.f & Fn) !== 0 && zn(n, Ya);
    let t;
    try {
      t = Ro(n);
    } catch {
      t = !0;
    }
    t && qs(n);
  }
  tl.clear();
}
function Ri(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return h(n, a), r;
}
function mo(n) {
  h(n, n.v + 1);
}
function rd(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, u = (i & Bn) === 0;
      if (u && zn(l, t), (i & Qo) !== 0)
        tl.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Vn) !== 0) {
        var c = (
          /** @type {Derived} */
          l
        );
        Wa?.delete(c), (i & _s) === 0 && (i & Na && (Gt === null || (Gt.f & $o) === 0) && (l.f |= _s), rd(c, Ya, a));
      } else if (u) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Ca) !== 0 && gr !== null && gr.add(d), a !== null ? a.push(d) : Ai(d);
      }
    }
}
function Ht(n) {
  if (typeof n != "object" || n === null || Br in n)
    return n;
  const t = ki(n);
  if (t !== Cu && t !== qf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = vl(n), s = /* @__PURE__ */ J(0), o = ws, l = (i) => {
    if (ws === o)
      return i();
    var u = nn, c = ws;
    Da(null), cc(o);
    var d = i();
    return Da(u), cc(c), d;
  };
  return r && a.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && tv();
        var d = a.get(u);
        return d === void 0 ? l(() => {
          var p = /* @__PURE__ */ J(c.value);
          return a.set(u, p), p;
        }) : h(d, c.value, !0), !0;
      },
      deleteProperty(i, u) {
        var c = a.get(u);
        if (c === void 0) {
          if (u in i) {
            const d = l(() => /* @__PURE__ */ J(jn));
            a.set(u, d), mo(s);
          }
        } else
          h(c, jn), mo(s);
        return !0;
      },
      get(i, u, c) {
        if (u === Br)
          return n;
        var d = a.get(u), p = u in i;
        if (d === void 0 && (!p || jr(i, u)?.writable) && (d = l(() => {
          var m = Ht(p ? i[u] : jn), k = /* @__PURE__ */ J(m);
          return k;
        }), a.set(u, d)), d !== void 0) {
          var g = e(d);
          return g === jn ? void 0 : g;
        }
        return Reflect.get(i, u, c);
      },
      getOwnPropertyDescriptor(i, u) {
        var c = Reflect.getOwnPropertyDescriptor(i, u);
        if (c && "value" in c) {
          var d = a.get(u);
          d && (c.value = e(d));
        } else if (c === void 0) {
          var p = a.get(u), g = p?.v;
          if (p !== void 0 && g !== jn)
            return {
              enumerable: !0,
              configurable: !0,
              value: g,
              writable: !0
            };
        }
        return c;
      },
      has(i, u) {
        if (u === Br)
          return !0;
        var c = a.get(u), d = c !== void 0 && c.v !== jn || Reflect.has(i, u);
        if (c !== void 0 || Gt !== null && (!d || jr(i, u)?.writable)) {
          c === void 0 && (c = l(() => {
            var g = d ? Ht(i[u]) : jn, m = /* @__PURE__ */ J(g);
            return m;
          }), a.set(u, c));
          var p = e(c);
          if (p === jn)
            return !1;
        }
        return d;
      },
      set(i, u, c, d) {
        var p = a.get(u), g = u in i;
        if (r && u === "length")
          for (var m = c; m < /** @type {Source<number>} */
          p.v; m += 1) {
            var k = a.get(m + "");
            k !== void 0 ? h(k, jn) : m in i && (k = l(() => /* @__PURE__ */ J(jn)), a.set(m + "", k));
          }
        if (p === void 0)
          (!g || jr(i, u)?.writable) && (p = l(() => /* @__PURE__ */ J(void 0)), h(p, Ht(c)), a.set(u, p));
        else {
          g = p.v !== jn;
          var b = l(() => Ht(c));
          h(p, b);
        }
        var w = Reflect.getOwnPropertyDescriptor(i, u);
        if (w?.set && w.set.call(d, c), !g) {
          if (r && typeof u == "string") {
            var y = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(u);
            Number.isInteger(M) && M >= y.v && h(y, M + 1);
          }
          mo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var u = Reflect.ownKeys(i).filter((p) => {
          var g = a.get(p);
          return g === void 0 || g.v !== jn;
        });
        for (var [c, d] of a)
          d.v !== jn && !(c in i) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        nv();
      }
    }
  );
}
function lc(n) {
  try {
    if (n !== null && typeof n == "object" && Br in n)
      return n[Br];
  } catch {
  }
  return n;
}
function Hv(n, t) {
  return Object.is(lc(n), lc(t));
}
var mn, Pi, sd, od, ld;
function qv() {
  if (mn === void 0) {
    mn = window, Pi = document, sd = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    od = jr(t, "firstChild").get, ld = jr(t, "nextSibling").get, nc(n) && (n[Zl] = void 0, n[ju] = null, n[Ql] = void 0, n.__e = void 0), nc(a) && (a[$l] = void 0);
  }
}
function yr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function pr(n) {
  return (
    /** @type {TemplateNode | null} */
    od.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function To(n) {
  return (
    /** @type {TemplateNode | null} */
    ld.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ pr(n);
}
function Ue(n, t = !1) {
  {
    var a = /* @__PURE__ */ pr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ To(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ To(r);
  return r;
}
function Wv(n) {
  n.textContent = "";
}
function id() {
  return !1;
}
function Uv(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Yv(n) {
  Gt === null && (nn === null && Qf(), Zf()), Tr && Jf();
}
function Kv(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function Er(n, t) {
  var a = Gt;
  a !== null && (a.f & ua) !== 0 && (n |= ua);
  var r = {
    ctx: ea,
    deps: null,
    nodes: null,
    f: n | Bn | Na,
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
  if ((n & Fs) !== 0)
    zs !== null ? zs.push(r) : Hr.ensure().schedule(r);
  else if (t !== null) {
    try {
      qs(r);
    } catch (l) {
      throw wa(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Xs) === 0 && (s = s.first, (n & Ca) !== 0 && (n & Mr) !== 0 && s !== null && (s.f |= Mr));
  }
  if (s !== null && (s.parent = a, a !== null && Kv(s, a), nn !== null && (nn.f & Vn) !== 0 && (n & Sr) === 0)) {
    var o = (
      /** @type {Derived} */
      nn
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function zi() {
  return nn !== null && !Ua;
}
function Eo(n) {
  const t = Er(gl, null);
  return zn(t, Fn), t.teardown = n, t;
}
function At(n) {
  Yv();
  var t = (
    /** @type {Effect} */
    Gt.f
  ), a = !nn && (t & Ia) !== 0 && ea !== null && !ea.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      ea
    );
    (r.e ??= []).push(n);
  } else
    return cd(n);
}
function cd(n) {
  return Er(Fs | Yf, n);
}
function Gv(n) {
  Hr.ensure();
  const t = Er(Sr | Xs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ms(t, () => {
      wa(t), r(void 0);
    }) : (wa(t), r(void 0));
  });
}
function Js(n) {
  return Er(Fs, n);
}
function Vv(n) {
  return Er(Cs | Xs, n);
}
function Ao(n, t = 0) {
  return Er(gl | t, n);
}
function N(n, t = [], a = [], r = []) {
  zv(r, t, a, (s) => {
    Er(gl, () => {
      n(...s.map(e));
    });
  });
}
function Zs(n, t = 0) {
  var a = Er(Ca | t, n);
  return a;
}
function Oa(n) {
  return Er(Ia | Xs, n);
}
function ud(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = Tr, r = nn;
    ic(!0), Da(null);
    try {
      t.call(null);
    } finally {
      ic(a), Da(r);
    }
  }
}
function Oi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && or(() => {
      s.abort(So);
    });
    var r = a.next;
    (a.f & Sr) !== 0 ? a.parent = null : wa(a, t), a = r;
  }
}
function Xv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Ia) === 0 && wa(t), t = a;
  }
}
function wa(n, t = !0) {
  var a = !1;
  (t || (n.f & Uf) !== 0) && n.nodes !== null && n.nodes.end !== null && (Jv(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Jl, Oi(n, t && !a), yo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  ud(n), n.f ^= Jl, n.f |= Ma;
  var s = n.parent;
  s !== null && s.first !== null && dd(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Jv(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ To(n);
    n.remove(), n = a;
  }
}
function dd(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ms(n, t, a = !0) {
  var r = [];
  fd(n, r, !0);
  var s = () => {
    a && wa(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function fd(n, t, a) {
  if ((n.f & ua) === 0) {
    n.f ^= ua;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Sr) === 0) {
        var l = (s.f & Mr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Ia) !== 0 && (n.f & Ca) !== 0;
        fd(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function nl(n) {
  vd(n, !0);
}
function vd(n, t) {
  if ((n.f & ua) !== 0) {
    n.f ^= ua, (n.f & Fn) === 0 && (zn(n, Bn), Hr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & Mr) !== 0 || (a.f & Ia) !== 0;
      vd(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Li(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ To(a);
      t.append(a), a = s;
    }
}
let Yo = !1, Tr = !1;
function ic(n) {
  Tr = n;
}
let nn = null, Ua = !1;
function Da(n) {
  nn = n;
}
let Gt = null;
function rr(n) {
  Gt = n;
}
let ar = null;
function hd(n) {
  nn !== null && (ar ??= /* @__PURE__ */ new Set()).add(n);
}
let ma = null, ka = 0, Pa = null;
function Zv(n) {
  Pa = n;
}
let gd = 1, vs = 0, ws = vs;
function cc(n) {
  ws = n;
}
function pd() {
  return ++gd;
}
function Ro(n) {
  var t = n.f;
  if ((t & Bn) !== 0)
    return !0;
  if (t & Vn && (n.f &= ~_s), (t & Ya) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Ro(
        /** @type {Derived} */
        o
      ) && Qu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Na) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Wa === null && zn(n, Fn);
  }
  return !1;
}
function md(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(ar !== null && ar.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Vn) !== 0 ? md(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? zn(o, Bn) : (o.f & Fn) !== 0 && zn(o, Ya), Ai(
        /** @type {Effect} */
        o
      ));
    }
}
function wd(n) {
  var t = ma, a = ka, r = Pa, s = nn, o = ar, l = ea, i = Ua, u = ws, c = n.f;
  ma = /** @type {null | Value[]} */
  null, ka = 0, Pa = null, nn = (c & (Ia | Sr)) === 0 ? n : null, ar = null, Bs(n.ctx), Ua = !1, ws = ++vs, n.ac !== null && (or(() => {
    n.ac.abort(So);
  }), n.ac = null);
  try {
    n.f |= $o;
    var d = (
      /** @type {Function} */
      n.fn
    ), p = d();
    n.f |= xs;
    var g = n.deps, m = Kt?.is_fork;
    if (ma !== null) {
      var k;
      if (m || yo(n, ka), g !== null && ka > 0)
        for (g.length = ka + ma.length, k = 0; k < ma.length; k++)
          g[ka + k] = ma[k];
      else
        n.deps = g = ma;
      if (zi() && (n.f & Na) !== 0)
        for (k = ka; k < g.length; k++)
          (g[k].reactions ??= []).push(n);
    } else !m && g !== null && ka < g.length && (yo(n, ka), g.length = ka);
    if (Uu() && Pa !== null && !Ua && g !== null && (n.f & (Vn | Ya | Bn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Pa.length; k++)
        md(
          Pa[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (vs++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = vs;
      if (t !== null)
        for (const b of t)
          b.rv = vs;
      Pa !== null && (r === null ? r = Pa : r.push(.../** @type {Source[]} */
      Pa));
    }
    return (n.f & Fr) !== 0 && (n.f ^= Fr), p;
  } catch (b) {
    return Ku(b);
  } finally {
    n.f ^= $o, ma = t, ka = a, Pa = r, nn = s, ar = o, Bs(l), Ua = i, ws = u;
  }
}
function Qv(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Ff.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Vn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ma === null || !Zo.call(ma, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Na) !== 0 && (o.f ^= Na, o.f &= ~_s), o.v !== jn && Mi(o), o.ac !== null && or(() => {
      o.ac.abort(So), o.ac = null, zn(o, Bn);
    }), Nv(o), yo(o, 0);
  }
}
function yo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Qv(n, a[r]);
}
function qs(n) {
  var t = n.f;
  if ((t & Ma) === 0) {
    zn(n, Fn);
    var a = Gt, r = Yo;
    Gt = n, Yo = (t & (Ia | Sr)) === 0;
    try {
      (t & (Ca | Iu)) !== 0 ? Xv(n) : Oi(n), ud(n);
      var s = wd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = gd;
      var o;
    } finally {
      Yo = r, Gt = a;
    }
  }
}
async function Ka() {
  await Promise.resolve(), Dv();
}
function e(n) {
  var t = n.f, a = (t & Vn) !== 0;
  if (nn !== null && !Ua) {
    var r = Gt !== null && (Gt.f & Ma) !== 0;
    if (!r && (ar === null || !ar.has(n))) {
      var s = nn.deps;
      if ((nn.f & $o) !== 0)
        n.rv < vs && (n.rv = vs, ma === null && s !== null && s[ka] === n ? ka++ : ma === null ? ma = [n] : ma.push(n));
      else {
        nn.deps ??= [], Zo.call(nn.deps, n) || nn.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [nn] : Zo.call(o, nn) || o.push(nn);
      }
    }
  }
  if (Tr && ps.has(n))
    return ps.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (Tr) {
      var i = l.v;
      return ((l.f & Fn) === 0 && l.reactions !== null || bd(l)) && (i = Ti(l)), ps.set(l, i), i;
    }
    var u = (l.f & Na) === 0 && !Ua && nn !== null && (Yo || (nn.f & Na) !== 0), c = (l.f & xs) === 0;
    Ro(l) && (u && (l.f |= Na), Qu(l)), u && !c && ($u(l), _d(l));
  }
  if (Wa?.has(n))
    return Wa.get(n);
  if ((n.f & Fr) !== 0)
    throw n.v;
  return n.v;
}
function _d(n) {
  if (n.f |= Na, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Vn) !== 0 && (t.f & Na) === 0 && ($u(
        /** @type {Derived} */
        t
      ), _d(
        /** @type {Derived} */
        t
      ));
}
function bd(n) {
  if (n.v === jn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (ps.has(t) || (t.f & Vn) !== 0 && bd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function pn(n) {
  var t = Ua;
  try {
    return Ua = !0, n();
  } finally {
    Ua = t;
  }
}
const $v = ["touchstart", "touchmove"];
function eh(n) {
  return $v.includes(n);
}
const uo = Symbol("events"), yd = /* @__PURE__ */ new Set(), ni = /* @__PURE__ */ new Set();
function xd(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || ai.call(t, o), !o.cancelBubble)
      return or(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? qa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function th(n, t, a, r = {}) {
  var s = xd(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function _t(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = xd(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Eo(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[uo] ??= {})[n] = a;
}
function Bt(n) {
  for (var t = 0; t < n.length; t++)
    yd.add(n[t]);
  for (var a of ni)
    a(n);
}
let uc = null;
function ai(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  uc = n;
  var l = 0, i = uc === n && n[uo];
  if (i) {
    var u = s.indexOf(i);
    if (u !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[uo] = t;
      return;
    }
    var c = s.indexOf(t);
    if (c === -1)
      return;
    u <= c && (l = u);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Bf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = nn, p = Gt;
    Da(null), rr(null);
    try {
      for (var g, m = []; o !== null && o !== t; ) {
        try {
          var k = o[uo]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (b) {
          g ? m.push(b) : g = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (g) {
        for (let b of m)
          queueMicrotask(() => {
            throw b;
          });
        throw g;
      }
    } finally {
      n[uo] = t, delete n.currentTarget, Da(d), rr(p);
    }
  }
}
const nh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function ah(n) {
  return (
    /** @type {string} */
    nh?.createHTML(n) ?? n
  );
}
function kd(n) {
  var t = Uv("template");
  return t.innerHTML = ah(n.replaceAll("<!>", "<!---->")), t.content;
}
function Ws(n, t) {
  var a = (
    /** @type {Effect} */
    Gt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function S(n, t) {
  var a = (t & Hu) !== 0, r = (t & pv) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = kd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ pr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || sd ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ pr(l)
      ), u = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ws(i, u);
    } else
      Ws(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function rh(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Hu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        kd(o)
      ), u = (
        /** @type {Element} */
        /* @__PURE__ */ pr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ pr(u); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ pr(u)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ pr(u);
    }
    var c = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ pr(c)
      ), p = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      Ws(d, p);
    } else
      Ws(c, c);
    return c;
  };
}
// @__NO_SIDE_EFFECTS__
function Xn(n, t) {
  return /* @__PURE__ */ rh(n, t, "svg");
}
function cn(n = "") {
  {
    var t = yr(n + "");
    return Ws(t, t), t;
  }
}
function aa() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = yr();
  return n.append(t, a), Ws(t, a), n;
}
function _(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let ri = !0;
function L(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[$l] ??= n.nodeValue) && (n[$l] = a, n.nodeValue = `${a}`);
}
function sh(n, t) {
  return oh(n, t);
}
const Co = /* @__PURE__ */ new Map();
function oh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  qv();
  var u = void 0, c = Gv(() => {
    var d = a ?? t.appendChild(yr());
    Rv(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        zt({});
        var k = (
          /** @type {ComponentContext} */
          ea
        );
        o && (k.c = o), s && (r.$$events = s), ri = l, u = n(m, r) || {}, ri = !0, Ot();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), g = (m) => {
      for (var k = 0; k < m.length; k++) {
        var b = m[k];
        if (!p.has(b)) {
          p.add(b);
          var w = eh(b);
          for (const T of [t, document]) {
            var y = Co.get(T);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Co.set(T, y));
            var M = y.get(b);
            M === void 0 ? (T.addEventListener(b, ai, { passive: w }), y.set(b, 1)) : y.set(b, M + 1);
          }
        }
      }
    };
    return g(hl(yd)), ni.add(g), () => {
      for (var m of p)
        for (const w of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Co.get(w)
          ), b = (
            /** @type {number} */
            k.get(m)
          );
          --b == 0 ? (w.removeEventListener(m, ai), k.delete(m), k.size === 0 && Co.delete(w)) : k.set(m, b);
        }
      ni.delete(g), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return lh.set(u, c), u;
}
let lh = /* @__PURE__ */ new WeakMap();
class ml {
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
        nl(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (nl(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (wa(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var c = document.createDocumentFragment();
            Li(l, c), c.append(yr()), this.#t.set(o, { effect: l, fragment: c });
          } else
            wa(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ms(l, i, !1)) : i();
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
      a.includes(r) || (wa(s.effect), this.#t.delete(r));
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
    ), s = id();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = yr();
        o.append(l), this.#t.set(t, {
          effect: Oa(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Oa(() => a(this.anchor))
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
function Y(n, t, a = !1) {
  var r = new ml(n), s = a ? Mr : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Zs(() => {
    var l = !1;
    t((i, u = 0) => {
      l = !0, o(u, i);
    }), l || o(-1, null);
  }, s);
}
const ih = Symbol("NaN");
function Us(n, t, a) {
  var r = new ml(n);
  Zs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    ih), r.ensure(s, a);
  });
}
function Ha(n, t) {
  return t;
}
function ch(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    ms(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var g = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            si(n, hl(o.done)), g.delete(o), g.size === 0 && (n.outrogroups = null);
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
      Wv(d), d.append(c), n.items.clear();
    }
    si(n, t, !u);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function si(n, t, a = !0) {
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
      o.f |= er;
      const l = document.createDocumentFragment();
      Li(o, l);
    } else
      wa(t[s], a);
  }
}
var dc;
function Mt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), u = (t & Bu) !== 0;
  if (u) {
    var c = (
      /** @type {Element} */
      n
    );
    l = c.appendChild(yr());
  }
  var d = null, p = /* @__PURE__ */ Mo(() => {
    var T = a();
    return (
      /** @type {V[]} */
      vl(T) ? T : T == null ? [] : hl(T)
    );
  }), g, m = /* @__PURE__ */ new Map(), k = !0;
  function b(T) {
    (M.effect.f & Ma) === 0 && (M.pending.delete(T), M.fallback = d, uh(M, g, l, t, r), d !== null && (g.length === 0 ? (d.f & er) === 0 ? nl(d) : (d.f ^= er, fo(d, null, l)) : ms(d, () => {
      d = null;
    })));
  }
  function w(T) {
    M.pending.delete(T);
  }
  var y = Zs(() => {
    g = /** @type {V[]} */
    e(p);
    for (var T = g.length, R = /* @__PURE__ */ new Set(), B = (
      /** @type {Batch} */
      Kt
    ), P = id(), O = 0; O < T; O += 1) {
      var I = g[O], q = r(I, O), A = k ? null : i.get(q);
      A ? (A.v && Hs(A.v, I), A.i && Hs(A.i, O), P && B.unskip_effect(A.e)) : (A = dh(
        i,
        k ? l : dc ??= yr(),
        I,
        q,
        O,
        s,
        t,
        a
      ), k || (A.e.f |= er), i.set(q, A)), R.add(q);
    }
    if (T === 0 && o && !d && (k ? d = Oa(() => o(l)) : (d = Oa(() => o(dc ??= yr())), d.f |= er)), T > R.size && Xf(), !k)
      if (m.set(B, R), P) {
        for (const [D, E] of i)
          R.has(D) || B.skip_effect(E.e);
        B.oncommit(b), B.ondiscard(w);
      } else
        b(B);
    e(p);
  }), M = { effect: y, items: i, pending: m, outrogroups: null, fallback: d };
  k = !1;
}
function oo(n) {
  for (; n !== null && (n.f & Ia) === 0; )
    n = n.next;
  return n;
}
function uh(n, t, a, r, s) {
  var o = (r & lv) !== 0, l = t.length, i = n.items, u = oo(n.effect.first), c, d = null, p, g = [], m = [], k, b, w, y;
  if (o)
    for (y = 0; y < l; y += 1)
      k = t[y], b = s(k, y), w = /** @type {EachItem} */
      i.get(b).e, (w.f & er) === 0 && (w.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(w));
  for (y = 0; y < l; y += 1) {
    if (k = t[y], b = s(k, y), w = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const A of n.outrogroups)
        A.pending.delete(w), A.done.delete(w);
    if ((w.f & ua) !== 0 && (nl(w), o && (w.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(w))), (w.f & er) !== 0)
      if (w.f ^= er, w === u)
        fo(w, null, a);
      else {
        var M = d ? d.next : u;
        w === n.effect.last && (n.effect.last = w.prev), w.prev && (w.prev.next = w.next), w.next && (w.next.prev = w.prev), Or(n, d, w), Or(n, w, M), fo(w, M, a), d = w, g = [], m = [], u = oo(d.next);
        continue;
      }
    if (w !== u) {
      if (c !== void 0 && c.has(w)) {
        if (g.length < m.length) {
          var T = m[0], R;
          d = T.prev;
          var B = g[0], P = g[g.length - 1];
          for (R = 0; R < g.length; R += 1)
            fo(g[R], T, a);
          for (R = 0; R < m.length; R += 1)
            c.delete(m[R]);
          Or(n, B.prev, P.next), Or(n, d, B), Or(n, P, T), u = T, d = P, y -= 1, g = [], m = [];
        } else
          c.delete(w), fo(w, u, a), Or(n, w.prev, w.next), Or(n, w, d === null ? n.effect.first : d.next), Or(n, d, w), d = w;
        continue;
      }
      for (g = [], m = []; u !== null && u !== w; )
        (c ??= /* @__PURE__ */ new Set()).add(u), m.push(u), u = oo(u.next);
      if (u === null)
        continue;
    }
    (w.f & er) === 0 && g.push(w), d = w, u = oo(w.next);
  }
  if (n.outrogroups !== null) {
    for (const A of n.outrogroups)
      A.pending.size === 0 && (si(n, hl(A.done)), n.outrogroups?.delete(A));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (u !== null || c !== void 0) {
    var O = [];
    if (c !== void 0)
      for (w of c)
        (w.f & ua) === 0 && O.push(w);
    for (; u !== null; )
      (u.f & ua) === 0 && u !== n.fallback && O.push(u), u = oo(u.next);
    var I = O.length;
    if (I > 0) {
      var q = (r & Bu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < I; y += 1)
          O[y].nodes?.a?.measure();
        for (y = 0; y < I; y += 1)
          O[y].nodes?.a?.fix();
      }
      ch(n, O, q);
    }
  }
  o && qa(() => {
    if (p !== void 0)
      for (w of p)
        w.nodes?.a?.apply();
  });
}
function dh(n, t, a, r, s, o, l, i) {
  var u = (l & sv) !== 0 ? (l & iv) === 0 ? /* @__PURE__ */ Fv(a, !1, !1) : bs(a) : null, c = (l & ov) !== 0 ? bs(s) : null;
  return {
    v: u,
    i: c,
    e: Oa(() => (o(t, u ?? a, c ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function fo(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & er) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ To(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Or(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Po(n, t, ...a) {
  var r = new ml(n);
  Zs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Mr);
}
function fh(n, t, a) {
  var r = new ml(n);
  Zs(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Mr);
}
const vh = () => performance.now(), mr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => vh(),
  tasks: /* @__PURE__ */ new Set()
};
function Sd() {
  const n = mr.now();
  mr.tasks.forEach((t) => {
    t.c(n) || (mr.tasks.delete(t), t.f());
  }), mr.tasks.size !== 0 && mr.tick(Sd);
}
function hh(n) {
  let t;
  return mr.tasks.size === 0 && mr.tick(Sd), {
    promise: new Promise((a) => {
      mr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      mr.tasks.delete(t);
    }
  };
}
function No(n, t) {
  or(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function gh(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function fc(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = gh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const ph = (n) => n;
function mh(n, t, a) {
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
        i = al(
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
        var { position: c, width: d, height: p } = getComputedStyle(n);
        if (c !== "absolute" && c !== "fixed") {
          var g = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          u = {
            position: g.position,
            width: g.width,
            height: g.height,
            transform: g.transform
          }, g.position = "absolute", g.width = d, g.height = p;
          var m = n.getBoundingClientRect();
          if (o.left !== m.left || o.top !== m.top) {
            var k = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            g.transform = g.transform ? `${g.transform} ${k}` : k;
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
function _a(n, t, a, r) {
  var s = (n & vv) !== 0, o = (n & hv) !== 0, l = s && o, i = (n & gv) !== 0, u = l ? "both" : s ? "in" : "out", c, d = t.inert, p = t.style.overflow, g, m;
  function k() {
    return or(() => c ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: u
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        m?.abort(), m?.reset?.();
        return;
      }
      o || g?.abort(), g = al(
        t,
        k(),
        m,
        1,
        () => {
          No(t, "introstart");
        },
        () => {
          No(t, "introend"), g?.abort(), g = c = void 0, t.style.overflow = p;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), c = void 0;
        return;
      }
      t.inert = !0, m = al(
        t,
        k(),
        g,
        0,
        () => {
          No(t, "outrostart");
        },
        () => {
          No(t, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      g?.abort(), m?.abort();
    }
  }, w = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((w.nodes.t ??= []).push(b), s && ri) {
    var y = i;
    if (!y) {
      for (var M = (
        /** @type {Effect | null} */
        w.parent
      ); M && (M.f & Mr) !== 0; )
        for (; (M = M.parent) && (M.f & Ca) === 0; )
          ;
      y = !M || (M.f & xs) !== 0;
    }
    y && Js(() => {
      pn(() => b.in());
    });
  }
}
function al(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ps(t)) {
    var i, u = !1;
    return qa(() => {
      if (!u) {
        var y = t({ direction: l ? "in" : "out" });
        i = al(n, y, a, r, s, o);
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
      abort: Zt,
      deactivate: Zt,
      reset: Zt,
      t: () => r
    };
  const { delay: c = 0, css: d, tick: p, easing: g = ph } = t;
  var m = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var k = fc(d(0, 1));
    m.push(k, k);
  }
  var b = () => 1 - r, w = n.animate(m, { duration: c, fill: "forwards" });
  return w.onfinish = () => {
    w.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - y, T = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), R = [];
    if (T > 0) {
      var B = !1;
      if (d)
        for (var P = Math.ceil(T / 16.666666666666668), O = 0; O <= P; O += 1) {
          var I = y + M * g(O / P), q = fc(d(I, 1 - I));
          R.push(q), B ||= q.overflow === "hidden";
        }
      B && (n.style.overflow = "hidden"), b = () => {
        var A = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          w.currentTime
        );
        return y + M * g(A / T);
      }, p && hh(() => {
        if (w.playState !== "running") return !1;
        var A = b();
        return p(A, 1 - A), !0;
      });
    }
    w = n.animate(R, { duration: T, fill: "forwards" }), w.onfinish = () => {
      b = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      w && (w.cancel(), w.effect = null, w.onfinish = Zt);
    },
    deactivate: () => {
      o = Zt;
    },
    reset: () => {
      r === 0 && p?.(1, 0);
    },
    t: () => b()
  };
}
function On(n, t, a) {
  Js(() => {
    var r = pn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Md(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = Md(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function wh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = Md(n)) && (r && (r += " "), r += t);
  return r;
}
function wl(n) {
  return typeof n == "object" ? wh(n) : n ?? "";
}
const vc = [...` 	
\r\f \v\uFEFF`];
function _h(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || vc.includes(r[l - 1])) && (i === r.length || vc.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function hc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function bh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += hc(r)), s && (a += hc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Xe(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Zl]
  );
  if (l !== a || l === void 0) {
    var i = _h(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Zl] = a;
  } else if (o && s !== o)
    for (var u in o) {
      var c = !!o[u];
      (s == null || c !== !!s[u]) && n.classList.toggle(u, c);
    }
  return o;
}
function Tl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Wt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Ql]
  );
  if (s !== t) {
    var o = bh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Ql] = t;
  } else r && (Array.isArray(r) ? (Tl(n, a?.[0], r[0]), Tl(n, a?.[1], r[1], "important")) : Tl(n, a, r));
  return r;
}
function vo(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!vl(t))
      return _v();
    for (var r of n.options)
      r.selected = t.includes(gc(r));
    return;
  }
  for (r of n.options) {
    var s = gc(r);
    if (Hv(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Io(n) {
  var t = new MutationObserver(() => {
    "__value" in n && vo(n, n.__value);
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
  }), Eo(() => {
    t.disconnect();
  });
}
function gc(n) {
  return "__value" in n ? n.__value : n.value;
}
const yh = Symbol("is custom element"), xh = Symbol("is html"), kh = Gf ? "progress" : "PROGRESS";
function wr(n, t) {
  var a = Ci(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== kh) || (n.value = t ?? "");
}
function Sh(n, t) {
  var a = Ci(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function me(n, t, a, r) {
  var s = Ci(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Kf] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Mh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function Ci(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[ju] ??= {
      [yh]: n.nodeName.includes("-"),
      [xh]: n.namespaceURI === mv
    }
  );
}
var pc = /* @__PURE__ */ new Map();
function Mh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = pc.get(t);
  if (a) return a;
  pc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Hf(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = ki(s);
  }
  return a;
}
function ys(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Xu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = El(n) ? Al(o) : o, a(o), Kt !== null && r.add(Kt), await Ka(), o !== (o = t())) {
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
  pn(t) == null && n.value && (a(El(n) ? Al(n.value) : n.value), Kt !== null && r.add(Kt)), Ao(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Kt
      );
      if (r.has(o))
        return;
    }
    El(n) && s === Al(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function Th(n, t, a = t) {
  Xu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  pn(t) == null && a(n.checked), Ao(() => {
    var r = t();
    n.checked = !!r;
  });
}
function El(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Al(n) {
  return n === "" ? null : +n;
}
class Ni {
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
          Ni.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Eh = /* @__PURE__ */ new Ni({
  box: "border-box"
});
function sr(n, t, a) {
  var r = Eh.observe(n, () => a(n[t]));
  Js(() => (pn(() => a(n[t])), r));
}
function Rl(n, t) {
  return n === t || n?.[Br] === t;
}
function Cn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    ea.r
  ), o = (
    /** @type {Effect} */
    Gt
  );
  return Js(() => {
    var l, i;
    return Ao(() => {
      l = i, i = [], pn(() => {
        Rl(a(...i), n) || (t(n, ...i), l && Rl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let u = o;
      for (; u !== s && u.parent !== null && u.parent.f & Jl; )
        u = u.parent;
      const c = () => {
        i && Rl(a(...i), n) && t(null, ...i);
      }, d = u.teardown;
      u.teardown = () => {
        c(), d?.();
      };
    };
  }), n;
}
function Ah(n, t, a = t) {
  var r = n === "x", s = () => or(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, u = !0;
  Ao(() => {
    var c = t();
    u ? u = !1 : !o && c != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, c), l = setTimeout(i, 100));
  }), Js(s), Eo(() => {
    removeEventListener("scroll", s);
  });
}
function Td(n, t) {
  Ev(window, ["resize"], () => or(() => t(window[n])));
}
const Rh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ps(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ps(s) && (s = s());
      const o = jr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ps(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = jr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Br || t === Du) return !1;
    for (let a of n.props)
      if (Ps(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ps(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Ph(...n) {
  return new Proxy({ props: n }, Rh);
}
function oe(n, t, a, r) {
  var s = !0, o = (a & dv) !== 0, l = (a & fv) !== 0, i = (
    /** @type {V} */
    r
  ), u = !0, c = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (c ??= /* @__PURE__ */ bo(
    /** @type {() => V} */
    r
  ), e(c)) : (u && (u = !1, i = l ? pn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let p;
  if (o) {
    var g = Br in n || Du in n;
    p = jr(n, t)?.set ?? (g && t in n ? (R) => n[t] = R : void 0);
  }
  var m, k = !1;
  o ? [m, k] = Mv(() => (
    /** @type {V} */
    n[t]
  )) : m = /** @type {V} */
  n[t], m === void 0 && r !== void 0 && (m = d(), p && (ev(), p(m)));
  var b;
  if (b = () => {
    var R = (
      /** @type {V} */
      n[t]
    );
    return R === void 0 ? d() : (u = !0, R);
  }, (a & uv) === 0)
    return b;
  if (p) {
    var w = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(R, B) {
        return arguments.length > 0 ? ((!B || w || k) && p(B ? b() : R), R) : b();
      })
    );
  }
  var y = !1, M = ((a & cv) !== 0 ? bo : Mo)(() => (y = !1, b()));
  o && e(M);
  var T = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(R, B) {
      if (arguments.length > 0) {
        const P = B ? e(M) : o ? Ht(R) : R;
        return h(M, P), y = !0, i !== void 0 && (i = P), R;
      }
      return Tr && y || (T.f & Ma) !== 0 ? M.v : e(M);
    })
  );
}
function _n(n) {
  ea === null && Fu(), At(() => {
    const t = pn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Ed(n) {
  ea === null && Fu(), _n(() => () => pn(n));
}
const zh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(zh);
const oi = "http://www.w3.org/2000/svg", ls = {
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
}, _r = {
  ...ls,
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
}, Oh = [
  { dark: "tint", light: "tintLight", base: ls },
  { dark: "sheet", light: "sheetLight", base: _r },
  { dark: "control", light: "controlLight", base: _r },
  { dark: "ink", light: "inkLight", base: _r },
  { dark: "tally", light: "tallyLight", base: _r },
  { dark: "tallyInk", light: "tallyInkLight", base: _r }
], li = /* @__PURE__ */ new Set();
let La = { ..._r };
function Lh() {
  return La;
}
function Pl(n) {
  La = Ih(n), Ii();
  for (const t of li) t(La);
  return La;
}
function Ch(n) {
  return li.add(n), () => li.delete(n);
}
function ho(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function Nh(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Kn(ho(n.r, t.r), 0, 255),
    g: Kn(ho(n.g, t.g), 0, 255),
    b: Kn(ho(n.b, t.b), 0, 255),
    a: Kn(ho(n.a, t.a), 0, 1)
  };
}
function Ih(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(_r))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = Nh(t[r], s) : a[r] = ho(t[r], s);
  return a;
}
function Ra({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Pn(r, 3)})`;
}
function Pn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function mc(n, t) {
  const a = 0.4 + Kn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Kn(t, 0, 100) / 100) };
}
function wc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Kn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Kn(o ** (0.1 + Kn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Dh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function jh(n, t, a) {
  const r = Kn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, u = o - l, c = 8, d = [];
  for (let m = 0; m <= c; m++) {
    const k = m / c * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const p = [], g = (m, k, b, w) => {
    let y = Math.atan2(m, -k);
    y < 0 && (y += Math.PI * 2);
    let M = Math.atan2(w, b);
    M < 0 && (M += Math.PI * 2);
    const T = Pn(wc(M, a), 3);
    p.push(`rgba(255, 255, 255, ${T}) ${Pn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -o, 0, 1);
  for (const [m, k, b] of Dh)
    for (let w = 0; w <= c; w++) {
      const [y, M] = d[b ? c - w : w];
      g(m * (i + y), k * (u + M), m * y ** (r - 1), -k * M ** (r - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Pn(wc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Ii() {
  const n = La, t = document.documentElement.style, a = mc(n.refFresnelRange, n.refFresnelHardness), r = mc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Pn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Pn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ra(n.tint)), t.setProperty("--glass-tint-light", Ra(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ra(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ra(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ra(n.control)), t.setProperty("--glass-ctl-light", Ra(n.controlLight)), t.setProperty("--glass-text-dark", Ra(n.ink)), t.setProperty("--glass-text-light", Ra(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ra(n.tally)), t.setProperty("--glass-tint-tally-light", Ra(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ra(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ra(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Pn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Pn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Pn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Pn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Pn(n.shadowX)}px ${Pn(-n.shadowY)}px ${Pn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Pn(Kn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Pn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Pn(Math.log2(Kn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Pn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Pn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Pn(Kn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Pn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Pn(r.blur)}px`);
}
function Kn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function Fh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, u = Math.max(l, 0), c = Math.max(i, 0), d = o === 2 ? Math.hypot(u, c) : (u ** o + c ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Bh = 0.75;
function Hh(n, t, a) {
  const r = n / 2, s = t / 2, o = Kn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), u = Math.max(1.0001, a.refFactor), c = (g, m) => Fh(g - r, m - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let g = 0; g <= d; g++) {
    const m = 1 - g / d, k = Math.asin(Kn(m * m, 0, 1)), b = Math.asin(Kn(Math.sin(k) / u, 0, 1));
    p[g] = Math.tan(k - b) * i;
  }
  return (g, m) => {
    const k = Math.max(-c(g, m), Bh);
    if (k >= i) return null;
    const b = p[Math.round(k / i * d)];
    if (b === 0) return null;
    const w = 0.75, y = c(g + w, m) - c(g - w, m), M = c(g, m + w) - c(g, m - w), T = Math.hypot(y, M);
    if (T === 0) return null;
    const R = -b / T;
    return { dx: y * R, dy: M * R };
  };
}
function qh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), u = i.createImageData(s, o), c = u.data, d = s * o, p = new Float32Array(d), g = new Float32Array(d);
  let m = 0;
  for (let b = 0; b < o; b++)
    for (let w = 0; w < s; w++) {
      const y = r((w + 0.5) / a, (b + 0.5) / a);
      if (!y) continue;
      const M = b * s + w;
      p[M] = y.dx, g[M] = y.dy;
      const T = Math.hypot(y.dx, y.dy);
      T > m && (m = T);
    }
  const k = m > 0 ? 127 / m : 0;
  for (let b = 0; b < d; b++) {
    const w = b * 4;
    c[w] = 128 + Kn(Math.round(p[b] * k), -127, 127), c[w + 1] = 128 + Kn(Math.round(g[b] * k), -127, 127), c[w + 2] = 128, c[w + 3] = 255;
  }
  return i.putImageData(u, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const zl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Ol(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Pn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Wh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Ms = null, Uh = 0;
function Yh() {
  if (Ms) return Ms;
  const n = document.createElementNS(oi, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), Ms = document.createElementNS(oi, "defs"), n.appendChild(Ms), document.body.appendChild(n), Ms.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Wh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Ms;
}
function Ln(n, t = !1) {
  const a = `glass-refract-${++Uh}`, r = document.createElementNS(oi, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Yh().appendChild(r);
  let s = 0, o = 0, l = 1, i = 0, u = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let d = null, p = "";
  const g = !/Chrome\//.test(navigator.userAgent) || !t && matchMedia("(pointer: coarse)").matches;
  function m() {
    n.style.setProperty("--glass-pre", La.blurEdge ? "" : p), n.style.setProperty("--glass-post", La.blurEdge ? p : "");
  }
  function k() {
    const P = getComputedStyle(n), O = P.borderTopLeftRadius, I = Number.parseFloat(P.getPropertyValue("--glass-roundness"));
    return {
      ...La,
      shapeRadius: O.endsWith("px") ? Number.parseFloat(O) : La.shapeRadius,
      shapeRoundness: I ? 2 ** I : La.shapeRoundness
    };
  }
  function b() {
    s < 2 || o < 2 || n.style.setProperty("--glass-glare", jh(s, o, k()));
  }
  function w() {
    if (s < 2 || o < 2) return;
    const P = k(), O = qh(s, o, l, Hh(s, o, P)), I = P.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(s)), r.setAttribute("height", String(o)), r.innerHTML = `<feImage x="0" y="0" width="${s}" height="${o}" preserveAspectRatio="none" href="${O.url}" result="map"/>` + Ol(O.scale * (1 + I), zl[0], "r") + Ol(O.scale, zl[1], "g") + Ol(O.scale * (1 - I), zl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${a}-${++i}`, p = `url(#${r.id})`, m();
    const q = getComputedStyle(n).backdropFilter.includes("url(");
    q || (p = "", m()), n.classList.toggle("bends", q), d = c.map((A) => La[A]).join(" ");
  }
  function y() {
    g || u || (u = requestAnimationFrame(() => {
      u = 0, w();
    }));
  }
  const M = new ResizeObserver(([P]) => {
    const O = P.borderBoxSize?.[0], I = O ? { w: Math.round(O.inlineSize), h: Math.round(O.blockSize) } : { w: Math.round(P.contentRect.width), h: Math.round(P.contentRect.height) };
    I.w === s && I.h === o || (s = I.w, o = I.h, b(), y());
  });
  M.observe(n);
  let T = null;
  function R() {
    T?.removeEventListener("change", R), l = devicePixelRatio, T = matchMedia(`(resolution: ${l}dppx)`), T.addEventListener("change", R), y();
  }
  R();
  const B = Ch(() => {
    b(), c.map((P) => La[P]).join(" ") !== d ? y() : m();
  });
  return {
    destroy() {
      u && cancelAnimationFrame(u), B(), M.disconnect(), T.removeEventListener("change", R), r.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const Ad = "photos.theme", Rd = "dark", Kh = { dark: "#000000", light: "#ffffff" };
function Pd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Kh[n]), n;
}
function Di() {
  return document.documentElement.dataset.theme === "light" ? "light" : Rd;
}
function Gh() {
  const n = localStorage.getItem(Ad);
  return Pd(n === "dark" || n === "light" ? n : Rd);
}
function ji(n) {
  return localStorage.setItem(Ad, n), Pd(n);
}
var Vh = /* @__PURE__ */ Xn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Xh = /* @__PURE__ */ Xn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Jh = /* @__PURE__ */ S('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ii(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ J(Ht(Di()));
  const r = /* @__PURE__ */ U(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Jh(), o = f(s), l = f(o);
  {
    var i = (c) => {
      var d = Vh();
      _(c, d);
    }, u = (c) => {
      var d = Xh();
      _(c, d);
    };
    Y(l, (c) => {
      e(a) === "dark" ? c(i) : c(u, -1);
    });
  }
  N(() => {
    me(s, "title", e(r)), me(s, "aria-label", e(r));
  }), X("click", s, () => h(a, ji(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), Ot();
}
Bt(["click"]);
var Zh = /* @__PURE__ */ S('<h1 class="svelte-1i8pk67"> </h1>'), Qh = /* @__PURE__ */ S('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function zo(n, t) {
  zt(t, !0);
  let a = oe(t, "title", 3, "Add photos"), r = oe(t, "children", 3, void 0), s = oe(t, "wide", 3, !1), o = oe(t, "height", 15, 0);
  var l = Qh();
  let i;
  var u = f(l), c = f(u), d = f(c), p = v(c, 2), g = f(p);
  {
    var m = (y) => {
      var M = aa(), T = Ue(M);
      Po(T, r), _(y, M);
    }, k = (y) => {
      var M = Zh(), T = f(M);
      N(() => L(T, a())), _(y, M);
    };
    Y(g, (y) => {
      r() ? y(m) : y(k, -1);
    });
  }
  var b = v(p, 2), w = f(b);
  ii(w, {}), On(u, (y) => Ln?.(y)), Js(() => sr(u, "clientHeight", o)), N(() => i = Xe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), _(n, l), Ot();
}
Bt(["click"]);
const $h = (n) => `lists-${n}`, eg = "X-Keep", tg = "X-Stay", xo = 1 / 0, Oo = (n) => n === xo ? "full" : String(n), zd = (n) => n === "full" ? xo : Number(n), ng = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function ag(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function rg(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function sg({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: xo, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function og(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const lg = (n = "") => /^\/as\/[0-9a-f]{16}(?=\/)/.exec(n)?.[0] ?? "", qr = lg(globalThis.location?.pathname), tr = globalThis.document?.documentElement?.dataset.as ?? "", Ns = [768, 1536], Od = 0.9, wn = globalThis.document?.documentElement.dataset.hosted !== void 0, hs = globalThis.document?.documentElement.dataset.hosted === "out", Fi = /* @__PURE__ */ new Set();
function ig(n = []) {
  for (const t of n) Fi.add(t);
}
const Bi = (n, t) => `/${n}/${t}.webp${Fi.has(t) ? "?hidden" : ""}`, Ir = (n, t = wn) => t ? `${qr}/p/384/${n}` : Bi("t", n), _c = (n, t = wn) => t ? `${qr}/p/160/${n}` : Bi("t", n), is = (n) => Ns.find((t) => n * Od <= t) ?? Ns[Ns.length - 1], Ys = (n, t = 1 / 0, a = wn) => a ? `${qr}/p/${is(t)}/${n}` : Bi(is(t) === Ns[0] ? "m" : "d", n), Ld = Ns[Ns.length - 1], Cd = (n) => n * Od > Ld, Nd = (n, t = wn) => t ? `${qr}/p/full/${n}` : `/x/${n}.avif${Fi.has(n) ? "?hidden" : ""}`;
function cg(n) {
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
const ci = (n, t = {}) => n + cg(t);
async function ca(n, t = {}) {
  const a = await fetch(qr + ci(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && ig(r.hidden), r;
}
async function pa(n, t) {
  const a = await fetch(qr + n, {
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
function bc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const qt = {
  // --- reads
  photos: (n) => ca("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ca("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => ca("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => ca("/api/triage/counts", { ...bc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ca("/api/triage/files"),
  screen: (n, t = {}) => ca("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ca("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ca("/api/triage/page", { ...bc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ca("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => pa("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => pa("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => pa("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => pa("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ca("/api/people"),
  faces: (n) => ca("/api/people/faces", n),
  name: (n) => pa("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => pa("/api/people/in", { photos: n }),
  notIn: (n, t) => pa("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => pa("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => ca("/api/out", n),
  hide: (n, t) => pa("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => pa("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => pa("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => ca("/api/accounts"),
  accountPhotos: (n) => ca("/api/accounts/count", { person: n }),
  account: (n) => pa("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [tg]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => pa("/api/reveal", { id: n }),
  revealOrigin: (n) => pa("/api/reveal", { origin: n }),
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
  rebuildStatus: () => ca("/api/triage/rebuild")
};
function ug() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Id(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const yc = ["B", "KB", "MB", "GB", "TB"];
function $n(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < yc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${yc[a]}`;
}
function gt(n) {
  return (Number(n) || 0).toLocaleString();
}
const dg = "bdfghjkmnprstvwz", fg = "aeiou", xc = 5;
function kc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => dg[r % 16] + fg[Math.floor(r / 16) % 5], a = Array.from(n(xc * 2), t);
  return Array.from({ length: xc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function vg(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Sc = (
  /** @type {const} */
  [["day", 86400], ["hour", 3600], ["minute", 60]]
);
function hg(n, t) {
  const a = t - n, [r, s] = Sc.find(([, o]) => a >= o) ?? Sc[2];
  return a < 360 ? "just now" : new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(a / s), r);
}
const gg = (n, t) => `${n}
Password: ${t}`;
function Mc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 400 \(session\)/.test(n) ? "That device is no longer signed in. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
var pg = /* @__PURE__ */ S("<button>Sign out</button>"), mg = /* @__PURE__ */ S('<li class="svelte-a2hlo7"><span class="svelte-a2hlo7"> <small class="svelte-a2hlo7"> </small></span> <!></li>'), wg = /* @__PURE__ */ S('<button class="all svelte-a2hlo7"> </button>'), _g = /* @__PURE__ */ S('<ul class="svelte-a2hlo7"></ul> <!>', 1), bg = /* @__PURE__ */ S('<p class="svelte-a2hlo7">Not signed in anywhere.</p>');
function Tc(n, t) {
  zt(t, !0);
  let a = oe(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ U(() => t.devices.filter((p) => !p.here)), o = /* @__PURE__ */ U(() => [
    ...t.devices.filter((p) => p.here),
    ...e(s)
  ]), l = (p) => new Date(p * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = aa(), u = Ue(i);
  {
    var c = (p) => {
      var g = _g(), m = Ue(g);
      Mt(m, 21, () => e(o), (w) => w.id, (w, y) => {
        var M = mg(), T = f(M), R = f(T), B = v(R), P = f(B), O = v(T, 2);
        {
          var I = (q) => {
            var A = pg();
            N(() => {
              A.disabled = a(), me(A, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), X("click", A, () => t.onend(e(y))), _(q, A);
          };
          Y(O, (q) => {
            e(y).here || q(I);
          });
        }
        N(
          (q, A) => {
            L(R, `${(e(y).device || "Unknown device") ?? ""} `), L(P, `${q ?? ""} · signed in ${A ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${hg(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), _(w, M);
      });
      var k = v(m, 2);
      {
        var b = (w) => {
          var y = wg(), M = f(y);
          N(() => {
            y.disabled = a(), L(M, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), X("click", y, function(...T) {
            t.onendall?.apply(this, T);
          }), _(w, y);
        };
        Y(k, (w) => {
          e(s).length > 1 && w(b);
        });
      }
      _(p, g);
    }, d = (p) => {
      var g = bg();
      _(p, g);
    };
    Y(u, (p) => {
      t.devices.length ? p(c) : p(d, -1);
    });
  }
  _(n, i), Ot();
}
Bt(["click"]);
const Ec = 40;
function yg(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const nr = (n) => n.trim().split(/\s+/).join(" ");
function xg(n, t, a, r) {
  return r.size ? { action: "name", name: nr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: nr(n), grp: t.grp };
}
const kg = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Sg(n) {
  return kg.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Ac(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
const Dd = globalThis.matchMedia?.("(hover: none)").matches ? "Hold one to see its whole photo." : "Rest on one to see its whole photo.";
function jd(n) {
  const t = document.getElementById(`face-${n.id}`);
  t?.scrollIntoView({ block: "nearest" }), t?.querySelector("button")?.focus({ preventScroll: !0 });
}
function cs(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var Mg = /* @__PURE__ */ S('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), Tg = /* @__PURE__ */ S(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), Eg = /* @__PURE__ */ S('<p class="failed svelte-1wjmhws" role="alert"> </p>'), Ag = /* @__PURE__ */ S('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function Rc(n, t) {
  zt(t, !0);
  let a = oe(t, "account", 3, null), r = oe(t, "busy", 3, !1), s = oe(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ J(Ht(o?.name ?? "")), i = /* @__PURE__ */ J(Ht(o?.people.filter((V) => t.people.some((ve) => ve.id === V)) ?? [])), u = /* @__PURE__ */ J(Ht(o?.unsure ?? !1)), c = /* @__PURE__ */ J(Ht(o ? "" : kc())), d = /* @__PURE__ */ J(
    null
    // how many photographs that is: `{sure, all}`
  );
  const p = /* @__PURE__ */ U(() => e(i).join(",")), g = /* @__PURE__ */ U(() => e(c) !== "" && e(c).length < t.shortest), m = /* @__PURE__ */ U(() => nr(e(l)) && e(i).length && !e(g) && (o || e(c))), k = (V) => `${gt(V)} ${V === 1 ? "photo" : "photos"}`;
  At(() => {
    const V = e(p);
    if (h(d, null), !V) return;
    let ve = !0;
    return qt.accountPhotos(V).then(
      (ne) => ve && h(d, ne),
      () => {
      }
      // the number is only not shown
    ), () => ve = !1;
  });
  const b = (V) => h(
    i,
    e(i).includes(V) ? e(i).filter((ve) => ve !== V) : [...e(i), V],
    !0
  );
  function w(V) {
    V.preventDefault(), !(!e(m) || r()) && t.onsave({
      ...o && { id: o.id },
      name: nr(e(l)),
      people: e(i),
      unsure: e(u),
      ...e(c) && { password: e(c) }
    });
  }
  var y = Ag(), M = f(y), T = v(f(M), 2);
  pl(T, !o);
  var R = v(M, 2), B = v(f(R), 2);
  Mt(B, 21, () => t.people, (V) => V.id, (V, ve) => {
    const ne = /* @__PURE__ */ U(() => e(i).includes(e(ve).id));
    var he = Mg();
    let He;
    var Ze = f(he), Ae = v(Ze), Te = f(Ae);
    N(
      (Ye) => {
        me(he, "aria-pressed", e(ne)), He = Xe(he, 1, "svelte-1wjmhws", null, He, { on: e(ne) }), L(Ze, e(ve).name), L(Te, Ye);
      },
      [
        () => gt(e(u) ? e(ve).all : e(ve).sure)
      ]
    ), X("click", he, () => b(e(ve).id)), _(V, he);
  });
  var P = v(B, 2), O = f(P), I = v(O, 2), q = f(I), A = v(P, 2), D = f(A);
  {
    var E = (V) => {
      var ve = cn("Choose one or more people. A photo is shown if any of them is in it.");
      _(V, ve);
    }, H = (V) => {
      var ve = Tg(), ne = Ue(ve), he = v(ne);
      N(
        (He) => {
          L(ne, `They will see ${He ?? ""}. `), me(he, "href", `/?person=${e(p) ?? ""}`);
        },
        [
          () => k(e(u) ? e(d).all : e(d).sure)
        ]
      ), _(V, ve);
    }, j = (V) => {
      var ve = cn(" ");
      _(V, ve);
    };
    Y(D, (V) => {
      e(i).length ? e(d) ? V(H, 1) : V(j, -1) : V(E);
    });
  }
  var ae = v(R, 2), le = f(ae), we = f(le), pe = v(le, 2), Q = f(pe), W = v(Q, 2), G = v(ae, 2);
  let ee;
  var F = f(G), ie = v(G, 2);
  {
    var te = (V) => {
      var ve = Eg(), ne = f(ve);
      N(() => L(ne, s())), _(V, ve);
    };
    Y(ie, (V) => {
      s() && V(te);
    });
  }
  var re = v(ie, 2), ue = f(re), ge = f(ue), Re = v(ue, 2);
  N(
    (V) => {
      L(q, `Include matches that are less sure${V ?? ""} `), L(we, o ? "New password" : "Password"), me(Q, "placeholder", o ? "Unchanged" : ""), ee = Xe(G, 1, "svelte-1wjmhws", null, ee, { failed: e(g) }), L(F, `At least ${t.shortest ?? ""} characters${o && e(c) ? ". It signs them out everywhere, until they use the new one" : ""}.`), ue.disabled = !e(m) || r(), L(ge, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${gt(e(d).all - e(d).sure)} more` : ""
    ]
  ), _t("submit", y, w), ys(T, () => e(l), (V) => h(l, V)), Th(O, () => e(u), (V) => h(u, V)), ys(Q, () => e(c), (V) => h(c, V)), X("click", W, () => h(c, kc(), !0)), X("click", Re, function(...V) {
    t.oncancel?.apply(this, V);
  }), _(n, y), Ot();
}
Bt(["click"]);
var Rg = /* @__PURE__ */ S('<p class="ended svelte-9lrgvc"> </p>'), Pg = /* @__PURE__ */ S('<div role="status"><!></div>'), zg = /* @__PURE__ */ S('<p class="failed svelte-9lrgvc" role="alert"> </p>'), Og = /* @__PURE__ */ S('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To see what they see, press View beside their name. There is no need to sign in as them, which would remove the photos kept on this device.</p></section>'), Lg = /* @__PURE__ */ S('<p class="svelte-9lrgvc">Loading…</p>'), Cg = /* @__PURE__ */ S('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), Ng = /* @__PURE__ */ S("<button>New account</button>"), Ig = /* @__PURE__ */ S('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!>', 1), Dg = /* @__PURE__ */ S('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>View</button> <button>Change</button> <button>Remove</button></div> <!> <!>', 1), jg = /* @__PURE__ */ S('<li class="svelte-9lrgvc"><!></li>'), Fg = /* @__PURE__ */ S(
  `<!> <ul class="svelte-9lrgvc"><li class="svelte-9lrgvc"><div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc">You</strong><span class="svelte-9lrgvc">All your photos</span></div></div> <!> <!></li> <!></ul> <p class="after svelte-9lrgvc">A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.</p>`,
  1
), Bg = /* @__PURE__ */ S('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Hg(n, t) {
  zt(t, !0);
  const a = (E, H = Zt) => {
    var j = Pg(), ae = f(j);
    {
      var le = (we) => {
        var pe = Rg(), Q = f(pe);
        N(() => L(Q, e(c).said)), _(we, pe);
      };
      Y(ae, (we) => {
        e(c)?.id === H() && we(le);
      });
    }
    _(E, j);
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), u = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(null);
  const d = (E) => `${gt(E)} ${E === 1 ? "photo" : "photos"}`, p = location.origin;
  _n(async () => {
    try {
      h(r, await qt.accounts());
    } catch (E) {
      h(s, Mc(E, 0), !0);
    }
  });
  async function g(E) {
    if (e(o)) return !1;
    h(o, !0), h(s, "");
    try {
      return h(r, await qt.account(E)), !0;
    } catch (H) {
      return h(s, Mc(H, e(r).shortest), !0), !1;
    } finally {
      h(o, !1);
    }
  }
  async function m(E) {
    await g({ action: "save", ...E }) && (h(l, null), h(u, !1), h(i, E.password ? { name: E.name, password: E.password } : null), scrollTo(0, 0));
  }
  function k(E) {
    h(s, ""), h(c, null), h(i, null), h(l, E, !0);
  }
  async function b(E) {
    confirm(`Remove ${E.name}? They are signed out and their password stops working.`) && (h(i, null), h(c, null), await g({ action: "remove", id: E.id }));
  }
  async function w(E, H) {
    if (h(c, null), !await g({
      action: "sign-out",
      ...H ? { session: H.id } : E && { id: E.id }
    })) return;
    const j = H ? H.device || "The device" : E ? `${E.name}, on every device,` : "Every other device", ae = E ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    h(c, { id: E?.id ?? "", said: `${j} is signed out. ${ae}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(gg(p, e(i).password)), h(u, !0);
    } catch {
      h(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var M = Bg(), T = Ue(M);
  zo(T, { title: "Accounts" });
  var R = v(T, 2), B = f(R);
  {
    var P = (E) => {
      var H = zg(), j = f(H);
      N(() => L(j, e(s))), _(E, H);
    };
    Y(B, (E) => {
      e(s) && !e(l) && E(P);
    });
  }
  var O = v(B, 2);
  {
    var I = (E) => {
      var H = Og(), j = f(H), ae = f(j), le = v(j, 4), we = v(f(le), 2), pe = f(we), Q = v(we, 4), W = f(Q), G = v(le, 2), ee = f(G), F = f(ee), ie = v(ee, 2);
      N(() => {
        L(ae, `${e(i).name ?? ""} can sign in now`), L(pe, p), L(W, e(i).password), L(F, e(u) ? "Copied" : "Copy both");
      }), X("click", ee, y), X("click", ie, () => h(i, null)), _(E, H);
    };
    Y(O, (E) => {
      e(i) && E(I);
    });
  }
  var q = v(O, 2);
  {
    var A = (E) => {
      var H = aa(), j = Ue(H);
      {
        var ae = (le) => {
          var we = Lg();
          _(le, we);
        };
        Y(j, (le) => {
          e(s) || le(ae);
        });
      }
      _(E, H);
    }, D = (E) => {
      var H = Fg(), j = Ue(H);
      {
        var ae = (ee) => {
          var F = Cg();
          _(ee, F);
        }, le = (ee) => {
          var F = Ig(), ie = Ue(F), te = v(f(ie), 2);
          {
            var re = (Re) => {
              var V = Ng();
              X("click", V, () => k("new")), _(Re, V);
            };
            Y(te, (Re) => {
              e(l) !== "new" && Re(re);
            });
          }
          var ue = v(ie, 4);
          {
            var ge = (Re) => {
              Rc(Re, {
                get people() {
                  return e(r).people;
                },
                get shortest() {
                  return e(r).shortest;
                },
                get busy() {
                  return e(o);
                },
                get failed() {
                  return e(s);
                },
                onsave: m,
                oncancel: () => h(l, null)
              });
            };
            Y(ue, (Re) => {
              e(l) === "new" && Re(ge);
            });
          }
          _(ee, F);
        };
        Y(j, (ee) => {
          e(r).people.length ? ee(le, -1) : ee(ae);
        });
      }
      var we = v(j, 2), pe = f(we), Q = v(f(pe), 2);
      Tc(Q, {
        get devices() {
          return e(r).devices;
        },
        get busy() {
          return e(o);
        },
        onend: (ee) => w(null, ee),
        onendall: () => w(null, null)
      });
      var W = v(Q, 2);
      a(W, () => "");
      var G = v(pe, 2);
      Mt(G, 17, () => e(r).accounts, (ee) => ee.id, (ee, F) => {
        var ie = jg(), te = f(ie);
        {
          var re = (ge) => {
            Rc(ge, {
              get account() {
                return e(F);
              },
              get people() {
                return e(r).people;
              },
              get shortest() {
                return e(r).shortest;
              },
              get busy() {
                return e(o);
              },
              get failed() {
                return e(s);
              },
              onsave: m,
              oncancel: () => h(l, null)
            });
          }, ue = (ge) => {
            var Re = Dg(), V = Ue(Re), ve = f(V), ne = f(ve), he = f(ne), He = v(ne, 2), Ze = f(He), Ae = v(ve, 2), Te = v(Ae, 2), Ye = v(Te, 2), Qe = v(V, 2);
            Tc(Qe, {
              get devices() {
                return e(F).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (De) => w(e(F), De),
              onendall: () => w(e(F), null)
            });
            var ct = v(Qe, 2);
            a(ct, () => e(F).id), N(
              (De, ot) => {
                L(he, e(F).name), L(Ze, `${De ?? ""} · ${ot ?? ""}`), Te.disabled = e(o), Ye.disabled = e(o);
              },
              [
                () => vg(e(F).people, e(r).people) || "Nobody who is still named",
                () => d(e(F).photos)
              ]
            ), X("click", Ae, () => location.assign(`/as/${e(F).id}/`)), X("click", Te, () => k(e(F).id)), X("click", Ye, () => b(e(F))), _(ge, Re);
          };
          Y(te, (ge) => {
            e(l) === e(F).id ? ge(re) : ge(ue, -1);
          });
        }
        _(ee, ie);
      }), _(E, H);
    };
    Y(q, (E) => {
      e(r) === null ? E(A) : E(D, -1);
    });
  }
  _(n, M), Ot();
}
Bt(["click"]);
const [qg, Wg] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function xr(n, t = "long") {
  return (t === "long" ? qg : Wg).format(_l(n));
}
const Ug = new Intl.DateTimeFormat(void 0, { month: "long" }), Hi = new Intl.DateTimeFormat(void 0, { month: "short" }), Yg = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Fd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function _l(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Kg(n) {
  return n ? { name: Hi.format(_l(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Gg(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = _l(n);
  return {
    month: Hi.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Fd.format(a)
  };
}
function Vg(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = _l(n), s = n.slice(0, 4), o = Yg.format(r), l = Fd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Ug : Hi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const qi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Bd = "photos.days";
function Xg() {
  const n = localStorage.getItem(Bd);
  return qi.some(({ value: t }) => t === n) ? n : "above";
}
function Jg(n) {
  return localStorage.setItem(Bd, n), n;
}
async function vr(n, t) {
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
const Pc = 2e3, za = {
  status: () => vr(""),
  drives: () => vr("/drives"),
  shots: () => vr("/shots"),
  pick: () => vr("/pick", {}),
  scan: (n) => vr("/scan", n === void 0 ? {} : { source: n }),
  add: () => vr("/add", {}),
  stop: () => vr("/stop", {}),
  drop: () => vr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += Pc)
      await vr("/choose", { [n]: t.slice(a, a + Pc) });
  }
}, ui = (n) => `/api/import/t/${n.s}.webp`, Zg = (n) => `/api/import/p/${n.s}.webp`, Qg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, rl = (n) => Qg[n.hint], Hd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", di = (n) => n ? xr(n) : "No reliable date";
function $g(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function bl(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const fi = (n, t, a = t + "s") => `${gt(n)} ${n === 1 ? t : a}`, vi = (n, t) => [n && fi(n, "photo"), t && fi(t, "video")].filter(Boolean).join(" and ");
var ep = /* @__PURE__ */ S('<h2 class="svelte-6fjrsh"> </h2>'), tp = /* @__PURE__ */ S("<section><!> <!></section>");
function Wi(n, t) {
  let a = oe(t, "title", 3, ""), r = oe(t, "middle", 3, !1);
  var s = tp();
  let o;
  var l = f(s);
  {
    var i = (c) => {
      var d = ep(), p = f(d);
      N(() => L(p, a())), _(c, d);
    };
    Y(l, (c) => {
      a() && c(i);
    });
  }
  var u = v(l, 2);
  Po(u, () => t.children), On(s, (c) => Ln?.(c)), N(() => o = Xe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
}
var np = /* @__PURE__ */ S('<span class="where svelte-7wjaef"> </span>'), ap = /* @__PURE__ */ Xn('<path d="m15 25 6.5 6.5L34 18"></path>'), rp = /* @__PURE__ */ Xn('<path d="M24 14v13M24 33.5v.1"></path>'), sp = /* @__PURE__ */ S(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), op = /* @__PURE__ */ S(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), lp = /* @__PURE__ */ S('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), ip = /* @__PURE__ */ S('<li class="dim svelte-7wjaef"> </li>'), cp = /* @__PURE__ */ S('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), up = /* @__PURE__ */ S('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), dp = /* @__PURE__ */ S('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function fp(n, t) {
  zt(t, !0);
  const a = (i) => {
    var u = np(), c = f(u);
    N(
      (d) => {
        me(u, "title", t.batch.source), L(c, d);
      },
      [() => bl(t.batch.source)]
    ), _(i, u);
  }, r = /* @__PURE__ */ U(() => t.batch.summary), s = /* @__PURE__ */ U(() => Object.values(e(r).other).reduce((i, u) => i + u, 0)), o = /* @__PURE__ */ U(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ U(() => [
    [
      "Added",
      vi(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && $n(e(r).bytes)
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
  Wi(n, {
    middle: !0,
    children: (i, u) => {
      var c = dp(), d = Ue(c);
      let p;
      var g = v(f(d));
      {
        var m = (I) => {
          var q = ap();
          _(I, q);
        }, k = (I) => {
          var q = rp();
          _(I, q);
        };
        Y(g, (I) => {
          e(r).complete ? I(m) : I(k, -1);
        });
      }
      var b = v(d, 2);
      {
        var w = (I) => {
          var q = sp(), A = v(Ue(q), 2), D = v(f(A));
          a(D), _(I, q);
        }, y = (I) => {
          var q = op(), A = v(Ue(q), 2), D = f(A);
          a(D), _(I, q);
        }, M = (I) => {
          var q = cp(), A = v(Ue(q), 2), D = f(A), E = v(D);
          a(E);
          var H = v(E), j = v(A, 2), ae = f(j);
          Mt(ae, 17, () => e(r).problems, (pe) => pe.name + pe.why, (pe, Q) => {
            var W = lp(), G = f(W), ee = f(G), F = v(G, 2), ie = f(F);
            N(() => {
              L(ee, e(Q).name), L(ie, e(Q).why);
            }), _(pe, W);
          });
          var le = v(ae, 2);
          {
            var we = (pe) => {
              var Q = ip(), W = f(Q);
              N((G) => L(W, `and ${G ?? ""} more`), [
                () => gt(e(r).problem_count - e(r).problems.length)
              ]), _(pe, Q);
            };
            Y(le, (pe) => {
              e(r).problem_count > e(r).problems.length && pe(we);
            });
          }
          N(
            (pe) => {
              L(D, `${pe ?? ""} in `), L(H, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => fi(e(r).problem_count, "file")]
          ), _(I, q);
        };
        Y(b, (I) => {
          e(r).complete ? I(w) : e(r).checked ? I(M, -1) : I(y, 1);
        });
      }
      var T = v(b, 2);
      Mt(T, 21, () => e(l), ([I, q]) => I, (I, q) => {
        var A = /* @__PURE__ */ U(() => gs(e(q), 2));
        let D = () => e(A)[0], E = () => e(A)[1];
        var H = up(), j = f(H), ae = f(j), le = v(j), we = f(le);
        N(() => {
          L(ae, D()), L(we, E());
        }), _(I, H);
      });
      var R = v(T, 2), B = f(R), P = v(B, 2), O = f(P);
      N(() => {
        p = Xe(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), L(O, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", B, function(...I) {
        t.onread?.apply(this, I);
      }), X("click", P, () => {
        t.onread(), location.assign("/");
      }), _(i, c);
    },
    $$slots: { default: !0 }
  }), Ot();
}
Bt(["click"]);
const na = (
  /** @type {any} */
  globalThis.photosApp ?? null
), us = [];
na && addEventListener("photosback", () => {
  const n = us.pop();
  na.over(us.length), n?.();
});
function vp(n) {
  const t = () => n();
  return us.push(t), na.over(us.length), () => {
    const a = us.indexOf(t);
    a < 0 || (us.splice(a, 1), na.over(us.length));
  };
}
function Wr(n) {
  if (na) return vp(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const hp = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function yl(n) {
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
  const o = lo(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [u, c] = hp[n.key] ?? [];
    if (!u) return;
    const d = t.closest("[data-row]");
    if (d && u === "x") i = lo(d)[lo(d).indexOf(t) + c];
    else if (d) {
      const p = lo(d);
      i = o[o.indexOf(c > 0 ? p[p.length - 1] : p[0]) + c];
    } else if (u === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + c];
    else {
      const p = [...a.querySelectorAll("[data-col]")], g = p[p.indexOf(s) + c], m = g ? lo(g) : [];
      i = m.find((k) => k.dataset.current === "true") ?? m[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function lo(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function sl(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Ks(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var gp = /* @__PURE__ */ S('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), pp = /* @__PURE__ */ S('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ui(n, t) {
  zt(t, !0);
  let a = oe(t, "items", 19, () => []), r = oe(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
  At(() => {
    h(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), h(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), _n(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), _n(() => Wr(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var u = pp();
  _t("pointerdown", mn, (d) => e(s) && !e(s).contains(d.target) && r()()), _t("scroll", mn, () => r()()), _t("blur", mn, () => r()()), _t("keydown", mn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let c;
  Mt(u, 21, a, (d) => d.label, (d, p) => {
    var g = gp(), m = f(g), k = f(m);
    N(() => L(k, e(p).label)), X("click", g, () => i(e(p))), _(d, g);
  }), Cn(u, (d) => h(s, d), () => e(s)), On(u, (d) => Ln?.(d)), N(() => c = Wt(u, "", c, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", u, function(...d) {
    yl?.apply(this, d);
  }), X("contextmenu", u, (d) => d.preventDefault()), _a(1, u, () => sl, () => ({ duration: 140 })), _a(2, u, () => sl, () => ({ duration: 90 })), _(n, u), Ot();
}
Bt(["keydown", "contextmenu", "click"]);
var mp = /* @__PURE__ */ S('<button class="menu svelte-boz1c"> </button>'), wp = /* @__PURE__ */ S('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Ll(n, t) {
  zt(t, !0);
  let a = oe(t, "no", 3, "Keep reviewing"), r = oe(t, "lasting", 3, !1), s = /* @__PURE__ */ J(void 0);
  At(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = wp(), l = f(o), i = f(l), u = f(i), c = v(i, 2);
  Po(c, () => t.children);
  var d = v(c, 2), p = f(d);
  {
    var g = (w) => {
      var y = mp(), M = f(y);
      N(() => L(M, a())), X("click", y, function(...T) {
        t.onno?.apply(this, T);
      }), _(w, y);
    };
    Y(p, (w) => {
      a() && w(g);
    });
  }
  var m = v(p, 2);
  let k;
  var b = f(m);
  On(o, (w) => Ln?.(w)), Cn(o, (w) => h(s, w), () => e(s)), N(() => {
    me(o, "aria-label", t.title), L(u, t.title), k = Xe(m, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), L(b, t.yes);
  }), _t("cancel", o, (w) => {
    w.preventDefault(), t.onno();
  }), X("click", o, (w) => w.target === e(s) && t.onno()), X("keydown", o, (w) => w.stopPropagation()), X("click", m, function(...w) {
    t.onyes?.apply(this, w);
  }), _(n, o), Ot();
}
Bt(["click", "keydown"]);
const rs = 236, _p = 300, Os = 6, Ko = 8, hi = 12, bp = 42, zc = 58, qd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function Wd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Hd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function yp(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Oc(a, s, r, t)), s = [];
  }, l = Wd(n);
  for (const i of new Set(l.map((u) => u.day))) {
    const u = l.filter((d) => d.day === i), c = u.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    a.push({ day: i, top: r, height: zc, indices: c }), r += zc;
    for (const d of u) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (ss([p], t) < rs * 0.8) {
        o();
        const k = [[]];
        for (const w of d.items)
          ss([{ unit: d, items: k.at(-1) }], t) <= rs && k.push([]), k.at(-1).push(w);
        const b = ss([{ unit: d, items: k[0] }], t);
        k.forEach((w, y) => {
          const M = y === k.length - 1;
          r = Oc(a, [{ unit: d, items: w, first: !y, last: M }], r, t, b);
        });
        continue;
      }
      const g = ss(s, t), m = ss([...s, p], t);
      s.length && m < rs && rs / m > g / rs && o(), s.push(p), ss(s, t) <= rs && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Is = (n) => n.unit.items.length > 1;
function Ud(n, t) {
  return Is(n) || Is(t) ? hi : Os;
}
function ss(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Os * (s.items.length - 1) + (Is(s) ? Ko * 2 : 0), o && (a -= Ud(n[o - 1], s));
    for (const l of s.items) r += qd(l);
  }), r ? a / r : 1 / 0;
}
function Oc(n, t, a, r, s = 0) {
  const o = ss(t, r), l = s ? Math.min(o, s) : o <= _p ? o : rs, i = Math.round(l), u = t.some(Is), { first: c, last: d } = t[0], p = u && c ? bp : 0, g = d ? Ko : Os;
  u && n.at(-1)?.panels?.length === 0 && (a += hi - Os);
  const m = [], k = [];
  let b = 0;
  t.forEach((y, M) => {
    M && (b += Ud(t[M - 1], y));
    const T = Math.round(b);
    if (Is(y) && (b += Ko), y.items.forEach((R, B) => {
      B && (b += Os);
      const P = Math.round(b);
      b += qd(R) * l, m.push({ index: R.index, twin: R.twin, x: P, y: p, w: Math.round(b) - P, h: i });
    }), Is(y)) {
      b += Ko;
      const { g: R, size: B } = y.unit, P = s ? r : Math.round(b) - T;
      k.push({ g: R, size: B, x: T, w: P, h: p + i + g, label: c, last: d });
    }
  });
  const w = p + i + (u ? g : 0);
  return n.push({ top: a, height: w, tiles: m, panels: k }), a + w + (u ? d ? hi : 0 : Os);
}
function xp(n, t, a) {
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
function kp(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Cl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Go = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Yd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Sp = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Lc(n, t, a, r = Yd(t)) {
  const s = t.filter((l) => Go[n].has(l, r, a)), o = Wd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((u) => s[u.index] ?? []))
  );
}
function Mp(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((u) => Math.min(1, Math.max(0, u)));
  } catch {
    return null;
  }
}
function Yi(n) {
  try {
    const t = Uint8Array.from(atob(n), (E) => E.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, u = a >> 23, c = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, g = Math.max(3, p ? u ? 5 : 7 : r & 7), m = Math.max(3, p ? r & 7 : u ? 5 : 7);
    let k = u ? 6 : 5, b = 0;
    const w = (E, H, j) => {
      const ae = [];
      for (let le = 0; le < H; le++)
        for (let we = le ? 0 : 1; we * H < E * (H - le); we++) {
          const pe = t[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ae.push((pe / 7.5 - 1) * j);
        }
      return ae;
    }, y = w(g, m, i), M = w(3, 3, c * 1.25), T = w(3, 3, d * 1.25), R = g / m, B = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), P = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), O = document.createElement("canvas");
    O.width = B, O.height = P;
    const I = O.getContext("2d", { willReadFrequently: !0 }), q = I.createImageData(B, P), A = [], D = [];
    for (let E = 0, H = 0; E < P; E++)
      for (let j = 0; j < B; j++, H += 4) {
        let ae = s, le = o, we = l;
        for (let G = 0; G < g; G++) A[G] = Math.cos(Math.PI / B * (j + 0.5) * G);
        for (let G = 0; G < m; G++) D[G] = Math.cos(Math.PI / P * (E + 0.5) * G);
        for (let G = 0, ee = 0; G < m; G++)
          for (let F = G ? 0 : 1; F * m < g * (m - G); F++, ee++)
            ae += y[ee] * A[F] * D[G] * 2;
        for (let G = 0, ee = 0; G < 3; G++)
          for (let F = G ? 0 : 1; F < 3 - G; F++, ee++) {
            const ie = A[F] * D[G] * 2;
            le += M[ee] * ie, we += T[ee] * ie;
          }
        const pe = ae - 2 / 3 * le, Q = (3 * ae - pe + we) / 2, W = Q - we;
        q.data[H] = Math.max(0, Math.min(255, Math.round(255 * Q))), q.data[H + 1] = Math.max(0, Math.min(255, Math.round(255 * W))), q.data[H + 2] = Math.max(0, Math.min(255, Math.round(255 * pe))), q.data[H + 3] = 255;
      }
    return I.putImageData(q, 0, 0), O.toDataURL();
  } catch {
    return null;
  }
}
var Tp = /* @__PURE__ */ S("<span> </span>"), Ep = /* @__PURE__ */ S('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Ap = /* @__PURE__ */ S('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Rp(n, t) {
  zt(t, !0);
  const a = /* @__PURE__ */ U(() => [
    t.best && "Best",
    rl(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Ap();
  let s, o;
  var l = f(r), i = f(l), u = v(l, 2);
  Mt(u, 20, () => e(a), (m) => m, (m, k) => {
    var b = Tp();
    let w;
    var y = f(b);
    N(
      (M) => {
        w = Xe(b, 1, "svelte-1q5l86f", null, w, M), L(y, k);
      },
      [
        () => ({ best: k === "Best", hint: k === rl(t.shot) })
      ]
    ), _(m, b);
  });
  var c = v(u, 2), d = f(c);
  {
    var p = (m) => {
      var k = cn("Discard");
      _(m, k);
    }, g = (m) => {
      var k = Ep(), b = Ue(k), w = f(b);
      N(() => L(w, t.shot.old ? "Turned down before" : "Discarded")), _(m, k);
    };
    Y(d, (m) => {
      t.kept ? m(p) : m(g, -1);
    });
  }
  N(
    (m, k) => {
      s = Xe(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), me(r, "data-shot", t.shot.s), me(r, "data-at", t.box.index), o = Wt(r, "", o, m), me(l, "aria-label", t.shot.files[0]), me(i, "src", k), me(c, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Yi(t.shot.th)})` : null
      }),
      () => ui(t.shot)
    ]
  ), X("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), X("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), X("click", c, function(...m) {
    t.onflip?.apply(this, m);
  }), _(n, r), Ot();
}
Bt(["contextmenu", "click"]);
var Pp = /* @__PURE__ */ S('<span class="hint svelte-nogjv9"> </span>'), zp = /* @__PURE__ */ S('<img alt="" decoding="sync" draggable="false"/>'), Op = /* @__PURE__ */ S('<figcaption class="svelte-nogjv9">New</figcaption>'), Lp = /* @__PURE__ */ S('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Cp = /* @__PURE__ */ S('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Np = /* @__PURE__ */ S('<span class="best svelte-nogjv9">Best</span> ', 1), Ip = /* @__PURE__ */ S('<span class="which svelte-nogjv9"><!> alike</span>'), Dp = /* @__PURE__ */ S('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), jp = /* @__PURE__ */ S('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Fp(n, t) {
  zt(t, !0);
  const a = 15, r = /* @__PURE__ */ U(() => t.members[t.index]), s = /* @__PURE__ */ U(() => e(r).twin ?? t.group.find((ne) => ne.twin)?.twin), o = /* @__PURE__ */ U(() => {
    const ne = t.members.findIndex((Ae) => Ae.g === e(r).g), he = t.members.filter((Ae) => Ae.g === e(r).g).length, He = he > a ? t.index : ne + Math.floor((he - 1) / 2), Ze = Math.max(0, Math.min(He - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(Ze, Ze + a).map((Ae, Te) => ({ item: Ae, at: Ze + Te }));
  }), l = /* @__PURE__ */ U(() => t.members.map((ne, he) => ({ item: ne, at: he })).filter(({ item: ne, at: he }) => Math.abs(he - t.index) < 2 || ne.g === e(r).g && Math.abs(he - t.index) < 12));
  let i = /* @__PURE__ */ J(0), u = /* @__PURE__ */ J(0);
  function c(ne) {
    if (!ne.w || !ne.h) return { w: e(i), h: e(u) };
    const he = Math.min(e(i) / ne.w, e(u) / ne.h);
    return { w: Math.round(ne.w * he), h: Math.round(ne.h * he) };
  }
  let d = /* @__PURE__ */ J(null);
  At(() => {
    e(d).showModal(), e(d).focus();
  });
  let p = /* @__PURE__ */ J(null);
  At(() => {
    t.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var g = jp(), m = f(g), k = f(m), b = f(k), w = v(k, 2), y = f(w), M = v(w, 2);
  {
    var T = (ne) => {
      var he = Pp(), He = f(he);
      N((Ze) => L(He, Ze), [() => rl(e(r))]), _(ne, he);
    }, R = /* @__PURE__ */ U(() => rl(e(r)));
    Y(M, (ne) => {
      e(R) && ne(T);
    });
  }
  var B = v(M, 4), P = f(B), O = v(B, 2);
  On(O, (ne) => Ln?.(ne));
  var I = v(m, 2), q = f(I);
  On(q, (ne) => Ln?.(ne));
  var A = v(q, 2);
  let D;
  var E = f(A);
  Mt(E, 21, () => e(l), ({ item: ne, at: he }) => ne.s, (ne, he) => {
    let He = () => e(he).item, Ze = () => e(he).at;
    const Ae = /* @__PURE__ */ U(() => c(He()));
    var Te = zp();
    let Ye, Qe;
    N(
      (ct, De) => {
        me(Te, "src", ct), Ye = Xe(Te, 1, "svelte-nogjv9", null, Ye, { now: Ze() === t.index }), Qe = Wt(Te, "", Qe, De);
      },
      [
        () => Zg(He()),
        () => ({
          width: `${e(Ae).w ?? ""}px`,
          height: `${e(Ae).h ?? ""}px`,
          "background-image": `url(${ui(He()) ?? ""})`
        })
      ]
    ), _(ne, Te);
  });
  var H = v(E, 2);
  {
    var j = (ne) => {
      var he = Op();
      _(ne, he);
    };
    Y(H, (ne) => {
      e(s) && ne(j);
    });
  }
  var ae = v(A, 2);
  {
    var le = (ne) => {
      const he = /* @__PURE__ */ U(() => c(e(s)));
      var He = Lp(), Ze = f(He), Ae = f(Ze);
      let Te;
      var Ye = v(Ze, 2), Qe = f(Ye);
      N(
        (ct) => {
          me(Ae, "src", `/d/${e(s).s ?? ""}.webp?now`), Te = Wt(Ae, "", Te, {
            width: `${e(he).w ?? ""}px`,
            height: `${e(he).h ?? ""}px`
          }), L(Qe, `Already in your library${ct ?? ""}`);
        },
        [
          () => e(s).t ? `, ${di(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(ne, He);
    };
    Y(ae, (ne) => {
      e(s) && ne(le);
    });
  }
  var we = v(ae, 2);
  On(we, (ne) => Ln?.(ne));
  var pe = v(I, 2), Q = f(pe);
  Mt(Q, 21, () => e(o), ({ item: ne, at: he }) => ne.s, (ne, he) => {
    let He = () => e(he).item, Ze = () => e(he).at;
    var Ae = Cp();
    let Te;
    var Ye = f(Ae);
    N(
      (Qe) => {
        Te = Xe(Ae, 1, "small svelte-nogjv9", null, Te, {
          now: Ze() === t.index,
          out: !t.kept[He().s],
          linked: Ze() > 0 && t.members[Ze() - 1].g === He().g
        }), me(Ae, "aria-label", He().files[0]), me(Ye, "src", Qe);
      },
      [() => ui(He())]
    ), X("click", Ae, () => t.ongo(Ze() - t.index)), _(ne, Ae);
  }), Cn(Q, (ne) => h(p, ne), () => e(p));
  var W = v(Q, 2), G = f(W);
  {
    var ee = (ne) => {
      var he = Ip(), He = f(he);
      {
        var Ze = (Te) => {
          var Ye = Np(), Qe = v(Ue(Ye));
          N(() => L(Qe, ` of ${t.group.length ?? ""}`)), _(Te, Ye);
        }, Ae = (Te) => {
          var Ye = cn();
          N((Qe) => L(Ye, `${Qe ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), _(Te, Ye);
        };
        Y(He, (Te) => {
          t.best ? Te(Ze) : Te(Ae, -1);
        });
      }
      _(ne, he);
    };
    Y(G, (ne) => {
      t.group.length > 1 && ne(ee);
    });
  }
  var F = v(G, 2);
  let ie;
  var te = f(F), re = v(F, 2), ue = f(re), ge = v(ue), Re = f(ge), V = v(re, 2);
  {
    var ve = (ne) => {
      var he = Dp();
      X("click", he, function(...He) {
        t.onbest?.apply(this, He);
      }), _(ne, he);
    };
    Y(V, (ne) => {
      t.group.length > 1 && ne(ve);
    });
  }
  On(W, (ne) => Ln?.(ne)), Cn(g, (ne) => h(d, ne), () => e(d)), N(
    (ne, he, He, Ze) => {
      me(g, "aria-label", e(r).files[0]), L(b, ne), L(y, `${he ?? ""}${He ?? ""} · ${Ze ?? ""}`), L(P, `${t.index + 1} of ${t.members.length ?? ""}`), q.disabled = t.index === 0, D = Xe(A, 1, "svelte-nogjv9", null, D, { out: !t.kept[e(r).s] }), we.disabled = t.index === t.members.length - 1, ie = Xe(F, 1, "state svelte-nogjv9", null, ie, { gone: !t.kept[e(r).s] }), L(te, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(ue, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Re, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => di(Hd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => $n(e(r).bytes)
    ]
  ), _t("cancel", g, (ne) => {
    ne.preventDefault(), t.onclose();
  }), _t("wheel", g, (ne) => ne.preventDefault()), X("click", O, function(...ne) {
    t.onclose?.apply(this, ne);
  }), X("click", q, () => t.ongo(-1)), sr(E, "clientWidth", (ne) => h(i, ne)), sr(E, "clientHeight", (ne) => h(u, ne)), X("click", we, () => t.ongo(1)), X("click", re, function(...ne) {
    t.onflip?.apply(this, ne);
  }), _(n, g), Ot();
}
Bt(["click"]);
var Bp = /* @__PURE__ */ S('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Hp = /* @__PURE__ */ S('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), qp = /* @__PURE__ */ S('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Wp = /* @__PURE__ */ S("<div><!></div>"), Up = /* @__PURE__ */ S('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Yp = /* @__PURE__ */ S('<div class="row svelte-1bn1j5r"><!> <!></div>'), Kp = /* @__PURE__ */ S('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Gp = /* @__PURE__ */ S('<p class="empty svelte-1bn1j5r"> </p>'), Vp = /* @__PURE__ */ S('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Xp = /* @__PURE__ */ S('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Cc = /* @__PURE__ */ S("<li> </li>"), Jp = /* @__PURE__ */ S('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Zp = /* @__PURE__ */ S("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Qp = /* @__PURE__ */ S('<kbd class="svelte-1bn1j5r"> </kbd>'), $p = /* @__PURE__ */ S('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), e1 = /* @__PURE__ */ S('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), t1 = /* @__PURE__ */ S('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function n1(n, t) {
  zt(t, !0);
  let a = oe(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), o = /* @__PURE__ */ J(Ht({})), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J("all"), c = /* @__PURE__ */ J([]), d = /* @__PURE__ */ J(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ J(
    !1
    // drawn round it once a key has been used
  ), g = !1, m = /* @__PURE__ */ J(!1), k = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ J([]), w = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ J(0), M = /* @__PURE__ */ J(0), T = /* @__PURE__ */ J(800), R = /* @__PURE__ */ J(56);
  const B = /* @__PURE__ */ U(() => Yd(e(s))), P = /* @__PURE__ */ U(() => new Set([...e(B).values()].filter((se) => se.length > 1).map((se) => Cl(se).s))), O = /* @__PURE__ */ U(() => yp(e(c), e(y))), I = /* @__PURE__ */ U(() => e(O).rows.filter((se) => se.top + se.height > e(M) - r && se.top < e(M) + e(T) + r)), q = /* @__PURE__ */ U(() => {
    const se = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const de of e(s))
      e(o)[de.s] ? (se.keeping += 1, se.bytes += de.bytes, de.k === "video" && (se.videos += 1)) : de.old || (se.discarding += 1);
    return se;
  }), A = /* @__PURE__ */ U(() => vi(e(q).keeping - e(q).videos, e(q).videos)), D = /* @__PURE__ */ U(() => Object.keys(Go).map((se) => [
    se,
    e(s).reduce((de, Ce) => de + (Go[se].has(Ce, e(B), e(o)) ? 1 : 0), 0)
  ]));
  async function E() {
    try {
      h(s, Sp((await za.shots()).shots)), h(o, Object.fromEntries(e(s).map((se) => [se.s, se.keep])), !0), e(l) ? h(c, Lc(e(u), e(s), e(o))) : await le(j.view ?? e(u)), h(l, !0);
    } catch (se) {
      h(i, se.message, !0);
    }
  }
  const H = "photos.import.places";
  let j = {};
  const ae = () => {
    e(l) && (j = {
      ...j,
      of: t.batch.created_at,
      view: e(u),
      [e(u)]: scrollY
    }, sessionStorage.setItem(H, JSON.stringify(j)));
  };
  _n(() => {
    const se = JSON.parse(sessionStorage.getItem(H) ?? "{}");
    se.of === t.batch.created_at && (j = se), E();
  });
  async function le(se) {
    ae();
    const de = se === e(u) && e(l) ? 0 : j[se] ?? 0;
    h(u, se, !0), h(c, Lc(se, e(s), e(o), e(B))), h(d, 0), h(p, g = !1, !0), await Ka(), scrollTo(0, de);
  }
  let we = Promise.resolve();
  function pe(se) {
    for (const [de, Ce] of se) e(o)[de] = Ce;
    we = we.then(async () => {
      try {
        for (const de of [!0, !1]) {
          const Ce = se.filter((Oe) => Oe[1] === de).map((Oe) => Oe[0]);
          Ce.length && await za.choose(de ? "keep" : "discard", Ce);
        }
        h(i, "");
      } catch (de) {
        await E(), h(i, `That was not saved. ${de.message}`);
      }
    });
  }
  function Q(se) {
    const de = se.filter(([Ce, Oe]) => e(o)[Ce.s] !== Oe).map(([Ce, Oe]) => [Ce.s, Oe]);
    return de.length ? (h(b, [
      ...e(b),
      de.map(([Ce, Oe]) => [Ce, !Oe])
    ]), pe(de), !0) : !1;
  }
  function W() {
    const se = e(b).at(-1);
    if (!se) return;
    h(b, e(b).slice(0, -1)), pe(se);
    const de = e(c).findIndex((Ce) => Ce.s === se[0][0]);
    de >= 0 && te(de);
  }
  const G = (se, de) => Q(e(B).get(se).map((Ce) => [Ce, de]));
  function ee(se) {
    const de = Cl(e(B).get(se));
    Q(e(B).get(se).map((Ce) => [Ce, Ce === de])), e(m) && e(c).includes(de) && te(e(c).indexOf(de));
  }
  function F(se) {
    h(d, se, !0), g = h(m, !0);
  }
  function ie(se) {
    const de = [
      { label: "Open", run: () => F(e(c).indexOf(se)) },
      {
        label: e(o)[se.s] ? "Discard" : "Keep",
        run: () => Q([[se, !e(o)[se.s]]])
      }
    ];
    return e(B).get(se.g).length < 2 ? de : [
      ...de,
      {
        label: "Keep only the best alike",
        run: () => ee(se.g)
      },
      { label: "Keep all alike", run: () => G(se.g, !0) },
      { label: "Discard all alike", run: () => G(se.g, !1) }
    ];
  }
  async function te(se) {
    h(d, Math.min(Math.max(se, 0), e(c).length - 1), !0), h(p, g = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ka();
    const de = re(e(d));
    if (!de) return;
    const Ce = e(R) + 30;
    de.top < scrollY ? scrollTo({ top: de.top - 12 }) : de.top + de.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: de.top + de.height + Ce - innerHeight + 90 });
  }
  const re = (se) => e(O).rows.find((de) => de.tiles?.some((Ce) => Ce.index === se));
  function ue() {
    const se = re(e(d)), de = se && se.top + e(R) + 30 - scrollY;
    return g && se && de + se.height > e(R) && de < innerHeight;
  }
  function ge(se) {
    if (!se.movementX && !se.movementY) return;
    const de = se.target.closest("[data-shot]");
    de && (h(d, Number(de.dataset.at), !0), g = !0, h(p, !1));
  }
  function Re(se) {
    if (e(k) || e(w) || !e(c).length || se.altKey || se.metaKey) return;
    const de = se.key.length === 1 ? se.key.toLowerCase() : se.key, Ce = e(c)[e(d)];
    if (se.ctrlKey) {
      if (de !== "z") return;
      W();
    } else if (de === "Escape") h(m, !1);
    else if (de === "?") h(k, "keys");
    else if (de === "u") W();
    else {
      if ((de === "Enter" || de === " ") && se.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (V.has(de)) {
        if (!e(m) && !ue()) te(ne());
        else if (e(m) && (de === "ArrowUp" || de === "ArrowDown"))
          te(kp(e(c), e(d), de === "ArrowDown" ? 1 : -1));
        else if (de.startsWith("Arrow")) te(xp(e(O).rows, e(d), de));
        else if (de === "Enter" || de === " ")
          h(m, !e(m)), h(p, !0);
        else if (de === "a") G(Ce.g, !0);
        else if (de === "b") ee(Ce.g);
        else if (de === "k") Q([[Ce, !0]]);
        else if ((de === "x" || de === "Delete") && se.shiftKey) G(Ce.g, !1);
        else if (de === "x" || de === "Delete") {
          const Oe = e(o)[Ce.s];
          Q([[Ce, !Oe]]), Oe && e(m) && te(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !se.ctrlKey && de.length === 1 && h(p, g, !0), se.preventDefault();
  }
  const V = /* @__PURE__ */ new Set([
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
  function ve(se) {
    const de = se.filter((Ce) => e(c)[Ce].k === "video").length;
    return vi(se.length - de, de);
  }
  function ne() {
    return e(O).rows.find((de) => de.tiles?.some((Ce) => Ce.index !== void 0) && de.top >= scrollY)?.tiles.find((de) => de.index !== void 0).index ?? 0;
  }
  function he(se) {
    const de = e(B).get(se.g), Ce = de.filter((ye) => e(o)[ye.s]), Oe = se.size < de.length ? `${se.size} of ${de.length} alike` : `${de.length} alike`;
    return {
      several: de.length > 1,
      says: de.length > 1 ? Oe : "Like one you have",
      twin: de.length > 1 && de.some((ye) => ye.twin) ? "and like one you have" : "",
      keeping: Ce.length < de.length ? `keeping ${Ce.length ? gt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === Cl(de),
      all: Ce.length === de.length,
      none: !Ce.length
    };
  }
  var He = t1();
  _t("keydown", mn, Re), _t("pagehide", mn, ae);
  var Ze = Ue(He);
  zo(Ze, {
    wide: !0,
    get height() {
      return e(R);
    },
    set height(se) {
      h(R, se, !0);
    },
    children: (se, de) => {
      var Ce = aa(), Oe = Ue(Ce);
      Mt(Oe, 17, () => e(D), ([ye, Ke]) => ye, (ye, Ke) => {
        var Le = /* @__PURE__ */ U(() => gs(e(Ke), 2));
        let Ne = () => e(Le)[0], it = () => e(Le)[1];
        var mt = aa(), St = Ue(mt);
        {
          var ft = ($) => {
            var ke = Bp();
            let We;
            var st = f(ke), yt = v(st), xt = f(yt);
            N(
              (dt) => {
                We = Xe(ke, 1, "menu", null, We, { on: e(u) === Ne() }), me(ke, "aria-pressed", e(u) === Ne()), L(st, `${Go[Ne()].label ?? ""} `), L(xt, dt);
              },
              [() => gt(it())]
            ), X("click", ke, () => le(Ne())), _($, ke);
          };
          Y(St, ($) => {
            (it() || Ne() === "all" || Ne() === e(u)) && $(ft);
          });
        }
        _(ye, mt);
      }), _(se, Ce);
    },
    $$slots: { default: !0 }
  });
  var Ae = v(Ze, 2);
  let Te;
  var Ye = f(Ae);
  let Qe;
  Mt(Ye, 21, () => e(I), (se) => se.top, (se, de) => {
    var Ce = aa(), Oe = Ue(Ce);
    {
      var ye = (Le) => {
        var Ne = Yp();
        let it;
        var mt = f(Ne);
        Mt(mt, 17, () => e(de).panels, (ft) => ft.x, (ft, $) => {
          var ke = Wp();
          let We, st;
          var yt = f(ke);
          {
            var xt = (dt) => {
              const wt = /* @__PURE__ */ U(() => he(e($)));
              var Be = qp(), vt = Ue(Be), Dt = f(vt), Pt = f(Dt), Tt = v(Dt, 2);
              {
                var Vt = (Ee) => {
                  var nt = cn();
                  N((Je) => L(nt, Je), [
                    () => [e(wt).twin, e(wt).keeping].filter(Boolean).join(", ")
                  ]), _(Ee, nt);
                };
                Y(Tt, (Ee) => {
                  e($).w > 480 && Ee(Vt);
                });
              }
              var an = v(vt, 2);
              {
                var Me = (Ee) => {
                  var nt = Hp(), Je = Ue(nt), tt = v(Je, 2), ht = v(tt, 2);
                  N(() => {
                    Je.disabled = e(wt).best, tt.disabled = e(wt).all, ht.disabled = e(wt).none;
                  }), X("click", Je, () => ee(e($).g)), X("click", tt, () => G(e($).g, !0)), X("click", ht, () => G(e($).g, !1)), _(Ee, nt);
                };
                Y(an, (Ee) => {
                  e(wt).several && Ee(Me);
                });
              }
              N(() => L(Pt, e(wt).says)), _(dt, Be);
            };
            Y(yt, (dt) => {
              e($).label && dt(xt);
            });
          }
          N(() => {
            We = Xe(ke, 1, "panel svelte-1bn1j5r", null, We, { first: e($).label, last: e($).last }), st = Wt(ke, "", st, {
              left: `${e($).x ?? ""}px`,
              width: `${e($).w ?? ""}px`,
              height: `${e($).h ?? ""}px`
            });
          }), _(ft, ke);
        });
        var St = v(mt, 2);
        Mt(St, 17, () => e(de).tiles, (ft) => ft.twin ? `twin ${ft.x}` : e(c)[ft.index].s, (ft, $) => {
          var ke = aa(), We = Ue(ke);
          {
            var st = (xt) => {
              var dt = Up();
              let wt;
              var Be = f(dt);
              N(() => {
                wt = Wt(dt, "", wt, {
                  left: `${e($).x ?? ""}px`,
                  top: `${e($).y ?? ""}px`,
                  width: `${e($).w ?? ""}px`,
                  height: `${e($).h ?? ""}px`
                }), me(Be, "src", `/t/${e($).twin.s ?? ""}.webp?now`);
              }), _(xt, dt);
            }, yt = (xt) => {
              const dt = /* @__PURE__ */ U(() => e(c)[e($).index]);
              {
                let wt = /* @__PURE__ */ U(() => e(P).has(e(dt).s)), Be = /* @__PURE__ */ U(() => e(p) && e(d) === e($).index);
                Rp(xt, {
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
                    return e(wt);
                  },
                  get focused() {
                    return e(Be);
                  },
                  onopen: () => F(e($).index),
                  onflip: () => Q([[e(dt), !e(o)[e(dt).s]]]),
                  onmenu: (vt) => {
                    vt.preventDefault(), h(d, e($).index, !0), h(w, { x: vt.clientX, y: vt.clientY, shot: e(dt) });
                  }
                });
              }
            };
            Y(We, (xt) => {
              e($).twin ? xt(st) : xt(yt, -1);
            });
          }
          _(ft, ke);
        }), N(() => it = Wt(Ne, "", it, {
          top: `${e(de).top ?? ""}px`,
          height: `${e(de).height ?? ""}px`
        })), _(Le, Ne);
      }, Ke = (Le) => {
        var Ne = Kp();
        let it;
        var mt = f(Ne), St = v(mt), ft = f(St);
        N(
          ($, ke) => {
            it = Wt(Ne, "", it, { top: `${e(de).top ?? ""}px` }), L(mt, `${$ ?? ""} `), L(ft, ke);
          },
          [
            () => di(e(de).day),
            () => ve(e(de).indices)
          ]
        ), _(Le, Ne);
      };
      Y(Oe, (Le) => {
        e(de).tiles ? Le(ye) : Le(Ke, -1);
      });
    }
    _(se, Ce);
  });
  var ct = v(Ye, 2);
  {
    var De = (se) => {
      var de = Gp(), Ce = f(de);
      N(() => L(Ce, e(u) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(se, de);
    };
    Y(ct, (se) => {
      e(l) && !e(c).length && se(De);
    });
  }
  var ot = v(Ae, 2);
  {
    var Ie = (se) => {
      var de = Xp(), Ce = f(de);
      {
        var Oe = (xt) => {
          var dt = Vp(), wt = f(dt);
          N(() => L(wt, e(i) || a())), _(xt, dt);
        };
        Y(Ce, (xt) => {
          (e(i) || a()) && xt(Oe);
        });
      }
      var ye = v(Ce, 2), Ke = f(ye);
      let Le;
      var Ne = v(f(Ke)), it = f(Ne), mt = v(Ne, 4);
      let St;
      var ft = f(mt), $ = v(Ke, 2), ke = v($, 2), We = v(ke, 2), st = v(We, 2), yt = f(st);
      On(ye, (xt) => Ln?.(xt)), N(
        (xt, dt, wt) => {
          Le = Wt(Ke, "", Le, xt), L(it, dt), St = Xe(mt, 1, "svelte-1bn1j5r", null, St, { some: e(q).discarding }), L(ft, wt), We.disabled = !e(b).length, st.disabled = !e(l), L(yt, e(A) ? `Add ${e(A)}` : "Finish");
        },
        [
          () => ({ "--digits": `${gt(e(s).length).length ?? ""}ch` }),
          () => gt(e(q).keeping),
          () => gt(e(q).discarding)
        ]
      ), X("click", $, () => h(k, "cancel")), X("click", ke, () => h(k, "keys")), X("click", We, W), X("click", st, () => h(k, "add")), _(se, de);
    };
    Y(ot, (se) => {
      (e(l) || e(i)) && se(Ie);
    });
  }
  var $e = v(ot, 2);
  {
    var _e = (se) => {
      {
        let de = /* @__PURE__ */ U(() => ie(e(w).shot));
        Ui(se, {
          get x() {
            return e(w).x;
          },
          get y() {
            return e(w).y;
          },
          get items() {
            return e(de);
          },
          onclose: () => h(w, null)
        });
      }
    };
    Y($e, (se) => {
      e(w) && se(_e);
    });
  }
  var xe = v($e, 2);
  {
    var ze = (se) => {
      const de = /* @__PURE__ */ U(() => e(B).get(e(c)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ U(() => e(P).has(e(c)[e(d)].s));
        Fp(se, {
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
            return e(de);
          },
          ongo: (Oe) => te(e(d) + Oe),
          onflip: () => Q([
            [
              e(c)[e(d)],
              !e(o)[e(c)[e(d)].s]
            ]
          ]),
          onbest: () => ee(e(c)[e(d)].g),
          onclose: () => h(m, !1)
        });
      }
    };
    Y(xe, (se) => {
      e(m) && e(c)[e(d)] && se(ze);
    });
  }
  var qe = v(xe, 2);
  {
    var rt = (se) => {
      {
        let de = /* @__PURE__ */ U(() => e(A) ? `Add ${e(A)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ U(() => e(A) ? `Add ${e(A)}` : "Finish");
        Ll(se, {
          get title() {
            return e(de);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => h(k, ""),
          onyes: async () => {
            h(k, ""), await we, t.onadd();
          },
          children: (Oe, ye) => {
            var Ke = Jp(), Le = f(Ke);
            {
              var Ne = (ke) => {
                var We = Cc(), st = f(We);
                N((yt) => L(st, `${yt ?? ""} will be copied into the library.`), [() => $n(e(q).bytes)]), _(ke, We);
              };
              Y(Le, (ke) => {
                e(A) && ke(Ne);
              });
            }
            var it = v(Le, 2);
            {
              var mt = (ke) => {
                var We = Cc(), st = f(We);
                N((yt) => L(st, `The ${yt ?? ""} discarded will be remembered as turned down.`), [() => gt(e(q).discarding)]), _(ke, We);
              };
              Y(it, (ke) => {
                e(q).discarding && ke(mt);
              });
            }
            var St = v(it, 2), ft = v(f(St)), $ = f(ft);
            N(
              (ke) => {
                me(ft, "title", t.batch.source), L($, ke);
              },
              [() => bl(t.batch.source)]
            ), _(Oe, Ke);
          },
          $$slots: { default: !0 }
        });
      }
    }, at = (se) => {
      Ll(se, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => h(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (de, Ce) => {
          var Oe = Zp();
          _(de, Oe);
        },
        $$slots: { default: !0 }
      });
    }, bt = (se) => {
      Ll(se, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => h(k, ""),
        onyes: () => h(k, ""),
        children: (de, Ce) => {
          var Oe = e1(), ye = Ue(Oe);
          Mt(
            ye,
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
            ([Ke, Le]) => Ke,
            (Ke, Le) => {
              var Ne = /* @__PURE__ */ U(() => gs(Le, 2));
              let it = () => e(Ne)[0], mt = () => e(Ne)[1];
              var St = $p(), ft = Ue(St);
              Mt(ft, 20, () => it().split(" "), (We) => We, (We, st) => {
                var yt = Qp(), xt = f(yt);
                N(() => L(xt, st)), _(We, yt);
              });
              var $ = v(ft, 2), ke = f($);
              N(() => L(ke, mt())), _(Ke, St);
            }
          ), _(de, Oe);
        },
        $$slots: { default: !0 }
      });
    };
    Y(qe, (se) => {
      e(k) === "add" ? se(rt) : e(k) === "cancel" ? se(at, 1) : e(k) === "keys" && se(bt, 2);
    });
  }
  N(() => {
    Te = Wt(Ae, "", Te, { "padding-top": `${e(R) + 30}px` }), Qe = Wt(Ye, "", Qe, { height: `${e(O).height ?? ""}px` });
  }), Ah("y", () => e(M), (se) => h(M, se, !0)), Td("innerHeight", (se) => h(T, se, !0)), X("pointermove", Ye, ge), sr(Ye, "clientWidth", (se) => h(y, se)), _(n, He), Ot();
}
Bt(["click", "pointermove"]);
var a1 = /* @__PURE__ */ S('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), r1 = /* @__PURE__ */ S('<div class="drive none svelte-n43wxv"> </div>'), s1 = /* @__PURE__ */ S('<p class="error svelte-n43wxv" role="alert"> </p>'), o1 = /* @__PURE__ */ S(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function l1(n, t) {
  zt(t, !0);
  let a = oe(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J(void 0);
  async function c() {
    h(s, (await za.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  _n(() => {
    c();
    const g = setInterval(c, 4e3);
    return () => clearInterval(g);
  });
  async function d() {
    h(o, !0), h(i, "");
    try {
      const g = (await za.pick()).path;
      g && (h(r, g, !0), await Ka(), e(
        u
        // Enter is all that is left to press
      ).focus());
    } catch (g) {
      h(i, g.message, !0);
    } finally {
      h(o, !1);
    }
  }
  async function p(g) {
    h(l, g, !0), h(i, ""), await t.onscan(g), h(l, "");
  }
  Wi(n, {
    title: "Where are the new photos?",
    children: (g, m) => {
      var k = o1(), b = v(Ue(k), 2);
      Mt(
        b,
        17,
        () => e(s) ?? [],
        (A) => A.path,
        (A, D) => {
          var E = a1(), H = v(f(E), 2), j = f(H), ae = f(j), le = v(j, 2), we = f(le), pe = v(H, 2), Q = f(pe);
          N(
            (W, G) => {
              E.disabled = !!e(l), me(E, "title", e(D).path), L(ae, e(D).label || "Card"), L(we, `${W ?? ""} · ${G ?? ""} on it`), L(Q, e(l) === e(D).path ? "Starting…" : "Find new photos");
            },
            [
              () => bl(e(D).path, 40),
              () => $n(e(D).used)
            ]
          ), X("click", E, () => p(e(D).path)), _(A, E);
        },
        (A) => {
          var D = r1(), E = f(D);
          N(() => L(E, e(s) ? "Put a card in and it will show up here." : "")), _(A, D);
        }
      );
      var w = v(b, 2), y = v(f(w), 2), M = f(y);
      pl(M, !0);
      var T = v(M, 2), R = f(T), B = v(T, 2);
      let P;
      var O = f(B);
      Cn(B, (A) => h(u, A), () => e(u));
      var I = v(w, 2);
      {
        var q = (A) => {
          var D = s1(), E = f(D);
          N(() => L(E, e(i) || a())), _(A, D);
        };
        Y(I, (A) => {
          (e(i) || a()) && A(q);
        });
      }
      N(
        (A, D) => {
          me(M, "title", e(r)), T.disabled = e(o), L(R, e(o) ? "Choosing…" : "Choose…"), P = Xe(B, 1, "menu", null, P, A), B.disabled = D, L(O, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), _t("submit", w, (A) => {
        A.preventDefault(), p(e(r));
      }), ys(M, () => e(r), (A) => h(r, A)), X("click", T, d), _(g, k);
    },
    $$slots: { default: !0 }
  }), Ot();
}
Bt(["click"]);
var i1 = /* @__PURE__ */ S('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), c1 = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), u1 = /* @__PURE__ */ S('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), d1 = /* @__PURE__ */ S('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), f1 = /* @__PURE__ */ S('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), v1 = /* @__PURE__ */ S('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), h1 = /* @__PURE__ */ S('<button class="menu">Cancel import</button>'), g1 = /* @__PURE__ */ S('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), p1 = /* @__PURE__ */ S('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), m1 = /* @__PURE__ */ S('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function w1(n, t) {
  zt(t, !0);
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
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => e(l) ? e(o).indexOf(e(l).step) : 0), u = /* @__PURE__ */ U(() => e(l)?.step === "reading" || e(l)?.step === "copying"), c = (k) => e(u) ? $n(k) : gt(k), d = /* @__PURE__ */ U(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ U(() => e(d) > 0.05 ? $g(e(l).left) : ""), g = /* @__PURE__ */ U(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), m = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Wi(n, {
      get title() {
        return e(k);
      },
      children: (b, w) => {
        var y = m1(), M = Ue(y), T = f(M), R = v(M, 2);
        {
          var B = (P) => {
            var O = p1(), I = Ue(O);
            Us(I, () => e(i), (W) => {
              var G = i1();
              let ee;
              var F = f(G);
              let ie;
              N(
                (te) => {
                  ee = Xe(G, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !e(d) }), me(G, "aria-label", a[e(o)[e(i)]]), me(G, "aria-valuenow", te), ie = Wt(F, "", ie, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(W, G);
            });
            var q = v(I, 2), A = f(q), D = f(A), E = v(A, 2), H = f(E), j = v(q, 2);
            Mt(j, 22, () => e(o), (W) => W, (W, G, ee) => {
              var F = u1();
              let ie;
              var te = f(F), re = f(te);
              {
                var ue = (Re) => {
                  var V = c1();
                  _(Re, V);
                };
                Y(re, (Re) => {
                  e(ee) < e(i) && Re(ue);
                });
              }
              var ge = v(te);
              N(() => {
                me(F, "aria-current", e(ee) === e(i) ? "step" : void 0), ie = Xe(F, 1, "svelte-1p70u5a", null, ie, {
                  done: e(ee) < e(i),
                  now: e(ee) === e(i),
                  still: !t.running
                }), L(ge, ` ${a[G] ?? ""}`);
              }), _(W, F);
            });
            var ae = v(j, 2);
            {
              var le = (W) => {
                var G = f1(), ee = f(G), F = f(ee), ie = f(F), te = v(F), re = f(te), ue = v(ee, 2);
                Mt(ue, 17, () => e(g), ([ge, Re]) => ge, (ge, Re) => {
                  var V = /* @__PURE__ */ U(() => gs(e(Re), 2));
                  let ve = () => e(V)[0], ne = () => e(V)[1];
                  var he = d1(), He = f(he), Ze = f(He), Ae = v(He), Te = f(Ae);
                  N(
                    (Ye) => {
                      Xe(he, 1, wl(ve()), "svelte-1p70u5a"), L(Ze, Ye), L(Te, ne());
                    },
                    [
                      () => t.batch?.files ? gt(t.batch.counts[ve()] ?? 0) : "–"
                    ]
                  ), _(ge, he);
                }), N(
                  (ge, Re) => {
                    L(ie, ge), L(re, `found${Re ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? gt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${$n(t.batch.bytes)}` : ""
                  ]
                ), _(W, G);
              };
              Y(ae, (W) => {
                e(s) || W(le);
              });
            }
            var we = v(ae, 2);
            {
              var pe = (W) => {
                var G = v1(), ee = v(f(G), 2);
                X("click", ee, function(...F) {
                  t.onstop?.apply(this, F);
                }), _(W, G);
              }, Q = (W) => {
                var G = g1(), ee = f(G);
                let F;
                var ie = f(ee), te = v(ee, 2);
                {
                  var re = (ge) => {
                    var Re = h1();
                    X("click", Re, function(...V) {
                      t.oncancel?.apply(this, V);
                    }), _(ge, Re);
                  };
                  Y(te, (ge) => {
                    e(s) || ge(re);
                  });
                }
                var ue = v(te, 2);
                N(
                  (ge) => {
                    F = Xe(ee, 1, "svelte-1p70u5a", null, F, ge), L(ie, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), X("click", ue, function(...ge) {
                  t.oncontinue?.apply(this, ge);
                }), _(W, G);
              };
              Y(we, (W) => {
                t.running ? W(pe) : W(Q, -1);
              });
            }
            N(
              (W) => {
                L(D, `${W ?? ""} `), L(H, t.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${c(e(l).done)} of ${c(e(l).total)}` : ""
              ]
            ), _(P, O);
          };
          Y(R, (P) => {
            t.running !== "drop" && P(B);
          });
        }
        N(
          (P) => {
            me(M, "title", t.batch?.source), L(T, `${P ?? ""} `);
          },
          [
            () => t.batch ? bl(t.batch.source, 72) : ""
          ]
        ), _(b, y);
      },
      $$slots: { default: !0 }
    });
  }
  Ot();
}
Bt(["click"]);
var _1 = /* @__PURE__ */ S('<p class="quiet svelte-1aecffl"> </p>'), b1 = /* @__PURE__ */ S("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), y1 = /* @__PURE__ */ S('<!> <main class="svelte-1aecffl"><!></main>', 1);
function x1(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(Ht(localStorage.getItem(s)));
  const l = /* @__PURE__ */ U(() => e(a)?.batch ?? null), i = /* @__PURE__ */ U(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function u() {
    try {
      h(a, await za.status(), !0), h(r, "");
    } catch (b) {
      h(r, b.message, !0);
    }
  }
  async function c(b) {
    try {
      await b(), await u();
    } catch (w) {
      await u(), h(r, w.message, !0);
    }
  }
  At(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], w = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : w ?? "Add photos";
  }), _n(() => {
    let b = 0;
    const w = async () => {
      (e(a) === null || e(a).running || !e(r)) && await u(), b = setTimeout(w, e(a)?.running ? 600 : 5e3);
    };
    return w(), () => clearTimeout(b);
  });
  function d() {
    h(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var p = aa(), g = Ue(p);
  {
    var m = (b) => {
      {
        let w = /* @__PURE__ */ U(() => e(a).error || e(r));
        n1(b, {
          get batch() {
            return e(l);
          },
          onadd: () => c(za.add),
          oncancel: () => c(za.drop),
          get error() {
            return e(w);
          }
        });
      }
    }, k = (b) => {
      var w = y1(), y = Ue(w);
      zo(y, {});
      var M = v(y, 2), T = f(M);
      {
        var R = (q) => {
          var A = _1(), D = f(A);
          N(() => L(D, e(r) || "Loading…")), _(q, A);
        }, B = (q) => {
          var A = b1();
          _(q, A);
        }, P = (q) => {
          {
            let A = /* @__PURE__ */ U(() => e(r) || e(a).error);
            l1(q, {
              onscan: (D) => c(() => za.scan(D)),
              get error() {
                return e(A);
              }
            });
          }
        }, O = (q) => {
          fp(q, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, I = (q) => {
          {
            let A = /* @__PURE__ */ U(() => e(i) === "start" ? null : e(l)), D = /* @__PURE__ */ U(() => e(r) || e(a).error);
            w1(q, {
              get batch() {
                return e(A);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(D);
              },
              onstop: () => c(za.stop),
              oncontinue: () => c(() => e(i) === "adding" ? za.add() : za.scan()),
              oncancel: () => c(za.drop)
            });
          }
        };
        Y(T, (q) => {
          e(a) === null ? q(R) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? q(P, 2) : e(i) === "done" && !e(a).running ? q(O, 3) : q(I, -1) : q(B, 1);
        });
      }
      _(b, w);
    };
    Y(g, (b) => {
      e(i) === "review" && !e(a).running ? b(m) : b(k, -1);
    });
  }
  _(n, p), Ot();
}
class k1 {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Ju(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const S1 = /\(.+\)/, M1 = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class T1 extends k1 {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = S1.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => M1.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => th(s, "change", o)
    );
  }
}
const Gs = "G:\\photos", Nc = [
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
      value: t ? `${Gs}\\${t}\\${n.key}` : `${Gs}\\${n.key}`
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
function Kd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Gs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ki(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function E1(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Ic = { width: "wide", height: "tall", long_edge: "on the long side" };
function ol(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Ic)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Ic[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function A1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Gd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && A1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Do = (n, t = Zt, a = Zt, r = Zt, s = Zt) => {
  var o = R1(), l = f(o), i = f(l), u = v(l, 2), c = f(u), d = f(c), p = v(c, 2), g = f(p);
  N(
    (m, k) => {
      Xe(l, 1, wl(t()), "svelte-1vgp6n7"), L(i, a()), L(d, m), L(g, k);
    },
    [
      () => r() === void 0 ? "…" : gt(r()),
      () => r() === void 0 ? "" : $n(s())
    ]
  ), _(n, o);
};
var R1 = /* @__PURE__ */ S('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), P1 = /* @__PURE__ */ S('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function z1(n, t) {
  zt(t, !0);
  let a = oe(t, "counts", 3, null), r = oe(t, "files", 3, null), s = oe(t, "filesAt", 3, null), o = oe(t, "stale", 3, !1), l = oe(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => r() === "loading");
  var u = P1(), c = f(u);
  let d;
  var p = v(f(c), 2), g = f(p);
  Do(g, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = v(g, 2);
  Do(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(c, 2), b = v(f(k), 2), w = f(b);
  let y;
  var M = f(w);
  Do(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var T = v(M, 2);
  Do(T, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var R = v(w, 2), B = f(R), P = v(b, 2);
  let O;
  var I = f(P);
  {
    var q = (H) => {
      var j = cn("This can take half a minute.");
      _(H, j);
    }, A = (H) => {
      var j = cn("Rules changed since this count. Recounting can take half a minute.");
      _(H, j);
    }, D = (H) => {
      var j = cn();
      N(() => L(j, `Saved rules only, counted at ${s() ?? ""}.`)), _(H, j);
    }, E = (H) => {
      var j = cn("Not counted yet.");
      _(H, j);
    };
    Y(I, (H) => {
      e(i) ? H(q) : o() ? H(A, 1) : r() ? H(D, 2) : H(E, -1);
    });
  }
  N(() => {
    d = Xe(c, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Xe(w, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), R.disabled = e(i), L(B, e(i) ? "Counting…" : "Recount"), O = Xe(P, 1, "svelte-1vgp6n7", null, O, { stale: o() });
  }), X("click", R, function(...H) {
    t.onfiles?.apply(this, H);
  }), _(n, u), Ot();
}
Bt(["click"]);
function Vd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function O1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function L1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Xd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Dc = "";
var C1 = /* @__PURE__ */ S('<span class="badge"> </span>'), N1 = /* @__PURE__ */ S('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), I1 = /* @__PURE__ */ S('<button class="link">Name people</button>'), D1 = /* @__PURE__ */ S('<button class="link">Share</button>'), j1 = /* @__PURE__ */ S('<button class="link">Clear</button>'), F1 = /* @__PURE__ */ S('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), B1 = /* @__PURE__ */ S('<span class="n"> </span>'), H1 = /* @__PURE__ */ S('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), q1 = /* @__PURE__ */ S('<p class="quiet svelte-19tg5h7"> </p>'), W1 = /* @__PURE__ */ S('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), U1 = /* @__PURE__ */ S('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Jd(n, t) {
  zt(t, !0);
  let a = oe(t, "dimensions", 19, () => []), r = oe(t, "filters", 19, () => ({})), s = oe(t, "onfilter", 3, () => {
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
  }, i = (R) => {
    const [B, P] = [
      l[a()[R - 1]?.name],
      l[a()[R].name]
    ];
    return B !== void 0 && P !== void 0 && B !== P;
  };
  let u = /* @__PURE__ */ J(Ht(Dc)), c = /* @__PURE__ */ J("");
  const d = (R) => r()[R] ?? [], p = /* @__PURE__ */ U(() => a().find((R) => R.name === e(u)) ?? a().find((R) => d(R.name).length > 0) ?? a().find(({ one: R, options: B }) => !R && B.length > 3) ?? // a list worth a look
  a()[0]), g = /* @__PURE__ */ U(() => e(c).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ U(() => (e(p)?.options ?? []).filter((R) => e(g).every((B) => R.label.toLowerCase().includes(B))));
  function k(R) {
    h(u, Dc = R, !0), h(c, "");
  }
  function b(R) {
    R.key !== "Escape" || !e(c) || (R.preventDefault(), R.stopPropagation(), h(c, ""));
  }
  var w = U1(), y = f(w);
  Mt(y, 23, a, (R) => R.name, (R, B, P, O) => {
    const I = /* @__PURE__ */ U(() => d(e(B).name).length);
    var q = N1();
    let A;
    var D = f(q), E = f(D), H = v(D, 2);
    {
      var j = (ae) => {
        var le = C1(), we = f(le);
        N(() => L(we, e(I))), _(ae, le);
      };
      Y(H, (ae) => {
        e(I) && ae(j);
      });
    }
    N(
      (ae) => {
        A = Xe(q, 1, "item kind svelte-19tg5h7", null, A, ae), me(q, "aria-selected", e(B) === e(p)), me(q, "data-current", e(B) === e(p)), L(E, e(B).title);
      },
      [
        () => ({
          here: e(B) === e(p),
          starts: i(e(P))
        })
      ]
    ), X("click", q, () => k(e(B).name)), _(R, q);
  });
  var M = v(y, 2);
  {
    var T = (R) => {
      var B = W1(), P = f(B), O = f(P), I = f(O), q = v(O, 2);
      {
        var A = (pe) => {
          var Q = I1();
          X("click", Q, () => location.assign("/people")), _(pe, Q);
        }, D = (pe) => {
          var Q = D1();
          X("click", Q, () => location.assign("/accounts")), _(pe, Q);
        };
        Y(q, (pe) => {
          e(p).name === "person" && !wn ? pe(A) : e(p).name === "person" && hs && pe(D, 1);
        });
      }
      var E = v(q, 2);
      {
        var H = (pe) => {
          var Q = j1();
          X("click", Q, () => s()(e(p).name, [])), _(pe, Q);
        }, j = /* @__PURE__ */ U(() => d(e(p).name).length);
        Y(E, (pe) => {
          e(j) && pe(H);
        });
      }
      var ae = v(P, 2);
      {
        var le = (pe) => {
          var Q = F1();
          N(() => me(Q, "aria-label", `Search ${e(p).title ?? ""}`)), X("keydown", Q, b), ys(Q, () => e(c), (W) => h(c, W)), _(pe, Q);
        };
        Y(ae, (pe) => {
          e(p).options.length > o && pe(le);
        });
      }
      var we = v(ae, 2);
      Mt(
        we,
        21,
        () => e(m),
        (pe) => pe.value,
        (pe, Q) => {
          const W = /* @__PURE__ */ U(() => O1(e(p), r(), e(Q).value));
          var G = H1();
          let ee;
          var F = f(G), ie = v(F, 2), te = f(ie), re = v(ie, 2);
          {
            var ue = (ge) => {
              var Re = B1(), V = f(Re);
              N((ve) => L(V, ve), [() => gt(e(Q).count)]), _(ge, Re);
            };
            Y(re, (ge) => {
              e(Q).count !== null && ge(ue);
            });
          }
          N(() => {
            ee = Xe(G, 1, "item", null, ee, { on: e(W) }), me(G, "role", e(p).one ? "radio" : "checkbox"), me(G, "aria-checked", e(W)), me(G, "title", e(Q).label), Xe(F, 1, wl(e(p).one ? "tickmark" : "box")), L(te, e(Q).label);
          }), X("click", G, () => s()(e(p).name, L1(e(p), r(), e(Q).value))), _(pe, G);
        },
        (pe) => {
          var Q = q1(), W = f(Q);
          N((G) => L(W, G), [
            () => e(c) ? `Nothing matches “${e(c).trim()}”` : "Nothing here"
          ]), _(pe, Q);
        }
      ), N(() => {
        me(B, "aria-label", e(p).title), L(I, e(p).title), me(we, "role", e(p).one ? "radiogroup" : null), me(we, "aria-label", e(p).one ? e(p).title : null);
      }), _(R, B);
    };
    Y(M, (R) => {
      e(p) && R(T);
    });
  }
  _(n, w), Ot();
}
Bt(["click", "keydown"]);
const Zd = "photolib.mix";
function Y1(n, t) {
  return n[t.name] ?? t.start;
}
function K1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Qd(n) {
  return Object.keys(n).length > 0;
}
function jc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Fc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function G1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function V1() {
  try {
    const n = JSON.parse(localStorage.getItem(Zd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function X1(n) {
  try {
    localStorage.setItem(Zd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var J1 = /* @__PURE__ */ S('<button class="link">Reset</button>'), Z1 = /* @__PURE__ */ S('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Q1 = /* @__PURE__ */ S('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), $1 = /* @__PURE__ */ S('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function $d(n, t) {
  zt(t, !0);
  let a = oe(t, "groups", 19, () => []), r = oe(t, "mix", 19, () => ({})), s = oe(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ J(Ht({ ...r() }));
  const l = Id((y) => s()(y), 220);
  Ed(() => l.now(ac(e(o))));
  const i = /* @__PURE__ */ U(() => a().flatMap((y) => y.sliders));
  function u(y, M) {
    h(o, K1(e(o), y, M), !0), l(ac(e(o)));
  }
  function c(y) {
    h(o, y, !0), l.now(y);
  }
  var d = $1(), p = f(d), g = v(f(p), 2), m = v(g, 2);
  {
    var k = (y) => {
      var M = J1();
      X("click", M, () => c({})), _(y, M);
    }, b = /* @__PURE__ */ U(() => Qd(e(o)));
    Y(m, (y) => {
      e(b) && y(k);
    });
  }
  var w = v(p, 2);
  Mt(w, 21, a, (y) => y.title, (y, M) => {
    var T = Q1(), R = f(T), B = f(R), P = v(R, 2);
    Mt(P, 17, () => e(M).sliders, (O) => O.name, (O, I) => {
      const q = /* @__PURE__ */ U(() => Y1(e(o), e(I)));
      var A = Z1();
      let D;
      var E = f(A), H = f(E), j = v(E, 2);
      let ae;
      var le = f(j);
      N(
        (we) => {
          me(A, "title", e(I).about), D = Xe(A, 1, "svelte-1t49skv", null, D, { moved: e(I).name in e(o) }), L(H, e(I).label), ae = Wt(j, "", ae, { "--at": (e(q) + 100) / 200 }), wr(le, e(q)), me(le, "aria-label", e(I).label), me(le, "aria-valuetext", we);
        },
        [
          () => e(q) === 0 ? "Not counted" : `${Math.abs(e(q))}% ${e(q) < 0 ? "less" : "more"}`
        ]
      ), X("input", le, (we) => u(e(I), we.currentTarget.valueAsNumber)), X("dblclick", le, () => u(e(I), e(I).start)), _(O, A);
    }), N(() => L(B, e(M).title)), _(y, T);
  }), X("click", g, () => c(G1(e(i)))), _(n, d), Ot();
}
Bt(["click", "input", "dblclick"]);
var em = /* @__PURE__ */ S('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function io(n, t) {
  zt(t, !0);
  let a = oe(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  _n(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = em();
  let o;
  var l = f(s);
  Po(l, () => t.children), Cn(s, (i) => h(r, i), () => e(r)), On(s, (i) => Ln?.(i)), N(() => {
    me(s, "aria-label", t.label), o = Wt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    yl?.apply(this, i);
  }), _a(1, s, () => sl, () => ({ duration: 180 })), _a(2, s, () => sl, () => ({ duration: 110 })), _(n, s), Ot();
}
Bt(["keydown"]);
var tm = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), nm = /* @__PURE__ */ S('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), am = /* @__PURE__ */ S('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), rm = /* @__PURE__ */ S("<!> <!>", 1), sm = /* @__PURE__ */ S('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), om = /* @__PURE__ */ S('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function ef(n, t) {
  zt(t, !0);
  let a = oe(t, "offered", 3, null), r = oe(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(t, "none", 3, !1), o = oe(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => a()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? a()?.default);
  let u = /* @__PURE__ */ J(null);
  function c(T) {
    const R = { ...t.stacking, ...T };
    r().photos > 0 ? h(u, R, !0) : o()(R);
  }
  function d(T) {
    T !== e(i) && c({ level: T === a().default ? null : T });
  }
  var p = om(), g = f(p), m = v(f(g), 2);
  let k;
  var b = v(g, 2);
  {
    var w = (T) => {
      var R = rm(), B = Ue(R);
      {
        var P = (q) => {
          var A = nm(), D = v(f(A), 2);
          Mt(D, 21, () => e(l), (j) => j.value, (j, ae) => {
            var le = tm();
            let we;
            var pe = f(le);
            N(() => {
              we = Xe(le, 1, "segment", null, we, { on: e(ae).value === e(i) }), me(le, "aria-checked", e(ae).value === e(i)), L(pe, e(ae).label);
            }), X("click", le, () => d(e(ae).value)), _(j, le);
          });
          var E = v(D, 2), H = f(E);
          N((j) => L(H, j), [
            () => e(l).find((j) => j.value === e(i))?.hint ?? ""
          ]), _(q, A);
        };
        Y(B, (q) => {
          e(l).length && q(P);
        });
      }
      var O = v(B, 2);
      {
        var I = (q) => {
          var A = am();
          _(q, A);
        };
        Y(O, (q) => {
          s() && q(I);
        });
      }
      _(T, R);
    };
    Y(b, (T) => {
      t.stacking.on && T(w);
    });
  }
  var y = v(b, 2);
  {
    var M = (T) => {
      var R = sm(), B = f(R), P = f(B), O = v(B, 2), I = f(O), q = v(I, 2);
      N(
        (A) => L(P, `This clears your selection of ${A ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => gt(r().photos)]
      ), X("click", I, () => h(u, null)), X("click", q, () => {
        const A = e(u);
        h(u, null), o()(A);
      }), _(T, R);
    };
    Y(y, (T) => {
      e(u) && T(M);
    });
  }
  N(() => {
    me(g, "aria-checked", t.stacking.on), k = Xe(m, 1, "switch", null, k, { on: t.stacking.on });
  }), X("click", g, () => c({ on: !t.stacking.on })), _(n, p), Ot();
}
Bt(["click"]);
var lm = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), im = /* @__PURE__ */ S('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), cm = /* @__PURE__ */ S('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function tf(n, t) {
  zt(t, !0);
  let a = oe(t, "disabled", 3, !1);
  var r = cm(), s = v(f(r), 2);
  Mt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = im(), u = f(i);
    {
      var c = (k) => {
        var b = lm();
        N(() => me(b, "src", `/f/${e(l).face ?? ""}`)), _(k, b);
      };
      Y(u, (k) => {
        e(l).face && k(c);
      });
    }
    var d = v(u, 2), p = f(d), g = v(d, 2), m = f(g);
    N(
      (k) => {
        i.disabled = a(), L(p, `Not ${e(l).name ?? ""}`), L(m, `${k ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => gt(e(l).photos)]
    ), X("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), Ot();
}
Bt(["click"]);
var um = /* @__PURE__ */ S('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function dm(n, t) {
  zt(t, !0);
  let a = oe(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ U(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  _n(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = um();
  let i;
  var u = f(l);
  tf(u, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Cn(l, (c) => h(s, c), () => e(s)), On(l, (c) => Ln?.(c)), N(() => i = Wt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), X("keydown", l, function(...c) {
    yl?.apply(this, c);
  }), _a(1, l, () => Ks, () => ({ duration: 160 })), _a(2, l, () => Ks, () => ({ duration: 100 })), _(n, l), Ot();
}
Bt(["keydown"]);
const Dn = 4, Qs = 220, nf = 380, ll = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Bc = 384, fm = 0.9;
function vm(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Bc ? !1 : Math.max(t, a) * r >= Bc * fm;
}
const hm = 3;
function af(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (ll[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function xl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Gi = 28, gi = 34, gm = 24, il = 28, rf = 14, Hc = 6, pm = 2, mm = 0.375, wm = 0.95, _m = 2e-3, bm = 0.01, ym = 0.12, xm = 960, km = 0.02, Sm = 800, Mm = 640, Tm = 1.5, Em = 3, Am = [1, 0.9, 0.8, 0.7], sf = 76, qc = 48, Gn = (n) => n.t ?? 0;
function pi(n, t, a) {
  return t === 0 || Gn(n[t]) !== Gn(n[t - 1]) ? !0 : Ur(n, t, a) !== Ur(n, t - 1, a);
}
const Vi = 8;
function Ur(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Vi && s < n.length && Gn(n[s]) === Gn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Wc = 2 ** 20;
function Rm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), u = new Int32Array(l.length), c = t > 0 && t < n.length && Gn(n[t]) !== Gn(n[t - 1]);
  let d = s && t > 0 && !c ? Ur(n, t - 1, s) : void 0;
  for (let g = t; g < n.length; g++) {
    const m = Math.round(xl(n[g]) * Wc) / Wc, k = s ? Ur(n, g, s) : d;
    l[g - t + 1] = l[g - t] + m, i[g - t + 1] = i[g - t] + m * af(r, n[g]), u[g - t + 1] = u[g - t] + (k === d ? 0 : 1), d = k;
  }
  const p = (g, m) => u[m - t] - u[g - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (g, m) => l[m - t] - l[g - t],
    /** How many days start from `a` up to `b`. */
    started: p,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (g) => p(g, g + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(g, m) {
      const k = p(g + 1, m), b = o ? (il + Dn) * p(g, m) + rf * k : (Gi - Dn) * k;
      return (a - Dn * (m - g - 1) - b + i[m - t] - i[g - t]) / (l[m - t] - l[g - t]);
    }
  };
}
function Pm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const u = t - n, c = new Uint8Array(u);
  for (let b = n, w; b < t; b = w) {
    for (w = b + 1; w < t && !l(w); ) w++;
    (s || !l(b) || o(b, w) < a * wm) && c.fill(1, b - n, w - n);
  }
  const d = (b) => b === n || b === t || l(b) || c[b - n] === 1, p = new Float64Array(u + 1).fill(1 / 0), g = new Int32Array(u + 1), m = new Uint8Array(u + 1);
  p[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const w = b === t ? r : l(b), y = c[b - 1 - n];
    for (let M = b - 1; M >= n && !(c[M - n] !== y || y && !s && i(M + 1, b)); M--) {
      if (!d(M)) continue;
      const T = o(M, b);
      let R = Math.log(T / a) ** 2;
      if (T < a && R >= p[b - n]) break;
      let B = 0;
      if (T > a) {
        const O = _m + (w ? bm : ym) * (1 - a / T);
        b === t && !r ? R = 0 : !s && O < R && ([R, B] = [O, 1]);
      }
      s && !l(M) && i(M + 1, b) && (R += km);
      const P = p[M - n] + R;
      P < p[b - n] && (p[b - n] = P, g[b - n] = M, m[b - n] = B);
    }
  }
  const k = [];
  for (let b = t; b > n; b = k[0].from) {
    const w = g[b - n];
    k.unshift({ from: w, to: b, height: o(w, b), short: m[b - n] === 1 });
  }
  return k;
}
function zm(n, t, a, r, s, o, l, i, u) {
  const c = r || !l ? n.length : n.length - Vi, d = Rm(n, t, a, o, l, i), p = a <= Mm && u >= nf, g = p ? a * Tm : u / (1 + mm * u / a), m = p ? a * Em : Sm, k = a <= xm;
  let b = t, w = t;
  for (; b < c; ) {
    for (; w < c && d.wide(b, w) * g < a * Hc; ) w++;
    const y = d.wide(b, w) * g < a * Hc;
    if (y && !r) break;
    const M = Pm(b, w, g, y, k, d);
    y || (M.length = Math.max(1, M.length - pm));
    for (const T of M) {
      const R = T.short || T.height > m;
      s(T.from, T.to, Math.round(R ? g : T.height), R), b = T.to;
    }
  }
  return b;
}
function Vo(n, t, a, r, s, o, l = null, i = !1, u = Qs) {
  for (; ; ) {
    const c = a < t.length ? Gn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Gn(t[d]) === c; ) d++;
    const p = d < t.length, g = p ? t.slice(0, d) : t;
    if (a = Om(n, g, a, r, p || s, o, l, i, u * Am[c]), !p) return a;
  }
}
function Om(n, t, a, r, s, o, l, i, u) {
  const c = n[n.length - 1];
  let d = c ? c.top + c.height + Dn : 0;
  return zm(t, a, r, s, (g, m, k, b = !1) => {
    const w = [];
    for (let R = g; l && R < m; R++) {
      if (!pi(t, R, l)) continue;
      const B = Ur(t, R, l), O = R === 0 || Gn(t[R]) !== Gn(t[R - 1]) ? void 0 : Ur(t, R - 1, l);
      w.push({ at: R, day: B, month: O === void 0 || B?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const y = Gn(t[g]), M = y > 0 && (g === 0 || Gn(t[g - 1]) !== y), T = (w.length && !i ? gi + (g > 0 && !M ? gm : 0) : 0) + (M ? sf : 0);
    n.push({ top: d + T, height: k, from: g, to: m, lead: T, loose: b, days: w, beside: i, part: M ? y : 0 }), d += T + k + Dn;
  }, o, l, i, u);
}
function kr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += il + Dn + (l > n.from ? rf : 0) : l > n.from && (o += Gi - Dn));
    const i = af(r, t[l]), u = Math.round(xl(t[l]) * (n.height - i)), c = l === n.to - 1 && !n.loose && o + u > a * 0.8 ? a - o : u;
    s.push({ index: l, x: o, w: c, dy: i }), o += c + Dn;
  }
  return s;
}
function Nl(n, t, a, r) {
  const s = Lm(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + sf - qc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: qc }, ...s];
}
function Lm(n, t, a, r) {
  if (!n.days.length) return [];
  const s = kr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Dn - il;
    return { ...o, beside: !0, leads: l === 0, x: i, w: il, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], u = n.days[l + 1], c = u ? s[u.at - n.from].x - Gi / 2 : a;
    return { ...o, x: i.x, w: c - i.x, top: n.top - gi, height: gi };
  });
}
function Cm(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function go(n, t) {
  return ll[n] ? Cm(t, ll[n].steps.length) : [];
}
function Xi(n, t, a, r) {
  const { steps: s, lean: o } = ll[n], l = Math.min(o, a * 0.1 / s.reduce((u, c) => u + c, 0));
  let i = 0;
  return s.slice(0, t).map((u, c) => {
    i += u;
    const d = 1 - 2 * i * l / a, p = (g) => ({ y: -g - r * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + hm * (c + 1) / t) };
  });
}
function Il(n, t, a, r, s) {
  const o = Qn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const u = n[i];
    if (!(u.top > r.bottom || u.top + u.height < r.top))
      for (const c of kr(u, t, a, s))
        u.top + c.dy > r.bottom || c.x <= r.right && c.x + c.w >= r.left && l.push(c.index);
  }
  return l;
}
function Qn(n, t, a) {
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
const Vs = [95, 125, 165, Qs, 290, nf], Ji = Vs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Vs[t - 1] * n)), n] : [n]);
function Ds(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ji.reduce((a, r) => t(r) < t(a) ? r : a);
}
const ko = Vs[0], Zi = Vs[Vs.length - 1], of = "photos.zoom";
function wo(n, t, a = Vs) {
  const r = Ds(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function lf(n) {
  return 100 * Math.log(n / ko) / Math.log(Zi / ko);
}
function cf(n) {
  return Math.round(ko * (Zi / ko) ** (n / 100));
}
function Nm() {
  const n = Number(localStorage.getItem(of));
  return n >= ko && n <= Zi ? n : Qs;
}
function Im(n) {
  return localStorage.setItem(of, String(n)), n;
}
var Dm = /* @__PURE__ */ S('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), jm = /* @__PURE__ */ S('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Uc(n, t) {
  zt(t, !0);
  const a = (p, g = Zt, m = Zt, k = Zt, b = Zt, w = Zt, y = Zt, M = Zt, T = Zt) => {
    const R = /* @__PURE__ */ U(() => wo(t.size, g()));
    var B = Dm(), P = f(B), O = f(P);
    N(() => {
      me(B, "title", k()), me(B, "aria-label", m()), me(B, "aria-disabled", e(R) === null), me(O, "x", b()), me(O, "y", w()), me(O, "width", y()), me(O, "height", M()), me(O, "rx", T());
    }), X("click", B, () => e(R) !== null && t.onzoom(e(R))), _(p, B);
  }, r = /* @__PURE__ */ U(() => lf(t.size));
  function s(p) {
    const g = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!g) return;
    p.preventDefault();
    const m = wo(t.size, g, Ji);
    m !== null && t.onzoom(m);
  }
  var o = jm(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let u;
  var c = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (p) => {
      u = Wt(i, "", u, { "--at": e(r) / 100 }), me(c, "aria-valuetext", `${p ?? ""} pixels tall`), wr(c, e(r));
    },
    [() => Ds(t.size)]
  ), X("keydown", c, s), X("input", c, (p) => t.onzoom(cf(p.currentTarget.valueAsNumber))), _(n, o), Ot();
}
Bt(["click", "keydown", "input"]);
var Fm = /* @__PURE__ */ S('<span class="badge"> </span>'), Bm = /* @__PURE__ */ S("Filters<!>", 1), Hm = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), qm = /* @__PURE__ */ S('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Wm = /* @__PURE__ */ S('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Um = /* @__PURE__ */ S('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ym = /* @__PURE__ */ S('<button class="link svelte-zne36e">Clear all</button>'), Km = /* @__PURE__ */ S("<div><!> <!></div>"), Gm = /* @__PURE__ */ S('<button class="menu on viewing svelte-zne36e" title="Back to Accounts"><span class="svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Vm = /* @__PURE__ */ S('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Xm = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Jm = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), Zm = /* @__PURE__ */ S('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Qm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), $m = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), e0 = /* @__PURE__ */ S('<!> <button class="item" data-item=""><span class="name"> </span></button>', 1), t0 = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), n0 = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col=""><!></div>'), a0 = /* @__PURE__ */ S('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), r0 = /* @__PURE__ */ S("<button>Stack these</button>"), s0 = /* @__PURE__ */ S('<button class="menu go"> </button>'), o0 = /* @__PURE__ */ S('<span class="in svelte-zne36e"> </span>'), l0 = /* @__PURE__ */ S('<button><span class="name svelte-zne36e"> </span> <!></button>'), i0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), c0 = /* @__PURE__ */ S('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), u0 = /* @__PURE__ */ S('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), d0 = /* @__PURE__ */ S('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), f0 = /* @__PURE__ */ S('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function v0(n, t) {
  zt(t, !0);
  const a = (Be, vt = Zt, Dt) => {
    let Pt = /* @__PURE__ */ Mo(() => Si(Dt?.(), !1));
    var Tt = Hm();
    let Vt;
    var an = f(Tt);
    {
      var Me = (tt) => {
        var ht = cn();
        N(() => L(ht, e(Re))), _(tt, ht);
      }, Ee = (tt) => {
        var ht = cn("Style");
        _(tt, ht);
      }, nt = (tt) => {
        var ht = Bm(), Rt = v(Ue(ht));
        {
          var Ut = (Ct) => {
            var Yt = Fm(), Lt = f(Yt);
            N(() => L(Lt, e(V))), _(Ct, Yt);
          };
          Y(Rt, (Ct) => {
            e(V) && Ct(Ut);
          });
        }
        _(tt, ht);
      }, Je = (tt) => {
        var ht = cn();
        N(() => L(ht, i().on ? "Stacks" : "Stacks off")), _(tt, ht);
      };
      Y(an, (tt) => {
        vt() === "sort" ? tt(Me) : vt() === "mix" ? tt(Ee, 1) : vt() === "filters" ? tt(nt, 2) : tt(Je, -1);
      });
    }
    N(() => {
      Vt = Xe(Tt, 1, "menu svelte-zne36e", null, Vt, { open: e(G) === vt(), on: e(Pt) }), me(Tt, "aria-expanded", e(G) === vt());
    }), X("click", Tt, (tt) => Ye(vt(), tt)), _(Be, Tt);
  };
  let r = oe(t, "facets", 3, null), s = oe(t, "filters", 19, () => ({})), o = oe(t, "sort", 3, "newest"), l = oe(t, "dates", 3, null), i = oe(t, "stacking", 19, () => ({ on: !1, level: null })), u = oe(t, "total", 3, null), c = oe(t, "tiles", 3, null), d = oe(t, "stacked", 3, null), p = oe(t, "loading", 3, !1), g = oe(t, "day", 3, null), m = oe(t, "selecting", 3, !1), k = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = oe(t, "onfilter", 3, () => {
  }), w = oe(t, "onsort", 3, () => {
  }), y = oe(t, "mixes", 3, null), M = oe(t, "mix", 19, () => ({})), T = oe(t, "onmix", 3, () => {
  }), R = oe(t, "ondates", 3, () => {
  }), B = oe(t, "onstack", 3, () => {
  }), P = oe(t, "onzoom", 3, () => {
  }), O = oe(t, "onclear", 3, () => {
  }), I = oe(t, "onday", 3, () => {
  }), q = oe(t, "onleaveday", 3, () => {
  }), A = oe(t, "onselecting", 3, () => {
  }), D = oe(t, "oncopy", 3, () => {
  }), E = oe(t, "ondeselect", 3, () => {
  }), H = oe(t, "onstackthese", 3, null), j = oe(t, "ontakeout", 3, null), ae = oe(t, "seeingOut", 3, !1), le = oe(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), we = oe(t, "onnot", 3, () => {
  }), pe = oe(t, "fixing", 3, !1), Q = oe(t, "ontriage", 3, () => {
  }), W = oe(t, "onsignout", 3, null), G = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ee = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(0), ie = /* @__PURE__ */ J(null);
  const te = /* @__PURE__ */ U(() => c() ?? u()), re = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), ue = /* @__PURE__ */ U(() => Vd(r(), s())), ge = /* @__PURE__ */ U(() => r()?.sorts ?? []), Re = /* @__PURE__ */ U(() => e(ge).find((Be) => Be.value === o())?.label ?? o()), V = /* @__PURE__ */ U(() => Object.values(s()).reduce((Be, vt) => Be + vt.length, 0)), ve = /* @__PURE__ */ U(() => Xd(e(ue), s()));
  function ne(Be) {
    b()(Be.dimension, s()[Be.dimension].filter((vt) => vt !== Be.value));
  }
  let he = /* @__PURE__ */ J(!1);
  const He = /* @__PURE__ */ U(() => e(G) === "filters" ? e(he) : e(ve).length > 0), Ze = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ae = /* @__PURE__ */ U(() => Math.min(Ze[e(G)] ?? 0, e(F))), Te = /* @__PURE__ */ U(() => Math.max(0, Math.min((e(ie)?.offsetLeft ?? 0) - 13, e(F) - e(Ae))));
  function Ye(Be, vt) {
    h(ie, vt.currentTarget, !0), h(he, e(ve).length > 0), h(G, e(G) === Be ? "" : Be, !0);
  }
  function Qe() {
    h(G, ""), e(ie)?.focus({ preventScroll: !0 });
  }
  function ct(Be) {
    Be.key === "Escape" && e(G) && Qe();
  }
  let De = /* @__PURE__ */ J(
    0
    // of the button the list of who is selected stands over
  );
  function ot(Be) {
    const { left: vt, width: Dt } = Be.currentTarget.getBoundingClientRect();
    h(De, vt + Dt / 2), Ye("who", Be);
  }
  function Ie(Be) {
    h(G, ""), we()(Be);
  }
  function $e(Be) {
    e(G) && !Be.target.closest(".popover, [aria-haspopup]") && h(G, "");
  }
  function _e(Be) {
    e(G) && !Be.target.closest(".popover, [aria-haspopup]") && h(G, "");
  }
  At(() => {
    g()?.day, h(G, "");
  }), _n(() => {
    const Be = new ResizeObserver(([vt]) => {
      const Dt = Math.round(vt.borderBoxSize?.[0]?.blockSize ?? vt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Dt + "px");
    });
    return Be.observe(e(ee)), () => {
      Be.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var xe = f0();
  _t("keydown", mn, ct), _t("pointerdown", mn, $e), _t("focusin", mn, _e);
  var ze = Ue(xe), qe = f(ze), rt = f(qe);
  let at;
  var bt = f(rt), se = f(bt), de = f(se), Ce = v(se, 2), Oe = f(Ce), ye = v(Ce, 2);
  {
    var Ke = (Be) => {
      var vt = qm(), Dt = v(Ue(vt), 2), Pt = f(Dt), Tt = v(Dt, 2), Vt = f(Tt);
      N(
        (an) => {
          L(Pt, an), L(Vt, e(re) === 1 ? "stack" : "stacks");
        },
        [() => gt(e(re))]
      ), _(Be, vt);
    };
    Y(ye, (Be) => {
      e(re) && Be(Ke);
    });
  }
  On(rt, (Be) => Ln?.(Be));
  var Le = v(qe, 2), Ne = f(Le);
  let it;
  var mt = f(Ne);
  {
    var St = (Be) => {
      var vt = Wm(), Dt = Ue(vt), Pt = f(Dt), Tt = v(Dt, 2), Vt = f(Tt), an = v(Vt, 2), Me = f(an), Ee = v(an, 2), nt = v(Tt, 2), Je = f(nt);
      a(Je, () => "stacks", () => !i().on);
      var tt = v(Je, 2);
      Uc(tt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return P();
        }
      });
      var ht = v(tt, 2);
      ii(ht, {}), N(
        (Rt, Ut, Ct) => {
          me(Vt, "title", Rt), Vt.disabled = !g().previous, L(Me, Ut), me(Ee, "title", Ct), Ee.disabled = !g().next;
        },
        [
          () => g().previous ? xr(g().previous) : "No earlier photos",
          () => xr(g().day),
          () => g().next ? xr(g().next) : "No later photos"
        ]
      ), X("click", Pt, () => q()()), X("click", Vt, () => I()(g().previous)), X("click", Ee, () => I()(g().next)), _(Be, vt);
    }, ft = (Be) => {
      var vt = Vm(), Dt = Ue(vt), Pt = f(Dt);
      a(Pt, () => "sort");
      var Tt = v(Pt, 2);
      {
        var Vt = (Ft) => {
          {
            let un = /* @__PURE__ */ U(() => Qd(M()));
            a(Ft, () => "mix", () => e(un));
          }
        };
        Y(Tt, (Ft) => {
          y() && Ft(Vt);
        });
      }
      var an = v(Tt, 2);
      a(an, () => "filters", () => e(V) > 0);
      var Me = v(an, 2);
      a(Me, () => "stacks", () => !i().on);
      var Ee = v(Me, 2);
      let nt;
      var Je = v(Ee, 2);
      {
        var tt = (Ft) => {
          var un = Km();
          let Mn;
          var fn = f(un);
          Mt(fn, 17, () => e(ve), (Xt) => Xt.dimension + " " + Xt.value, (Xt, gn) => {
            var $t = Um(), Qt = f($t), en = f(Qt);
            N(() => {
              me($t, "title", `${e(gn).title ?? ""}: ${e(gn).label ?? ""}`), me($t, "aria-label", `Remove ${e(gn).title ?? ""}: ${e(gn).label ?? ""}`), L(en, e(gn).label);
            }), X("click", $t, () => ne(e(gn))), _(Xt, $t);
          });
          var Nn = v(fn, 2);
          {
            var En = (Xt) => {
              var gn = Ym();
              X("click", gn, () => O()()), _(Xt, gn);
            };
            Y(Nn, (Xt) => {
              e(ve).length > 1 && Xt(En);
            });
          }
          N(() => Mn = Xe(un, 1, "chips svelte-zne36e", null, Mn, { waiting: !e(He) })), _(Ft, un);
        };
        Y(Je, (Ft) => {
          (e(ve).length || e(He)) && Ft(tt);
        });
      }
      var ht = v(Dt, 2), Rt = f(ht);
      {
        var Ut = (Ft) => {
          var un = Gm(), Mn = f(un), fn = f(Mn);
          N(() => L(fn, `Viewing as ${tr ?? ""}`)), X("click", un, () => W()()), _(Ft, un);
        };
        Y(Rt, (Ft) => {
          tr && Ft(Ut);
        });
      }
      var Ct = v(Rt, 2);
      Uc(Ct, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return P();
        }
      });
      var Yt = v(Ct, 2);
      ii(Yt, {});
      var Lt = v(Yt, 2);
      let kt;
      N(() => {
        nt = Xe(Ee, 1, "menu svelte-zne36e", null, nt, { on: m() }), me(Ee, "aria-checked", m()), kt = Xe(Lt, 1, "menu round svelte-zne36e", null, kt, { open: e(G) === "more" }), me(Lt, "aria-expanded", e(G) === "more");
      }), X("click", Ee, () => A()(!m())), X("click", Lt, (Ft) => Ye("more", Ft)), _(Be, vt);
    };
    Y(mt, (Be) => {
      g() ? Be(St) : Be(ft, -1);
    });
  }
  On(Ne, (Be) => Ln?.(Be));
  var $ = v(Ne, 2);
  {
    var ke = (Be) => {
      io(Be, {
        label: "Sort",
        get left() {
          return e(Te);
        },
        get width() {
          return e(Ae);
        },
        children: (vt, Dt) => {
          var Pt = Qm(), Tt = Ue(Pt);
          Mt(Tt, 23, () => e(ge), (Me) => Me.value, (Me, Ee, nt) => {
            var Je = Xm();
            let tt;
            var ht = f(Je), Rt = f(ht);
            N(() => {
              tt = Xe(Je, 1, "item svelte-zne36e", null, tt, {
                pair: e(nt) > 0 && e(nt) % 2 === 0,
                on: e(Ee).value === o()
              }), me(Je, "aria-checked", e(Ee).value === o()), me(Je, "data-current", e(Ee).value === o()), L(Rt, e(Ee).label);
            }), X("click", Je, () => {
              w()(e(Ee).value), Qe();
            }), _(Me, Je);
          });
          var Vt = v(Tt, 2);
          {
            var an = (Me) => {
              var Ee = Zm(), nt = v(f(Ee), 2);
              Mt(nt, 21, () => qi, (Je) => Je.value, (Je, tt) => {
                var ht = Jm();
                let Rt;
                var Ut = f(ht);
                N(() => {
                  Rt = Xe(ht, 1, "segment", null, Rt, { on: e(tt).value === l() }), me(ht, "aria-checked", e(tt).value === l()), L(Ut, e(tt).label);
                }), X("click", ht, () => R()(e(tt).value)), _(Je, ht);
              }), _(Me, Ee);
            };
            Y(Vt, (Me) => {
              l() !== null && Me(an);
            });
          }
          _(vt, Pt);
        },
        $$slots: { default: !0 }
      });
    }, We = (Be) => {
      io(Be, {
        label: "Style",
        get left() {
          return e(Te);
        },
        get width() {
          return e(Ae);
        },
        children: (vt, Dt) => {
          $d(vt, {
            get groups() {
              return y();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, st = (Be) => {
      io(Be, {
        label: "Filters",
        get left() {
          return e(Te);
        },
        get width() {
          return e(Ae);
        },
        children: (vt, Dt) => {
          Jd(vt, {
            get dimensions() {
              return e(ue);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return b();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, yt = (Be) => {
      io(Be, {
        label: "Stacks",
        get left() {
          return e(Te);
        },
        get width() {
          return e(Ae);
        },
        children: (vt, Dt) => {
          {
            let Pt = /* @__PURE__ */ U(() => r()?.stacking), Tt = /* @__PURE__ */ U(() => !p() && u() !== null && u() === c());
            ef(vt, {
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
                return e(Tt);
              },
              get onstack() {
                return B();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, xt = (Be) => {
      io(Be, {
        label: "More",
        get left() {
          return e(Te);
        },
        get width() {
          return e(Ae);
        },
        children: (vt, Dt) => {
          var Pt = n0(), Tt = f(Pt);
          {
            var Vt = (Me) => {
              var Ee = e0(), nt = Ue(Ee);
              {
                var Je = (Ut) => {
                  var Ct = $m(), Yt = Ue(Ct), Lt = v(Yt, 2);
                  X("click", Yt, () => location.assign("/people")), X("click", Lt, () => location.assign("/accounts")), _(Ut, Ct);
                };
                Y(nt, (Ut) => {
                  hs && Ut(Je);
                });
              }
              var tt = v(nt, 2), ht = f(tt), Rt = f(ht);
              N(() => L(Rt, tr ? "Stop viewing" : "Sign out")), X("click", tt, () => W()()), _(Me, Ee);
            }, an = (Me) => {
              var Ee = t0(), nt = Ue(Ee), Je = v(nt, 2), tt = v(Je, 2), ht = v(tt, 2);
              X("click", nt, () => location.assign("/add")), X("click", Je, () => location.assign("/people")), X("click", tt, () => Q()()), X("click", ht, () => location.assign("/out")), _(Me, Ee);
            };
            Y(Tt, (Me) => {
              W() ? Me(Vt) : Me(an, -1);
            });
          }
          _(vt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    Y($, (Be) => {
      e(G) === "sort" ? Be(ke) : e(G) === "mix" && y() ? Be(We, 1) : e(G) === "filters" ? Be(st, 2) : e(G) === "stacks" ? Be(yt, 3) : e(G) === "more" && Be(xt, 4);
    });
  }
  Cn(ze, (Be) => h(ee, Be), () => e(ee));
  var dt = v(ze, 2);
  {
    var wt = (Be) => {
      var vt = d0(), Dt = Ue(vt), Pt = f(Dt);
      {
        var Tt = (Ee) => {
          var nt = c0(), Je = Ue(nt), tt = f(Je), ht = f(tt), Rt = v(tt, 2), Ut = f(Rt), Ct = v(Rt, 2);
          {
            var Yt = ($t) => {
              var Qt = a0(), en = v(Ue(Qt), 2), ra = f(en), sa = v(en, 2), kn = f(sa);
              N(
                (da) => {
                  L(ra, da), L(kn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => gt(k().stacks)]
              ), _($t, Qt);
            };
            Y(Ct, ($t) => {
              k().stacks && $t(Yt);
            });
          }
          var Lt = v(Je, 2);
          {
            var kt = ($t) => {
              var Qt = r0();
              let en;
              N(() => {
                en = Xe(Qt, 1, "menu", null, en, { go: !le().theirs }), Qt.disabled = pe();
              }), X("click", Qt, () => H()()), _($t, Qt);
            };
            Y(Lt, ($t) => {
              H() && $t(kt);
            });
          }
          var Ft = v(Lt, 2);
          {
            var un = ($t) => {
              var Qt = s0(), en = f(Qt);
              N(() => {
                Qt.disabled = pe(), L(en, ae() ? "Put back" : "Take out");
              }), X("click", Qt, () => j()()), _($t, Qt);
            };
            Y(Ft, ($t) => {
              j() && $t(un);
            });
          }
          var Mn = v(Ft, 2);
          {
            var fn = ($t) => {
              const Qt = /* @__PURE__ */ U(() => {
                const { name: Jn, photos: Ge } = le().one;
                return { name: Jn, photos: Ge };
              });
              var en = l0();
              let ra;
              var sa = f(en), kn = f(sa), da = v(sa, 2);
              {
                var lr = (Jn) => {
                  var Ge = o0(), ba = f(Ge);
                  N((Yr) => L(ba, `in ${Yr ?? ""}`), [() => gt(e(Qt).photos)]), _(Jn, Ge);
                };
                Y(da, (Jn) => {
                  e(Qt).photos < k().photos && Jn(lr);
                });
              }
              N(() => {
                ra = Xe(en, 1, "menu not svelte-zne36e", null, ra, { go: le().theirs }), en.disabled = pe(), me(en, "title", `${e(Qt).name ?? ""} is in none of the selected photos`), L(kn, `Not ${e(Qt).name ?? ""}`);
              }), X("click", en, () => Ie(le().one)), _($t, en);
            };
            Y(Mn, ($t) => {
              le().one && $t(fn);
            });
          }
          var Nn = v(Mn, 2);
          {
            var En = ($t) => {
              var Qt = i0();
              let en;
              var ra = f(Qt);
              {
                var sa = (kn) => {
                  var da = cn("Wrong person");
                  _(kn, da);
                };
                Y(ra, (kn) => {
                  le().one || kn(sa);
                });
              }
              N(() => {
                en = Xe(Qt, 1, "menu svelte-zne36e", null, en, { round: le().one, open: e(G) === "who" }), Qt.disabled = pe(), me(Qt, "aria-label", le().one ? "Somebody else who is not in these" : null), me(Qt, "aria-expanded", e(G) === "who");
              }), X("click", Qt, ot), _($t, Qt);
            };
            Y(Nn, ($t) => {
              le().all.length > 1 && $t(En);
            });
          }
          var Xt = v(Nn, 2), gn = v(Xt, 2);
          N(
            ($t) => {
              L(ht, $t), L(Ut, k().photos === 1 ? "photo" : "photos");
            },
            [() => gt(k().photos)]
          ), X("click", Xt, () => D()()), X("click", gn, () => E()()), _(Ee, nt);
        }, Vt = (Ee) => {
          var nt = u0(), Je = v(Ue(nt), 2);
          X("click", Je, () => A()(!1)), _(Ee, nt);
        };
        Y(Pt, (Ee) => {
          k().photos ? Ee(Tt) : Ee(Vt, -1);
        });
      }
      On(Dt, (Ee) => Ln?.(Ee));
      var an = v(Dt, 2);
      {
        var Me = (Ee) => {
          dm(Ee, {
            get x() {
              return e(De);
            },
            get people() {
              return le().all;
            },
            get disabled() {
              return pe();
            },
            onnot: Ie
          });
        };
        Y(an, (Ee) => {
          e(G) === "who" && le().all.length && Ee(Me);
        });
      }
      _a(1, Dt, () => Ks, () => ({ duration: 180 })), _a(2, Dt, () => Ks, () => ({ duration: 120 })), _(Be, vt);
    };
    Y(dt, (Be) => {
      m() && !g() && Be(wt);
    });
  }
  N(
    (Be) => {
      at = Xe(rt, 1, "glass lifts tally svelte-zne36e", null, at, { paired: i().on, loading: p() }), me(rt, "aria-busy", p()), L(de, Be), L(Oe, e(te) === 1 ? "photo" : "photos"), it = Xe(Ne, 1, "glass lifts bar svelte-zne36e", null, it, { chipped: e(He) });
    },
    [() => e(te) === null ? "…" : gt(e(te))]
  ), sr(Le, "clientWidth", (Be) => h(F, Be)), _(n, xe), Ot();
}
Bt(["click"]);
function uf(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Yc(n) {
  const t = typeof n == "string" && n.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
  return t ? [parseFloat(t[1]), t[2] || "px"] : [
    /** @type {number} */
    n,
    "px"
  ];
}
function h0(n, { delay: t = 0, duration: a = 400, easing: r = uf, x: s = 0, y: o = 0, opacity: l = 0 } = {}) {
  const i = getComputedStyle(n), u = +i.opacity, c = i.transform === "none" ? "" : i.transform, d = u * (1 - l), [p, g] = Yc(s), [m, k] = Yc(o);
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (b, w) => `
			transform: ${c} translate(${(1 - b) * p}${g}, ${(1 - b) * m}${k});
			opacity: ${u - d * w}`
  };
}
function g0(n, { delay: t = 0, duration: a = 400, easing: r = uf, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", u = parseFloat(o[i]), c = s === "y" ? ["top", "bottom"] : ["left", "right"], d = c.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), g = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), w = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * u}px;padding-${c[0]}: ${y * p}px;padding-${c[1]}: ${y * g}px;margin-${c[0]}: ${y * m}px;margin-${c[1]}: ${y * k}px;border-${c[0]}-width: ${y * b}px;border-${c[1]}-width: ${y * w}px;min-${i}: 0`
  };
}
var p0 = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function br(n, t) {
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
  var r = p0(), s = f(r);
  N(() => me(s, "d", a[t.name])), _(n, r);
}
var m0 = /* @__PURE__ */ S('<button class="back svelte-1rx2grp" aria-label="Back"><!></button>'), w0 = /* @__PURE__ */ S('<div class="head svelte-1rx2grp"><!> <h2> </h2></div>'), _0 = /* @__PURE__ */ S('<span class="n"> </span>'), b0 = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), y0 = /* @__PURE__ */ S('<p class="quiet foot svelte-1rx2grp" role="status">The sizes did not load. That needs a connection.</p>'), x0 = /* @__PURE__ */ S('<div role="radiogroup" aria-label="How much to keep on this phone"></div> <!>', 1), k0 = /* @__PURE__ */ S('<!> <p class="says svelte-1rx2grp"><!> To have them here again, you download them again. Your gallery still has every photo.</p> <div class="answers svelte-1rx2grp" data-row=""><button class="answer svelte-1rx2grp" data-item="" data-first="">Keep them</button> <button class="answer remove svelte-1rx2grp" data-item="">Remove</button></div>', 1), S0 = /* @__PURE__ */ S("<!> <!>", 1), M0 = /* @__PURE__ */ S('<strong class="svelte-1rx2grp">That did not work.</strong> Nothing has changed.', 1), T0 = /* @__PURE__ */ S('<section class="card update svelte-1rx2grp" aria-labelledby="update"><h2 id="update" class="svelte-1rx2grp">Update the app</h2> <p class="svelte-1rx2grp"> </p> <button class="answer go svelte-1rx2grp" data-item=""> </button> <p class="quiet svelte-1rx2grp" role="status"><!></p></section>'), E0 = /* @__PURE__ */ S('<div><div class="svelte-1rx2grp"></div></div>'), A0 = /* @__PURE__ */ S('<p class="sum svelte-1rx2grp"> </p>'), R0 = /* @__PURE__ */ S('<div><p class="now svelte-1rx2grp" role="status"><!> <strong> </strong></p> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>'), P0 = /* @__PURE__ */ S('<!> <!> <button class="item svelte-1rx2grp" data-item="" data-first=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <span class="link svelte-1rx2grp">Change</span></button>', 1), z0 = /* @__PURE__ */ S('<!> <p class="says svelte-1rx2grp">They open at once, with no connection needed.<!></p> <!>', 1), O0 = /* @__PURE__ */ S('<button class="item svelte-1rx2grp" data-item=""><span class="name">Android app <small class="svelte-1rx2grp"> </small></span> <span class="link svelte-1rx2grp">Get</span></button>'), L0 = /* @__PURE__ */ S("<br/> ", 1), C0 = /* @__PURE__ */ S('<!> <!> <!> <p class="quiet foot svelte-1rx2grp"> <!></p>', 1), N0 = /* @__PURE__ */ S('<div class="keep svelte-1rx2grp" data-col=""><!></div>');
function I0(n, t) {
  zt(t, !0);
  const a = (E, H = Zt) => {
    var j = w0(), ae = f(j);
    {
      var le = (Q) => {
        var W = m0(), G = f(W);
        br(G, { name: "back" }), X("click", W, R), _(Q, W);
      };
      Y(ae, (Q) => {
        e(o) && Q(le);
      });
    }
    var we = v(ae, 2), pe = f(we);
    N(() => L(pe, H())), _(E, j);
  }, r = (E) => {
    var H = x0(), j = Ue(H);
    Mt(j, 21, () => e(p), (we) => we.edge, (we, pe) => {
      const Q = /* @__PURE__ */ U(() => e(pe).edge === t.keeping.level);
      var W = b0();
      let G;
      var ee = f(W), F = f(ee), ie = v(F), te = f(ie), re = v(ee, 2);
      {
        var ue = (ge) => {
          var Re = _0(), V = f(Re);
          N((ve) => L(V, ve), [() => $n(e(pe).bytes)]), _(ge, Re);
        };
        Y(re, (ge) => {
          e(pe).bytes && ge(ue);
        });
      }
      N(() => {
        G = Xe(W, 1, "item svelte-1rx2grp", null, G, { on: e(Q) }), me(W, "aria-checked", e(Q)), me(W, "data-first", e(Q) || void 0), W.disabled = !t.keeping.offers && !e(Q) && e(pe).edge > 0, L(F, e(pe).name), L(te, e(pe).hint);
      }), X("click", W, () => P(e(pe))), _(we, W);
    });
    var ae = v(j, 2);
    {
      var le = (we) => {
        var pe = y0();
        _(we, pe);
      };
      Y(ae, (we) => {
        t.keeping.unasked && we(le);
      });
    }
    _(E, H);
  };
  let s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(null);
  _n(() => t.onlook());
  const i = {
    edge: 0,
    name: "Nothing",
    hint: "Photos load as you look at them"
  }, u = {
    384: ["Small photos", "Sharp in the grid"],
    768: ["Medium photos", "Sharp with the grid zoomed in"],
    1536: ["Large photos", "Sharp on the full screen"],
    [xo]: ["Full size", "Sharp zoomed all the way in"]
  }, c = [384, 768, 1536, xo], d = ({ edge: E, bytes: H = 0 }) => {
    const [j, ae] = u[E] ?? [`Up to ${E} pixels`, "To zoom in further"];
    return { edge: E, bytes: H, name: j, hint: ae };
  }, p = /* @__PURE__ */ U(() => [
    i,
    ...(t.keeping.offers ?? c.map((E) => ({ edge: E }))).map(d)
  ]), g = /* @__PURE__ */ U(() => d({ edge: t.keeping.level })), m = /* @__PURE__ */ U(() => t.keeping.closed || !!/** @type {any} */
  navigator.connection?.type), k = /* @__PURE__ */ U(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), b = /* @__PURE__ */ U(() => t.keeping.total ? `${$n(t.keeping.done)} of ${$n(t.keeping.total)}` : ""), w = /* @__PURE__ */ U(() => t.keeping.closed ? "Goes on with the app closed." : "Leave this open until it is done."), y = /* @__PURE__ */ U(() => ({
    working: e(b) ? ["Downloading", e(b), e(w)] : ["Starting…", "", e(w)],
    sealing: [
      "Encrypting",
      e(b),
      `These are the photos already here. ${e(w)}`
    ],
    wifi: [
      "Waiting for Wi-Fi",
      e(b),
      t.keeping.closed ? "Goes on by itself on Wi-Fi." : "Goes on when this is open on Wi-Fi."
    ],
    offline: [
      "No connection",
      e(b),
      t.keeping.closed ? "Goes on by itself once there is one." : "Goes on when this is open and there is one."
    ],
    full: [
      "This phone is full",
      e(b),
      "Choose a smaller size, or make room on the phone."
    ],
    kept: [
      "All here",
      "",
      t.keeping.closed ? "New photos are added on Wi-Fi." : "New photos are added when you open this."
    ]
  })[t.keeping.state]), M = (E) => t.keeping.total && t.keeping.state !== "sealing" ? Math.max(0, t.keeping.done - (E.bytes ?? 0)) : null;
  async function T(E) {
    E(), await Ka(), e(s)?.querySelector("[data-first]")?.focus({ preventScroll: !0 });
  }
  const R = () => T(() => e(l) ? h(l, null) : h(o, !1));
  function B(E) {
    h(l, null), h(o, !1), t.onkeep(E);
  }
  const P = (E) => T(() => {
    E.edge === t.keeping.level ? h(o, !1) : E.edge < t.keeping.level && M(E) !== 0 ? h(l, E, !0) : B(E.edge);
  });
  At(() => e(o) ? Wr(R) : void 0), At(() => e(l) ? Wr(R) : void 0);
  var O = N0();
  _t("online", mn, () => t.onlook());
  var I = f(O);
  {
    var q = (E) => {
      var H = k0(), j = Ue(H);
      a(j, () => e(l).edge ? "Remove the larger photos?" : "Remove all kept photos?");
      var ae = v(j, 2), le = f(ae);
      {
        var we = (ee) => {
          var F = cn();
          N((ie) => L(F, `This takes ${ie ?? ""} off this phone.`), [() => $n(M(e(l)))]), _(ee, F);
        }, pe = /* @__PURE__ */ U(() => M(e(l)));
        Y(le, (ee) => {
          e(pe) && ee(we);
        });
      }
      var Q = v(ae, 2), W = f(Q), G = v(W, 2);
      X("click", W, R), X("click", G, () => T(() => B(e(l).edge))), _(E, H);
    }, A = (E) => {
      var H = S0(), j = Ue(H);
      a(j, () => "How much to keep");
      var ae = v(j, 2);
      r(ae), _(E, H);
    }, D = (E) => {
      var H = C0(), j = Ue(H);
      {
        var ae = (te) => {
          var re = T0(), ue = v(f(re), 2), ge = f(ue), Re = v(ue, 2), V = f(Re), ve = v(Re, 2), ne = f(ve);
          {
            var he = (Ae) => {
              var Te = M0();
              _(Ae, Te);
            }, He = (Ae) => {
              var Te = cn("The app closes to update. Then open it again.");
              _(Ae, Te);
            }, Ze = (Ae) => {
              var Te = cn("It downloads in your browser. Open the file to install it.");
              _(Ae, Te);
            };
            Y(ne, (Ae) => {
              t.keeping.updating === "failed" ? Ae(he) : t.keeping.byItself ? Ae(He, 1) : Ae(Ze, -1);
            });
          }
          N(() => {
            L(ge, `Version ${t.keeping.app ?? ""} is out. This is version ${t.keeping.have ?? ""}.`), me(Re, "aria-disabled", t.keeping.updating === "working"), L(V, { working: "Updating…", failed: "Try again" }[t.keeping.updating] ?? "Update");
          }), X("click", Re, () => t.keeping.updating !== "working" && t.onupdate()), _(te, re);
        };
        Y(j, (te) => {
          t.keeping.app && t.keeping.closed && te(ae);
        });
      }
      var le = v(j, 2);
      {
        var we = (te) => {
          var re = P0(), ue = Ue(re);
          a(ue, () => "Photos on this phone");
          var ge = v(ue, 2);
          {
            var Re = (Ze) => {
              const Ae = /* @__PURE__ */ U(() => {
                const [at, bt, se] = e(y);
                return { title: at, sum: bt, hint: se };
              });
              var Te = R0();
              let Ye;
              var Qe = f(Te), ct = f(Qe);
              {
                var De = (at) => {
                  br(at, { name: "select" });
                };
                Y(ct, (at) => {
                  t.keeping.state === "kept" && at(De);
                });
              }
              var ot = v(ct, 2), Ie = f(ot), $e = v(Qe, 2);
              {
                var _e = (at) => {
                  var bt = E0();
                  let se;
                  var de = f(bt);
                  let Ce;
                  N(
                    (Oe) => {
                      se = Xe(bt, 1, "bar svelte-1rx2grp", null, se, Oe), Ce = Wt(de, "", Ce, { width: `${e(k) * 100}%` });
                    },
                    [
                      () => ({
                        still: !["working", "sealing"].includes(t.keeping.state)
                      })
                    ]
                  ), _(at, bt);
                };
                Y($e, (at) => {
                  t.keeping.state !== "kept" && at(_e);
                });
              }
              var xe = v($e, 2);
              {
                var ze = (at) => {
                  var bt = A0(), se = f(bt);
                  N(() => L(se, e(Ae).sum)), _(at, bt);
                };
                Y(xe, (at) => {
                  e(Ae).sum && at(ze);
                });
              }
              var qe = v(xe, 2), rt = f(qe);
              N(() => {
                Ye = Xe(Te, 1, "card svelte-1rx2grp", null, Ye, { full: t.keeping.state === "full" }), L(Ie, e(Ae).title), L(rt, e(Ae).hint);
              }), _(Ze, Te);
            };
            Y(ge, (Ze) => {
              e(y) && Ze(Re);
            });
          }
          var V = v(ge, 2), ve = f(V), ne = f(ve), he = v(ne), He = f(he);
          N(() => {
            L(ne, e(g).name), L(He, e(g).hint);
          }), X("click", V, () => T(() => h(o, !0))), _(te, re);
        }, pe = (te) => {
          var re = z0(), ue = Ue(re);
          a(ue, () => "Keep photos on this phone");
          var ge = v(ue, 2), Re = v(f(ge));
          {
            var V = (ne) => {
              var he = cn();
              he.nodeValue = " They download on Wi-Fi only.", _(ne, he);
            };
            Y(Re, (ne) => {
              e(m) && ne(V);
            });
          }
          var ve = v(ge, 2);
          r(ve), _(te, re);
        };
        Y(le, (te) => {
          t.keeping.level ? te(we) : te(pe, -1);
        });
      }
      var Q = v(le, 2);
      {
        var W = (te) => {
          var re = O0(), ue = f(re), ge = v(f(ue)), Re = f(ge);
          N(() => {
            re.disabled = t.keeping.updating === "working", L(Re, t.keeping.updating === "failed" ? "That did not work. Try again" : "Downloads photos while closed");
          }), X("click", re, () => t.onupdate()), _(te, re);
        };
        Y(Q, (te) => {
          t.keeping.app && !t.keeping.closed && te(W);
        });
      }
      var G = v(Q, 2), ee = f(G), F = v(ee);
      {
        var ie = (te) => {
          var re = L0(), ue = v(Ue(re));
          N(() => L(ue, `App version ${t.keeping.latest ?? ""}, up to date.`)), _(te, re);
        };
        Y(F, (te) => {
          t.keeping.latest && te(ie);
        });
      }
      N(() => L(ee, `${t.keeping.sealed ? "Kept photos are encrypted. Signing out locks them" : "Signing out locks kept photos"} until you sign in again. `)), _(E, H);
    };
    Y(I, (E) => {
      e(l) ? E(q) : e(o) ? E(A, 1) : E(D, -1);
    });
  }
  Cn(O, (E) => h(s, E), () => e(s)), _(n, O), Ot();
}
Bt(["click"]);
var D0 = /* @__PURE__ */ S('<div role="dialog" tabindex="-1"><!></div>');
function as(n, t) {
  zt(t, !0);
  let a = oe(t, "slim", 3, !1), r = /* @__PURE__ */ J(null);
  _n(() => e(r).focus({ preventScroll: !0 }));
  function s(u, { duration: c }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return u.style.transformOrigin = `${t.from - u.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : c,
      css: (p) => {
        const g = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * g}px) scale(${1 - 0.1 * g})`;
      }
    };
  }
  var o = D0();
  let l;
  var i = f(o);
  Po(i, () => t.children), Cn(o, (u) => h(r, u), () => e(r)), On(o, (u) => Ln?.(u)), N(() => {
    l = Xe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), me(o, "aria-label", t.label);
  }), X("keydown", o, function(...u) {
    yl?.apply(this, u);
  }), _a(1, o, () => s, () => ({ duration: 240 })), _a(2, o, () => s, () => ({ duration: 120 })), _(n, o), Ot();
}
Bt(["keydown"]);
var j0 = /* @__PURE__ */ S('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function F0(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ J(!1);
  const r = /* @__PURE__ */ U(() => lf(t.size) / 100);
  function s(b) {
    const w = wo(t.size, b);
    w !== null && t.onzoom(w);
  }
  function o(b) {
    const w = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    w && (b.preventDefault(), b.stopPropagation(), s(w));
  }
  var l = j0();
  let i, u;
  var c = f(l), d = f(c);
  br(d, { name: "smaller" });
  var p = v(c, 2), g = v(f(p), 4), m = v(p, 2), k = f(m);
  br(k, { name: "larger" }), N(
    (b, w) => {
      i = Xe(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), u = Wt(l, "", u, { "--at": e(r) }), c.disabled = b, me(g, "aria-valuetext", `${t.size ?? ""} pixels tall`), wr(g, e(r) * 100), m.disabled = w;
    },
    [
      () => wo(t.size, -1) === null,
      () => wo(t.size, 1) === null
    ]
  ), X("click", c, () => s(-1)), X("input", g, (b) => t.onzoom(cf(b.currentTarget.valueAsNumber))), X("keydown", g, o), X("pointerdown", g, () => h(a, !0)), X("pointerup", g, () => h(a, !1)), _t("pointercancel", g, () => h(a, !1)), X("change", g, () => h(a, !1)), X("click", m, () => s(1)), _(n, l), Ot();
}
Bt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const Ts = (n, t = Zt, a = Zt, r = Zt, s) => {
  let o = /* @__PURE__ */ Mo(() => Si(s?.(), !1));
  var l = q0(), i = f(l);
  br(i, {
    get name() {
      return t();
    }
  }), N(() => {
    me(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...u) {
    r()?.apply(this, u);
  }), _(n, l);
}, Kc = (n, t = Zt, a = Zt, r = Zt, s = Zt) => {
  var o = Y0();
  Mt(o, 21, a, (l) => l.value, (l, i) => {
    var u = U0();
    let c;
    var d = f(u);
    N(() => {
      c = Xe(u, 1, "segment svelte-cmxzsd", null, c, { on: e(i).value === r() }), me(u, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), X("click", u, () => s()(e(i).value)), _(l, u);
  }), N(() => me(o, "aria-label", t())), _(n, o);
};
var B0 = /* @__PURE__ */ S('<span class="badge svelte-cmxzsd"> </span>'), H0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <!></button>'), q0 = /* @__PURE__ */ S('<button class="tool svelte-cmxzsd"><!></button>'), W0 = /* @__PURE__ */ S("<!> <!> <!>", 1), U0 = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), Y0 = /* @__PURE__ */ S('<div class="segments" role="radiogroup" data-row=""></div>'), K0 = /* @__PURE__ */ S('<button aria-label="People"><!></button>'), G0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!></button>'), V0 = /* @__PURE__ */ S('<button><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd"> </span></span></button>'), X0 = /* @__PURE__ */ S('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), J0 = /* @__PURE__ */ S('<div class="chips svelte-cmxzsd"></div>'), Z0 = /* @__PURE__ */ S('<small class="svelte-cmxzsd"> </small>'), Q0 = /* @__PURE__ */ S('<strong class="svelte-cmxzsd"> </strong> <!>', 1), $0 = /* @__PURE__ */ S('<strong class="svelte-cmxzsd">Tap photos</strong>'), ew = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd">Stack</button>'), tw = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd"> </button>'), nw = /* @__PURE__ */ S('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), aw = /* @__PURE__ */ S('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), rw = /* @__PURE__ */ S("<!> <!> <!> <!>", 1), sw = /* @__PURE__ */ S("<!> <!> <!> <!> <!>", 1), ow = /* @__PURE__ */ S('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), lw = /* @__PURE__ */ S('<button class="clear svelte-cmxzsd">Accounts</button>'), iw = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2>Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), cw = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), uw = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><!></section>'), dw = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), fw = /* @__PURE__ */ S('<div class="head"><h2>Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), vw = /* @__PURE__ */ S('<div class="styles svelte-cmxzsd"><!></div>'), hw = /* @__PURE__ */ S('<div class="stacks svelte-cmxzsd"><!></div>'), gw = /* @__PURE__ */ S('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function pw(n, t) {
  zt(t, !0);
  const a = (Me, Ee = Zt, nt = Zt, Je = Zt, tt) => {
    let ht = /* @__PURE__ */ Mo(() => Si(tt?.(), 0));
    var Rt = H0();
    let Ut;
    var Ct = f(Rt);
    br(Ct, {
      get name() {
        return nt();
      }
    });
    var Yt = v(Ct, 2);
    {
      var Lt = (kt) => {
        var Ft = B0(), un = f(Ft);
        N(() => L(un, e(ht))), _(kt, Ft);
      };
      Y(Yt, (kt) => {
        e(ht) && kt(Lt);
      });
    }
    N(() => {
      Ut = Xe(Rt, 1, "tool svelte-cmxzsd", null, Ut, { on: e(te) === Ee() }), me(Rt, "aria-label", Je()), me(Rt, "aria-expanded", e(te) === Ee());
    }), X("click", Rt, (kt) => $e(Ee(), kt)), _(Me, Rt);
  }, r = (Me) => {
    var Ee = W0(), nt = Ue(Ee);
    a(nt, () => "stacks", () => "stacks", () => "Stacks");
    var Je = v(nt, 2);
    a(Je, () => "zoom", () => "zoom", () => "Zoom");
    var tt = v(Je, 2);
    Ts(tt, () => e(Re) === "dark" ? "sun" : "moon", () => e(Re) === "dark" ? "White background" : "Black background", () => () => h(Re, ji(e(Re) === "dark" ? "light" : "dark"), !0)), _(Me, Ee);
  };
  let s = oe(t, "facets", 3, null), o = oe(t, "filters", 19, () => ({})), l = oe(t, "sort", 3, "newest"), i = oe(t, "dates", 3, null), u = oe(t, "stacking", 19, () => ({ on: !1, level: null })), c = oe(t, "total", 3, null), d = oe(t, "tiles", 3, null), p = oe(t, "stacked", 3, null), g = oe(t, "loading", 3, !1), m = oe(t, "day", 3, null), k = oe(t, "selecting", 3, !1), b = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = oe(t, "onfilter", 3, () => {
  }), y = oe(t, "onsort", 3, () => {
  }), M = oe(t, "mixes", 3, null), T = oe(t, "mix", 19, () => ({})), R = oe(t, "onmix", 3, () => {
  }), B = oe(t, "ondates", 3, () => {
  }), P = oe(t, "onstack", 3, () => {
  }), O = oe(t, "onzoom", 3, () => {
  }), I = oe(t, "onclear", 3, () => {
  }), q = oe(t, "onday", 3, () => {
  }), A = oe(t, "onleaveday", 3, () => {
  }), D = oe(t, "onselecting", 3, () => {
  }), E = oe(t, "oncopy", 3, () => {
  }), H = oe(t, "onstackthese", 3, null), j = oe(t, "ontakeout", 3, null), ae = oe(t, "seeingOut", 3, !1), le = oe(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), we = oe(t, "onnot", 3, () => {
  }), pe = oe(t, "fixing", 3, !1), Q = oe(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), W = oe(
    t,
    "onpeople",
    3,
    null
    // the same
  ), G = oe(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ee = oe(t, "onkeep", 3, () => {
  }), F = oe(t, "onlookkeep", 3, () => {
  }), ie = oe(
    t,
    "onupdate",
    3,
    () => {
    }
    // or to do it now
  ), te = /* @__PURE__ */ J(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), re = /* @__PURE__ */ J(0), ue = null, ge = /* @__PURE__ */ J(null), Re = /* @__PURE__ */ J(Ht(Di())), V = /* @__PURE__ */ J(
    !1
    // the corner's icon has opened into its words
  );
  const ve = /* @__PURE__ */ U(() => d() ?? c()), ne = /* @__PURE__ */ U(() => u().on ? p() ?? 0 : 0), he = /* @__PURE__ */ U(() => Vd(s(), o())), He = /* @__PURE__ */ U(() => Xd(e(he), o())), Ze = /* @__PURE__ */ U(() => k() && !m()), Ae = /* @__PURE__ */ U(() => !!(G()?.app && G().closed)), Te = (Me, Ee) => `${gt(Me)} ${Me === 1 ? Ee : Ee + "s"}`, Ye = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Qe = /* @__PURE__ */ U(() => s()?.sorts ?? []), ct = /* @__PURE__ */ U(() => e(Qe).flatMap((Me, Ee) => Ee % 2 ? [] : [
    {
      name: Ye[Me.value] ?? Me.label,
      ways: e(Qe).slice(Ee, Ee + 2)
    }
  ])), De = /* @__PURE__ */ U(() => e(ct).find(({ ways: Me }) => Me.some((Ee) => Ee.value === l()))), ot = /* @__PURE__ */ U(() => e(Qe).find((Me) => Me.value === l())?.label ?? "");
  function Ie(Me) {
    w()(Me.dimension, o()[Me.dimension].filter((Ee) => Ee !== Me.value));
  }
  function $e(Me, Ee) {
    ue = Ee.currentTarget;
    const { left: nt, width: Je } = ue.getBoundingClientRect();
    h(re, nt + Je / 2), h(te, e(te) === Me ? "" : Me, !0);
  }
  At(() => e(te) ? Wr(() => h(te, "")) : void 0), At(() => e(Ze) && !e(te) ? Wr(() => D()(!1)) : void 0);
  function _e(Me) {
    Me.key !== "Escape" || !e(te) || (h(te, ""), ue?.focus({ preventScroll: !0 }));
  }
  function xe() {
    e(V) && Q()(), h(V, !e(V));
  }
  At(() => {
    if (!e(V)) return;
    const Me = setTimeout(() => h(V, !1), 5e3);
    return () => clearTimeout(Me);
  });
  function ze(Me) {
    Me.target.closest(".out") || h(V, !1), !(!e(te) || Me.target.closest(".popover, .pill, .corner")) && (Me.preventDefault(), Me.stopPropagation(), h(te, ""));
  }
  At(() => {
    m()?.day, e(Ze), h(te, "");
  }), At(() => document.documentElement.style.setProperty("--rail", e(te) || e(V) ? "hidden" : "visible"));
  const qe = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  _n(() => {
    const Me = document.documentElement.style, Ee = new ResizeObserver(() => Me.setProperty("--header-h", `calc(${e(ge).offsetHeight}px - var(--header-top))`));
    Ee.observe(e(ge));
    for (const [nt, Je] of Object.entries(qe)) Me.setProperty(nt, Je);
    return () => {
      Ee.disconnect();
      for (const nt in qe) Me.removeProperty(nt);
    };
  });
  var rt = gw();
  _t("keydown", mn, _e), _t("click", mn, ze, !0);
  var at = Ue(rt);
  let bt;
  var se = f(at);
  let de;
  var Ce = f(se), Oe = v(se, 2), ye = f(Oe), Ke = v(Oe, 2);
  {
    var Le = (Me) => {
      var Ee = K0();
      let nt;
      var Je = f(Ee);
      br(Je, { name: "person" }), N(() => nt = Xe(Ee, 1, "corner svelte-cmxzsd", null, nt, { away: e(V), beside: G() })), X("click", Ee, () => W()()), _(Me, Ee);
    };
    Y(Ke, (Me) => {
      W() && !m() && Me(Le);
    });
  }
  var Ne = v(Ke, 2);
  {
    var it = (Me) => {
      var Ee = G0();
      let nt;
      var Je = f(Ee);
      br(Je, { name: "keep" }), N(() => {
        nt = Xe(Ee, 1, "corner svelte-cmxzsd", null, nt, { away: e(V), marked: e(Ae) }), me(Ee, "aria-label", e(Ae) ? "Photos on this phone. The app has an update" : "Photos on this phone"), me(Ee, "aria-expanded", e(te) === "keep");
      }), X("click", Ee, (tt) => $e("keep", tt)), _(Me, Ee);
    };
    Y(Ne, (Me) => {
      G() && !m() && Me(it);
    });
  }
  var mt = v(Ne, 2);
  {
    var St = (Me) => {
      var Ee = V0();
      let nt;
      var Je = f(Ee);
      br(Je, { name: "out" });
      var tt = v(Je), ht = f(tt), Rt = f(ht);
      N(() => {
        nt = Xe(Ee, 1, "out svelte-cmxzsd", null, nt, { open: e(V) }), me(Ee, "aria-label", tr ? "Stop viewing" : "Sign out"), me(Ee, "aria-expanded", e(V)), L(Rt, tr ? "Stop viewing" : "Sign out");
      }), X("click", Ee, xe), _(Me, Ee);
    };
    Y(mt, (Me) => {
      Q() && !m() && Me(St);
    });
  }
  var ft = v(mt, 2);
  {
    var $ = (Me) => {
      var Ee = J0();
      Mt(Ee, 21, () => e(He), (nt) => nt.dimension + " " + nt.value, (nt, Je) => {
        var tt = X0(), ht = f(tt), Rt = f(ht);
        N(() => {
          me(tt, "aria-label", `Remove ${e(Je).title ?? ""}: ${e(Je).label ?? ""}`), L(Rt, e(Je).label);
        }), X("click", tt, () => Ie(e(Je))), _(nt, tt);
      }), _(Me, Ee);
    };
    Y(ft, (Me) => {
      e(He).length && !m() && Me($);
    });
  }
  Cn(at, (Me) => h(ge, Me), () => e(ge));
  var ke = v(at, 2);
  let We;
  var st = f(ke);
  {
    var yt = (Me) => {
      var Ee = aw(), nt = Ue(Ee);
      Ts(nt, () => "close", () => "Stop selecting", () => () => D()(!1));
      var Je = v(nt, 2), tt = f(Je);
      {
        var ht = (Yt) => {
          var Lt = Q0(), kt = Ue(Lt), Ft = f(kt), un = v(kt, 2);
          {
            var Mn = (fn) => {
              var Nn = Z0(), En = f(Nn);
              N((Xt) => L(En, Xt), [() => Te(b().stacks, "stack")]), _(fn, Nn);
            };
            Y(un, (fn) => {
              b().stacks && fn(Mn);
            });
          }
          N((fn) => L(Ft, fn), [() => Te(b().photos, "photo")]), _(Yt, Lt);
        }, Rt = (Yt) => {
          var Lt = $0();
          _(Yt, Lt);
        };
        Y(tt, (Yt) => {
          b().photos ? Yt(ht) : Yt(Rt, -1);
        });
      }
      var Ut = v(Je, 2);
      {
        var Ct = (Yt) => {
          var Lt = nw(), kt = Ue(Lt);
          {
            var Ft = (Xt) => {
              a(Xt, () => "who", () => "person", () => "Who is not in these photos");
            };
            Y(kt, (Xt) => {
              le().all.length && Xt(Ft);
            });
          }
          var un = v(kt, 2), Mn = v(un, 2);
          {
            var fn = (Xt) => {
              var gn = ew();
              N(() => gn.disabled = pe()), X("click", gn, () => H()()), _(Xt, gn);
            };
            Y(Mn, (Xt) => {
              H() && Xt(fn);
            });
          }
          var Nn = v(Mn, 2);
          {
            var En = (Xt) => {
              var gn = tw(), $t = f(gn);
              N(() => {
                gn.disabled = pe(), L($t, ae() ? "Put back" : "Take out");
              }), X("click", gn, () => j()()), _(Xt, gn);
            };
            Y(Nn, (Xt) => {
              j() && Xt(En);
            });
          }
          X("click", un, () => E()()), _(Yt, Lt);
        };
        Y(Ut, (Yt) => {
          b().photos && Yt(Ct);
        });
      }
      _(Me, Ee);
    }, xt = (Me) => {
      var Ee = rw(), nt = Ue(Ee);
      Ts(nt, () => "close", () => "Back to all photos", () => () => A()());
      var Je = v(nt, 2);
      Ts(Je, () => "back", () => "Previous day", () => () => q()(m().previous), () => !m().previous);
      var tt = v(Je, 2);
      Ts(tt, () => "next", () => "Next day", () => () => q()(m().next), () => !m().next);
      var ht = v(tt, 2);
      r(ht), _(Me, Ee);
    }, dt = (Me) => {
      var Ee = sw(), nt = Ue(Ee);
      a(nt, () => "filters", () => "filter", () => "Filters", () => e(He).length);
      var Je = v(nt, 2);
      a(Je, () => "sort", () => "sort", () => "Sort");
      var tt = v(Je, 2);
      {
        var ht = (Ct) => {
          a(Ct, () => "mix", () => "mix", () => "Style");
        };
        Y(tt, (Ct) => {
          M() && Ct(ht);
        });
      }
      var Rt = v(tt, 2);
      r(Rt);
      var Ut = v(Rt, 2);
      Ts(Ut, () => "select", () => "Select", () => () => D()(!0)), _(Me, Ee);
    };
    Y(st, (Me) => {
      e(Ze) ? Me(yt) : m() ? Me(xt, 1) : Me(dt, -1);
    });
  }
  On(ke, (Me) => Ln?.(Me));
  var wt = v(ke, 2);
  {
    var Be = (Me) => {
      as(Me, {
        label: "Filters",
        get from() {
          return e(re);
        },
        children: (Ee, nt) => {
          var Je = iw(), tt = Ue(Je), ht = v(f(tt), 2);
          {
            var Rt = (Lt) => {
              var kt = ow(), Ft = Ue(kt), un = f(Ft), Mn = v(Ft, 2);
              N((fn) => L(un, fn), [
                () => e(ve) === null ? "" : Te(e(ve), "photo")
              ]), X("click", Mn, () => I()()), _(Lt, kt);
            }, Ut = (Lt) => {
              var kt = lw();
              X("click", kt, () => location.assign("/accounts")), _(Lt, kt);
            };
            Y(ht, (Lt) => {
              e(He).length ? Lt(Rt) : hs && Lt(Ut, 1);
            });
          }
          var Ct = v(tt, 2), Yt = f(Ct);
          Jd(Yt, {
            get dimensions() {
              return e(he);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return w();
            }
          }), _(Ee, Je);
        },
        $$slots: { default: !0 }
      });
    }, vt = (Me) => {
      as(Me, {
        label: "Sort",
        get from() {
          return e(re);
        },
        children: (Ee, nt) => {
          var Je = fw(), tt = v(Ue(Je), 2), ht = f(tt);
          Mt(ht, 21, () => e(ct), (Lt) => Lt.name, (Lt, kt) => {
            var Ft = cw();
            let un;
            var Mn = f(Ft), fn = f(Mn);
            N(() => {
              un = Xe(Ft, 1, "item svelte-cmxzsd", null, un, { on: e(kt) === e(De) }), me(Ft, "aria-checked", e(kt) === e(De)), L(fn, e(kt).name);
            }), X("click", Ft, () => e(kt) !== e(De) && y()(e(kt).ways[0].value)), _(Lt, Ft);
          });
          var Rt = v(ht, 2);
          {
            var Ut = (Lt) => {
              var kt = uw(), Ft = f(kt);
              Kc(Ft, () => "Order", () => e(De).ways, l, y), _(Lt, kt);
            };
            Y(Rt, (Lt) => {
              e(De) && Lt(Ut);
            });
          }
          var Ct = v(Rt, 2);
          {
            var Yt = (Lt) => {
              var kt = dw(), Ft = v(f(kt), 2);
              Kc(Ft, () => "Dates", () => qi, i, B), _a(3, kt, () => g0, () => ({ duration: 200 })), _(Lt, kt);
            };
            Y(Ct, (Lt) => {
              i() !== null && Lt(Yt);
            });
          }
          _(Ee, Je);
        },
        $$slots: { default: !0 }
      });
    }, Dt = (Me) => {
      as(Me, {
        label: "Style",
        get from() {
          return e(re);
        },
        children: (Ee, nt) => {
          var Je = vw(), tt = f(Je);
          $d(tt, {
            get groups() {
              return M();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return R();
            }
          }), _(Ee, Je);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (Me) => {
      as(Me, {
        label: "Stacks",
        get from() {
          return e(re);
        },
        children: (Ee, nt) => {
          var Je = hw(), tt = f(Je);
          {
            let ht = /* @__PURE__ */ U(() => s()?.stacking), Rt = /* @__PURE__ */ U(() => !g() && c() !== null && c() === d());
            ef(tt, {
              get stacking() {
                return u();
              },
              get offered() {
                return e(ht);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(Rt);
              },
              get onstack() {
                return P();
              }
            });
          }
          _(Ee, Je);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (Me) => {
      as(Me, {
        label: "Photos on this phone",
        get from() {
          return e(re);
        },
        children: (Ee, nt) => {
          I0(Ee, {
            get keeping() {
              return G();
            },
            get onkeep() {
              return ee();
            },
            get onlook() {
              return F();
            },
            get onupdate() {
              return ie();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Vt = (Me) => {
      as(Me, {
        label: "Who is not in these photos",
        get from() {
          return e(re);
        },
        children: (Ee, nt) => {
          tf(Ee, {
            get people() {
              return le().all;
            },
            get disabled() {
              return pe();
            },
            onnot: (Je) => {
              h(te, ""), we()(Je);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, an = (Me) => {
      as(Me, {
        label: "Zoom",
        get from() {
          return e(re);
        },
        slim: !0,
        children: (Ee, nt) => {
          F0(Ee, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return O();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    Y(wt, (Me) => {
      e(te) === "filters" ? Me(Be) : e(te) === "sort" ? Me(vt, 1) : e(te) === "mix" && M() ? Me(Dt, 2) : e(te) === "stacks" ? Me(Pt, 3) : e(te) === "keep" && G() ? Me(Tt, 4) : e(te) === "who" && le().all.length ? Me(Vt, 5) : e(te) === "zoom" && Me(an, 6);
    });
  }
  N(
    (Me, Ee) => {
      bt = Xe(at, 1, "title svelte-cmxzsd", null, bt, { three: W() && G() && !m() }), me(se, "aria-busy", g()), de = Xe(se, 1, "svelte-cmxzsd", null, de, { loading: g() }), L(Ce, Me), L(ye, Ee), We = Xe(ke, 1, "glass pill svelte-cmxzsd", null, We, { picking: e(Ze) });
    },
    [
      () => m() ? xr(m().day, "short") : e(ve) === null ? "Photos" : Te(e(ve), "photo"),
      () => [
        tr && `Viewing as ${tr}`,
        m() ? e(ve) !== null && Te(e(ve), "photo") : e(ot),
        e(ne) > 0 && Te(e(ne), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), _(n, rt), Ot();
}
Bt(["click"]);
const _o = 12, df = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function mw(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(_o)), o = new Uint8Array(await crypto.subtle.encrypt(df(s, t, a), n, r)), l = new Uint8Array(_o + o.length);
  return l.set(s), l.set(o, _o), l;
}
async function ww(n, t, a, r) {
  return crypto.subtle.decrypt(df(new Uint8Array(r, 0, _o), t, a), n, new Uint8Array(r, _o));
}
const Qi = "index.json", _w = /^(sealed|pictures)-(\d+|full)$/, kl = () => navigator.storage.getDirectory(), $i = (n, t) => `${t ? "pictures" : "sealed"}-${Oo(n)}`;
async function ec(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await kl()).keys()
  ) {
    const [, r, s] = _w.exec(a) ?? [];
    n.includes(r) && t.add(zd(s));
  }
  return [...t];
}
const ff = () => ec(["sealed", "pictures"]), vf = () => ec(["pictures"]);
async function mi(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await kl()).getDirectoryHandle($i(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Qi)).getFile()).text());
  } catch (o) {
    if (o.name !== "NotFoundError" && !(o instanceof SyntaxError)) throw o;
  }
  return { folder: r, packs: s };
}
async function hf(n) {
  (await vf()).includes(n) && await (await kl()).removeEntry($i(n, !0), { recursive: !0 });
}
async function gf(n) {
  await hf(n), (await ec(["sealed"])).includes(n) && await (await kl()).removeEntry($i(n, !1), { recursive: !0 });
}
class Ls extends Error {
}
async function pf(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Ls("could not be written", { cause: r });
  }
}
let bw = 0;
async function mf(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => mw(t, Oo(a), l, i))), o = `${Date.now().toString(36)}-${bw++}`;
  try {
    await pf(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function yw(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, u) => ({ s: i, bytes: s.subarray(o, o += r[u]) }));
  return o === s.length ? l : null;
}
async function xw(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const u = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await ww(t, Oo(a), l[0], u).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const wf = (n, t) => pf(n, Qi, JSON.stringify(t));
async function wi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Qi && t.add(a);
  return t;
}
async function Xo(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const kw = {
  goesOn: !0,
  can: () => !0,
  app: () => na.version?.() ?? 1,
  // which the first does not say
  update: () => na.update?.(),
  byItself: () => (na.version?.() ?? 1) > 5,
  // version 5 asks for it where it no longer is
  level: () => zd(na.level()),
  choose: (n) => na.keep(Oo(n)),
  lock: () => na.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !na.version && n && this.level() && na.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`, and `{updating}` of `update`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(na.told()));
  },
  async settle() {
    na.sync();
    for (const n of await ff()) await gf(n);
    return null;
  }
};
function Sw(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const _f = "photos.keep", Mw = 4, bf = 3e3, yf = 3e7, Dl = () => Math.max(0, Number(localStorage.getItem(_f)) || 0), cl = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function _i({ folder: n, packs: t }) {
  await wf(n, t), cl();
}
async function Tw({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${Oo(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = Sw(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const u = i.flatMap((c, d) => c ? [{ s: a[d], bytes: l.subarray(...c) }] : []);
  !u.length || s.aborted || t.packs.push(await mf(t.folder, r, n, u));
}
const jl = (n) => n.reduce((t, a) => t + a, 0);
async function xf(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: Mw }, () => t(r).catch(o))), s;
}
async function Ew(n, t, a) {
  const r = [];
  for (const i of await vf()) {
    const { folder: u, packs: c } = await mi(i, { plain: !0 }), d = await wi(u);
    r.push({ edge: i, folder: u, packs: c.filter(({ name: p }) => d.has(p)) });
  }
  if (!r.length) return;
  const s = jl(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: u }) => u)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > yf ? await kf() : null;
  try {
    for (const { edge: i, folder: u, packs: c } of r) {
      const d = await mi(i, { create: !0 }), p = await wi(d.folder);
      d.packs = d.packs.filter(({ name: M }) => p.delete(M)), await Xo(d.folder, p);
      const g = new Set(d.packs.flatMap(({ ids: M }) => M)), m = [];
      let k = performance.now();
      const b = async () => {
        for (let M = !1; ; M = !0) {
          const T = m.splice(0);
          try {
            await _i(d), await Xo(u, T.map(({ pack: R }) => R.name));
          } catch (R) {
            const B = T.pop();
            if (!(R instanceof Ls) || !B) throw R;
            if (m.unshift(...T), c.push(B.pack), o -= jl(B.pack.sizes), !B.sealed) continue;
            d.packs.splice(d.packs.indexOf(B.sealed), 1), await Xo(d.folder, [B.sealed.name]);
            continue;
          }
          if (M && !T.length) throw new Ls("no room for a pack and the index");
          return T.length;
        }
      };
      let w = Promise.resolve(0);
      const y = () => (k = performance.now(), w = w.catch(() => 0).then(b));
      for (; ; ) {
        const M = await xf(t, async (R) => {
          for (let B; !R.aborted && (B = c.shift()); ) {
            try {
              const P = B.ids.every((I) => g.has(I)) ? null : await yw(u, B), O = P && await mf(d.folder, n, i, P);
              O && d.packs.push(O), m.push({ pack: B, sealed: O });
            } catch (P) {
              throw c.push(B), P;
            }
            o += jl(B.sizes), a({ done: o }), performance.now() - k > bf && await y();
          }
        }), T = await y();
        if (t.aborted) return;
        if (!M && !c.length) break;
        if (M && !(M instanceof Ls)) throw M;
        if (!T) throw M ?? new Ls("no room for the index");
      }
      await hf(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  cl();
}
async function kf() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const Aw = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Dl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(_f, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Dl();
    for (const p of await ff()) p > l && await gf(p);
    if (cl(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await Ew(t, n, r), n.aborted) return null;
    const i = await a(n), u = [];
    let c = 0, d = 0;
    for (const { edge: p, bytes: g, photos: m } of i) {
      if (p > l || !m.length) continue;
      const { folder: k, packs: b } = await mi(p, { create: !0 }), w = await wi(k);
      let y = b.filter(({ name: P }) => w.has(P));
      await xw(k, t, p, y) || (y = []);
      const { good: M, missing: T } = rg(m, y);
      for (const { name: P } of M) w.delete(P);
      await Xo(k, w), M.length < b.length && await wf(k, M);
      const R = { folder: k, packs: M }, B = g / m.length;
      d += g, c += B * (m.length - T.length);
      for (const P of ag(T, ng(p))) u.push({ size: R, edge: p, list: P, each: B });
    }
    return cl(), n.aborted || (r({ done: c, total: d, state: u.length ? "working" : "kept" }), !u.length) ? null : async (p) => {
      const g = new Set(u.map(({ size: k }) => k)), m = d - c > yf ? await kf() : null;
      try {
        await p();
        let k = performance.now();
        const b = await xf(n, async (w) => {
          for (let y; !w.aborted && (y = u.shift()); ) {
            if (o(), Dl() !== l) return void s();
            await Tw(y, t, w), c += y.each * y.list.length, w.aborted || r({ done: c }), !(performance.now() - k < bf) && (k = performance.now(), await _i(y.size));
          }
        });
        for (const w of g) await _i(w).catch(() => {
        });
        if (b) throw b;
      } finally {
        m?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, xn = na ? kw : Aw, jo = "photos.keep.views", Rw = 3e4, Pw = 5 * 6e4, zw = () => "serviceWorker" in navigator && "caches" in window && xn.can();
class Fl extends Error {
}
function Ow({ onState: n, onSaid: t, views: a }) {
  const r = { level: xn.level(), offers: null, unasked: !1, app: 0, have: xn.app(), latest: 0, updating: "", byItself: !1, state: "", done: 0, total: 0, closed: xn.goesOn, sealed: !xn.goesOn || xn.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, u = 0, c = !1, d = 0;
  const p = (D) => {
    Object.assign(r, D), n({ ...r });
  }, g = xn.follow ? () => {
  } : p, m = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), k = () => {
    if (m()) throw new Fl();
  }, b = () => navigator.serviceWorker.controller;
  function w() {
    return new Promise((D) => {
      const { port1: E, port2: H } = new MessageChannel();
      E.onmessage = ({ data: j }) => D(j), b().postMessage({ ask: "check", key: !!(xn.needsKey && xn.level()) }, [H]);
    });
  }
  async function y() {
    if (!b()) return;
    i = Date.now();
    const D = await w();
    if (t(D), !D.signedOut) {
      if (xn.signedIn?.(D.who), D.app && (d = D.app, T()), !D.offline)
        return l = D.key ?? null, B(D.mark);
      i = 0, xn.level() && r.state !== "kept" && g({ state: "offline" });
    }
  }
  async function M(D) {
    const E = await fetch("/api/pictures", { signal: D });
    if (!E.ok) throw new Error(`/api/pictures ${E.status}`);
    const H = await E.json(), j = sg(H);
    return d = H.app?.version ?? 0, p({ offers: og(j), unasked: !1 }), T(), j;
  }
  function T() {
    if (!d) return;
    const D = d > xn.app();
    p({
      app: D ? d : 0,
      latest: D || !xn.update ? 0 : xn.app(),
      byItself: xn.byItself?.() ?? !1
    });
  }
  async function R() {
    T();
    const D = await fetch("/api/mark", { cache: "no-store" });
    D.ok && (d = (await D.json()).app ?? d, T());
  }
  function B(D = null) {
    s.abort(), s = new AbortController(), clearTimeout(u);
    const { signal: E } = s;
    c = !1;
    const H = () => navigator.locks.request("keep", { signal: E }, () => P(E, D));
    return o = o.then(H).catch((j) => {
      if (E.aborted) return;
      const ae = j instanceof Ls;
      c = j instanceof Fl;
      const le = ae ? "full" : c ? "wifi" : "offline";
      g(r.state === "sealing" ? { state: le, done: 0, total: 0 } : { state: le }), !ae && !c && (u = setTimeout(() => B(D), Rw));
    }), o;
  }
  async function P(D, E) {
    if (D.aborted) return;
    const H = xn.level();
    p({ level: H });
    const j = await xn.settle({ signal: D, key: l, read: M, show: g, again: () => B(), wifi: k });
    if (!H || D.aborted) return;
    if (m()) {
      if (j) throw new Fl();
      c = await I(E);
      return;
    }
    const ae = () => q(D, E);
    await (j ? j(ae) : ae());
  }
  const O = (D) => `${D} ${JSON.stringify(a().map((E) => E(null)))}`, I = async (D) => !!D && (localStorage.getItem(jo) !== O(D) || !await caches.has($h(D)));
  async function q(D, E) {
    if (!await I(E)) return;
    localStorage.removeItem(jo);
    const H = O(E);
    for (const j of a())
      for (let ae = null; ; ) {
        k();
        const le = await fetch(j(ae), { signal: D, priority: "low", headers: { [eg]: "1" } });
        if (!le.ok) throw new Error(`the lists ${le.status}`);
        if (ae = (await le.json()).next, !ae) break;
      }
    localStorage.setItem(jo, H);
  }
  const A = () => {
    document.hidden || navigator.onLine && (c || r.state === "offline" || r.state === "wifi" || Date.now() - i > Pw) && y();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(D) {
      xn.follow ? xn.follow(p) : p({}), navigator.serviceWorker.addEventListener("message", ({ data: E }) => E.news ? y() : t(E)), document.addEventListener("visibilitychange", A), window.addEventListener("online", A), navigator.connection?.addEventListener?.("change", A), navigator.serviceWorker.addEventListener("controllerchange", () => i && y()), D && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, b() || await new Promise((E) => navigator.serviceWorker.addEventListener("controllerchange", E, { once: !0 })), await y();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => (r.offers ? R() : M()).catch(() => r.offers || p({ unasked: !0 })),
    /** Gets the app there is, or a later one. The browser is given a link that needs no sign-in, as it may leave the
     * download to something that has none. The app opens it outside, where it is of another address than the page. */
    async update() {
      if (p({ updating: "working" }), xn.byItself?.()) return xn.update();
      try {
        const D = await fetch("/api/app", { cache: "no-store" });
        if (!D.ok) throw new Error(`/api/app ${D.status}`);
        const { path: E, outside: H } = await D.json();
        location.assign(`${xn.goesOn ? H : ""}${E}`), p({ updating: "" });
      } catch {
        p({ updating: "failed" });
      }
    },
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(D) {
      return xn.choose(D), localStorage.removeItem(jo), p({ level: D }), g({ state: D ? "working" : "" }), b() && D ? y() : B();
    },
    /** After a sign-out that did not go through. */
    resume: y,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && xn.lock?.(), xn.level() > 0 && !!b();
    }
  };
}
const Lw = [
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
], Gc = "That photo is no longer in the library.", Vc = "The file for that photo is not where it should be.", Cw = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Gc,
  "/api/reveal 404": Gc,
  "/api/reveal 403": Vc,
  "/api/reveal 409": Vc
};
function Nw(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Lw.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Cw[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Iw(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Dw(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (P) => Math.sqrt(P) * 120, easing: l = Iw } = r, i = getComputedStyle(n), u = i.transform === "none" ? "" : i.transform, [c, d] = i.transformOrigin.split(" ").map(parseFloat);
  c /= n.clientWidth, d /= n.clientHeight;
  var p = jw(n), g = n.clientWidth / a.width / p, m = n.clientHeight / a.height / p, k = t.left + t.width * c, b = t.top + t.height * d, w = a.left + a.width * c, y = a.top + a.height * d, M = (k - w) * g, T = (b - y) * m, R = t.width / a.width, B = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + T * T)) : o,
    easing: l,
    css: (P, O) => {
      var I = O * M, q = O * T, A = P + O * R, D = P + O * B;
      return `transform: ${u} translate(${I}px, ${q}px) scale(${A}, ${D});`;
    }
  };
}
function jw(n) {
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
const Fw = 0.92;
async function Bw(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: u, value: c } = await i.read();
    if (u) break;
    o.push(c), l += c.length, t(s ? Math.min(1, l / s) * Fw : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Hw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, qw = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, Sf = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var Ww = /* @__PURE__ */ Xn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), Uw = /* @__PURE__ */ Xn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), Yw = /* @__PURE__ */ Xn('<path d="M9 5.6v4M9 12.1v.1"></path>'), Kw = /* @__PURE__ */ S('<span class="n svelte-90l7ri"> </span>'), Gw = /* @__PURE__ */ S('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), Vw = /* @__PURE__ */ S('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Xw(n, t) {
  zt(t, !0);
  let a = oe(t, "state", 3, null), r = oe(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = oe(t, "pixels", 3, 0), o = oe(t, "shown", 3, !1), l = oe(t, "corner", 19, () => ({ x: 0, y: 0 })), i = oe(t, "pinch", 3, 1);
  const u = 2 * Math.PI * 7, c = /* @__PURE__ */ U(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ U(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var p = Vw();
  let g;
  var m = f(p);
  let k;
  var b = f(m);
  {
    var w = (y) => {
      var M = Gw(), T = Ue(M);
      let R;
      var B = v(f(T));
      {
        var P = (ae) => {
          var le = Ww();
          me(le, "stroke-dasharray", u);
          let we;
          N(() => we = Wt(le, "", we, {
            "stroke-dashoffset": u * (1 - (e(c) ? 1 : r() ?? 0.25))
          })), _(ae, le);
        };
        Y(B, (ae) => {
          a() !== "failed" && ae(P);
        });
      }
      var O = v(B);
      {
        var I = (ae) => {
          var le = Uw();
          _(ae, le);
        };
        Y(O, (ae) => {
          e(c) && ae(I);
        });
      }
      var q = v(O);
      {
        var A = (ae) => {
          var le = Yw();
          _(ae, le);
        };
        Y(q, (ae) => {
          a() === "failed" && ae(A);
        });
      }
      var D = v(T, 2), E = f(D), H = v(D, 2);
      {
        var j = (ae) => {
          var le = Kw(), we = f(le);
          N((pe) => L(we, pe), [() => qw(s())]), _(ae, le);
        };
        Y(H, (ae) => {
          a() === "full" && ae(j);
        });
      }
      N(() => {
        R = Xe(T, 0, "svelte-90l7ri", null, R, { spins: a() === "loading" && r() === null }), L(E, e(d));
      }), _(y, M);
    };
    Y(b, (y) => {
      o() && y(w);
    });
  }
  On(m, (y) => Ln?.(y)), N(() => {
    g = Wt(p, "", g, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Xe(m, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(c) });
  }), _(n, p), Ot();
}
function Jw(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function Zw(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Qw(n) {
  return { action: "remove", photos: [n.s] };
}
function $w(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function e_(n) {
  return n?.endsWith("-alone") ?? !1;
}
const t_ = 25;
function Xc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = xl(o) * a;
    s + Dn + l > t && (r.push([]), s = -Dn), r.at(-1).push(l), s += Dn + l;
  }
  return r;
}
function Jc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(xl)));
  const o = (d) => {
    const p = Xc(n, t, d).length;
    return p * d + Dn * (p - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < t_ && r < s; d++) {
    const p = (r + s) / 2;
    o(p) ? r = p : s = p;
  }
  const l = Xc(n, t, r), i = (d) => d.reduce((p, g) => p + g, 0) + Dn * (d.length - 1), u = (t - Math.max(...l.map(i))) / 2, c = (a - l.length * r - Dn * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let g = u;
    return d.map((m) => {
      const k = {
        x: Math.round(g),
        y: Math.round(c + p * (r + Dn)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return g += m + Dn, k;
    });
  });
}
function Zc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function n_(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Sa = { scale: 1, x: 0, y: 0 }, a_ = 8, r_ = 2, s_ = 2e-3, o_ = 0.01, l_ = 33, Mf = (n, t, a) => Math.max(a_, r_ * t / (Math.max(n.w, n.h, 1) * a)), Tf = 2.5, Ef = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? l_ : 1) * (a && Math.abs(n) < 50 ? o_ : s_));
function Qc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function Dr(n, t, a, r, s) {
  return n.scale <= 1 ? Sa : {
    scale: n.scale,
    x: Qc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Qc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Jo(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, u = a.x - (r.x + r.w / 2), c = a.y - (r.y + r.h / 2);
  return Dr({ ...n, scale: l }, (u - n.x) * (1 - i), (c - n.y) * (1 - i), r, s);
}
const i_ = 8, c_ = 300, u_ = 40, d_ = 60;
function Af({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, u = { x: 0, y: 0, at: 0 }, c = null;
  function d() {
    const [b, w] = [...s.values()];
    return w ? { x: (b.x + w.x) / 2, y: (b.y + w.y) / 2, gap: Math.max(1, Math.hypot(b.x - w.x, b.y - w.y)) } : b && { ...b, gap: 0 };
  }
  function p({ pointerId: b, clientX: w, clientY: y, timeStamp: M }) {
    s.set(b, { x: w, y }), i = s.size > 1, l = { x: w, y }, u = { x: 0, y: 0, at: M }, o = d();
  }
  function g({ pointerId: b, clientX: w, clientY: y, timeStamp: M }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: w, y }), !i) {
      if (Math.hypot(w - l.x, y - l.y) < i_) return;
      i = !0, o = d(), u.at = M;
      return;
    }
    const T = d(), [R, B] = [T.x - o.x, T.y - o.y];
    if (s.size > 1) n(T.gap / o.gap, o, R, B);
    else {
      const P = Math.max(1, M - u.at);
      u = { x: u.x * 0.3 + R / P * 0.7, y: u.y * 0.3 + B / P * 0.7, at: M }, t(R, B);
    }
    o = T;
  }
  function m({ pointerId: b, clientX: w, clientY: y, timeStamp: M }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      u = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - u.at < d_ && (u.x || u.y) && a(u.x, u.y);
      return;
    }
    const T = c !== null && M - c.at < c_ && Math.hypot(w - c.x, y - c.y) < u_;
    c = T ? null : { x: w, y, at: M }, r({ x: w, y }, T);
  }
  function k({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: p, move: g, up: m, cancel: k, moved: () => i };
}
const Bl = (n) => {
  var t = f_();
  _(n, t);
};
var f_ = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), v_ = /* @__PURE__ */ S('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), h_ = /* @__PURE__ */ S('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), g_ = /* @__PURE__ */ S('<button class="picture svelte-5g1i2z" type="button"><!></button>'), p_ = /* @__PURE__ */ S('<div class="picture svelte-5g1i2z"><!></div>'), m_ = /* @__PURE__ */ S('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), w_ = /* @__PURE__ */ S('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), __ = /* @__PURE__ */ S('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), b_ = /* @__PURE__ */ S("<div><!> <!></div>"), y_ = /* @__PURE__ */ S('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), x_ = /* @__PURE__ */ S('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), k_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), S_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), M_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z"> </button>'), T_ = /* @__PURE__ */ S('<button class="reset svelte-5g1i2z" type="button"> </button>'), E_ = /* @__PURE__ */ S('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function A_(n, t) {
  zt(t, !0);
  const a = (ce, Fe = Zt, Ve = Zt, Et = Zt) => {
    var jt = h_(), Jt = Ue(jt), vn = v(Jt, 2);
    let Hn;
    var ur = v(vn, 2);
    {
      var ts = (ha) => {
        var bn = v_();
        N(() => me(bn, "src", e(He))), _t("load", bn, (Tn) => {
          const qn = (
            /** @type {HTMLImageElement} */
            Tn.currentTarget
          );
          qn.classList.add("loaded"), h(V, Math.max(qn.naturalWidth, qn.naturalHeight), !0), h(he, Hw(qn.naturalWidth, qn.naturalHeight, Ld));
        }), _t("error", bn, We), _(ha, bn);
      };
      Y(ur, (ha) => {
        Fe().id === e(ne) && e(He) && e(Ze) === e(ne) && ha(ts);
      });
    }
    N(
      (ha, bn, Tn) => {
        me(Jt, "src", ha), me(Jt, "decoding", wn && !Et() ? "async" : "sync"), me(vn, "src", bn), me(vn, "decoding", e(W) >= 0 ? "sync" : "async"), Hn = Xe(vn, 1, "svelte-5g1i2z", null, Hn, Tn);
      },
      [
        () => Ir(Fe().s),
        () => Ys(Fe().s, Math.max(Ve().w, Ve().h) * devicePixelRatio),
        () => ({ loaded: e(ae).has(Fe().id) })
      ]
    ), _t("load", vn, () => h(ae, new Set(e(ae)).add(Fe().id), !0)), _(ce, jt);
  };
  let r = oe(t, "frames", 19, () => []), s = oe(t, "cover", 3, null), o = oe(t, "origin", 3, null), l = oe(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(t, "caption", 3, async () => null), u = oe(t, "onsameday", 3, null), c = oe(t, "name", 3, null), d = oe(t, "onfix", 3, () => {
  }), p = oe(t, "fixing", 3, !1), g = oe(t, "still", 3, !1), m = oe(t, "back", 3, !1), k = oe(t, "forward", 3, !1), b = oe(t, "onstep", 3, () => {
  }), w = oe(t, "onreveal", 3, null), y = oe(t, "ontakeout", 3, null), M = oe(t, "seeingOut", 3, !1), T = oe(t, "onclose", 3, () => {
  }), R = /* @__PURE__ */ J(Ht(document.documentElement.clientWidth)), B = /* @__PURE__ */ J(Ht(document.documentElement.clientHeight));
  const P = 84, O = 44, I = /* @__PURE__ */ U(() => e(R) < 640), q = /* @__PURE__ */ U(() => e(I) ? 64 : 28), A = /* @__PURE__ */ U(() => e(I) ? 12 : 72), D = /* @__PURE__ */ U(() => r().length > 1), E = /* @__PURE__ */ U(() => e(D) ? `${r().length} photos in this stack` : "One photo"), H = /* @__PURE__ */ U(() => r().findIndex((ce) => ce.id === s()));
  let j = /* @__PURE__ */ J(null), ae = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set()));
  const le = /* @__PURE__ */ U(() => Math.max(0, e(R) - e(A) * 2)), we = /* @__PURE__ */ U(() => Math.max(0, e(B) - e(q) - P)), pe = /* @__PURE__ */ U(() => Jc(r(), e(le), e(we)));
  let Q = /* @__PURE__ */ J(null);
  const W = /* @__PURE__ */ U(() => n_(r(), e(Q))), G = /* @__PURE__ */ U(() => e(pe).map((ce, Fe) => Fe === e(W) ? Jc([r()[Fe]], e(le), e(we))[0] : ce)), ee = /* @__PURE__ */ U(() => e(W) >= 0 ? `${e(W) + 1} of ${r().length}` : `${r().length} photos`), F = /* @__PURE__ */ U(() => r()[e(W) >= 0 ? e(W) : Math.max(0, e(H))]), ie = 200, te = 500, re = /* @__PURE__ */ U(() => e(D) ? e(W) : 0);
  let ue = /* @__PURE__ */ J(Sa), ge = /* @__PURE__ */ J(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Re = /* @__PURE__ */ J(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), V = /* @__PURE__ */ J(
    0
    // the longer side of the photograph at its own size, once it is here
  ), ve = /* @__PURE__ */ J(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ne = /* @__PURE__ */ J(null), he = /* @__PURE__ */ J(
    { state: null }
    // what has become of that one, for `Detail`
  ), He = /* @__PURE__ */ J(null), Ze = /* @__PURE__ */ J(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ae = /* @__PURE__ */ U(() => ({ w: e(R), h: e(B) })), Te = (ce) => ({
    ...e(G)[ce],
    x: e(G)[ce].x + e(A),
    y: e(G)[ce].y + e(q)
  });
  function Ye(ce) {
    e(re) < 0 || e(kt) || (ce.preventDefault(), !e(ve) && (Me(), Yt(), Qe(Ef(ce), { x: ce.clientX, y: ce.clientY })));
  }
  function Qe(ce, Fe) {
    const Ve = Te(e(re)), Et = Mf(Ve, e(Ne) === e(ne) ? e(V) : 0, devicePixelRatio);
    h(ue, Jo(e(ue), ce, Fe, Ve, e(Ae), Et)), e(Ne) === e(ne) && e(he).state === "failed" && performance.now() - ke > ft && Ri($);
  }
  const ct = 300, De = 300;
  let ot = 1, Ie = null, $e = !1, _e = 0, xe = 0, ze = 0, qe = !1, rt = !1, at = /* @__PURE__ */ J(
    !1
    // a double tap's change of size is seen to happen
  );
  const bt = Af({
    onpinch(ce, Fe, Ve, Et) {
      if (e(kt) || e(ge) > 1.01) return;
      if (e(re) >= 0) {
        const vn = Te(e(re)), Hn = Ie && {
          x: vn.x + vn.w / 2 + e(ue).x + Ie.x * vn.w * e(ue).scale,
          y: vn.y + vn.h / 2 + e(ue).y + Ie.y * vn.h * e(ue).scale
        };
        Qe(ce, Hn ?? Fe), h(ue, Dr(e(ue), Ve, Et, vn, e(Ae)));
        return;
      }
      if (ot *= ce, ot < 1.06) return;
      const jt = it(Fe), Jt = Te(jt);
      Ie = {
        x: (Fe.x - Jt.x) / Jt.w - 0.5,
        y: (Fe.y - Jt.y) / Jt.h - 0.5
      }, Je(jt, !1);
    },
    onpan(ce, Fe) {
      e(re) >= 0 && e(ge) <= 1.01 && h(ue, Dr(e(ue), ce, Fe, Te(e(re)), e(Ae)));
    },
    onthrow(ce, Fe) {
      if (e(re) < 0 || e(ue).scale <= 1 || Dt()) return;
      let Ve = performance.now();
      const Et = (jt) => {
        const Jt = Math.min(Math.max(jt - Ve, 0), 32);
        if (Ve = jt, ze = 0, e(re) < 0 || e(kt)) return;
        const vn = e(ue);
        if (h(ue, Dr(e(ue), ce * Jt, Fe * Jt, Te(e(re)), e(Ae))), Jt && e(
          ue
          // at its edge
        ).x === vn.x && e(ue).y === vn.y) return;
        const Hn = Math.exp(-Jt / De);
        [ce, Fe] = [ce * Hn, Fe * Hn], Math.hypot(ce, Fe) > 0.03 && (ze = requestAnimationFrame(Et));
      };
      ze = requestAnimationFrame(Et);
    },
    ontap(ce, Fe) {
      if ($e) return En();
      !Fe || e(re) < 0 || e(kt) || e(ge) > 1.01 || (_e = performance.now() + ct, Me(), h(at, !Dt()), e(ue).scale > 1 ? h(ue, Sa) : Qe(Tf, ce));
    }
  });
  function se() {
    cancelAnimationFrame(ze), ze = 0, clearTimeout(xe);
  }
  function de(ce) {
    ce.target.closest(".lane, .actions, .tools") || (qe = ze !== 0, se(), h(at, !1), ot = 1, Ie = null, $e = !ce.target.closest(".frame"), bt.down(ce));
  }
  function Ce(ce) {
    if (ce.pointerType !== "touch") return Le();
    bt.up(ce), (bt.moved() || qe) && (_e = performance.now() + ct);
  }
  function Oe(ce, Fe) {
    performance.now() < _e || (ce !== e(W) ? Je(ce, Fe.detail === 0) : rt && Fe.detail !== 0 ? (clearTimeout(xe), xe = setTimeout(() => e(W) >= 0 && !e(kt) && tt(), ct)) : tt());
  }
  function ye(ce) {
    e(ue).scale <= 1 || h(ve, { x: ce.clientX, y: ce.clientY, gone: !1 }, !0);
  }
  function Ke(ce) {
    if (!e(ve)) return;
    const [Fe, Ve] = [ce.clientX - e(ve).x, ce.clientY - e(ve).y];
    !e(ve).gone && Math.hypot(Fe, Ve) < 4 || (h(ue, Dr(e(ue), Fe, Ve, Te(e(re)), e(Ae))), h(ve, { x: ce.clientX, y: ce.clientY, gone: !0 }, !0));
  }
  function Le() {
    if (e(ve)?.gone) {
      const ce = (Fe) => Fe.stopPropagation();
      window.addEventListener("click", ce, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ce, { capture: !0 }));
    }
    h(ve, null);
  }
  const Ne = /* @__PURE__ */ U(() => r()[e(re)]?.id);
  At(() => {
    e(Ne), h(ue, Sa), h(ve, null), h(at, !1), se(), pn(() => e(he).state) === "loading" && h(ne, null);
  });
  function it({ x: ce, y: Fe }) {
    const Ve = (Et) => {
      const jt = Te(Et);
      return Math.hypot(jt.x + jt.w / 2 - ce, jt.y + jt.h / 2 - Fe);
    };
    return r().reduce((Et, jt, Jt) => Ve(Jt) < Ve(Et) ? Jt : Et, 0);
  }
  const mt = () => !wn || Sf(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), St = /* @__PURE__ */ U(() => {
    const ce = e(ue).scale * e(ge);
    if (e(kt) || ce <= 1.01 && (e(re) < 0 || !mt())) return null;
    const { x: Fe, y: Ve } = e(Re), Et = window.visualViewport, jt = e(re) < 0 ? it({ x: Fe + Et.width / 2, y: Ve + Et.height / 2 }) : e(re);
    return e(G)[jt] && Cd(Math.max(e(G)[jt].w, e(G)[jt].h) * devicePixelRatio * ce) ? r()[jt].id : null;
  });
  At(() => {
    const ce = e(St) ?? (e(re) >= 0 && !e(kt) && mt() ? e(Ne) : null);
    if (!ce) return;
    const Fe = setTimeout(() => h(ne, ce, !0), e(St) ? ie : te);
    return () => clearTimeout(Fe);
  }), At(() => {
    e(St) && h(Ze, e(St), !0);
  });
  const ft = 1e3;
  let $ = /* @__PURE__ */ J(0), ke = 0;
  function We() {
    ke = performance.now(), h(he, { state: "failed" });
  }
  At(() => {
    e($);
    const ce = e(ne), Fe = pn(() => r().find((jt) => jt.id === ce)?.s);
    if (h(V, 0), h(he, { state: null }), !Fe) return;
    const Ve = new AbortController();
    let Et = null;
    return h(he, { state: "loading", share: null }), Bw(Nd(Fe), (jt) => !Ve.signal.aborted && h(he, { state: "loading", share: jt }), Ve.signal).then((jt) => {
      Ve.signal.aborted || (jt ? h(He, Et = URL.createObjectURL(jt), !0) : h(he, { state: "most" }));
    }).catch(() => Ve.signal.aborted || We()), () => {
      Ve.abort(), h(He, null), Et && URL.revokeObjectURL(Et);
    };
  }), _n(() => {
    const ce = window.visualViewport, Fe = () => {
      e(ge) !== ce.scale && Yt(), h(ge, ce.scale, !0), h(Re, { x: ce.offsetLeft, y: ce.offsetTop });
    };
    Fe();
    for (const Ve of ["resize", "scroll"]) ce.addEventListener(Ve, Fe);
    return () => {
      for (const Ve of ["resize", "scroll"]) ce.removeEventListener(Ve, Fe);
    };
  });
  function st(ce, Fe, Ve) {
    const Et = ce.id === s() || Ve === e(W) ? o() : l().get(ce.id);
    return Et ? Zc(
      {
        x: Et.left - e(A),
        y: Et.top - e(xt) - e(q),
        w: Et.width,
        h: Et.height
      },
      Fe
    ) : null;
  }
  let yt = window.scrollY, xt = /* @__PURE__ */ J(0);
  At(() => {
    o(), yt = window.scrollY;
  });
  let dt = /* @__PURE__ */ J(null);
  const wt = /* @__PURE__ */ U(() => e(F)?.id);
  At(() => {
    const ce = e(wt);
    let Fe = !0;
    const Ve = setTimeout(
      async () => {
        const Et = await i()(ce);
        Fe && h(dt, Et, !0);
      },
      90
    );
    return () => {
      Fe = !1, clearTimeout(Ve);
    };
  });
  const Be = 220, vt = 110, Dt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ J(null), Tt = null, Vt = 0;
  const an = (ce) => e(j)?.querySelectorAll(".frame")[ce];
  function Me() {
    Tt?.cancel(), Tt = null, h(Pt, null);
  }
  async function Ee(ce, Fe) {
    const Ve = e(j).querySelector(".frames").getBoundingClientRect(), Et = an(ce).getBoundingClientRect();
    if (Me(), h(Q, Fe, !0), Dt() || (h(Pt, r()[ce].id, !0), await Ka(), !e(
      j
      // closed meanwhile
    ))) return;
    const jt = {
      x: Et.left - Ve.left,
      y: Et.top - Ve.top,
      w: Et.width,
      h: Et.height
    }, Jt = an(ce)?.animate({ transform: [Zc(jt, e(G)[ce]) ?? "none", "none"] }, {
      duration: Be,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Jt) return Me();
    Tt = Jt, Jt.onfinish = () => Tt === Jt && Me();
  }
  let nt = !1;
  function Je(ce, Fe) {
    e(kt) || (nt = Fe, Ee(ce, { id: r()[ce].id, at: ce }), e(j).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ce = e(W);
    h(ue, Sa), await Ee(ce, null), nt && e(j) && an(ce)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ht(ce) {
    const Fe = e(W) + ce;
    Fe < 0 || Fe >= r().length || (Me(), h(Q, { id: r()[Fe].id, at: Fe }, !0));
  }
  At(() => {
    e(W), r().length < 2 && h(Q, null), Ka().then(() => {
      document.activeElement === document.body && e(j)?.focus({ preventScroll: !0 });
    });
  });
  const Rt = 1600;
  let Ut = /* @__PURE__ */ J(!1), Ct = 0;
  function Yt() {
    h(Ut, !1), clearTimeout(Ct), Ct = setTimeout(() => h(Ut, !0), Rt);
  }
  const Lt = 220;
  let kt = /* @__PURE__ */ J(!1), Ft = 0;
  const un = 2400, Mn = /* @__PURE__ */ U(() => e(he).state !== null && e(he).state !== "loading");
  let fn = /* @__PURE__ */ J(!1);
  At(() => {
    if (!e(Mn)) return;
    h(fn, !0);
    const ce = setTimeout(() => h(fn, !1), un);
    return () => {
      clearTimeout(ce), h(fn, !1);
    };
  });
  const Nn = /* @__PURE__ */ U(() => e(he).state !== null && e(ue).scale * e(ge) > 1.01 && !e(kt) && (e(re) < 0 || e(Ne) === e(ne)) && (!e(Mn) || e(fn) || !e(Ut)));
  function En() {
    e(kt) || (Me(), h(ue, Sa), h(xt, window.scrollY - yt), h(kt, !0), Ft = setTimeout(T(), Lt));
  }
  function Xt(ce, Fe = !1) {
    if (e(kt)) return;
    if (e(W) < 0) {
      b()(ce, Fe);
      return;
    }
    const Ve = performance.now();
    Fe && Ve - Vt < vt || (Vt = Ve, ht(ce));
  }
  function gn(ce) {
    const Fe = [...e(j).querySelectorAll("button:not(:disabled)")].filter((jt) => jt.checkVisibility({ visibilityProperty: !0 })), Ve = Fe.indexOf(document.activeElement), Et = Ve >= 0 || document.activeElement === e(j);
    (ce.shiftKey ? Ve > 0 : Et && Ve < Fe.length - 1) || (ce.preventDefault(), Fe.at(ce.shiftKey ? -1 : 0)?.focus());
  }
  function $t(ce) {
    if (!(ce.altKey || ce.ctrlKey || ce.metaKey)) {
      if (ce.key === "Tab") {
        gn(ce);
        return;
      }
      if (ce.key === "Escape") {
        e(ue).scale > 1 ? h(ue, Sa) : e(W) >= 0 && !e(kt) ? tt() : En();
        return;
      }
      if ((ce.key === "Enter" || ce.key === " ") && ce.target === e(j)) {
        if (ce.preventDefault(), ce.repeat || !e(D)) return;
        e(W) >= 0 ? tt() : Je(Math.max(0, e(H)), !1);
        return;
      }
      ce.key !== "ArrowLeft" && ce.key !== "ArrowRight" || (ce.preventDefault(), Xt(ce.key === "ArrowLeft" ? -1 : 1, ce.repeat));
    }
  }
  function Qt(ce) {
    if (!(ce.button !== 0 || !e(j).contains(ce.target))) {
      if (rt = ce.pointerType === "touch", rt) return de(ce);
      ce.target.closest(".frame.near") && ye(ce), ce.target.closest(".frame, .lane, .actions") || En();
    }
  }
  _n(() => Wr(En)), At(() => e(W) >= 0 ? Wr(() => !e(kt) && tt()) : void 0), _n(() => (e(j)?.focus(), Yt(), () => {
    Tt?.cancel(), se(), clearTimeout(Ct), clearTimeout(Ft);
  }));
  var en = E_();
  _t("keydown", mn, $t), _t("pointerdown", mn, Qt), _t("pointermove", mn, (ce) => (Yt(), ce.pointerType === "touch" ? bt.move(ce) : Ke(ce))), _t("pointerup", mn, Ce), _t("pointercancel", mn, (ce) => (bt.cancel(ce), Le()));
  let ra, sa;
  var kn = f(en);
  let da, lr;
  Mt(kn, 31, r, (ce) => ce.id, (ce, Fe, Ve) => {
    var Et = b_();
    let jt, Jt;
    var vn = f(Et);
    {
      var Hn = (bn) => {
        var Tn = g_(), qn = f(Tn);
        a(qn, () => e(Fe), () => e(G)[e(Ve)], () => e(Ve) === e(H)), N(() => me(Tn, "aria-label", e(Ve) === e(W) ? "Back to the whole stack" : `Enlarge photo ${e(Ve) + 1} of ${r().length}${e(Ve) === e(H) ? ", the cover" : ""}`)), X("click", Tn, (dr) => Oe(e(Ve), dr)), _(bn, Tn);
      }, ur = (bn) => {
        var Tn = p_(), qn = f(Tn);
        a(qn, () => e(Fe), () => e(G)[e(Ve)], () => !0), _(bn, Tn);
      };
      Y(vn, (bn) => {
        e(D) ? bn(Hn) : bn(ur, -1);
      });
    }
    var ts = v(vn, 2);
    {
      var ha = (bn) => {
        var Tn = __();
        let qn;
        var dr = f(Tn);
        {
          var ns = (Ea) => {
            var x = m_(), z = f(x);
            Bl(z), _(Ea, x);
          }, eo = (Ea) => {
            var x = w_(), z = f(x);
            Bl(z), X("click", x, () => d()("cover", e(Fe))), _(Ea, x);
          };
          Y(dr, (Ea) => {
            e(Ve) === e(H) ? Ea(ns) : Ea(eo, -1);
          });
        }
        var zr = v(dr, 2);
        N(() => qn = Xe(Tn, 1, "tools svelte-5g1i2z", null, qn, {
          small: e(G)[e(Ve)].w < 264,
          tiny: e(G)[e(Ve)].w < 130
        })), X("click", zr, () => d()("remove", e(Fe))), _(bn, Tn);
      };
      Y(ts, (bn) => {
        e(D) && c() && bn(ha);
      });
    }
    N(
      (bn, Tn) => {
        jt = Xe(Et, 1, "frame svelte-5g1i2z", null, jt, bn), Jt = Wt(Et, "", Jt, Tn);
      },
      [
        () => ({
          cover: e(Ve) === e(H),
          large: e(Ve) === e(W),
          top: e(Fe).id === e(Pt),
          near: e(Ve) === e(re) && e(ue).scale > 1,
          eased: e(Ve) === e(re) && e(at),
          held: e(Ve) === e(re) && e(ve) !== null,
          flies: e(Ve) === e(H) || l().has(e(Fe).id) || e(kt) && e(Ve) === e(W)
        }),
        () => ({
          left: `${e(G)[e(Ve)].x ?? ""}px`,
          top: `${e(G)[e(Ve)].y ?? ""}px`,
          width: `${e(G)[e(Ve)].w ?? ""}px`,
          height: `${e(G)[e(Ve)].h ?? ""}px`,
          "--flight": st(e(Fe), e(G)[e(Ve)], e(Ve)),
          scale: e(Ve) === e(re) && e(ue).scale > 1 ? e(ue).scale : null,
          translate: e(Ve) === e(re) && e(ue).scale > 1 ? `${e(ue).x}px ${e(ue).y}px` : null
        })
      ]
    ), mh(Et, () => Dw, () => ({ duration: e(W) >= 0 || Dt() ? 0 : 220 })), _(ce, Et);
  });
  var Jn = v(kn, 2);
  let Ge;
  var ba = f(Jn);
  {
    var Yr = (ce) => {
      var Fe = y_(), Ve = f(Fe);
      N(() => L(Ve, e(ee))), _(ce, Fe);
    };
    Y(ba, (ce) => {
      e(D) && ce(Yr);
    });
  }
  var Kr = v(ba, 2), Ar = f(Kr), fa = v(Kr, 2);
  {
    var Gr = (ce) => {
      var Fe = x_(), Ve = Ue(Fe);
      let Et;
      var jt = f(Ve);
      Bl(jt);
      var Jt = v(jt, 1, !0), vn = v(Ve, 2), Hn = f(vn);
      N(() => {
        Et = Xe(Ve, 1, "crown svelte-5g1i2z", null, Et, { on: e(W) === e(H) }), me(Ve, "aria-disabled", e(W) === e(H)), L(Jt, e(W) === e(H) ? "Cover" : "Make cover"), L(Hn, e(I) ? "Take out" : "Take out of stack");
      }), X("click", Ve, () => e(W) !== e(H) && d()("cover", e(F))), X("click", vn, () => d()("remove", e(F))), _(ce, Fe);
    }, Rr = (ce) => {
      var Fe = k_(), Ve = v(f(Fe)), Et = f(Ve);
      N(
        (jt) => {
          Fe.disabled = !e(dt)?.day, L(Et, jt);
        },
        [() => e(dt)?.day ? gt(e(dt).count) : ""]
      ), X("click", Fe, () => u()(s())), _(ce, Fe);
    };
    Y(fa, (ce) => {
      e(W) >= 0 && c() ? ce(Gr) : u() && ce(Rr, 1);
    });
  }
  var ir = v(fa, 2);
  {
    var ks = (ce) => {
      var Fe = S_();
      N(() => me(Fe, "title", e(D) && e(W) < 0 ? "Show the cover in its folder" : null)), X("click", Fe, () => w()(e(F))), _(ce, Fe);
    };
    Y(ir, (ce) => {
      w() && !(e(I) && e(W) >= 0) && ce(ks);
    });
  }
  var Vr = v(ir, 2);
  {
    var Xr = (ce) => {
      var Fe = M_(), Ve = f(Fe);
      N(() => L(Ve, M() ? "Put back" : "Take out")), X("click", Fe, () => y()(e(F))), _(ce, Fe);
    };
    Y(Vr, (ce) => {
      y() && (!e(D) || e(W) >= 0) && ce(Xr);
    });
  }
  var cr = v(Vr, 2);
  {
    var Jr = (ce) => {
      var Fe = T_(), Ve = f(Fe);
      N(() => L(Ve, e(D) ? "Reset stack" : "Put back in stack")), X("click", Fe, () => d()("reset")), _(ce, Fe);
    }, $s = /* @__PURE__ */ U(() => e(W) < 0 && c() && (e(D) || e_(c())));
    Y(cr, (ce) => {
      e($s) && ce(Jr);
    });
  }
  On(Jn, (ce) => Ln?.(ce));
  var Zr = v(Jn, 2);
  Xw(Zr, Ph(() => e(he), {
    get shown() {
      return e(Nn);
    },
    get corner() {
      return e(Re);
    },
    get pinch() {
      return e(ge);
    }
  }));
  var Ga = v(Zr, 2);
  let Ta, Qr;
  var va = f(Ga);
  On(va, (ce) => Ln?.(ce));
  var Pr = v(Ga, 2);
  let $r, es;
  var rn = f(Pr);
  On(rn, (ce) => Ln?.(ce));
  var ja = v(Pr, 2);
  let ta;
  var Va = f(ja);
  On(Va, (ce) => Ln?.(ce)), Cn(en, (ce) => h(j, ce), () => e(j)), N(
    (ce) => {
      ra = Xe(en, 1, "glass pane svelte-5g1i2z", null, ra, {
        resting: e(Ut),
        leaving: e(kt),
        still: g(),
        fixing: p()
      }), me(en, "aria-label", e(E)), sa = Wt(en, "", sa, {
        "--leave": "220ms",
        "touch-action": e(ge) > 1.01 ? "auto" : "none"
      }), da = Xe(kn, 1, "frames svelte-5g1i2z", null, da, { one: e(W) >= 0, moving: e(Pt) !== null }), lr = Wt(kn, "", lr, { inset: `${e(q) ?? ""}px ${e(A) ?? ""}px 84px` }), Ge = Xe(Jn, 1, "glass actions svelte-5g1i2z", null, Ge, { narrow: e(I) }), L(Ar, ce), Ta = Xe(Ga, 1, "lane svelte-5g1i2z", null, Ta, { narrow: e(I) }), Qr = Wt(Ga, "", Qr, {
        width: "44px",
        left: `${(e(I) ? e(A) : (e(A) - O) / 2) ?? ""}px`
      }), me(va, "title", `${e(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), me(va, "aria-label", e(W) >= 0 ? "Previous in this stack" : "Previous"), va.disabled = e(W) >= 0 ? e(W) === 0 : !m(), $r = Xe(Pr, 1, "lane svelte-5g1i2z", null, $r, { narrow: e(I) }), es = Wt(Pr, "", es, {
        width: "44px",
        right: `${(e(I) ? e(A) : (e(A) - O) / 2) ?? ""}px`
      }), me(rn, "title", `${e(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), me(rn, "aria-label", e(W) >= 0 ? "Next in this stack" : "Next"), rn.disabled = e(W) >= 0 ? e(W) === r().length - 1 : !k(), ta = Wt(ja, "", ta, {
        width: "44px",
        right: `${(e(I) ? e(A) : (e(A) - O) / 2) ?? ""}px`
      }), me(Va, "title", e(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(dt)?.day ? xr(e(dt).day, e(I) ? "short" : "long") : ""
    ]
  ), _t("wheel", en, Ye), X("click", va, () => Xt(-1)), X("click", rn, () => Xt(1)), X("click", Va, En), sr(en, "clientWidth", (ce) => h(R, ce)), sr(en, "clientHeight", (ce) => h(B, ce)), _(n, en), Ot();
}
Bt(["click"]);
var R_ = /* @__PURE__ */ S('<span class="err svelte-uzy12d"> </span>'), P_ = /* @__PURE__ */ S('<span class="muted svelte-uzy12d"> </span>'), z_ = /* @__PURE__ */ S(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), O_ = /* @__PURE__ */ S('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function L_(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function o() {
    h(r, !0), h(s, null);
    try {
      h(a, await qt.probe(), !0);
    } catch (g) {
      h(s, String(g), !0);
    } finally {
      h(r, !1);
    }
  }
  var l = O_(), i = f(l), u = f(i), c = v(i, 2);
  {
    var d = (g) => {
      var m = R_(), k = f(m);
      N(() => L(k, e(s))), _(g, m);
    }, p = (g) => {
      var m = aa(), k = Ue(m);
      {
        var b = (y) => {
          var M = P_(), T = f(M);
          N(
            (R) => L(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${R ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, M);
        }, w = (y) => {
          var M = z_(), T = f(M), R = f(T), B = v(T, 2), P = f(B);
          N(
            (O) => {
              L(R, O), L(P, e(a).command);
            },
            [() => gt(e(a).worklist)]
          ), _(y, M);
        };
        Y(k, (y) => {
          e(a).worklist === 0 ? y(b) : y(w, -1);
        });
      }
      _(g, m);
    };
    Y(c, (g) => {
      e(s) ? g(d) : e(a) && g(p, 1);
    });
  }
  N(() => {
    i.disabled = e(r), L(u, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), _(n, l), Ot();
}
Bt(["click"]);
var C_ = /* @__PURE__ */ S("<button> </button>"), N_ = /* @__PURE__ */ S('<p class="bad svelte-1xjbga"> </p>'), I_ = /* @__PURE__ */ S('<p class="muted svelte-1xjbga"> </p>'), D_ = /* @__PURE__ */ Xn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), j_ = /* @__PURE__ */ Xn('<path d="m4 4 8 8M12 4l-8 8"></path>'), F_ = /* @__PURE__ */ Xn('<circle cx="8" cy="8"></circle>'), B_ = /* @__PURE__ */ S('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), H_ = /* @__PURE__ */ S('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), q_ = /* @__PURE__ */ S(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), W_ = /* @__PURE__ */ S('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function U_(n, t) {
  zt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null);
  const u = /* @__PURE__ */ U(() => e(r)?.state === "running"), c = /* @__PURE__ */ U(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ U(() => e(r)?.steps.find((F) => F.state === "failed"));
  At(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const F = await qt.rebuildStatus();
      h(r, F, !0), h(o, null), F.state === "done" && F.started_at !== e(i) && (h(i, F.started_at, !0), t.oncomplete?.());
    } catch (F) {
      h(o, String(F), !0);
    }
  }
  _n(() => {
    p();
  }), At(() => {
    if (!e(u)) return;
    const F = setInterval(p, 700);
    return () => clearInterval(F);
  });
  async function g() {
    h(s, !0), h(o, null);
    try {
      h(r, await qt.rebuild(), !0);
    } catch (F) {
      h(o, String(F), !0);
    }
  }
  var m = W_(), k = Ue(m), b = f(k), w = f(b), y = v(b, 2);
  {
    var M = (F) => {
      var ie = C_();
      let te;
      var re = f(ie);
      N(() => {
        te = Xe(ie, 1, "link svelte-1xjbga", null, te, { bad: e(r).state === "failed" }), L(re, e(u) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", ie, () => h(s, !0)), _(F, ie);
    };
    Y(y, (F) => {
      e(r) && e(r).state !== "idle" && F(M);
    });
  }
  var T = v(k, 2), R = f(T), B = f(R), P = f(B), O = v(B, 2);
  {
    var I = (F) => {
      var ie = N_(), te = f(ie);
      N(() => L(te, e(o))), _(F, ie);
    };
    Y(O, (F) => {
      e(o) && F(I);
    });
  }
  var q = v(O, 2), A = f(q);
  {
    var D = (F) => {
      var ie = cn();
      N(() => L(ie, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(F, ie);
    }, E = (F) => {
      var ie = cn("The grid now matches your rules.");
      _(F, ie);
    }, H = (F) => {
      var ie = cn("This can take a few minutes. You can close this and it carries on.");
      _(F, ie);
    };
    Y(A, (F) => {
      e(r)?.state === "failed" ? F(D) : e(r)?.state === "done" ? F(E, 1) : e(u) && F(H, 2);
    });
  }
  var j = v(q, 2);
  {
    var ae = (F) => {
      var ie = I_(), te = f(ie);
      N(() => L(te, e(r).error)), _(F, ie);
    };
    Y(j, (F) => {
      e(r)?.state === "failed" && F(ae);
    });
  }
  var le = v(j, 2);
  Mt(le, 21, () => e(r)?.steps ?? [], Ha, (F, ie) => {
    var te = H_(), re = f(te), ue = f(re), ge = f(ue);
    {
      var Re = (ct) => {
        var De = D_();
        _(ct, De);
      }, V = (ct) => {
        var De = j_();
        _(ct, De);
      }, ve = (ct) => {
        var De = F_();
        N(() => me(De, "r", e(ie).state === "running" ? 4 : 2)), _(ct, De);
      };
      Y(ge, (ct) => {
        e(ie).state === "done" ? ct(Re) : e(ie).state === "failed" ? ct(V, 1) : ct(ve, -1);
      });
    }
    var ne = v(re, 2), he = f(ne), He = v(he), Ze = f(He), Ae = v(ne, 2), Te = f(Ae), Ye = v(Ae, 2);
    {
      var Qe = (ct) => {
        var De = B_(), ot = v(f(De), 2), Ie = f(ot);
        N(
          ($e) => {
            De.open = e(ie).state === "failed", L(Ie, $e);
          },
          [() => e(ie).log.join(`
`)]
        ), _(ct, De);
      };
      Y(Ye, (ct) => {
        e(ie).log.length && ct(Qe);
      });
    }
    N(() => {
      Xe(te, 1, wl(e(ie).state), "svelte-1xjbga"), L(he, a[e(ie).name] ?? e(ie).name), L(Ze, `, ${e(ie).state ?? ""}`), L(Te, e(ie).seconds === null ? "" : e(ie).seconds + " s");
    }), _(F, te);
  });
  var we = v(le, 2);
  {
    var pe = (F) => {
      var ie = q_(), te = v(f(ie), 6), re = f(te);
      N(() => L(re, `python -m photolib.restore_state ${e(c) ?? ""}`)), _(F, ie);
    };
    Y(we, (F) => {
      e(c) && F(pe);
    });
  }
  var Q = v(we, 2), W = f(Q), G = f(W), ee = v(W, 2);
  pl(ee, !0), Cn(T, (F) => h(l, F), () => e(l)), N(() => {
    b.disabled = e(u), L(w, e(u) ? "Applying…" : "Apply to grid"), L(P, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(G, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", b, g), _t("close", T, () => h(s, !1)), X("click", T, (F) => F.target === e(l) && h(s, !1)), X("click", ee, () => h(s, !1)), _(n, m), Ot();
}
Bt(["click"]);
var Y_ = /* @__PURE__ */ S('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), $c = /* @__PURE__ */ S("<option> </option>"), K_ = /* @__PURE__ */ S('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), G_ = /* @__PURE__ */ S('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function V_(n, t) {
  zt(t, !0);
  let a = oe(t, "candidate", 3, null), r = oe(t, "saving", 3, !1), s = oe(t, "counts", 3, null), o = oe(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ U(() => a() ? i[a().column] ?? ["="] : ["="]), g = /* @__PURE__ */ U(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ U(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const R = s().candidate_excluded_paths - s().excluded_paths, B = $n(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!R) return "Changes nothing with your current rules.";
    const P = `${gt(Math.abs(R))} ${Math.abs(R) === 1 ? "file" : "files"} (${B})`;
    return R > 0 ? `Excludes ${P} more.` : `Brings back ${P}.`;
  });
  function b(R, B) {
    const P = { ...a(), [R]: B };
    if (R === "column") {
      const O = i[B] ?? ["="];
      O.includes(P.op) || (P.op = O[0]), P.value = d.has(B) ? 0 : "";
    }
    R === "op" && B === "is null" && (P.value = null), R === "value" && d.has(P.column) && (P.value = Number(B) || 0), t.onedit(P);
  }
  var w = aa(), y = Ue(w);
  {
    var M = (R) => {
      var B = Y_(), P = f(B), O = f(P), I = v(P, 2);
      N((q) => L(O, `Showing ${q ?? ""}.`), [() => ol(a()).toLowerCase()]), X("click", I, function(...q) {
        t.onclear?.apply(this, q);
      }), _(R, B);
    }, T = (R) => {
      var B = G_(), P = f(B), O = f(P), I = f(O);
      I.value = I.__value = "exclude";
      var q = v(I);
      q.value = q.__value = "include";
      var A;
      Io(O);
      var D = v(O, 2);
      Mt(D, 21, () => l, Ha, (V, ve) => {
        var ne = $c(), he = f(ne), He = {};
        N(() => {
          L(he, u[e(ve)]), He !== (He = e(ve)) && (ne.value = (ne.__value = e(ve)) ?? "");
        }), _(V, ne);
      });
      var E;
      Io(D);
      var H = v(D, 2);
      Mt(H, 21, () => e(p), Ha, (V, ve) => {
        var ne = $c(), he = f(ne), He = {};
        N(() => {
          L(he, c[e(ve)]), He !== (He = e(ve)) && (ne.value = (ne.__value = e(ve)) ?? "");
        }), _(V, ne);
      });
      var j;
      Io(H);
      var ae = v(H, 2);
      {
        var le = (V) => {
          var ve = K_();
          N(() => wr(ve, a().value ?? "")), X("input", ve, (ne) => b("value", ne.currentTarget.value)), _(V, ve);
        };
        Y(ae, (V) => {
          e(g) && V(le);
        });
      }
      var we = v(ae, 2), pe = f(we);
      pe.value = pe.__value = "end";
      var Q = v(pe);
      Q.value = Q.__value = "0";
      var W;
      Io(we);
      var G = v(P, 2), ee = f(G), F = f(ee), ie = f(F), te = v(F, 2), re = f(te), ue = v(ee, 2), ge = f(ue), Re = v(ue, 2);
      N(
        (V, ve, ne) => {
          A !== (A = a().decision ?? "exclude") && (O.value = (O.__value = a().decision ?? "exclude") ?? "", vo(O, a().decision ?? "exclude")), E !== (E = a().column) && (D.value = (D.__value = a().column) ?? "", vo(D, a().column)), j !== (j = a().op) && (H.value = (H.__value = a().op) ?? "", vo(H, a().op)), W !== (W = V) && (we.value = (we.__value = V) ?? "", vo(we, V)), L(ie, e(k)), me(te, "title", ve), L(re, ne), ue.disabled = r(), L(ge, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => E1(a()),
          () => ol(a())
        ]
      ), X("change", O, (V) => b("decision", V.currentTarget.value)), X("change", D, (V) => b("column", V.currentTarget.value)), X("change", H, (V) => b("op", V.currentTarget.value)), X("change", we, (V) => b("at", V.currentTarget.value)), X("click", ue, function(...V) {
        t.onconfirm?.apply(this, V);
      }), X("click", Re, function(...V) {
        t.onclear?.apply(this, V);
      }), _(R, B);
    };
    Y(y, (R) => {
      a() && t.screen.rule === !1 ? R(M) : a() && R(T, 1);
    });
  }
  _(n, w), Ot();
}
Bt(["click", "change", "input"]);
var X_ = /* @__PURE__ */ S('<span class="svelte-aof9c2"> </span>'), J_ = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Z_ = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Q_ = /* @__PURE__ */ S('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function $_(n, t) {
  zt(t, !0);
  let a = oe(t, "rules", 19, () => []), r = oe(t, "unmatched", 3, null), s = oe(t, "busy", 3, !1);
  var o = Q_(), l = f(o), i = v(f(l));
  {
    var u = (b) => {
      var w = X_(), y = f(w);
      N(() => L(y, a().length)), _(b, w);
    };
    Y(i, (b) => {
      a().length && b(u);
    });
  }
  var c = v(l, 2), d = f(c), p = v(c, 2), g = f(p);
  Mt(g, 19, a, (b) => b.id, (b, w, y) => {
    var M = J_(), T = f(M), R = f(T), B = v(T, 2), P = f(B), O = v(B, 2);
    let I;
    var q = f(O), A = v(O, 2), D = f(A), E = v(A, 2), H = f(E), j = v(H, 2), ae = v(j, 2);
    N(
      (le, we, pe) => {
        L(R, e(y) + 1), me(B, "title", e(w).predicate), L(P, le), I = Xe(O, 1, "dec svelte-aof9c2", null, I, { exclude: e(w).decision === "exclude" }), L(q, e(w).decision === "exclude" ? "Exclude" : "Keep"), L(D, `${we ?? ""} files · ${pe ?? ""}`), H.disabled = s() || e(y) === 0, me(H, "aria-label", `Move rule ${e(y) + 1} up`), j.disabled = s() || e(y) === a().length - 1, me(j, "aria-label", `Move rule ${e(y) + 1} down`), ae.disabled = s(), me(ae, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => ol(e(w).term),
        () => gt(e(w).paths),
        () => $n(e(w).bytes)
      ]
    ), X("click", H, () => t.onmove(e(w), e(y) - 1)), X("click", j, () => t.onmove(e(w), e(y) + 1)), X("click", ae, () => t.ondelete(e(w))), _(b, M);
  });
  var m = v(g, 2);
  {
    var k = (b) => {
      var w = Z_(), y = v(f(w), 6), M = f(y);
      N((T, R) => L(M, `${T ?? ""} files · ${R ?? ""}`), [
        () => gt(r().paths),
        () => $n(r().bytes)
      ]), _(b, w);
    };
    Y(m, (b) => {
      r() && b(k);
    });
  }
  N(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), _(n, o), Ot();
}
Bt(["click"]);
function ul(n) {
  return n.k ?? n.s;
}
function Es(n) {
  const t = n.m ?? [n];
  return {
    key: ul(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function eb(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || tb(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function tb(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function eu(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Hl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function nb(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function ab(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Rf(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Rf(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function rb(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return ab(n) + `
` + a;
}
function sb() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const u = (c) => Gn(n[c.from]) !== Gn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, d, p, g, m = null, k = !1, b = Qs) {
      (!(d === r && p === s && m === o && k === l && b === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = d, s = p, o = m, l = k, i = b), n = c, !(r <= 0) && (a = Vo(t, n, a, r, g, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(c) {
      const d = Qn(t, c, c);
      if (!d) return;
      const p = t[d[0]];
      return u(p) ? null : Ur(n, p.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((c) => !u(c)).flatMap(
      (c) => (c.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Pf(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const d = Qn(t, c, c);
      if (!d) return -1;
      const p = t[d[0]];
      return (p.top < c ? t[d[0] + 1] ?? p : p).from;
    },
    step: (c, d, p, g) => ob({ rows: t, items: n, width: r, look: s }, c, d, p, g)
  };
}
function Pf(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function ob({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const u = n[n.length - 1].to - 1, c = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: u }[o];
  if (c !== void 0) return { at: Math.max(0, Math.min(u, c)), goal: null };
  const d = Pf(n, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, w(n[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, w(n[d].top + l));
  else return null;
  const g = kr(n[d], t, a, r)[s - n[d].from], m = i ?? g.x + g.w / 2;
  if (p < 0 || p >= n.length) return { at: s, goal: m };
  const k = (y) => Math.max(y.x - m, m - y.x - y.w, 0);
  return { at: kr(n[p], t, a, r).reduce(
    (y, M) => k(M) < k(y) ? M : y
  ).index, goal: m };
  function w(y) {
    return Qn(n, y, y)[0];
  }
}
function lb(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: w }, y) => {
    if (!b) return;
    const M = b.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: b, top: w, end: Math.max(w, Math.min(t, n[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let u = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), c = Math.min(36, Math.floor((a - 12 * u) / i));
  const d = c >= 14;
  d || (u = 14, c = Math.min(36, a / i));
  const p = d ? s.find((b) => b.year === r) ?? s[0] : null, g = i * c + (d ? 12 * u : 0) - Math.max(0, c - u);
  let m = Math.max(0, Math.floor((a - g) / 2));
  return { rungs: s.map((b) => {
    const w = { year: b.year, y: m, tall: c + (b === p ? 12 * u : 0), slots: Array(12).fill(null) }, y = b === p ? u : Math.max(0, c - u) / 12;
    for (const M of b.held) {
      const T = Number(M.day.slice(5, 7)) - 1, R = l ? 11 - T : T;
      w.slots[R] = { ...M, y: m + u + R * y, tall: y };
    }
    return m += w.tall, w;
  }), pitch: u, named: d, newest: l };
}
function ql({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var ib = /* @__PURE__ */ S("<b> </b>"), cb = /* @__PURE__ */ S("<div><span> </span> <!></div>"), ub = /* @__PURE__ */ S('<div role="presentation" aria-hidden="true"></div>');
function db(n, t) {
  zt(t, !0);
  let a = oe(t, "months", 19, () => []), r = oe(t, "hidden", 3, !1);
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
  const p = /* @__PURE__ */ U(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), g = /* @__PURE__ */ U(() => lb(a(), e(p), e(l), e(d))), m = /* @__PURE__ */ U(() => e(g).rungs), k = /* @__PURE__ */ U(() => e(i) === null || !e(m).length ? null : ql(e(g), e(i))), b = /* @__PURE__ */ U(() => {
    const D = Array.from({ length: 12 }, (E, H) => Kg(`2001-${String(H + 1).padStart(2, "0")}-01`).name[0]);
    return e(g).newest ? D.reverse() : D;
  });
  At(() => {
    const D = e(o)?.slice(0, 4);
    if (e(u) || !D) return;
    const E = setTimeout(() => h(d, D, !0), s);
    return () => clearTimeout(E);
  });
  let w = null;
  At(() => {
    r() || !a().length || (w = null, pn(M));
  });
  function y({ day: D, top: E }) {
    window.scrollTo(0, E), w = { day: D, y: window.scrollY }, M();
  }
  function M() {
    w?.y !== window.scrollY && (w = null);
    const D = w ? w.day : t.dayAt(window.scrollY);
    D !== void 0 && D?.slice(0, 7) !== e(o)?.slice(0, 7) && h(o, D, !0), e(o) && h(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  At(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), _n(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const T = (D) => Math.max(0, Math.min(e(l), D.clientY - D.currentTarget.getBoundingClientRect().top));
  function R(D) {
    D.button !== 0 || !e(m).length || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), h(u, !0), h(i, T(D), !0), y(ql(e(g), e(i))));
  }
  function B(D) {
    const E = e(i);
    h(i, T(D), !0), e(u) && e(i) !== E && y(ql(e(g), e(i)));
  }
  function P(D) {
    h(u, !1), h(i, null), D.pointerType !== "mouse" && h(c, !1);
  }
  function O() {
    e(u) || (h(c, !1), h(i, null));
  }
  var I = ub();
  let q, A;
  Mt(I, 21, () => a().length > 1 ? e(m) : [], (D) => D.year, (D, E) => {
    const H = /* @__PURE__ */ U(() => e(o)?.startsWith(e(E).year));
    var j = cb();
    let ae, le;
    var we = f(j);
    let pe;
    var Q = f(we), W = v(we, 2);
    Mt(W, 17, () => e(E).slots, Ha, (G, ee, F) => {
      var ie = ib();
      let te;
      Wt(ie, "", {}, { "--slot": F + 1 });
      var re = f(ie);
      N(
        (ue) => {
          te = Xe(ie, 1, "svelte-13u5rpl", null, te, ue), L(re, e(ee) ? e(b)[F] : "");
        },
        [
          () => ({
            none: !e(ee),
            here: e(H) && e(ee)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ee) && e(ee).day === e(k)?.day
          })
        ]
      ), _(G, ie);
    }), N(
      (G, ee) => {
        ae = Xe(j, 1, "rung svelte-13u5rpl", null, ae, { open: e(g).named && e(E).year === e(d) }), le = Wt(j, "", le, { "--y": `${e(E).y ?? ""}px` }), pe = Xe(we, 1, "svelte-13u5rpl", null, pe, G), L(Q, ee);
      },
      [
        () => ({
          here: e(H),
          aim: e(k)?.day.startsWith(e(E).year)
        }),
        () => e(E).year.slice(2)
      ]
    ), _(D, j);
  }), N(() => {
    q = Xe(I, 1, "edge svelte-13u5rpl", null, q, { using: e(c) }), me(I, "hidden", r()), A = Wt(I, "", A, { "--pitch": `${e(g).pitch ?? ""}px` });
  }), _t("pointerenter", I, () => h(c, !0)), X("pointerdown", I, R), X("pointermove", I, B), X("pointerup", I, P), _t("pointercancel", I, P), _t("pointerleave", I, O), sr(I, "clientHeight", (D) => h(l, D)), _(n, I), Ot();
}
Bt(["pointerdown", "pointermove", "pointerup"]);
const ds = 640, fb = ds * ds / 2, hr = 32, tu = 24, nu = 8, vb = 3, hb = 15e3, gb = 2, pb = 4, mb = 80;
function wb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), c = [], d = [];
  let p = [], g = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, w = 0, y = 0, M = 0, T = !1, R = !1;
  function B(E) {
    if (!R) {
      p = E.slice(0, hr * (T ? s.length : tu)), g = new Set(p);
      for (let H = p.length - 1; H >= 0; H--) {
        const j = o.get(p[H]);
        j !== void 0 && (o.delete(p[H]), o.set(p[H], j));
      }
      P();
    }
  }
  function P() {
    const E = performance.now();
    for (; !R && y < vb && c.length < nu * 2; ) {
      const H = [];
      for (const j of p)
        if (!(o.has(j) || i.has(j) || E - (u.get(j) ?? -1 / 0) < hb) && H.push(j) === nu)
          break;
      if (!H.length) return;
      for (const j of H) i.add(j);
      O(H);
    }
  }
  async function O(E) {
    y++;
    try {
      const H = await fetch("/g?l=" + E.join("."));
      if (!H.ok) throw new Error(String(H.status));
      const j = new Uint8Array(await H.arrayBuffer());
      let ae = E.length;
      E.forEach((le, we) => {
        if (j[we] !== 1) {
          u.set(le, performance.now()), i.delete(le);
          return;
        }
        c.push({ hash: le, data: j.subarray(ae, ae += fb) });
      });
    } catch {
      for (const H of E)
        u.set(H, performance.now()), i.delete(H);
    }
    y--, !R && (c.length && !M && (M = requestAnimationFrame(A)), P());
  }
  function I() {
    for (; !T; ) q();
    if (l.length) return l.pop();
    for (const [E, H] of o)
      if (!(g.has(E) || m.has(E)))
        return o.delete(E), H;
    return null;
  }
  function q() {
    const E = n.createTexture();
    if (n.bindTexture(r, E), n.texStorage3D(r, 1, t, ds, ds, hr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(E), T = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const H = s.push(E) * hr - hr;
    for (let j = hr - 1; j >= 0; j--) l.push(H + j);
    T = s.length === tu;
  }
  function A() {
    if (M = 0, R) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const E = performance.now() + 2;
    for (; c.length && d.length < pb && performance.now() < E; ) {
      for (let H = 0; H < gb && c.length; ) {
        const { hash: j, data: ae } = c.shift();
        if (i.delete(j), !g.has(j)) continue;
        const le = I();
        if (le === null) {
          u.set(j, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(le / hr)]), n.compressedTexSubImage3D(r, 0, 0, 0, le % hr, ds, ds, 1, t, ae), o.set(j, le), k.add(j), H++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    c.length && (M = requestAnimationFrame(A)), k.size && !w && (w = setTimeout(D, Math.max(0, b + mb - performance.now()))), P();
  }
  function D() {
    w = 0, b = performance.now();
    const E = k;
    k = /* @__PURE__ */ new Set(), a(E);
  }
  return {
    SIDE: ds,
    want: B,
    /** Where a photograph's is, or null. */
    find(E) {
      const H = o.get(E);
      return H === void 0 ? null : { texture: s[Math.floor(H / hr)], layer: H % hr };
    },
    /** These stay where they are until something else is pinned. */
    pin(E) {
      m = E;
    },
    stop() {
      R = !0, cancelAnimationFrame(M), clearTimeout(w), c.length = 0, o.clear();
    }
  };
}
const Cr = 256, au = Cr * Cr / 2, _b = 0.9, As = 256, bb = 128, yb = 64, ru = 2, xb = 2, kb = 5e3, Sb = 8, Mb = 16, Tb = 4, Eb = 5, su = 1, ou = [4, 4, 4, 4, 3, 2], Wl = 21, tc = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Ab = 12, Rb = `#version 300 es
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
}`, Pb = `#version 300 es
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
function bi(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function lu(n, t, { x: a, y: r, w: s, h: o }) {
  return Xi(n, t, s, o).map(({ rest: l }) => {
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
const yi = (n) => n > Cr * _b;
function zb(n, t, a, r, s) {
  const o = s ? a - t * (1 + su) : t * su;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Ob(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, Rb], [n.FRAGMENT_SHADER, Pb]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function Lb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Ob(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, u = r.getParameter(r.MAX_TEXTURE_SIZE), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), g = [];
  let m = 0, k = !1, b = !1;
  r.useProgram(o);
  const w = (Ie) => r.getUniformLocation(o, Ie), y = w("size"), M = w("from"), T = w("to"), R = w("turn"), B = w("spread"), P = w("side"), O = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, O);
  for (const Ie of ou.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const I = wb(r, l, (Ie) => {
    for (const $e of Ie) ge.has($e) && (V = !0);
    V && t.arrived();
  }), q = [];
  let A = 0, D = !1, E = 0, H = 0;
  function j() {
    for (; !b && !k && !D && A < ru && A + q.length < ru + xb; ) {
      const Ie = t.next(yb);
      if (!Ie.length) break;
      for (const $e of Ie) d.add($e);
      le(Ie);
    }
    b || A || q.length || (p.size && !k && !H && E < Sb && (H = setTimeout(ae, kb * 2 ** Math.min(E++, 4))), t.idle());
  }
  function ae() {
    clearTimeout(H), H = 0, D = !1;
    for (const Ie of p) d.delete(Ie);
    p.clear(), j();
  }
  async function le(Ie) {
    A++;
    try {
      const $e = await fetch("/g?s=" + Ie.join("."));
      if (!$e.ok) throw new Error(String($e.status));
      const _e = new Uint8Array(await $e.arrayBuffer()), xe = Ie.filter((ze, qe) => _e[qe] === 1);
      xe.length && (q.push({ hashes: xe, data: _e.subarray(Ie.length) }), E = 0), Ie.forEach((ze, qe) => _e[qe] === 1 || p.add(ze));
    } catch {
      for (const $e of Ie) p.add($e);
      D = !0;
    }
    A--, !b && (q.length && Q(), j());
  }
  const we = [];
  let pe = 0;
  function Q() {
    !pe && !b && (pe = requestAnimationFrame(W));
  }
  function W() {
    if (pe = 0, b) return;
    for (; we.length && r.getSyncParameter(we[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(we.shift());
    const Ie = performance.now() + 2;
    let $e = !1;
    for (; q.length && !k && we.length < Tb && performance.now() < Ie; ) {
      const _e = q[0], xe = m % As;
      if (xe === 0 && !G()) break;
      const ze = Math.min(Mb, _e.hashes.length, As - xe);
      r.bindTexture(i, g[Math.floor(m / As)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        Cr,
        Cr,
        ze,
        l,
        _e.data.subarray(0, ze * au)
      );
      for (const qe of _e.hashes.splice(0, ze))
        c.set(qe, m++), ue.has(qe) && (V = !0);
      _e.data = _e.data.subarray(ze * au), _e.hashes.length || q.shift(), we.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), $e = !0;
    }
    k && (q.length = 0), $e && t.arrived(), q.length && Q(), j();
  }
  function G() {
    if (g.length >= bb)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Cr, Cr, As), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), g.push(Ie), !0);
  }
  let ee = 0, F = 0, ie = 0, te = 0, re = !0;
  const ue = /* @__PURE__ */ new Set(), ge = /* @__PURE__ */ new Set();
  let Re = /* @__PURE__ */ new Set(), V = !1, ve = "";
  function ne() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === ve && !re) return !1;
    ve = Ie;
    const { rim: $e, ink: _e, drops: xe, shine: ze, dim: qe } = tc[ve];
    return r.uniform1f(w("px"), te), r.uniform4fv(w("rim"), $e), r.uniform3fv(w("shadow"), _e), r.uniform3fv(w("drops"), xe), r.uniform1f(w("shine"), ze), r.uniform1f(w("dim"), qe), !0;
  }
  function he(Ie, $e, _e) {
    $e === F && Ie === ie && _e === te || (F = $e, ie = Ie, te = _e, a.width = Math.round(Ie * _e), a.height = Math.round($e * _e), a.style.width = Ie + "px", a.style.height = $e + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), re = !0);
  }
  function He({ rows: Ie, items: $e, width: _e, look: xe, top: ze, upward: qe, vh: rt, whole: at, between: bt }) {
    if (b || _e <= 0) return;
    const se = window.devicePixelRatio || 1, de = Math.min(rt * Eb, Math.ceil(at), Math.floor(u / se));
    if (a.hidden = de <= 0, a.hidden) return;
    he(_e, de, se), ne() && (re = !0);
    const Ce = zb(ze, rt, F, at, qe), Oe = ze - ee < rt * (qe ? 2 : 0.25) && ee > 0 || ee + F - ze - rt < rt * (qe ? 0.25 : 2) && ee + F < at;
    if (!re && (!Oe || Ce === ee)) return;
    re = !1, ee = Ce, a.style.transform = "translateY(" + ee + "px)";
    const ye = [], Ke = bt(ee, ee + F);
    for (let Ne = Ke ? Ke[0] : 0; Ke && Ne <= Ke[1]; Ne++) {
      const { top: it, height: mt } = Ie[Ne];
      for (const { index: St, x: ft, w: $, dy: ke } of kr(Ie[Ne], $e, _e, xe)) {
        const We = { x: ft, y: it + ke, w: $, h: mt - ke };
        ye.push({ index: St, a: We, b: We, fade: 0 });
      }
    }
    const Le = Ze(ye, $e, xe, ee, ee);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, O), r.bufferData(r.ARRAY_BUFFER, Le.data, r.STREAM_DRAW), Ae(Le);
  }
  function Ze(Ie, $e, _e, xe, ze) {
    const qe = te;
    ue.clear(), ge.clear(), Re = /* @__PURE__ */ new Set(), V = !1;
    const rt = [[], []];
    let at = 0;
    const bt = (Oe, ye, Ke, Le, Ne, it, mt) => {
      let St = c.get(Oe.s);
      St === void 0 && (ue.add(Oe.s), St = c.get(ye.s), Oe = ye);
      let ft = St === void 0 ? null : g[Math.floor(St / As)], $ = St === void 0 ? -1 : St % As;
      const ke = yi(Math.max(Le.w, Le.h, Ne.w, Ne.h) * qe);
      if (it <= 0 && (ke || St === void 0)) {
        const Be = I.find(Oe.s);
        Be && ({ texture: ft, layer: $ } = Be), ke && (Be ? Re : ge).add(Oe.s);
      }
      const [We, st] = bi(Oe, Le.w, Le.h), [yt, xt] = Le === Ne ? [We, st] : bi(Oe, Ne.w, Ne.h), dt = rt[mt ? 0 : 1][Math.max(0, it)] ??= /* @__PURE__ */ new Map();
      let wt = dt.get(ft);
      wt || dt.set(ft, wt = []), wt.push(
        Le.x * qe,
        (Le.y - xe) * qe,
        Le.w * qe,
        Le.h * qe,
        Ne.x * qe,
        (Ne.y - ze) * qe,
        Ne.w * qe,
        Ne.h * qe,
        We,
        st,
        yt,
        xt,
        $,
        (it < 0 ? 3 : 5) * qe,
        it,
        mt,
        Ke[0],
        Ke[1],
        Ke[2],
        Math.min(Le.shown ?? Le.h, Le.h) * qe,
        Math.min(Ne.shown ?? Ne.h, Ne.h) * qe
      ), at++;
    };
    for (const { index: Oe, a: ye, b: Ke, fade: Le } of Ie) {
      const Ne = $e[Oe], it = c.has(Ne.s) ? [0, 0, 0] : t.colour(Ne);
      if (!it) {
        ue.add(Ne.s);
        continue;
      }
      const mt = go(_e, Ne);
      if (bt(Ne, Ne, it, ye, Ke, mt.length ? 0 : -1, Le), !mt.length) continue;
      const St = lu(_e, mt.length, ye), ft = ye === Ke ? St : lu(_e, mt.length, Ke);
      mt.forEach(($, ke) => bt($, Ne, it, St[ke], ft[ke], ke + 1, Le));
    }
    for (const Oe of rt) Oe.reverse();
    const se = new Float32Array(at * Wl);
    let de = 0;
    for (const Oe of rt.flat())
      for (const ye of Oe?.values() ?? [])
        se.set(ye, de), de += ye.length;
    const Ce = rt.map(
      (Oe) => Oe.filter(Boolean).map(
        (ye) => [...ye].map(([Ke, Le]) => ({ texture: Ke, floats: Le.length }))
      )
    );
    return { data: se, passes: Ce };
  }
  function Ae({ passes: Ie }) {
    let $e = 0;
    for (const _e of Ie)
      for (const xe of _e) {
        _e.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(B, Ab * te), Te($e, xe.reduce((ze, { floats: qe }) => ze + qe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(B, 0);
        for (const { texture: ze, floats: qe } of xe)
          r.bindTexture(i, ze), r.uniform1f(P, g.includes(ze) ? Cr : I.SIDE), Te($e, qe), $e += qe;
      }
  }
  function Te(Ie, $e) {
    let _e = Ie * 4;
    ou.forEach((xe, ze) => {
      r.vertexAttribPointer(ze, xe, r.FLOAT, !1, Wl * 4, _e), _e += xe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, $e / Wl);
  }
  const Ye = r.createBuffer();
  let Qe = null;
  function ct(Ie, $e, _e, { width: xe, top: ze, vh: qe }) {
    if (b) return;
    const rt = window.devicePixelRatio || 1;
    a.hidden = !1, he(xe, Math.max(F, qe), rt), (ze < ee || ze + qe > ee + F) && (ee = ze < ee ? ze : ze + qe - F, a.style.transform = "translateY(" + ee + "px)"), ne(), re = !0, r.bindBuffer(r.ARRAY_BUFFER, Ye), (Qe?.near !== Ie.near || V) && (Qe = { near: Ie.near, set: Ze(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Qe.set.data, r.STATIC_DRAW), I.pin(Re)), r.uniform1f(M, ($e[0] + ze - ee) * rt), r.uniform1f(T, ($e[1] + ze - ee) * rt), r.uniform1f(R, _e), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ee + F - ze - qe) * rt), a.width, Math.ceil(qe * rt) + 1), Ae(Qe.set), r.disable(r.SCISSOR_TEST);
  }
  function De() {
    Qe = null, I.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(R, 0), re = !0;
  }
  function ot() {
    b = !0, clearTimeout(H), cancelAnimationFrame(pe), q.length = 0, c.clear(), I.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (ot(), t.lost());
  }), n.prepend(a), {
    paint: He,
    glide: ct,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: De,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => c.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: I.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Re.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      E = 0, D ? ae() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      re = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return V && (re = !0), V;
    },
    destroy() {
      ot(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const In = 8, os = 18, Lr = 5, dl = 24, Cb = 3, Nb = 380, iu = 50, Ib = 16, zf = (n, t, a) => n + (t - n) * a;
function Ul(n, t, a, r, s = () => 0) {
  return Xi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const u = zf(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: u + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const js = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, cu = /* @__PURE__ */ new Map();
function Db(n, t) {
  const a = `${n} ${t}`;
  let r = cu.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = tc[n];
  r = document.createElement("canvas"), r.width = Math.round((dl * 2 + 1) * t), r.height = Math.round((In * 2 + os + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const u = (c) => {
    i.beginPath(), i.roundRect(In - c, In - c, dl * 2 + 1 - (In - c) * 2, 200, Lr + c);
  };
  u(0), i.fillStyle = js(o);
  for (const [c, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = js(o, p), i.shadowOffsetY = c * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", u(1), i.fillStyle = js(s, s[3]), i.fill(), cu.set(a, r), r;
}
function jb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, u = !1;
  const c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let g = 0;
  function m(P) {
    P && c.add(P), g ||= requestAnimationFrame((O) => {
      g = 0;
      for (const A of d) A.draw(O);
      const I = performance.now() + Cb, q = [...c].map((A) => ({ one: A, near: a(A.el) }));
      q.sort((A, D) => Number(D.near) - Number(A.near));
      for (const { one: A, near: D } of q) {
        if (!D && performance.now() > I) break;
        c.delete(A), A.draw(O);
      }
      (c.size || d.size) && m();
    });
  }
  function k(P, O) {
    s.set(P, O), s.size > r && s.delete(s.keys().next().value);
  }
  function b(P) {
    const O = o.get(P);
    o.delete(P);
    for (const I of O ?? []) I.came(P);
  }
  function w() {
    if (i || u || !t) return i;
    try {
      i = new Worker(`${qr}/cards.js`, { name: qr });
    } catch {
      return u = !0, null;
    }
    return i.onmessage = ({ data: P }) => {
      for (const [O, I] of P)
        I ? k(O, I) : o.has(O) && y(O), s.has(O) && b(O);
    }, i.onerror = () => {
      u = !0, i = null;
      for (const P of [...o.keys()])
        y(P), s.has(P) && b(P);
    }, i;
  }
  function y(P) {
    if (l.has(P)) return;
    const O = new Image();
    if (O.fetchPriority = "low", O.src = n(P), O.complete && O.naturalWidth) {
      k(P, O);
      return;
    }
    l.set(P, O);
    const I = (q) => {
      l.get(P) === O && (l.delete(P), q && k(P, O), b(P));
    };
    O.decode().then(() => I(!0), () => I(!1));
  }
  function M(P) {
    const O = s.get(P);
    return O ? (s.delete(P), s.set(P, O), !0) : !1;
  }
  function T(P, O, I = null) {
    let q = P.filter((D) => !M(D));
    const A = q.length && I ? w() : null;
    A || q.forEach(y), q = q.filter((D) => !s.has(D));
    for (const D of q)
      o.has(D) || o.set(D, /* @__PURE__ */ new Set()), o.get(D).add(O);
    return A && A.postMessage({ need: q, list: I() }), q;
  }
  function R(P, O) {
    const I = o.get(P);
    I?.delete(O), !(!I || I.size) && (o.delete(P), l.get(P)?.removeAttribute("src"), l.delete(P));
  }
  function B() {
    const P = document.createElement("canvas");
    P.className = "deck", P.setAttribute("aria-hidden", "true"), P.hidden = !0;
    const O = P.getContext("2d", { willReadFrequently: !0 }), I = /* @__PURE__ */ new Set();
    let q = null, A = !1, D = 0, E = 0, H = [], j = [];
    const ae = { el: P, came: le, draw: we };
    function le(W) {
      I.delete(W), I.size || m(ae);
    }
    function we(W, G = !1) {
      if (!q) return;
      const { frames: ee, w: F, h: ie, look: te, tint: re } = q;
      let ue = !1;
      j = ee.map((Te, Ye) => {
        const Qe = Math.min(1, Math.max(0, (W - E - iu - (Ye + 1) * Ib) / Nb));
        return ue ||= Qe < 1 && H[Ye] !== D, zf(H[Ye] ?? 0, D, 1 - (1 - Qe) ** 3);
      }), ue ? d.add(ae) : d.delete(ae);
      const ge = window.devicePixelRatio || 1, Re = Ul(te, ee.length, F, ie, () => 1), V = Math.ceil(In - Re[Re.length - 1].y), ve = Math.round((F + In * 2) * ge), ne = Math.round((V + os) * ge);
      (P.width !== ve || P.height !== ne) && (P.width = ve, P.height = ne, P.style.width = F + In * 2 + "px", P.style.height = V + os + "px", P.style.top = -V + "px", P.style.left = -In + "px");
      const he = document.documentElement.dataset.theme === "light" ? "light" : "dark", He = A ? getComputedStyle(P).getPropertyValue("--accent") : "";
      O.setTransform(1, 0, 0, 1, 0, 0), O.clearRect(0, 0, ve, ne), O.setTransform(ge, 0, 0, ge, In * ge, V * ge);
      const Ze = Ul(te, ee.length, F, ie, (Te) => j[Te]);
      for (let Te = Ze.length - 1; Te >= 0; Te--)
        pe(Ze[Te], ee[Te], re, Te + 1, he, ge, He, G);
      if (G) return;
      const Ae = O.createLinearGradient(0, Lr - 1, 0, os);
      Ae.addColorStop(0, "rgb(0 0 0 / 0)"), Ae.addColorStop(1, "rgb(0 0 0 / 1)"), O.globalCompositeOperation = "destination-out", O.fillStyle = Ae, O.fillRect(-In, Lr - 1, F + In * 2, os), O.globalCompositeOperation = "source-over";
    }
    function pe({ x: W, y: G, w: ee, h: F }, ie, te, re, ue, ge, Re, V) {
      const { shine: ve, dim: ne, rim: he } = tc[ue];
      if (V) {
        const ct = (De, ot) => {
          O.beginPath(), O.roundRect(W - De, G - De, ee + De * 2, os - G + Lr * 2, Lr + De), O.fillStyle = ot, O.fill();
        };
        ct(1, js(he, he[3])), ct(0, js(te.map((De) => De * (1 - ne * re))));
        return;
      }
      const He = Db(ue, ge), Ze = Math.min(dl, ee / 2 + In) * ge, Ae = Math.min(F, os - G), Te = (ct, De, ot, Ie, $e) => O.drawImage(He, ct, 0, De, $e * ge, ot, G - In, Ie, $e);
      Te(0, Ze, W - In, Ze / ge, In + Ae), Te(dl * ge, ge, W - In + Ze / ge, ee + In * 2 - Ze * 2 / ge, In + 1), Te(He.width - Ze, Ze, W + ee + In - Ze / ge, Ze / ge, In + Ae);
      const Ye = (ct = 0) => O.roundRect(W, G + ct, ee, Ae + Lr, [Lr, Lr, 0, 0]);
      O.save(), O.beginPath(), Ye(), O.fillStyle = js(te), O.fill(), O.clip();
      const Qe = s.get(ie.s);
      if (Qe) {
        const [ct, De] = bi({ w: Qe.width, h: Qe.height }, ee, F), [ot, Ie] = [Qe.width * ct, Qe.height * De], [$e, _e] = [(Qe.width - ot) / 2, (Qe.height - Ie) / 2];
        O.drawImage(Qe, $e, _e, ot, Ie * Ae / F, W, G, ee, Ae);
      }
      O.globalAlpha = Re ? 0.5 : ne * re, O.fillStyle = Re || "#000", O.fillRect(W, G, ee, Ae), ve && (O.beginPath(), Ye(), Ye(1), O.globalAlpha = ve, O.fillStyle = "#fff", O.fill("evenodd")), O.restore();
    }
    function Q() {
      for (const W of I) R(W, ae);
      I.clear();
    }
    return {
      el: P,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(W, G, ee, F, ie, te = null) {
        Q(), q = { frames: W, w: G, h: ee, look: F, tint: ie ?? [0.12, 0.12, 0.14] }, P.hidden = !1, p.add(ae), [D, E, H] = [0, 0, W.map(() => 0)];
        for (const re of T(W.map(({ s: ue }) => ue), ae, te)) I.add(re);
        we(performance.now(), I.size > 0);
      },
      /** The cover is another size. */
      resize(W, G) {
        q && (Object.assign(q, { w: W, h: G }), we(performance.now()));
      },
      hide() {
        q && (Q(), q = null, A = !1, P.hidden = !0, p.delete(ae), c.delete(ae), d.delete(ae));
      },
      /** Pointed at, or not any more. */
      open(W) {
        !q || D === Number(W) || ([H, D, E] = [j, Number(W), performance.now()], W || (E -= iu), d.add(ae), m(ae));
      },
      /** Selected, or not any more. */
      wash(W) {
        A !== W && (A = W, q && m(ae));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!q) return /* @__PURE__ */ new Map();
        const W = Ul(q.look, q.frames.length, q.w, q.h, (G) => j[G]);
        return new Map(q.frames.map(({ id: G }, ee) => [G, W[ee]]));
      }
    };
  }
  return {
    create: B,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(P, O = !1) {
      if (!P.length && !i) return;
      const q = P.flatMap((A) => A.close ? A.list : []).slice(0, r / 2).reverse().filter((A) => !M(A)).reverse();
      w()?.postMessage({ lists: P.map(({ list: A }) => A), needs: q, waiting: [...o.keys()], first: O });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(P) {
      return new Promise((O) => {
        const I = /* @__PURE__ */ new Set(), q = {
          came(A) {
            I.delete(A), I.size || O();
          }
        };
        for (const A of T(P, q)) I.add(A);
        I.size || O();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const P of p) m(P);
    },
    destroy() {
      cancelAnimationFrame(g), i?.terminate(), s.clear();
    }
  };
}
const Fb = 1.35, Bb = 1.55, Hb = 1.1, qb = 25, Wb = 15;
function Ub({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? qb : Wb, l = r / 1e3, i = Math.log(n / a), u = (t + o * i) * l, c = Math.exp(-o * l), d = (i + u) * c, p = (t - o * u) * c;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: p };
}
function uu(n, t, a = null) {
  const r = t > n, s = (i, u) => r ? i / u : u / i, o = Ji.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Bb : Fb));
  return a ? l.find((i) => s(a(i), a(n)) >= Hb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const du = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Yb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Kb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Gb(n, t, a, r) {
  const s = (b, w) => {
    const y = b.rows[w];
    return kr(y, b.items, b.width, b.look).map(({ index: M, x: T, w: R, dy: B }) => ({
      index: M,
      x: T,
      y: y.top + B,
      w: R,
      h: y.height - B,
      top: y.top
    }));
  }, o = Qn(n.rows, ...a), l = Qn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), u = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: c, ofB: d } = Xb(n.rows, t.rows, i, u, n.middle, a[1] - a[0]), p = [], g = ({ x: b, w }) => b + w <= 0 || b >= n.width, m = (b, [w, y]) => b.top + b.height >= w && b.top <= y;
  for (const [b, w] of c) {
    if (!m(n.rows[b], a) && !m(t.rows[w], r)) continue;
    const y = s(n, b), M = s(t, w), T = Math.max(y[0].index, M[0].index), R = Math.min(y[y.length - 1].index, M[M.length - 1].index), B = (P, O) => P[O - P[0].index];
    for (const P of y) {
      const { index: O } = P, I = O >= T && O <= R, q = O < T ? T : R, A = I ? B(M, O) : fu(P, B(y, q), B(M, q));
      p.push({ index: O, a: P, b: A, only: I ? 0 : -1, fade: I || g(A) ? 0 : -1 });
    }
    for (const P of M) {
      const { index: O } = P;
      if (O >= T && O <= R) continue;
      const I = O < T ? T : R, q = fu(P, B(M, I), B(y, I));
      p.push({ index: O, a: q, b: P, only: 1, fade: g(q) ? 0 : 1 });
    }
  }
  const k = (b, w, y, M, T) => {
    const [R, B] = fl(b.rows, i, u);
    for (let P = R; P <= B; P++) {
      if (M.has(P) || !m(b.rows[P], y)) continue;
      const O = Jb(b, w, M, P);
      for (const I of s(b, P)) {
        const q = O(I);
        p.push({ index: I.index, a: T < 0 ? I : q, b: T < 0 ? q : I, only: T, fade: T });
      }
    }
  };
  return k(n, t, a, c, -1), k(t, n, r, d, 1), p;
}
function fl(n, t, a) {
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
function Vb(n, t, a) {
  let [r] = fl(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Xb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = fl(n, a, r), [u, c] = fl(t, a, r), d = [];
  for (let m = l, k = u; m <= i && k <= c; ) {
    const b = Math.min(n[m].to, t[k].to) - Math.max(n[m].from, t[k].from), w = Math.abs(n[m].top + n[m].height / 2 - s);
    b > 0 && d.push({ i: m, j: k, worth: b / (1 + 2 * w / o) }), n[m].to < t[k].to ? m++ : k++;
  }
  d.sort((m, k) => k.worth - m.worth);
  const p = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
  for (const { i: m, j: k } of d)
    p.has(m) || g.has(k) || (p.set(m, k), g.set(k, m));
  return { ofA: p, ofB: g };
}
function fu(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Jb(n, t, a, r) {
  const s = t.size / n.size, o = (g) => g.top + g.height / 2, l = (g) => {
    for (let m = r + g; n.rows[m] && Math.abs(m - r) < 12; m += g)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), u = l(-1), c = l(1), d = u ?? c ?? { here: n.middle, there: t.middle }, p = u && c ? u.there + (c.there - u.there) * (i - u.here) / (c.here - u.here) : d.there + (i - d.here) * s;
  return (g) => ({ ...g, y: g.y + p - i, top: g.top + p - i });
}
const vu = 2500, Zb = 6e4, Qb = 1500, hu = 2, $b = 200, gu = 0.5, ey = 2, ty = 2, ny = 3e3, ay = 4, pu = 1, Yl = 2, mu = 4, ry = 3e7, Fo = 1.2, Bo = 110, sy = 40, oy = 2200, wu = 120, ly = 450, iy = 4, cy = 80, _u = 150, uy = 900, dy = 4, fy = 400, Rs = 8, vy = 12, hy = 4, gy = 48, bu = 4, yu = 1, py = 200, Rn = /* @__PURE__ */ new WeakMap();
function my(n) {
  return Rn.get(n).photo.getBoundingClientRect();
}
function wy(n) {
  const { cards: t, photo: a, deck: r } = Rn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: u, w: c, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + u, c, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function _y(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], u = [], c = [];
  let d = null;
  const p = jb({
    address: _c,
    online: wn,
    seen: (x) => dt.has(Number(x.parentElement?.dataset.index)),
    most: wn ? 1200 : 400
  });
  let g = 0;
  const m = [];
  let k = 0, b = null, w = a.look ?? "plain", y = w, M = a.order ?? null, T = a.beside ?? !1, R = a.tall ?? Qs, B = Ds(R), P = 0, O = null, I = null, q = null, A = null, D = !1, E = !1, H = 0, j = 0, ae = 0, le = a.onState || (() => {
  }), we = !0, pe = 0, Q = !1, W = !1, G = null, ee = !1;
  const F = () => D || m.length > 0;
  function ie(x) {
    x.length && !r.length && (k = Math.max(k, Gn(x[0])));
    for (const z of x) (Gn(z) <= k ? r : m).push(z);
    a.folded?.(m.length ? Gn(m[0]) : null, b);
  }
  function te(x) {
    if (H <= 0) return;
    const z = s.length, K = Ge ? Ge.began : B;
    if (g = Vo(s, r, g, H, x, w, M, T, K), s.length > z) {
      const Z = s[s.length - 1];
      P = Z.top + Z.height + Dn;
      for (const fe of s.slice(z)) o.push(...Nl(fe, r, H, w));
    }
    ue();
  }
  function re() {
    const x = b ? b.reduce((fe, Se) => fe + (Se.t <= k ? Se.tiles : 0), 0) : I;
    if (x === null || F() || H <= 0 || g >= x) return 0;
    const z = s.length ? g / s.length : Math.max(1, H / B), K = s.length ? P / s.length : B + Dn, Z = Math.round((x - g) / z * K);
    return Math.max(0, Math.min(Z, ry - P));
  }
  function ue() {
    n.style.height = P + re() + "px", t.style.top = Math.max(0, P - 1) + "px";
  }
  function ge() {
    return window.scrollY - n.offsetTop;
  }
  function Re(x) {
    for (const fe of [u, i])
      for (let Se = fe.length - 1; Se >= 0; Se--)
        if (fe[Se].classList.contains("stacked") === x) return fe.splice(Se, 1)[0];
    const z = document.createElement("div");
    z.className = x ? "tile stacked" : "tile", z.tabIndex = -1;
    const K = document.createElement("div");
    K.className = "tile-photo";
    const Z = document.createElement("img");
    return Z.decoding = "async", Z.draggable = !1, Z.addEventListener("load", () => {
      Rn.get(z).thumbed = !0, $e(z);
    }), Z.addEventListener("error", () => z.classList.add("missing")), K.appendChild(Z), z.appendChild(K), Rn.set(z, { img: Z, photo: K, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(z), z;
  }
  function V(x, z, K = !1) {
    const Z = Rn.get(z);
    for (const fe of [Z.img, ...Z.cards.map((Se) => Se.firstChild)])
      fe.complete || fe.removeAttribute("src");
    if (Ie(Z), Z.deck?.hide(), Z.asked = Z.thumbed = !1, z.classList.remove("loaded", "missing", "error", "found"), Z.photo.style.backgroundImage = "", l.delete(x), xt.delete(x), Z.kept = K && !z.contains(document.activeElement), Z.kept) {
      u.push(z);
      return;
    }
    z.remove(), i.push(z);
  }
  function ve(x) {
    const z = Rn.get(x);
    if (!z.asked) return;
    z.cards.slice(0, z.frames.length).every((Z) => Z.firstChild.complete) && x.classList.add("dealt");
  }
  function ne(x, z) {
    const K = Rn.get(x);
    for (!d && !K.deck && (K.deck = p.create(), x.insertBefore(K.deck.el, K.photo)); d && K.cards.length < z; ) {
      const Z = document.createElement("div");
      Z.className = "print", Z.hidden = !0;
      const fe = document.createElement("img");
      fe.decoding = "async", fe.draggable = !1, fe.fetchPriority = "low", fe.addEventListener("load", () => {
        Z.classList.add("in"), ve(x);
      }), fe.addEventListener("error", () => ve(x)), Z.appendChild(fe), x.insertBefore(Z, x.firstChild), Z.style.setProperty("--deep", String(K.cards.length + 1)), K.cards.push(Z);
    }
    K.tally || (K.tally = document.createElement("span"), K.tally.className = "tally-chip", K.tally.textContent = "0", K.photo.appendChild(K.tally));
  }
  function he(x, z, K, Z, fe, Se) {
    const Pe = Rn.get(x);
    K.length && ne(x, K.length), x.classList.remove("dealt"), Pe.frames = d ? K : [], Pe.w = Z, Pe.h = fe, !d && K.length && Pe.deck.show(K, Z, fe, w, Le(z), Se && !de ? null : () => Me(Number(x.dataset.index)));
    for (const et of Pe.cards)
      et.hidden || (et.hidden = !0, et.className = "print");
    Pe.tally && (Pe.tally.firstChild.data = String(z.n));
  }
  function He(x, z) {
    const K = Xi(w, x.frames.length, x.w, x.h);
    x.frames.forEach((Z, fe) => {
      const Se = x.cards[fe];
      Se.dataset.id = String(Z.id), Se.className = z ? "print" : "print prompt", Se.style.setProperty("--rest", qe(K[fe].rest)), Se.style.setProperty("--open", qe(K[fe].open)), Se.hidden = !1, Se.firstChild.src = _c(Z.s);
    });
  }
  const Ze = /* @__PURE__ */ new Set(), Ae = /* @__PURE__ */ new Map();
  let Te = 0;
  const Ye = (x, z) => a.sharp && !Ze.has(x.s) && vm(x, z.w, z.h, devicePixelRatio);
  function Qe(x = ge(), z = window.innerHeight) {
    if (!a.sharp || !we || Ge || d && de >= Fo) return;
    const K = d ? 0 : Math.min(z, de * _u) * (Q ? -1 : 1), Z = [];
    for (const [fe, Se] of l) {
      const Pe = Rn.get(Se), et = r[fe];
      if (!Pe.edge && !Ye(et, Pe)) continue;
      const ut = Pe.y + Pe.h / 2 - x - z / 2, lt = Math.abs(ut - K) - Pe.h / 2, Nt = Math.max(Pe.w, Pe.h) * devicePixelRatio;
      Pe.edge && lt > z * 2 ? (Ie(Pe), $e(Se)) : is(Nt) > Pe.edge && lt < z && Z.push({ el: Se, item: et, away: lt, long: Nt });
    }
    Z.sort((fe, Se) => fe.away - Se.away);
    for (const { el: fe, item: Se, long: Pe } of Z.slice(0, iy - Te)) ct(fe, Se.s, Pe);
  }
  async function ct(x, z, K) {
    const Z = Rn.get(x), fe = new Image();
    ot(Z), Z.coming = fe;
    const Se = new Promise((Pe, et) => Z.halt = et);
    Z.edge = is(K), fe.alt = "", fe.draggable = !1, fe.src = Ys(z, K), Te++;
    try {
      const Pe = fe.decode().catch((et) => {
        if (Z.coming !== fe || wn || Z.edge === is(1 / 0)) throw et;
        return Z.edge = is(1 / 0), fe.src = Ys(z), fe.decode();
      });
      await Promise.race([Pe, Se]), Z.coming === fe && De(Z, z, fe);
    } catch {
      Z.coming === fe && (Z.coming = null, Z.sharp || (Z.edge = 0, Ze.add(z)));
    }
    $e(x), Te--, Qe(Ce.top, Ce.vh);
  }
  function De(x, z, K) {
    x.sharp?.remove(), x.sharp = K, x.coming = null, x.img.after(K), Ae.delete(z), Ae.set(z, { img: K, edge: x.edge }), Ae.size > cy && Ae.delete(Ae.keys().next().value);
  }
  function ot(x) {
    x.coming?.removeAttribute("src"), x.coming = null, x.halt?.();
  }
  function Ie(x) {
    x.sharp?.remove(), ot(x), x.sharp = null, x.edge = 0;
  }
  function $e(x) {
    const z = Rn.get(x), K = r[Number(x.dataset.index)];
    if (!K || !z.thumbed) return;
    const Z = !z.sharp && x.classList.contains("backed") && d?.clear(K.s) && Ye(K, z);
    x.classList.toggle("loaded", !Z);
  }
  let _e = null, xe = 0;
  function ze(x, z) {
    if (!d) return;
    const K = de === 0;
    if (clearTimeout(xe), K || (xe = setTimeout(() => {
      !we || Ge || (de = 0, ze(ge(), window.innerHeight));
    }, Bo)), _e && _e.tall === B && _e.still === K && _e.count === s.length && Math.abs(_e.top - x) < z / 4) return;
    _e = { top: x, tall: B, still: K, count: s.length };
    const fe = Q ? -1 : 1, Se = x + z / 2 + de * _u * fe, [Pe, et] = Q ? [bu, yu] : [yu, bu], ut = Qn(s, Se - z * (0.5 + Pe), Se + z * (0.5 + et));
    if (!ut) return d.want([]);
    const lt = [];
    for (let on = ut[0]; on <= ut[1]; on++) {
      const ya = s[on], xa = (ya.top + ya.height / 2 - Se) * fe;
      lt.push({ row: ya, away: xa < 0 ? -xa * 2 : xa });
    }
    lt.sort((on, ya) => on.away - ya.away);
    const Nt = [];
    for (const { row: on } of lt)
      for (const { index: ya, w: xa } of kr(on, r, H, w))
        (yi(Math.max(xa, on.height) * devicePixelRatio) || K && Nt.length < py) && Nt.push(r[ya].s);
    d.want(Nt);
  }
  const qe = ({ y: x, s: z }) => `translateY(${x.toFixed(2)}px) scale(${z.toFixed(4)})`;
  let rt = 0;
  function at(x = ge()) {
    if (clearTimeout(rt), rt = 0, w === "plain" || !we || !d) return;
    const z = window.innerHeight, K = x - z / 2, Z = Qn(s, K, K + z * 2);
    if (Z)
      for (let fe = s[Z[0]].from; fe < s[Z[1]].to; fe++) {
        const Se = Rn.get(l.get(fe));
        if (!Se || Se.asked || (Se.asked = !0, !Se.frames.length)) continue;
        const Pe = l.get(fe).classList.contains("backed");
        He(Se, de === 0 && !Se.kept && !Pe && dt.has(fe));
      }
  }
  let bt = 0, se = 0, de = 0, Ce = { top: 0, vh: window.innerHeight };
  function Oe({ top: x, vh: z }) {
    de < Fo ? (at(x), Qe(x, z)) : (d || Qe(x, z), clearTimeout(rt), rt = setTimeout(() => {
      de = 0, at(), Qe();
    }, Bo));
  }
  function ye(x, z, K, Z, fe, Se) {
    let Pe = l.get(x);
    const et = r[x];
    if (xt.delete(x)) {
      const ut = Rn.get(Pe);
      ut.w = Z, ut.h = fe, ut.deck?.resize(Z, fe), Pe.classList.contains("loaded") || c.push(x);
    }
    if (!Pe) {
      const ut = go(w, et);
      Pe = Re(ut.length > 0), Pe.dataset.index = String(x);
      const lt = Rn.get(Pe).img;
      he(Pe, et, ut, Z, fe, Se), lt.fetchPriority = Se ? "high" : "low", Pe.classList.remove("loaded", "missing"), lt.src = Ir(et.s), lt.complete && lt.naturalWidth && (Rn.get(Pe).thumbed = !0, Pe.classList.add("loaded"));
      const Nt = d?.has(et.s) ?? !1;
      Pe.classList.toggle("backed", Nt);
      const on = Ye(et, Rn.get(Pe)) ? Ae.get(et.s) : null;
      on && !on.img.isConnected && on.edge >= is(Math.max(Z, fe) * devicePixelRatio) && (Rn.get(Pe).edge = on.edge, De(Rn.get(Pe), et.s, on.img)), Nt || c.push(x), a.fill && a.fill(Pe, et), Ke(Pe), Pe.isConnected || n.appendChild(Pe), l.set(x, Pe);
    }
    Rn.get(Pe).y = K, Pe.style.width = Z + "px", Pe.style.height = fe + "px", Pe.style.transform = "translate(" + z + "px," + K + "px)";
  }
  function Ke(x) {
    Rn.get(x).deck?.wash(x.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function Le(x) {
    return x.tint === void 0 && (x.tint = x.th ? a.average(x.th) : null), x.tint;
  }
  function Ne(x, z) {
    z.th && (z.url === void 0 && (z.url = a.thumbHash(z.th)), z.url && (Rn.get(x).photo.style.backgroundImage = "url(" + z.url + ")"));
  }
  function it() {
    ae = 0;
    const x = performance.now() + ay, z = [];
    for (const Z of c) {
      const fe = l.get(Z);
      fe && !fe.classList.contains("loaded") && z.push(Z);
    }
    z.sort((Z, fe) => Number(dt.has(fe)) - Number(dt.has(Z)));
    let K = 0;
    for (; K < z.length && performance.now() < x; ) {
      const Z = z[K++];
      Ne(l.get(Z), r[Z]);
    }
    c.length = 0;
    for (const Z of z.slice(K)) c.push(Z);
    c.length && (ae = requestAnimationFrame(it));
  }
  const mt = /* @__PURE__ */ new Map(), St = [];
  let ft = "";
  function $(x, z) {
    const K = o.length ? Qn(o, x - z, x + z * 2) : null, Z = K ? K.join() : "";
    if (Z !== ft) {
      ft = Z;
      for (const [fe, Se] of mt)
        K && fe >= K[0] && fe <= K[1] || (mt.delete(fe), Se.remove(), St.push(Se));
      for (let fe = K?.[0] ?? 0; K && fe <= K[1]; fe++) {
        if (mt.has(fe)) continue;
        const Se = o[fe], Pe = St.pop() ?? a.makeHead();
        Pe.dataset.head = String(fe), ke(Pe, Se), n.appendChild(Pe), mt.set(fe, Pe);
      }
    }
  }
  function ke(x, z) {
    x.style.width = z.w + "px", x.style.height = z.height + "px", x.style.transform = "translate(" + z.x + "px," + z.top + "px)", a.fillHead(x, z, z.part ? [] : st(z.at));
  }
  function We() {
    for (const x of mt.values())
      x.remove(), St.push(x);
    mt.clear(), o.length = 0, ft = "";
  }
  function st(x) {
    let z = x + 1;
    for (; z < r.length && !pi(r, z, M); ) z++;
    return r.slice(x, z);
  }
  let yt = 0;
  const xt = /* @__PURE__ */ new Set(), dt = /* @__PURE__ */ new Set();
  let wt = 0, Be = 0;
  function vt(x, z, K) {
    cancelAnimationFrame(wt), wt = 0;
    const Z = K ? 1 / 0 : performance.now() + ty, fe = s[x[0]].from, Se = s[x[1]].to, Pe = [];
    for (const ln of l.keys()) (ln < fe || ln >= Se) && Pe.push(ln);
    const et = [];
    for (let ln = x[0]; ln <= x[1]; ln++) et.push(ln);
    const ut = window.innerHeight, lt = (ln) => ln.top < z + ut && ln.top + ln.height > z, Nt = (ln) => lt(ln) ? 0 : ln.top < z === Q ? 1 : 2;
    et.sort((ln, Wn) => Nt(s[ln]) - Nt(s[Wn]) || (Q ? Wn - ln : ln - Wn)), dt.clear();
    for (const ln of et) {
      if (!lt(s[ln])) break;
      for (let Wn = s[ln].from; Wn < s[ln].to; Wn++) dt.add(Wn);
    }
    let on = !1, ya = 0;
    const xa = !nt(z, ut);
    for (const ln of et) {
      const Wn = s[ln];
      if (!(!xt.size && l.has(Wn.from) && l.has(Wn.to - 1))) {
        if (!(xa && lt(Wn)) && Z < 1 / 0 && (on = ya++ >= ey || performance.now() > Z))
          break;
        for (let to = Wn.from; to < Wn.to && Pe.length; to++) {
          const no = Pe.pop();
          V(no, l.get(no), !0);
        }
        Dt(Wn, lt(Wn));
      }
    }
    for (const ln of u) ln.remove();
    for (i.push(...u.splice(0)); Pe.length && !(on ||= performance.now() > Z); ) {
      const ln = Pe.pop();
      V(ln, l.get(ln));
    }
    on && (wt = requestAnimationFrame(() => Pt())), c.length && !ae && (ae = requestAnimationFrame(it));
  }
  function Dt(x, z) {
    for (const K of kr(x, r, H, w))
      ye(K.index, K.x, x.top + K.dy, K.w, x.height - K.dy, z);
  }
  function Pt(x = !1) {
    if (!we || Ge) return;
    const z = window.innerHeight, K = window.scrollY, Z = K - n.offsetTop, fe = performance.now();
    if (Ce = { top: Z, vh: z }, K !== bt) {
      Q = K > 0 && K < bt;
      const lt = Math.max(1, fe - se);
      de += (Math.abs(K - bt) / lt - de) * (1 - Math.exp(-lt / sy)), bt = pe = K, se = fe;
    } else fe - se >= Bo && (de = 0);
    d?.paint({
      rows: s,
      items: r,
      width: H,
      look: w,
      top: Z,
      upward: Q,
      vh: z,
      whole: P,
      between: (lt, Nt) => Qn(s, lt, Nt)
    }), ze(Z, z), $(Z, z);
    const Se = nt(Z, z), Pe = Se ? gu : Q ? Yl : pu, et = Se ? gu : Q ? pu : Yl, ut = Qn(s, Z - z * Pe, Z + z * (1 + et));
    if (ut) {
      if (K !== yt && (yt = K, Xt = Q ? Math.max(0, s[ut[0]].from - $b) : s[ut[0]].from), clearTimeout(Be), !x && de >= Fo && Se) {
        clearTimeout(rt), Be = setTimeout(Pt, Bo);
        return;
      }
      de && Ee(ut, z), vt(ut, Z, x), Vt(ut, z), de || Ee(ut, z), Oe(Ce);
    }
  }
  const Tt = /* @__PURE__ */ new Map();
  function Vt(x, z) {
    if (d || !a.readAhead || de < Fo) return;
    const K = Q ? -1 : 1, Z = Math.min(de * uy, z * dy), fe = s[Q ? x[0] : x[1]];
    for (let Se = (Q ? x[0] : x[1]) + K; s[Se] && !(Math.abs(s[Se].top - fe.top) > Z); Se += K)
      for (let Pe = s[Se].from; Pe < s[Se].to; Pe++) {
        const { s: et } = r[Pe];
        if (Tt.has(et)) continue;
        const ut = new Image();
        ut.fetchPriority = "low", ut.src = Ir(et), Tt.set(et, ut);
      }
    for (const [Se, Pe] of Tt) {
      if (Tt.size <= fy) break;
      Pe.complete || Pe.removeAttribute("src"), Tt.delete(Se);
    }
  }
  let an = -1;
  function Me(x) {
    const z = x - x % Rs;
    return r.slice(z, z + Rs).flatMap((K) => go(w, K).map(({ s: Z }) => Z));
  }
  function Ee(x, z) {
    if (d || !a.readAhead || w === "plain") return;
    const K = Q ? x[0] : x[1];
    if (K === an) return;
    an = K;
    const Z = (lt) => {
      const [Nt, on] = Qn(s, Ce.top - z * lt, Ce.top + z * (1 + lt)) ?? x;
      return [Math.floor(s[Nt].from / Rs), Math.ceil(s[on].to / Rs)];
    }, [fe, Se] = Z(vy), Pe = Z(hy), et = Math.floor(s[K].from / Rs), ut = [];
    for (let lt = fe; lt < Se; lt++) {
      const Nt = (lt - et) * (Q ? -1 : 1);
      ut.push({ k: lt, away: Nt < 0 ? -Nt * 2 : Nt, close: lt >= Pe[0] && lt < Pe[1] });
    }
    ut.sort((lt, Nt) => lt.away - Nt.away), ut.length = Math.min(ut.length, gy), p.ahead(ut.map(({ k: lt, close: Nt }) => ({ list: Me(lt * Rs), close: Nt })), de > 0);
  }
  function nt(x, z) {
    const K = d && Qn(s, x, x + z);
    if (!K) return !1;
    const Z = s[K[0]].from, fe = s[K[1]].to;
    let Se = 0;
    for (let Pe = Z; Pe < fe; Pe++) d.has(r[Pe].s) || Se++;
    return Se <= (fe - Z) * 0.1;
  }
  function Je(x = ge()) {
    return H <= 0 || !we ? !1 : P - (x + window.innerHeight) < vu;
  }
  function tt() {
    return a.readAhead && we && H > 0 && !F() && r.length < Zb;
  }
  function ht() {
    tt() ? Ct(!0) : d ? d.load() : Rt();
  }
  function Rt() {
    for (let x = 0; x < hu; x++) en();
  }
  let Ut = Promise.resolve();
  function Ct(x = !1) {
    return E || F() || ee || (E = !0, Ut = Mn(x)), Ut;
  }
  function Yt(x) {
    typeof x.stacks == "number" ? (I = x.stacks, q = typeof x.total == "number" ? x.total : null, A = x.stacked ?? null) : typeof x.total == "number" && (I = x.total);
  }
  function Lt(x, z) {
    O === null && (b = x.parts ?? null), ie(x.photos), O = x.next, D = O === null, Yt(x), te(F()), d?.spoil(), Pt(), d?.load(), le({ loading: !z, count: r.length, exhausted: F(), total: I, tiles: q, stacked: A });
  }
  async function kt() {
    const x = j, z = G;
    let K = !1;
    le({ loading: !0, exhausted: !1 });
    try {
      const Z = await a.fetchPage(null);
      if (x !== j) return;
      const fe = [];
      Vo(fe, Z.photos, 0, H, Z.next === null, w, z.order, z.beside, B);
      const Se = fe.findIndex((et) => et.top > window.innerHeight - n.offsetTop), Pe = Z.photos.slice(0, fe[Se < 0 ? fe.length - 1 : Se]?.to ?? 0);
      if (await Ft(Pe, z.pictures), x !== j) return;
      un(z.order, z.beside), Lt(Z, !1);
    } catch (Z) {
      if (K = !0, x !== j) return;
      un(z.order, z.beside), le({ error: String(Z) });
    } finally {
      x === j && (E = !1, le({ loading: !1, count: r.length, exhausted: F(), total: I, tiles: q, stacked: A }), !K && !F() && Je() ? Ct() : K || ht());
    }
  }
  function Ft(x, z) {
    const K = x.filter(({ s: Z }) => !d?.has(Z)).map(({ s: Z }) => {
      const fe = new Image();
      return z.push(fe), fe.fetchPriority = "high", fe.src = Ir(Z), fe.decode().catch(() => {
      });
    });
    return d || K.push(p.ready(x.flatMap((Z) => go(w, Z).map(({ s: fe }) => fe)))), Promise.race([Promise.all(K), new Promise((Z) => setTimeout(Z, Qb))]);
  }
  function un(x, z) {
    G = null, Ta(), M = x, T = z;
    for (const [K, Z] of Array.from(l)) V(K, Z);
    p.ahead([]), an = -1, r.length = 0, m.length = 0, k = 0, b = null, a.folded?.(null, null), s.length = 0, We(), c.length = 0, g = 0, P = 0, kn = ba = null, O = null, I = null, q = null, A = null, D = !1, n.style.height = "0px", d?.spoil(), pe = 0, we && window.scrollTo(0, 0);
  }
  async function Mn(x) {
    const z = j;
    let K = !1;
    le({ loading: !x, count: r.length, exhausted: F(), total: I, tiles: q, stacked: A });
    try {
      do {
        const Z = await a.fetchPage(O);
        if (z !== j) return;
        Lt(Z, x);
      } while (!F() && Je());
    } catch (Z) {
      K = !0, z === j && le({ error: String(Z) });
    } finally {
      z === j && (E = !1, le({ loading: !1, count: r.length, exhausted: F(), total: I, tiles: q, stacked: A }), K || ht());
    }
  }
  function fn() {
    m.length && (va(), k = Gn(m[0]), ie(m.splice(0)), te(F()), d?.spoil(), Pt(), le({ count: r.length, exhausted: F() }), Je() ? Ct() : ht());
  }
  const Nn = /* @__PURE__ */ new Set();
  let En = 0, Xt = 0;
  function gn(x) {
    for (let z = 0; z < r.length; z++) {
      Xt >= r.length && (Xt = 0);
      const K = x(r[Xt]);
      if (K) return K;
      Xt++;
    }
    return null;
  }
  const $t = () => gn(({ s: x }) => Nn.has(x) || d?.has(x) ? null : x);
  function Qt(x) {
    const z = /* @__PURE__ */ new Set(), K = ({ s: Se }) => !z.has(Se) && !d.asked(Se), Z = (Se) => K(Se) ? Se.s : null, fe = (Se) => go(w, Se).find(K)?.s;
    for (const Se of [Z, fe])
      for (let Pe; z.size < x && (Pe = gn(Se)); ) z.add(Pe);
    return [...z];
  }
  async function en() {
    if (!a.readAhead || a.sparing || En >= hu) return;
    En++;
    let x = 0;
    for (let z; we && !E && x < 3 && (z = $t()) !== null; ) {
      Nn.add(z);
      try {
        await (await fetch(Ir(z), { priority: "low" })).arrayBuffer(), x = 0;
      } catch {
        x++, Nn.delete(z), await new Promise((K) => setTimeout(K, 1e3));
      }
    }
    En--;
  }
  let ra = 0;
  function sa() {
    we && (pe = window.scrollY, !ra && (ra = requestAnimationFrame(() => {
      ra = 0;
      const x = ge();
      Pt(), rn && Ve(), Je(x) && Ct();
    })));
  }
  let kn = null;
  function da() {
    const x = Qn(s, ge(), ge() + window.innerHeight), z = [];
    if (x)
      for (const K of s.slice(x[0], x[1] + 1))
        for (let Z = K.from; Z < K.to; Z++)
          z.push({ id: r[Z].id, at: Z, offset: K.top - ge() });
    return z;
  }
  function lr() {
    if (kn?.y === window.scrollY) return [kn.anchor];
    const x = da(), z = x.filter((K) => K.offset >= n.offsetTop);
    return z.length ? z : x;
  }
  function Jn(x, z = null) {
    Ta(), ba = _e = null;
    const K = z ?? da(), Z = !d && !x && w === y;
    y = w;
    for (const [et, ut] of Array.from(l))
      Z && !ut.classList.contains("backed") ? xt.add(et) : V(et, ut);
    s.length = 0, We(), c.length = 0, g = 0, P = 0, d?.spoil();
    const fe = K.find((et) => et.offset >= n.offsetTop) ?? K[0];
    let Se = kn && kn.y === window.scrollY ? kn.anchor : fe;
    if (x) {
      x();
      const et = new Map(r.flatMap((lt, Nt) => (lt.m ?? [lt]).map((on) => [on.id, Nt]))), ut = K.filter((lt) => et.has(lt.id)).map((lt) => ({ ...lt, at: et.get(lt.id), by: Math.abs(et.get(lt.id) - lt.at) }));
      Se = ut.reduce((lt, Nt) => Nt.by < lt.by ? Nt : lt, ut[0]);
    }
    te(F());
    const Pe = Se && s.find((et) => et.to > Se.at);
    Pe && window.scrollY > 0 ? (window.scrollTo(0, Pe.top + n.offsetTop - Se.offset), kn = { anchor: Se, y: window.scrollY }) : kn = null, Pt(!0);
    for (const et of xt) V(et, l.get(et));
    a.laid?.(), Je() && Ct();
  }
  let Ge = null, ba = null;
  const Yr = () => we && d !== null && nt(ge(), window.innerHeight);
  function Kr(x, z) {
    const K = x.rows.find((Z) => Z.to > z.at) ?? x.rows[x.rows.length - 1];
    return x.middle = z.at < 0 ? 0 : K.top + K.height / 2, x;
  }
  function Ar(x) {
    const z = -ir(x), K = Qn(x.rows, z, z + window.innerHeight) ?? [0, 0], { from: Z } = x.rows[K[0]], { to: fe } = x.rows[K[1]];
    return (Se) => Vb(fa(Se).rows, Z, fe);
  }
  function fa(x) {
    let z = Ge.views.get(x);
    if (z) return z;
    z = x === Ge.began ? { rows: s, packed: g } : { rows: [] }, z.packed ??= Vo(z.rows, r, 0, H, F(), w, M, T, x);
    const K = z.rows[z.rows.length - 1];
    return Object.assign(z, { size: x, items: r, width: H, look: w, whole: K.top + K.height + Dn }), Ge.views.set(x, Kr(z, Ge.anchor)), z;
  }
  function Gr() {
    const x = window.scrollY;
    if (!Ge && ba?.y === x) return ba.anchor;
    if (x <= 0) return { at: -1, y: n.offsetTop };
    const z = (n.offsetTop + window.innerHeight) / 2, [K] = Qn(s, ge() + z, ge() + z), Z = (Se) => Math.abs(Se.x + Se.w / 2 - H / 2), { index: fe } = kr(s[K], r, H, w).reduce((Se, Pe) => Z(Pe) < Z(Se) ? Pe : Se);
    return { at: fe, y: s[K].top + s[K].height / 2 - ge() };
  }
  function Rr(x) {
    const z = performance.now();
    if (!Ge) {
      const K = Gr(), Z = n.offsetTop;
      Ge = {
        began: B,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: K,
        size: B,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: z,
        head: Z,
        foot: document.documentElement.scrollHeight - Z - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Vr)
      }, Ge.a = fa(B), clearTimeout(Be), clearTimeout(rt), cancelAnimationFrame(wt);
    }
    Ge.dragged = z - Ge.since < wu, Ge.since = z, R = x, B = Ds(x);
  }
  const ir = (x) => Kb({
    middle: x.middle,
    y: Ge.anchor.y,
    whole: x.whole,
    head: Ge.head,
    foot: F() ? Ge.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ks(x) {
    const z = Ge.dragged && x - Ge.since < wu;
    let K = z ? R : B;
    if (Ge.b && !z) {
      const { a: { size: Z }, b: { size: fe } } = Ge;
      if (K > Math.min(Z, fe) && K < Math.max(Z, fe)) {
        const Se = Ar(Ge.a);
        K = du(Se(B), Se(Z), Se(fe)) < 0.5 ? Z : fe;
      }
    }
    for (Object.assign(Ge, Ub(Ge, K, Math.min(40, x - Ge.then), z), { then: x }); ; ) {
      if (!Ge.b) {
        const { size: fe, a: Se } = Ge;
        if (fe === Se.size) return 0;
        const Pe = fe > Se.size ? Math.max(fe, K) : Math.min(fe, K), et = uu(Se.size, Pe, z ? Ar(Se) : null);
        if (et === null) return 0;
        Ge.b = fa(et);
      }
      const Z = du(Ge.size, Ge.a.size, Ge.b.size);
      if (Z > 0 && Z < 1) return Z;
      Z >= 1 && (Ge.a = Ge.b), Ge.b = null;
    }
  }
  function Vr() {
    const x = performance.now(), z = window.innerHeight, K = window.scrollY;
    if (Math.abs(K - Ge.y) > z) {
      Ge.anchor = Gr();
      for (const Nt of Ge.views.values()) Kr(Nt, Ge.anchor);
      Ge.near = Ge.ahead = null;
    } else K !== Ge.y && (Ge.anchor = { ...Ge.anchor, y: Ge.anchor.y - (K - Ge.y) });
    Ge.y = K;
    const Z = ks(x), { a: fe } = Ge, Se = Ge.b ?? fe, Pe = [fe, Se].map(ir), et = (Nt) => Nt?.a === fe && Nt.b === Se && Nt.spans.every(([on, ya], xa) => -Pe[xa] >= on && z - Pe[xa] <= ya);
    et(Ge.near) ? Ge.b && Jr(z) : (Ge.near = et(Ge.ahead) ? Ge.ahead : Xr(fe, Se, z), Ge.ahead = null, cr(Ge.near, z), $s());
    const { near: ut } = Ge, lt = K - Ge.head;
    n.classList.add("zooming"), d.glide(ut, Pe.map((Nt, on) => Nt + ut.down[on]), Z, { width: H, top: lt, vh: z }), Ga(Pe, Z, lt), !Ge.b && Ge.size === B && x - Ge.since > ly ? Qr() : Ge.frame = requestAnimationFrame(Vr);
  }
  function Xr(x, z, K) {
    const Z = K * 0.4, fe = [x, z].map(ir).map((et) => [-et - Z, K - et + Z]), Se = Gb(x, z, fe[0], fe[1]), Pe = Zr(z, 1, Se);
    return x !== z && Pe.push(...Zr(x, 0, Se)), { a: x, b: z, near: Se, items: r, look: w, down: fe.map(([et]) => et), spans: fe, signs: Pe };
  }
  function cr(x, z) {
    const [{ down: K }, Z] = [x, z / 2 + z * 0.4], fe = [];
    for (const { index: Se, a: Pe, b: et } of x.near)
      yi(Math.max(Pe.w, Pe.h, et.w, et.h) * devicePixelRatio) && fe.push({ s: r[Se].s, away: Math.abs(et.y + et.h / 2 - K[1] - Z) });
    _e = null, d.want(fe.sort((Se, Pe) => Se.away - Pe.away).map(({ s: Se }) => Se));
  }
  function Jr(x) {
    if (Ge.ahead) return;
    const { a: z, b: K } = Ge, Z = K.size > z.size ? 1 / 0 : 0;
    let fe = !1;
    const Se = Ar(K), Pe = uu(K.size, Z, (et) => Ge.views.has(et) ? Se(et) : fe ? Z : (fe = !0, Se(et)));
    Pe !== null && !fe && (Ge.ahead = Xr(K, fa(Pe), x));
  }
  function $s() {
    for (const { el: x } of Ge.signs) x.remove();
    Ge.signs = Ge.near.signs, n.append(...Ge.signs.map(({ el: x }) => x));
  }
  function Zr(x, z, K) {
    const Z = /* @__PURE__ */ new Map();
    for (const ut of K)
      (z ? ut.only >= 0 : ut.only < 0) && Z.set(ut.index, ut);
    const fe = [];
    if (!Z.size) return fe;
    const Se = Math.max(...Z.keys()), Pe = Math.min(...Z.keys()), et = x.rows.filter((ut) => ut.to > Pe && ut.from <= Se);
    for (const ut of et.flatMap((lt) => Nl(lt, r, H, w))) {
      const lt = Z.get(ut.at);
      if (!lt) continue;
      const Nt = a.makeHead();
      Nt.classList.add("adrift"), ke(Nt, ut);
      const on = z ? lt.b : lt.a;
      ut.part && (Nt.style.width = ut.w + "px"), fe.push({ el: Nt, box: lt, right: ut.x - on.x, down: ut.top - on.top });
    }
    return fe;
  }
  function Ga(x, z, K) {
    for (const { el: Z, box: fe, right: Se, down: Pe } of Ge.signs) {
      const et = fe.a.top + x[0], ut = fe.a.x + (fe.b.x - fe.a.x) * z + Se, lt = et + (fe.b.top + x[1] - et) * z + Pe + K;
      Z.style.transform = "translate(" + ut.toFixed(2) + "px," + lt.toFixed(2) + "px)", fe.only && (Z.style.opacity = Yb(fe.only, z).toFixed(3));
    }
  }
  function Ta() {
    if (Ge) {
      cancelAnimationFrame(Ge.frame);
      for (const { el: x } of Ge.signs) x.remove();
      Ge = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Qr() {
    const { a: x, anchor: z } = Ge, K = Math.round(Ge.head - ir(x));
    if (Ta(), x.rows !== s) {
      for (const [Z, fe] of Array.from(l)) V(Z, fe);
      We(), c.length = 0, s.length = 0;
      for (const Z of x.rows) {
        s.push(Z);
        for (const fe of Nl(Z, r, H, w)) o.push(fe);
      }
      g = x.packed, P = x.whole, te(F());
    }
    if (kn = null, !we) {
      pe = K;
      return;
    }
    window.scrollY !== K && window.scrollTo(0, K), bt = pe = window.scrollY, se = performance.now(), de = 0, ba = { anchor: z, y: window.scrollY }, Pt(), a.laid?.(), Je() && Ct();
  }
  function va() {
    Ge && (Ge.a = fa(B), Qr());
  }
  async function Pr() {
    const x = ++j;
    E = !0, le({ loading: !0 });
    const z = () => {
      if (!a.readAhead) return r.length;
      const et = Qn(s, ge(), ge() + window.innerHeight * (1 + Yl));
      return et ? s[et[1]].to : 0;
    }, K = [], Z = /* @__PURE__ */ new Map(), fe = () => {
      if (!ee || window.scrollY <= 0) return K.length >= z();
      const et = lr(), ut = et.filter((lt) => Z.has(lt.id)).map((lt) => Z.get(lt.id));
      return ut.length * 2 > et.length && K.length >= Math.max(...ut) + 2 * da().length;
    };
    let Se = null, Pe = !1;
    try {
      do {
        const ut = await a.fetchPage(Se);
        if (x !== j) return;
        Se === null && (b = ut.parts ?? null);
        for (const lt of ut.photos) {
          if (ee) for (const Nt of lt.m ?? [lt]) Z.set(Nt.id, K.length);
          K.push(lt);
        }
        Se = ut.next, Yt(ut);
      } while (Se !== null && !fe());
      const et = ee ? lr() : null;
      ee = !1, E = !1, O = Se, D = Se === null, Jn(() => {
        r.length = 0, m.length = 0, ie(K);
      }, et);
    } catch (et) {
      Pe = !0, x === j && le({ error: String(et) });
    } finally {
      x === j && (Pe && (E = !1), le({ loading: !1, count: r.length, exhausted: F(), total: I, tiles: q, stacked: A }), Pe || ht());
    }
  }
  function $r() {
    if (!we) return;
    const x = n.clientWidth;
    x === H || x <= 0 || (H = x, Jn());
  }
  let es = !1, rn = null, ja = 0, ta = null, Va = !1;
  function ce(x, z) {
    const K = n.getBoundingClientRect();
    return { x: x - K.left, y: z - K.top };
  }
  function Fe(x) {
    ta || (ta = document.createElement("div"), ta.className = "marquee", n.appendChild(ta)), ta.hidden = !1, ta.style.width = x.right - x.left + "px", ta.style.height = x.bottom - x.top + "px", ta.style.transform = "translate(" + x.left + "px," + x.top + "px)";
  }
  function Ve() {
    if (!rn) return;
    const { x, y: z } = ce(rn.cx, rn.cy);
    if (!rn.live) {
      if (Math.abs(x - rn.ax) < mu && Math.abs(z - rn.ay) < mu) return;
      rn.live = !0, a.sweepStart(rn.index === null ? null : r[rn.index], rn.index);
    }
    const K = {
      left: Math.min(rn.ax, x),
      right: Math.max(rn.ax, x),
      top: Math.min(rn.ay, z),
      bottom: Math.max(rn.ay, z)
    };
    Fe(K), a.sweepMove(Il(s, r, H, K, w).map((Z) => r[Z]));
  }
  function Et(x) {
    if (va(), Va = !1, !es || x.button !== 0 || x.shiftKey) return;
    const { x: z, y: K } = ce(x.clientX, x.clientY), fe = Il(s, r, H, { left: z, top: K, right: z, bottom: K }, w);
    rn = {
      ax: z,
      ay: K,
      cx: x.clientX,
      cy: x.clientY,
      index: fe.length ? fe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", jt), window.addEventListener("pointerup", Jt), window.addEventListener("pointercancel", Jt);
  }
  function jt(x) {
    rn && (rn.cx = x.clientX, rn.cy = x.clientY, !ja && (ja = requestAnimationFrame(() => {
      ja = 0, Ve();
    })));
  }
  function Jt(x) {
    if (!rn) return;
    window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Jt), window.removeEventListener("pointercancel", Jt), cancelAnimationFrame(ja), ja = 0, rn.cx = x.clientX, rn.cy = x.clientY, Ve();
    const z = rn.live;
    rn = null, ta && (ta.hidden = !0), z && (Va = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Et);
  function vn(x) {
    const z = x.target.closest(".tile");
    if (z || !d) return z;
    const { x: K, y: Z } = ce(x.clientX, x.clientY), [fe] = Il(s, r, H, { left: K, top: Z, right: K, bottom: Z }, w);
    return fe === void 0 ? null : (Pt(!0), l.get(fe) ?? null);
  }
  function Hn(x) {
    if (Va) {
      Va = !1;
      return;
    }
    const z = x.target.closest(".day");
    if (z) {
      a.head(o[Number(z.dataset.head)], x);
      return;
    }
    const K = vn(x);
    if (!K || !n.contains(K)) return;
    const Z = Number(K.dataset.index), fe = r[Z];
    fe && a.activate && a.activate(fe, x, K, Z);
  }
  n.addEventListener("click", Hn);
  let ur = null;
  const ts = matchMedia("(prefers-reduced-motion: reduce)");
  function ha(x) {
    const z = Rn.get(x.target.closest(".tile"));
    for (const Z of z?.cards ?? []) Z.classList.remove("prompt");
    const K = x.type === "pointerover" && x.pointerType === "mouse" && !ts.matches ? z?.deck : null;
    K !== ur && (ur?.open(!1), K?.open(!0), ur = K);
  }
  n.addEventListener("pointerover", ha), n.addEventListener("pointerleave", ha);
  const bn = new MutationObserver(p.redraw);
  bn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Tn(x) {
    const z = a.menu && vn(x);
    if (!z) return;
    const K = Number(z.dataset.index);
    r[K] && a.menu(r[K], x, z, K);
  }
  n.addEventListener("contextmenu", Tn), window.addEventListener("scroll", sa, { passive: !0 });
  let qn = 0;
  const dr = new ResizeObserver(() => {
    clearTimeout(qn), qn = setTimeout($r, 100);
  });
  dr.observe(n);
  const ns = new IntersectionObserver(
    (x) => {
      we && x.some((z) => z.isIntersecting) && Ct();
    },
    { rootMargin: "0px 0px " + vu + "px 0px" }
  );
  ns.observe(t);
  let eo = 3, zr = 0;
  function Ea() {
    !a.readAhead || a.sparing || eo-- <= 0 || (_e = null, d = Lb(n, {
      next: (x) => we ? Qt(x) : [],
      colour: Le,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Rt,
      lost: () => {
        d = null, Ta(), Jn(), ht(), zr = setTimeout(() => {
          Ea(), ht();
        }, ny);
      }
    }));
  }
  return H = n.clientWidth, Ct(), Ea(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(x = null, z = !1) {
      j++, ee = !1;
      for (const K of G?.pictures ?? []) K.complete || K.removeAttribute("src");
      if (a.readAhead && r.length) {
        G = { order: x, beside: z, pictures: [] }, E = !0, Ut = kt();
        return;
      }
      E = !1, un(x, z), Pt(), Ct();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(x) {
      const z = typeof x == "number" ? x : null;
      z !== I && (I = z, ue(), le({ total: I }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [x, z] of mt) a.fillHead(z, o[x], st(o[x].at));
      if (a.fill)
        for (const [x, z] of l)
          a.fill(z, r[x]), Ke(z);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(x, z = R, K = M, Z = T) {
      G && (Object.assign(G, { order: K, beside: Z }), [K, Z] = [M, T]);
      const fe = x === w && K === M && Z === T;
      if (!(fe && z === R)) {
        if (fe && (Ge || Yr())) {
          Rr(z);
          return;
        }
        w = x, R = z, B = Ds(z), M = K, T = Z, H = n.clientWidth, Jn(), ht();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(x) {
      x !== we && (we = x, va(), clearTimeout(rt), x && (window.scrollTo(0, pe), $r(), Pt(!0), W ? this.refresh() : Je() ? Ct() : ht()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return W = !we, W ? Promise.resolve() : (G ? this.reset(G.order, G.beside) : Ut = Pr(), Ut);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ee = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(x) {
      return { item: r[x], tile: l.get(x) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(x) {
      const z = (Z) => Z.id === x || Z.m?.some((fe) => fe.id === x);
      let K = 0;
      for (; ; ) {
        for (; K < r.length; K++) if (z(r[K])) return K;
        if (m.length) {
          fn();
          continue;
        }
        if (D) return -1;
        const Z = r.length;
        if (await Ct(), r.length === Z) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(x) {
      Ge && (va(), Pt(!0));
      const z = l.get(x);
      z && (z.classList.add("found"), setTimeout(() => z.classList.remove("found"), oy));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(x) {
      for (va(); x >= g && !F(); ) {
        const fe = g;
        if (await Ct(), g === fe) break;
      }
      const z = s.find((fe) => fe.to > x);
      if (!z) return null;
      const K = Math.max(0, (window.innerHeight - z.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + z.top - K)), Pt(!0);
      const Z = l.get(x);
      return Z ? { item: r[x], tile: Z } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: va,
    unfold: fn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(x) {
      l.get(x)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(x) {
      es = x;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(x) {
      const z = j, K = Ur(r, x, M);
      let Z = x;
      for (; !pi(r, Z, M); ) Z--;
      for (; ; ) {
        const fe = st(Z), Se = r.length;
        if (F() || Z + fe.length < Se - Vi) return { from: Z, day: K, items: fe };
        if (await Ct(), z !== j || r.length === Se) return { from: x, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(x, z) {
      return r.slice(Math.min(x, z), Math.max(x, z) + 1);
    },
    destroy() {
      j++, we = !1, n.removeEventListener("click", Hn), n.removeEventListener("pointerover", ha), n.removeEventListener("pointerleave", ha), bn.disconnect(), p.destroy(), n.removeEventListener("contextmenu", Tn), clearTimeout(rt), n.removeEventListener("pointerdown", Et), window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Jt), window.removeEventListener("pointercancel", Jt), window.removeEventListener("scroll", sa), dr.disconnect(), ns.disconnect(), clearTimeout(qn), clearTimeout(Be), clearTimeout(zr), cancelAnimationFrame(wt), cancelAnimationFrame(ae), Ta(), d?.destroy(), cancelAnimationFrame(ja), ta?.remove();
    }
  };
}
var by = /* @__PURE__ */ S("<small> </small>"), yy = /* @__PURE__ */ S('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), xy = /* @__PURE__ */ S('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function xu(n, t) {
  zt(t, !0);
  let a = oe(t, "key", 3, ""), r = oe(t, "grouped", 3, ""), s = oe(t, "total", 3, null), o = oe(t, "triage", 3, !1), l = oe(t, "look", 3, "plain"), i = oe(t, "tall", 3, Qs), u = oe(t, "active", 3, !0), c = oe(t, "dated", 3, null), d = oe(t, "dates", 3, "above"), p = oe(t, "excludedDirs", 19, () => []), g = oe(t, "selecting", 3, !1), m = oe(t, "selectedKeys", 19, () => []), k = oe(t, "onActivate", 3, () => {
  }), b = oe(t, "onMenu", 3, null), w = oe(t, "onDay", 3, () => {
  }), y = oe(t, "onOverride", 3, async () => null), M = oe(t, "onExcludeFolder", 3, () => {
  }), T = oe(t, "onState", 3, () => {
  }), R = oe(t, "onSweepStart", 3, () => {
  }), B = oe(t, "onSweepMove", 3, () => {
  }), P = oe(t, "onSweepEnd", 3, () => {
  }), O = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(null), A = null, D = "", E = "";
  const H = /* @__PURE__ */ U(() => new Set(m())), j = { null: "exclude", exclude: "include", include: "clear" };
  function ae($) {
    const ke = $.toLowerCase().startsWith(Gs.toLowerCase()) ? $.slice(Gs.length + 1) : $;
    return ke.length > 64 ? "…" + ke.slice(-64) : ke;
  }
  function le($) {
    const ke = document.createElement("div");
    ke.className = "tile-path", $.appendChild(ke);
    const We = document.createElement("button");
    We.className = "chip", We.type = "button", $.appendChild(We);
    const st = document.createElement("button");
    st.className = "dirchip", st.type = "button", st.textContent = "Exclude folder", $.appendChild(st);
  }
  function we($, ke) {
    const We = $.querySelector(".tile-path");
    We && (We.textContent = ke.p ? ae(ke.p) : "");
    const st = $.querySelector(".dirchip");
    if (st) {
      const xt = Kd(ke.p ?? ""), dt = xt !== "" && Ki(p(), xt);
      st.hidden = xt === "", st.disabled = dt, st.dataset.state = dt ? "exclude" : "none", st.title = dt ? `Already excluded: ${xt}` : `Exclude everything in ${xt}, subfolders too`;
    }
    const yt = $.querySelector(".chip");
    yt && (yt.dataset.state = ke.o || "none", yt.textContent = ke.o === "exclude" ? "Excluded" : ke.o === "include" ? "Kept" : "Exclude this file", yt.title = ke.o === "exclude" ? "You excluded this file. Click to keep it" : ke.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const pe = /* @__PURE__ */ U(() => d() === "off" ? null : c()), Q = /* @__PURE__ */ U(() => d() === "beside"), W = sb();
  let G = !0, ee = !1;
  function F() {
    if (G && e(O).clientWidth > 0) {
      const $ = Ds(i());
      W.update(A.itemsBetween(0, 1 / 0), e(O).clientWidth, l(), ee, e(pe), e(Q), $), G = !1;
    }
    return W;
  }
  const ie = ($) => u() ? F().dayAt($) : void 0;
  let te = /* @__PURE__ */ J(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function re() {
    G = !0, e(pe) && requestIdleCallback(() => {
      e(O) && e(pe) && h(te, F() && ee ? W.months() : []);
    });
  }
  let ue = null;
  function ge($) {
    const ke = $.target.closest(".tile");
    if (!ke || $.ctrlKey || $.altKey || $.metaKey) return;
    const We = Number(ke.dataset.index);
    if ($.key === "Tab" && $.shiftKey) {
      e(q).tabIndex = -1, setTimeout(() => e(q).tabIndex = 0);
      return;
    }
    if ($.key === "Enter" || $.key === " " && g()) {
      $.preventDefault(), $.repeat || k()(A.at(We).item, ke, We, $.shiftKey);
      return;
    }
    const st = F().step(We, $.key, window.innerHeight - e(O).offsetTop, ue);
    st && ($.preventDefault(), ue = st.goal, st.at !== We && Re(st.at));
  }
  async function Re($) {
    V($), A.at($).tile || await A.walkTo($), A.focus($);
  }
  function V($) {
    const { top: ke, height: We, lead: st } = W.rowOf($), yt = ke - st, xt = We + st, dt = g() ? 78 : 14, wt = yt + xt + e(O).offsetTop + dt - window.innerHeight;
    window.scrollY > yt ? window.scrollTo(0, yt) : window.scrollY < wt && window.scrollTo(0, wt);
  }
  function ve() {
    A.finishZoom();
    const $ = F().firstBelow(window.scrollY);
    $ >= 0 && Re($);
  }
  function ne($) {
    const ke = $.target.closest(".tile"), We = ke && A.at(Number(ke.dataset.index)).item;
    if (!We) return;
    const st = We.d ? xr(We.d) : "No date";
    ke.setAttribute("role", "button"), ke.setAttribute("aria-label", We.n > 1 ? `${st}, stack of ${We.n}` : st);
  }
  function he() {
    e(q).tabIndex = 0, e(q).addEventListener("focus", ve), e(O).addEventListener("keydown", ge), e(O).addEventListener("pointerdown", () => ue = null), e(O).addEventListener("focusin", ne);
  }
  function He($) {
    const ke = document.createElement("span");
    ke.className = "tick", $.appendChild(ke);
  }
  function Ze($, ke) {
    $.dataset.selected = e(H).has(ul(ke)) ? "on" : "off";
  }
  function Ae() {
    const $ = document.createElement("div");
    $.className = "day", $.setAttribute("role", "heading"), $.setAttribute("aria-level", "2");
    const ke = document.createElement("button");
    ke.type = "button", ke.className = "day-name", ke.tabIndex = -1;
    const We = document.createElement("button");
    return We.type = "button", We.className = "day-all", We.tabIndex = -1, $.append(ke, We), $;
  }
  function Te($, ke, We, st) {
    const yt = Gg(ke, We);
    $.replaceChildren(...["date", "weekday", "month", "year"].map((xt) => {
      const dt = document.createElement("span");
      return dt.className = xt, dt.textContent = yt[xt], dt;
    })), $.classList.toggle("first", We), $.classList.toggle("leads", st);
  }
  let Ye = /* @__PURE__ */ J(
    null
    // the next part that is folded away
  ), Qe = /* @__PURE__ */ J(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ct($, ke) {
    const We = e(Qe).find((xt) => xt.t === ke), st = document.createElement("strong");
    st.textContent = We?.title ?? "";
    const yt = document.createElement("span");
    yt.textContent = We?.about ?? "", $.replaceChildren(st, ` ${We?.photos.toLocaleString() ?? ""}`, yt), $.title = "";
  }
  function De($, { day: ke, month: We, w: st, beside: yt, leads: xt, part: dt = 0 }, wt) {
    $.classList.toggle("beside", yt === !0), $.classList.toggle("part", dt > 0);
    const [Be, vt] = $.children;
    if (Be.disabled = dt > 0, dt) return ct(Be, dt);
    yt ? Te(Be, ke, We, xt) : Be.replaceChildren(...Vg(ke, We, st).flatMap(([Vt, an], Me) => {
      const Ee = document.createElement("strong");
      return Ee.textContent = Vt, [Me ? " · " : "", Ee, an && " " + an];
    }));
    const Dt = ke ? xr(ke) : "No date";
    Be.title = g() || !ke ? "" : `See only ${Dt}`;
    const Pt = g() ? wt.filter((Vt) => e(H).has(ul(Vt))).length : 0, Tt = Pt ? Pt === wt.length ? "all" : "some" : "none";
    vt.dataset.state = Tt, vt.title = Tt === "all" ? "Deselect the whole day" : "Select the whole day", vt.setAttribute("aria-label", `Select the whole day, ${Dt}`), vt.setAttribute("aria-pressed", Tt === "some" ? "mixed" : String(Tt === "all"));
  }
  _n(() => (A = _y(e(O), e(I), {
    fetchPage: ($) => t.fetchPage($),
    thumbHash: Yi,
    average: Mp,
    readAhead: !o(),
    sparing: wn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : He,
    fill: o() ? we : Ze,
    look: pn(() => l()),
    tall: pn(() => i()),
    order: pn(() => e(pe)),
    beside: pn(() => e(Q)),
    folded: ($, ke) => {
      h(Ye, $, !0), h(Qe, ke ?? []);
    },
    makeHead: Ae,
    fillHead: De,
    head: ({ day: $, at: ke, part: We }, st) => {
      !We && st.target.closest(".day-all, .day-name") && w()($, ke);
    },
    laid: re,
    menu: b() ? ($, ke, We, st) => {
      ke.preventDefault(), b()($, We, st, ke.clientX, ke.clientY);
    } : null,
    onState: ($) => {
      ee = $.exhausted ?? ee, re(), T()($);
    },
    sweepStart: ($, ke) => R()($, ke),
    sweepMove: ($) => B()($),
    sweepEnd: () => P()(),
    activate: async ($, ke, We, st) => {
      if (ke.target.closest(".dirchip")) {
        M()($);
        return;
      }
      if (!ke.target.closest(".chip")) {
        k()($, We, st, ke.shiftKey);
        return;
      }
      const yt = j[$.o ?? "null"];
      $.o = await y()($, yt), we(We, $);
    }
  }), D = a(), E = r(), A.setSweeping(g()), A.setActive(u()), o() || he(), () => A?.destroy())), At(() => {
    A?.setSweeping(g());
  }), At(() => {
    const $ = a(), ke = r(), We = s(), st = u(), yt = l(), xt = i(), dt = e(pe), wt = e(Q);
    A && (A.setActive(st), st && (G = !0, $ !== D ? (D = $, h(te, []), A.setLook(yt, xt), A.reset(dt, wt)) : (A.setLook(yt, xt, dt, wt), ke !== E && A.regroup()), E = ke, We !== null && A.setTotal(We)));
  });
  function ot() {
    A?.finishZoom();
  }
  function Ie($) {
    return A?.walkTo($);
  }
  function $e() {
    return A?.refresh();
  }
  function _e($) {
    return A?.at($);
  }
  function xe($) {
    A?.focus($);
  }
  async function ze($) {
    return await A?.indexOf($) ?? -1;
  }
  function qe($) {
    A?.flash($);
  }
  function rt($, ke) {
    return A?.itemsBetween($, ke) ?? [];
  }
  async function at($) {
    return await A?.dayAround($) ?? { from: $, day: null, items: [] };
  }
  let bt = "";
  At(() => {
    const $ = p().join(`
`);
    !A || $ === bt || (bt = $, A.refill());
  });
  let se = null, de = !1;
  At(() => {
    const $ = m(), ke = g();
    !A || $ === se && ke === de || (se = $, de = ke, A.refill());
  });
  var Ce = {
    finishZoom: ot,
    walkTo: Ie,
    refresh: $e,
    tileAt: _e,
    focusTile: xe,
    indexOf: ze,
    flash: qe,
    itemsBetween: rt,
    dayAround: at
  }, Oe = xy();
  _t("resize", mn, () => G = !0);
  var ye = Ue(Oe);
  {
    var Ke = ($) => {
      {
        let ke = /* @__PURE__ */ U(() => !u());
        db($, {
          dayAt: ie,
          get months() {
            return e(te);
          },
          get hidden() {
            return e(ke);
          }
        });
      }
    };
    Y(ye, ($) => {
      e(pe) && $(Ke);
    });
  }
  var Le = v(ye, 2);
  Cn(Le, ($) => h(q, $), () => e(q));
  var Ne = v(Le, 2);
  let it;
  var mt = f(Ne);
  Cn(mt, ($) => h(I, $), () => e(I)), Cn(Ne, ($) => h(O, $), () => e(O));
  var St = v(Ne, 2);
  {
    var ft = ($) => {
      const ke = /* @__PURE__ */ U(() => e(Qe).find((Tt) => Tt.t === e(Ye))), We = /* @__PURE__ */ U(() => e(Qe).filter((Tt) => Tt.t > e(Ye)));
      var st = yy(), yt = f(st), xt = f(yt), dt = v(xt), wt = f(dt), Be = v(yt, 2), vt = f(Be), Dt = v(Be, 2);
      {
        var Pt = (Tt) => {
          var Vt = by(), an = f(Vt);
          N((Me) => L(an, `Then ${Me ?? ""}`), [
            () => e(We).map((Me) => `${Me.photos.toLocaleString()} ${Me.title.toLowerCase()}`).join(", ")
          ]), _(Tt, Vt);
        };
        Y(Dt, (Tt) => {
          e(We).length && Tt(Pt);
        });
      }
      N(
        (Tt, Vt) => {
          L(xt, `Show ${Tt ?? ""} more: `), L(wt, Vt), L(vt, e(ke)?.about);
        },
        [
          () => e(ke)?.photos.toLocaleString(),
          () => e(ke)?.title.toLowerCase()
        ]
      ), X("click", yt, () => A.unfold()), _($, st);
    };
    Y(St, ($) => {
      e(Ye) !== null && u() && $(ft);
    });
  }
  return N(() => {
    me(Le, "hidden", !u()), it = Xe(Ne, 1, "canvas", null, it, { selecting: g() }), me(Ne, "hidden", !u());
  }), _(n, Oe), Ot(Ce);
}
Bt(["click"]);
const Of = "photos.stack", ku = { on: !0, level: null };
function ky(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...ku };
  }
  return t === null || typeof t != "object" ? { ...ku } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Sy() {
  return ky(localStorage.getItem(Of));
}
function Su({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Of, JSON.stringify(a)), a;
}
function My(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Kl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Ty = /* @__PURE__ */ S('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Ey = /* @__PURE__ */ S('<th class="num svelte-1v3p82v"> </th>'), Ay = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Ry = /* @__PURE__ */ S('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Py = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), zy = /* @__PURE__ */ S('<button type="button" class="pick svelte-1v3p82v"> </button>'), Oy = /* @__PURE__ */ S('<td class="num svelte-1v3p82v"> </td>'), Ly = /* @__PURE__ */ S('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Cy = /* @__PURE__ */ S('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Ny(n, t) {
  zt(t, !0);
  let a = oe(t, "rows", 19, () => []), r = oe(t, "rules", 19, () => []), s = oe(t, "root", 3, null), o = oe(t, "picked", 3, null), l = oe(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ U(() => t.screen.rule !== !1);
  function u(k) {
    const b = t.screen.id === 0 && r().find((w) => w.predicate === k.key)?.term;
    return b ? ol(b) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const c = /* @__PURE__ */ U(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Gd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = aa(), g = Ue(p);
  {
    var m = (k) => {
      var b = Cy(), w = f(b), y = f(w), M = f(y);
      {
        var T = (q) => {
          var A = Ty();
          _(q, A);
        };
        Y(M, (q) => {
          e(i) && q(T);
        });
      }
      var R = v(M), B = f(R), P = v(R, 3);
      {
        var O = (q) => {
          var A = Ey(), D = f(A);
          N(() => L(D, t.screen.heading[1])), _(q, A);
        };
        Y(P, (q) => {
          t.screen.heading[1] && q(O);
        });
      }
      var I = v(w);
      Mt(I, 21, a, Ha, (q, A, D) => {
        const E = /* @__PURE__ */ U(() => e(c).get(e(A).key));
        var H = Ly();
        let j;
        var ae = f(H);
        {
          var le = (V) => {
            const ve = /* @__PURE__ */ U(() => l().has(e(A).key));
            var ne = Ry(), he = f(ne);
            let He;
            var Ze = f(he);
            {
              var Ae = (Te) => {
                var Ye = Ay();
                _(Te, Ye);
              };
              Y(Ze, (Te) => {
                e(ve) && Te(Ae);
              });
            }
            N(
              (Te) => {
                He = Xe(he, 1, "check svelte-1v3p82v", null, He, { on: e(ve) }), me(he, "aria-checked", e(ve)), me(he, "aria-label", `Tick ${Te ?? ""}`);
              },
              [() => u(e(A))]
            ), X("click", he, (Te) => {
              Te.stopPropagation(), t.oncheck(e(A), D, Te.shiftKey);
            }), _(V, ne);
          };
          Y(ae, (V) => {
            e(i) && V(le);
          });
        }
        var we = v(ae), pe = f(we), Q = f(pe);
        {
          var W = (V) => {
            var ve = Py(), ne = f(ve);
            N(() => {
              me(ve, "aria-label", d[e(E)]), me(ne, "d", e(E) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _(V, ve);
          };
          Y(Q, (V) => {
            e(E) && V(W);
          });
        }
        var G = v(pe, 2);
        {
          var ee = (V) => {
            var ve = zy(), ne = f(ve);
            N(
              (he) => {
                me(ve, "aria-pressed", o() === e(A).key), L(ne, he);
              },
              [() => u(e(A))]
            ), _(V, ve);
          }, F = (V) => {
            var ve = cn();
            N((ne) => L(ve, ne), [() => u(e(A))]), _(V, ve);
          };
          Y(G, (V) => {
            t.screen.sheet !== !1 ? V(ee) : V(F, -1);
          });
        }
        var ie = v(we), te = f(ie), re = v(ie), ue = f(re), ge = v(re);
        {
          var Re = (V) => {
            var ve = Oy(), ne = f(ve);
            N(() => L(ne, e(A).detail ?? "")), _(V, ve);
          };
          Y(ge, (V) => {
            t.screen.heading[1] && V(Re);
          });
        }
        N(
          (V, ve) => {
            j = Xe(H, 1, "svelte-1v3p82v", null, j, {
              picked: o() === e(A).key,
              clickable: t.screen.sheet !== !1
            }), Xe(pe, 1, `mark ${e(E) ?? "" ?? ""}`, "svelte-1v3p82v"), me(pe, "title", d[e(E)] ?? ""), L(te, V), L(ue, ve);
          },
          [() => gt(e(A).paths), () => $n(e(A).bytes)]
        ), X("click", H, () => t.onpick(e(A))), _(q, H);
      }), N(() => L(B, t.screen.heading[0] ?? "")), _(k, b);
    };
    Y(g, (k) => {
      a().length && k(m);
    });
  }
  _(n, p), Ot();
}
Bt(["click"]);
var Iy = /* @__PURE__ */ Xn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Dy = /* @__PURE__ */ S('<button class="menu svelte-1q6vvua"> </button>'), jy = /* @__PURE__ */ S('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Fy = /* @__PURE__ */ S('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Mu(n, t) {
  zt(t, !0);
  let a = oe(t, "error", 3, !1), r = oe(t, "action", 3, null), s = oe(t, "onclose", 3, () => {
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
  var c = Fy();
  let d;
  var p = f(c);
  {
    var g = (T) => {
      var R = Iy();
      _(T, R);
    };
    Y(p, (T) => {
      a() && T(g);
    });
  }
  var m = v(p, 2), k = f(m), b = v(m, 2);
  {
    var w = (T) => {
      var R = Dy(), B = f(R);
      N(() => L(B, r().label)), X("click", R, () => {
        r().run(), s()();
      }), _(T, R);
    };
    Y(b, (T) => {
      r() && T(w);
    });
  }
  var y = v(b, 2);
  {
    var M = (T) => {
      var R = jy();
      X("click", R, () => s()()), _(T, R);
    };
    Y(y, (T) => {
      a() && T(M);
    });
  }
  On(c, (T) => Ln?.(T)), N(() => {
    d = Xe(c, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(k, t.text);
  }), _t("pointerenter", c, i), _t("pointerleave", c, u), X("focusin", c, i), X("focusout", c, u), _a(1, c, () => Ks, () => ({ duration: 180 })), _a(2, c, () => Ks, () => ({ duration: 120 })), _(n, c), Ot();
}
Bt(["focusin", "focusout", "click"]);
var By = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Hy = /* @__PURE__ */ S('<button class="twisty svelte-pucy57"><!></button>'), qy = /* @__PURE__ */ S('<span class="twisty svelte-pucy57"></span>'), Wy = /* @__PURE__ */ S('<span class="name root svelte-pucy57"> </span>'), Uy = /* @__PURE__ */ S('<button class="name svelte-pucy57"> </button>'), Yy = /* @__PURE__ */ S('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Ky = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Gy = /* @__PURE__ */ S('<div class="note svelte-pucy57"> </div>'), Vy = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Xy = /* @__PURE__ */ S('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Jy = /* @__PURE__ */ S('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Zy(n, t) {
  zt(t, !0);
  let a = oe(t, "version", 3, 0), r = oe(t, "excludedDirs", 19, () => []), s = oe(t, "picked", 3, null), o = oe(t, "busy", 3, !1), l = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set()));
  async function d(y) {
    h(u, new Set(e(u)).add(y), !0);
    const M = await t.onload(y), T = new Map(e(l)), R = new Set(e(c));
    M ? (T.set(y, M), R.delete(y)) : R.add(y), h(l, T, !0), h(c, R, !0), h(u, new Set([...e(u)].filter((B) => B !== y)), !0);
  }
  function p(y) {
    if (e(i).has(y)) {
      h(i, new Set([...e(i)].filter((M) => M !== y)), !0);
      return;
    }
    h(i, new Set(e(i)).add(y), !0), e(l).has(y) || d(y);
  }
  let g = -1;
  At(() => {
    const y = a();
    if (y !== g) {
      g = y, e(i).has(t.root) || h(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const m = /* @__PURE__ */ U(() => {
    const y = [], M = (P, O, I, q, A, D) => {
      const E = e(l).get(P), H = e(i).has(P);
      if (y.push({
        key: P,
        name: O,
        depth: I,
        paths: q,
        bytes: A,
        deeper: D,
        expanded: H,
        here: E?.here ?? null,
        truncated: !!E?.truncated,
        loading: e(u).has(P),
        failed: e(c).has(P),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ki(r(), P)
      }), !(!H || !E))
        for (const j of E.children)
          M(j.path, j.name, I + 1, j.paths, j.bytes, j.deeper);
    }, T = e(l).get(t.root), R = T ? T.children.reduce((P, O) => P + O.paths, 0) + T.here.paths : 0, B = T ? T.children.reduce((P, O) => P + O.bytes, 0) + T.here.bytes : 0;
    return M(t.root, t.root, 0, R, B, !0), y;
  }), k = 8;
  var b = Jy(), w = v(f(b), 2);
  Mt(w, 17, () => e(m), (y) => y.key, (y, M) => {
    var T = Xy(), R = Ue(T);
    let B;
    var P = f(R);
    let O;
    var I = v(P, 2);
    {
      var q = (re) => {
        var ue = Hy(), ge = f(ue);
        {
          var Re = (ve) => {
            var ne = cn("…");
            _(ve, ne);
          }, V = (ve) => {
            var ne = By(), he = f(ne);
            N(() => me(he, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(ve, ne);
          };
          Y(ge, (ve) => {
            e(M).loading ? ve(Re) : ve(V, -1);
          });
        }
        N(() => {
          me(ue, "aria-expanded", e(M).expanded), me(ue, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), me(ue, "title", e(M).expanded ? "Close" : "Open");
        }), X("click", ue, () => p(e(M).key)), _(re, ue);
      }, A = (re) => {
        var ue = qy();
        _(re, ue);
      };
      Y(I, (re) => {
        e(M).deeper ? re(q) : re(A, -1);
      });
    }
    var D = v(I, 2);
    {
      var E = (re) => {
        var ue = Wy(), ge = f(ue);
        N(() => L(ge, e(M).key)), _(re, ue);
      }, H = (re) => {
        var ue = Uy(), ge = f(ue);
        N(() => {
          me(ue, "title", `Show the kept files in ${e(M).key ?? ""}`), L(ge, e(M).name);
        }), X("click", ue, () => t.onpick(e(M))), _(re, ue);
      };
      Y(D, (re) => {
        e(M).depth === 0 ? re(E) : re(H, -1);
      });
    }
    var j = v(D, 2), ae = f(j), le = v(j, 2), we = f(le), pe = v(le, 2), Q = f(pe);
    {
      var W = (re) => {
        var ue = Yy();
        N(() => {
          ue.disabled = o() || e(M).excluded, me(ue, "aria-label", `Exclude ${e(M).name ?? ""}`), me(ue, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), X("click", ue, () => t.onexclude(e(M))), _(re, ue);
      };
      Y(Q, (re) => {
        e(M).depth > 0 && re(W);
      });
    }
    var G = v(R, 2);
    {
      var ee = (re) => {
        var ue = Ky();
        let ge;
        N((Re) => ge = Wt(ue, "", ge, Re), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), _(re, ue);
      }, F = (re) => {
        var ue = Gy();
        let ge;
        var Re = f(ue);
        N(
          (V, ve, ne) => {
            ge = Wt(ue, "", ge, V), L(Re, `${ve ?? ""} files directly inside · ${ne ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
            }),
            () => gt(e(M).here.paths),
            () => $n(e(M).here.bytes)
          ]
        ), _(re, ue);
      };
      Y(G, (re) => {
        e(M).expanded && e(M).failed ? re(ee) : e(M).expanded && e(M).here && e(M).here.paths > 0 && re(F, 1);
      });
    }
    var ie = v(G, 2);
    {
      var te = (re) => {
        var ue = Vy();
        let ge;
        N((Re) => ge = Wt(ue, "", ge, Re), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), _(re, ue);
      };
      Y(ie, (re) => {
        e(M).truncated && re(te);
      });
    }
    N(
      (re, ue, ge) => {
        B = Xe(R, 1, "row svelte-pucy57", null, B, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), O = Wt(P, "", O, re), L(ae, ue), L(we, ge);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, k) * 11}px` }),
        () => gt(e(M).paths),
        () => $n(e(M).bytes)
      ]
    ), _(y, T);
  }), _(n, b), Ot();
}
Bt(["click"]);
var Qy = /* @__PURE__ */ S('<button title="Back to its default">↺</button>'), $y = /* @__PURE__ */ S('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), e2 = /* @__PURE__ */ S('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), t2 = /* @__PURE__ */ S('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), n2 = /* @__PURE__ */ S('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), a2 = /* @__PURE__ */ S('<li><code class="svelte-1hh0fwb"> </code> </li>'), r2 = /* @__PURE__ */ S(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), s2 = /* @__PURE__ */ S('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function o2(n, t) {
  zt(t, !0);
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
        ["headerSide", "Sides", 0, (E) => Math.floor(E / 2), 1],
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
  let i = /* @__PURE__ */ J(Ht(Lh())), u = /* @__PURE__ */ J(!0), c = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(Ht(Di())), p = /* @__PURE__ */ J(Ht(window.innerWidth));
  const g = (E) => e(d) === "light" ? E.light : E.dark, m = (E) => E in ls ? ls : _r, k = (E) => `rgba(${E.r}, ${E.g}, ${E.b}, ${E.a})`, b = /* @__PURE__ */ U(() => JSON.stringify(e(i), null, 2));
  _n(() => {
    const E = localStorage.getItem(a);
    if (E)
      try {
        h(i, Pl(JSON.parse(E)), !0);
        return;
      } catch {
      }
    Ii();
  });
  function w(E) {
    h(i, Pl({ ...e(i), ...E }), !0), localStorage.setItem(a, JSON.stringify(e(i))), h(c, !1);
  }
  function y(E) {
    h(i, Pl(E), !0), localStorage.setItem(a, JSON.stringify(e(i))), h(c, !1);
  }
  function M(E) {
    w({ [E]: m(E)[E] });
  }
  function T() {
    h(d, ji(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(e(b)), h(c, !0);
  }
  var B = s2();
  let P;
  var O = f(B), I = v(f(O), 4), q = f(I), A = v(O, 2);
  {
    var D = (E) => {
      var H = r2();
      {
        const He = (Ae, Te = Zt, Ye = Zt, Qe = Zt) => {
          var ct = Qy();
          let De;
          N(() => {
            De = Xe(ct, 1, "undo svelte-1hh0fwb", null, De, { idle: !Ye() }), me(ct, "aria-label", `Reset ${Te() ?? ""}`);
          }), X("click", ct, function(...ot) {
            Qe()?.apply(this, ot);
          }), _(Ae, ct);
        };
        var j = v(f(H), 2);
        Mt(j, 17, () => r, Ha, (Ae, Te) => {
          var Ye = e2(), Qe = f(Ye), ct = f(Qe), De = v(Qe, 2), ot = f(De), Ie = v(De, 2);
          Mt(Ie, 17, () => e(Te).rows, Ha, ($e, _e) => {
            var xe = /* @__PURE__ */ U(() => gs(e(_e), 5));
            let ze = () => e(xe)[0], qe = () => e(xe)[1], rt = () => e(xe)[2], at = () => e(xe)[3], bt = () => e(xe)[4];
            const se = /* @__PURE__ */ U(() => e(i)[ze()] !== m(ze())[ze()]), de = /* @__PURE__ */ U(() => typeof at() == "function" ? at()(e(p)) : at());
            var Ce = $y();
            let Oe;
            var ye = f(Ce), Ke = f(ye), Le = v(ye, 2), Ne = v(Le, 2), it = v(Ne, 2);
            He(it, qe, () => e(se), () => () => M(ze())), N(() => {
              Oe = Xe(Ce, 1, "row svelte-1hh0fwb", null, Oe, { moved: e(se) }), L(Ke, qe()), me(Le, "min", rt()), me(Le, "max", e(de)), me(Le, "step", bt()), me(Le, "aria-label", qe()), wr(Le, e(i)[ze()]), me(Ne, "min", rt()), me(Ne, "max", e(de)), me(Ne, "step", bt()), me(Ne, "aria-label", `${qe() ?? ""} value`), wr(Ne, e(i)[ze()]);
            }), X("input", Le, (mt) => w({ [ze()]: Number(mt.currentTarget.value) })), X("input", Ne, (mt) => w({ [ze()]: Number(mt.currentTarget.value) })), _($e, Ce);
          }), N(() => {
            L(ct, e(Te).title), L(ot, e(Te).note);
          }), _(Ae, Ye);
        });
        var ae = v(j, 2), le = f(ae), we = v(ae, 2), pe = f(we), Q = v(we, 2);
        Mt(Q, 17, () => Oh, Ha, (Ae, Te) => {
          const Ye = /* @__PURE__ */ U(() => g(e(Te))), Qe = /* @__PURE__ */ U(() => e(i)[e(Ye)]), ct = /* @__PURE__ */ U(() => e(Te).base[e(Ye)]);
          var De = n2(), ot = f(De), Ie = f(ot), $e = v(Ie), _e = f($e), xe = v(ot, 2), ze = f(xe), qe = v(xe, 2);
          Mt(qe, 17, () => o, Ha, (se, de) => {
            var Ce = /* @__PURE__ */ U(() => gs(e(de), 3));
            let Oe = () => e(Ce)[0], ye = () => e(Ce)[1], Ke = () => e(Ce)[2];
            const Le = /* @__PURE__ */ U(() => e(Qe)[Oe()] !== e(ct)[Oe()]);
            var Ne = t2();
            let it;
            var mt = f(Ne), St = f(mt), ft = v(mt, 2), $ = v(ft, 2), ke = v($, 2);
            He(ke, ye, () => e(Le), () => () => w({
              [e(Ye)]: { ...e(Qe), [Oe()]: e(ct)[Oe()] }
            })), N(() => {
              it = Xe(Ne, 1, "row svelte-1hh0fwb", null, it, { moved: e(Le) }), L(St, ye()), me(ft, "max", Ke()), me(ft, "step", Ke() === 1 ? 0.01 : 1), me(ft, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${ye() ?? ""}`), wr(ft, e(Qe)[Oe()]), me($, "max", Ke()), me($, "step", Ke() === 1 ? 0.01 : 1), me($, "aria-label", `${e(d) ?? ""} ${s[e(Te).dark].title ?? ""} ${ye() ?? ""} value`), wr($, e(Qe)[Oe()]);
            }), X("input", ft, (We) => w({
              [e(Ye)]: {
                ...e(Qe),
                [Oe()]: Number(We.currentTarget.value)
              }
            })), X("input", $, (We) => w({
              [e(Ye)]: {
                ...e(Qe),
                [Oe()]: Number(We.currentTarget.value)
              }
            })), _(se, Ne);
          });
          var rt = v(qe, 2);
          let at;
          var bt = f(rt);
          N(
            (se, de) => {
              L(Ie, `${s[e(Te).dark].title ?? ""} `), L(_e, e(d)), L(ze, s[e(Te).dark].note), at = Wt(rt, "", at, se), L(bt, de);
            },
            [
              () => ({ background: k(e(Qe)) }),
              () => k(e(Qe))
            ]
          ), _(Ae, De);
        });
        var W = v(Q, 2), G = v(f(W), 4);
        let Ze;
        var ee = f(G), F = f(ee), ie = v(ee, 2);
        He(ie, () => "Blur at the edge", () => e(i).blurEdge !== ls.blurEdge, () => () => M("blurEdge"));
        var te = v(W, 2), re = v(f(te), 4);
        Mt(re, 21, () => l, Ha, (Ae, Te) => {
          var Ye = /* @__PURE__ */ U(() => gs(e(Te), 2));
          let Qe = () => e(Ye)[0], ct = () => e(Ye)[1];
          var De = a2(), ot = f(De), Ie = f(ot), $e = v(ot);
          N(() => {
            L(Ie, Qe()), L($e, ` — ${ct() ?? ""}`);
          }), _(Ae, De);
        });
        var ue = v(te, 2), ge = v(f(ue), 4), Re = f(ge), V = v(Re, 2), ve = v(V, 2), ne = f(ve), he = v(ge, 2);
        N(() => {
          L(le, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(pe, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Ze = Xe(G, 1, "row toggle svelte-1hh0fwb", null, Ze, { moved: e(i).blurEdge !== ls.blurEdge }), Sh(F, e(i).blurEdge), L(ne, e(c) ? "Copied" : "Copy"), wr(he, e(b));
        }), X("click", we, T), X("change", F, (Ae) => w({ blurEdge: Ae.currentTarget.checked })), X("click", Re, () => y(_r)), X("click", V, () => y(ls)), X("click", ve, R);
      }
      _(E, H);
    };
    Y(A, (E) => {
      e(u) && E(D);
    });
  }
  N(() => {
    P = Xe(B, 1, "tuner svelte-1hh0fwb", null, P, { folded: !e(u) }), me(I, "title", e(u) ? "Fold away" : "Open"), L(q, e(u) ? "–" : "+");
  }), Td("innerWidth", (E) => h(p, E, !0)), X("click", I, () => h(u, !e(u))), _(n, B), Ot();
}
Bt(["click", "input", "change"]);
function Gl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function l2(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function i2(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var c2 = /* @__PURE__ */ S('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), u2 = /* @__PURE__ */ S('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), d2 = /* @__PURE__ */ S('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q"> </button></main>'), f2 = /* @__PURE__ */ S('<button><span class="n svelte-1n46o8q"> </span> </button>'), v2 = /* @__PURE__ */ S("<h2> </h2>"), h2 = /* @__PURE__ */ S('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), g2 = /* @__PURE__ */ S('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), p2 = /* @__PURE__ */ S('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), m2 = /* @__PURE__ */ S('<div class="tablehead svelte-1n46o8q"><!></div>'), w2 = /* @__PURE__ */ S('<div class="muted pad svelte-1n46o8q">Loading…</div>'), _2 = /* @__PURE__ */ S("<!> <!> <!>", 1), b2 = /* @__PURE__ */ S('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), y2 = /* @__PURE__ */ S('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), x2 = /* @__PURE__ */ S(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), k2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), S2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), M2 = /* @__PURE__ */ S('<div class="empty svelte-1n46o8q"><!></div>'), T2 = /* @__PURE__ */ S('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), E2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), A2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), R2 = /* @__PURE__ */ S('<button class="svelte-1n46o8q">Add photos</button>'), P2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), z2 = /* @__PURE__ */ S('<div class="nothing svelte-1n46o8q"><!></div>'), O2 = /* @__PURE__ */ S('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function L2(n, t) {
  zt(t, !0);
  const a = location.pathname === "/tune", r = new T1("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ U(() => r.current ? pw : v0);
  let o = /* @__PURE__ */ J("grid"), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), u = /* @__PURE__ */ J(Ht([])), c = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set())), g = /* @__PURE__ */ J(null), m = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(null), y = /* @__PURE__ */ J(!1), M = /* @__PURE__ */ J(!1), T = /* @__PURE__ */ J(!1), R = /* @__PURE__ */ J(!1), B = /* @__PURE__ */ J(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ J(null), O = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(null), q = /* @__PURE__ */ J(0);
  function A() {
    const C = new URLSearchParams(location.search).get("person");
    return !C || !/^[1-9][0-9]*$/.test(C) ? {} : (history.replaceState(null, "", location.pathname), { person: [C] });
  }
  let D = /* @__PURE__ */ J(null), E = /* @__PURE__ */ J(Ht(A())), H = /* @__PURE__ */ J("newest");
  const j = /* @__PURE__ */ U(() => e(H) === "newest" || e(H) === "oldest");
  let ae = /* @__PURE__ */ J(Ht(
    V1()
    // how much each style counts in Best photos, remembered too
  ));
  const le = /* @__PURE__ */ U(() => e(D)?.mix?.sorts.includes(e(H)) ? e(D).mix.groups : null);
  let we = /* @__PURE__ */ J(Ht(
    Xg()
    // "above" their days, "beside" them, or "off"
  )), pe = /* @__PURE__ */ J(Ht(Sy())), Q = /* @__PURE__ */ J(Ht(
    Nm()
    // how large the photographs are drawn, remembered too
  )), W = /* @__PURE__ */ J(null), G = /* @__PURE__ */ J(null), ee = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), ie = /* @__PURE__ */ J(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const te = /* @__PURE__ */ U(() => e(ee) ? e(F) : e(G)), re = /* @__PURE__ */ U(() => e(ee) ? e(ie) : e(B)), ue = /* @__PURE__ */ U(() => e(o) === "grid" && !e(ee) && e(B).total === null ? e(O) : null);
  let ge = /* @__PURE__ */ J(null), Re = /* @__PURE__ */ J(!1), V = /* @__PURE__ */ J(Ht([])), ve = /* @__PURE__ */ J(null), ne = null;
  const he = /* @__PURE__ */ U(() => Nc[e(l)]), He = /* @__PURE__ */ U(() => e(he).table !== !1), Ze = /* @__PURE__ */ U(() => e(He) || e(he).tree === !0), Ae = /* @__PURE__ */ U(() => e(he).sheet !== !1 && (e(d) !== null || !e(Ze))), Te = /* @__PURE__ */ U(() => ({
    sort: e(H),
    ...e(le) && { mix: Fc(jc(e(ae), e(le))) },
    ...Object.fromEntries(Object.entries(e(E)).filter(([, C]) => C.length > 0))
  })), Ye = /* @__PURE__ */ U(() => ({ ...e(Te), ...Kl(e(pe)) })), Qe = /* @__PURE__ */ U(() => e(E).kind?.length ? { kind: e(E).kind } : {}), ct = /* @__PURE__ */ U(() => ({ sort: "oldest", day: e(ee)?.day, ...e(Qe) })), De = /* @__PURE__ */ U(() => ({ ...e(ct), ...Kl(e(pe)) })), ot = /* @__PURE__ */ U(() => e(pe).on ? "deck" : "plain"), Ie = /* @__PURE__ */ U(() => e(V).map((C) => C.key)), $e = /* @__PURE__ */ U(() => nb(e(V))), _e = /* @__PURE__ */ U(() => Rf(e(pe)));
  At(() => {
    e(_e), pn(() => {
      h(V, [], !0), e(
        I
        // it would bring back stacks that are gone
      )?.undo && h(I, null);
    });
  }), At(() => {
    e(Ye), pn(() => {
      h(ve, null);
    });
  });
  const xe = (C) => e(o) === "grid" ? `grid:${JSON.stringify(C)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, ze = /* @__PURE__ */ U(() => xe(e(Te))), qe = /* @__PURE__ */ U(() => xe(e(Ye))), rt = /* @__PURE__ */ U(() => e(he).rule === !1 || e(p).size === 0 ? [] : e(u).filter((C) => e(p).has(C.key)).map((C) => e(he).toRule(C, e(i))).filter((C) => C && Gd(e(m)?.rules ?? [], C) !== "exclude")), at = /* @__PURE__ */ U(() => (e(m)?.rules ?? []).filter((C) => C.decision === "exclude" && C.term?.column === "dir_under").map((C) => String(C.term.value).replace(/[\\/]+$/, "").toLowerCase())), bt = ug();
  function se(C, be = null) {
    const { text: je, again: pt, soon: It } = Nw(C, wn);
    if (wn && be && pt && e(o) === "grid" && !e(ee) && e(B).total === null) {
      const hn = String(C).includes("/api/") ? "Your photos did not load" : je;
      h(
        O,
        {
          text: hn,
          soon: It,
          retries: new Set(e(O)?.retries).add(be)
        },
        !0
      );
      return;
    }
    const dn = new Set(e(P)?.retries);
    be && pt && dn.add(be), h(P, { text: je, retries: dn }, !0);
  }
  function de() {
    const { retries: C } = e(P);
    h(P, null);
    for (const be of C) be();
  }
  function Ce() {
    for (const C of e(O).retries) C();
  }
  At(() => {
    if (!e(ue)?.soon) return;
    const C = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(C);
  });
  async function Oe(C, be = null) {
    try {
      return e(P)?.retries.size || h(P, null), await C();
    } catch (je) {
      return se(je, be), null;
    }
  }
  function ye(C, { undo: be = null } = {}) {
    h(I, { text: C, undo: be }, !0);
  }
  const Ke = () => e(te)?.refresh();
  async function Le(C) {
    const be = await C;
    return e(P)?.retries.has(Ke) && h(P, null), be;
  }
  function Ne({ error: C, ...be }) {
    return C && se(C, Ke), be;
  }
  const it = Id(
    () => {
      h(M, !0), Oe(async () => {
        const C = e(d), be = C?.at === "end" || C?.at === void 0 ? void 0 : 0, { stale: je, value: pt } = await bt(() => qt.counts(C, be));
        je || (h(m, pt, !0), h(k, C, !0));
      }).finally(() => {
        h(M, !1);
      });
    },
    220
  );
  async function mt() {
    h(b, "loading");
    const C = await Oe(() => qt.files());
    h(b, C, !0), h(y, !1), h(w, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function St(C = !1) {
    if (e(o) !== "triage" || !e(He)) {
      h(u, [], !0);
      return;
    }
    h(R, !0);
    const be = e(he).name === "source_folder" && e(i) ? { root: e(i) } : {};
    C && (be.live = "1");
    const je = await Oe(() => qt.screen(e(he).name, be));
    h(u, je?.rows ?? [], !0), h(R, !1);
  }
  let ft = !1;
  At(() => {
    e(l), e(o), pn(() => {
      h(c, null), h(d, null), h(i, null), yt(), e(o) === "triage" && (St(), it.now(), ft || (ft = !0, mt()));
    });
  }), At(() => {
    e(i), pn(() => {
      e(o) === "triage" && (yt(), St());
    });
  });
  async function $() {
    await Oe(
      async () => {
        h(D, await qt.facets(), !0);
      },
      $
    );
  }
  _n($), At(() => {
    if (!e(D)) return;
    const C = e(D).stacking?.levels ?? [];
    pn(() => {
      const be = My(e(pe), C);
      be !== e(pe) && h(pe, Su(be), !0);
    });
  });
  function ke(C, be) {
    h(E, { ...e(E), [C]: be }, !0);
  }
  function We(C) {
    if (e(he).sheet !== !1) {
      if (e(he).drill && !e(i)) {
        h(c, C.key, !0), h(
          d,
          {
            ...e(he).toRule(C, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), h(i, C.key, !0), it();
        return;
      }
      h(c, C.key, !0), h(
        d,
        {
          ...e(he).toRule(C, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), it();
    }
  }
  function st(C, be, je) {
    const pt = new Set(e(p)), It = !pt.has(C.key), dn = je && e(g) !== null ? e(u).findIndex((sn) => sn.key === e(g)) : -1, [hn, tn] = dn < 0 ? [be, be] : dn < be ? [dn, be] : [be, dn];
    for (let sn = hn; sn <= tn; sn++)
      It ? pt.add(e(u)[sn].key) : pt.delete(e(u)[sn].key);
    h(p, pt, !0), h(g, C.key, !0);
  }
  function yt() {
    h(p, /* @__PURE__ */ new Set(), !0), h(g, null);
  }
  function xt(C) {
    h(d, C, !0), h(
      c,
      null
      // it no longer corresponds to a row
    ), it();
  }
  function dt(C = !1) {
    h(d, null), h(c, null), C && h(i, null), it.now();
  }
  async function wt() {
    h(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Ri(q), await St(), it.now();
  }
  async function Be() {
    if (!e(d)) return;
    h(T, !0);
    const C = e(d).at === "end" ? void 0 : 0, be = await Oe(() => qt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(he).id} ${e(he).title}`
      },
      C
    ));
    h(T, !1), be && (h(d, null), h(c, null), await wt());
  }
  async function vt() {
    const C = e(rt);
    if (!C.length) {
      yt();
      return;
    }
    h(T, !0);
    for (const be of C)
      if (!await Oe(() => qt.addRule({
        column: be.column,
        op: be.op,
        value: be.value,
        decision: "exclude",
        note: `screen ${e(he).id} ${e(he).title}`
      }))) break;
    h(T, !1), yt(), h(d, null), h(c, null), await wt();
  }
  async function Dt(C) {
    if (!C || Ki(e(at), C)) return;
    h(T, !0);
    const be = await Oe(() => qt.addRule({
      column: "dir_under",
      op: "=",
      value: C,
      decision: "exclude",
      note: `screen ${e(he).id} ${e(he).title}`
    }));
    h(T, !1), be && await wt();
  }
  const Pt = (C) => Dt(Kd(C.p ?? "")), Tt = (C) => Dt(C.key);
  async function Vt(C) {
    h(T, !0), await Oe(() => qt.deleteRule(C.id)), h(T, !1), await wt();
  }
  async function an(C, be) {
    h(T, !0), await Oe(() => qt.moveRule(C.id, be)), h(T, !1), await wt();
  }
  async function Me() {
    await Oe(async () => {
      h(D, await qt.facets(), !0);
    });
  }
  async function Ee(C, be) {
    const je = await Oe(() => qt.override(C.s, be));
    return je ? (h(y, !0), it(), je.decision) : C.o ?? null;
  }
  let nt = /* @__PURE__ */ J(null);
  const Je = 15e3;
  let tt = !1;
  const ht = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Rt = wn && !tr && zw() && (ht || navigator.serviceWorker.controller) ? Ow({
    onState: (C) => h(nt, C, !0),
    onSaid: Ct,
    views: Ut
  }) : null;
  function Ut() {
    const C = Kl(e(pe)), be = (je) => ({
      sort: je,
      ...e(D)?.mix?.sorts.includes(je) && { mix: Fc(jc(e(ae), e(D).mix.groups)) }
    });
    return [
      () => ci("/api/facets"),
      ...[
        { ...be("newest"), ...C },
        { ...be("oldest"), ...C },
        { ...be("best"), ...C },
        ...e(pe).on ? [be("newest")] : []
      ].map((je) => (pt) => ci("/api/photos", Ft(je, pt)))
    ];
  }
  function Ct({ signedOut: C, released: be, changed: je }) {
    C ? location.replace("/login") : be && performance.now() < Je && !e(W) && !e(ge) && !e(Re) && !e(ee) && !window.scrollY ? location.reload() : je && (tt = !0, Yt());
  }
  async function Yt() {
    !tt || e(W) || (tt = !1, e(ee) && e(G)?.refresh(), e(te)?.refresh(), h(D, await qt.facets().catch(() => null) ?? e(D), !0));
  }
  At(() => {
    e(W) || pn(Yt);
  });
  let Lt = !1;
  At(() => {
    Lt || !Rt || !e(D) || e(B).total === null || (Lt = !0, Rt.start(ht).catch(() => {
    }));
  });
  async function kt() {
    if (tr) return location.assign("/accounts");
    const C = !!Rt?.halt();
    await Oe(() => qt.signOut(C)) === null && Rt?.resume();
  }
  const Ft = (C, be) => ({ limit: be ? 1e3 : 200, ...C, ...be || {} });
  async function un(C) {
    if (e(o) !== "grid") return qt.page(e(d), C);
    const be = e(qe), je = await Le(qt.photos(Ft(e(Ye), C)));
    return e(V).length && be === e(qe) && h(V, eb(e(V), je.photos.map(Es)), !0), je;
  }
  const Mn = (C) => C.m ?? [{ id: C.id, s: C.s, w: C.w, h: C.h }];
  function fn(C, be, je, pt = !1) {
    if (e(o) === "grid") {
      if (e(Re) && !e(ee)) {
        if (pt && e(ve) !== null) {
          const It = e(G)?.itemsBetween(e(ve), je) ?? [];
          h(V, Hl(e(V), It.map(Es), !En(C)), !0);
        } else
          h(V, eu(e(V), Es(C)), !0);
        h(ve, je, !0);
        return;
      }
      Nn(C, be, je);
      return;
    }
    Oe(() => qt.revealOrigin(C.id));
  }
  function Nn(C, be, je) {
    h(
      W,
      {
        name: C.k ?? null,
        frames: Mn(C),
        cover: C.id,
        origin: be && my(be),
        prints: be ? wy(be) : /* @__PURE__ */ new Map(),
        at: je,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const En = (C) => e(V).some((be) => be.key === ul(C));
  function Xt(C, be) {
    ne = {
      from: e(V),
      adding: C === null || !En(C)
    }, be !== null && h(ve, be, !0);
  }
  function gn(C) {
    h(V, Hl(ne.from, C.map(Es), ne.adding), !0);
  }
  function $t() {
    ne = null;
  }
  function Qt() {
    h(V, [], !0), h(ve, null);
  }
  function en() {
    const C = e(V);
    Qt(), !(C.length < 2) && ye("Selection cleared", {
      undo: () => {
        h(Re, !0), h(V, C, !0);
      }
    });
  }
  function ra(C, be) {
    h(Re, !0), h(V, eu(e(V), Es(C)), !0), h(ve, be, !0);
  }
  async function sa(C, be = !1) {
    const je = e(qe), { from: pt, items: It } = await e(G)?.dayAround(C) ?? { from: C, items: [] };
    !It.length || je !== e(qe) || (h(Re, !0), h(V, Hl(e(V), It.map(Es), be || !It.every(En)), !0), h(ve, pt, !0));
  }
  function kn(C, be) {
    e(Re) ? sa(be) : C && Et({ day: C }, be);
  }
  const da = /* @__PURE__ */ U(() => e(W) !== null && Gl(e(W).at, -1, e(re).count, e(re).exhausted) !== null), lr = /* @__PURE__ */ U(() => e(W) !== null && Gl(e(W).at, 1, e(re).count, e(re).exhausted) !== null), Jn = 120;
  let Ge = !1, ba = 0;
  async function Yr(C, be = !1) {
    const je = performance.now();
    if (!e(W) || Ge || be && je - ba < Jn) return;
    const pt = Gl(e(W).at, C, e(re).count, e(re).exhausted);
    if (pt !== null) {
      ba = je, Ge = !0;
      try {
        const It = await e(te)?.walkTo(pt);
        if (!It || !e(W)) return;
        Nn(It.item, It.tile, pt), e(W).still = !0;
      } finally {
        Ge = !1;
      }
    }
  }
  At(() => {
    const C = e(W)?.at;
    if (C === void 0 || wn && !e(W).still) return;
    const be = setTimeout(
      () => {
        for (const je of [C + 1, C - 1]) {
          const pt = je >= 0 && je < e(re).count ? e(te)?.tileAt(je)?.item : null;
          pt && !(wn && pt.m) && (new Image().src = Ys(pt.s));
        }
      },
      200
    );
    return () => clearTimeout(be);
  });
  async function Kr() {
    const C = e(W)?.at ?? null;
    h(W, null), await Ka(), C !== null && e(te)?.focusTile(C);
  }
  function Ar(C) {
    Oe(() => qt.revealPhoto(C.id));
  }
  let fa = /* @__PURE__ */ J(!1);
  const Gr = (C) => Rr(() => qt.fixStack(C));
  async function Rr(C) {
    if (e(fa)) return !1;
    h(fa, !0);
    try {
      return await Oe(async () => (await C(), !0)) ? (e(
        ee
        // hidden, so it waits until it is shown
      ) && e(G)?.refresh(), await e(te)?.refresh(), !0) : !1;
    } finally {
      h(fa, !1);
    }
  }
  async function ir(C, be) {
    const { frames: je, cover: pt, taken: It } = e(W), dn = C === "cover" ? Zw(je, be) : C === "remove" ? Qw(be) : $w(je, It);
    if (!await Gr(dn)) return;
    ye(C === "reset" && je.length === 1 ? "Put back in its stack" : Vr[C]);
    const hn = C === "remove" ? je.filter((sn) => sn.id !== be.id) : je, tn = C === "cover" ? be : hn.find((sn) => sn.id === pt) ?? hn[0];
    await ks(tn) && (e(W).taken = C === "remove" ? [...It, be.s] : C === "reset" ? [] : It);
  }
  async function ks(C) {
    if (!e(W)) return !1;
    const be = C ? await e(te)?.indexOf(C.id) ?? -1 : -1;
    if (!e(W)) return !1;
    if (be < 0)
      return h(W, null), !1;
    const { item: je, tile: pt } = e(te).tileAt(be);
    return Nn(je, pt, be), e(W).still = !0, !0;
  }
  const Vr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Xr = "out", cr = /* @__PURE__ */ U(() => e(E).kind?.includes(Xr) ?? !1);
  async function Jr(C, be) {
    if (!await Rr(() => qt.takeOut(C, be))) return !1;
    ye(`${gt(C.length)} ${C.length === 1 ? "photo" : "photos"} ${be ? "taken out" : "put back"}`, { undo: () => Jr(C, !be) }), await $();
    const je = e(D)?.dimensions.find((pt) => pt.name === "kind")?.options ?? [];
    return e(cr) && !je.some((pt) => pt.value === Xr) && ke("kind", []), !0;
  }
  async function $s() {
    await Jr(e(V).flatMap((C) => C.shas), !e(cr)) && Qt();
  }
  async function Zr(C) {
    const { frames: be, cover: je } = e(W);
    if (!await Jr([C.s], !e(cr))) return;
    const pt = be.filter((It) => It.id !== C.id);
    await ks(pt.find((It) => It.id === je) ?? pt[0]);
  }
  let Ga = /* @__PURE__ */ J([]), Ta = !1;
  const Qr = /* @__PURE__ */ U(() => l2(e(V).length ? e(Ga) : [], e(E)));
  At(() => {
    e(V), (!wn || hs) && pn(va);
  });
  async function va() {
    if (Ta) return;
    Ta = !0;
    let C = null;
    try {
      for (; C !== e(V); )
        C = e(V), h(Ga, C.length ? (await qt.whoIn(C.flatMap((be) => be.shas))).people : []);
    } catch {
      h(Ga, []);
    } finally {
      Ta = !1;
    }
  }
  async function Pr({ id: C, name: be }) {
    const je = e(V).flatMap((hn) => hn.shas);
    let pt;
    if (!await Rr(async () => pt = await qt.notIn(C, je))) return;
    Qt(), ye(`${be} taken off ${gt(pt.photos)} ${pt.photos === 1 ? "photo" : "photos"}`, { undo: () => $r(C, be, je, pt) }), await $();
    const It = e(D)?.dimensions.find((hn) => hn.name === "person")?.options ?? [], dn = i2(e(E), It.map((hn) => hn.value));
    dn && ke("person", dn);
  }
  async function $r(C, be, je, pt) {
    await Rr(() => qt.undoNotIn(pt.undo)) && (ye(`${be} put back`), await Oe(async () => {
      let It = !1;
      for (; ; ) {
        const { people: dn, matching: hn } = await qt.whoIn(je);
        if (!hn || dn.find((tn) => tn.id === C)?.photos >= pt.photos) break;
        It = !0, await new Promise((tn) => setTimeout(tn, 1e3));
      }
      It && await e(te)?.refresh();
    }), await $());
  }
  async function es() {
    const [C] = e(V)[0].ids, { photos: be } = e($e);
    if (!await Gr(Jw(e(V)))) return;
    Qt(), ye(`Stacked ${gt(be)} photos`);
    const je = await e(G)?.indexOf(C) ?? -1;
    je >= 0 && e(G).flash(je);
  }
  function rn(C, be, je, pt, It) {
    h(ge, { item: C, tile: be, at: je, x: pt, y: It }, !0);
  }
  function ja() {
    const C = e(ge)?.at ?? null;
    h(ge, null), C !== null && e(te)?.focusTile(C);
  }
  function ta({ item: C, tile: be, at: je }) {
    return [
      {
        label: C.m?.length > 1 ? "Open stack" : "Open",
        run: () => Nn(C, be, je)
      },
      ...e(ee) ? [] : [
        {
          label: "Same day",
          run: () => Et({ photo: C.id }, je)
        }
      ],
      ...wn ? [] : [{ label: "Show in folder", run: () => Ar(C) }],
      ...e(ee) ? [] : [
        {
          label: En(C) ? "Deselect" : "Select",
          run: () => ra(C, je)
        }
      ],
      ...e(Re) && !e(ee) && e(j) && e(we) !== "off" ? [{ label: "Select whole day", run: () => sa(je, !0) }] : []
    ];
  }
  const Va = (C) => qt.day({ photo: C, ...e(Qe) }).catch(() => null), ce = (C) => location.pathname + (C ? `?day=${C}` : "");
  async function Fe(C, be) {
    const je = await Oe(() => qt.day({ ...C, ...e(Qe) }), be);
    return je && !je.day && ye("That photo has no date, so it is not in any day"), je?.day ? je : null;
  }
  let Ve = null;
  async function Et(C, be) {
    const je = await Fe(C, () => Et(C, be));
    if (!je || e(ee)) return;
    const pt = C.photo ?? null;
    h(W, null), Ve = be, e(
      G
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: pt, entered: !0 }, "", ce(je.day)), h(ee, { ...je, photo: pt }, !0);
  }
  async function jt(C) {
    const be = await Fe({ day: C }, () => jt(C));
    !be || !e(ee) || (history.replaceState({ ...history.state, photo: null }, "", ce(be.day)), h(ee, { ...be, photo: null }, !0));
  }
  function Jt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ce(null)), vn();
  }
  async function vn() {
    h(W, null), h(ge, null), e(ee) && (h(ee, null), await Ka(), Ve !== null && e(G)?.flash(Ve), Ve = null);
  }
  async function Hn() {
    const C = new URLSearchParams(location.search).get("day"), be = C ? await Fe({ day: C }, Hn) : null;
    if (!be) {
      vn();
      return;
    }
    h(W, null), h(ge, null), h(ee, { ...be, photo: history.state?.photo ?? null }, !0);
  }
  _n(Hn), At(() => {
    const C = e(ee)?.photo, be = e(F);
    !C || !be || pn(async () => {
      const je = await be.indexOf(C);
      je < 0 || e(ee)?.photo !== C || (await be.walkTo(je), be.flash(je));
    });
  });
  const ur = (C) => Le(qt.photos({ limit: 500, ...e(De), ...C || {} }));
  async function ts() {
    const { photos: C } = e($e);
    try {
      await navigator.clipboard.writeText(rb(
        {
          stacking: e(pe),
          sort: e(H),
          filters: e(E)
        },
        e(V)
      )), ye(`Copied the ${C === 1 ? "id" : "ids"} of ${gt(C)} ${C === 1 ? "photo" : "photos"}`);
    } catch {
      h(
        P,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ha(C) {
    C.key !== "Escape" || e(o) !== "grid" || e(W) || e(ge) || document.querySelector(".popover") || (e(ee) ? Jt() : e(V).length ? en() : h(Re, !1));
  }
  At(() => {
    document.title = e(ee) ? `${xr(e(ee).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var bn = O2();
  _t("popstate", mn, Hn), _t("keydown", mn, ha, !0);
  var Tn = Ue(bn);
  {
    var qn = (C) => {
      var be = d2(), je = f(be);
      {
        var pt = (tn) => {
          var sn = c2();
          _(tn, sn);
        }, It = (tn) => {
          var sn = u2(), Zn = Ue(sn), yn = f(Zn), Aa = v(Zn, 2);
          N(() => L(yn, e(ue).text)), X("click", Aa, Ce), _(tn, sn);
        };
        Y(je, (tn) => {
          e(ue).soon ? tn(pt) : tn(It, -1);
        });
      }
      var dn = v(je, 2), hn = f(dn);
      N(() => L(hn, tr ? "Stop viewing" : "Sign out")), X("click", dn, kt), _(C, be);
    }, dr = (C) => {
      var be = aa(), je = Ue(be);
      {
        let pt = /* @__PURE__ */ U(() => e(j) ? e(we) : null), It = /* @__PURE__ */ U(() => !wn && e(pe).on && e(V).length > 1 ? es : null), dn = /* @__PURE__ */ U(() => hs ? $s : null), hn = /* @__PURE__ */ U(() => wn ? kt : null), tn = /* @__PURE__ */ U(() => hs ? () => location.assign("/people") : null);
        fh(je, () => e(s), (sn, Zn) => {
          Zn(sn, {
            get facets() {
              return e(D);
            },
            get filters() {
              return e(E);
            },
            get sort() {
              return e(H);
            },
            get dates() {
              return e(pt);
            },
            get stacking() {
              return e(pe);
            },
            get total() {
              return e(re).total;
            },
            get tiles() {
              return e(re).tiles;
            },
            get stacked() {
              return e(re).stacked;
            },
            get loading() {
              return e(re).loading;
            },
            get day() {
              return e(ee);
            },
            onday: jt,
            onleaveday: Jt,
            get selecting() {
              return e(Re);
            },
            get selectedTally() {
              return e($e);
            },
            onfilter: ke,
            onsort: (yn) => h(H, yn, !0),
            get mixes() {
              return e(le);
            },
            get mix() {
              return e(ae);
            },
            onmix: (yn) => h(ae, X1(yn), !0),
            ondates: (yn) => h(we, Jg(yn), !0),
            onstack: (yn) => h(pe, Su(yn), !0),
            get size() {
              return e(Q);
            },
            onzoom: (yn) => h(Q, Im(yn), !0),
            onclear: () => h(E, {}, !0),
            onselecting: (yn) => {
              h(Re, yn, !0), yn || en();
            },
            oncopy: ts,
            get onstackthese() {
              return e(It);
            },
            get ontakeout() {
              return e(dn);
            },
            get seeingOut() {
              return e(cr);
            },
            get who() {
              return e(Qr);
            },
            onnot: Pr,
            get fixing() {
              return e(fa);
            },
            ondeselect: en,
            ontriage: () => h(o, "triage"),
            get onsignout() {
              return e(hn);
            },
            get onpeople() {
              return e(tn);
            },
            get keeping() {
              return e(nt);
            },
            onkeep: (yn) => Rt.keep(yn),
            onlookkeep: () => Rt.look(),
            onupdate: () => Rt.update()
          });
        });
      }
      _(C, be);
    };
    Y(Tn, (C) => {
      e(ue) ? C(qn) : e(o) === "grid" && C(dr, 1);
    });
  }
  var ns = v(Tn, 2);
  {
    var eo = (C) => {
      o2(C, {});
    };
    Y(ns, (C) => {
      a && C(eo);
    });
  }
  var zr = v(ns, 2);
  let Ea;
  var x = f(zr);
  {
    var z = (C) => {
      var be = b2(), je = f(be), pt = v(je, 4);
      Mt(pt, 21, () => Nc, Ha, (An, Un, Xa) => {
        var Sn = f2();
        let ga;
        var Fa = f(Sn), fr = f(Fa), Yn = v(Fa, 1, !0);
        N(() => {
          ga = Xe(Sn, 1, "nav svelte-1n46o8q", null, ga, { on: Xa === e(l) }), me(Sn, "aria-current", Xa === e(l) ? "page" : void 0), L(fr, e(Un).id), L(Yn, e(Un).title);
        }), X("click", Sn, () => h(l, Xa, !0)), _(An, Sn);
      });
      var It = v(pt, 2);
      {
        var dn = (An) => {
          var Un = v2(), Xa = f(Un);
          N(() => L(Xa, e(he).picker)), _(An, Un);
        };
        Y(It, (An) => {
          e(he).picker && An(dn);
        });
      }
      var hn = v(It, 2);
      {
        var tn = (An) => {
          var Un = _2(), Xa = Ue(Un);
          {
            var Sn = (Yn) => {
              var oa = m2(), la = f(oa);
              {
                var Ba = (Za) => {
                  var Qa = h2(), ia = Ue(Qa), $a = /* @__PURE__ */ U(() => dt.bind(null, !0)), ao = v(ia, 2), ro = f(ao);
                  N(() => L(ro, `in ${e(i) ?? ""}`)), X("click", ia, function(...so) {
                    e($a)?.apply(this, so);
                  }), _(Za, Qa);
                }, Ja = (Za) => {
                  var Qa = p2(), ia = Ue(Qa), $a = f(ia), ao = v(ia, 2);
                  {
                    var ro = (so) => {
                      var jf = g2();
                      _(so, jf);
                    };
                    Y(ao, (so) => {
                      e(u)[0]?.scope === "whole inventory" && so(ro);
                    });
                  }
                  N(() => L($a, e(he).relive)), X("click", ia, () => St(!0)), _(Za, Qa);
                };
                Y(la, (Za) => {
                  e(he).drill && e(i) ? Za(Ba) : Za(Ja, -1);
                });
              }
              _(Yn, oa);
            };
            Y(Xa, (Yn) => {
              (e(he).drill && e(i) || e(he).relive) && Yn(Sn);
            });
          }
          var ga = v(Xa, 2);
          {
            var Fa = (Yn) => {
              var oa = w2();
              _(Yn, oa);
            };
            Y(ga, (Yn) => {
              e(R) && Yn(Fa);
            });
          }
          var fr = v(ga, 2);
          {
            let Yn = /* @__PURE__ */ U(() => e(m)?.rules ?? []);
            Ny(fr, {
              get rows() {
                return e(u);
              },
              get screen() {
                return e(he);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(p);
              },
              get rules() {
                return e(Yn);
              },
              get picked() {
                return e(c);
              },
              onpick: We,
              oncheck: st
            });
          }
          _(An, Un);
        };
        Y(hn, (An) => {
          e(He) && An(tn);
        });
      }
      var sn = v(hn, 2);
      {
        var Zn = (An) => {
          Zy(An, {
            get root() {
              return Gs;
            },
            get version() {
              return e(q);
            },
            get excludedDirs() {
              return e(at);
            },
            get picked() {
              return e(c);
            },
            get busy() {
              return e(T);
            },
            onload: (Un) => Oe(() => qt.tree(Un)),
            onpick: We,
            onexclude: Tt
          });
        };
        Y(sn, (An) => {
          e(he).tree && An(Zn);
        });
      }
      var yn = v(sn, 2);
      {
        let An = /* @__PURE__ */ U(() => e(m)?.rules ?? []), Un = /* @__PURE__ */ U(() => e(m)?.unmatched ?? null);
        $_(yn, {
          get rules() {
            return e(An);
          },
          get unmatched() {
            return e(Un);
          },
          get busy() {
            return e(T);
          },
          ondelete: Vt,
          onmove: an
        });
      }
      var Aa = v(yn, 2);
      U_(Aa, { oncomplete: Me }), X("click", je, () => h(o, "grid")), _(C, be);
    };
    Y(x, (C) => {
      e(o) === "triage" && C(z);
    });
  }
  var K = v(x, 2), Z = f(K);
  {
    var fe = (C) => {
      var be = T2(), je = Ue(be), pt = f(je), It = v(je, 2), dn = f(It), hn = v(It, 2);
      z1(hn, {
        get counts() {
          return e(m);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(w);
        },
        get stale() {
          return e(y);
        },
        get busy() {
          return e(M);
        },
        onfiles: mt
      });
      var tn = v(hn, 2);
      {
        var sn = (Sn) => {
          L_(Sn, {});
        };
        Y(tn, (Sn) => {
          e(he).name === "dimensions" && Sn(sn);
        });
      }
      var Zn = v(tn, 2);
      {
        var yn = (Sn) => {
          var ga = y2(), Fa = f(ga), fr = f(Fa), Yn = v(Fa, 2), oa = f(Yn);
          {
            var la = (ia) => {
              var $a = cn("Already excluded.");
              _(ia, $a);
            }, Ba = (ia) => {
              var $a = cn();
              N(
                (ao, ro) => L($a, `Saves ${ao ?? ""} exclude ${e(rt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ro ?? ""}`),
                [
                  () => gt(e(rt).length),
                  () => e(rt).length < e(p).size ? ` ${gt(e(p).size - e(rt).length)} already excluded.` : ""
                ]
              ), _(ia, $a);
            };
            Y(oa, (ia) => {
              e(rt).length ? ia(Ba, -1) : ia(la);
            });
          }
          var Ja = v(Yn, 2), Za = f(Ja), Qa = v(Ja, 2);
          N(
            (ia, $a) => {
              L(fr, `${ia ?? ""} ticked`), Ja.disabled = e(T) || !e(rt).length, L(Za, $a), Qa.disabled = e(T);
            },
            [
              () => gt(e(p).size),
              () => e(T) ? "Saving…" : `Exclude ${gt(e(rt).length)}`
            ]
          ), X("click", Ja, vt), X("click", Qa, yt), _(Sn, ga);
        };
        Y(Zn, (Sn) => {
          e(p).size && Sn(yn);
        });
      }
      var Aa = v(Zn, 2);
      {
        let Sn = /* @__PURE__ */ U(() => e(k) === e(d) ? e(m) : null);
        V_(Aa, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(he);
          },
          get saving() {
            return e(T);
          },
          get counts() {
            return e(Sn);
          },
          get busy() {
            return e(M);
          },
          onedit: xt,
          onconfirm: Be,
          onclear: dt
        });
      }
      var An = v(Aa, 2);
      {
        var Un = (Sn) => {
          var ga = x2(), Fa = f(ga), fr = f(Fa);
          {
            var Yn = (la) => {
              var Ba = cn("No kept files match.");
              _(la, Ba);
            }, oa = (la) => {
              var Ba = cn();
              N((Ja) => L(Ba, `${Ja ?? ""} files${e(B).loading ? " · loading…" : ""}`), [() => gt(e(B).total ?? e(B).count)]), _(la, Ba);
            };
            Y(fr, (la) => {
              e(B).exhausted && !e(B).count ? la(Yn) : la(oa, -1);
            });
          }
          _(Sn, ga);
        }, Xa = (Sn) => {
          var ga = M2(), Fa = f(ga);
          {
            var fr = (oa) => {
              var la = k2();
              _(oa, la);
            }, Yn = (oa) => {
              var la = S2(), Ba = Ue(la), Ja = f(Ba), Za = v(Ba, 2), Qa = f(Za);
              N(() => {
                L(Ja, `${e(he).prompt ?? ""} on the left`), L(Qa, `Its files appear here${e(he).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(oa, la);
            };
            Y(Fa, (oa) => {
              e(he).sheet === !1 ? oa(fr) : oa(Yn, -1);
            });
          }
          _(Sn, ga);
        };
        Y(An, (Sn) => {
          e(Ae) ? Sn(Un) : Sn(Xa, -1);
        });
      }
      N(() => {
        L(pt, e(he).title), L(dn, e(he).blurb);
      }), _(C, be);
    };
    Y(Z, (C) => {
      e(o) === "triage" && C(fe);
    });
  }
  var Se = v(Z, 2);
  {
    var Pe = (C) => {
      var be = aa(), je = Ue(be);
      Us(je, () => e(o), (pt) => {
        {
          let It = /* @__PURE__ */ U(() => e(o) === "grid" ? e(_e) : ""), dn = /* @__PURE__ */ U(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), hn = /* @__PURE__ */ U(() => e(o) === "triage"), tn = /* @__PURE__ */ U(() => e(o) === "grid" && e(Re)), sn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(ot) : "plain"), Zn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(Q) : void 0), yn = /* @__PURE__ */ U(() => !e(ee)), Aa = /* @__PURE__ */ U(() => e(o) === "grid" && e(j) ? e(H) : null), An = /* @__PURE__ */ U(() => e(o) === "grid" ? rn : null);
          Cn(
            xu(pt, {
              get key() {
                return e(ze);
              },
              get grouped() {
                return e(It);
              },
              fetchPage: un,
              get total() {
                return e(dn);
              },
              get triage() {
                return e(hn);
              },
              get excludedDirs() {
                return e(at);
              },
              get selecting() {
                return e(tn);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(sn);
              },
              get tall() {
                return e(Zn);
              },
              get active() {
                return e(yn);
              },
              get dated() {
                return e(Aa);
              },
              get dates() {
                return e(we);
              },
              onDay: kn,
              get onMenu() {
                return e(An);
              },
              onActivate: fn,
              onOverride: Ee,
              onExcludeFolder: Pt,
              onSweepStart: Xt,
              onSweepMove: gn,
              onSweepEnd: $t,
              onState: (Un) => h(B, { ...e(B), ...Ne(Un) }, !0)
            }),
            (Un) => h(G, Un, !0),
            () => e(G)
          );
        }
      }), _(C, be);
    };
    Y(Se, (C) => {
      (e(Ae) || e(o) === "grid") && C(Pe);
    });
  }
  var et = v(Se, 2);
  {
    var ut = (C) => {
      var be = z2(), je = f(be);
      {
        var pt = (tn) => {
          var sn = E2(), Zn = v(Ue(sn), 2);
          X("click", Zn, Jt), _(tn, sn);
        }, It = (tn) => {
          var sn = A2(), Zn = v(Ue(sn), 2);
          X("click", Zn, () => h(E, {}, !0)), _(tn, sn);
        }, dn = /* @__PURE__ */ U(() => Object.values(e(E)).some((tn) => tn.length)), hn = (tn) => {
          var sn = P2(), Zn = v(Ue(sn), 2);
          {
            var yn = (Aa) => {
              var An = R2();
              X("click", An, () => location.assign("/add")), _(Aa, An);
            };
            Y(Zn, (Aa) => {
              wn || Aa(yn);
            });
          }
          _(tn, sn);
        };
        Y(je, (tn) => {
          e(ee) ? tn(pt) : e(dn) ? tn(It, 1) : tn(hn, -1);
        });
      }
      _(C, be);
    };
    Y(et, (C) => {
      e(o) === "grid" && e(re).total === 0 && !e(re).loading && C(ut);
    });
  }
  var lt = v(et, 2);
  {
    var Nt = (C) => {
      {
        let be = /* @__PURE__ */ U(() => JSON.stringify(e(ct)));
        Cn(
          xu(C, {
            get key() {
              return e(be);
            },
            get grouped() {
              return e(_e);
            },
            fetchPage: ur,
            get look() {
              return e(ot);
            },
            get tall() {
              return e(Q);
            },
            onMenu: rn,
            onActivate: fn,
            onState: (je) => h(ie, { ...e(ie), ...Ne(je) }, !0)
          }),
          (je) => h(F, je, !0),
          () => e(F)
        );
      }
    };
    Y(lt, (C) => {
      e(ee) && C(Nt);
    });
  }
  var on = v(zr, 2);
  {
    var ya = (C) => {
      {
        let be = /* @__PURE__ */ U(() => wn ? null : e(W).name), je = /* @__PURE__ */ U(() => e(ee) ? null : (dn) => Et({ photo: dn }, e(W).at)), pt = /* @__PURE__ */ U(() => wn ? null : Ar), It = /* @__PURE__ */ U(() => hs ? Zr : null);
        A_(C, {
          get frames() {
            return e(W).frames;
          },
          get cover() {
            return e(W).cover;
          },
          get origin() {
            return e(W).origin;
          },
          get prints() {
            return e(W).prints;
          },
          get name() {
            return e(be);
          },
          get still() {
            return e(W).still;
          },
          get fixing() {
            return e(fa);
          },
          onfix: ir,
          caption: Va,
          get onsameday() {
            return e(je);
          },
          get back() {
            return e(da);
          },
          get forward() {
            return e(lr);
          },
          onstep: Yr,
          get onreveal() {
            return e(pt);
          },
          get ontakeout() {
            return e(It);
          },
          get seeingOut() {
            return e(cr);
          },
          onclose: Kr
        });
      }
    };
    Y(on, (C) => {
      e(W) && C(ya);
    });
  }
  var xa = v(on, 2);
  {
    var ln = (C) => {
      {
        let be = /* @__PURE__ */ U(() => ta(e(ge)));
        Ui(C, {
          get x() {
            return e(ge).x;
          },
          get y() {
            return e(ge).y;
          },
          get items() {
            return e(be);
          },
          onclose: ja
        });
      }
    };
    Y(xa, (C) => {
      e(ge) && C(ln);
    });
  }
  var Wn = v(xa, 2);
  let to;
  var no = f(Wn);
  {
    var Nf = (C) => {
      {
        let be = /* @__PURE__ */ U(() => e(P)?.text), je = /* @__PURE__ */ U(() => e(P)?.retries.size ? { label: "Try again", run: de } : null);
        Mu(C, {
          error: !0,
          get text() {
            return e(be);
          },
          get action() {
            return e(je);
          },
          onclose: () => h(P, null)
        });
      }
    };
    Y(no, (C) => {
      e(P) && C(Nf);
    });
  }
  var If = v(no, 2);
  {
    var Df = (C) => {
      var be = aa(), je = Ue(be);
      Us(je, () => e(I), (pt) => {
        {
          let It = /* @__PURE__ */ U(() => e(I)?.text), dn = /* @__PURE__ */ U(() => e(I)?.undo ? { label: "Undo", run: e(I).undo } : null);
          Mu(pt, {
            get text() {
              return e(It);
            },
            get action() {
              return e(dn);
            },
            onclose: () => h(I, null)
          });
        }
      }), _(C, be);
    };
    Y(If, (C) => {
      e(I) && C(Df);
    });
  }
  N(() => {
    Ea = Xe(zr, 1, "shell", null, Ea, { bare: e(o) === "grid" }), to = Xe(Wn, 1, "status", null, to, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(W) || e(Re) && !e(ee))
    });
  }), _(n, bn), Ot();
}
Bt(["click"]);
const Ho = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Tu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function C2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Eu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function N2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const I2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Au = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var D2 = /* @__PURE__ */ S('<span class="svelte-g686va"> </span>'), j2 = /* @__PURE__ */ S('<button class="svelte-g686va"> <!></button>'), F2 = /* @__PURE__ */ S('<button class="svelte-g686va">Select</button>'), B2 = /* @__PURE__ */ S('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), H2 = /* @__PURE__ */ S('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), q2 = /* @__PURE__ */ S('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), W2 = /* @__PURE__ */ S('<p class="failed svelte-g686va" role="alert"> </p>'), U2 = /* @__PURE__ */ S('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Y2 = /* @__PURE__ */ S('<span class="told svelte-g686va">Hidden from Claude</span>'), K2 = /* @__PURE__ */ S('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), G2 = /* @__PURE__ */ S('<span class="none svelte-g686va"> </span>'), V2 = /* @__PURE__ */ S('<span class="badge svelte-g686va"> </span>'), X2 = /* @__PURE__ */ S("<button><!> <!></button>"), J2 = /* @__PURE__ */ S('<p class="svelte-g686va">Loading…</p>'), Z2 = /* @__PURE__ */ S('<p class="svelte-g686va"> </p>'), Q2 = /* @__PURE__ */ S('<strong class="svelte-g686va"> </strong>'), $2 = /* @__PURE__ */ S('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), ex = /* @__PURE__ */ S('<div class="foot svelte-g686va" role="status"><!></div>'), tx = /* @__PURE__ */ S('<img class="large svelte-g686va" alt=""/>'), nx = /* @__PURE__ */ S('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function ax(n, t) {
  zt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ J((() => {
    const _e = new URLSearchParams(location.search).get("list");
    return Ho.find((xe) => xe.list === _e) ?? Ho[0];
  })()), o = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), u = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), d = null, p = /* @__PURE__ */ J(null), g = 0, m = /* @__PURE__ */ J(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, b = /* @__PURE__ */ J(!1), w = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J([]), M = /* @__PURE__ */ J(""), T = /* @__PURE__ */ J(
    null
    // `{x, y, s}`
  );
  const R = /* @__PURE__ */ U(() => e(w) || e(s).list === "rules");
  async function B(_e = !1) {
    if (_e && (e(u) || !e(l))) return;
    const xe = _e ? g : ++g;
    h(u, !0), h(c, "");
    try {
      const ze = await qt.out({ list: e(s).list, ..._e ? e(l) : {} });
      if (xe !== g) return;
      h(o, _e ? [...e(o), ...ze.photos] : ze.photos), h(l, ze.next), ze.counts && h(i, ze.counts);
    } catch (ze) {
      xe === g && h(c, ze.message, !0);
    } finally {
      xe === g && h(u, !1);
    }
  }
  function P(_e) {
    history.replaceState(null, "", _e === Ho[0] ? "/out" : `/out?list=${_e.list}`), h(s, _e), h(o, []), h(l, null), d = null, h(y, []), E(), scrollTo(0, 0), B();
  }
  async function O(_e, xe) {
    E();
    const ze = _e.shiftKey ? d : null;
    if (e(R)) {
      h(y, C2(e(y), Tu(e(o), xe, ze))), d = xe;
      return;
    }
    const qe = ze === null ? !e(o)[xe].hidden : e(o)[ze].hidden, rt = Tu(e(o), xe, ze);
    d = xe;
    try {
      const at = await qt.hide(rt, qe);
      h(o, N2(e(o), at.photos, at.hidden)), h(i, { ...e(i), marked: at.marked }), h(c, "");
    } catch (at) {
      h(c, at.message, !0);
    }
  }
  async function I(_e) {
    try {
      await navigator.clipboard.writeText(_e.join(`
`)), h(M, _e.length === 1 ? "ID copied" : `${gt(_e.length)} IDs copied`, !0), setTimeout(() => h(M, ""), 2e3);
    } catch (xe) {
      h(c, xe.message, !0);
    }
  }
  function q(_e) {
    h(w, _e, !0), h(y, []), d = null;
  }
  function A() {
    h(b, !1), E();
  }
  function D(_e, xe) {
    if (_e.pointerType !== "mouse" || xe.hidden && !e(b) || !xe.th) return;
    const ze = _e.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const qe = ze.right + 540 < document.documentElement.clientWidth;
        h(m, {
          src: Eu(xe, { large: !0, show: e(b) }),
          x: qe ? ze.right + 10 : Math.max(10, ze.left - 530),
          y: Math.max(10, Math.min(ze.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function E() {
    clearTimeout(k), h(m, null);
  }
  _n(() => (document.title = "Triaged out", B(), E)), At(() => {
    if (e(o), !e(p) || !e(l)) return;
    const _e = new IntersectionObserver(([xe]) => xe.isIntersecting && B(!0), { rootMargin: "1200px" });
    return _e.observe(e(p)), () => _e.disconnect();
  });
  var H = nx();
  _t("scroll", mn, E), _t("blur", mn, A), _t("visibilitychange", Pi, () => document.hidden && A());
  var j = Ue(H);
  zo(j, { title: "Triaged out" });
  var ae = v(j, 2), le = f(ae), we = f(le);
  Mt(we, 17, () => Ho, (_e) => _e.list, (_e, xe) => {
    var ze = j2(), qe = f(ze), rt = v(qe);
    {
      var at = (bt) => {
        var se = D2(), de = f(se);
        N((Ce) => L(de, Ce), [() => gt(e(i)[e(xe).list])]), _(bt, se);
      };
      Y(rt, (bt) => {
        e(i) && bt(at);
      });
    }
    N(() => {
      me(ze, "aria-pressed", e(xe) === e(s)), L(qe, e(xe).title);
    }), X("click", ze, () => P(e(xe))), _(_e, ze);
  });
  var pe = v(we, 2), Q = f(pe);
  {
    var W = (_e) => {
      var xe = F2();
      N(() => me(xe, "aria-pressed", e(w))), X("click", xe, () => q(!e(w))), _(_e, xe);
    };
    Y(Q, (_e) => {
      e(s).list !== "rules" && _e(W);
    });
  }
  var G = v(Q, 2), ee = f(G), F = v(le, 2), ie = f(F), te = v(ie);
  {
    var re = (_e) => {
      var xe = cn();
      N((ze) => L(xe, `Another ${ze ?? ""} have no preview to show.`), [() => gt(e(i).no_preview)]), _(_e, xe);
    };
    Y(te, (_e) => {
      e(s).list === "rules" && e(i)?.no_preview && _e(re);
    });
  }
  var ue = v(F, 2);
  {
    var ge = (_e) => {
      var xe = B2();
      _(_e, xe);
    }, Re = (_e) => {
      var xe = H2();
      _(_e, xe);
    };
    Y(ue, (_e) => {
      e(R) ? _e(ge) : e(s).list === "picked" && _e(Re, 1);
    });
  }
  var V = v(ue, 2);
  {
    var ve = (_e) => {
      var xe = q2();
      _(_e, xe);
    };
    Y(V, (_e) => {
      e(b) && _e(ve);
    });
  }
  var ne = v(V, 2);
  {
    var he = (_e) => {
      var xe = W2(), ze = f(xe);
      N(() => L(ze, `That did not work: ${e(c) ?? ""}`)), _(_e, xe);
    };
    Y(ne, (_e) => {
      e(c) && _e(he);
    });
  }
  var He = v(ne, 2);
  Mt(He, 23, () => e(o), (_e) => _e.s, (_e, xe, ze) => {
    var qe = X2();
    let rt, at;
    var bt = f(qe);
    {
      var se = (Le) => {
        var Ne = U2(), it = v(f(Ne), 2);
        {
          var mt = (St) => {
            var ft = cn("Hidden from Claude");
            _(St, ft);
          };
          Y(it, (St) => {
            e(s).list !== "rules" && St(mt);
          });
        }
        _(Le, Ne);
      }, de = (Le) => {
        var Ne = K2(), it = Ue(Ne), mt = v(it, 2);
        {
          var St = (ft) => {
            var $ = Y2();
            _(ft, $);
          };
          Y(mt, (ft) => {
            e(xe).hidden && e(s).list !== "rules" && ft(St);
          });
        }
        N((ft) => me(it, "src", ft), [() => Eu(e(xe), { show: e(b) })]), _(Le, Ne);
      }, Ce = (Le) => {
        var Ne = G2(), it = f(Ne);
        N(() => L(it, e(xe).name ?? "No preview")), _(Le, Ne);
      };
      Y(bt, (Le) => {
        e(xe).hidden && !e(b) ? Le(se) : e(xe).th ? Le(de, 1) : Le(Ce, -1);
      });
    }
    var Oe = v(bt, 2);
    {
      var ye = (Le) => {
        var Ne = V2(), it = f(Ne);
        N((mt) => L(it, mt), [() => Au(e(xe))]), _(Le, Ne);
      }, Ke = /* @__PURE__ */ U(() => Au(e(xe)));
      Y(Oe, (Le) => {
        e(Ke) && Le(ye);
      });
    }
    N(
      (Le, Ne, it) => {
        rt = Xe(qe, 1, "photo svelte-g686va", null, rt, Le), me(qe, "aria-pressed", Ne), me(qe, "aria-label", `${e(xe).name ?? "Unnamed" ?? ""}${e(xe).hidden ? ", hidden from Claude" : ""}`), me(qe, "title", e(xe).name), at = Wt(qe, "", at, it);
      },
      [
        () => ({
          hidden: e(xe).hidden,
          selected: e(y).includes(e(xe).s)
        }),
        () => e(R) ? e(y).includes(e(xe).s) : e(xe).hidden,
        () => ({
          "--shape": I2(e(xe)),
          "background-image": e(xe).hidden && !e(b) && e(xe).th ? `url(${Yi(e(xe).th)})` : null
        })
      ]
    ), X("click", qe, (Le) => O(Le, e(ze))), _t("pointerenter", qe, (Le) => D(Le, e(xe))), _t("pointerleave", qe, E), X("contextmenu", qe, (Le) => {
      Le.preventDefault(), E(), h(T, { x: Le.clientX, y: Le.clientY, s: e(xe).s });
    }), _(_e, qe);
  });
  var Ze = v(He, 2);
  {
    var Ae = (_e) => {
      var xe = J2();
      _(_e, xe);
    }, Te = (_e) => {
      var xe = Z2(), ze = f(xe);
      N(() => L(ze, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(_e, xe);
    };
    Y(Ze, (_e) => {
      e(u) ? _e(Ae) : !e(o).length && !e(c) && _e(Te, 1);
    });
  }
  var Ye = v(Ze, 2);
  Cn(Ye, (_e) => h(p, _e), () => e(p));
  var Qe = v(ae, 2);
  {
    var ct = (_e) => {
      var xe = aa(), ze = Ue(xe);
      Us(ze, () => e(T), (qe) => {
        {
          let rt = /* @__PURE__ */ U(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((at) => () => I([at]))(e(T).s)
            }
          ]);
          Ui(qe, {
            get x() {
              return e(T).x;
            },
            get y() {
              return e(T).y;
            },
            get items() {
              return e(rt);
            },
            onclose: () => h(T, null)
          });
        }
      }), _(_e, xe);
    };
    Y(Qe, (_e) => {
      e(T) && _e(ct);
    });
  }
  var De = v(Qe, 2);
  {
    var ot = (_e) => {
      var xe = ex(), ze = f(xe);
      {
        var qe = (at) => {
          var bt = Q2(), se = f(bt);
          N(() => L(se, e(M))), _(at, bt);
        }, rt = (at) => {
          var bt = $2(), se = Ue(bt), de = f(se), Ce = v(se, 2), Oe = f(Ce), ye = v(Ce, 2);
          N(
            (Ke) => {
              L(de, `${Ke ?? ""} selected`), L(Oe, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => gt(e(y).length)]
          ), X("click", Ce, () => I(e(y))), X("click", ye, () => h(y, [])), _(at, bt);
        };
        Y(ze, (at) => {
          e(M) ? at(qe) : at(rt, -1);
        });
      }
      _(_e, xe);
    };
    Y(De, (_e) => {
      (e(y).length || e(M)) && _e(ot);
    });
  }
  var Ie = v(De, 2);
  {
    var $e = (_e) => {
      var xe = tx();
      let ze;
      N(() => {
        me(xe, "src", e(m).src), ze = Wt(xe, "", ze, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), _(_e, xe);
    };
    Y(Ie, (_e) => {
      e(m) && _e($e);
    });
  }
  N(() => {
    me(G, "aria-pressed", e(b)), L(ee, e(b) ? "Blur hidden photos" : "Show hidden photos"), L(ie, `${e(s).about ?? ""} `);
  }), X("click", G, () => e(b) ? A() : h(b, !0)), _(n, H), Ot();
}
Bt(["click", "contextmenu"]);
const rx = 0.2, Vl = 30, sx = 0.45, ox = 1.5, lx = 60, ix = 90, Ru = 0.45;
function cx(n, t) {
  const a = Math.min(t.w / n.w, t.h / n.h), [r, s] = [n.w * a, n.h * a];
  return { x: (t.w - r) / 2, y: (t.h - s) / 2, w: r, h: s };
}
function ux([n, t, a, r], s, o) {
  const l = (p, g, m) => {
    const k = Math.max(g * m * (1 + 2 * rx), Vl), b = (p + g / 2) * m - k / 2, w = Math.max(0, Math.min(b, m - Vl));
    return [w, Math.max(Vl, Math.min(b + k, m) - w)];
  }, [i, u] = l(n, a, s), [c, d] = l(t, r, o);
  return { x: i, y: c, w: u, h: d };
}
function dx([n, t, a, r], s, o, l) {
  const i = sx * Math.min(o.w / (a * s.w), o.h / (r * s.h)), u = Math.min(Math.max(i, ox), l), c = (d, p, g) => (0.5 - d - p / 2) * g * u;
  return Dr({ ...Sa, scale: u }, c(n, a, s.w), c(t, r, s.h), s, o);
}
function fx({ x: n, y: t }, a = { x: 0, y: 0 }) {
  return n ? Math.abs(n) > lx || Math.abs(a.x) > Ru && a.x * n > 0 ? n < 0 ? 1 : -1 : 0 : t > ix || t > 0 && a.y > Ru ? "close" : 0;
}
var vx = /* @__PURE__ */ S('<span class="svelte-1abu2n5"></span>');
function Lf(n, t) {
  zt(t, !0);
  let a = oe(t, "scale", 3, 1);
  const r = /* @__PURE__ */ U(() => ux(t.box, t.w, t.h));
  var s = vx();
  let o;
  N(() => o = Wt(s, "", o, {
    left: `${e(r).x ?? ""}px`,
    top: `${e(r).y ?? ""}px`,
    width: `${e(r).w ?? ""}px`,
    height: `${e(r).h ?? ""}px`,
    "--px": `${1 / a()}px`
  })), _(n, s), Ot();
}
var hx = /* @__PURE__ */ S('<div class="one svelte-1v0n1ex"><button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button> <button class="open svelte-1v0n1ex" tabindex="-1" title="See the whole photo" aria-label="See the whole photo"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1v0n1ex"><path d="M14 5h5v5M19 5l-6 6M10 19H5v-5M5 19l6-6"></path></svg></button></div>'), gx = /* @__PURE__ */ S('<div class="whole svelte-1v0n1ex"><img alt="" class="svelte-1v0n1ex"/> <!></div>'), px = /* @__PURE__ */ S("<div></div> <!>", 1);
function xi(n, t) {
  zt(t, !0);
  let a = oe(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = oe(t, "onpress", 3, () => {
  }), s = oe(t, "word", 3, "marked"), o = oe(t, "good", 3, !1);
  const l = 350, i = 380, u = 10;
  let c = /* @__PURE__ */ J(
    null
    // `{s, box, x, y}`
  ), d = /* @__PURE__ */ J(
    null
    // how large that is drawn
  ), p = 0, g = null, m = !1;
  function k(A, D) {
    if (A.pointerType !== "mouse") return;
    const E = A.currentTarget.getBoundingClientRect();
    clearTimeout(p), p = setTimeout(
      () => {
        const H = E.right + 340 < document.documentElement.clientWidth;
        h(d, null), h(
          c,
          {
            s: D.s,
            box: D.box,
            x: H ? E.right + 10 : E.left - 330,
            y: Math.max(10, Math.min(E.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function b() {
    clearTimeout(p), h(c, null);
  }
  function w(A, D) {
    m = !1, A.pointerType !== "mouse" && (clearTimeout(p), g = { x: A.clientX, y: A.clientY }, p = setTimeout(
      () => {
        g = null, m = !0, navigator.vibrate?.(12), t.onlook(D);
      },
      i
    ));
  }
  function y() {
    g && clearTimeout(p), g = null;
  }
  function M(A) {
    g && Math.hypot(A.clientX - g.x, A.clientY - g.y) > u && y();
  }
  function T(A) {
    m || r()(A), m = !1;
  }
  function R(A) {
    b(), t.onlook(A);
  }
  At(() => () => clearTimeout(p));
  var B = px();
  _t("scroll", mn, b);
  var P = Ue(B);
  let O;
  Mt(P, 23, () => t.faces, (A) => A.id, (A, D, E) => {
    var H = hx(), j = f(H);
    let ae;
    var le = f(j), we = v(j, 2);
    N(
      (pe, Q, W) => {
        me(H, "id", `face-${e(D).id ?? ""}`), ae = Xe(j, 1, "face svelte-1v0n1ex", null, ae, pe), me(j, "aria-pressed", Q), me(j, "aria-label", `Face ${e(E) + 1}${W ?? ""}`), me(le, "src", `/f/${e(D).id ?? ""}`);
      },
      [
        () => ({ marked: a().has(e(D).id) }),
        () => a().has(e(D).id),
        () => a().has(e(D).id) ? `, ${s()}` : ""
      ]
    ), X("click", j, () => T(e(D))), _t("pointerenter", j, (pe) => k(pe, e(D))), _t("pointerleave", j, (pe) => pe.pointerType === "mouse" && b()), X("pointerdown", j, (pe) => w(pe, e(D))), X("pointermove", j, M), X("pointerup", j, y), _t("pointercancel", j, y), X("contextmenu", j, (pe) => (g || m) && pe.preventDefault()), X("click", we, () => R(e(D))), _(A, H);
  });
  var I = v(P, 2);
  {
    var q = (A) => {
      var D = gx();
      let E;
      var H = f(D), j = v(H, 2);
      {
        var ae = (le) => {
          Lf(le, {
            get box() {
              return e(c).box;
            },
            get w() {
              return e(d).w;
            },
            get h() {
              return e(d).h;
            }
          });
        };
        Y(j, (le) => {
          e(d) && e(c).box && le(ae);
        });
      }
      N(
        (le) => {
          E = Wt(D, "", E, {
            left: `${e(c).x ?? ""}px`,
            top: `${e(c).y ?? ""}px`
          }), me(H, "src", le);
        },
        [() => Ir(e(c).s)]
      ), _t("load", H, ({ currentTarget: le }) => h(d, { w: le.width, h: le.height })), _(A, D);
    };
    Y(I, (A) => {
      e(c) && A(q);
    });
  }
  N(() => O = Xe(P, 1, "faces svelte-1v0n1ex", null, O, { good: o() })), _(n, B), Ot();
}
Bt([
  "click",
  "pointerdown",
  "pointermove",
  "pointerup",
  "contextmenu"
]);
const Pu = (n) => {
  var t = mx();
  _(n, t);
};
var mx = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-2pplgi"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg>'), wx = /* @__PURE__ */ S('<img class="over svelte-2pplgi" alt="" draggable="false"/>'), _x = /* @__PURE__ */ S('<img alt="" draggable="false"/> <!> <!>', 1), bx = /* @__PURE__ */ S('<div class="place svelte-2pplgi"><div class="photo svelte-2pplgi"><img alt="Everything around this face" draggable="false" class="svelte-2pplgi"/> <!></div></div>'), yx = /* @__PURE__ */ S('<div class="face svelte-2pplgi"><img alt="" draggable="false" class="svelte-2pplgi"/> <span class="svelte-2pplgi"> </span></div>'), xx = /* @__PURE__ */ S('<div class="face svelte-2pplgi"></div>'), kx = /* @__PURE__ */ S('<dialog tabindex="-1" class="svelte-2pplgi"><header class="svelte-2pplgi"><button class="round svelte-2pplgi" title="Close (Esc)" aria-label="Close"><!></button> <span aria-live="polite"> </span></header> <div class="middle svelte-2pplgi"><div><!></div> <button class="round turn svelte-2pplgi" title="Before (←)" aria-label="The one before"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-2pplgi"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <button class="round turn next svelte-2pplgi" title="Next (→)" aria-label="The next one"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-2pplgi"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-2pplgi"><div class="ask svelte-2pplgi"><button class="face svelte-2pplgi" aria-label="Go in to this face"><img alt="" draggable="false" class="svelte-2pplgi"/> <span class="svelte-2pplgi">This photo</span></button> <strong class="svelte-2pplgi"> </strong> <!></div> <div class="answers svelte-2pplgi"><button class="no svelte-2pplgi" title="No (N)"><!>No</button> <button class="yes svelte-2pplgi" title="Yes (Y)"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-2pplgi"><path d="M5 12.5l4.7 4.7L19 7.5"></path></svg>Yes</button></div></footer></dialog>');
function Cf(n, t) {
  zt(t, !0);
  let a = oe(t, "at", 3, 0), r = oe(t, "known", 3, null), s = oe(t, "said", 3, () => null);
  const o = 170, l = 200;
  let i = /* @__PURE__ */ J(Ht(pn(() => a()))), u = /* @__PURE__ */ J(
    1
    // which side the next one comes in from
  ), c = /* @__PURE__ */ J(
    /* @__PURE__ */ new Map()
    // given since this was opened
  ), d = /* @__PURE__ */ J(!1);
  const p = /* @__PURE__ */ U(() => t.faces[e(i)]), g = /* @__PURE__ */ U(() => e(c).get(e(p).id) ?? s()(e(p)));
  let m = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(0), b = /* @__PURE__ */ J(0), w = /* @__PURE__ */ J(
    null
    // its shape, `{w, h}`, once the small one is here
  ), y = /* @__PURE__ */ J(
    !1
    // the larger one is here
  ), M = /* @__PURE__ */ J(
    !1
    // the one at its own size is wanted
  ), T = /* @__PURE__ */ J(Sa), R = /* @__PURE__ */ J(
    { x: 0, y: 0 }
    // how far a finger has it from its place
  ), B = /* @__PURE__ */ J(!1);
  function P({ currentTarget: ye }) {
    ye.isConnected && h(w, { w: ye.naturalWidth, h: ye.naturalHeight });
  }
  const O = /* @__PURE__ */ U(() => ({ w: e(k), h: e(b) })), I = /* @__PURE__ */ U(() => e(w) && e(k) && e(b) ? cx(e(w), e(O)) : null), q = /* @__PURE__ */ U(() => e(I) ? Math.max(e(I).w, e(I).h) * devicePixelRatio : 0), A = /* @__PURE__ */ U(() => e(I) ? Mf(e(I), 0, devicePixelRatio) : 1), D = () => matchMedia("(prefers-reduced-motion: reduce)").matches, E = () => !wn || Sf(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  );
  At(() => {
    if (e(M) || e(T).scale <= 1 || !Cd(e(q) * e(T).scale)) return;
    const ye = setTimeout(() => h(M, !0), l);
    return () => clearTimeout(ye);
  }), At(() => {
    e(O), h(T, Sa);
  }), At(() => {
    const ye = t.faces[e(i) + e(u)];
    !e(y) || !ye || (new Image().src = Ir(ye.s), E() && (new Image().src = Ys(ye.s, e(q))));
  });
  let H = !1;
  function j() {
    H || (H = !0, t.onend(e(p)));
  }
  function ae(ye) {
    const Ke = e(i) + ye;
    return e(
      d
      // an answer goes on by itself
    ) || Ke < 0 || Ke >= t.faces.length ? !1 : (h(u, ye, !0), h(w, null), h(y, h(M, h(B, !1), !0), !0), h(T, Sa), h(R, { x: 0, y: 0 }), h(i, Ke), !0);
  }
  let le = 0;
  function we(ye) {
    e(d) || (h(c, new Map(e(c)).set(e(p).id, ye)), t.onsay(e(p), ye), h(d, !0), le = setTimeout(
      () => {
        h(d, !1), ae(1) || j();
      },
      o
    ));
  }
  let pe, Q = { x: 0, y: 0 };
  const W = ({ x: ye, y: Ke }) => ({ x: ye - Q.x, y: Ke - Q.y }), G = Af({
    onpinch(ye, Ke, Le, Ne) {
      e(I) && (h(R, { x: 0, y: 0 }), h(T, Dr(Jo(e(T), ye, W(Ke), e(I), e(O), e(A)), Le, Ne, e(I), e(O))));
    },
    onpan(ye, Ke) {
      e(I) && (e(T).scale > 1 ? h(T, Dr(e(T), ye, Ke, e(I), e(O))) : e(R).x || !e(R).y && Math.abs(ye) > Math.abs(Ke) ? h(R, { x: e(R).x + ye || 0.01, y: 0 }) : h(R, { x: 0, y: Math.max(0.01, e(R).y + Ke) }));
    },
    onthrow: (ye, Ke) => pe = { x: ye, y: Ke },
    ontap(ye, Ke) {
      !Ke || !e(I) || (h(B, !0), h(T, e(T).scale > 1 ? Sa : Jo(e(T), Tf, W(ye), e(I), e(O), e(A))));
    }
  });
  function ee(ye) {
    if (ye.button !== 0 || e(d)) return;
    const { left: Ke, top: Le } = e(m).getBoundingClientRect();
    Q = { x: Ke, y: Le }, e(m).setPointerCapture(ye.pointerId), h(B, !1), G.down(ye);
  }
  function F(ye) {
    pe = void 0, G.up(ye), ie(fx(e(R), pe));
  }
  function ie(ye) {
    if (!(!e(R).x && !e(R).y)) {
      if (ye === "close") return j();
      ye && ae(ye) || (h(B, !0), h(R, { x: 0, y: 0 }));
    }
  }
  function te(ye) {
    if (ye.preventDefault(), !e(I)) return;
    const { left: Ke, top: Le } = e(m).getBoundingClientRect();
    h(B, !1), h(T, Jo(e(T), Ef(ye), { x: ye.clientX - Ke, y: ye.clientY - Le }, e(I), e(O), e(A)));
  }
  function re() {
    e(I) && (h(B, !0), h(T, e(T).scale > 1 ? Sa : dx(e(p).box, e(I), e(O), e(A))));
  }
  function ue(ye) {
    if (ye.altKey || ye.ctrlKey || ye.metaKey || ye.repeat && !ye.key.startsWith("Arrow")) return;
    const Ke = ye.key.toLowerCase();
    if (Ke === "arrowleft") ae(-1);
    else if (Ke === "arrowright") ae(1);
    else if (Ke === "y") we(!0);
    else if (Ke === "n") we(!1);
    else return;
    ye.preventDefault();
  }
  let ge = !1;
  function Re(ye) {
    ge || ye.detail === 0 || (ye.preventDefault(), ye.stopPropagation());
  }
  let V = /* @__PURE__ */ J(null);
  _n(() => {
    e(V).showModal(), e(V).focus();
    const ye = Wr(j);
    return () => {
      clearTimeout(le), ye();
    };
  });
  var ve = kx();
  _t("keydown", mn, ue);
  var ne = f(ve), he = f(ne), He = f(he);
  Pu(He);
  var Ze = v(he, 2), Ae = f(Ze), Te = v(ne, 2), Ye = f(Te);
  let Qe;
  var ct = f(Ye);
  Us(ct, () => e(p).id, (ye) => {
    var Ke = bx(), Le = f(Ke);
    let Ne;
    var it = f(Le), mt = v(it, 2);
    {
      var St = (ft) => {
        var $ = _x(), ke = Ue($);
        let We;
        var st = v(ke, 2);
        {
          var yt = (wt) => {
            var Be = wx();
            N((vt) => me(Be, "src", vt), [() => Nd(e(p).s)]), _t("load", Be, ({ currentTarget: vt }) => vt.classList.add("here")), _(wt, Be);
          };
          Y(st, (wt) => {
            e(M) && wt(yt);
          });
        }
        var xt = v(st, 2);
        {
          var dt = (wt) => {
            Lf(wt, {
              get box() {
                return e(p).box;
              },
              get w() {
                return e(I).w;
              },
              get h() {
                return e(I).h;
              },
              get scale() {
                return e(T).scale;
              }
            });
          };
          Y(xt, (wt) => {
            e(p).box && wt(dt);
          });
        }
        N(
          (wt) => {
            We = Xe(ke, 1, "over svelte-2pplgi", null, We, { here: e(y) }), me(ke, "src", wt);
          },
          [() => Ys(e(p).s, e(q))]
        ), _t("load", ke, ({ currentTarget: wt }) => wt.isConnected && h(y, !0)), _(ft, $);
      };
      Y(mt, (ft) => {
        e(I) && ft(St);
      });
    }
    N(
      (ft) => {
        Ne = Wt(Le, "", Ne, {
          left: `${e(I)?.x ?? 0 ?? ""}px`,
          top: `${e(I)?.y ?? 0 ?? ""}px`,
          width: `${e(I)?.w ?? 0 ?? ""}px`,
          height: `${e(I)?.h ?? 0 ?? ""}px`,
          transform: `translate(${e(T).x + e(R).x}px, ${e(T).y + e(R).y}px) scale(${e(T).scale ?? ""})`
        }), me(it, "src", ft);
      },
      [() => Ir(e(p).s)]
    ), _t("load", it, P), _a(1, Ke, () => h0, () => ({ x: 56 * e(u), duration: D() ? 0 : 180 })), _(ye, Ke);
  }), Cn(Ye, (ye) => h(m, ye), () => e(m));
  var De = v(Ye, 2), ot = v(De, 2), Ie = v(Te, 2), $e = f(Ie), _e = f($e), xe = f(_e), ze = v(_e, 2), qe = f(ze), rt = v(ze, 2);
  {
    var at = (ye) => {
      var Ke = yx(), Le = f(Ke), Ne = v(Le, 2), it = f(Ne);
      N(() => {
        me(Le, "src", `/f/${r().id ?? ""}`), L(it, r().name);
      }), _(ye, Ke);
    }, bt = (ye) => {
      var Ke = xx();
      _(ye, Ke);
    };
    Y(rt, (ye) => {
      r() && r().id !== e(p).id ? ye(at) : ye(bt, -1);
    });
  }
  var se = v($e, 2), de = f(se), Ce = f(de);
  Pu(Ce);
  var Oe = v(de, 2);
  Cn(ve, (ye) => h(V, ye), () => e(V)), N(
    (ye, Ke, Le) => {
      me(ve, "aria-label", t.ask), L(Ae, `${ye ?? ""} of ${Ke ?? ""}`), Qe = Xe(Ye, 1, "stage svelte-2pplgi", null, Qe, Le), De.disabled = e(i) === 0, ot.disabled = e(i) === t.faces.length - 1, _e.disabled = !e(p).box, me(_e, "title", e(p).box ? "Go in to this face" : null), me(xe, "src", `/f/${e(p).id ?? ""}`), L(qe, t.ask), me(de, "aria-pressed", e(g) === !1), me(Oe, "aria-pressed", e(g) === !0);
    },
    [
      () => gt(e(i) + 1),
      () => gt(t.faces.length),
      () => ({ eased: e(B) && !D() })
    ]
  ), _t("pointerdown", ve, () => ge = !0, !0), _t("click", ve, Re, !0), _t("close", ve, j), _t("cancel", ve, (ye) => {
    ye.preventDefault(), e(T).scale > 1 ? re() : j();
  }), X("click", he, j), X("pointerdown", Ye, ee), X("pointermove", Ye, (ye) => G.move(ye)), X("pointerup", Ye, F), _t("pointercancel", Ye, (ye) => (G.cancel(ye), ie(0))), _t("wheel", Ye, te), sr(Ye, "clientWidth", (ye) => h(k, ye)), sr(Ye, "clientHeight", (ye) => h(b, ye)), X(
    "click",
    /** @type {any} */
    /** @type {any} */
    De,
    () => ae(-1)
  ), X("click", ot, () => ae(1)), X("click", _e, re), X("click", de, () => we(!1)), X("click", Oe, () => we(!0)), _(n, ve), Ot();
}
Bt(["click", "pointerdown", "pointermove", "pointerup"]);
var Sx = /* @__PURE__ */ S('<button title="See the whole photo" aria-label="See the whole photo" class="svelte-1ud09kg"><img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/></button>'), Mx = /* @__PURE__ */ S('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Tx = /* @__PURE__ */ S('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article> <!>', 1);
function zu(n, t) {
  zt(t, !0);
  let a = oe(t, "busy", 3, !1), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ J(Ht(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  )), l = /* @__PURE__ */ J(
    null
    // the one whose whole photograph is open
  );
  async function i() {
    try {
      h(s, (await qt.faces({ grp: t.group.grp })).faces, !0);
    } catch (j) {
      t.onfail(j);
    }
  }
  function u() {
    if (!e(s)) return i();
    h(s, null), h(o, /* @__PURE__ */ new Set(), !0);
  }
  async function c(j) {
    e(s) || await i(), h(l, e(s)?.find((ae) => ae.id === j) ?? null);
  }
  function d(j, ae) {
    e(o).has(j.id) === ae && h(o, cs(e(o), j.id), !0);
  }
  async function p(j) {
    h(l, null), await Ka(), jd(j);
  }
  function g(j) {
    j.preventDefault(), nr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(xg(e(r), t.group, e(s) ?? [], e(o)));
  }
  var m = Tx(), k = Ue(m), b = f(k);
  Mt(b, 20, () => t.group.faces.slice(0, 8), (j) => j, (j, ae) => {
    var le = Sx(), we = f(le);
    N(() => me(we, "src", `/f/${ae ?? ""}`)), X("click", le, () => c(ae)), _(j, le);
  });
  var w = v(b, 2), y = f(w), M = v(y, 2), T = v(w, 2), R = f(T), B = f(R), P = v(R, 2), O = f(P), I = v(P, 2), q = f(I), A = v(T, 2);
  {
    var D = (j) => {
      var ae = Mx(), le = f(ae), we = f(le), pe = v(le, 2);
      xi(pe, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (Q) => h(o, cs(e(o), Q.id), !0),
        onlook: (Q) => c(Q.id)
      }), N((Q) => L(we, Q), [
        () => e(o).size ? `${gt(e(o).size)} left out. The rest get the name.` : `Press any that are somebody else, then name the rest. ${Dd}`
      ]), _(j, ae);
    };
    Y(A, (j) => {
      e(s) && j(D);
    });
  }
  var E = v(k, 2);
  {
    var H = (j) => {
      const ae = /* @__PURE__ */ U(() => t.group.faces.find((le) => le !== e(l).id));
      {
        let le = /* @__PURE__ */ U(() => e(s).indexOf(e(l))), we = /* @__PURE__ */ U(() => t.group.animal ?? "person"), pe = /* @__PURE__ */ U(() => e(ae) ? { id: e(ae), name: "The others" } : null);
        Cf(j, {
          get faces() {
            return e(s);
          },
          get at() {
            return e(le);
          },
          get ask() {
            return `Is this the same ${e(we) ?? ""}?`;
          },
          get known() {
            return e(pe);
          },
          said: (Q) => e(o).has(Q.id) ? !1 : null,
          onsay: d,
          onend: p
        });
      }
    };
    Y(E, (j) => {
      e(l) && j(H);
    });
  }
  N(
    (j, ae) => {
      me(y, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), me(y, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), M.disabled = j, L(B, `${ae ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), me(P, "aria-expanded", e(s) !== null), L(O, e(s) ? "Hide them" : "See them all"), I.disabled = a(), L(q, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !nr(e(r)),
      () => gt(t.group.photos)
    ]
  ), _t("submit", w, g), ys(y, () => e(r), (j) => h(r, j)), X("click", P, u), X("click", I, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, m), Ot();
}
Bt(["click"]);
var Ex = /* @__PURE__ */ S('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Ax = /* @__PURE__ */ S('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Rx = /* @__PURE__ */ S('<p class="svelte-16n09hc">Loading…</p>'), Px = /* @__PURE__ */ S('<p class="svelte-16n09hc"> </p>'), Ou = /* @__PURE__ */ S('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), zx = /* @__PURE__ */ S('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), Lu = /* @__PURE__ */ S("<button> </button>"), Ox = /* @__PURE__ */ S('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <button>One by one</button> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Lx = /* @__PURE__ */ S('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Cx = /* @__PURE__ */ S('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Nx = /* @__PURE__ */ S('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!> <!>', 1);
function Ix(n, t) {
  zt(t, !0);
  let a = oe(t, "busy", 3, !1), r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ J(Ht(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(!1);
  At(() => {
    t.version;
    const F = t.person.id;
    let ie = !0;
    return qt.faces({ person: F }).then(
      (te) => {
        ie && (h(r, te.faces), h(s, te.wrong), h(o, Ac(e(o), e(r)), !0), h(l, Ac(e(l), e(s)), !0));
      },
      (te) => ie && t.onfail(te)
    ), () => ie = !1;
  });
  const d = /* @__PURE__ */ U(() => Sg(e(r) ?? [])), p = (F) => h(o, cs(e(o), F.id), !0);
  async function g(F) {
    await t.onanswer(F) && (h(o, /* @__PURE__ */ new Set(), !0), h(i, ""));
  }
  async function m(F) {
    F.preventDefault();
    const ie = nr(e(u));
    if (!ie || ie === t.person.name) return h(c, !1);
    const te = t.people.find((re) => re.id !== t.person.id && re.name.toLowerCase() === ie.toLowerCase());
    te && !confirm(`${te.name} is already here. Make ${t.person.name} and ${te.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ie }) && h(c, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = pn(() => t.person.id), w = (F, ie = !1) => t.onanswer({ action: "yes", person: b, faces: F }, ie);
  let y = /* @__PURE__ */ J(
    null
    // `{faces, at}`, as they were when it was opened
  ), M = /* @__PURE__ */ J(
    /* @__PURE__ */ new Set()
    // said there to be them, and not yet sent
  );
  function T(F, ie) {
    h(y, {
      faces: F,
      at: Math.max(0, ie ? F.indexOf(ie) : F.findIndex((te) => !e(o).has(te.id)))
    });
  }
  function R(F, ie) {
    const te = F.id, re = e(s).some((ge) => ge.id === te);
    e(o).has(te) !== (!ie && !re) && h(o, cs(e(o), te), !0), e(l).has(te) && h(l, cs(e(l), te), !0);
    const ue = ie && F.level !== "said";
    e(M).has(te) !== ue && h(M, cs(e(M), te));
  }
  async function B() {
    const F = [...e(M)];
    F.length && (h(M, /* @__PURE__ */ new Set()), await w(F, !0) || h(M, /* @__PURE__ */ new Set([
      ...e(M),
      ...F.filter((ie) => !e(o).has(ie))
    ])));
  }
  async function P(F) {
    h(y, null), B(), await Ka(), jd(F);
  }
  Ed(B);
  var O = Nx();
  _t("visibilitychange", Pi, () => document.hidden && B());
  var I = Ue(O), q = f(I);
  {
    var A = (F) => {
      var ie = Ex(), te = f(ie);
      pl(te, !0);
      var re = v(te, 2), ue = v(re, 2);
      N(() => re.disabled = a()), _t("submit", ie, m), ys(te, () => e(u), (ge) => h(u, ge)), X("click", ue, () => h(c, !1)), _(F, ie);
    }, D = (F) => {
      var ie = Ax(), te = Ue(ie), re = f(te), ue = v(te, 2), ge = f(ue), Re = v(ue, 2), V = v(Re, 2);
      N(
        (ve) => {
          L(re, t.person.name), L(ge, `See ${ve ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), V.disabled = a();
        },
        [() => gt(t.person.photos)]
      ), X("click", ue, () => location.assign(`/?person=${t.person.id}`)), X("click", Re, () => (h(u, t.person.name, !0), h(c, !0))), X("click", V, k), _(F, ie);
    };
    Y(q, (F) => {
      e(c) ? F(A) : F(D, -1);
    });
  }
  var E = v(I, 2);
  {
    var H = (F) => {
      var ie = Rx();
      _(F, ie);
    }, j = (F) => {
      var ie = Px(), te = f(ie);
      N(() => L(te, `No faces are ${t.person.name ?? ""}’s any more.`)), _(F, ie);
    }, ae = (F) => {
      var ie = zx(), te = Ue(ie), re = f(te);
      Mt(re, 17, () => e(d), (ve) => ve.level, (ve, ne) => {
        var he = Ou(), He = f(he), Ze = v(He), Ae = f(Ze);
        N(
          (Te) => {
            L(He, `${e(ne).title ?? ""} `), L(Ae, Te);
          },
          [() => gt(e(ne).faces.length)]
        ), X("click", he, () => document.getElementById(e(ne).level)?.scrollIntoView({ behavior: "smooth" })), _(ve, he);
      });
      var ue = v(re, 2);
      {
        var ge = (ve) => {
          var ne = Ou(), he = f(ne), He = v(he), Ze = f(He);
          N(
            (Ae) => {
              L(he, `Not ${t.person.name ?? ""} `), L(Ze, Ae);
            },
            [() => gt(e(s).length)]
          ), X("click", ne, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(ve, ne);
        };
        Y(ue, (ve) => {
          e(s).length && ve(ge);
        });
      }
      var Re = v(te, 2), V = f(Re);
      N(() => L(V, `Press the ones that are not ${t.person.name ?? ""}. ${Dd ?? ""}`)), _(F, ie);
    };
    Y(E, (F) => {
      e(r) === null ? F(H) : e(d).length ? F(ae, -1) : F(j, 1);
    });
  }
  var le = v(E, 2);
  Mt(le, 17, () => e(d), (F) => F.level, (F, ie) => {
    const te = /* @__PURE__ */ U(() => e(ie).faces.filter((Ae) => !e(o).has(Ae.id)).map((Ae) => Ae.id));
    var re = Ox(), ue = f(re), ge = f(ue), Re = f(ge), V = v(ge, 2), ve = v(V, 2);
    {
      var ne = (Ae) => {
        var Te = Lu(), Ye = f(Te);
        N(() => {
          Te.disabled = a() || !e(te).length, L(Ye, e(te).length < e(ie).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", Te, () => w(e(te))), _(Ae, Te);
      };
      Y(ve, (Ae) => {
        e(ie).level !== "said" && Ae(ne);
      });
    }
    var he = v(ue, 2), He = f(he), Ze = v(he, 2);
    xi(Ze, {
      get faces() {
        return e(ie).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: p,
      onlook: (Ae) => T(e(ie).faces, Ae)
    }), N(() => {
      me(re, "id", e(ie).level), L(Re, e(ie).title), L(He, e(ie).about);
    }), X("click", V, () => T(e(ie).faces)), _(F, re);
  });
  var we = v(le, 2);
  {
    var pe = (F) => {
      var ie = Lx(), te = f(ie), re = f(te), ue = f(re), ge = v(re, 2);
      {
        var Re = (he) => {
          var He = Lu(), Ze = f(He);
          N(
            (Ae) => {
              He.disabled = a(), L(Ze, `${Ae ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${gt(e(l).size)} are`
            ]
          ), X("click", He, () => w([...e(l)])), _(he, He);
        };
        Y(ge, (he) => {
          e(l).size && he(Re);
        });
      }
      var V = v(te, 2), ve = f(V), ne = v(V, 2);
      xi(ne, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (he) => h(l, cs(e(l), he.id), !0),
        onlook: (he) => T(e(s), he)
      }), N(() => {
        L(ue, `Not ${t.person.name ?? ""}`), L(ve, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(F, ie);
    };
    Y(we, (F) => {
      e(s).length && F(pe);
    });
  }
  var Q = v(we, 2);
  {
    var W = (F) => {
      {
        let ie = /* @__PURE__ */ U(() => t.person.face ? {
          id: t.person.face,
          name: t.person.name.split(" ")[0]
        } : null);
        Cf(F, {
          get faces() {
            return e(y).faces;
          },
          get at() {
            return e(y).at;
          },
          get ask() {
            return `Is this ${t.person.name ?? ""}?`;
          },
          get known() {
            return e(ie);
          },
          said: (te) => e(o).has(te.id) ? !1 : e(M).has(te.id) || te.level === "said" ? !0 : te.level ? null : e(l).has(te.id),
          onsay: R,
          onend: P
        });
      }
    };
    Y(Q, (F) => {
      e(y) && F(W);
    });
  }
  var G = v(Q, 2);
  {
    var ee = (F) => {
      var ie = Cx(), te = f(ie), re = f(te), ue = v(te, 2), ge = f(ue), Re = v(ue, 2), V = v(Re, 2), ve = v(V, 2);
      N(
        (ne, he) => {
          L(re, ne), ue.disabled = a(), L(ge, `Not ${t.person.name ?? ""}`), V.disabled = he;
        },
        [
          () => gt(e(o).size),
          () => a() || !nr(e(i))
        ]
      ), _t("submit", ie, (ne) => {
        ne.preventDefault(), nr(e(i)) && g({
          action: "name",
          name: nr(e(i)),
          faces: [...e(o)]
        });
      }), X("click", ue, () => g({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ys(Re, () => e(i), (ne) => h(i, ne)), X("click", ve, () => h(o, /* @__PURE__ */ new Set(), !0)), _(F, ie);
    };
    Y(G, (F) => {
      e(o).size && F(ee);
    });
  }
  _(n, O), Ot();
}
Bt(["click"]);
var Dx = /* @__PURE__ */ S("<option></option>"), jx = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert"> </p>'), Fx = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Bx = /* @__PURE__ */ S('<p class="svelte-1rro77u">Loading…</p>'), Hx = /* @__PURE__ */ S('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), qx = /* @__PURE__ */ S('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Wx = /* @__PURE__ */ S('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Ux = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Yx = /* @__PURE__ */ S('<span class="blank svelte-1rro77u"></span>'), Kx = /* @__PURE__ */ S('<span class="unsure svelte-1rro77u"> </span>'), Gx = /* @__PURE__ */ S('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Vx = /* @__PURE__ */ S('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Xx = /* @__PURE__ */ S('<div class="end svelte-1rro77u"><button> </button></div>'), Jx = /* @__PURE__ */ S('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Zx = /* @__PURE__ */ S("<button>Show more</button>"), Qx = /* @__PURE__ */ S("<button> </button>"), $x = /* @__PURE__ */ S('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), ek = /* @__PURE__ */ S('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function tk(n, t) {
  zt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(Ht(Number(new URLSearchParams(location.search).get("who")) || null)), u = /* @__PURE__ */ J(Ht(Ec)), c = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(!1);
  const p = /* @__PURE__ */ U(() => e(r)?.people.find((Q) => Q.id === e(i)) ?? null), g = /* @__PURE__ */ U(() => yg(e(r)?.groups ?? [])), m = /* @__PURE__ */ U(() => e(c) ? [...e(g).likely, ...e(g).others] : e(g).likely), k = (Q) => h(s, Q.message, !0);
  let b = Promise.resolve(!1), w = 0;
  async function y() {
    clearTimeout(w);
    try {
      h(r, await qt.people()), Ri(l);
    } catch (Q) {
      k(Q);
    }
    e(r)?.matching && (w = setTimeout(y, 1200));
  }
  function M(Q, W = !1) {
    return e(o) ? W ? b.then(() => M(Q, !0)) : Promise.resolve(!1) : b = T(Q);
  }
  async function T(Q) {
    h(o, !0), h(s, "");
    try {
      const { person: W } = await qt.name(Q);
      return await y(), Q.action === "rename" && R(W, !0), !0;
    } catch (W) {
      return k(W), !1;
    } finally {
      h(o, !1);
    }
  }
  function R(Q, W = !1) {
    const G = Q ? `/people?who=${Q}` : "/people";
    W ? history.replaceState(null, "", G) : history.pushState(null, "", G), h(i, Q, !0), scrollTo(0, 0);
  }
  _n(() => {
    y();
    const Q = ({ data: W }) => W.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", Q), () => {
      clearTimeout(w), navigator.serviceWorker?.removeEventListener("message", Q);
    };
  }), At(() => {
    document.title = e(p) ? `${e(p).name} · People` : "People";
  });
  var B = ek();
  _t("popstate", mn, () => h(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var P = Ue(B);
  zo(P, { title: "People" });
  var O = v(P, 2);
  Mt(O, 21, () => e(r)?.people ?? [], (Q) => Q.id, (Q, W) => {
    var G = Dx(), ee = {};
    N(() => {
      ee !== (ee = e(W).name) && (G.value = (G.__value = e(W).name) ?? "");
    }), _(Q, G);
  });
  var I = v(O, 2), q = f(I);
  {
    var A = (Q) => {
      var W = jx(), G = f(W);
      N(() => L(G, `That did not work: ${e(s) ?? ""}`)), _(Q, W);
    };
    Y(q, (Q) => {
      e(s) && Q(A);
    });
  }
  var D = v(q, 2);
  {
    var E = (Q) => {
      var W = Fx();
      _(Q, W);
    };
    Y(D, (Q) => {
      e(r)?.failed && Q(E);
    });
  }
  var H = v(D, 2);
  {
    var j = (Q) => {
      var W = aa(), G = Ue(W);
      {
        var ee = (F) => {
          var ie = Bx();
          _(F, ie);
        };
        Y(G, (F) => {
          e(s) || F(ee);
        });
      }
      _(Q, W);
    }, ae = (Q) => {
      var W = Hx();
      _(Q, W);
    }, le = (Q) => {
      var W = qx();
      _(Q, W);
    }, we = (Q) => {
      var W = Wx(), G = Ue(W), ee = v(G, 2);
      Us(ee, () => e(p).id, (F) => {
        Ix(F, {
          get person() {
            return e(p);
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
          onanswer: M,
          onfail: k
        });
      }), X("click", G, () => R(null)), _(Q, W);
    }, pe = (Q) => {
      var W = $x(), G = Ue(W);
      {
        var ee = (De) => {
          var ot = Vx();
          Mt(ot, 21, () => e(r).people, (Ie) => Ie.id, (Ie, $e) => {
            var _e = Gx(), xe = f(_e);
            {
              var ze = (Oe) => {
                var ye = Ux();
                N(() => me(ye, "src", `/f/${e($e).face ?? ""}`)), _(Oe, ye);
              }, qe = (Oe) => {
                var ye = Yx();
                _(Oe, ye);
              };
              Y(xe, (Oe) => {
                e($e).face ? Oe(ze) : Oe(qe, -1);
              });
            }
            var rt = v(xe, 2), at = f(rt), bt = v(rt, 2), se = f(bt), de = v(bt, 2);
            {
              var Ce = (Oe) => {
                var ye = Kx(), Ke = f(ye);
                N((Le) => L(Ke, `${Le ?? ""} to check`), [() => gt(e($e).unsure)]), _(Oe, ye);
              };
              Y(de, (Oe) => {
                e($e).unsure && Oe(Ce);
              });
            }
            N(
              (Oe) => {
                L(at, e($e).name), L(se, `${Oe ?? ""} ${e($e).photos === 1 ? "photo" : "photos"}`);
              },
              [() => gt(e($e).photos)]
            ), X("click", _e, () => R(e($e).id)), _(Ie, _e);
          }), _(De, ot);
        };
        Y(G, (De) => {
          e(r).people.length && De(ee);
        });
      }
      var F = v(G, 2);
      {
        var ie = (De) => {
          var ot = Jx(), Ie = v(f(ot), 4);
          Mt(Ie, 17, () => e(g).pets.slice(0, e(d) ? void 0 : a), (xe) => xe.grp, (xe, ze) => {
            zu(xe, {
              get group() {
                return e(ze);
              },
              get busy() {
                return e(o);
              },
              onanswer: M,
              onfail: k
            });
          });
          var $e = v(Ie, 2);
          {
            var _e = (xe) => {
              var ze = Xx(), qe = f(ze), rt = f(qe);
              N((at) => L(rt, `Show all ${at ?? ""}`), [() => gt(e(g).pets.length)]), X("click", qe, () => h(d, !0)), _(xe, ze);
            };
            Y($e, (xe) => {
              e(g).pets.length > a && !e(d) && xe(_e);
            });
          }
          _(De, ot);
        };
        Y(F, (De) => {
          e(g).pets.length && De(ie);
        });
      }
      var te = v(F, 2), re = f(te), ue = f(re), ge = v(re, 2), Re = f(ge);
      {
        var V = (De) => {
          var ot = cn("Finding more photos of the people you named…");
          _(De, ot);
        }, ve = (De) => {
          var ot = cn();
          N((Ie) => L(ot, `${Ie ?? ""} ${e(g).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => gt(e(g).likely.length)]), _(De, ot);
        }, ne = (De) => {
          var ot = cn("Everybody you seem to know has a name.");
          _(De, ot);
        };
        Y(Re, (De) => {
          e(r).matching ? De(V) : e(g).likely.length ? De(ve, 1) : De(ne, -1);
        });
      }
      var he = v(Re, 2);
      {
        var He = (De) => {
          var ot = cn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(De, ot);
        };
        Y(he, (De) => {
          wn && De(He);
        });
      }
      var Ze = v(ge, 2);
      Mt(Ze, 17, () => e(m).slice(0, e(u)), (De) => De.grp, (De, ot) => {
        zu(De, {
          get group() {
            return e(ot);
          },
          get busy() {
            return e(o);
          },
          onanswer: M,
          onfail: k
        });
      });
      var Ae = v(Ze, 2), Te = f(Ae);
      {
        var Ye = (De) => {
          var ot = Zx();
          X("click", ot, () => h(u, e(u) + Ec)), _(De, ot);
        };
        Y(Te, (De) => {
          e(m).length > e(u) && De(Ye);
        });
      }
      var Qe = v(Te, 2);
      {
        var ct = (De) => {
          var ot = Qx(), Ie = f(ot);
          N(($e) => L(Ie, `Include ${$e ?? ""} who look like strangers`), [() => gt(e(g).others.length)]), X("click", ot, () => h(c, !0)), _(De, ot);
        };
        Y(Qe, (De) => {
          e(g).others.length && !e(c) && De(ct);
        });
      }
      N(() => L(ue, e(r).people.length ? "Who else is here" : "Who is here")), _(Q, W);
    };
    Y(H, (Q) => {
      e(r) === null ? Q(j) : !e(r).ready && wn ? Q(ae, 1) : e(r).ready ? e(p) ? Q(we, 3) : Q(pe, -1) : Q(le, 2);
    });
  }
  _(n, B), Ot();
}
Bt(["click"]);
const nk = 6e4;
async function ak() {
  return (await fetch("/api/here", { cache: "no-store" }).catch(() => null))?.status === 401;
}
function rk(n) {
  return new Promise((t) => {
    const { port1: a, port2: r } = new MessageChannel();
    a.onmessage = t, setTimeout(t, 5e3), n.postMessage({ ask: "check" }, [r]);
  });
}
function sk() {
  async function n() {
    if (document.hidden || !navigator.onLine || !await ak()) return;
    const t = navigator.serviceWorker?.controller;
    t && await rk(t), location.replace("/login");
  }
  setInterval(n, nk), document.addEventListener("visibilitychange", n), window.addEventListener("online", n);
}
Gh();
Ii();
document.documentElement.dataset.hosted !== void 0 && sk();
const ok = { "/accounts": Hg, "/add": x1, "/people": tk, "/out": ax };
sh(ok[location.pathname] ?? L2, { target: document.getElementById("app") });
