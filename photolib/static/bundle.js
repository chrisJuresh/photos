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
    zi() && (e(a), Ao(() => (t === 0 && (r = gn(() => n(() => mo(a)))), t += 1, () => {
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
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), u = Ov(), c = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & Ma) === 0) {
      u();
      try {
        r([...l, ...w]);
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
    Promise.all(a.map((w) => /* @__PURE__ */ Lv(w))).then(d).catch((w) => Nr(w, i)).finally(p);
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
      Promise.resolve(n()).then(c.resolve, (w) => {
        w !== So && c.reject(w);
      }).finally(el);
    } catch (w) {
      c.reject(w), el();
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
        for (const w of i.values())
          w.reject(co);
      i.add(c), d.async_deriveds.set(u, c);
    }
    const g = (w, k = void 0) => {
      p?.(), i.delete(c), k !== co && (d.activate(), k ? (o.f |= Fr, Hs(o, k)) : ((o.f & Fr) !== 0 && (o.f ^= Fr), Hs(o, w)), d.deactivate());
    };
    c.promise.then(g, (w) => g(null, w || "unknown"));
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
function q(n) {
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
      for (const [g, [w, k]] of this.current) {
        if (p.current.has(g)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(g)[0]
          );
          if (t && w !== r)
            p.current.set(g, [w, k]);
          else
            continue;
        }
        a.push(g);
      }
      if (t)
        for (const [g, w] of this.async_deriveds) {
          const k = p.async_deriveds.get(g);
          k && w.promise.then(k.resolve).catch(k.reject);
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
              p.unskip_effect(g, (w) => {
                (w.f & (Ca | Cs)) !== 0 ? p.schedule(w) : p.#v([w]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var u of a)
            ed(u, o, l, i);
          i = /* @__PURE__ */ new Map();
          var c = [...p.current].filter(([g, w]) => {
            const k = this.current.get(g);
            return k ? k[0] !== w[0] || k[1] !== w[1] : !0;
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
function X(n, t) {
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
  var a = /* @__PURE__ */ new Map(), r = vl(n), s = /* @__PURE__ */ X(0), o = ws, l = (i) => {
    if (ws === o)
      return i();
    var u = nn, c = ws;
    Da(null), cc(o);
    var d = i();
    return Da(u), cc(c), d;
  };
  return r && a.set("length", /* @__PURE__ */ X(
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
          var p = /* @__PURE__ */ X(c.value);
          return a.set(u, p), p;
        }) : h(d, c.value, !0), !0;
      },
      deleteProperty(i, u) {
        var c = a.get(u);
        if (c === void 0) {
          if (u in i) {
            const d = l(() => /* @__PURE__ */ X(jn));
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
          var w = Ht(p ? i[u] : jn), k = /* @__PURE__ */ X(w);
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
            var g = d ? Ht(i[u]) : jn, w = /* @__PURE__ */ X(g);
            return w;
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
          for (var w = c; w < /** @type {Source<number>} */
          p.v; w += 1) {
            var k = a.get(w + "");
            k !== void 0 ? h(k, jn) : w in i && (k = l(() => /* @__PURE__ */ X(jn)), a.set(w + "", k));
          }
        if (p === void 0)
          (!g || jr(i, u)?.writable) && (p = l(() => /* @__PURE__ */ X(void 0)), h(p, Ht(c)), a.set(u, p));
        else {
          g = p.v !== jn;
          var b = l(() => Ht(c));
          h(p, b);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, u);
        if (m?.set && m.set.call(d, c), !g) {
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
var wn, Pi, sd, od, ld;
function qv() {
  if (wn === void 0) {
    wn = window, Pi = document, sd = /Firefox/.test(navigator.userAgent);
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
function We(n, t = !1) {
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
function Et(n) {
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
    var g = n.deps, w = Kt?.is_fork;
    if (ma !== null) {
      var k;
      if (w || yo(n, ka), g !== null && ka > 0)
        for (g.length = ka + ma.length, k = 0; k < ma.length; k++)
          g[ka + k] = ma[k];
      else
        n.deps = g = ma;
      if (zi() && (n.f & Na) !== 0)
        for (k = ka; k < g.length; k++)
          (g[k].reactions ??= []).push(n);
    } else !w && g !== null && ka < g.length && (yo(n, ka), g.length = ka);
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
function gn(n) {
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
function xt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = xd(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Eo(() => {
    t.removeEventListener(n, l, o);
  });
}
function G(n, t, a) {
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
      for (var g, w = []; o !== null && o !== t; ) {
        try {
          var k = o[uo]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (b) {
          g ? w.push(b) : g = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (g) {
        for (let b of w)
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
      (w) => {
        zt({});
        var k = (
          /** @type {ComponentContext} */
          ea
        );
        o && (k.c = o), s && (r.$$events = s), ri = l, u = n(w, r) || {}, ri = !0, Ot();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), g = (w) => {
      for (var k = 0; k < w.length; k++) {
        var b = w[k];
        if (!p.has(b)) {
          p.add(b);
          var m = eh(b);
          for (const T of [t, document]) {
            var y = Co.get(T);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Co.set(T, y));
            var M = y.get(b);
            M === void 0 ? (T.addEventListener(b, ai, { passive: m }), y.set(b, 1)) : y.set(b, M + 1);
          }
        }
      }
    };
    return g(hl(yd)), ni.add(g), () => {
      for (var w of p)
        for (const m of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Co.get(m)
          ), b = (
            /** @type {number} */
            k.get(w)
          );
          --b == 0 ? (m.removeEventListener(w, ai), k.delete(w), k.size === 0 && Co.delete(m)) : k.set(w, b);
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
function U(n, t, a = !1) {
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
function St(n, t, a, r, s, o = null) {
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
  }), g, w = /* @__PURE__ */ new Map(), k = !0;
  function b(T) {
    (M.effect.f & Ma) === 0 && (M.pending.delete(T), M.fallback = d, uh(M, g, l, t, r), d !== null && (g.length === 0 ? (d.f & er) === 0 ? nl(d) : (d.f ^= er, fo(d, null, l)) : ms(d, () => {
      d = null;
    })));
  }
  function m(T) {
    M.pending.delete(T);
  }
  var y = Zs(() => {
    g = /** @type {V[]} */
    e(p);
    for (var T = g.length, z = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Kt
    ), A = id(), R = 0; R < T; R += 1) {
      var W = g[R], H = r(W, R), P = k ? null : i.get(H);
      P ? (P.v && Hs(P.v, W), P.i && Hs(P.i, R), A && I.unskip_effect(P.e)) : (P = dh(
        i,
        k ? l : dc ??= yr(),
        W,
        H,
        R,
        s,
        t,
        a
      ), k || (P.e.f |= er), i.set(H, P)), z.add(H);
    }
    if (T === 0 && o && !d && (k ? d = Oa(() => o(l)) : (d = Oa(() => o(dc ??= yr())), d.f |= er)), T > z.size && Xf(), !k)
      if (w.set(I, z), A) {
        for (const [D, E] of i)
          z.has(D) || I.skip_effect(E.e);
        I.oncommit(b), I.ondiscard(m);
      } else
        b(I);
    e(p);
  }), M = { effect: y, items: i, pending: w, outrogroups: null, fallback: d };
  k = !1;
}
function oo(n) {
  for (; n !== null && (n.f & Ia) === 0; )
    n = n.next;
  return n;
}
function uh(n, t, a, r, s) {
  var o = (r & lv) !== 0, l = t.length, i = n.items, u = oo(n.effect.first), c, d = null, p, g = [], w = [], k, b, m, y;
  if (o)
    for (y = 0; y < l; y += 1)
      k = t[y], b = s(k, y), m = /** @type {EachItem} */
      i.get(b).e, (m.f & er) === 0 && (m.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < l; y += 1) {
    if (k = t[y], b = s(k, y), m = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const P of n.outrogroups)
        P.pending.delete(m), P.done.delete(m);
    if ((m.f & ua) !== 0 && (nl(m), o && (m.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & er) !== 0)
      if (m.f ^= er, m === u)
        fo(m, null, a);
      else {
        var M = d ? d.next : u;
        m === n.effect.last && (n.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Or(n, d, m), Or(n, m, M), fo(m, M, a), d = m, g = [], w = [], u = oo(d.next);
        continue;
      }
    if (m !== u) {
      if (c !== void 0 && c.has(m)) {
        if (g.length < w.length) {
          var T = w[0], z;
          d = T.prev;
          var I = g[0], A = g[g.length - 1];
          for (z = 0; z < g.length; z += 1)
            fo(g[z], T, a);
          for (z = 0; z < w.length; z += 1)
            c.delete(w[z]);
          Or(n, I.prev, A.next), Or(n, d, I), Or(n, A, T), u = T, d = A, y -= 1, g = [], w = [];
        } else
          c.delete(m), fo(m, u, a), Or(n, m.prev, m.next), Or(n, m, d === null ? n.effect.first : d.next), Or(n, d, m), d = m;
        continue;
      }
      for (g = [], w = []; u !== null && u !== m; )
        (c ??= /* @__PURE__ */ new Set()).add(u), w.push(u), u = oo(u.next);
      if (u === null)
        continue;
    }
    (m.f & er) === 0 && g.push(m), d = m, u = oo(m.next);
  }
  if (n.outrogroups !== null) {
    for (const P of n.outrogroups)
      P.pending.size === 0 && (si(n, hl(P.done)), n.outrogroups?.delete(P));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (u !== null || c !== void 0) {
    var R = [];
    if (c !== void 0)
      for (m of c)
        (m.f & ua) === 0 && R.push(m);
    for (; u !== null; )
      (u.f & ua) === 0 && u !== n.fallback && R.push(u), u = oo(u.next);
    var W = R.length;
    if (W > 0) {
      var H = (r & Bu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < W; y += 1)
          R[y].nodes?.a?.measure();
        for (y = 0; y < W; y += 1)
          R[y].nodes?.a?.fix();
      }
      ch(n, R, H);
    }
  }
  o && qa(() => {
    if (p !== void 0)
      for (m of p)
        m.nodes?.a?.apply();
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
          var w = n.getBoundingClientRect();
          if (o.left !== w.left || o.top !== w.top) {
            var k = `translate(${o.left - w.left}px, ${o.top - w.top}px)`;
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
  var s = (n & vv) !== 0, o = (n & hv) !== 0, l = s && o, i = (n & gv) !== 0, u = l ? "both" : s ? "in" : "out", c, d = t.inert, p = t.style.overflow, g, w;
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
        w?.abort(), w?.reset?.();
        return;
      }
      o || g?.abort(), g = al(
        t,
        k(),
        w,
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
      t.inert = !0, w = al(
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
      g?.abort(), w?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((m.nodes.t ??= []).push(b), s && ri) {
    var y = i;
    if (!y) {
      for (var M = (
        /** @type {Effect | null} */
        m.parent
      ); M && (M.f & Mr) !== 0; )
        for (; (M = M.parent) && (M.f & Ca) === 0; )
          ;
      y = !M || (M.f & xs) !== 0;
    }
    y && Js(() => {
      gn(() => b.in());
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
  var w = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var k = fc(d(0, 1));
    w.push(k, k);
  }
  var b = () => 1 - r, m = n.animate(w, { duration: c, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - y, T = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), z = [];
    if (T > 0) {
      var I = !1;
      if (d)
        for (var A = Math.ceil(T / 16.666666666666668), R = 0; R <= A; R += 1) {
          var W = y + M * g(R / A), H = fc(d(W, 1 - W));
          z.push(H), I ||= H.overflow === "hidden";
        }
      I && (n.style.overflow = "hidden"), b = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return y + M * g(P / T);
      }, p && hh(() => {
        if (m.playState !== "running") return !1;
        var P = b();
        return p(P, 1 - P), !0;
      });
    }
    m = n.animate(z, { duration: T, fill: "forwards" }), m.onfinish = () => {
      b = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = Zt);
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
    var r = gn(() => t(n, a?.()) || {});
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
function Ve(n, t, a, r, s, o) {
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
function ge(n, t, a, r) {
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
  gn(t) == null && n.value && (a(El(n) ? Al(n.value) : n.value), Kt !== null && r.add(Kt)), Ao(() => {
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
  gn(t) == null && a(n.checked), Ao(() => {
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
  Js(() => (gn(() => a(n[t])), r));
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
      l = i, i = [], gn(() => {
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
function ce(n, t, a, r) {
  var s = !0, o = (a & dv) !== 0, l = (a & fv) !== 0, i = (
    /** @type {V} */
    r
  ), u = !0, c = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (c ??= /* @__PURE__ */ bo(
    /** @type {() => V} */
    r
  ), e(c)) : (u && (u = !1, i = l ? gn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let p;
  if (o) {
    var g = Br in n || Du in n;
    p = jr(n, t)?.set ?? (g && t in n ? (z) => n[t] = z : void 0);
  }
  var w, k = !1;
  o ? [w, k] = Mv(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), p && (ev(), p(w)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (u = !0, z);
  }, (a & uv) === 0)
    return b;
  if (p) {
    var m = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, I) {
        return arguments.length > 0 ? ((!I || m || k) && p(I ? b() : z), z) : b();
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
    (function(z, I) {
      if (arguments.length > 0) {
        const A = I ? e(M) : o ? Ht(z) : z;
        return h(M, A), y = !0, i !== void 0 && (i = A), z;
      }
      return Tr && y || (T.f & Ma) !== 0 ? M.v : e(M);
    })
  );
}
function _n(n) {
  ea === null && Fu(), Et(() => {
    const t = gn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Ed(n) {
  ea === null && Fu(), _n(() => () => gn(n));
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
  for (let w = 0; w <= c; w++) {
    const k = w / c * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const p = [], g = (w, k, b, m) => {
    let y = Math.atan2(w, -k);
    y < 0 && (y += Math.PI * 2);
    let M = Math.atan2(m, b);
    M < 0 && (M += Math.PI * 2);
    const T = Pn(wc(M, a), 3);
    p.push(`rgba(255, 255, 255, ${T}) ${Pn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  g(0, -o, 0, 1);
  for (const [w, k, b] of Dh)
    for (let m = 0; m <= c; m++) {
      const [y, M] = d[b ? c - m : m];
      g(w * (i + y), k * (u + M), w * y ** (r - 1), -k * M ** (r - 1));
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
  const r = n / 2, s = t / 2, o = Kn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), u = Math.max(1.0001, a.refFactor), c = (g, w) => Fh(g - r, w - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let g = 0; g <= d; g++) {
    const w = 1 - g / d, k = Math.asin(Kn(w * w, 0, 1)), b = Math.asin(Kn(Math.sin(k) / u, 0, 1));
    p[g] = Math.tan(k - b) * i;
  }
  return (g, w) => {
    const k = Math.max(-c(g, w), Bh);
    if (k >= i) return null;
    const b = p[Math.round(k / i * d)];
    if (b === 0) return null;
    const m = 0.75, y = c(g + m, w) - c(g - m, w), M = c(g, w + m) - c(g, w - m), T = Math.hypot(y, M);
    if (T === 0) return null;
    const z = -b / T;
    return { dx: y * z, dy: M * z };
  };
}
function qh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), u = i.createImageData(s, o), c = u.data, d = s * o, p = new Float32Array(d), g = new Float32Array(d);
  let w = 0;
  for (let b = 0; b < o; b++)
    for (let m = 0; m < s; m++) {
      const y = r((m + 0.5) / a, (b + 0.5) / a);
      if (!y) continue;
      const M = b * s + m;
      p[M] = y.dx, g[M] = y.dy;
      const T = Math.hypot(y.dx, y.dy);
      T > w && (w = T);
    }
  const k = w > 0 ? 127 / w : 0;
  for (let b = 0; b < d; b++) {
    const m = b * 4;
    c[m] = 128 + Kn(Math.round(p[b] * k), -127, 127), c[m + 1] = 128 + Kn(Math.round(g[b] * k), -127, 127), c[m + 2] = 128, c[m + 3] = 255;
  }
  return i.putImageData(u, 0, 0), { url: l.toDataURL(), scale: w * 2 };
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
function Ln(n) {
  const t = `glass-refract-${++Uh}`, a = document.createElementNS(oi, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Yh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const u = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, d = "";
  const p = matchMedia("(pointer: coarse)").matches;
  function g() {
    n.style.setProperty("--glass-pre", La.blurEdge ? "" : d), n.style.setProperty("--glass-post", La.blurEdge ? d : "");
  }
  function w() {
    const I = getComputedStyle(n), A = I.borderTopLeftRadius, R = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...La,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : La.shapeRadius,
      shapeRoundness: R ? 2 ** R : La.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", jh(r, s, w()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = w(), A = qh(r, s, o, Hh(r, s, I)), R = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + Ol(A.scale * (1 + R), zl[0], "r") + Ol(A.scale, zl[1], "g") + Ol(A.scale * (1 - R), zl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, g();
    const W = getComputedStyle(n).backdropFilter.includes("url(");
    W || (d = "", g()), n.classList.toggle("bends", W), c = u.map((H) => La[H]).join(" ");
  }
  function m() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([I]) => {
    const A = I.borderBoxSize?.[0], R = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    R.w === r && R.h === s || (r = R.w, s = R.h, k(), m());
  });
  y.observe(n);
  let M = null;
  function T() {
    M?.removeEventListener("change", T), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", T), m();
  }
  T();
  const z = Ch(() => {
    k(), u.map((I) => La[I]).join(" ") !== c ? m() : g();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), y.disconnect(), M.removeEventListener("change", T), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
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
  let a = /* @__PURE__ */ X(Ht(Di()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Jh(), o = f(s), l = f(o);
  {
    var i = (c) => {
      var d = Vh();
      _(c, d);
    }, u = (c) => {
      var d = Xh();
      _(c, d);
    };
    U(l, (c) => {
      e(a) === "dark" ? c(i) : c(u, -1);
    });
  }
  N(() => {
    ge(s, "title", e(r)), ge(s, "aria-label", e(r));
  }), G("click", s, () => h(a, ji(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), Ot();
}
Bt(["click"]);
var Zh = /* @__PURE__ */ S('<h1 class="svelte-1i8pk67"> </h1>'), Qh = /* @__PURE__ */ S('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function zo(n, t) {
  zt(t, !0);
  let a = ce(t, "title", 3, "Add photos"), r = ce(t, "children", 3, void 0), s = ce(t, "wide", 3, !1), o = ce(t, "height", 15, 0);
  var l = Qh();
  let i;
  var u = f(l), c = f(u), d = f(c), p = v(c, 2), g = f(p);
  {
    var w = (y) => {
      var M = aa(), T = We(M);
      Po(T, r), _(y, M);
    }, k = (y) => {
      var M = Zh(), T = f(M);
      N(() => L(T, a())), _(y, M);
    };
    U(g, (y) => {
      r() ? y(w) : y(k, -1);
    });
  }
  var b = v(p, 2), m = f(b);
  ii(m, {}), On(u, (y) => Ln?.(y)), Js(() => sr(u, "clientHeight", o)), N(() => i = Ve(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), G("click", d, () => location.assign("/")), _(n, l), Ot();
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
const lg = (n = "") => /^\/as\/[0-9a-f]{16}(?=\/)/.exec(n)?.[0] ?? "", qr = lg(globalThis.location?.pathname), tr = globalThis.document?.documentElement?.dataset.as ?? "", Ns = [768, 1536], Od = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, hs = globalThis.document?.documentElement.dataset.hosted === "out", Fi = /* @__PURE__ */ new Set();
function ig(n = []) {
  for (const t of n) Fi.add(t);
}
const Bi = (n, t) => `/${n}/${t}.webp${Fi.has(t) ? "?hidden" : ""}`, Ir = (n, t = mn) => t ? `${qr}/p/384/${n}` : Bi("t", n), _c = (n, t = mn) => t ? `${qr}/p/160/${n}` : Bi("t", n), is = (n) => Ns.find((t) => n * Od <= t) ?? Ns[Ns.length - 1], Ys = (n, t = 1 / 0, a = mn) => a ? `${qr}/p/${is(t)}/${n}` : Bi(is(t) === Ns[0] ? "m" : "d", n), Ld = Ns[Ns.length - 1], Cd = (n) => n * Od > Ld, Nd = (n, t = mn) => t ? `${qr}/p/full/${n}` : `/x/${n}.avif${Fi.has(n) ? "?hidden" : ""}`;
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
function vt(n) {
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
  let a = ce(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ q(() => t.devices.filter((p) => !p.here)), o = /* @__PURE__ */ q(() => [
    ...t.devices.filter((p) => p.here),
    ...e(s)
  ]), l = (p) => new Date(p * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = aa(), u = We(i);
  {
    var c = (p) => {
      var g = _g(), w = We(g);
      St(w, 21, () => e(o), (m) => m.id, (m, y) => {
        var M = mg(), T = f(M), z = f(T), I = v(z), A = f(I), R = v(T, 2);
        {
          var W = (H) => {
            var P = pg();
            N(() => {
              P.disabled = a(), ge(P, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), G("click", P, () => t.onend(e(y))), _(H, P);
          };
          U(R, (H) => {
            e(y).here || H(W);
          });
        }
        N(
          (H, P) => {
            L(z, `${(e(y).device || "Unknown device") ?? ""} `), L(A, `${H ?? ""} · signed in ${P ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${hg(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), _(m, M);
      });
      var k = v(w, 2);
      {
        var b = (m) => {
          var y = wg(), M = f(y);
          N(() => {
            y.disabled = a(), L(M, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), G("click", y, function(...T) {
            t.onendall?.apply(this, T);
          }), _(m, y);
        };
        U(k, (m) => {
          e(s).length > 1 && m(b);
        });
      }
      _(p, g);
    }, d = (p) => {
      var g = bg();
      _(p, g);
    };
    U(u, (p) => {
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
  let a = ce(t, "account", 3, null), r = ce(t, "busy", 3, !1), s = ce(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ X(Ht(o?.name ?? "")), i = /* @__PURE__ */ X(Ht(o?.people.filter((V) => t.people.some((we) => we.id === V)) ?? [])), u = /* @__PURE__ */ X(Ht(o?.unsure ?? !1)), c = /* @__PURE__ */ X(Ht(o ? "" : kc())), d = /* @__PURE__ */ X(
    null
    // how many photographs that is: `{sure, all}`
  );
  const p = /* @__PURE__ */ q(() => e(i).join(",")), g = /* @__PURE__ */ q(() => e(c) !== "" && e(c).length < t.shortest), w = /* @__PURE__ */ q(() => nr(e(l)) && e(i).length && !e(g) && (o || e(c))), k = (V) => `${vt(V)} ${V === 1 ? "photo" : "photos"}`;
  Et(() => {
    const V = e(p);
    if (h(d, null), !V) return;
    let we = !0;
    return qt.accountPhotos(V).then(
      (re) => we && h(d, re),
      () => {
      }
      // the number is only not shown
    ), () => we = !1;
  });
  const b = (V) => h(
    i,
    e(i).includes(V) ? e(i).filter((we) => we !== V) : [...e(i), V],
    !0
  );
  function m(V) {
    V.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: nr(e(l)),
      people: e(i),
      unsure: e(u),
      ...e(c) && { password: e(c) }
    });
  }
  var y = Ag(), M = f(y), T = v(f(M), 2);
  pl(T, !o);
  var z = v(M, 2), I = v(f(z), 2);
  St(I, 21, () => t.people, (V) => V.id, (V, we) => {
    const re = /* @__PURE__ */ q(() => e(i).includes(e(we).id));
    var pe = Mg();
    let Ce;
    var Ne = f(pe), Pe = v(Ne), Me = f(Pe);
    N(
      (Ke) => {
        ge(pe, "aria-pressed", e(re)), Ce = Ve(pe, 1, "svelte-1wjmhws", null, Ce, { on: e(re) }), L(Ne, e(we).name), L(Me, Ke);
      },
      [
        () => vt(e(u) ? e(we).all : e(we).sure)
      ]
    ), G("click", pe, () => b(e(we).id)), _(V, pe);
  });
  var A = v(I, 2), R = f(A), W = v(R, 2), H = f(W), P = v(A, 2), D = f(P);
  {
    var E = (V) => {
      var we = cn("Choose one or more people. A photo is shown if any of them is in it.");
      _(V, we);
    }, F = (V) => {
      var we = Tg(), re = We(we), pe = v(re);
      N(
        (Ce) => {
          L(re, `They will see ${Ce ?? ""}. `), ge(pe, "href", `/?person=${e(p) ?? ""}`);
        },
        [
          () => k(e(u) ? e(d).all : e(d).sure)
        ]
      ), _(V, we);
    }, j = (V) => {
      var we = cn(" ");
      _(V, we);
    };
    U(D, (V) => {
      e(i).length ? e(d) ? V(F, 1) : V(j, -1) : V(E);
    });
  }
  var oe = v(z, 2), ue = f(oe), $ = f(ue), ne = v(ue, 2), me = f(ne), K = v(me, 2), Z = v(oe, 2);
  let se;
  var ee = f(Z), de = v(Z, 2);
  {
    var te = (V) => {
      var we = Eg(), re = f(we);
      N(() => L(re, s())), _(V, we);
    };
    U(de, (V) => {
      s() && V(te);
    });
  }
  var Q = v(de, 2), ie = f(Q), ve = f(ie), Ae = v(ie, 2);
  N(
    (V) => {
      L(H, `Include matches that are less sure${V ?? ""} `), L($, o ? "New password" : "Password"), ge(me, "placeholder", o ? "Unchanged" : ""), se = Ve(Z, 1, "svelte-1wjmhws", null, se, { failed: e(g) }), L(ee, `At least ${t.shortest ?? ""} characters${o && e(c) ? ". It signs them out everywhere, until they use the new one" : ""}.`), ie.disabled = !e(w) || r(), L(ve, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${vt(e(d).all - e(d).sure)} more` : ""
    ]
  ), xt("submit", y, m), ys(T, () => e(l), (V) => h(l, V)), Th(R, () => e(u), (V) => h(u, V)), ys(me, () => e(c), (V) => h(c, V)), G("click", K, () => h(c, kc(), !0)), G("click", Ae, function(...V) {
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
  const a = (E, F = Zt) => {
    var j = Pg(), oe = f(j);
    {
      var ue = ($) => {
        var ne = Rg(), me = f(ne);
        N(() => L(me, e(c).said)), _($, ne);
      };
      U(oe, ($) => {
        e(c)?.id === F() && $(ue);
      });
    }
    _(E, j);
  };
  let r = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(""), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X(null);
  const d = (E) => `${vt(E)} ${E === 1 ? "photo" : "photos"}`, p = location.origin;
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
    } catch (F) {
      return h(s, Mc(F, e(r).shortest), !0), !1;
    } finally {
      h(o, !1);
    }
  }
  async function w(E) {
    await g({ action: "save", ...E }) && (h(l, null), h(u, !1), h(i, E.password ? { name: E.name, password: E.password } : null), scrollTo(0, 0));
  }
  function k(E) {
    h(s, ""), h(c, null), h(i, null), h(l, E, !0);
  }
  async function b(E) {
    confirm(`Remove ${E.name}? They are signed out and their password stops working.`) && (h(i, null), h(c, null), await g({ action: "remove", id: E.id }));
  }
  async function m(E, F) {
    if (h(c, null), !await g({
      action: "sign-out",
      ...F ? { session: F.id } : E && { id: E.id }
    })) return;
    const j = F ? F.device || "The device" : E ? `${E.name}, on every device,` : "Every other device", oe = E ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    h(c, { id: E?.id ?? "", said: `${j} is signed out. ${oe}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(gg(p, e(i).password)), h(u, !0);
    } catch {
      h(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var M = Bg(), T = We(M);
  zo(T, { title: "Accounts" });
  var z = v(T, 2), I = f(z);
  {
    var A = (E) => {
      var F = zg(), j = f(F);
      N(() => L(j, e(s))), _(E, F);
    };
    U(I, (E) => {
      e(s) && !e(l) && E(A);
    });
  }
  var R = v(I, 2);
  {
    var W = (E) => {
      var F = Og(), j = f(F), oe = f(j), ue = v(j, 4), $ = v(f(ue), 2), ne = f($), me = v($, 4), K = f(me), Z = v(ue, 2), se = f(Z), ee = f(se), de = v(se, 2);
      N(() => {
        L(oe, `${e(i).name ?? ""} can sign in now`), L(ne, p), L(K, e(i).password), L(ee, e(u) ? "Copied" : "Copy both");
      }), G("click", se, y), G("click", de, () => h(i, null)), _(E, F);
    };
    U(R, (E) => {
      e(i) && E(W);
    });
  }
  var H = v(R, 2);
  {
    var P = (E) => {
      var F = aa(), j = We(F);
      {
        var oe = (ue) => {
          var $ = Lg();
          _(ue, $);
        };
        U(j, (ue) => {
          e(s) || ue(oe);
        });
      }
      _(E, F);
    }, D = (E) => {
      var F = Fg(), j = We(F);
      {
        var oe = (se) => {
          var ee = Cg();
          _(se, ee);
        }, ue = (se) => {
          var ee = Ig(), de = We(ee), te = v(f(de), 2);
          {
            var Q = (Ae) => {
              var V = Ng();
              G("click", V, () => k("new")), _(Ae, V);
            };
            U(te, (Ae) => {
              e(l) !== "new" && Ae(Q);
            });
          }
          var ie = v(de, 4);
          {
            var ve = (Ae) => {
              Rc(Ae, {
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
                onsave: w,
                oncancel: () => h(l, null)
              });
            };
            U(ie, (Ae) => {
              e(l) === "new" && Ae(ve);
            });
          }
          _(se, ee);
        };
        U(j, (se) => {
          e(r).people.length ? se(ue, -1) : se(oe);
        });
      }
      var $ = v(j, 2), ne = f($), me = v(f(ne), 2);
      Tc(me, {
        get devices() {
          return e(r).devices;
        },
        get busy() {
          return e(o);
        },
        onend: (se) => m(null, se),
        onendall: () => m(null, null)
      });
      var K = v(me, 2);
      a(K, () => "");
      var Z = v(ne, 2);
      St(Z, 17, () => e(r).accounts, (se) => se.id, (se, ee) => {
        var de = jg(), te = f(de);
        {
          var Q = (ve) => {
            Rc(ve, {
              get account() {
                return e(ee);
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
              onsave: w,
              oncancel: () => h(l, null)
            });
          }, ie = (ve) => {
            var Ae = Dg(), V = We(Ae), we = f(V), re = f(we), pe = f(re), Ce = v(re, 2), Ne = f(Ce), Pe = v(we, 2), Me = v(Pe, 2), Ke = v(Me, 2), Re = v(V, 2);
            Tc(Re, {
              get devices() {
                return e(ee).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (et) => m(e(ee), et),
              onendall: () => m(e(ee), null)
            });
            var Xe = v(Re, 2);
            a(Xe, () => e(ee).id), N(
              (et, dt) => {
                L(pe, e(ee).name), L(Ne, `${et ?? ""} · ${dt ?? ""}`), Me.disabled = e(o), Ke.disabled = e(o);
              },
              [
                () => vg(e(ee).people, e(r).people) || "Nobody who is still named",
                () => d(e(ee).photos)
              ]
            ), G("click", Pe, () => location.assign(`/as/${e(ee).id}/`)), G("click", Me, () => k(e(ee).id)), G("click", Ke, () => b(e(ee))), _(ve, Ae);
          };
          U(te, (ve) => {
            e(l) === e(ee).id ? ve(Q) : ve(ie, -1);
          });
        }
        _(se, de);
      }), _(E, F);
    };
    U(H, (E) => {
      e(r) === null ? E(P) : E(D, -1);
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
const fi = (n, t, a = t + "s") => `${vt(n)} ${n === 1 ? t : a}`, vi = (n, t) => [n && fi(n, "photo"), t && fi(t, "video")].filter(Boolean).join(" and ");
var ep = /* @__PURE__ */ S('<h2 class="svelte-6fjrsh"> </h2>'), tp = /* @__PURE__ */ S("<section><!> <!></section>");
function Wi(n, t) {
  let a = ce(t, "title", 3, ""), r = ce(t, "middle", 3, !1);
  var s = tp();
  let o;
  var l = f(s);
  {
    var i = (c) => {
      var d = ep(), p = f(d);
      N(() => L(p, a())), _(c, d);
    };
    U(l, (c) => {
      a() && c(i);
    });
  }
  var u = v(l, 2);
  Po(u, () => t.children), On(s, (c) => Ln?.(c)), N(() => o = Ve(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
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
        ge(u, "title", t.batch.source), L(c, d);
      },
      [() => bl(t.batch.source)]
    ), _(i, u);
  }, r = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, u) => i + u, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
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
      e(r).discarded && vt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && vt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && vt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && vt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && vt(e(s))
    ]
  ].filter((i) => i[1]));
  Wi(n, {
    middle: !0,
    children: (i, u) => {
      var c = dp(), d = We(c);
      let p;
      var g = v(f(d));
      {
        var w = (W) => {
          var H = ap();
          _(W, H);
        }, k = (W) => {
          var H = rp();
          _(W, H);
        };
        U(g, (W) => {
          e(r).complete ? W(w) : W(k, -1);
        });
      }
      var b = v(d, 2);
      {
        var m = (W) => {
          var H = sp(), P = v(We(H), 2), D = v(f(P));
          a(D), _(W, H);
        }, y = (W) => {
          var H = op(), P = v(We(H), 2), D = f(P);
          a(D), _(W, H);
        }, M = (W) => {
          var H = cp(), P = v(We(H), 2), D = f(P), E = v(D);
          a(E);
          var F = v(E), j = v(P, 2), oe = f(j);
          St(oe, 17, () => e(r).problems, (ne) => ne.name + ne.why, (ne, me) => {
            var K = lp(), Z = f(K), se = f(Z), ee = v(Z, 2), de = f(ee);
            N(() => {
              L(se, e(me).name), L(de, e(me).why);
            }), _(ne, K);
          });
          var ue = v(oe, 2);
          {
            var $ = (ne) => {
              var me = ip(), K = f(me);
              N((Z) => L(K, `and ${Z ?? ""} more`), [
                () => vt(e(r).problem_count - e(r).problems.length)
              ]), _(ne, me);
            };
            U(ue, (ne) => {
              e(r).problem_count > e(r).problems.length && ne($);
            });
          }
          N(
            (ne) => {
              L(D, `${ne ?? ""} in `), L(F, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => fi(e(r).problem_count, "file")]
          ), _(W, H);
        };
        U(b, (W) => {
          e(r).complete ? W(m) : e(r).checked ? W(M, -1) : W(y, 1);
        });
      }
      var T = v(b, 2);
      St(T, 21, () => e(l), ([W, H]) => W, (W, H) => {
        var P = /* @__PURE__ */ q(() => gs(e(H), 2));
        let D = () => e(P)[0], E = () => e(P)[1];
        var F = up(), j = f(F), oe = f(j), ue = v(j), $ = f(ue);
        N(() => {
          L(oe, D()), L($, E());
        }), _(W, F);
      });
      var z = v(T, 2), I = f(z), A = v(I, 2), R = f(A);
      N(() => {
        p = Ve(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), L(R, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), G("click", I, function(...W) {
        t.onread?.apply(this, W);
      }), G("click", A, () => {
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
      const p = [...a.querySelectorAll("[data-col]")], g = p[p.indexOf(s) + c], w = g ? lo(g) : [];
      i = w.find((k) => k.dataset.current === "true") ?? w[0];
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
  let a = ce(t, "items", 19, () => []), r = ce(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  Et(() => {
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
  xt("pointerdown", wn, (d) => e(s) && !e(s).contains(d.target) && r()()), xt("scroll", wn, () => r()()), xt("blur", wn, () => r()()), xt("keydown", wn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let c;
  St(u, 21, a, (d) => d.label, (d, p) => {
    var g = gp(), w = f(g), k = f(w);
    N(() => L(k, e(p).label)), G("click", g, () => i(e(p))), _(d, g);
  }), Cn(u, (d) => h(s, d), () => e(s)), On(u, (d) => Ln?.(d)), N(() => c = Wt(u, "", c, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), G("keydown", u, function(...d) {
    yl?.apply(this, d);
  }), G("contextmenu", u, (d) => d.preventDefault()), _a(1, u, () => sl, () => ({ duration: 140 })), _a(2, u, () => sl, () => ({ duration: 90 })), _(n, u), Ot();
}
Bt(["keydown", "contextmenu", "click"]);
var mp = /* @__PURE__ */ S('<button class="menu svelte-boz1c"> </button>'), wp = /* @__PURE__ */ S('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Ll(n, t) {
  zt(t, !0);
  let a = ce(t, "no", 3, "Keep reviewing"), r = ce(t, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  Et(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = wp(), l = f(o), i = f(l), u = f(i), c = v(i, 2);
  Po(c, () => t.children);
  var d = v(c, 2), p = f(d);
  {
    var g = (m) => {
      var y = mp(), M = f(y);
      N(() => L(M, a())), G("click", y, function(...T) {
        t.onno?.apply(this, T);
      }), _(m, y);
    };
    U(p, (m) => {
      a() && m(g);
    });
  }
  var w = v(p, 2);
  let k;
  var b = f(w);
  On(o, (m) => Ln?.(m)), Cn(o, (m) => h(s, m), () => e(s)), N(() => {
    ge(o, "aria-label", t.title), L(u, t.title), k = Ve(w, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), L(b, t.yes);
  }), xt("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), G("click", o, (m) => m.target === e(s) && t.onno()), G("keydown", o, (m) => m.stopPropagation()), G("click", w, function(...m) {
    t.onyes?.apply(this, m);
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
        for (const m of d.items)
          ss([{ unit: d, items: k.at(-1) }], t) <= rs && k.push([]), k.at(-1).push(m);
        const b = ss([{ unit: d, items: k[0] }], t);
        k.forEach((m, y) => {
          const M = y === k.length - 1;
          r = Oc(a, [{ unit: d, items: m, first: !y, last: M }], r, t, b);
        });
        continue;
      }
      const g = ss(s, t), w = ss([...s, p], t);
      s.length && w < rs && rs / w > g / rs && o(), s.push(p), ss(s, t) <= rs && o();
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
  const w = [], k = [];
  let b = 0;
  t.forEach((y, M) => {
    M && (b += Ud(t[M - 1], y));
    const T = Math.round(b);
    if (Is(y) && (b += Ko), y.items.forEach((z, I) => {
      I && (b += Os);
      const A = Math.round(b);
      b += qd(z) * l, w.push({ index: z.index, twin: z.twin, x: A, y: p, w: Math.round(b) - A, h: i });
    }), Is(y)) {
      b += Ko;
      const { g: z, size: I } = y.unit, A = s ? r : Math.round(b) - T;
      k.push({ g: z, size: I, x: T, w: A, h: p + i + g, label: c, last: d });
    }
  });
  const m = p + i + (u ? g : 0);
  return n.push({ top: a, height: m, tiles: w, panels: k }), a + m + (u ? d ? hi : 0 : Os);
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
    const t = Uint8Array.from(atob(n), (E) => E.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, u = a >> 23, c = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, g = Math.max(3, p ? u ? 5 : 7 : r & 7), w = Math.max(3, p ? r & 7 : u ? 5 : 7);
    let k = u ? 6 : 5, b = 0;
    const m = (E, F, j) => {
      const oe = [];
      for (let ue = 0; ue < F; ue++)
        for (let $ = ue ? 0 : 1; $ * F < E * (F - ue); $++) {
          const ne = t[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          oe.push((ne / 7.5 - 1) * j);
        }
      return oe;
    }, y = m(g, w, i), M = m(3, 3, c * 1.25), T = m(3, 3, d * 1.25), z = g / w, I = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), A = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), R = document.createElement("canvas");
    R.width = I, R.height = A;
    const W = R.getContext("2d", { willReadFrequently: !0 }), H = W.createImageData(I, A), P = [], D = [];
    for (let E = 0, F = 0; E < A; E++)
      for (let j = 0; j < I; j++, F += 4) {
        let oe = s, ue = o, $ = l;
        for (let Z = 0; Z < g; Z++) P[Z] = Math.cos(Math.PI / I * (j + 0.5) * Z);
        for (let Z = 0; Z < w; Z++) D[Z] = Math.cos(Math.PI / A * (E + 0.5) * Z);
        for (let Z = 0, se = 0; Z < w; Z++)
          for (let ee = Z ? 0 : 1; ee * w < g * (w - Z); ee++, se++)
            oe += y[se] * P[ee] * D[Z] * 2;
        for (let Z = 0, se = 0; Z < 3; Z++)
          for (let ee = Z ? 0 : 1; ee < 3 - Z; ee++, se++) {
            const de = P[ee] * D[Z] * 2;
            ue += M[se] * de, $ += T[se] * de;
          }
        const ne = oe - 2 / 3 * ue, me = (3 * oe - ne + $) / 2, K = me - $;
        H.data[F] = Math.max(0, Math.min(255, Math.round(255 * me))), H.data[F + 1] = Math.max(0, Math.min(255, Math.round(255 * K))), H.data[F + 2] = Math.max(0, Math.min(255, Math.round(255 * ne))), H.data[F + 3] = 255;
      }
    return W.putImageData(H, 0, 0), R.toDataURL();
  } catch {
    return null;
  }
}
var Tp = /* @__PURE__ */ S("<span> </span>"), Ep = /* @__PURE__ */ S('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Ap = /* @__PURE__ */ S('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Rp(n, t) {
  zt(t, !0);
  const a = /* @__PURE__ */ q(() => [
    t.best && "Best",
    rl(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Ap();
  let s, o;
  var l = f(r), i = f(l), u = v(l, 2);
  St(u, 20, () => e(a), (w) => w, (w, k) => {
    var b = Tp();
    let m;
    var y = f(b);
    N(
      (M) => {
        m = Ve(b, 1, "svelte-1q5l86f", null, m, M), L(y, k);
      },
      [
        () => ({ best: k === "Best", hint: k === rl(t.shot) })
      ]
    ), _(w, b);
  });
  var c = v(u, 2), d = f(c);
  {
    var p = (w) => {
      var k = cn("Discard");
      _(w, k);
    }, g = (w) => {
      var k = Ep(), b = We(k), m = f(b);
      N(() => L(m, t.shot.old ? "Turned down before" : "Discarded")), _(w, k);
    };
    U(d, (w) => {
      t.kept ? w(p) : w(g, -1);
    });
  }
  N(
    (w, k) => {
      s = Ve(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ge(r, "data-shot", t.shot.s), ge(r, "data-at", t.box.index), o = Wt(r, "", o, w), ge(l, "aria-label", t.shot.files[0]), ge(i, "src", k), ge(c, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  ), G("contextmenu", r, function(...w) {
    t.onmenu?.apply(this, w);
  }), G("click", l, function(...w) {
    t.onopen?.apply(this, w);
  }), G("click", c, function(...w) {
    t.onflip?.apply(this, w);
  }), _(n, r), Ot();
}
Bt(["contextmenu", "click"]);
var Pp = /* @__PURE__ */ S('<span class="hint svelte-nogjv9"> </span>'), zp = /* @__PURE__ */ S('<img alt="" decoding="sync" draggable="false"/>'), Op = /* @__PURE__ */ S('<figcaption class="svelte-nogjv9">New</figcaption>'), Lp = /* @__PURE__ */ S('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Cp = /* @__PURE__ */ S('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Np = /* @__PURE__ */ S('<span class="best svelte-nogjv9">Best</span> ', 1), Ip = /* @__PURE__ */ S('<span class="which svelte-nogjv9"><!> alike</span>'), Dp = /* @__PURE__ */ S('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), jp = /* @__PURE__ */ S('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Fp(n, t) {
  zt(t, !0);
  const a = 15, r = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? t.group.find((re) => re.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const re = t.members.findIndex((Pe) => Pe.g === e(r).g), pe = t.members.filter((Pe) => Pe.g === e(r).g).length, Ce = pe > a ? t.index : re + Math.floor((pe - 1) / 2), Ne = Math.max(0, Math.min(Ce - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(Ne, Ne + a).map((Pe, Me) => ({ item: Pe, at: Ne + Me }));
  }), l = /* @__PURE__ */ q(() => t.members.map((re, pe) => ({ item: re, at: pe })).filter(({ item: re, at: pe }) => Math.abs(pe - t.index) < 2 || re.g === e(r).g && Math.abs(pe - t.index) < 12));
  let i = /* @__PURE__ */ X(0), u = /* @__PURE__ */ X(0);
  function c(re) {
    if (!re.w || !re.h) return { w: e(i), h: e(u) };
    const pe = Math.min(e(i) / re.w, e(u) / re.h);
    return { w: Math.round(re.w * pe), h: Math.round(re.h * pe) };
  }
  let d = /* @__PURE__ */ X(null);
  Et(() => {
    e(d).showModal(), e(d).focus();
  });
  let p = /* @__PURE__ */ X(null);
  Et(() => {
    t.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var g = jp(), w = f(g), k = f(w), b = f(k), m = v(k, 2), y = f(m), M = v(m, 2);
  {
    var T = (re) => {
      var pe = Pp(), Ce = f(pe);
      N((Ne) => L(Ce, Ne), [() => rl(e(r))]), _(re, pe);
    }, z = /* @__PURE__ */ q(() => rl(e(r)));
    U(M, (re) => {
      e(z) && re(T);
    });
  }
  var I = v(M, 4), A = f(I), R = v(I, 2);
  On(R, (re) => Ln?.(re));
  var W = v(w, 2), H = f(W);
  On(H, (re) => Ln?.(re));
  var P = v(H, 2);
  let D;
  var E = f(P);
  St(E, 21, () => e(l), ({ item: re, at: pe }) => re.s, (re, pe) => {
    let Ce = () => e(pe).item, Ne = () => e(pe).at;
    const Pe = /* @__PURE__ */ q(() => c(Ce()));
    var Me = zp();
    let Ke, Re;
    N(
      (Xe, et) => {
        ge(Me, "src", Xe), Ke = Ve(Me, 1, "svelte-nogjv9", null, Ke, { now: Ne() === t.index }), Re = Wt(Me, "", Re, et);
      },
      [
        () => Zg(Ce()),
        () => ({
          width: `${e(Pe).w ?? ""}px`,
          height: `${e(Pe).h ?? ""}px`,
          "background-image": `url(${ui(Ce()) ?? ""})`
        })
      ]
    ), _(re, Me);
  });
  var F = v(E, 2);
  {
    var j = (re) => {
      var pe = Op();
      _(re, pe);
    };
    U(F, (re) => {
      e(s) && re(j);
    });
  }
  var oe = v(P, 2);
  {
    var ue = (re) => {
      const pe = /* @__PURE__ */ q(() => c(e(s)));
      var Ce = Lp(), Ne = f(Ce), Pe = f(Ne);
      let Me;
      var Ke = v(Ne, 2), Re = f(Ke);
      N(
        (Xe) => {
          ge(Pe, "src", `/d/${e(s).s ?? ""}.webp?now`), Me = Wt(Pe, "", Me, {
            width: `${e(pe).w ?? ""}px`,
            height: `${e(pe).h ?? ""}px`
          }), L(Re, `Already in your library${Xe ?? ""}`);
        },
        [
          () => e(s).t ? `, ${di(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(re, Ce);
    };
    U(oe, (re) => {
      e(s) && re(ue);
    });
  }
  var $ = v(oe, 2);
  On($, (re) => Ln?.(re));
  var ne = v(W, 2), me = f(ne);
  St(me, 21, () => e(o), ({ item: re, at: pe }) => re.s, (re, pe) => {
    let Ce = () => e(pe).item, Ne = () => e(pe).at;
    var Pe = Cp();
    let Me;
    var Ke = f(Pe);
    N(
      (Re) => {
        Me = Ve(Pe, 1, "small svelte-nogjv9", null, Me, {
          now: Ne() === t.index,
          out: !t.kept[Ce().s],
          linked: Ne() > 0 && t.members[Ne() - 1].g === Ce().g
        }), ge(Pe, "aria-label", Ce().files[0]), ge(Ke, "src", Re);
      },
      [() => ui(Ce())]
    ), G("click", Pe, () => t.ongo(Ne() - t.index)), _(re, Pe);
  }), Cn(me, (re) => h(p, re), () => e(p));
  var K = v(me, 2), Z = f(K);
  {
    var se = (re) => {
      var pe = Ip(), Ce = f(pe);
      {
        var Ne = (Me) => {
          var Ke = Np(), Re = v(We(Ke));
          N(() => L(Re, ` of ${t.group.length ?? ""}`)), _(Me, Ke);
        }, Pe = (Me) => {
          var Ke = cn();
          N((Re) => L(Ke, `${Re ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), _(Me, Ke);
        };
        U(Ce, (Me) => {
          t.best ? Me(Ne) : Me(Pe, -1);
        });
      }
      _(re, pe);
    };
    U(Z, (re) => {
      t.group.length > 1 && re(se);
    });
  }
  var ee = v(Z, 2);
  let de;
  var te = f(ee), Q = v(ee, 2), ie = f(Q), ve = v(ie), Ae = f(ve), V = v(Q, 2);
  {
    var we = (re) => {
      var pe = Dp();
      G("click", pe, function(...Ce) {
        t.onbest?.apply(this, Ce);
      }), _(re, pe);
    };
    U(V, (re) => {
      t.group.length > 1 && re(we);
    });
  }
  On(K, (re) => Ln?.(re)), Cn(g, (re) => h(d, re), () => e(d)), N(
    (re, pe, Ce, Ne) => {
      ge(g, "aria-label", e(r).files[0]), L(b, re), L(y, `${pe ?? ""}${Ce ?? ""} · ${Ne ?? ""}`), L(A, `${t.index + 1} of ${t.members.length ?? ""}`), H.disabled = t.index === 0, D = Ve(P, 1, "svelte-nogjv9", null, D, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, de = Ve(ee, 1, "state svelte-nogjv9", null, de, { gone: !t.kept[e(r).s] }), L(te, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(ie, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Ae, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => di(Hd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => $n(e(r).bytes)
    ]
  ), xt("cancel", g, (re) => {
    re.preventDefault(), t.onclose();
  }), xt("wheel", g, (re) => re.preventDefault()), G("click", R, function(...re) {
    t.onclose?.apply(this, re);
  }), G("click", H, () => t.ongo(-1)), sr(E, "clientWidth", (re) => h(i, re)), sr(E, "clientHeight", (re) => h(u, re)), G("click", $, () => t.ongo(1)), G("click", Q, function(...re) {
    t.onflip?.apply(this, re);
  }), _(n, g), Ot();
}
Bt(["click"]);
var Bp = /* @__PURE__ */ S('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Hp = /* @__PURE__ */ S('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), qp = /* @__PURE__ */ S('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Wp = /* @__PURE__ */ S("<div><!></div>"), Up = /* @__PURE__ */ S('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Yp = /* @__PURE__ */ S('<div class="row svelte-1bn1j5r"><!> <!></div>'), Kp = /* @__PURE__ */ S('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Gp = /* @__PURE__ */ S('<p class="empty svelte-1bn1j5r"> </p>'), Vp = /* @__PURE__ */ S('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Xp = /* @__PURE__ */ S('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Cc = /* @__PURE__ */ S("<li> </li>"), Jp = /* @__PURE__ */ S('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Zp = /* @__PURE__ */ S("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Qp = /* @__PURE__ */ S('<kbd class="svelte-1bn1j5r"> </kbd>'), $p = /* @__PURE__ */ S('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), e1 = /* @__PURE__ */ S('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), t1 = /* @__PURE__ */ S('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function n1(n, t) {
  zt(t, !0);
  let a = ce(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ X([]), o = /* @__PURE__ */ X(Ht({})), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), u = /* @__PURE__ */ X("all"), c = /* @__PURE__ */ X([]), d = /* @__PURE__ */ X(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ X(
    !1
    // drawn round it once a key has been used
  ), g = !1, w = /* @__PURE__ */ X(!1), k = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ X([]), m = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ X(0), M = /* @__PURE__ */ X(0), T = /* @__PURE__ */ X(800), z = /* @__PURE__ */ X(56);
  const I = /* @__PURE__ */ q(() => Yd(e(s))), A = /* @__PURE__ */ q(() => new Set([...e(I).values()].filter((le) => le.length > 1).map((le) => Cl(le).s))), R = /* @__PURE__ */ q(() => yp(e(c), e(y))), W = /* @__PURE__ */ q(() => e(R).rows.filter((le) => le.top + le.height > e(M) - r && le.top < e(M) + e(T) + r)), H = /* @__PURE__ */ q(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const B of e(s))
      e(o)[B.s] ? (le.keeping += 1, le.bytes += B.bytes, B.k === "video" && (le.videos += 1)) : B.old || (le.discarding += 1);
    return le;
  }), P = /* @__PURE__ */ q(() => vi(e(H).keeping - e(H).videos, e(H).videos)), D = /* @__PURE__ */ q(() => Object.keys(Go).map((le) => [
    le,
    e(s).reduce((B, ye) => B + (Go[le].has(ye, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function E() {
    try {
      h(s, Sp((await za.shots()).shots)), h(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? h(c, Lc(e(u), e(s), e(o))) : await ue(j.view ?? e(u)), h(l, !0);
    } catch (le) {
      h(i, le.message, !0);
    }
  }
  const F = "photos.import.places";
  let j = {};
  const oe = () => {
    e(l) && (j = {
      ...j,
      of: t.batch.created_at,
      view: e(u),
      [e(u)]: scrollY
    }, sessionStorage.setItem(F, JSON.stringify(j)));
  };
  _n(() => {
    const le = JSON.parse(sessionStorage.getItem(F) ?? "{}");
    le.of === t.batch.created_at && (j = le), E();
  });
  async function ue(le) {
    oe();
    const B = le === e(u) && e(l) ? 0 : j[le] ?? 0;
    h(u, le, !0), h(c, Lc(le, e(s), e(o), e(I))), h(d, 0), h(p, g = !1, !0), await Ka(), scrollTo(0, B);
  }
  let $ = Promise.resolve();
  function ne(le) {
    for (const [B, ye] of le) e(o)[B] = ye;
    $ = $.then(async () => {
      try {
        for (const B of [!0, !1]) {
          const ye = le.filter((Oe) => Oe[1] === B).map((Oe) => Oe[0]);
          ye.length && await za.choose(B ? "keep" : "discard", ye);
        }
        h(i, "");
      } catch (B) {
        await E(), h(i, `That was not saved. ${B.message}`);
      }
    });
  }
  function me(le) {
    const B = le.filter(([ye, Oe]) => e(o)[ye.s] !== Oe).map(([ye, Oe]) => [ye.s, Oe]);
    return B.length ? (h(b, [
      ...e(b),
      B.map(([ye, Oe]) => [ye, !Oe])
    ]), ne(B), !0) : !1;
  }
  function K() {
    const le = e(b).at(-1);
    if (!le) return;
    h(b, e(b).slice(0, -1)), ne(le);
    const B = e(c).findIndex((ye) => ye.s === le[0][0]);
    B >= 0 && te(B);
  }
  const Z = (le, B) => me(e(I).get(le).map((ye) => [ye, B]));
  function se(le) {
    const B = Cl(e(I).get(le));
    me(e(I).get(le).map((ye) => [ye, ye === B])), e(w) && e(c).includes(B) && te(e(c).indexOf(B));
  }
  function ee(le) {
    h(d, le, !0), g = h(w, !0);
  }
  function de(le) {
    const B = [
      { label: "Open", run: () => ee(e(c).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => me([[le, !e(o)[le.s]]])
      }
    ];
    return e(I).get(le.g).length < 2 ? B : [
      ...B,
      {
        label: "Keep only the best alike",
        run: () => se(le.g)
      },
      { label: "Keep all alike", run: () => Z(le.g, !0) },
      { label: "Discard all alike", run: () => Z(le.g, !1) }
    ];
  }
  async function te(le) {
    h(d, Math.min(Math.max(le, 0), e(c).length - 1), !0), h(p, g = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ka();
    const B = Q(e(d));
    if (!B) return;
    const ye = e(z) + 30;
    B.top < scrollY ? scrollTo({ top: B.top - 12 }) : B.top + B.height + ye > scrollY + innerHeight - 90 && scrollTo({ top: B.top + B.height + ye - innerHeight + 90 });
  }
  const Q = (le) => e(R).rows.find((B) => B.tiles?.some((ye) => ye.index === le));
  function ie() {
    const le = Q(e(d)), B = le && le.top + e(z) + 30 - scrollY;
    return g && le && B + le.height > e(z) && B < innerHeight;
  }
  function ve(le) {
    if (!le.movementX && !le.movementY) return;
    const B = le.target.closest("[data-shot]");
    B && (h(d, Number(B.dataset.at), !0), g = !0, h(p, !1));
  }
  function Ae(le) {
    if (e(k) || e(m) || !e(c).length || le.altKey || le.metaKey) return;
    const B = le.key.length === 1 ? le.key.toLowerCase() : le.key, ye = e(c)[e(d)];
    if (le.ctrlKey) {
      if (B !== "z") return;
      K();
    } else if (B === "Escape") h(w, !1);
    else if (B === "?") h(k, "keys");
    else if (B === "u") K();
    else {
      if ((B === "Enter" || B === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (V.has(B)) {
        if (!e(w) && !ie()) te(re());
        else if (e(w) && (B === "ArrowUp" || B === "ArrowDown"))
          te(kp(e(c), e(d), B === "ArrowDown" ? 1 : -1));
        else if (B.startsWith("Arrow")) te(xp(e(R).rows, e(d), B));
        else if (B === "Enter" || B === " ")
          h(w, !e(w)), h(p, !0);
        else if (B === "a") Z(ye.g, !0);
        else if (B === "b") se(ye.g);
        else if (B === "k") me([[ye, !0]]);
        else if ((B === "x" || B === "Delete") && le.shiftKey) Z(ye.g, !1);
        else if (B === "x" || B === "Delete") {
          const Oe = e(o)[ye.s];
          me([[ye, !Oe]]), Oe && e(w) && te(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !le.ctrlKey && B.length === 1 && h(p, g, !0), le.preventDefault();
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
  function we(le) {
    const B = le.filter((ye) => e(c)[ye].k === "video").length;
    return vi(le.length - B, B);
  }
  function re() {
    return e(R).rows.find((B) => B.tiles?.some((ye) => ye.index !== void 0) && B.top >= scrollY)?.tiles.find((B) => B.index !== void 0).index ?? 0;
  }
  function pe(le) {
    const B = e(I).get(le.g), ye = B.filter((ot) => e(o)[ot.s]), Oe = le.size < B.length ? `${le.size} of ${B.length} alike` : `${B.length} alike`;
    return {
      several: B.length > 1,
      says: B.length > 1 ? Oe : "Like one you have",
      twin: B.length > 1 && B.some((ot) => ot.twin) ? "and like one you have" : "",
      keeping: ye.length < B.length ? `keeping ${ye.length ? vt(ye.length) : "none"}` : "",
      best: ye.length === 1 && ye[0] === Cl(B),
      all: ye.length === B.length,
      none: !ye.length
    };
  }
  var Ce = t1();
  xt("keydown", wn, Ae), xt("pagehide", wn, oe);
  var Ne = We(Ce);
  zo(Ne, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(le) {
      h(z, le, !0);
    },
    children: (le, B) => {
      var ye = aa(), Oe = We(ye);
      St(Oe, 17, () => e(D), ([ot, pt]) => ot, (ot, pt) => {
        var Ue = /* @__PURE__ */ q(() => gs(e(pt), 2));
        let je = () => e(Ue)[0], st = () => e(Ue)[1];
        var gt = aa(), yt = We(gt);
        {
          var mt = (ae) => {
            var ke = Bp();
            let qe;
            var at = f(ke), ut = v(at), wt = f(ut);
            N(
              (it) => {
                qe = Ve(ke, 1, "menu", null, qe, { on: e(u) === je() }), ge(ke, "aria-pressed", e(u) === je()), L(at, `${Go[je()].label ?? ""} `), L(wt, it);
              },
              [() => vt(st())]
            ), G("click", ke, () => ue(je())), _(ae, ke);
          };
          U(yt, (ae) => {
            (st() || je() === "all" || je() === e(u)) && ae(mt);
          });
        }
        _(ot, gt);
      }), _(le, ye);
    },
    $$slots: { default: !0 }
  });
  var Pe = v(Ne, 2);
  let Me;
  var Ke = f(Pe);
  let Re;
  St(Ke, 21, () => e(W), (le) => le.top, (le, B) => {
    var ye = aa(), Oe = We(ye);
    {
      var ot = (Ue) => {
        var je = Yp();
        let st;
        var gt = f(je);
        St(gt, 17, () => e(B).panels, (mt) => mt.x, (mt, ae) => {
          var ke = Wp();
          let qe, at;
          var ut = f(ke);
          {
            var wt = (it) => {
              const Rt = /* @__PURE__ */ q(() => pe(e(ae)));
              var Be = qp(), _t = We(Be), Dt = f(_t), Pt = f(Dt), Mt = v(Dt, 2);
              {
                var Vt = (Ee) => {
                  var tt = cn();
                  N((Je) => L(tt, Je), [
                    () => [e(Rt).twin, e(Rt).keeping].filter(Boolean).join(", ")
                  ]), _(Ee, tt);
                };
                U(Mt, (Ee) => {
                  e(ae).w > 480 && Ee(Vt);
                });
              }
              var an = v(_t, 2);
              {
                var Te = (Ee) => {
                  var tt = Hp(), Je = We(tt), $e = v(Je, 2), ft = v($e, 2);
                  N(() => {
                    Je.disabled = e(Rt).best, $e.disabled = e(Rt).all, ft.disabled = e(Rt).none;
                  }), G("click", Je, () => se(e(ae).g)), G("click", $e, () => Z(e(ae).g, !0)), G("click", ft, () => Z(e(ae).g, !1)), _(Ee, tt);
                };
                U(an, (Ee) => {
                  e(Rt).several && Ee(Te);
                });
              }
              N(() => L(Pt, e(Rt).says)), _(it, Be);
            };
            U(ut, (it) => {
              e(ae).label && it(wt);
            });
          }
          N(() => {
            qe = Ve(ke, 1, "panel svelte-1bn1j5r", null, qe, { first: e(ae).label, last: e(ae).last }), at = Wt(ke, "", at, {
              left: `${e(ae).x ?? ""}px`,
              width: `${e(ae).w ?? ""}px`,
              height: `${e(ae).h ?? ""}px`
            });
          }), _(mt, ke);
        });
        var yt = v(gt, 2);
        St(yt, 17, () => e(B).tiles, (mt) => mt.twin ? `twin ${mt.x}` : e(c)[mt.index].s, (mt, ae) => {
          var ke = aa(), qe = We(ke);
          {
            var at = (wt) => {
              var it = Up();
              let Rt;
              var Be = f(it);
              N(() => {
                Rt = Wt(it, "", Rt, {
                  left: `${e(ae).x ?? ""}px`,
                  top: `${e(ae).y ?? ""}px`,
                  width: `${e(ae).w ?? ""}px`,
                  height: `${e(ae).h ?? ""}px`
                }), ge(Be, "src", `/t/${e(ae).twin.s ?? ""}.webp?now`);
              }), _(wt, it);
            }, ut = (wt) => {
              const it = /* @__PURE__ */ q(() => e(c)[e(ae).index]);
              {
                let Rt = /* @__PURE__ */ q(() => e(A).has(e(it).s)), Be = /* @__PURE__ */ q(() => e(p) && e(d) === e(ae).index);
                Rp(wt, {
                  get shot() {
                    return e(it);
                  },
                  get box() {
                    return e(ae);
                  },
                  get kept() {
                    return e(o)[e(it).s];
                  },
                  get best() {
                    return e(Rt);
                  },
                  get focused() {
                    return e(Be);
                  },
                  onopen: () => ee(e(ae).index),
                  onflip: () => me([[e(it), !e(o)[e(it).s]]]),
                  onmenu: (_t) => {
                    _t.preventDefault(), h(d, e(ae).index, !0), h(m, { x: _t.clientX, y: _t.clientY, shot: e(it) });
                  }
                });
              }
            };
            U(qe, (wt) => {
              e(ae).twin ? wt(at) : wt(ut, -1);
            });
          }
          _(mt, ke);
        }), N(() => st = Wt(je, "", st, {
          top: `${e(B).top ?? ""}px`,
          height: `${e(B).height ?? ""}px`
        })), _(Ue, je);
      }, pt = (Ue) => {
        var je = Kp();
        let st;
        var gt = f(je), yt = v(gt), mt = f(yt);
        N(
          (ae, ke) => {
            st = Wt(je, "", st, { top: `${e(B).top ?? ""}px` }), L(gt, `${ae ?? ""} `), L(mt, ke);
          },
          [
            () => di(e(B).day),
            () => we(e(B).indices)
          ]
        ), _(Ue, je);
      };
      U(Oe, (Ue) => {
        e(B).tiles ? Ue(ot) : Ue(pt, -1);
      });
    }
    _(le, ye);
  });
  var Xe = v(Ke, 2);
  {
    var et = (le) => {
      var B = Gp(), ye = f(B);
      N(() => L(ye, e(u) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(le, B);
    };
    U(Xe, (le) => {
      e(l) && !e(c).length && le(et);
    });
  }
  var dt = v(Pe, 2);
  {
    var Fe = (le) => {
      var B = Xp(), ye = f(B);
      {
        var Oe = (wt) => {
          var it = Vp(), Rt = f(it);
          N(() => L(Rt, e(i) || a())), _(wt, it);
        };
        U(ye, (wt) => {
          (e(i) || a()) && wt(Oe);
        });
      }
      var ot = v(ye, 2), pt = f(ot);
      let Ue;
      var je = v(f(pt)), st = f(je), gt = v(je, 4);
      let yt;
      var mt = f(gt), ae = v(pt, 2), ke = v(ae, 2), qe = v(ke, 2), at = v(qe, 2), ut = f(at);
      On(ot, (wt) => Ln?.(wt)), N(
        (wt, it, Rt) => {
          Ue = Wt(pt, "", Ue, wt), L(st, it), yt = Ve(gt, 1, "svelte-1bn1j5r", null, yt, { some: e(H).discarding }), L(mt, Rt), qe.disabled = !e(b).length, at.disabled = !e(l), L(ut, e(P) ? `Add ${e(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${vt(e(s).length).length ?? ""}ch` }),
          () => vt(e(H).keeping),
          () => vt(e(H).discarding)
        ]
      ), G("click", ae, () => h(k, "cancel")), G("click", ke, () => h(k, "keys")), G("click", qe, K), G("click", at, () => h(k, "add")), _(le, B);
    };
    U(dt, (le) => {
      (e(l) || e(i)) && le(Fe);
    });
  }
  var Qe = v(dt, 2);
  {
    var _e = (le) => {
      {
        let B = /* @__PURE__ */ q(() => de(e(m).shot));
        Ui(le, {
          get x() {
            return e(m).x;
          },
          get y() {
            return e(m).y;
          },
          get items() {
            return e(B);
          },
          onclose: () => h(m, null)
        });
      }
    };
    U(Qe, (le) => {
      e(m) && le(_e);
    });
  }
  var xe = v(Qe, 2);
  {
    var Le = (le) => {
      const B = /* @__PURE__ */ q(() => e(I).get(e(c)[e(d)].g));
      {
        let ye = /* @__PURE__ */ q(() => e(A).has(e(c)[e(d)].s));
        Fp(le, {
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
            return e(ye);
          },
          get group() {
            return e(B);
          },
          ongo: (Oe) => te(e(d) + Oe),
          onflip: () => me([
            [
              e(c)[e(d)],
              !e(o)[e(c)[e(d)].s]
            ]
          ]),
          onbest: () => se(e(c)[e(d)].g),
          onclose: () => h(w, !1)
        });
      }
    };
    U(xe, (le) => {
      e(w) && e(c)[e(d)] && le(Le);
    });
  }
  var He = v(xe, 2);
  {
    var rt = (le) => {
      {
        let B = /* @__PURE__ */ q(() => e(P) ? `Add ${e(P)}?` : "Finish without adding any?"), ye = /* @__PURE__ */ q(() => e(P) ? `Add ${e(P)}` : "Finish");
        Ll(le, {
          get title() {
            return e(B);
          },
          get yes() {
            return e(ye);
          },
          onno: () => h(k, ""),
          onyes: async () => {
            h(k, ""), await $, t.onadd();
          },
          children: (Oe, ot) => {
            var pt = Jp(), Ue = f(pt);
            {
              var je = (ke) => {
                var qe = Cc(), at = f(qe);
                N((ut) => L(at, `${ut ?? ""} will be copied into the library.`), [() => $n(e(H).bytes)]), _(ke, qe);
              };
              U(Ue, (ke) => {
                e(P) && ke(je);
              });
            }
            var st = v(Ue, 2);
            {
              var gt = (ke) => {
                var qe = Cc(), at = f(qe);
                N((ut) => L(at, `The ${ut ?? ""} discarded will be remembered as turned down.`), [() => vt(e(H).discarding)]), _(ke, qe);
              };
              U(st, (ke) => {
                e(H).discarding && ke(gt);
              });
            }
            var yt = v(st, 2), mt = v(f(yt)), ae = f(mt);
            N(
              (ke) => {
                ge(mt, "title", t.batch.source), L(ae, ke);
              },
              [() => bl(t.batch.source)]
            ), _(Oe, pt);
          },
          $$slots: { default: !0 }
        });
      }
    }, nt = (le) => {
      Ll(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => h(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (B, ye) => {
          var Oe = Zp();
          _(B, Oe);
        },
        $$slots: { default: !0 }
      });
    }, bt = (le) => {
      Ll(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => h(k, ""),
        onyes: () => h(k, ""),
        children: (B, ye) => {
          var Oe = e1(), ot = We(Oe);
          St(
            ot,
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
            ([pt, Ue]) => pt,
            (pt, Ue) => {
              var je = /* @__PURE__ */ q(() => gs(Ue, 2));
              let st = () => e(je)[0], gt = () => e(je)[1];
              var yt = $p(), mt = We(yt);
              St(mt, 20, () => st().split(" "), (qe) => qe, (qe, at) => {
                var ut = Qp(), wt = f(ut);
                N(() => L(wt, at)), _(qe, ut);
              });
              var ae = v(mt, 2), ke = f(ae);
              N(() => L(ke, gt())), _(pt, yt);
            }
          ), _(B, Oe);
        },
        $$slots: { default: !0 }
      });
    };
    U(He, (le) => {
      e(k) === "add" ? le(rt) : e(k) === "cancel" ? le(nt, 1) : e(k) === "keys" && le(bt, 2);
    });
  }
  N(() => {
    Me = Wt(Pe, "", Me, { "padding-top": `${e(z) + 30}px` }), Re = Wt(Ke, "", Re, { height: `${e(R).height ?? ""}px` });
  }), Ah("y", () => e(M), (le) => h(M, le, !0)), Td("innerHeight", (le) => h(T, le, !0)), G("pointermove", Ke, ve), sr(Ke, "clientWidth", (le) => h(y, le)), _(n, Ce), Ot();
}
Bt(["click", "pointermove"]);
var a1 = /* @__PURE__ */ S('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), r1 = /* @__PURE__ */ S('<div class="drive none svelte-n43wxv"> </div>'), s1 = /* @__PURE__ */ S('<p class="error svelte-n43wxv" role="alert"> </p>'), o1 = /* @__PURE__ */ S(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function l1(n, t) {
  zt(t, !0);
  let a = ce(t, "error", 3, ""), r = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), u = /* @__PURE__ */ X(void 0);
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
    children: (g, w) => {
      var k = o1(), b = v(We(k), 2);
      St(
        b,
        17,
        () => e(s) ?? [],
        (P) => P.path,
        (P, D) => {
          var E = a1(), F = v(f(E), 2), j = f(F), oe = f(j), ue = v(j, 2), $ = f(ue), ne = v(F, 2), me = f(ne);
          N(
            (K, Z) => {
              E.disabled = !!e(l), ge(E, "title", e(D).path), L(oe, e(D).label || "Card"), L($, `${K ?? ""} · ${Z ?? ""} on it`), L(me, e(l) === e(D).path ? "Starting…" : "Find new photos");
            },
            [
              () => bl(e(D).path, 40),
              () => $n(e(D).used)
            ]
          ), G("click", E, () => p(e(D).path)), _(P, E);
        },
        (P) => {
          var D = r1(), E = f(D);
          N(() => L(E, e(s) ? "Put a card in and it will show up here." : "")), _(P, D);
        }
      );
      var m = v(b, 2), y = v(f(m), 2), M = f(y);
      pl(M, !0);
      var T = v(M, 2), z = f(T), I = v(T, 2);
      let A;
      var R = f(I);
      Cn(I, (P) => h(u, P), () => e(u));
      var W = v(m, 2);
      {
        var H = (P) => {
          var D = s1(), E = f(D);
          N(() => L(E, e(i) || a())), _(P, D);
        };
        U(W, (P) => {
          (e(i) || a()) && P(H);
        });
      }
      N(
        (P, D) => {
          ge(M, "title", e(r)), T.disabled = e(o), L(z, e(o) ? "Choosing…" : "Choose…"), A = Ve(I, 1, "menu", null, A, P), I.disabled = D, L(R, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), xt("submit", m, (P) => {
        P.preventDefault(), p(e(r));
      }), ys(M, () => e(r), (P) => h(r, P)), G("click", T, d), _(g, k);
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
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), u = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), c = (k) => e(u) ? $n(k) : vt(k), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ q(() => e(d) > 0.05 ? $g(e(l).left) : ""), g = /* @__PURE__ */ q(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), w = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Wi(n, {
      get title() {
        return e(k);
      },
      children: (b, m) => {
        var y = m1(), M = We(y), T = f(M), z = v(M, 2);
        {
          var I = (A) => {
            var R = p1(), W = We(R);
            Us(W, () => e(i), (K) => {
              var Z = i1();
              let se;
              var ee = f(Z);
              let de;
              N(
                (te) => {
                  se = Ve(Z, 1, "track svelte-1p70u5a", null, se, { unknown: t.running && !e(d) }), ge(Z, "aria-label", a[e(o)[e(i)]]), ge(Z, "aria-valuenow", te), de = Wt(ee, "", de, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(K, Z);
            });
            var H = v(W, 2), P = f(H), D = f(P), E = v(P, 2), F = f(E), j = v(H, 2);
            St(j, 22, () => e(o), (K) => K, (K, Z, se) => {
              var ee = u1();
              let de;
              var te = f(ee), Q = f(te);
              {
                var ie = (Ae) => {
                  var V = c1();
                  _(Ae, V);
                };
                U(Q, (Ae) => {
                  e(se) < e(i) && Ae(ie);
                });
              }
              var ve = v(te);
              N(() => {
                ge(ee, "aria-current", e(se) === e(i) ? "step" : void 0), de = Ve(ee, 1, "svelte-1p70u5a", null, de, {
                  done: e(se) < e(i),
                  now: e(se) === e(i),
                  still: !t.running
                }), L(ve, ` ${a[Z] ?? ""}`);
              }), _(K, ee);
            });
            var oe = v(j, 2);
            {
              var ue = (K) => {
                var Z = f1(), se = f(Z), ee = f(se), de = f(ee), te = v(ee), Q = f(te), ie = v(se, 2);
                St(ie, 17, () => e(g), ([ve, Ae]) => ve, (ve, Ae) => {
                  var V = /* @__PURE__ */ q(() => gs(e(Ae), 2));
                  let we = () => e(V)[0], re = () => e(V)[1];
                  var pe = d1(), Ce = f(pe), Ne = f(Ce), Pe = v(Ce), Me = f(Pe);
                  N(
                    (Ke) => {
                      Ve(pe, 1, wl(we()), "svelte-1p70u5a"), L(Ne, Ke), L(Me, re());
                    },
                    [
                      () => t.batch?.files ? vt(t.batch.counts[we()] ?? 0) : "–"
                    ]
                  ), _(ve, pe);
                }), N(
                  (ve, Ae) => {
                    L(de, ve), L(Q, `found${Ae ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? vt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${$n(t.batch.bytes)}` : ""
                  ]
                ), _(K, Z);
              };
              U(oe, (K) => {
                e(s) || K(ue);
              });
            }
            var $ = v(oe, 2);
            {
              var ne = (K) => {
                var Z = v1(), se = v(f(Z), 2);
                G("click", se, function(...ee) {
                  t.onstop?.apply(this, ee);
                }), _(K, Z);
              }, me = (K) => {
                var Z = g1(), se = f(Z);
                let ee;
                var de = f(se), te = v(se, 2);
                {
                  var Q = (ve) => {
                    var Ae = h1();
                    G("click", Ae, function(...V) {
                      t.oncancel?.apply(this, V);
                    }), _(ve, Ae);
                  };
                  U(te, (ve) => {
                    e(s) || ve(Q);
                  });
                }
                var ie = v(te, 2);
                N(
                  (ve) => {
                    ee = Ve(se, 1, "svelte-1p70u5a", null, ee, ve), L(de, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), G("click", ie, function(...ve) {
                  t.oncontinue?.apply(this, ve);
                }), _(K, Z);
              };
              U($, (K) => {
                t.running ? K(ne) : K(me, -1);
              });
            }
            N(
              (K) => {
                L(D, `${K ?? ""} `), L(F, t.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${c(e(l).done)} of ${c(e(l).total)}` : ""
              ]
            ), _(A, R);
          };
          U(z, (A) => {
            t.running !== "drop" && A(I);
          });
        }
        N(
          (A) => {
            ge(M, "title", t.batch?.source), L(T, `${A ?? ""} `);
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
  let a = /* @__PURE__ */ X(null), r = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(Ht(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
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
    } catch (m) {
      await u(), h(r, m.message, !0);
    }
  }
  Et(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], m = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : m ?? "Add photos";
  }), _n(() => {
    let b = 0;
    const m = async () => {
      (e(a) === null || e(a).running || !e(r)) && await u(), b = setTimeout(m, e(a)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(b);
  });
  function d() {
    h(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var p = aa(), g = We(p);
  {
    var w = (b) => {
      {
        let m = /* @__PURE__ */ q(() => e(a).error || e(r));
        n1(b, {
          get batch() {
            return e(l);
          },
          onadd: () => c(za.add),
          oncancel: () => c(za.drop),
          get error() {
            return e(m);
          }
        });
      }
    }, k = (b) => {
      var m = y1(), y = We(m);
      zo(y, {});
      var M = v(y, 2), T = f(M);
      {
        var z = (H) => {
          var P = _1(), D = f(P);
          N(() => L(D, e(r) || "Loading…")), _(H, P);
        }, I = (H) => {
          var P = b1();
          _(H, P);
        }, A = (H) => {
          {
            let P = /* @__PURE__ */ q(() => e(r) || e(a).error);
            l1(H, {
              onscan: (D) => c(() => za.scan(D)),
              get error() {
                return e(P);
              }
            });
          }
        }, R = (H) => {
          fp(H, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, W = (H) => {
          {
            let P = /* @__PURE__ */ q(() => e(i) === "start" ? null : e(l)), D = /* @__PURE__ */ q(() => e(r) || e(a).error);
            w1(H, {
              get batch() {
                return e(P);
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
        U(T, (H) => {
          e(a) === null ? H(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? H(A, 2) : e(i) === "done" && !e(a).running ? H(R, 3) : H(W, -1) : H(I, 1);
        });
      }
      _(b, m);
    };
    U(g, (b) => {
      e(i) === "review" && !e(a).running ? b(w) : b(k, -1);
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
    (w, k) => {
      Ve(l, 1, wl(t()), "svelte-1vgp6n7"), L(i, a()), L(d, w), L(g, k);
    },
    [
      () => r() === void 0 ? "…" : vt(r()),
      () => r() === void 0 ? "" : $n(s())
    ]
  ), _(n, o);
};
var R1 = /* @__PURE__ */ S('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), P1 = /* @__PURE__ */ S('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function z1(n, t) {
  zt(t, !0);
  let a = ce(t, "counts", 3, null), r = ce(t, "files", 3, null), s = ce(t, "filesAt", 3, null), o = ce(t, "stale", 3, !1), l = ce(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var u = P1(), c = f(u);
  let d;
  var p = v(f(c), 2), g = f(p);
  Do(g, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = v(g, 2);
  Do(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(c, 2), b = v(f(k), 2), m = f(b);
  let y;
  var M = f(m);
  Do(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var T = v(M, 2);
  Do(T, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = v(m, 2), I = f(z), A = v(b, 2);
  let R;
  var W = f(A);
  {
    var H = (F) => {
      var j = cn("This can take half a minute.");
      _(F, j);
    }, P = (F) => {
      var j = cn("Rules changed since this count. Recounting can take half a minute.");
      _(F, j);
    }, D = (F) => {
      var j = cn();
      N(() => L(j, `Saved rules only, counted at ${s() ?? ""}.`)), _(F, j);
    }, E = (F) => {
      var j = cn("Not counted yet.");
      _(F, j);
    };
    U(W, (F) => {
      e(i) ? F(H) : o() ? F(P, 1) : r() ? F(D, 2) : F(E, -1);
    });
  }
  N(() => {
    d = Ve(c, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Ve(m, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), z.disabled = e(i), L(I, e(i) ? "Counting…" : "Recount"), R = Ve(A, 1, "svelte-1vgp6n7", null, R, { stale: o() });
  }), G("click", z, function(...F) {
    t.onfiles?.apply(this, F);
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
  let a = ce(t, "dimensions", 19, () => []), r = ce(t, "filters", 19, () => ({})), s = ce(t, "onfilter", 3, () => {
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
  }, i = (z) => {
    const [I, A] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return I !== void 0 && A !== void 0 && I !== A;
  };
  let u = /* @__PURE__ */ X(Ht(Dc)), c = /* @__PURE__ */ X("");
  const d = (z) => r()[z] ?? [], p = /* @__PURE__ */ q(() => a().find((z) => z.name === e(u)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: I }) => !z && I.length > 3) ?? // a list worth a look
  a()[0]), g = /* @__PURE__ */ q(() => e(c).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ q(() => (e(p)?.options ?? []).filter((z) => e(g).every((I) => z.label.toLowerCase().includes(I))));
  function k(z) {
    h(u, Dc = z, !0), h(c, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(c) || (z.preventDefault(), z.stopPropagation(), h(c, ""));
  }
  var m = U1(), y = f(m);
  St(y, 23, a, (z) => z.name, (z, I, A, R) => {
    const W = /* @__PURE__ */ q(() => d(e(I).name).length);
    var H = N1();
    let P;
    var D = f(H), E = f(D), F = v(D, 2);
    {
      var j = (oe) => {
        var ue = C1(), $ = f(ue);
        N(() => L($, e(W))), _(oe, ue);
      };
      U(F, (oe) => {
        e(W) && oe(j);
      });
    }
    N(
      (oe) => {
        P = Ve(H, 1, "item kind svelte-19tg5h7", null, P, oe), ge(H, "aria-selected", e(I) === e(p)), ge(H, "data-current", e(I) === e(p)), L(E, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(p),
          starts: i(e(A))
        })
      ]
    ), G("click", H, () => k(e(I).name)), _(z, H);
  });
  var M = v(y, 2);
  {
    var T = (z) => {
      var I = W1(), A = f(I), R = f(A), W = f(R), H = v(R, 2);
      {
        var P = (ne) => {
          var me = I1();
          G("click", me, () => location.assign("/people")), _(ne, me);
        }, D = (ne) => {
          var me = D1();
          G("click", me, () => location.assign("/accounts")), _(ne, me);
        };
        U(H, (ne) => {
          e(p).name === "person" && !mn ? ne(P) : e(p).name === "person" && hs && ne(D, 1);
        });
      }
      var E = v(H, 2);
      {
        var F = (ne) => {
          var me = j1();
          G("click", me, () => s()(e(p).name, [])), _(ne, me);
        }, j = /* @__PURE__ */ q(() => d(e(p).name).length);
        U(E, (ne) => {
          e(j) && ne(F);
        });
      }
      var oe = v(A, 2);
      {
        var ue = (ne) => {
          var me = F1();
          N(() => ge(me, "aria-label", `Search ${e(p).title ?? ""}`)), G("keydown", me, b), ys(me, () => e(c), (K) => h(c, K)), _(ne, me);
        };
        U(oe, (ne) => {
          e(p).options.length > o && ne(ue);
        });
      }
      var $ = v(oe, 2);
      St(
        $,
        21,
        () => e(w),
        (ne) => ne.value,
        (ne, me) => {
          const K = /* @__PURE__ */ q(() => O1(e(p), r(), e(me).value));
          var Z = H1();
          let se;
          var ee = f(Z), de = v(ee, 2), te = f(de), Q = v(de, 2);
          {
            var ie = (ve) => {
              var Ae = B1(), V = f(Ae);
              N((we) => L(V, we), [() => vt(e(me).count)]), _(ve, Ae);
            };
            U(Q, (ve) => {
              e(me).count !== null && ve(ie);
            });
          }
          N(() => {
            se = Ve(Z, 1, "item", null, se, { on: e(K) }), ge(Z, "role", e(p).one ? "radio" : "checkbox"), ge(Z, "aria-checked", e(K)), ge(Z, "title", e(me).label), Ve(ee, 1, wl(e(p).one ? "tickmark" : "box")), L(te, e(me).label);
          }), G("click", Z, () => s()(e(p).name, L1(e(p), r(), e(me).value))), _(ne, Z);
        },
        (ne) => {
          var me = q1(), K = f(me);
          N((Z) => L(K, Z), [
            () => e(c) ? `Nothing matches “${e(c).trim()}”` : "Nothing here"
          ]), _(ne, me);
        }
      ), N(() => {
        ge(I, "aria-label", e(p).title), L(W, e(p).title), ge($, "role", e(p).one ? "radiogroup" : null), ge($, "aria-label", e(p).one ? e(p).title : null);
      }), _(z, I);
    };
    U(M, (z) => {
      e(p) && z(T);
    });
  }
  _(n, m), Ot();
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
  let a = ce(t, "groups", 19, () => []), r = ce(t, "mix", 19, () => ({})), s = ce(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ X(Ht({ ...r() }));
  const l = Id((y) => s()(y), 220);
  Ed(() => l.now(ac(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((y) => y.sliders));
  function u(y, M) {
    h(o, K1(e(o), y, M), !0), l(ac(e(o)));
  }
  function c(y) {
    h(o, y, !0), l.now(y);
  }
  var d = $1(), p = f(d), g = v(f(p), 2), w = v(g, 2);
  {
    var k = (y) => {
      var M = J1();
      G("click", M, () => c({})), _(y, M);
    }, b = /* @__PURE__ */ q(() => Qd(e(o)));
    U(w, (y) => {
      e(b) && y(k);
    });
  }
  var m = v(p, 2);
  St(m, 21, a, (y) => y.title, (y, M) => {
    var T = Q1(), z = f(T), I = f(z), A = v(z, 2);
    St(A, 17, () => e(M).sliders, (R) => R.name, (R, W) => {
      const H = /* @__PURE__ */ q(() => Y1(e(o), e(W)));
      var P = Z1();
      let D;
      var E = f(P), F = f(E), j = v(E, 2);
      let oe;
      var ue = f(j);
      N(
        ($) => {
          ge(P, "title", e(W).about), D = Ve(P, 1, "svelte-1t49skv", null, D, { moved: e(W).name in e(o) }), L(F, e(W).label), oe = Wt(j, "", oe, { "--at": (e(H) + 100) / 200 }), wr(ue, e(H)), ge(ue, "aria-label", e(W).label), ge(ue, "aria-valuetext", $);
        },
        [
          () => e(H) === 0 ? "Not counted" : `${Math.abs(e(H))}% ${e(H) < 0 ? "less" : "more"}`
        ]
      ), G("input", ue, ($) => u(e(W), $.currentTarget.valueAsNumber)), G("dblclick", ue, () => u(e(W), e(W).start)), _(R, P);
    }), N(() => L(I, e(M).title)), _(y, T);
  }), G("click", g, () => c(G1(e(i)))), _(n, d), Ot();
}
Bt(["click", "input", "dblclick"]);
var em = /* @__PURE__ */ S('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function io(n, t) {
  zt(t, !0);
  let a = ce(t, "left", 3, 0), r = /* @__PURE__ */ X(null);
  _n(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = em();
  let o;
  var l = f(s);
  Po(l, () => t.children), Cn(s, (i) => h(r, i), () => e(r)), On(s, (i) => Ln?.(i)), N(() => {
    ge(s, "aria-label", t.label), o = Wt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), G("keydown", s, function(...i) {
    yl?.apply(this, i);
  }), _a(1, s, () => sl, () => ({ duration: 180 })), _a(2, s, () => sl, () => ({ duration: 110 })), _(n, s), Ot();
}
Bt(["keydown"]);
var tm = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), nm = /* @__PURE__ */ S('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), am = /* @__PURE__ */ S('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), rm = /* @__PURE__ */ S("<!> <!>", 1), sm = /* @__PURE__ */ S('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), om = /* @__PURE__ */ S('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function ef(n, t) {
  zt(t, !0);
  let a = ce(t, "offered", 3, null), r = ce(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ce(t, "none", 3, !1), o = ce(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? a()?.default);
  let u = /* @__PURE__ */ X(null);
  function c(T) {
    const z = { ...t.stacking, ...T };
    r().photos > 0 ? h(u, z, !0) : o()(z);
  }
  function d(T) {
    T !== e(i) && c({ level: T === a().default ? null : T });
  }
  var p = om(), g = f(p), w = v(f(g), 2);
  let k;
  var b = v(g, 2);
  {
    var m = (T) => {
      var z = rm(), I = We(z);
      {
        var A = (H) => {
          var P = nm(), D = v(f(P), 2);
          St(D, 21, () => e(l), (j) => j.value, (j, oe) => {
            var ue = tm();
            let $;
            var ne = f(ue);
            N(() => {
              $ = Ve(ue, 1, "segment", null, $, { on: e(oe).value === e(i) }), ge(ue, "aria-checked", e(oe).value === e(i)), L(ne, e(oe).label);
            }), G("click", ue, () => d(e(oe).value)), _(j, ue);
          });
          var E = v(D, 2), F = f(E);
          N((j) => L(F, j), [
            () => e(l).find((j) => j.value === e(i))?.hint ?? ""
          ]), _(H, P);
        };
        U(I, (H) => {
          e(l).length && H(A);
        });
      }
      var R = v(I, 2);
      {
        var W = (H) => {
          var P = am();
          _(H, P);
        };
        U(R, (H) => {
          s() && H(W);
        });
      }
      _(T, z);
    };
    U(b, (T) => {
      t.stacking.on && T(m);
    });
  }
  var y = v(b, 2);
  {
    var M = (T) => {
      var z = sm(), I = f(z), A = f(I), R = v(I, 2), W = f(R), H = v(W, 2);
      N(
        (P) => L(A, `This clears your selection of ${P ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => vt(r().photos)]
      ), G("click", W, () => h(u, null)), G("click", H, () => {
        const P = e(u);
        h(u, null), o()(P);
      }), _(T, z);
    };
    U(y, (T) => {
      e(u) && T(M);
    });
  }
  N(() => {
    ge(g, "aria-checked", t.stacking.on), k = Ve(w, 1, "switch", null, k, { on: t.stacking.on });
  }), G("click", g, () => c({ on: !t.stacking.on })), _(n, p), Ot();
}
Bt(["click"]);
var lm = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), im = /* @__PURE__ */ S('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), cm = /* @__PURE__ */ S('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function tf(n, t) {
  zt(t, !0);
  let a = ce(t, "disabled", 3, !1);
  var r = cm(), s = v(f(r), 2);
  St(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = im(), u = f(i);
    {
      var c = (k) => {
        var b = lm();
        N(() => ge(b, "src", `/f/${e(l).face ?? ""}`)), _(k, b);
      };
      U(u, (k) => {
        e(l).face && k(c);
      });
    }
    var d = v(u, 2), p = f(d), g = v(d, 2), w = f(g);
    N(
      (k) => {
        i.disabled = a(), L(p, `Not ${e(l).name ?? ""}`), L(w, `${k ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => vt(e(l).photos)]
    ), G("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), Ot();
}
Bt(["click"]);
var um = /* @__PURE__ */ S('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function dm(n, t) {
  zt(t, !0);
  let a = ce(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ X(null);
  const o = /* @__PURE__ */ q(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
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
  }), Cn(l, (c) => h(s, c), () => e(s)), On(l, (c) => Ln?.(c)), N(() => i = Wt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), G("keydown", l, function(...c) {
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
    const w = Math.round(xl(n[g]) * Wc) / Wc, k = s ? Ur(n, g, s) : d;
    l[g - t + 1] = l[g - t] + w, i[g - t + 1] = i[g - t] + w * af(r, n[g]), u[g - t + 1] = u[g - t] + (k === d ? 0 : 1), d = k;
  }
  const p = (g, w) => u[w - t] - u[g - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (g, w) => l[w - t] - l[g - t],
    /** How many days start from `a` up to `b`. */
    started: p,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (g) => p(g, g + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(g, w) {
      const k = p(g + 1, w), b = o ? (il + Dn) * p(g, w) + rf * k : (Gi - Dn) * k;
      return (a - Dn * (w - g - 1) - b + i[w - t] - i[g - t]) / (l[w - t] - l[g - t]);
    }
  };
}
function Pm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const u = t - n, c = new Uint8Array(u);
  for (let b = n, m; b < t; b = m) {
    for (m = b + 1; m < t && !l(m); ) m++;
    (s || !l(b) || o(b, m) < a * wm) && c.fill(1, b - n, m - n);
  }
  const d = (b) => b === n || b === t || l(b) || c[b - n] === 1, p = new Float64Array(u + 1).fill(1 / 0), g = new Int32Array(u + 1), w = new Uint8Array(u + 1);
  p[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const m = b === t ? r : l(b), y = c[b - 1 - n];
    for (let M = b - 1; M >= n && !(c[M - n] !== y || y && !s && i(M + 1, b)); M--) {
      if (!d(M)) continue;
      const T = o(M, b);
      let z = Math.log(T / a) ** 2;
      if (T < a && z >= p[b - n]) break;
      let I = 0;
      if (T > a) {
        const R = _m + (m ? bm : ym) * (1 - a / T);
        b === t && !r ? z = 0 : !s && R < z && ([z, I] = [R, 1]);
      }
      s && !l(M) && i(M + 1, b) && (z += km);
      const A = p[M - n] + z;
      A < p[b - n] && (p[b - n] = A, g[b - n] = M, w[b - n] = I);
    }
  }
  const k = [];
  for (let b = t; b > n; b = k[0].from) {
    const m = g[b - n];
    k.unshift({ from: m, to: b, height: o(m, b), short: w[b - n] === 1 });
  }
  return k;
}
function zm(n, t, a, r, s, o, l, i, u) {
  const c = r || !l ? n.length : n.length - Vi, d = Rm(n, t, a, o, l, i), p = a <= Mm && u >= nf, g = p ? a * Tm : u / (1 + mm * u / a), w = p ? a * Em : Sm, k = a <= xm;
  let b = t, m = t;
  for (; b < c; ) {
    for (; m < c && d.wide(b, m) * g < a * Hc; ) m++;
    const y = d.wide(b, m) * g < a * Hc;
    if (y && !r) break;
    const M = Pm(b, m, g, y, k, d);
    y || (M.length = Math.max(1, M.length - pm));
    for (const T of M) {
      const z = T.short || T.height > w;
      s(T.from, T.to, Math.round(z ? g : T.height), z), b = T.to;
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
  return zm(t, a, r, s, (g, w, k, b = !1) => {
    const m = [];
    for (let z = g; l && z < w; z++) {
      if (!pi(t, z, l)) continue;
      const I = Ur(t, z, l), R = z === 0 || Gn(t[z]) !== Gn(t[z - 1]) ? void 0 : Ur(t, z - 1, l);
      m.push({ at: z, day: I, month: R === void 0 || I?.slice(0, 7) !== R?.slice(0, 7) });
    }
    const y = Gn(t[g]), M = y > 0 && (g === 0 || Gn(t[g - 1]) !== y), T = (m.length && !i ? gi + (g > 0 && !M ? gm : 0) : 0) + (M ? sf : 0);
    n.push({ top: d + T, height: k, from: g, to: w, lead: T, loose: b, days: m, beside: i, part: M ? y : 0 }), d += T + k + Dn;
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
  const a = (p, g = Zt, w = Zt, k = Zt, b = Zt, m = Zt, y = Zt, M = Zt, T = Zt) => {
    const z = /* @__PURE__ */ q(() => wo(t.size, g()));
    var I = Dm(), A = f(I), R = f(A);
    N(() => {
      ge(I, "title", k()), ge(I, "aria-label", w()), ge(I, "aria-disabled", e(z) === null), ge(R, "x", b()), ge(R, "y", m()), ge(R, "width", y()), ge(R, "height", M()), ge(R, "rx", T());
    }), G("click", I, () => e(z) !== null && t.onzoom(e(z))), _(p, I);
  }, r = /* @__PURE__ */ q(() => lf(t.size));
  function s(p) {
    const g = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!g) return;
    p.preventDefault();
    const w = wo(t.size, g, Ji);
    w !== null && t.onzoom(w);
  }
  var o = jm(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let u;
  var c = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (p) => {
      u = Wt(i, "", u, { "--at": e(r) / 100 }), ge(c, "aria-valuetext", `${p ?? ""} pixels tall`), wr(c, e(r));
    },
    [() => Ds(t.size)]
  ), G("keydown", c, s), G("input", c, (p) => t.onzoom(cf(p.currentTarget.valueAsNumber))), _(n, o), Ot();
}
Bt(["click", "keydown", "input"]);
var Fm = /* @__PURE__ */ S('<span class="badge"> </span>'), Bm = /* @__PURE__ */ S("Filters<!>", 1), Hm = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), qm = /* @__PURE__ */ S('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Wm = /* @__PURE__ */ S('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Um = /* @__PURE__ */ S('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Ym = /* @__PURE__ */ S('<button class="link svelte-zne36e">Clear all</button>'), Km = /* @__PURE__ */ S("<div><!> <!></div>"), Gm = /* @__PURE__ */ S('<button class="menu on viewing svelte-zne36e" title="Back to Accounts"><span class="svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Vm = /* @__PURE__ */ S('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Xm = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Jm = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), Zm = /* @__PURE__ */ S('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Qm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), $m = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), e0 = /* @__PURE__ */ S('<!> <button class="item" data-item=""><span class="name"> </span></button>', 1), t0 = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), n0 = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col=""><!></div>'), a0 = /* @__PURE__ */ S('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), r0 = /* @__PURE__ */ S("<button>Stack these</button>"), s0 = /* @__PURE__ */ S('<button class="menu go"> </button>'), o0 = /* @__PURE__ */ S('<span class="in svelte-zne36e"> </span>'), l0 = /* @__PURE__ */ S('<button><span class="name svelte-zne36e"> </span> <!></button>'), i0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), c0 = /* @__PURE__ */ S('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), u0 = /* @__PURE__ */ S('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), d0 = /* @__PURE__ */ S('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), f0 = /* @__PURE__ */ S('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function v0(n, t) {
  zt(t, !0);
  const a = (Be, _t = Zt, Dt) => {
    let Pt = /* @__PURE__ */ Mo(() => Si(Dt?.(), !1));
    var Mt = Hm();
    let Vt;
    var an = f(Mt);
    {
      var Te = ($e) => {
        var ft = cn();
        N(() => L(ft, e(Ae))), _($e, ft);
      }, Ee = ($e) => {
        var ft = cn("Style");
        _($e, ft);
      }, tt = ($e) => {
        var ft = Bm(), At = v(We(ft));
        {
          var Ut = (Ct) => {
            var Yt = Fm(), Lt = f(Yt);
            N(() => L(Lt, e(V))), _(Ct, Yt);
          };
          U(At, (Ct) => {
            e(V) && Ct(Ut);
          });
        }
        _($e, ft);
      }, Je = ($e) => {
        var ft = cn();
        N(() => L(ft, i().on ? "Stacks" : "Stacks off")), _($e, ft);
      };
      U(an, ($e) => {
        _t() === "sort" ? $e(Te) : _t() === "mix" ? $e(Ee, 1) : _t() === "filters" ? $e(tt, 2) : $e(Je, -1);
      });
    }
    N(() => {
      Vt = Ve(Mt, 1, "menu svelte-zne36e", null, Vt, { open: e(Z) === _t(), on: e(Pt) }), ge(Mt, "aria-expanded", e(Z) === _t());
    }), G("click", Mt, ($e) => Ke(_t(), $e)), _(Be, Mt);
  };
  let r = ce(t, "facets", 3, null), s = ce(t, "filters", 19, () => ({})), o = ce(t, "sort", 3, "newest"), l = ce(t, "dates", 3, null), i = ce(t, "stacking", 19, () => ({ on: !1, level: null })), u = ce(t, "total", 3, null), c = ce(t, "tiles", 3, null), d = ce(t, "stacked", 3, null), p = ce(t, "loading", 3, !1), g = ce(t, "day", 3, null), w = ce(t, "selecting", 3, !1), k = ce(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ce(t, "onfilter", 3, () => {
  }), m = ce(t, "onsort", 3, () => {
  }), y = ce(t, "mixes", 3, null), M = ce(t, "mix", 19, () => ({})), T = ce(t, "onmix", 3, () => {
  }), z = ce(t, "ondates", 3, () => {
  }), I = ce(t, "onstack", 3, () => {
  }), A = ce(t, "onzoom", 3, () => {
  }), R = ce(t, "onclear", 3, () => {
  }), W = ce(t, "onday", 3, () => {
  }), H = ce(t, "onleaveday", 3, () => {
  }), P = ce(t, "onselecting", 3, () => {
  }), D = ce(t, "oncopy", 3, () => {
  }), E = ce(t, "ondeselect", 3, () => {
  }), F = ce(t, "onstackthese", 3, null), j = ce(t, "ontakeout", 3, null), oe = ce(t, "seeingOut", 3, !1), ue = ce(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = ce(t, "onnot", 3, () => {
  }), ne = ce(t, "fixing", 3, !1), me = ce(t, "ontriage", 3, () => {
  }), K = ce(t, "onsignout", 3, null), Z = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), se = /* @__PURE__ */ X(null), ee = /* @__PURE__ */ X(0), de = /* @__PURE__ */ X(null);
  const te = /* @__PURE__ */ q(() => c() ?? u()), Q = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), ie = /* @__PURE__ */ q(() => Vd(r(), s())), ve = /* @__PURE__ */ q(() => r()?.sorts ?? []), Ae = /* @__PURE__ */ q(() => e(ve).find((Be) => Be.value === o())?.label ?? o()), V = /* @__PURE__ */ q(() => Object.values(s()).reduce((Be, _t) => Be + _t.length, 0)), we = /* @__PURE__ */ q(() => Xd(e(ie), s()));
  function re(Be) {
    b()(Be.dimension, s()[Be.dimension].filter((_t) => _t !== Be.value));
  }
  let pe = /* @__PURE__ */ X(!1);
  const Ce = /* @__PURE__ */ q(() => e(Z) === "filters" ? e(pe) : e(we).length > 0), Ne = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Pe = /* @__PURE__ */ q(() => Math.min(Ne[e(Z)] ?? 0, e(ee))), Me = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(de)?.offsetLeft ?? 0) - 13, e(ee) - e(Pe))));
  function Ke(Be, _t) {
    h(de, _t.currentTarget, !0), h(pe, e(we).length > 0), h(Z, e(Z) === Be ? "" : Be, !0);
  }
  function Re() {
    h(Z, ""), e(de)?.focus({ preventScroll: !0 });
  }
  function Xe(Be) {
    Be.key === "Escape" && e(Z) && Re();
  }
  let et = /* @__PURE__ */ X(
    0
    // of the button the list of who is selected stands over
  );
  function dt(Be) {
    const { left: _t, width: Dt } = Be.currentTarget.getBoundingClientRect();
    h(et, _t + Dt / 2), Ke("who", Be);
  }
  function Fe(Be) {
    h(Z, ""), $()(Be);
  }
  function Qe(Be) {
    e(Z) && !Be.target.closest(".popover, [aria-haspopup]") && h(Z, "");
  }
  function _e(Be) {
    e(Z) && !Be.target.closest(".popover, [aria-haspopup]") && h(Z, "");
  }
  Et(() => {
    g()?.day, h(Z, "");
  }), _n(() => {
    const Be = new ResizeObserver(([_t]) => {
      const Dt = Math.round(_t.borderBoxSize?.[0]?.blockSize ?? _t.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Dt + "px");
    });
    return Be.observe(e(se)), () => {
      Be.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var xe = f0();
  xt("keydown", wn, Xe), xt("pointerdown", wn, Qe), xt("focusin", wn, _e);
  var Le = We(xe), He = f(Le), rt = f(He);
  let nt;
  var bt = f(rt), le = f(bt), B = f(le), ye = v(le, 2), Oe = f(ye), ot = v(ye, 2);
  {
    var pt = (Be) => {
      var _t = qm(), Dt = v(We(_t), 2), Pt = f(Dt), Mt = v(Dt, 2), Vt = f(Mt);
      N(
        (an) => {
          L(Pt, an), L(Vt, e(Q) === 1 ? "stack" : "stacks");
        },
        [() => vt(e(Q))]
      ), _(Be, _t);
    };
    U(ot, (Be) => {
      e(Q) && Be(pt);
    });
  }
  On(rt, (Be) => Ln?.(Be));
  var Ue = v(He, 2), je = f(Ue);
  let st;
  var gt = f(je);
  {
    var yt = (Be) => {
      var _t = Wm(), Dt = We(_t), Pt = f(Dt), Mt = v(Dt, 2), Vt = f(Mt), an = v(Vt, 2), Te = f(an), Ee = v(an, 2), tt = v(Mt, 2), Je = f(tt);
      a(Je, () => "stacks", () => !i().on);
      var $e = v(Je, 2);
      Uc($e, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var ft = v($e, 2);
      ii(ft, {}), N(
        (At, Ut, Ct) => {
          ge(Vt, "title", At), Vt.disabled = !g().previous, L(Te, Ut), ge(Ee, "title", Ct), Ee.disabled = !g().next;
        },
        [
          () => g().previous ? xr(g().previous) : "No earlier photos",
          () => xr(g().day),
          () => g().next ? xr(g().next) : "No later photos"
        ]
      ), G("click", Pt, () => H()()), G("click", Vt, () => W()(g().previous)), G("click", Ee, () => W()(g().next)), _(Be, _t);
    }, mt = (Be) => {
      var _t = Vm(), Dt = We(_t), Pt = f(Dt);
      a(Pt, () => "sort");
      var Mt = v(Pt, 2);
      {
        var Vt = (Ft) => {
          {
            let un = /* @__PURE__ */ q(() => Qd(M()));
            a(Ft, () => "mix", () => e(un));
          }
        };
        U(Mt, (Ft) => {
          y() && Ft(Vt);
        });
      }
      var an = v(Mt, 2);
      a(an, () => "filters", () => e(V) > 0);
      var Te = v(an, 2);
      a(Te, () => "stacks", () => !i().on);
      var Ee = v(Te, 2);
      let tt;
      var Je = v(Ee, 2);
      {
        var $e = (Ft) => {
          var un = Km();
          let Mn;
          var fn = f(un);
          St(fn, 17, () => e(we), (Xt) => Xt.dimension + " " + Xt.value, (Xt, pn) => {
            var $t = Um(), Qt = f($t), en = f(Qt);
            N(() => {
              ge($t, "title", `${e(pn).title ?? ""}: ${e(pn).label ?? ""}`), ge($t, "aria-label", `Remove ${e(pn).title ?? ""}: ${e(pn).label ?? ""}`), L(en, e(pn).label);
            }), G("click", $t, () => re(e(pn))), _(Xt, $t);
          });
          var Nn = v(fn, 2);
          {
            var En = (Xt) => {
              var pn = Ym();
              G("click", pn, () => R()()), _(Xt, pn);
            };
            U(Nn, (Xt) => {
              e(we).length > 1 && Xt(En);
            });
          }
          N(() => Mn = Ve(un, 1, "chips svelte-zne36e", null, Mn, { waiting: !e(Ce) })), _(Ft, un);
        };
        U(Je, (Ft) => {
          (e(we).length || e(Ce)) && Ft($e);
        });
      }
      var ft = v(Dt, 2), At = f(ft);
      {
        var Ut = (Ft) => {
          var un = Gm(), Mn = f(un), fn = f(Mn);
          N(() => L(fn, `Viewing as ${tr ?? ""}`)), G("click", un, () => K()()), _(Ft, un);
        };
        U(At, (Ft) => {
          tr && Ft(Ut);
        });
      }
      var Ct = v(At, 2);
      Uc(Ct, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var Yt = v(Ct, 2);
      ii(Yt, {});
      var Lt = v(Yt, 2);
      let kt;
      N(() => {
        tt = Ve(Ee, 1, "menu svelte-zne36e", null, tt, { on: w() }), ge(Ee, "aria-checked", w()), kt = Ve(Lt, 1, "menu round svelte-zne36e", null, kt, { open: e(Z) === "more" }), ge(Lt, "aria-expanded", e(Z) === "more");
      }), G("click", Ee, () => P()(!w())), G("click", Lt, (Ft) => Ke("more", Ft)), _(Be, _t);
    };
    U(gt, (Be) => {
      g() ? Be(yt) : Be(mt, -1);
    });
  }
  On(je, (Be) => Ln?.(Be));
  var ae = v(je, 2);
  {
    var ke = (Be) => {
      io(Be, {
        label: "Sort",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Pe);
        },
        children: (_t, Dt) => {
          var Pt = Qm(), Mt = We(Pt);
          St(Mt, 23, () => e(ve), (Te) => Te.value, (Te, Ee, tt) => {
            var Je = Xm();
            let $e;
            var ft = f(Je), At = f(ft);
            N(() => {
              $e = Ve(Je, 1, "item svelte-zne36e", null, $e, {
                pair: e(tt) > 0 && e(tt) % 2 === 0,
                on: e(Ee).value === o()
              }), ge(Je, "aria-checked", e(Ee).value === o()), ge(Je, "data-current", e(Ee).value === o()), L(At, e(Ee).label);
            }), G("click", Je, () => {
              m()(e(Ee).value), Re();
            }), _(Te, Je);
          });
          var Vt = v(Mt, 2);
          {
            var an = (Te) => {
              var Ee = Zm(), tt = v(f(Ee), 2);
              St(tt, 21, () => qi, (Je) => Je.value, (Je, $e) => {
                var ft = Jm();
                let At;
                var Ut = f(ft);
                N(() => {
                  At = Ve(ft, 1, "segment", null, At, { on: e($e).value === l() }), ge(ft, "aria-checked", e($e).value === l()), L(Ut, e($e).label);
                }), G("click", ft, () => z()(e($e).value)), _(Je, ft);
              }), _(Te, Ee);
            };
            U(Vt, (Te) => {
              l() !== null && Te(an);
            });
          }
          _(_t, Pt);
        },
        $$slots: { default: !0 }
      });
    }, qe = (Be) => {
      io(Be, {
        label: "Style",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Pe);
        },
        children: (_t, Dt) => {
          $d(_t, {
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
    }, at = (Be) => {
      io(Be, {
        label: "Filters",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Pe);
        },
        children: (_t, Dt) => {
          Jd(_t, {
            get dimensions() {
              return e(ie);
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
    }, ut = (Be) => {
      io(Be, {
        label: "Stacks",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Pe);
        },
        children: (_t, Dt) => {
          {
            let Pt = /* @__PURE__ */ q(() => r()?.stacking), Mt = /* @__PURE__ */ q(() => !p() && u() !== null && u() === c());
            ef(_t, {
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
                return e(Mt);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, wt = (Be) => {
      io(Be, {
        label: "More",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Pe);
        },
        children: (_t, Dt) => {
          var Pt = n0(), Mt = f(Pt);
          {
            var Vt = (Te) => {
              var Ee = e0(), tt = We(Ee);
              {
                var Je = (Ut) => {
                  var Ct = $m(), Yt = We(Ct), Lt = v(Yt, 2);
                  G("click", Yt, () => location.assign("/people")), G("click", Lt, () => location.assign("/accounts")), _(Ut, Ct);
                };
                U(tt, (Ut) => {
                  hs && Ut(Je);
                });
              }
              var $e = v(tt, 2), ft = f($e), At = f(ft);
              N(() => L(At, tr ? "Stop viewing" : "Sign out")), G("click", $e, () => K()()), _(Te, Ee);
            }, an = (Te) => {
              var Ee = t0(), tt = We(Ee), Je = v(tt, 2), $e = v(Je, 2), ft = v($e, 2);
              G("click", tt, () => location.assign("/add")), G("click", Je, () => location.assign("/people")), G("click", $e, () => me()()), G("click", ft, () => location.assign("/out")), _(Te, Ee);
            };
            U(Mt, (Te) => {
              K() ? Te(Vt) : Te(an, -1);
            });
          }
          _(_t, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    U(ae, (Be) => {
      e(Z) === "sort" ? Be(ke) : e(Z) === "mix" && y() ? Be(qe, 1) : e(Z) === "filters" ? Be(at, 2) : e(Z) === "stacks" ? Be(ut, 3) : e(Z) === "more" && Be(wt, 4);
    });
  }
  Cn(Le, (Be) => h(se, Be), () => e(se));
  var it = v(Le, 2);
  {
    var Rt = (Be) => {
      var _t = d0(), Dt = We(_t), Pt = f(Dt);
      {
        var Mt = (Ee) => {
          var tt = c0(), Je = We(tt), $e = f(Je), ft = f($e), At = v($e, 2), Ut = f(At), Ct = v(At, 2);
          {
            var Yt = ($t) => {
              var Qt = a0(), en = v(We(Qt), 2), ra = f(en), sa = v(en, 2), kn = f(sa);
              N(
                (da) => {
                  L(ra, da), L(kn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => vt(k().stacks)]
              ), _($t, Qt);
            };
            U(Ct, ($t) => {
              k().stacks && $t(Yt);
            });
          }
          var Lt = v(Je, 2);
          {
            var kt = ($t) => {
              var Qt = r0();
              let en;
              N(() => {
                en = Ve(Qt, 1, "menu", null, en, { go: !ue().theirs }), Qt.disabled = ne();
              }), G("click", Qt, () => F()()), _($t, Qt);
            };
            U(Lt, ($t) => {
              F() && $t(kt);
            });
          }
          var Ft = v(Lt, 2);
          {
            var un = ($t) => {
              var Qt = s0(), en = f(Qt);
              N(() => {
                Qt.disabled = ne(), L(en, oe() ? "Put back" : "Take out");
              }), G("click", Qt, () => j()()), _($t, Qt);
            };
            U(Ft, ($t) => {
              j() && $t(un);
            });
          }
          var Mn = v(Ft, 2);
          {
            var fn = ($t) => {
              const Qt = /* @__PURE__ */ q(() => {
                const { name: Jn, photos: Ye } = ue().one;
                return { name: Jn, photos: Ye };
              });
              var en = l0();
              let ra;
              var sa = f(en), kn = f(sa), da = v(sa, 2);
              {
                var lr = (Jn) => {
                  var Ye = o0(), ba = f(Ye);
                  N((Yr) => L(ba, `in ${Yr ?? ""}`), [() => vt(e(Qt).photos)]), _(Jn, Ye);
                };
                U(da, (Jn) => {
                  e(Qt).photos < k().photos && Jn(lr);
                });
              }
              N(() => {
                ra = Ve(en, 1, "menu not svelte-zne36e", null, ra, { go: ue().theirs }), en.disabled = ne(), ge(en, "title", `${e(Qt).name ?? ""} is in none of the selected photos`), L(kn, `Not ${e(Qt).name ?? ""}`);
              }), G("click", en, () => Fe(ue().one)), _($t, en);
            };
            U(Mn, ($t) => {
              ue().one && $t(fn);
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
                U(ra, (kn) => {
                  ue().one || kn(sa);
                });
              }
              N(() => {
                en = Ve(Qt, 1, "menu svelte-zne36e", null, en, { round: ue().one, open: e(Z) === "who" }), Qt.disabled = ne(), ge(Qt, "aria-label", ue().one ? "Somebody else who is not in these" : null), ge(Qt, "aria-expanded", e(Z) === "who");
              }), G("click", Qt, dt), _($t, Qt);
            };
            U(Nn, ($t) => {
              ue().all.length > 1 && $t(En);
            });
          }
          var Xt = v(Nn, 2), pn = v(Xt, 2);
          N(
            ($t) => {
              L(ft, $t), L(Ut, k().photos === 1 ? "photo" : "photos");
            },
            [() => vt(k().photos)]
          ), G("click", Xt, () => D()()), G("click", pn, () => E()()), _(Ee, tt);
        }, Vt = (Ee) => {
          var tt = u0(), Je = v(We(tt), 2);
          G("click", Je, () => P()(!1)), _(Ee, tt);
        };
        U(Pt, (Ee) => {
          k().photos ? Ee(Mt) : Ee(Vt, -1);
        });
      }
      On(Dt, (Ee) => Ln?.(Ee));
      var an = v(Dt, 2);
      {
        var Te = (Ee) => {
          dm(Ee, {
            get x() {
              return e(et);
            },
            get people() {
              return ue().all;
            },
            get disabled() {
              return ne();
            },
            onnot: Fe
          });
        };
        U(an, (Ee) => {
          e(Z) === "who" && ue().all.length && Ee(Te);
        });
      }
      _a(1, Dt, () => Ks, () => ({ duration: 180 })), _a(2, Dt, () => Ks, () => ({ duration: 120 })), _(Be, _t);
    };
    U(it, (Be) => {
      w() && !g() && Be(Rt);
    });
  }
  N(
    (Be) => {
      nt = Ve(rt, 1, "glass lifts tally svelte-zne36e", null, nt, { paired: i().on, loading: p() }), ge(rt, "aria-busy", p()), L(B, Be), L(Oe, e(te) === 1 ? "photo" : "photos"), st = Ve(je, 1, "glass lifts bar svelte-zne36e", null, st, { chipped: e(Ce) });
    },
    [() => e(te) === null ? "…" : vt(e(te))]
  ), sr(Ue, "clientWidth", (Be) => h(ee, Be)), _(n, xe), Ot();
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
  const i = getComputedStyle(n), u = +i.opacity, c = i.transform === "none" ? "" : i.transform, d = u * (1 - l), [p, g] = Yc(s), [w, k] = Yc(o);
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (b, m) => `
			transform: ${c} translate(${(1 - b) * p}${g}, ${(1 - b) * w}${k});
			opacity: ${u - d * m}`
  };
}
function g0(n, { delay: t = 0, duration: a = 400, easing: r = uf, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", u = parseFloat(o[i]), c = s === "y" ? ["top", "bottom"] : ["left", "right"], d = c.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), g = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * u}px;padding-${c[0]}: ${y * p}px;padding-${c[1]}: ${y * g}px;margin-${c[0]}: ${y * w}px;margin-${c[1]}: ${y * k}px;border-${c[0]}-width: ${y * b}px;border-${c[1]}-width: ${y * m}px;min-${i}: 0`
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
  N(() => ge(s, "d", a[t.name])), _(n, r);
}
var m0 = /* @__PURE__ */ S('<button class="back svelte-1rx2grp" aria-label="Back"><!></button>'), w0 = /* @__PURE__ */ S('<div class="head svelte-1rx2grp"><!> <h2> </h2></div>'), _0 = /* @__PURE__ */ S('<span class="n"> </span>'), b0 = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), y0 = /* @__PURE__ */ S('<p class="quiet foot svelte-1rx2grp" role="status">The sizes did not load. That needs a connection.</p>'), x0 = /* @__PURE__ */ S('<div role="radiogroup" aria-label="How much to keep on this phone"></div> <!>', 1), k0 = /* @__PURE__ */ S('<!> <p class="says svelte-1rx2grp"><!> To have them here again, you download them again. Your gallery still has every photo.</p> <div class="answers svelte-1rx2grp" data-row=""><button class="answer svelte-1rx2grp" data-item="" data-first="">Keep them</button> <button class="answer remove svelte-1rx2grp" data-item="">Remove</button></div>', 1), S0 = /* @__PURE__ */ S("<!> <!>", 1), M0 = /* @__PURE__ */ S('<strong class="svelte-1rx2grp">That did not work.</strong> Nothing has changed.', 1), T0 = /* @__PURE__ */ S('<section class="card update svelte-1rx2grp" aria-labelledby="update"><h2 id="update" class="svelte-1rx2grp">Update the app</h2> <p class="svelte-1rx2grp"> </p> <button class="answer go svelte-1rx2grp" data-item=""> </button> <p class="quiet svelte-1rx2grp" role="status"><!></p></section>'), E0 = /* @__PURE__ */ S('<div><div class="svelte-1rx2grp"></div></div>'), A0 = /* @__PURE__ */ S('<p class="sum svelte-1rx2grp"> </p>'), R0 = /* @__PURE__ */ S('<div><p class="now svelte-1rx2grp" role="status"><!> <strong> </strong></p> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>'), P0 = /* @__PURE__ */ S('<!> <!> <button class="item svelte-1rx2grp" data-item="" data-first=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <span class="link svelte-1rx2grp">Change</span></button>', 1), z0 = /* @__PURE__ */ S('<!> <p class="says svelte-1rx2grp">They open at once, with no connection needed.<!></p> <!>', 1), O0 = /* @__PURE__ */ S('<button class="item svelte-1rx2grp" data-item=""><span class="name">Android app <small class="svelte-1rx2grp"> </small></span> <span class="link svelte-1rx2grp">Get</span></button>'), L0 = /* @__PURE__ */ S("<br/> ", 1), C0 = /* @__PURE__ */ S('<!> <!> <!> <p class="quiet foot svelte-1rx2grp"> <!></p>', 1), N0 = /* @__PURE__ */ S('<div class="keep svelte-1rx2grp" data-col=""><!></div>');
function I0(n, t) {
  zt(t, !0);
  const a = (E, F = Zt) => {
    var j = w0(), oe = f(j);
    {
      var ue = (me) => {
        var K = m0(), Z = f(K);
        br(Z, { name: "back" }), G("click", K, z), _(me, K);
      };
      U(oe, (me) => {
        e(o) && me(ue);
      });
    }
    var $ = v(oe, 2), ne = f($);
    N(() => L(ne, F())), _(E, j);
  }, r = (E) => {
    var F = x0(), j = We(F);
    St(j, 21, () => e(p), ($) => $.edge, ($, ne) => {
      const me = /* @__PURE__ */ q(() => e(ne).edge === t.keeping.level);
      var K = b0();
      let Z;
      var se = f(K), ee = f(se), de = v(ee), te = f(de), Q = v(se, 2);
      {
        var ie = (ve) => {
          var Ae = _0(), V = f(Ae);
          N((we) => L(V, we), [() => $n(e(ne).bytes)]), _(ve, Ae);
        };
        U(Q, (ve) => {
          e(ne).bytes && ve(ie);
        });
      }
      N(() => {
        Z = Ve(K, 1, "item svelte-1rx2grp", null, Z, { on: e(me) }), ge(K, "aria-checked", e(me)), ge(K, "data-first", e(me) || void 0), K.disabled = !t.keeping.offers && !e(me) && e(ne).edge > 0, L(ee, e(ne).name), L(te, e(ne).hint);
      }), G("click", K, () => A(e(ne))), _($, K);
    });
    var oe = v(j, 2);
    {
      var ue = ($) => {
        var ne = y0();
        _($, ne);
      };
      U(oe, ($) => {
        t.keeping.unasked && $(ue);
      });
    }
    _(E, F);
  };
  let s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(null);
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
  }, c = [384, 768, 1536, xo], d = ({ edge: E, bytes: F = 0 }) => {
    const [j, oe] = u[E] ?? [`Up to ${E} pixels`, "To zoom in further"];
    return { edge: E, bytes: F, name: j, hint: oe };
  }, p = /* @__PURE__ */ q(() => [
    i,
    ...(t.keeping.offers ?? c.map((E) => ({ edge: E }))).map(d)
  ]), g = /* @__PURE__ */ q(() => d({ edge: t.keeping.level })), w = /* @__PURE__ */ q(() => t.keeping.closed || !!/** @type {any} */
  navigator.connection?.type), k = /* @__PURE__ */ q(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), b = /* @__PURE__ */ q(() => t.keeping.total ? `${$n(t.keeping.done)} of ${$n(t.keeping.total)}` : ""), m = /* @__PURE__ */ q(() => t.keeping.closed ? "Goes on with the app closed." : "Leave this open until it is done."), y = /* @__PURE__ */ q(() => ({
    working: e(b) ? ["Downloading", e(b), e(m)] : ["Starting…", "", e(m)],
    sealing: [
      "Encrypting",
      e(b),
      `These are the photos already here. ${e(m)}`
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
  const z = () => T(() => e(l) ? h(l, null) : h(o, !1));
  function I(E) {
    h(l, null), h(o, !1), t.onkeep(E);
  }
  const A = (E) => T(() => {
    E.edge === t.keeping.level ? h(o, !1) : E.edge < t.keeping.level && M(E) !== 0 ? h(l, E, !0) : I(E.edge);
  });
  Et(() => e(o) ? Wr(z) : void 0), Et(() => e(l) ? Wr(z) : void 0);
  var R = N0();
  xt("online", wn, () => t.onlook());
  var W = f(R);
  {
    var H = (E) => {
      var F = k0(), j = We(F);
      a(j, () => e(l).edge ? "Remove the larger photos?" : "Remove all kept photos?");
      var oe = v(j, 2), ue = f(oe);
      {
        var $ = (se) => {
          var ee = cn();
          N((de) => L(ee, `This takes ${de ?? ""} off this phone.`), [() => $n(M(e(l)))]), _(se, ee);
        }, ne = /* @__PURE__ */ q(() => M(e(l)));
        U(ue, (se) => {
          e(ne) && se($);
        });
      }
      var me = v(oe, 2), K = f(me), Z = v(K, 2);
      G("click", K, z), G("click", Z, () => T(() => I(e(l).edge))), _(E, F);
    }, P = (E) => {
      var F = S0(), j = We(F);
      a(j, () => "How much to keep");
      var oe = v(j, 2);
      r(oe), _(E, F);
    }, D = (E) => {
      var F = C0(), j = We(F);
      {
        var oe = (te) => {
          var Q = T0(), ie = v(f(Q), 2), ve = f(ie), Ae = v(ie, 2), V = f(Ae), we = v(Ae, 2), re = f(we);
          {
            var pe = (Pe) => {
              var Me = M0();
              _(Pe, Me);
            }, Ce = (Pe) => {
              var Me = cn("The app closes to update. Then open it again.");
              _(Pe, Me);
            }, Ne = (Pe) => {
              var Me = cn("It downloads in your browser. Open the file to install it.");
              _(Pe, Me);
            };
            U(re, (Pe) => {
              t.keeping.updating === "failed" ? Pe(pe) : t.keeping.byItself ? Pe(Ce, 1) : Pe(Ne, -1);
            });
          }
          N(() => {
            L(ve, `Version ${t.keeping.app ?? ""} is out. This is version ${t.keeping.have ?? ""}.`), ge(Ae, "aria-disabled", t.keeping.updating === "working"), L(V, { working: "Updating…", failed: "Try again" }[t.keeping.updating] ?? "Update");
          }), G("click", Ae, () => t.keeping.updating !== "working" && t.onupdate()), _(te, Q);
        };
        U(j, (te) => {
          t.keeping.app && t.keeping.closed && te(oe);
        });
      }
      var ue = v(j, 2);
      {
        var $ = (te) => {
          var Q = P0(), ie = We(Q);
          a(ie, () => "Photos on this phone");
          var ve = v(ie, 2);
          {
            var Ae = (Ne) => {
              const Pe = /* @__PURE__ */ q(() => {
                const [nt, bt, le] = e(y);
                return { title: nt, sum: bt, hint: le };
              });
              var Me = R0();
              let Ke;
              var Re = f(Me), Xe = f(Re);
              {
                var et = (nt) => {
                  br(nt, { name: "select" });
                };
                U(Xe, (nt) => {
                  t.keeping.state === "kept" && nt(et);
                });
              }
              var dt = v(Xe, 2), Fe = f(dt), Qe = v(Re, 2);
              {
                var _e = (nt) => {
                  var bt = E0();
                  let le;
                  var B = f(bt);
                  let ye;
                  N(
                    (Oe) => {
                      le = Ve(bt, 1, "bar svelte-1rx2grp", null, le, Oe), ye = Wt(B, "", ye, { width: `${e(k) * 100}%` });
                    },
                    [
                      () => ({
                        still: !["working", "sealing"].includes(t.keeping.state)
                      })
                    ]
                  ), _(nt, bt);
                };
                U(Qe, (nt) => {
                  t.keeping.state !== "kept" && nt(_e);
                });
              }
              var xe = v(Qe, 2);
              {
                var Le = (nt) => {
                  var bt = A0(), le = f(bt);
                  N(() => L(le, e(Pe).sum)), _(nt, bt);
                };
                U(xe, (nt) => {
                  e(Pe).sum && nt(Le);
                });
              }
              var He = v(xe, 2), rt = f(He);
              N(() => {
                Ke = Ve(Me, 1, "card svelte-1rx2grp", null, Ke, { full: t.keeping.state === "full" }), L(Fe, e(Pe).title), L(rt, e(Pe).hint);
              }), _(Ne, Me);
            };
            U(ve, (Ne) => {
              e(y) && Ne(Ae);
            });
          }
          var V = v(ve, 2), we = f(V), re = f(we), pe = v(re), Ce = f(pe);
          N(() => {
            L(re, e(g).name), L(Ce, e(g).hint);
          }), G("click", V, () => T(() => h(o, !0))), _(te, Q);
        }, ne = (te) => {
          var Q = z0(), ie = We(Q);
          a(ie, () => "Keep photos on this phone");
          var ve = v(ie, 2), Ae = v(f(ve));
          {
            var V = (re) => {
              var pe = cn();
              pe.nodeValue = " They download on Wi-Fi only.", _(re, pe);
            };
            U(Ae, (re) => {
              e(w) && re(V);
            });
          }
          var we = v(ve, 2);
          r(we), _(te, Q);
        };
        U(ue, (te) => {
          t.keeping.level ? te($) : te(ne, -1);
        });
      }
      var me = v(ue, 2);
      {
        var K = (te) => {
          var Q = O0(), ie = f(Q), ve = v(f(ie)), Ae = f(ve);
          N(() => {
            Q.disabled = t.keeping.updating === "working", L(Ae, t.keeping.updating === "failed" ? "That did not work. Try again" : "Downloads photos while closed");
          }), G("click", Q, () => t.onupdate()), _(te, Q);
        };
        U(me, (te) => {
          t.keeping.app && !t.keeping.closed && te(K);
        });
      }
      var Z = v(me, 2), se = f(Z), ee = v(se);
      {
        var de = (te) => {
          var Q = L0(), ie = v(We(Q));
          N(() => L(ie, `App version ${t.keeping.latest ?? ""}, up to date.`)), _(te, Q);
        };
        U(ee, (te) => {
          t.keeping.latest && te(de);
        });
      }
      N(() => L(se, `${t.keeping.sealed ? "Kept photos are encrypted. Signing out locks them" : "Signing out locks kept photos"} until you sign in again. `)), _(E, F);
    };
    U(W, (E) => {
      e(l) ? E(H) : e(o) ? E(P, 1) : E(D, -1);
    });
  }
  Cn(R, (E) => h(s, E), () => e(s)), _(n, R), Ot();
}
Bt(["click"]);
var D0 = /* @__PURE__ */ S('<div role="dialog" tabindex="-1"><!></div>');
function as(n, t) {
  zt(t, !0);
  let a = ce(t, "slim", 3, !1), r = /* @__PURE__ */ X(null);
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
    l = Ve(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ge(o, "aria-label", t.label);
  }), G("keydown", o, function(...u) {
    yl?.apply(this, u);
  }), _a(1, o, () => s, () => ({ duration: 240 })), _a(2, o, () => s, () => ({ duration: 120 })), _(n, o), Ot();
}
Bt(["keydown"]);
var j0 = /* @__PURE__ */ S('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function F0(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ X(!1);
  const r = /* @__PURE__ */ q(() => lf(t.size) / 100);
  function s(b) {
    const m = wo(t.size, b);
    m !== null && t.onzoom(m);
  }
  function o(b) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    m && (b.preventDefault(), b.stopPropagation(), s(m));
  }
  var l = j0();
  let i, u;
  var c = f(l), d = f(c);
  br(d, { name: "smaller" });
  var p = v(c, 2), g = v(f(p), 4), w = v(p, 2), k = f(w);
  br(k, { name: "larger" }), N(
    (b, m) => {
      i = Ve(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), u = Wt(l, "", u, { "--at": e(r) }), c.disabled = b, ge(g, "aria-valuetext", `${t.size ?? ""} pixels tall`), wr(g, e(r) * 100), w.disabled = m;
    },
    [
      () => wo(t.size, -1) === null,
      () => wo(t.size, 1) === null
    ]
  ), G("click", c, () => s(-1)), G("input", g, (b) => t.onzoom(cf(b.currentTarget.valueAsNumber))), G("keydown", g, o), G("pointerdown", g, () => h(a, !0)), G("pointerup", g, () => h(a, !1)), xt("pointercancel", g, () => h(a, !1)), G("change", g, () => h(a, !1)), G("click", w, () => s(1)), _(n, l), Ot();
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
    ge(l, "aria-label", a()), l.disabled = e(o);
  }), G("click", l, function(...u) {
    r()?.apply(this, u);
  }), _(n, l);
}, Kc = (n, t = Zt, a = Zt, r = Zt, s = Zt) => {
  var o = Y0();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var u = U0();
    let c;
    var d = f(u);
    N(() => {
      c = Ve(u, 1, "segment svelte-cmxzsd", null, c, { on: e(i).value === r() }), ge(u, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), G("click", u, () => s()(e(i).value)), _(l, u);
  }), N(() => ge(o, "aria-label", t())), _(n, o);
};
var B0 = /* @__PURE__ */ S('<span class="badge svelte-cmxzsd"> </span>'), H0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <!></button>'), q0 = /* @__PURE__ */ S('<button class="tool svelte-cmxzsd"><!></button>'), W0 = /* @__PURE__ */ S("<!> <!> <!>", 1), U0 = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), Y0 = /* @__PURE__ */ S('<div class="segments" role="radiogroup" data-row=""></div>'), K0 = /* @__PURE__ */ S('<button aria-label="People"><!></button>'), G0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!></button>'), V0 = /* @__PURE__ */ S('<button><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd"> </span></span></button>'), X0 = /* @__PURE__ */ S('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), J0 = /* @__PURE__ */ S('<div class="chips svelte-cmxzsd"></div>'), Z0 = /* @__PURE__ */ S('<small class="svelte-cmxzsd"> </small>'), Q0 = /* @__PURE__ */ S('<strong class="svelte-cmxzsd"> </strong> <!>', 1), $0 = /* @__PURE__ */ S('<strong class="svelte-cmxzsd">Tap photos</strong>'), ew = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd">Stack</button>'), tw = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd"> </button>'), nw = /* @__PURE__ */ S('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), aw = /* @__PURE__ */ S('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), rw = /* @__PURE__ */ S("<!> <!> <!> <!>", 1), sw = /* @__PURE__ */ S("<!> <!> <!> <!> <!>", 1), ow = /* @__PURE__ */ S('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), lw = /* @__PURE__ */ S('<button class="clear svelte-cmxzsd">Accounts</button>'), iw = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2>Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), cw = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), uw = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><!></section>'), dw = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), fw = /* @__PURE__ */ S('<div class="head"><h2>Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), vw = /* @__PURE__ */ S('<div class="styles svelte-cmxzsd"><!></div>'), hw = /* @__PURE__ */ S('<div class="stacks svelte-cmxzsd"><!></div>'), gw = /* @__PURE__ */ S('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function pw(n, t) {
  zt(t, !0);
  const a = (Te, Ee = Zt, tt = Zt, Je = Zt, $e) => {
    let ft = /* @__PURE__ */ Mo(() => Si($e?.(), 0));
    var At = H0();
    let Ut;
    var Ct = f(At);
    br(Ct, {
      get name() {
        return tt();
      }
    });
    var Yt = v(Ct, 2);
    {
      var Lt = (kt) => {
        var Ft = B0(), un = f(Ft);
        N(() => L(un, e(ft))), _(kt, Ft);
      };
      U(Yt, (kt) => {
        e(ft) && kt(Lt);
      });
    }
    N(() => {
      Ut = Ve(At, 1, "tool svelte-cmxzsd", null, Ut, { on: e(te) === Ee() }), ge(At, "aria-label", Je()), ge(At, "aria-expanded", e(te) === Ee());
    }), G("click", At, (kt) => Qe(Ee(), kt)), _(Te, At);
  }, r = (Te) => {
    var Ee = W0(), tt = We(Ee);
    a(tt, () => "stacks", () => "stacks", () => "Stacks");
    var Je = v(tt, 2);
    a(Je, () => "zoom", () => "zoom", () => "Zoom");
    var $e = v(Je, 2);
    Ts($e, () => e(Ae) === "dark" ? "sun" : "moon", () => e(Ae) === "dark" ? "White background" : "Black background", () => () => h(Ae, ji(e(Ae) === "dark" ? "light" : "dark"), !0)), _(Te, Ee);
  };
  let s = ce(t, "facets", 3, null), o = ce(t, "filters", 19, () => ({})), l = ce(t, "sort", 3, "newest"), i = ce(t, "dates", 3, null), u = ce(t, "stacking", 19, () => ({ on: !1, level: null })), c = ce(t, "total", 3, null), d = ce(t, "tiles", 3, null), p = ce(t, "stacked", 3, null), g = ce(t, "loading", 3, !1), w = ce(t, "day", 3, null), k = ce(t, "selecting", 3, !1), b = ce(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ce(t, "onfilter", 3, () => {
  }), y = ce(t, "onsort", 3, () => {
  }), M = ce(t, "mixes", 3, null), T = ce(t, "mix", 19, () => ({})), z = ce(t, "onmix", 3, () => {
  }), I = ce(t, "ondates", 3, () => {
  }), A = ce(t, "onstack", 3, () => {
  }), R = ce(t, "onzoom", 3, () => {
  }), W = ce(t, "onclear", 3, () => {
  }), H = ce(t, "onday", 3, () => {
  }), P = ce(t, "onleaveday", 3, () => {
  }), D = ce(t, "onselecting", 3, () => {
  }), E = ce(t, "oncopy", 3, () => {
  }), F = ce(t, "onstackthese", 3, null), j = ce(t, "ontakeout", 3, null), oe = ce(t, "seeingOut", 3, !1), ue = ce(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = ce(t, "onnot", 3, () => {
  }), ne = ce(t, "fixing", 3, !1), me = ce(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), K = ce(
    t,
    "onpeople",
    3,
    null
    // the same
  ), Z = ce(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), se = ce(t, "onkeep", 3, () => {
  }), ee = ce(t, "onlookkeep", 3, () => {
  }), de = ce(
    t,
    "onupdate",
    3,
    () => {
    }
    // or to do it now
  ), te = /* @__PURE__ */ X(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), Q = /* @__PURE__ */ X(0), ie = null, ve = /* @__PURE__ */ X(null), Ae = /* @__PURE__ */ X(Ht(Di())), V = /* @__PURE__ */ X(
    !1
    // the corner's icon has opened into its words
  );
  const we = /* @__PURE__ */ q(() => d() ?? c()), re = /* @__PURE__ */ q(() => u().on ? p() ?? 0 : 0), pe = /* @__PURE__ */ q(() => Vd(s(), o())), Ce = /* @__PURE__ */ q(() => Xd(e(pe), o())), Ne = /* @__PURE__ */ q(() => k() && !w()), Pe = /* @__PURE__ */ q(() => !!(Z()?.app && Z().closed)), Me = (Te, Ee) => `${vt(Te)} ${Te === 1 ? Ee : Ee + "s"}`, Ke = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Re = /* @__PURE__ */ q(() => s()?.sorts ?? []), Xe = /* @__PURE__ */ q(() => e(Re).flatMap((Te, Ee) => Ee % 2 ? [] : [
    {
      name: Ke[Te.value] ?? Te.label,
      ways: e(Re).slice(Ee, Ee + 2)
    }
  ])), et = /* @__PURE__ */ q(() => e(Xe).find(({ ways: Te }) => Te.some((Ee) => Ee.value === l()))), dt = /* @__PURE__ */ q(() => e(Re).find((Te) => Te.value === l())?.label ?? "");
  function Fe(Te) {
    m()(Te.dimension, o()[Te.dimension].filter((Ee) => Ee !== Te.value));
  }
  function Qe(Te, Ee) {
    ie = Ee.currentTarget;
    const { left: tt, width: Je } = ie.getBoundingClientRect();
    h(Q, tt + Je / 2), h(te, e(te) === Te ? "" : Te, !0);
  }
  Et(() => e(te) ? Wr(() => h(te, "")) : void 0), Et(() => e(Ne) && !e(te) ? Wr(() => D()(!1)) : void 0);
  function _e(Te) {
    Te.key !== "Escape" || !e(te) || (h(te, ""), ie?.focus({ preventScroll: !0 }));
  }
  function xe() {
    e(V) && me()(), h(V, !e(V));
  }
  Et(() => {
    if (!e(V)) return;
    const Te = setTimeout(() => h(V, !1), 5e3);
    return () => clearTimeout(Te);
  });
  function Le(Te) {
    Te.target.closest(".out") || h(V, !1), !(!e(te) || Te.target.closest(".popover, .pill, .corner")) && (Te.preventDefault(), Te.stopPropagation(), h(te, ""));
  }
  Et(() => {
    w()?.day, e(Ne), h(te, "");
  }), Et(() => document.documentElement.style.setProperty("--rail", e(te) || e(V) ? "hidden" : "visible"));
  const He = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  _n(() => {
    const Te = document.documentElement.style, Ee = new ResizeObserver(() => Te.setProperty("--header-h", `calc(${e(ve).offsetHeight}px - var(--header-top))`));
    Ee.observe(e(ve));
    for (const [tt, Je] of Object.entries(He)) Te.setProperty(tt, Je);
    return () => {
      Ee.disconnect();
      for (const tt in He) Te.removeProperty(tt);
    };
  });
  var rt = gw();
  xt("keydown", wn, _e), xt("click", wn, Le, !0);
  var nt = We(rt);
  let bt;
  var le = f(nt);
  let B;
  var ye = f(le), Oe = v(le, 2), ot = f(Oe), pt = v(Oe, 2);
  {
    var Ue = (Te) => {
      var Ee = K0();
      let tt;
      var Je = f(Ee);
      br(Je, { name: "person" }), N(() => tt = Ve(Ee, 1, "corner svelte-cmxzsd", null, tt, { away: e(V), beside: Z() })), G("click", Ee, () => K()()), _(Te, Ee);
    };
    U(pt, (Te) => {
      K() && !w() && Te(Ue);
    });
  }
  var je = v(pt, 2);
  {
    var st = (Te) => {
      var Ee = G0();
      let tt;
      var Je = f(Ee);
      br(Je, { name: "keep" }), N(() => {
        tt = Ve(Ee, 1, "corner svelte-cmxzsd", null, tt, { away: e(V), marked: e(Pe) }), ge(Ee, "aria-label", e(Pe) ? "Photos on this phone. The app has an update" : "Photos on this phone"), ge(Ee, "aria-expanded", e(te) === "keep");
      }), G("click", Ee, ($e) => Qe("keep", $e)), _(Te, Ee);
    };
    U(je, (Te) => {
      Z() && !w() && Te(st);
    });
  }
  var gt = v(je, 2);
  {
    var yt = (Te) => {
      var Ee = V0();
      let tt;
      var Je = f(Ee);
      br(Je, { name: "out" });
      var $e = v(Je), ft = f($e), At = f(ft);
      N(() => {
        tt = Ve(Ee, 1, "out svelte-cmxzsd", null, tt, { open: e(V) }), ge(Ee, "aria-label", tr ? "Stop viewing" : "Sign out"), ge(Ee, "aria-expanded", e(V)), L(At, tr ? "Stop viewing" : "Sign out");
      }), G("click", Ee, xe), _(Te, Ee);
    };
    U(gt, (Te) => {
      me() && !w() && Te(yt);
    });
  }
  var mt = v(gt, 2);
  {
    var ae = (Te) => {
      var Ee = J0();
      St(Ee, 21, () => e(Ce), (tt) => tt.dimension + " " + tt.value, (tt, Je) => {
        var $e = X0(), ft = f($e), At = f(ft);
        N(() => {
          ge($e, "aria-label", `Remove ${e(Je).title ?? ""}: ${e(Je).label ?? ""}`), L(At, e(Je).label);
        }), G("click", $e, () => Fe(e(Je))), _(tt, $e);
      }), _(Te, Ee);
    };
    U(mt, (Te) => {
      e(Ce).length && !w() && Te(ae);
    });
  }
  Cn(nt, (Te) => h(ve, Te), () => e(ve));
  var ke = v(nt, 2);
  let qe;
  var at = f(ke);
  {
    var ut = (Te) => {
      var Ee = aw(), tt = We(Ee);
      Ts(tt, () => "close", () => "Stop selecting", () => () => D()(!1));
      var Je = v(tt, 2), $e = f(Je);
      {
        var ft = (Yt) => {
          var Lt = Q0(), kt = We(Lt), Ft = f(kt), un = v(kt, 2);
          {
            var Mn = (fn) => {
              var Nn = Z0(), En = f(Nn);
              N((Xt) => L(En, Xt), [() => Me(b().stacks, "stack")]), _(fn, Nn);
            };
            U(un, (fn) => {
              b().stacks && fn(Mn);
            });
          }
          N((fn) => L(Ft, fn), [() => Me(b().photos, "photo")]), _(Yt, Lt);
        }, At = (Yt) => {
          var Lt = $0();
          _(Yt, Lt);
        };
        U($e, (Yt) => {
          b().photos ? Yt(ft) : Yt(At, -1);
        });
      }
      var Ut = v(Je, 2);
      {
        var Ct = (Yt) => {
          var Lt = nw(), kt = We(Lt);
          {
            var Ft = (Xt) => {
              a(Xt, () => "who", () => "person", () => "Who is not in these photos");
            };
            U(kt, (Xt) => {
              ue().all.length && Xt(Ft);
            });
          }
          var un = v(kt, 2), Mn = v(un, 2);
          {
            var fn = (Xt) => {
              var pn = ew();
              N(() => pn.disabled = ne()), G("click", pn, () => F()()), _(Xt, pn);
            };
            U(Mn, (Xt) => {
              F() && Xt(fn);
            });
          }
          var Nn = v(Mn, 2);
          {
            var En = (Xt) => {
              var pn = tw(), $t = f(pn);
              N(() => {
                pn.disabled = ne(), L($t, oe() ? "Put back" : "Take out");
              }), G("click", pn, () => j()()), _(Xt, pn);
            };
            U(Nn, (Xt) => {
              j() && Xt(En);
            });
          }
          G("click", un, () => E()()), _(Yt, Lt);
        };
        U(Ut, (Yt) => {
          b().photos && Yt(Ct);
        });
      }
      _(Te, Ee);
    }, wt = (Te) => {
      var Ee = rw(), tt = We(Ee);
      Ts(tt, () => "close", () => "Back to all photos", () => () => P()());
      var Je = v(tt, 2);
      Ts(Je, () => "back", () => "Previous day", () => () => H()(w().previous), () => !w().previous);
      var $e = v(Je, 2);
      Ts($e, () => "next", () => "Next day", () => () => H()(w().next), () => !w().next);
      var ft = v($e, 2);
      r(ft), _(Te, Ee);
    }, it = (Te) => {
      var Ee = sw(), tt = We(Ee);
      a(tt, () => "filters", () => "filter", () => "Filters", () => e(Ce).length);
      var Je = v(tt, 2);
      a(Je, () => "sort", () => "sort", () => "Sort");
      var $e = v(Je, 2);
      {
        var ft = (Ct) => {
          a(Ct, () => "mix", () => "mix", () => "Style");
        };
        U($e, (Ct) => {
          M() && Ct(ft);
        });
      }
      var At = v($e, 2);
      r(At);
      var Ut = v(At, 2);
      Ts(Ut, () => "select", () => "Select", () => () => D()(!0)), _(Te, Ee);
    };
    U(at, (Te) => {
      e(Ne) ? Te(ut) : w() ? Te(wt, 1) : Te(it, -1);
    });
  }
  On(ke, (Te) => Ln?.(Te));
  var Rt = v(ke, 2);
  {
    var Be = (Te) => {
      as(Te, {
        label: "Filters",
        get from() {
          return e(Q);
        },
        children: (Ee, tt) => {
          var Je = iw(), $e = We(Je), ft = v(f($e), 2);
          {
            var At = (Lt) => {
              var kt = ow(), Ft = We(kt), un = f(Ft), Mn = v(Ft, 2);
              N((fn) => L(un, fn), [
                () => e(we) === null ? "" : Me(e(we), "photo")
              ]), G("click", Mn, () => W()()), _(Lt, kt);
            }, Ut = (Lt) => {
              var kt = lw();
              G("click", kt, () => location.assign("/accounts")), _(Lt, kt);
            };
            U(ft, (Lt) => {
              e(Ce).length ? Lt(At) : hs && Lt(Ut, 1);
            });
          }
          var Ct = v($e, 2), Yt = f(Ct);
          Jd(Yt, {
            get dimensions() {
              return e(pe);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), _(Ee, Je);
        },
        $$slots: { default: !0 }
      });
    }, _t = (Te) => {
      as(Te, {
        label: "Sort",
        get from() {
          return e(Q);
        },
        children: (Ee, tt) => {
          var Je = fw(), $e = v(We(Je), 2), ft = f($e);
          St(ft, 21, () => e(Xe), (Lt) => Lt.name, (Lt, kt) => {
            var Ft = cw();
            let un;
            var Mn = f(Ft), fn = f(Mn);
            N(() => {
              un = Ve(Ft, 1, "item svelte-cmxzsd", null, un, { on: e(kt) === e(et) }), ge(Ft, "aria-checked", e(kt) === e(et)), L(fn, e(kt).name);
            }), G("click", Ft, () => e(kt) !== e(et) && y()(e(kt).ways[0].value)), _(Lt, Ft);
          });
          var At = v(ft, 2);
          {
            var Ut = (Lt) => {
              var kt = uw(), Ft = f(kt);
              Kc(Ft, () => "Order", () => e(et).ways, l, y), _(Lt, kt);
            };
            U(At, (Lt) => {
              e(et) && Lt(Ut);
            });
          }
          var Ct = v(At, 2);
          {
            var Yt = (Lt) => {
              var kt = dw(), Ft = v(f(kt), 2);
              Kc(Ft, () => "Dates", () => qi, i, I), _a(3, kt, () => g0, () => ({ duration: 200 })), _(Lt, kt);
            };
            U(Ct, (Lt) => {
              i() !== null && Lt(Yt);
            });
          }
          _(Ee, Je);
        },
        $$slots: { default: !0 }
      });
    }, Dt = (Te) => {
      as(Te, {
        label: "Style",
        get from() {
          return e(Q);
        },
        children: (Ee, tt) => {
          var Je = vw(), $e = f(Je);
          $d($e, {
            get groups() {
              return M();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return z();
            }
          }), _(Ee, Je);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (Te) => {
      as(Te, {
        label: "Stacks",
        get from() {
          return e(Q);
        },
        children: (Ee, tt) => {
          var Je = hw(), $e = f(Je);
          {
            let ft = /* @__PURE__ */ q(() => s()?.stacking), At = /* @__PURE__ */ q(() => !g() && c() !== null && c() === d());
            ef($e, {
              get stacking() {
                return u();
              },
              get offered() {
                return e(ft);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(At);
              },
              get onstack() {
                return A();
              }
            });
          }
          _(Ee, Je);
        },
        $$slots: { default: !0 }
      });
    }, Mt = (Te) => {
      as(Te, {
        label: "Photos on this phone",
        get from() {
          return e(Q);
        },
        children: (Ee, tt) => {
          I0(Ee, {
            get keeping() {
              return Z();
            },
            get onkeep() {
              return se();
            },
            get onlook() {
              return ee();
            },
            get onupdate() {
              return de();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Vt = (Te) => {
      as(Te, {
        label: "Who is not in these photos",
        get from() {
          return e(Q);
        },
        children: (Ee, tt) => {
          tf(Ee, {
            get people() {
              return ue().all;
            },
            get disabled() {
              return ne();
            },
            onnot: (Je) => {
              h(te, ""), $()(Je);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, an = (Te) => {
      as(Te, {
        label: "Zoom",
        get from() {
          return e(Q);
        },
        slim: !0,
        children: (Ee, tt) => {
          F0(Ee, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    U(Rt, (Te) => {
      e(te) === "filters" ? Te(Be) : e(te) === "sort" ? Te(_t, 1) : e(te) === "mix" && M() ? Te(Dt, 2) : e(te) === "stacks" ? Te(Pt, 3) : e(te) === "keep" && Z() ? Te(Mt, 4) : e(te) === "who" && ue().all.length ? Te(Vt, 5) : e(te) === "zoom" && Te(an, 6);
    });
  }
  N(
    (Te, Ee) => {
      bt = Ve(nt, 1, "title svelte-cmxzsd", null, bt, { three: K() && Z() && !w() }), ge(le, "aria-busy", g()), B = Ve(le, 1, "svelte-cmxzsd", null, B, { loading: g() }), L(ye, Te), L(ot, Ee), qe = Ve(ke, 1, "glass pill svelte-cmxzsd", null, qe, { picking: e(Ne) });
    },
    [
      () => w() ? xr(w().day, "short") : e(we) === null ? "Photos" : Me(e(we), "photo"),
      () => [
        tr && `Viewing as ${tr}`,
        w() ? e(we) !== null && Me(e(we), "photo") : e(dt),
        e(re) > 0 && Me(e(re), "stack")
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
      const g = new Set(d.packs.flatMap(({ ids: M }) => M)), w = [];
      let k = performance.now();
      const b = async () => {
        for (let M = !1; ; M = !0) {
          const T = w.splice(0);
          try {
            await _i(d), await Xo(u, T.map(({ pack: z }) => z.name));
          } catch (z) {
            const I = T.pop();
            if (!(z instanceof Ls) || !I) throw z;
            if (w.unshift(...T), c.push(I.pack), o -= jl(I.pack.sizes), !I.sealed) continue;
            d.packs.splice(d.packs.indexOf(I.sealed), 1), await Xo(d.folder, [I.sealed.name]);
            continue;
          }
          if (M && !T.length) throw new Ls("no room for a pack and the index");
          return T.length;
        }
      };
      let m = Promise.resolve(0);
      const y = () => (k = performance.now(), m = m.catch(() => 0).then(b));
      for (; ; ) {
        const M = await xf(t, async (z) => {
          for (let I; !z.aborted && (I = c.shift()); ) {
            try {
              const A = I.ids.every((W) => g.has(W)) ? null : await yw(u, I), R = A && await mf(d.folder, n, i, A);
              R && d.packs.push(R), w.push({ pack: I, sealed: R });
            } catch (A) {
              throw c.push(I), A;
            }
            o += jl(I.sizes), a({ done: o }), performance.now() - k > bf && await y();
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
    for (const { edge: p, bytes: g, photos: w } of i) {
      if (p > l || !w.length) continue;
      const { folder: k, packs: b } = await mi(p, { create: !0 }), m = await wi(k);
      let y = b.filter(({ name: A }) => m.has(A));
      await xw(k, t, p, y) || (y = []);
      const { good: M, missing: T } = rg(w, y);
      for (const { name: A } of M) m.delete(A);
      await Xo(k, m), M.length < b.length && await wf(k, M);
      const z = { folder: k, packs: M }, I = g / w.length;
      d += g, c += I * (w.length - T.length);
      for (const A of ag(T, ng(p))) u.push({ size: z, edge: p, list: A, each: I });
    }
    return cl(), n.aborted || (r({ done: c, total: d, state: u.length ? "working" : "kept" }), !u.length) ? null : async (p) => {
      const g = new Set(u.map(({ size: k }) => k)), w = d - c > yf ? await kf() : null;
      try {
        await p();
        let k = performance.now();
        const b = await xf(n, async (m) => {
          for (let y; !m.aborted && (y = u.shift()); ) {
            if (o(), Dl() !== l) return void s();
            await Tw(y, t, m), c += y.each * y.list.length, m.aborted || r({ done: c }), !(performance.now() - k < bf) && (k = performance.now(), await _i(y.size));
          }
        });
        for (const m of g) await _i(m).catch(() => {
        });
        if (b) throw b;
      } finally {
        w?.release().catch(() => {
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
  } : p, w = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), k = () => {
    if (w()) throw new Fl();
  }, b = () => navigator.serviceWorker.controller;
  function m() {
    return new Promise((D) => {
      const { port1: E, port2: F } = new MessageChannel();
      E.onmessage = ({ data: j }) => D(j), b().postMessage({ ask: "check", key: !!(xn.needsKey && xn.level()) }, [F]);
    });
  }
  async function y() {
    if (!b()) return;
    i = Date.now();
    const D = await m();
    if (t(D), !D.signedOut) {
      if (xn.signedIn?.(D.who), D.app && (d = D.app, T()), !D.offline)
        return l = D.key ?? null, I(D.mark);
      i = 0, xn.level() && r.state !== "kept" && g({ state: "offline" });
    }
  }
  async function M(D) {
    const E = await fetch("/api/pictures", { signal: D });
    if (!E.ok) throw new Error(`/api/pictures ${E.status}`);
    const F = await E.json(), j = sg(F);
    return d = F.app?.version ?? 0, p({ offers: og(j), unasked: !1 }), T(), j;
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
  async function z() {
    T();
    const D = await fetch("/api/mark", { cache: "no-store" });
    D.ok && (d = (await D.json()).app ?? d, T());
  }
  function I(D = null) {
    s.abort(), s = new AbortController(), clearTimeout(u);
    const { signal: E } = s;
    c = !1;
    const F = () => navigator.locks.request("keep", { signal: E }, () => A(E, D));
    return o = o.then(F).catch((j) => {
      if (E.aborted) return;
      const oe = j instanceof Ls;
      c = j instanceof Fl;
      const ue = oe ? "full" : c ? "wifi" : "offline";
      g(r.state === "sealing" ? { state: ue, done: 0, total: 0 } : { state: ue }), !oe && !c && (u = setTimeout(() => I(D), Rw));
    }), o;
  }
  async function A(D, E) {
    if (D.aborted) return;
    const F = xn.level();
    p({ level: F });
    const j = await xn.settle({ signal: D, key: l, read: M, show: g, again: () => I(), wifi: k });
    if (!F || D.aborted) return;
    if (w()) {
      if (j) throw new Fl();
      c = await W(E);
      return;
    }
    const oe = () => H(D, E);
    await (j ? j(oe) : oe());
  }
  const R = (D) => `${D} ${JSON.stringify(a().map((E) => E(null)))}`, W = async (D) => !!D && (localStorage.getItem(jo) !== R(D) || !await caches.has($h(D)));
  async function H(D, E) {
    if (!await W(E)) return;
    localStorage.removeItem(jo);
    const F = R(E);
    for (const j of a())
      for (let oe = null; ; ) {
        k();
        const ue = await fetch(j(oe), { signal: D, priority: "low", headers: { [eg]: "1" } });
        if (!ue.ok) throw new Error(`the lists ${ue.status}`);
        if (oe = (await ue.json()).next, !oe) break;
      }
    localStorage.setItem(jo, F);
  }
  const P = () => {
    document.hidden || navigator.onLine && (c || r.state === "offline" || r.state === "wifi" || Date.now() - i > Pw) && y();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(D) {
      xn.follow ? xn.follow(p) : p({}), navigator.serviceWorker.addEventListener("message", ({ data: E }) => E.news ? y() : t(E)), document.addEventListener("visibilitychange", P), window.addEventListener("online", P), navigator.connection?.addEventListener?.("change", P), navigator.serviceWorker.addEventListener("controllerchange", () => i && y()), D && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, b() || await new Promise((E) => navigator.serviceWorker.addEventListener("controllerchange", E, { once: !0 })), await y();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => (r.offers ? z() : M()).catch(() => r.offers || p({ unasked: !0 })),
    /** Gets the app there is, or a later one. The browser is given a link that needs no sign-in, as it may leave the
     * download to something that has none. The app opens it outside, where it is of another address than the page. */
    async update() {
      if (p({ updating: "working" }), xn.byItself?.()) return xn.update();
      try {
        const D = await fetch("/api/app", { cache: "no-store" });
        if (!D.ok) throw new Error(`/api/app ${D.status}`);
        const { path: E, outside: F } = await D.json();
        location.assign(`${xn.goesOn ? F : ""}${E}`), p({ updating: "" });
      } catch {
        p({ updating: "failed" });
      }
    },
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(D) {
      return xn.choose(D), localStorage.removeItem(jo), p({ level: D }), g({ state: D ? "working" : "" }), b() && D ? y() : I();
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
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Iw } = r, i = getComputedStyle(n), u = i.transform === "none" ? "" : i.transform, [c, d] = i.transformOrigin.split(" ").map(parseFloat);
  c /= n.clientWidth, d /= n.clientHeight;
  var p = jw(n), g = n.clientWidth / a.width / p, w = n.clientHeight / a.height / p, k = t.left + t.width * c, b = t.top + t.height * d, m = a.left + a.width * c, y = a.top + a.height * d, M = (k - m) * g, T = (b - y) * w, z = t.width / a.width, I = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + T * T)) : o,
    easing: l,
    css: (A, R) => {
      var W = R * M, H = R * T, P = A + R * z, D = A + R * I;
      return `transform: ${u} translate(${W}px, ${H}px) scale(${P}, ${D});`;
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
  let a = ce(t, "state", 3, null), r = ce(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = ce(t, "pixels", 3, 0), o = ce(t, "shown", 3, !1), l = ce(t, "corner", 19, () => ({ x: 0, y: 0 })), i = ce(t, "pinch", 3, 1);
  const u = 2 * Math.PI * 7, c = /* @__PURE__ */ q(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ q(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var p = Vw();
  let g;
  var w = f(p);
  let k;
  var b = f(w);
  {
    var m = (y) => {
      var M = Gw(), T = We(M);
      let z;
      var I = v(f(T));
      {
        var A = (oe) => {
          var ue = Ww();
          ge(ue, "stroke-dasharray", u);
          let $;
          N(() => $ = Wt(ue, "", $, {
            "stroke-dashoffset": u * (1 - (e(c) ? 1 : r() ?? 0.25))
          })), _(oe, ue);
        };
        U(I, (oe) => {
          a() !== "failed" && oe(A);
        });
      }
      var R = v(I);
      {
        var W = (oe) => {
          var ue = Uw();
          _(oe, ue);
        };
        U(R, (oe) => {
          e(c) && oe(W);
        });
      }
      var H = v(R);
      {
        var P = (oe) => {
          var ue = Yw();
          _(oe, ue);
        };
        U(H, (oe) => {
          a() === "failed" && oe(P);
        });
      }
      var D = v(T, 2), E = f(D), F = v(D, 2);
      {
        var j = (oe) => {
          var ue = Kw(), $ = f(ue);
          N((ne) => L($, ne), [() => qw(s())]), _(oe, ue);
        };
        U(F, (oe) => {
          a() === "full" && oe(j);
        });
      }
      N(() => {
        z = Ve(T, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), L(E, e(d));
      }), _(y, M);
    };
    U(b, (y) => {
      o() && y(m);
    });
  }
  On(w, (y) => Ln?.(y)), N(() => {
    g = Wt(p, "", g, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ve(w, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(c) });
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
    return d.map((w) => {
      const k = {
        x: Math.round(g),
        y: Math.round(c + p * (r + Dn)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return g += w + Dn, k;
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
    const [b, m] = [...s.values()];
    return m ? { x: (b.x + m.x) / 2, y: (b.y + m.y) / 2, gap: Math.max(1, Math.hypot(b.x - m.x, b.y - m.y)) } : b && { ...b, gap: 0 };
  }
  function p({ pointerId: b, clientX: m, clientY: y, timeStamp: M }) {
    s.set(b, { x: m, y }), i = s.size > 1, l = { x: m, y }, u = { x: 0, y: 0, at: M }, o = d();
  }
  function g({ pointerId: b, clientX: m, clientY: y, timeStamp: M }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: m, y }), !i) {
      if (Math.hypot(m - l.x, y - l.y) < i_) return;
      i = !0, o = d(), u.at = M;
      return;
    }
    const T = d(), [z, I] = [T.x - o.x, T.y - o.y];
    if (s.size > 1) n(T.gap / o.gap, o, z, I);
    else {
      const A = Math.max(1, M - u.at);
      u = { x: u.x * 0.3 + z / A * 0.7, y: u.y * 0.3 + I / A * 0.7, at: M }, t(z, I);
    }
    o = T;
  }
  function w({ pointerId: b, clientX: m, clientY: y, timeStamp: M }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      u = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - u.at < d_ && (u.x || u.y) && a(u.x, u.y);
      return;
    }
    const T = c !== null && M - c.at < c_ && Math.hypot(m - c.x, y - c.y) < u_;
    c = T ? null : { x: m, y, at: M }, r({ x: m, y }, T);
  }
  function k({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: p, move: g, up: w, cancel: k, moved: () => i };
}
const Bl = (n) => {
  var t = f_();
  _(n, t);
};
var f_ = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), v_ = /* @__PURE__ */ S('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), h_ = /* @__PURE__ */ S('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), g_ = /* @__PURE__ */ S('<button class="picture svelte-5g1i2z" type="button"><!></button>'), p_ = /* @__PURE__ */ S('<div class="picture svelte-5g1i2z"><!></div>'), m_ = /* @__PURE__ */ S('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), w_ = /* @__PURE__ */ S('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), __ = /* @__PURE__ */ S('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), b_ = /* @__PURE__ */ S("<div><!> <!></div>"), y_ = /* @__PURE__ */ S('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), x_ = /* @__PURE__ */ S('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), k_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), S_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), M_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z"> </button>'), T_ = /* @__PURE__ */ S('<button class="reset svelte-5g1i2z" type="button"> </button>'), E_ = /* @__PURE__ */ S('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function A_(n, t) {
  zt(t, !0);
  const a = (fe, De = Zt, Ge = Zt, Tt = Zt) => {
    var jt = h_(), Jt = We(jt), vn = v(Jt, 2);
    let Hn;
    var ur = v(vn, 2);
    {
      var ts = (ha) => {
        var bn = v_();
        N(() => ge(bn, "src", e(Ce))), xt("load", bn, (Tn) => {
          const qn = (
            /** @type {HTMLImageElement} */
            Tn.currentTarget
          );
          qn.classList.add("loaded"), h(V, Math.max(qn.naturalWidth, qn.naturalHeight), !0), h(pe, Hw(qn.naturalWidth, qn.naturalHeight, Ld));
        }), xt("error", bn, qe), _(ha, bn);
      };
      U(ur, (ha) => {
        De().id === e(re) && e(Ce) && e(Ne) === e(re) && ha(ts);
      });
    }
    N(
      (ha, bn, Tn) => {
        ge(Jt, "src", ha), ge(Jt, "decoding", mn && !Tt() ? "async" : "sync"), ge(vn, "src", bn), ge(vn, "decoding", e(K) >= 0 ? "sync" : "async"), Hn = Ve(vn, 1, "svelte-5g1i2z", null, Hn, Tn);
      },
      [
        () => Ir(De().s),
        () => Ys(De().s, Math.max(Ge().w, Ge().h) * devicePixelRatio),
        () => ({ loaded: e(oe).has(De().id) })
      ]
    ), xt("load", vn, () => h(oe, new Set(e(oe)).add(De().id), !0)), _(fe, jt);
  };
  let r = ce(t, "frames", 19, () => []), s = ce(t, "cover", 3, null), o = ce(t, "origin", 3, null), l = ce(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ce(t, "caption", 3, async () => null), u = ce(t, "onsameday", 3, null), c = ce(t, "name", 3, null), d = ce(t, "onfix", 3, () => {
  }), p = ce(t, "fixing", 3, !1), g = ce(t, "still", 3, !1), w = ce(t, "back", 3, !1), k = ce(t, "forward", 3, !1), b = ce(t, "onstep", 3, () => {
  }), m = ce(t, "onreveal", 3, null), y = ce(t, "ontakeout", 3, null), M = ce(t, "seeingOut", 3, !1), T = ce(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ X(Ht(document.documentElement.clientWidth)), I = /* @__PURE__ */ X(Ht(document.documentElement.clientHeight));
  const A = 84, R = 44, W = /* @__PURE__ */ q(() => e(z) < 640), H = /* @__PURE__ */ q(() => e(W) ? 64 : 28), P = /* @__PURE__ */ q(() => e(W) ? 12 : 72), D = /* @__PURE__ */ q(() => r().length > 1), E = /* @__PURE__ */ q(() => e(D) ? `${r().length} photos in this stack` : "One photo"), F = /* @__PURE__ */ q(() => r().findIndex((fe) => fe.id === s()));
  let j = /* @__PURE__ */ X(null), oe = /* @__PURE__ */ X(Ht(/* @__PURE__ */ new Set()));
  const ue = /* @__PURE__ */ q(() => Math.max(0, e(z) - e(P) * 2)), $ = /* @__PURE__ */ q(() => Math.max(0, e(I) - e(H) - A)), ne = /* @__PURE__ */ q(() => Jc(r(), e(ue), e($)));
  let me = /* @__PURE__ */ X(null);
  const K = /* @__PURE__ */ q(() => n_(r(), e(me))), Z = /* @__PURE__ */ q(() => e(ne).map((fe, De) => De === e(K) ? Jc([r()[De]], e(ue), e($))[0] : fe)), se = /* @__PURE__ */ q(() => e(K) >= 0 ? `${e(K) + 1} of ${r().length}` : `${r().length} photos`), ee = /* @__PURE__ */ q(() => r()[e(K) >= 0 ? e(K) : Math.max(0, e(F))]), de = 200, te = 500, Q = /* @__PURE__ */ q(() => e(D) ? e(K) : 0);
  let ie = /* @__PURE__ */ X(Sa), ve = /* @__PURE__ */ X(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ae = /* @__PURE__ */ X(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), V = /* @__PURE__ */ X(
    0
    // the longer side of the photograph at its own size, once it is here
  ), we = /* @__PURE__ */ X(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), re = /* @__PURE__ */ X(null), pe = /* @__PURE__ */ X(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ce = /* @__PURE__ */ X(null), Ne = /* @__PURE__ */ X(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Pe = /* @__PURE__ */ q(() => ({ w: e(z), h: e(I) })), Me = (fe) => ({
    ...e(Z)[fe],
    x: e(Z)[fe].x + e(P),
    y: e(Z)[fe].y + e(H)
  });
  function Ke(fe) {
    e(Q) < 0 || e(kt) || (fe.preventDefault(), !e(we) && (Te(), Yt(), Re(Ef(fe), { x: fe.clientX, y: fe.clientY })));
  }
  function Re(fe, De) {
    const Ge = Me(e(Q)), Tt = Mf(Ge, e(je) === e(re) ? e(V) : 0, devicePixelRatio);
    h(ie, Jo(e(ie), fe, De, Ge, e(Pe), Tt)), e(je) === e(re) && e(pe).state === "failed" && performance.now() - ke > mt && Ri(ae);
  }
  const Xe = 300, et = 300;
  let dt = 1, Fe = null, Qe = !1, _e = 0, xe = 0, Le = 0, He = !1, rt = !1, nt = /* @__PURE__ */ X(
    !1
    // a double tap's change of size is seen to happen
  );
  const bt = Af({
    onpinch(fe, De, Ge, Tt) {
      if (e(kt) || e(ve) > 1.01) return;
      if (e(Q) >= 0) {
        const vn = Me(e(Q)), Hn = Fe && {
          x: vn.x + vn.w / 2 + e(ie).x + Fe.x * vn.w * e(ie).scale,
          y: vn.y + vn.h / 2 + e(ie).y + Fe.y * vn.h * e(ie).scale
        };
        Re(fe, Hn ?? De), h(ie, Dr(e(ie), Ge, Tt, vn, e(Pe)));
        return;
      }
      if (dt *= fe, dt < 1.06) return;
      const jt = st(De), Jt = Me(jt);
      Fe = {
        x: (De.x - Jt.x) / Jt.w - 0.5,
        y: (De.y - Jt.y) / Jt.h - 0.5
      }, Je(jt, !1);
    },
    onpan(fe, De) {
      e(Q) >= 0 && e(ve) <= 1.01 && h(ie, Dr(e(ie), fe, De, Me(e(Q)), e(Pe)));
    },
    onthrow(fe, De) {
      if (e(Q) < 0 || e(ie).scale <= 1 || Dt()) return;
      let Ge = performance.now();
      const Tt = (jt) => {
        const Jt = Math.min(Math.max(jt - Ge, 0), 32);
        if (Ge = jt, Le = 0, e(Q) < 0 || e(kt)) return;
        const vn = e(ie);
        if (h(ie, Dr(e(ie), fe * Jt, De * Jt, Me(e(Q)), e(Pe))), Jt && e(
          ie
          // at its edge
        ).x === vn.x && e(ie).y === vn.y) return;
        const Hn = Math.exp(-Jt / et);
        [fe, De] = [fe * Hn, De * Hn], Math.hypot(fe, De) > 0.03 && (Le = requestAnimationFrame(Tt));
      };
      Le = requestAnimationFrame(Tt);
    },
    ontap(fe, De) {
      if (Qe) return En();
      !De || e(Q) < 0 || e(kt) || e(ve) > 1.01 || (_e = performance.now() + Xe, Te(), h(nt, !Dt()), e(ie).scale > 1 ? h(ie, Sa) : Re(Tf, fe));
    }
  });
  function le() {
    cancelAnimationFrame(Le), Le = 0, clearTimeout(xe);
  }
  function B(fe) {
    fe.target.closest(".lane, .actions, .tools") || (He = Le !== 0, le(), h(nt, !1), dt = 1, Fe = null, Qe = !fe.target.closest(".frame"), bt.down(fe));
  }
  function ye(fe) {
    if (fe.pointerType !== "touch") return Ue();
    bt.up(fe), (bt.moved() || He) && (_e = performance.now() + Xe);
  }
  function Oe(fe, De) {
    performance.now() < _e || (fe !== e(K) ? Je(fe, De.detail === 0) : rt && De.detail !== 0 ? (clearTimeout(xe), xe = setTimeout(() => e(K) >= 0 && !e(kt) && $e(), Xe)) : $e());
  }
  function ot(fe) {
    e(ie).scale <= 1 || h(we, { x: fe.clientX, y: fe.clientY, gone: !1 }, !0);
  }
  function pt(fe) {
    if (!e(we)) return;
    const [De, Ge] = [fe.clientX - e(we).x, fe.clientY - e(we).y];
    !e(we).gone && Math.hypot(De, Ge) < 4 || (h(ie, Dr(e(ie), De, Ge, Me(e(Q)), e(Pe))), h(we, { x: fe.clientX, y: fe.clientY, gone: !0 }, !0));
  }
  function Ue() {
    if (e(we)?.gone) {
      const fe = (De) => De.stopPropagation();
      window.addEventListener("click", fe, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", fe, { capture: !0 }));
    }
    h(we, null);
  }
  const je = /* @__PURE__ */ q(() => r()[e(Q)]?.id);
  Et(() => {
    e(je), h(ie, Sa), h(we, null), h(nt, !1), le(), gn(() => e(pe).state) === "loading" && h(re, null);
  });
  function st({ x: fe, y: De }) {
    const Ge = (Tt) => {
      const jt = Me(Tt);
      return Math.hypot(jt.x + jt.w / 2 - fe, jt.y + jt.h / 2 - De);
    };
    return r().reduce((Tt, jt, Jt) => Ge(Jt) < Ge(Tt) ? Jt : Tt, 0);
  }
  const gt = () => !mn || Sf(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), yt = /* @__PURE__ */ q(() => {
    const fe = e(ie).scale * e(ve);
    if (e(kt) || fe <= 1.01 && (e(Q) < 0 || !gt())) return null;
    const { x: De, y: Ge } = e(Ae), Tt = window.visualViewport, jt = e(Q) < 0 ? st({ x: De + Tt.width / 2, y: Ge + Tt.height / 2 }) : e(Q);
    return e(Z)[jt] && Cd(Math.max(e(Z)[jt].w, e(Z)[jt].h) * devicePixelRatio * fe) ? r()[jt].id : null;
  });
  Et(() => {
    const fe = e(yt) ?? (e(Q) >= 0 && !e(kt) && gt() ? e(je) : null);
    if (!fe) return;
    const De = setTimeout(() => h(re, fe, !0), e(yt) ? de : te);
    return () => clearTimeout(De);
  }), Et(() => {
    e(yt) && h(Ne, e(yt), !0);
  });
  const mt = 1e3;
  let ae = /* @__PURE__ */ X(0), ke = 0;
  function qe() {
    ke = performance.now(), h(pe, { state: "failed" });
  }
  Et(() => {
    e(ae);
    const fe = e(re), De = gn(() => r().find((jt) => jt.id === fe)?.s);
    if (h(V, 0), h(pe, { state: null }), !De) return;
    const Ge = new AbortController();
    let Tt = null;
    return h(pe, { state: "loading", share: null }), Bw(Nd(De), (jt) => !Ge.signal.aborted && h(pe, { state: "loading", share: jt }), Ge.signal).then((jt) => {
      Ge.signal.aborted || (jt ? h(Ce, Tt = URL.createObjectURL(jt), !0) : h(pe, { state: "most" }));
    }).catch(() => Ge.signal.aborted || qe()), () => {
      Ge.abort(), h(Ce, null), Tt && URL.revokeObjectURL(Tt);
    };
  }), _n(() => {
    const fe = window.visualViewport, De = () => {
      e(ve) !== fe.scale && Yt(), h(ve, fe.scale, !0), h(Ae, { x: fe.offsetLeft, y: fe.offsetTop });
    };
    De();
    for (const Ge of ["resize", "scroll"]) fe.addEventListener(Ge, De);
    return () => {
      for (const Ge of ["resize", "scroll"]) fe.removeEventListener(Ge, De);
    };
  });
  function at(fe, De, Ge) {
    const Tt = fe.id === s() || Ge === e(K) ? o() : l().get(fe.id);
    return Tt ? Zc(
      {
        x: Tt.left - e(P),
        y: Tt.top - e(wt) - e(H),
        w: Tt.width,
        h: Tt.height
      },
      De
    ) : null;
  }
  let ut = window.scrollY, wt = /* @__PURE__ */ X(0);
  Et(() => {
    o(), ut = window.scrollY;
  });
  let it = /* @__PURE__ */ X(null);
  const Rt = /* @__PURE__ */ q(() => e(ee)?.id);
  Et(() => {
    const fe = e(Rt);
    let De = !0;
    const Ge = setTimeout(
      async () => {
        const Tt = await i()(fe);
        De && h(it, Tt, !0);
      },
      90
    );
    return () => {
      De = !1, clearTimeout(Ge);
    };
  });
  const Be = 220, _t = 110, Dt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ X(null), Mt = null, Vt = 0;
  const an = (fe) => e(j)?.querySelectorAll(".frame")[fe];
  function Te() {
    Mt?.cancel(), Mt = null, h(Pt, null);
  }
  async function Ee(fe, De) {
    const Ge = e(j).querySelector(".frames").getBoundingClientRect(), Tt = an(fe).getBoundingClientRect();
    if (Te(), h(me, De, !0), Dt() || (h(Pt, r()[fe].id, !0), await Ka(), !e(
      j
      // closed meanwhile
    ))) return;
    const jt = {
      x: Tt.left - Ge.left,
      y: Tt.top - Ge.top,
      w: Tt.width,
      h: Tt.height
    }, Jt = an(fe)?.animate({ transform: [Zc(jt, e(Z)[fe]) ?? "none", "none"] }, {
      duration: Be,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Jt) return Te();
    Mt = Jt, Jt.onfinish = () => Mt === Jt && Te();
  }
  let tt = !1;
  function Je(fe, De) {
    e(kt) || (tt = De, Ee(fe, { id: r()[fe].id, at: fe }), e(j).focus({ preventScroll: !0 }));
  }
  async function $e() {
    const fe = e(K);
    h(ie, Sa), await Ee(fe, null), tt && e(j) && an(fe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ft(fe) {
    const De = e(K) + fe;
    De < 0 || De >= r().length || (Te(), h(me, { id: r()[De].id, at: De }, !0));
  }
  Et(() => {
    e(K), r().length < 2 && h(me, null), Ka().then(() => {
      document.activeElement === document.body && e(j)?.focus({ preventScroll: !0 });
    });
  });
  const At = 1600;
  let Ut = /* @__PURE__ */ X(!1), Ct = 0;
  function Yt() {
    h(Ut, !1), clearTimeout(Ct), Ct = setTimeout(() => h(Ut, !0), At);
  }
  const Lt = 220;
  let kt = /* @__PURE__ */ X(!1), Ft = 0;
  const un = 2400, Mn = /* @__PURE__ */ q(() => e(pe).state !== null && e(pe).state !== "loading");
  let fn = /* @__PURE__ */ X(!1);
  Et(() => {
    if (!e(Mn)) return;
    h(fn, !0);
    const fe = setTimeout(() => h(fn, !1), un);
    return () => {
      clearTimeout(fe), h(fn, !1);
    };
  });
  const Nn = /* @__PURE__ */ q(() => e(pe).state !== null && e(ie).scale * e(ve) > 1.01 && !e(kt) && (e(Q) < 0 || e(je) === e(re)) && (!e(Mn) || e(fn) || !e(Ut)));
  function En() {
    e(kt) || (Te(), h(ie, Sa), h(wt, window.scrollY - ut), h(kt, !0), Ft = setTimeout(T(), Lt));
  }
  function Xt(fe, De = !1) {
    if (e(kt)) return;
    if (e(K) < 0) {
      b()(fe, De);
      return;
    }
    const Ge = performance.now();
    De && Ge - Vt < _t || (Vt = Ge, ft(fe));
  }
  function pn(fe) {
    const De = [...e(j).querySelectorAll("button:not(:disabled)")].filter((jt) => jt.checkVisibility({ visibilityProperty: !0 })), Ge = De.indexOf(document.activeElement), Tt = Ge >= 0 || document.activeElement === e(j);
    (fe.shiftKey ? Ge > 0 : Tt && Ge < De.length - 1) || (fe.preventDefault(), De.at(fe.shiftKey ? -1 : 0)?.focus());
  }
  function $t(fe) {
    if (!(fe.altKey || fe.ctrlKey || fe.metaKey)) {
      if (fe.key === "Tab") {
        pn(fe);
        return;
      }
      if (fe.key === "Escape") {
        e(ie).scale > 1 ? h(ie, Sa) : e(K) >= 0 && !e(kt) ? $e() : En();
        return;
      }
      if ((fe.key === "Enter" || fe.key === " ") && fe.target === e(j)) {
        if (fe.preventDefault(), fe.repeat || !e(D)) return;
        e(K) >= 0 ? $e() : Je(Math.max(0, e(F)), !1);
        return;
      }
      fe.key !== "ArrowLeft" && fe.key !== "ArrowRight" || (fe.preventDefault(), Xt(fe.key === "ArrowLeft" ? -1 : 1, fe.repeat));
    }
  }
  function Qt(fe) {
    if (!(fe.button !== 0 || !e(j).contains(fe.target))) {
      if (rt = fe.pointerType === "touch", rt) return B(fe);
      fe.target.closest(".frame.near") && ot(fe), fe.target.closest(".frame, .lane, .actions") || En();
    }
  }
  _n(() => Wr(En)), Et(() => e(K) >= 0 ? Wr(() => !e(kt) && $e()) : void 0), _n(() => (e(j)?.focus(), Yt(), () => {
    Mt?.cancel(), le(), clearTimeout(Ct), clearTimeout(Ft);
  }));
  var en = E_();
  xt("keydown", wn, $t), xt("pointerdown", wn, Qt), xt("pointermove", wn, (fe) => (Yt(), fe.pointerType === "touch" ? bt.move(fe) : pt(fe))), xt("pointerup", wn, ye), xt("pointercancel", wn, (fe) => (bt.cancel(fe), Ue()));
  let ra, sa;
  var kn = f(en);
  let da, lr;
  St(kn, 31, r, (fe) => fe.id, (fe, De, Ge) => {
    var Tt = b_();
    let jt, Jt;
    var vn = f(Tt);
    {
      var Hn = (bn) => {
        var Tn = g_(), qn = f(Tn);
        a(qn, () => e(De), () => e(Z)[e(Ge)], () => e(Ge) === e(F)), N(() => ge(Tn, "aria-label", e(Ge) === e(K) ? "Back to the whole stack" : `Enlarge photo ${e(Ge) + 1} of ${r().length}${e(Ge) === e(F) ? ", the cover" : ""}`)), G("click", Tn, (dr) => Oe(e(Ge), dr)), _(bn, Tn);
      }, ur = (bn) => {
        var Tn = p_(), qn = f(Tn);
        a(qn, () => e(De), () => e(Z)[e(Ge)], () => !0), _(bn, Tn);
      };
      U(vn, (bn) => {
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
            var x = m_(), O = f(x);
            Bl(O), _(Ea, x);
          }, eo = (Ea) => {
            var x = w_(), O = f(x);
            Bl(O), G("click", x, () => d()("cover", e(De))), _(Ea, x);
          };
          U(dr, (Ea) => {
            e(Ge) === e(F) ? Ea(ns) : Ea(eo, -1);
          });
        }
        var zr = v(dr, 2);
        N(() => qn = Ve(Tn, 1, "tools svelte-5g1i2z", null, qn, {
          small: e(Z)[e(Ge)].w < 264,
          tiny: e(Z)[e(Ge)].w < 130
        })), G("click", zr, () => d()("remove", e(De))), _(bn, Tn);
      };
      U(ts, (bn) => {
        e(D) && c() && bn(ha);
      });
    }
    N(
      (bn, Tn) => {
        jt = Ve(Tt, 1, "frame svelte-5g1i2z", null, jt, bn), Jt = Wt(Tt, "", Jt, Tn);
      },
      [
        () => ({
          cover: e(Ge) === e(F),
          large: e(Ge) === e(K),
          top: e(De).id === e(Pt),
          near: e(Ge) === e(Q) && e(ie).scale > 1,
          eased: e(Ge) === e(Q) && e(nt),
          held: e(Ge) === e(Q) && e(we) !== null,
          flies: e(Ge) === e(F) || l().has(e(De).id) || e(kt) && e(Ge) === e(K)
        }),
        () => ({
          left: `${e(Z)[e(Ge)].x ?? ""}px`,
          top: `${e(Z)[e(Ge)].y ?? ""}px`,
          width: `${e(Z)[e(Ge)].w ?? ""}px`,
          height: `${e(Z)[e(Ge)].h ?? ""}px`,
          "--flight": at(e(De), e(Z)[e(Ge)], e(Ge)),
          scale: e(Ge) === e(Q) && e(ie).scale > 1 ? e(ie).scale : null,
          translate: e(Ge) === e(Q) && e(ie).scale > 1 ? `${e(ie).x}px ${e(ie).y}px` : null
        })
      ]
    ), mh(Tt, () => Dw, () => ({ duration: e(K) >= 0 || Dt() ? 0 : 220 })), _(fe, Tt);
  });
  var Jn = v(kn, 2);
  let Ye;
  var ba = f(Jn);
  {
    var Yr = (fe) => {
      var De = y_(), Ge = f(De);
      N(() => L(Ge, e(se))), _(fe, De);
    };
    U(ba, (fe) => {
      e(D) && fe(Yr);
    });
  }
  var Kr = v(ba, 2), Ar = f(Kr), fa = v(Kr, 2);
  {
    var Gr = (fe) => {
      var De = x_(), Ge = We(De);
      let Tt;
      var jt = f(Ge);
      Bl(jt);
      var Jt = v(jt, 1, !0), vn = v(Ge, 2), Hn = f(vn);
      N(() => {
        Tt = Ve(Ge, 1, "crown svelte-5g1i2z", null, Tt, { on: e(K) === e(F) }), ge(Ge, "aria-disabled", e(K) === e(F)), L(Jt, e(K) === e(F) ? "Cover" : "Make cover"), L(Hn, e(W) ? "Take out" : "Take out of stack");
      }), G("click", Ge, () => e(K) !== e(F) && d()("cover", e(ee))), G("click", vn, () => d()("remove", e(ee))), _(fe, De);
    }, Rr = (fe) => {
      var De = k_(), Ge = v(f(De)), Tt = f(Ge);
      N(
        (jt) => {
          De.disabled = !e(it)?.day, L(Tt, jt);
        },
        [() => e(it)?.day ? vt(e(it).count) : ""]
      ), G("click", De, () => u()(s())), _(fe, De);
    };
    U(fa, (fe) => {
      e(K) >= 0 && c() ? fe(Gr) : u() && fe(Rr, 1);
    });
  }
  var ir = v(fa, 2);
  {
    var ks = (fe) => {
      var De = S_();
      N(() => ge(De, "title", e(D) && e(K) < 0 ? "Show the cover in its folder" : null)), G("click", De, () => m()(e(ee))), _(fe, De);
    };
    U(ir, (fe) => {
      m() && !(e(W) && e(K) >= 0) && fe(ks);
    });
  }
  var Vr = v(ir, 2);
  {
    var Xr = (fe) => {
      var De = M_(), Ge = f(De);
      N(() => L(Ge, M() ? "Put back" : "Take out")), G("click", De, () => y()(e(ee))), _(fe, De);
    };
    U(Vr, (fe) => {
      y() && (!e(D) || e(K) >= 0) && fe(Xr);
    });
  }
  var cr = v(Vr, 2);
  {
    var Jr = (fe) => {
      var De = T_(), Ge = f(De);
      N(() => L(Ge, e(D) ? "Reset stack" : "Put back in stack")), G("click", De, () => d()("reset")), _(fe, De);
    }, $s = /* @__PURE__ */ q(() => e(K) < 0 && c() && (e(D) || e_(c())));
    U(cr, (fe) => {
      e($s) && fe(Jr);
    });
  }
  On(Jn, (fe) => Ln?.(fe));
  var Zr = v(Jn, 2);
  Xw(Zr, Ph(() => e(pe), {
    get shown() {
      return e(Nn);
    },
    get corner() {
      return e(Ae);
    },
    get pinch() {
      return e(ve);
    }
  }));
  var Ga = v(Zr, 2);
  let Ta, Qr;
  var va = f(Ga);
  On(va, (fe) => Ln?.(fe));
  var Pr = v(Ga, 2);
  let $r, es;
  var rn = f(Pr);
  On(rn, (fe) => Ln?.(fe));
  var ja = v(Pr, 2);
  let ta;
  var Va = f(ja);
  On(Va, (fe) => Ln?.(fe)), Cn(en, (fe) => h(j, fe), () => e(j)), N(
    (fe) => {
      ra = Ve(en, 1, "glass pane svelte-5g1i2z", null, ra, {
        resting: e(Ut),
        leaving: e(kt),
        still: g(),
        fixing: p()
      }), ge(en, "aria-label", e(E)), sa = Wt(en, "", sa, {
        "--leave": "220ms",
        "touch-action": e(ve) > 1.01 ? "auto" : "none"
      }), da = Ve(kn, 1, "frames svelte-5g1i2z", null, da, { one: e(K) >= 0, moving: e(Pt) !== null }), lr = Wt(kn, "", lr, { inset: `${e(H) ?? ""}px ${e(P) ?? ""}px 84px` }), Ye = Ve(Jn, 1, "glass actions svelte-5g1i2z", null, Ye, { narrow: e(W) }), L(Ar, fe), Ta = Ve(Ga, 1, "lane svelte-5g1i2z", null, Ta, { narrow: e(W) }), Qr = Wt(Ga, "", Qr, {
        width: "44px",
        left: `${(e(W) ? e(P) : (e(P) - R) / 2) ?? ""}px`
      }), ge(va, "title", `${e(K) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ge(va, "aria-label", e(K) >= 0 ? "Previous in this stack" : "Previous"), va.disabled = e(K) >= 0 ? e(K) === 0 : !w(), $r = Ve(Pr, 1, "lane svelte-5g1i2z", null, $r, { narrow: e(W) }), es = Wt(Pr, "", es, {
        width: "44px",
        right: `${(e(W) ? e(P) : (e(P) - R) / 2) ?? ""}px`
      }), ge(rn, "title", `${e(K) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ge(rn, "aria-label", e(K) >= 0 ? "Next in this stack" : "Next"), rn.disabled = e(K) >= 0 ? e(K) === r().length - 1 : !k(), ta = Wt(ja, "", ta, {
        width: "44px",
        right: `${(e(W) ? e(P) : (e(P) - R) / 2) ?? ""}px`
      }), ge(Va, "title", e(K) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(it)?.day ? xr(e(it).day, e(W) ? "short" : "long") : ""
    ]
  ), xt("wheel", en, Ke), G("click", va, () => Xt(-1)), G("click", rn, () => Xt(1)), G("click", Va, En), sr(en, "clientWidth", (fe) => h(z, fe)), sr(en, "clientHeight", (fe) => h(I, fe)), _(n, en), Ot();
}
Bt(["click"]);
var R_ = /* @__PURE__ */ S('<span class="err svelte-uzy12d"> </span>'), P_ = /* @__PURE__ */ S('<span class="muted svelte-uzy12d"> </span>'), z_ = /* @__PURE__ */ S(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), O_ = /* @__PURE__ */ S('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function L_(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ X(null), r = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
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
      var w = R_(), k = f(w);
      N(() => L(k, e(s))), _(g, w);
    }, p = (g) => {
      var w = aa(), k = We(w);
      {
        var b = (y) => {
          var M = P_(), T = f(M);
          N(
            (z) => L(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, M);
        }, m = (y) => {
          var M = z_(), T = f(M), z = f(T), I = v(T, 2), A = f(I);
          N(
            (R) => {
              L(z, R), L(A, e(a).command);
            },
            [() => vt(e(a).worklist)]
          ), _(y, M);
        };
        U(k, (y) => {
          e(a).worklist === 0 ? y(b) : y(m, -1);
        });
      }
      _(g, w);
    };
    U(c, (g) => {
      e(s) ? g(d) : e(a) && g(p, 1);
    });
  }
  N(() => {
    i.disabled = e(r), L(u, e(r) ? "Checking…" : "Check for unmeasured files");
  }), G("click", i, o), _(n, l), Ot();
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
  let r = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const u = /* @__PURE__ */ q(() => e(r)?.state === "running"), c = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((ee) => ee.state === "failed"));
  Et(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const ee = await qt.rebuildStatus();
      h(r, ee, !0), h(o, null), ee.state === "done" && ee.started_at !== e(i) && (h(i, ee.started_at, !0), t.oncomplete?.());
    } catch (ee) {
      h(o, String(ee), !0);
    }
  }
  _n(() => {
    p();
  }), Et(() => {
    if (!e(u)) return;
    const ee = setInterval(p, 700);
    return () => clearInterval(ee);
  });
  async function g() {
    h(s, !0), h(o, null);
    try {
      h(r, await qt.rebuild(), !0);
    } catch (ee) {
      h(o, String(ee), !0);
    }
  }
  var w = W_(), k = We(w), b = f(k), m = f(b), y = v(b, 2);
  {
    var M = (ee) => {
      var de = C_();
      let te;
      var Q = f(de);
      N(() => {
        te = Ve(de, 1, "link svelte-1xjbga", null, te, { bad: e(r).state === "failed" }), L(Q, e(u) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), G("click", de, () => h(s, !0)), _(ee, de);
    };
    U(y, (ee) => {
      e(r) && e(r).state !== "idle" && ee(M);
    });
  }
  var T = v(k, 2), z = f(T), I = f(z), A = f(I), R = v(I, 2);
  {
    var W = (ee) => {
      var de = N_(), te = f(de);
      N(() => L(te, e(o))), _(ee, de);
    };
    U(R, (ee) => {
      e(o) && ee(W);
    });
  }
  var H = v(R, 2), P = f(H);
  {
    var D = (ee) => {
      var de = cn();
      N(() => L(de, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(ee, de);
    }, E = (ee) => {
      var de = cn("The grid now matches your rules.");
      _(ee, de);
    }, F = (ee) => {
      var de = cn("This can take a few minutes. You can close this and it carries on.");
      _(ee, de);
    };
    U(P, (ee) => {
      e(r)?.state === "failed" ? ee(D) : e(r)?.state === "done" ? ee(E, 1) : e(u) && ee(F, 2);
    });
  }
  var j = v(H, 2);
  {
    var oe = (ee) => {
      var de = I_(), te = f(de);
      N(() => L(te, e(r).error)), _(ee, de);
    };
    U(j, (ee) => {
      e(r)?.state === "failed" && ee(oe);
    });
  }
  var ue = v(j, 2);
  St(ue, 21, () => e(r)?.steps ?? [], Ha, (ee, de) => {
    var te = H_(), Q = f(te), ie = f(Q), ve = f(ie);
    {
      var Ae = (Xe) => {
        var et = D_();
        _(Xe, et);
      }, V = (Xe) => {
        var et = j_();
        _(Xe, et);
      }, we = (Xe) => {
        var et = F_();
        N(() => ge(et, "r", e(de).state === "running" ? 4 : 2)), _(Xe, et);
      };
      U(ve, (Xe) => {
        e(de).state === "done" ? Xe(Ae) : e(de).state === "failed" ? Xe(V, 1) : Xe(we, -1);
      });
    }
    var re = v(Q, 2), pe = f(re), Ce = v(pe), Ne = f(Ce), Pe = v(re, 2), Me = f(Pe), Ke = v(Pe, 2);
    {
      var Re = (Xe) => {
        var et = B_(), dt = v(f(et), 2), Fe = f(dt);
        N(
          (Qe) => {
            et.open = e(de).state === "failed", L(Fe, Qe);
          },
          [() => e(de).log.join(`
`)]
        ), _(Xe, et);
      };
      U(Ke, (Xe) => {
        e(de).log.length && Xe(Re);
      });
    }
    N(() => {
      Ve(te, 1, wl(e(de).state), "svelte-1xjbga"), L(pe, a[e(de).name] ?? e(de).name), L(Ne, `, ${e(de).state ?? ""}`), L(Me, e(de).seconds === null ? "" : e(de).seconds + " s");
    }), _(ee, te);
  });
  var $ = v(ue, 2);
  {
    var ne = (ee) => {
      var de = q_(), te = v(f(de), 6), Q = f(te);
      N(() => L(Q, `python -m photolib.restore_state ${e(c) ?? ""}`)), _(ee, de);
    };
    U($, (ee) => {
      e(c) && ee(ne);
    });
  }
  var me = v($, 2), K = f(me), Z = f(K), se = v(K, 2);
  pl(se, !0), Cn(T, (ee) => h(l, ee), () => e(l)), N(() => {
    b.disabled = e(u), L(m, e(u) ? "Applying…" : "Apply to grid"), L(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(Z, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), G("click", b, g), xt("close", T, () => h(s, !1)), G("click", T, (ee) => ee.target === e(l) && h(s, !1)), G("click", se, () => h(s, !1)), _(n, w), Ot();
}
Bt(["click"]);
var Y_ = /* @__PURE__ */ S('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), $c = /* @__PURE__ */ S("<option> </option>"), K_ = /* @__PURE__ */ S('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), G_ = /* @__PURE__ */ S('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function V_(n, t) {
  zt(t, !0);
  let a = ce(t, "candidate", 3, null), r = ce(t, "saving", 3, !1), s = ce(t, "counts", 3, null), o = ce(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), g = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, I = $n(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const A = `${vt(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${I})`;
    return z > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function b(z, I) {
    const A = { ...a(), [z]: I };
    if (z === "column") {
      const R = i[I] ?? ["="];
      R.includes(A.op) || (A.op = R[0]), A.value = d.has(I) ? 0 : "";
    }
    z === "op" && I === "is null" && (A.value = null), z === "value" && d.has(A.column) && (A.value = Number(I) || 0), t.onedit(A);
  }
  var m = aa(), y = We(m);
  {
    var M = (z) => {
      var I = Y_(), A = f(I), R = f(A), W = v(A, 2);
      N((H) => L(R, `Showing ${H ?? ""}.`), [() => ol(a()).toLowerCase()]), G("click", W, function(...H) {
        t.onclear?.apply(this, H);
      }), _(z, I);
    }, T = (z) => {
      var I = G_(), A = f(I), R = f(A), W = f(R);
      W.value = W.__value = "exclude";
      var H = v(W);
      H.value = H.__value = "include";
      var P;
      Io(R);
      var D = v(R, 2);
      St(D, 21, () => l, Ha, (V, we) => {
        var re = $c(), pe = f(re), Ce = {};
        N(() => {
          L(pe, u[e(we)]), Ce !== (Ce = e(we)) && (re.value = (re.__value = e(we)) ?? "");
        }), _(V, re);
      });
      var E;
      Io(D);
      var F = v(D, 2);
      St(F, 21, () => e(p), Ha, (V, we) => {
        var re = $c(), pe = f(re), Ce = {};
        N(() => {
          L(pe, c[e(we)]), Ce !== (Ce = e(we)) && (re.value = (re.__value = e(we)) ?? "");
        }), _(V, re);
      });
      var j;
      Io(F);
      var oe = v(F, 2);
      {
        var ue = (V) => {
          var we = K_();
          N(() => wr(we, a().value ?? "")), G("input", we, (re) => b("value", re.currentTarget.value)), _(V, we);
        };
        U(oe, (V) => {
          e(g) && V(ue);
        });
      }
      var $ = v(oe, 2), ne = f($);
      ne.value = ne.__value = "end";
      var me = v(ne);
      me.value = me.__value = "0";
      var K;
      Io($);
      var Z = v(A, 2), se = f(Z), ee = f(se), de = f(ee), te = v(ee, 2), Q = f(te), ie = v(se, 2), ve = f(ie), Ae = v(ie, 2);
      N(
        (V, we, re) => {
          P !== (P = a().decision ?? "exclude") && (R.value = (R.__value = a().decision ?? "exclude") ?? "", vo(R, a().decision ?? "exclude")), E !== (E = a().column) && (D.value = (D.__value = a().column) ?? "", vo(D, a().column)), j !== (j = a().op) && (F.value = (F.__value = a().op) ?? "", vo(F, a().op)), K !== (K = V) && ($.value = ($.__value = V) ?? "", vo($, V)), L(de, e(k)), ge(te, "title", we), L(Q, re), ie.disabled = r(), L(ve, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => E1(a()),
          () => ol(a())
        ]
      ), G("change", R, (V) => b("decision", V.currentTarget.value)), G("change", D, (V) => b("column", V.currentTarget.value)), G("change", F, (V) => b("op", V.currentTarget.value)), G("change", $, (V) => b("at", V.currentTarget.value)), G("click", ie, function(...V) {
        t.onconfirm?.apply(this, V);
      }), G("click", Ae, function(...V) {
        t.onclear?.apply(this, V);
      }), _(z, I);
    };
    U(y, (z) => {
      a() && t.screen.rule === !1 ? z(M) : a() && z(T, 1);
    });
  }
  _(n, m), Ot();
}
Bt(["click", "change", "input"]);
var X_ = /* @__PURE__ */ S('<span class="svelte-aof9c2"> </span>'), J_ = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Z_ = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Q_ = /* @__PURE__ */ S('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function $_(n, t) {
  zt(t, !0);
  let a = ce(t, "rules", 19, () => []), r = ce(t, "unmatched", 3, null), s = ce(t, "busy", 3, !1);
  var o = Q_(), l = f(o), i = v(f(l));
  {
    var u = (b) => {
      var m = X_(), y = f(m);
      N(() => L(y, a().length)), _(b, m);
    };
    U(i, (b) => {
      a().length && b(u);
    });
  }
  var c = v(l, 2), d = f(c), p = v(c, 2), g = f(p);
  St(g, 19, a, (b) => b.id, (b, m, y) => {
    var M = J_(), T = f(M), z = f(T), I = v(T, 2), A = f(I), R = v(I, 2);
    let W;
    var H = f(R), P = v(R, 2), D = f(P), E = v(P, 2), F = f(E), j = v(F, 2), oe = v(j, 2);
    N(
      (ue, $, ne) => {
        L(z, e(y) + 1), ge(I, "title", e(m).predicate), L(A, ue), W = Ve(R, 1, "dec svelte-aof9c2", null, W, { exclude: e(m).decision === "exclude" }), L(H, e(m).decision === "exclude" ? "Exclude" : "Keep"), L(D, `${$ ?? ""} files · ${ne ?? ""}`), F.disabled = s() || e(y) === 0, ge(F, "aria-label", `Move rule ${e(y) + 1} up`), j.disabled = s() || e(y) === a().length - 1, ge(j, "aria-label", `Move rule ${e(y) + 1} down`), oe.disabled = s(), ge(oe, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => ol(e(m).term),
        () => vt(e(m).paths),
        () => $n(e(m).bytes)
      ]
    ), G("click", F, () => t.onmove(e(m), e(y) - 1)), G("click", j, () => t.onmove(e(m), e(y) + 1)), G("click", oe, () => t.ondelete(e(m))), _(b, M);
  });
  var w = v(g, 2);
  {
    var k = (b) => {
      var m = Z_(), y = v(f(m), 6), M = f(y);
      N((T, z) => L(M, `${T ?? ""} files · ${z ?? ""}`), [
        () => vt(r().paths),
        () => $n(r().bytes)
      ]), _(b, m);
    };
    U(w, (b) => {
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
    update(c, d, p, g, w = null, k = !1, b = Qs) {
      (!(d === r && p === s && w === o && k === l && b === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = d, s = p, o = w, l = k, i = b), n = c, !(r <= 0) && (a = Vo(t, n, a, r, g, s, o, l, i));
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
  else if (o === "PageUp") p = Math.min(d - 1, m(n[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, m(n[d].top + l));
  else return null;
  const g = kr(n[d], t, a, r)[s - n[d].from], w = i ?? g.x + g.w / 2;
  if (p < 0 || p >= n.length) return { at: s, goal: w };
  const k = (y) => Math.max(y.x - w, w - y.x - y.w, 0);
  return { at: kr(n[p], t, a, r).reduce(
    (y, M) => k(M) < k(y) ? M : y
  ).index, goal: w };
  function m(y) {
    return Qn(n, y, y)[0];
  }
}
function lb(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: m }, y) => {
    if (!b) return;
    const M = b.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: b, top: m, end: Math.max(m, Math.min(t, n[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let u = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), c = Math.min(36, Math.floor((a - 12 * u) / i));
  const d = c >= 14;
  d || (u = 14, c = Math.min(36, a / i));
  const p = d ? s.find((b) => b.year === r) ?? s[0] : null, g = i * c + (d ? 12 * u : 0) - Math.max(0, c - u);
  let w = Math.max(0, Math.floor((a - g) / 2));
  return { rungs: s.map((b) => {
    const m = { year: b.year, y: w, tall: c + (b === p ? 12 * u : 0), slots: Array(12).fill(null) }, y = b === p ? u : Math.max(0, c - u) / 12;
    for (const M of b.held) {
      const T = Number(M.day.slice(5, 7)) - 1, z = l ? 11 - T : T;
      m.slots[z] = { ...M, y: w + u + z * y, tall: y };
    }
    return w += m.tall, m;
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
  let a = ce(t, "months", 19, () => []), r = ce(t, "hidden", 3, !1);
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
  const p = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), g = /* @__PURE__ */ q(() => lb(a(), e(p), e(l), e(d))), w = /* @__PURE__ */ q(() => e(g).rungs), k = /* @__PURE__ */ q(() => e(i) === null || !e(w).length ? null : ql(e(g), e(i))), b = /* @__PURE__ */ q(() => {
    const D = Array.from({ length: 12 }, (E, F) => Kg(`2001-${String(F + 1).padStart(2, "0")}-01`).name[0]);
    return e(g).newest ? D.reverse() : D;
  });
  Et(() => {
    const D = e(o)?.slice(0, 4);
    if (e(u) || !D) return;
    const E = setTimeout(() => h(d, D, !0), s);
    return () => clearTimeout(E);
  });
  let m = null;
  Et(() => {
    r() || !a().length || (m = null, gn(M));
  });
  function y({ day: D, top: E }) {
    window.scrollTo(0, E), m = { day: D, y: window.scrollY }, M();
  }
  function M() {
    m?.y !== window.scrollY && (m = null);
    const D = m ? m.day : t.dayAt(window.scrollY);
    D !== void 0 && D?.slice(0, 7) !== e(o)?.slice(0, 7) && h(o, D, !0), e(o) && h(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Et(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), _n(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const T = (D) => Math.max(0, Math.min(e(l), D.clientY - D.currentTarget.getBoundingClientRect().top));
  function z(D) {
    D.button !== 0 || !e(w).length || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), h(u, !0), h(i, T(D), !0), y(ql(e(g), e(i))));
  }
  function I(D) {
    const E = e(i);
    h(i, T(D), !0), e(u) && e(i) !== E && y(ql(e(g), e(i)));
  }
  function A(D) {
    h(u, !1), h(i, null), D.pointerType !== "mouse" && h(c, !1);
  }
  function R() {
    e(u) || (h(c, !1), h(i, null));
  }
  var W = ub();
  let H, P;
  St(W, 21, () => a().length > 1 ? e(w) : [], (D) => D.year, (D, E) => {
    const F = /* @__PURE__ */ q(() => e(o)?.startsWith(e(E).year));
    var j = cb();
    let oe, ue;
    var $ = f(j);
    let ne;
    var me = f($), K = v($, 2);
    St(K, 17, () => e(E).slots, Ha, (Z, se, ee) => {
      var de = ib();
      let te;
      Wt(de, "", {}, { "--slot": ee + 1 });
      var Q = f(de);
      N(
        (ie) => {
          te = Ve(de, 1, "svelte-13u5rpl", null, te, ie), L(Q, e(se) ? e(b)[ee] : "");
        },
        [
          () => ({
            none: !e(se),
            here: e(F) && e(se)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(se) && e(se).day === e(k)?.day
          })
        ]
      ), _(Z, de);
    }), N(
      (Z, se) => {
        oe = Ve(j, 1, "rung svelte-13u5rpl", null, oe, { open: e(g).named && e(E).year === e(d) }), ue = Wt(j, "", ue, { "--y": `${e(E).y ?? ""}px` }), ne = Ve($, 1, "svelte-13u5rpl", null, ne, Z), L(me, se);
      },
      [
        () => ({
          here: e(F),
          aim: e(k)?.day.startsWith(e(E).year)
        }),
        () => e(E).year.slice(2)
      ]
    ), _(D, j);
  }), N(() => {
    H = Ve(W, 1, "edge svelte-13u5rpl", null, H, { using: e(c) }), ge(W, "hidden", r()), P = Wt(W, "", P, { "--pitch": `${e(g).pitch ?? ""}px` });
  }), xt("pointerenter", W, () => h(c, !0)), G("pointerdown", W, z), G("pointermove", W, I), G("pointerup", W, A), xt("pointercancel", W, A), xt("pointerleave", W, R), sr(W, "clientHeight", (D) => h(l, D)), _(n, W), Ot();
}
Bt(["pointerdown", "pointermove", "pointerup"]);
const ds = 640, fb = ds * ds / 2, hr = 32, tu = 24, nu = 8, vb = 3, hb = 15e3, gb = 2, pb = 4, mb = 80;
function wb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), c = [], d = [];
  let p = [], g = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, m = 0, y = 0, M = 0, T = !1, z = !1;
  function I(E) {
    if (!z) {
      p = E.slice(0, hr * (T ? s.length : tu)), g = new Set(p);
      for (let F = p.length - 1; F >= 0; F--) {
        const j = o.get(p[F]);
        j !== void 0 && (o.delete(p[F]), o.set(p[F], j));
      }
      A();
    }
  }
  function A() {
    const E = performance.now();
    for (; !z && y < vb && c.length < nu * 2; ) {
      const F = [];
      for (const j of p)
        if (!(o.has(j) || i.has(j) || E - (u.get(j) ?? -1 / 0) < hb) && F.push(j) === nu)
          break;
      if (!F.length) return;
      for (const j of F) i.add(j);
      R(F);
    }
  }
  async function R(E) {
    y++;
    try {
      const F = await fetch("/g?l=" + E.join("."));
      if (!F.ok) throw new Error(String(F.status));
      const j = new Uint8Array(await F.arrayBuffer());
      let oe = E.length;
      E.forEach((ue, $) => {
        if (j[$] !== 1) {
          u.set(ue, performance.now()), i.delete(ue);
          return;
        }
        c.push({ hash: ue, data: j.subarray(oe, oe += fb) });
      });
    } catch {
      for (const F of E)
        u.set(F, performance.now()), i.delete(F);
    }
    y--, !z && (c.length && !M && (M = requestAnimationFrame(P)), A());
  }
  function W() {
    for (; !T; ) H();
    if (l.length) return l.pop();
    for (const [E, F] of o)
      if (!(g.has(E) || w.has(E)))
        return o.delete(E), F;
    return null;
  }
  function H() {
    const E = n.createTexture();
    if (n.bindTexture(r, E), n.texStorage3D(r, 1, t, ds, ds, hr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(E), T = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const F = s.push(E) * hr - hr;
    for (let j = hr - 1; j >= 0; j--) l.push(F + j);
    T = s.length === tu;
  }
  function P() {
    if (M = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const E = performance.now() + 2;
    for (; c.length && d.length < pb && performance.now() < E; ) {
      for (let F = 0; F < gb && c.length; ) {
        const { hash: j, data: oe } = c.shift();
        if (i.delete(j), !g.has(j)) continue;
        const ue = W();
        if (ue === null) {
          u.set(j, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ue / hr)]), n.compressedTexSubImage3D(r, 0, 0, 0, ue % hr, ds, ds, 1, t, oe), o.set(j, ue), k.add(j), F++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    c.length && (M = requestAnimationFrame(P)), k.size && !m && (m = setTimeout(D, Math.max(0, b + mb - performance.now()))), A();
  }
  function D() {
    m = 0, b = performance.now();
    const E = k;
    k = /* @__PURE__ */ new Set(), a(E);
  }
  return {
    SIDE: ds,
    want: I,
    /** Where a photograph's is, or null. */
    find(E) {
      const F = o.get(E);
      return F === void 0 ? null : { texture: s[Math.floor(F / hr)], layer: F % hr };
    },
    /** These stay where they are until something else is pinned. */
    pin(E) {
      w = E;
    },
    stop() {
      z = !0, cancelAnimationFrame(M), clearTimeout(m), c.length = 0, o.clear();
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
  let w = 0, k = !1, b = !1;
  r.useProgram(o);
  const m = (Fe) => r.getUniformLocation(o, Fe), y = m("size"), M = m("from"), T = m("to"), z = m("turn"), I = m("spread"), A = m("side"), R = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, R);
  for (const Fe of ou.keys())
    r.enableVertexAttribArray(Fe), r.vertexAttribDivisor(Fe, 1);
  r.enable(r.BLEND);
  const W = wb(r, l, (Fe) => {
    for (const Qe of Fe) ve.has(Qe) && (V = !0);
    V && t.arrived();
  }), H = [];
  let P = 0, D = !1, E = 0, F = 0;
  function j() {
    for (; !b && !k && !D && P < ru && P + H.length < ru + xb; ) {
      const Fe = t.next(yb);
      if (!Fe.length) break;
      for (const Qe of Fe) d.add(Qe);
      ue(Fe);
    }
    b || P || H.length || (p.size && !k && !F && E < Sb && (F = setTimeout(oe, kb * 2 ** Math.min(E++, 4))), t.idle());
  }
  function oe() {
    clearTimeout(F), F = 0, D = !1;
    for (const Fe of p) d.delete(Fe);
    p.clear(), j();
  }
  async function ue(Fe) {
    P++;
    try {
      const Qe = await fetch("/g?s=" + Fe.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const _e = new Uint8Array(await Qe.arrayBuffer()), xe = Fe.filter((Le, He) => _e[He] === 1);
      xe.length && (H.push({ hashes: xe, data: _e.subarray(Fe.length) }), E = 0), Fe.forEach((Le, He) => _e[He] === 1 || p.add(Le));
    } catch {
      for (const Qe of Fe) p.add(Qe);
      D = !0;
    }
    P--, !b && (H.length && me(), j());
  }
  const $ = [];
  let ne = 0;
  function me() {
    !ne && !b && (ne = requestAnimationFrame(K));
  }
  function K() {
    if (ne = 0, b) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Fe = performance.now() + 2;
    let Qe = !1;
    for (; H.length && !k && $.length < Tb && performance.now() < Fe; ) {
      const _e = H[0], xe = w % As;
      if (xe === 0 && !Z()) break;
      const Le = Math.min(Mb, _e.hashes.length, As - xe);
      r.bindTexture(i, g[Math.floor(w / As)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        Cr,
        Cr,
        Le,
        l,
        _e.data.subarray(0, Le * au)
      );
      for (const He of _e.hashes.splice(0, Le))
        c.set(He, w++), ie.has(He) && (V = !0);
      _e.data = _e.data.subarray(Le * au), _e.hashes.length || H.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    k && (H.length = 0), Qe && t.arrived(), H.length && me(), j();
  }
  function Z() {
    if (g.length >= bb)
      return k = !0, !1;
    const Fe = r.createTexture();
    return r.bindTexture(i, Fe), r.texStorage3D(i, 1, l, Cr, Cr, As), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Fe), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), g.push(Fe), !0);
  }
  let se = 0, ee = 0, de = 0, te = 0, Q = !0;
  const ie = /* @__PURE__ */ new Set(), ve = /* @__PURE__ */ new Set();
  let Ae = /* @__PURE__ */ new Set(), V = !1, we = "";
  function re() {
    const Fe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Fe === we && !Q) return !1;
    we = Fe;
    const { rim: Qe, ink: _e, drops: xe, shine: Le, dim: He } = tc[we];
    return r.uniform1f(m("px"), te), r.uniform4fv(m("rim"), Qe), r.uniform3fv(m("shadow"), _e), r.uniform3fv(m("drops"), xe), r.uniform1f(m("shine"), Le), r.uniform1f(m("dim"), He), !0;
  }
  function pe(Fe, Qe, _e) {
    Qe === ee && Fe === de && _e === te || (ee = Qe, de = Fe, te = _e, a.width = Math.round(Fe * _e), a.height = Math.round(Qe * _e), a.style.width = Fe + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), Q = !0);
  }
  function Ce({ rows: Fe, items: Qe, width: _e, look: xe, top: Le, upward: He, vh: rt, whole: nt, between: bt }) {
    if (b || _e <= 0) return;
    const le = window.devicePixelRatio || 1, B = Math.min(rt * Eb, Math.ceil(nt), Math.floor(u / le));
    if (a.hidden = B <= 0, a.hidden) return;
    pe(_e, B, le), re() && (Q = !0);
    const ye = zb(Le, rt, ee, nt, He), Oe = Le - se < rt * (He ? 2 : 0.25) && se > 0 || se + ee - Le - rt < rt * (He ? 0.25 : 2) && se + ee < nt;
    if (!Q && (!Oe || ye === se)) return;
    Q = !1, se = ye, a.style.transform = "translateY(" + se + "px)";
    const ot = [], pt = bt(se, se + ee);
    for (let je = pt ? pt[0] : 0; pt && je <= pt[1]; je++) {
      const { top: st, height: gt } = Fe[je];
      for (const { index: yt, x: mt, w: ae, dy: ke } of kr(Fe[je], Qe, _e, xe)) {
        const qe = { x: mt, y: st + ke, w: ae, h: gt - ke };
        ot.push({ index: yt, a: qe, b: qe, fade: 0 });
      }
    }
    const Ue = Ne(ot, Qe, xe, se, se);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, R), r.bufferData(r.ARRAY_BUFFER, Ue.data, r.STREAM_DRAW), Pe(Ue);
  }
  function Ne(Fe, Qe, _e, xe, Le) {
    const He = te;
    ie.clear(), ve.clear(), Ae = /* @__PURE__ */ new Set(), V = !1;
    const rt = [[], []];
    let nt = 0;
    const bt = (Oe, ot, pt, Ue, je, st, gt) => {
      let yt = c.get(Oe.s);
      yt === void 0 && (ie.add(Oe.s), yt = c.get(ot.s), Oe = ot);
      let mt = yt === void 0 ? null : g[Math.floor(yt / As)], ae = yt === void 0 ? -1 : yt % As;
      const ke = yi(Math.max(Ue.w, Ue.h, je.w, je.h) * He);
      if (st <= 0 && (ke || yt === void 0)) {
        const Be = W.find(Oe.s);
        Be && ({ texture: mt, layer: ae } = Be), ke && (Be ? Ae : ve).add(Oe.s);
      }
      const [qe, at] = bi(Oe, Ue.w, Ue.h), [ut, wt] = Ue === je ? [qe, at] : bi(Oe, je.w, je.h), it = rt[gt ? 0 : 1][Math.max(0, st)] ??= /* @__PURE__ */ new Map();
      let Rt = it.get(mt);
      Rt || it.set(mt, Rt = []), Rt.push(
        Ue.x * He,
        (Ue.y - xe) * He,
        Ue.w * He,
        Ue.h * He,
        je.x * He,
        (je.y - Le) * He,
        je.w * He,
        je.h * He,
        qe,
        at,
        ut,
        wt,
        ae,
        (st < 0 ? 3 : 5) * He,
        st,
        gt,
        pt[0],
        pt[1],
        pt[2],
        Math.min(Ue.shown ?? Ue.h, Ue.h) * He,
        Math.min(je.shown ?? je.h, je.h) * He
      ), nt++;
    };
    for (const { index: Oe, a: ot, b: pt, fade: Ue } of Fe) {
      const je = Qe[Oe], st = c.has(je.s) ? [0, 0, 0] : t.colour(je);
      if (!st) {
        ie.add(je.s);
        continue;
      }
      const gt = go(_e, je);
      if (bt(je, je, st, ot, pt, gt.length ? 0 : -1, Ue), !gt.length) continue;
      const yt = lu(_e, gt.length, ot), mt = ot === pt ? yt : lu(_e, gt.length, pt);
      gt.forEach((ae, ke) => bt(ae, je, st, yt[ke], mt[ke], ke + 1, Ue));
    }
    for (const Oe of rt) Oe.reverse();
    const le = new Float32Array(nt * Wl);
    let B = 0;
    for (const Oe of rt.flat())
      for (const ot of Oe?.values() ?? [])
        le.set(ot, B), B += ot.length;
    const ye = rt.map(
      (Oe) => Oe.filter(Boolean).map(
        (ot) => [...ot].map(([pt, Ue]) => ({ texture: pt, floats: Ue.length }))
      )
    );
    return { data: le, passes: ye };
  }
  function Pe({ passes: Fe }) {
    let Qe = 0;
    for (const _e of Fe)
      for (const xe of _e) {
        _e.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, Ab * te), Me(Qe, xe.reduce((Le, { floats: He }) => Le + He, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Le, floats: He } of xe)
          r.bindTexture(i, Le), r.uniform1f(A, g.includes(Le) ? Cr : W.SIDE), Me(Qe, He), Qe += He;
      }
  }
  function Me(Fe, Qe) {
    let _e = Fe * 4;
    ou.forEach((xe, Le) => {
      r.vertexAttribPointer(Le, xe, r.FLOAT, !1, Wl * 4, _e), _e += xe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Wl);
  }
  const Ke = r.createBuffer();
  let Re = null;
  function Xe(Fe, Qe, _e, { width: xe, top: Le, vh: He }) {
    if (b) return;
    const rt = window.devicePixelRatio || 1;
    a.hidden = !1, pe(xe, Math.max(ee, He), rt), (Le < se || Le + He > se + ee) && (se = Le < se ? Le : Le + He - ee, a.style.transform = "translateY(" + se + "px)"), re(), Q = !0, r.bindBuffer(r.ARRAY_BUFFER, Ke), (Re?.near !== Fe.near || V) && (Re = { near: Fe.near, set: Ne(Fe.near, Fe.items, Fe.look, ...Fe.down) }, r.bufferData(r.ARRAY_BUFFER, Re.set.data, r.STATIC_DRAW), W.pin(Ae)), r.uniform1f(M, (Qe[0] + Le - se) * rt), r.uniform1f(T, (Qe[1] + Le - se) * rt), r.uniform1f(z, _e), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((se + ee - Le - He) * rt), a.width, Math.ceil(He * rt) + 1), Pe(Re.set), r.disable(r.SCISSOR_TEST);
  }
  function et() {
    Re = null, W.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(z, 0), Q = !0;
  }
  function dt() {
    b = !0, clearTimeout(F), cancelAnimationFrame(ne), H.length = 0, c.clear(), W.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (dt(), t.lost());
  }), n.prepend(a), {
    paint: Ce,
    glide: Xe,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: et,
    /** Whether a photograph's picture is here to draw. */
    has: (Fe) => c.has(Fe),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: W.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Fe) => Ae.has(Fe),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Fe) => d.has(Fe),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      E = 0, D ? oe() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Q = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return V && (Q = !0), V;
    },
    destroy() {
      dt(), r.getExtension("WEBGL_lose_context")?.loseContext();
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
  function w(A) {
    A && c.add(A), g ||= requestAnimationFrame((R) => {
      g = 0;
      for (const P of d) P.draw(R);
      const W = performance.now() + Cb, H = [...c].map((P) => ({ one: P, near: a(P.el) }));
      H.sort((P, D) => Number(D.near) - Number(P.near));
      for (const { one: P, near: D } of H) {
        if (!D && performance.now() > W) break;
        c.delete(P), P.draw(R);
      }
      (c.size || d.size) && w();
    });
  }
  function k(A, R) {
    s.set(A, R), s.size > r && s.delete(s.keys().next().value);
  }
  function b(A) {
    const R = o.get(A);
    o.delete(A);
    for (const W of R ?? []) W.came(A);
  }
  function m() {
    if (i || u || !t) return i;
    try {
      i = new Worker(`${qr}/cards.js`, { name: qr });
    } catch {
      return u = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [R, W] of A)
        W ? k(R, W) : o.has(R) && y(R), s.has(R) && b(R);
    }, i.onerror = () => {
      u = !0, i = null;
      for (const A of [...o.keys()])
        y(A), s.has(A) && b(A);
    }, i;
  }
  function y(A) {
    if (l.has(A)) return;
    const R = new Image();
    if (R.fetchPriority = "low", R.src = n(A), R.complete && R.naturalWidth) {
      k(A, R);
      return;
    }
    l.set(A, R);
    const W = (H) => {
      l.get(A) === R && (l.delete(A), H && k(A, R), b(A));
    };
    R.decode().then(() => W(!0), () => W(!1));
  }
  function M(A) {
    const R = s.get(A);
    return R ? (s.delete(A), s.set(A, R), !0) : !1;
  }
  function T(A, R, W = null) {
    let H = A.filter((D) => !M(D));
    const P = H.length && W ? m() : null;
    P || H.forEach(y), H = H.filter((D) => !s.has(D));
    for (const D of H)
      o.has(D) || o.set(D, /* @__PURE__ */ new Set()), o.get(D).add(R);
    return P && P.postMessage({ need: H, list: W() }), H;
  }
  function z(A, R) {
    const W = o.get(A);
    W?.delete(R), !(!W || W.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function I() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const R = A.getContext("2d", { willReadFrequently: !0 }), W = /* @__PURE__ */ new Set();
    let H = null, P = !1, D = 0, E = 0, F = [], j = [];
    const oe = { el: A, came: ue, draw: $ };
    function ue(K) {
      W.delete(K), W.size || w(oe);
    }
    function $(K, Z = !1) {
      if (!H) return;
      const { frames: se, w: ee, h: de, look: te, tint: Q } = H;
      let ie = !1;
      j = se.map((Me, Ke) => {
        const Re = Math.min(1, Math.max(0, (K - E - iu - (Ke + 1) * Ib) / Nb));
        return ie ||= Re < 1 && F[Ke] !== D, zf(F[Ke] ?? 0, D, 1 - (1 - Re) ** 3);
      }), ie ? d.add(oe) : d.delete(oe);
      const ve = window.devicePixelRatio || 1, Ae = Ul(te, se.length, ee, de, () => 1), V = Math.ceil(In - Ae[Ae.length - 1].y), we = Math.round((ee + In * 2) * ve), re = Math.round((V + os) * ve);
      (A.width !== we || A.height !== re) && (A.width = we, A.height = re, A.style.width = ee + In * 2 + "px", A.style.height = V + os + "px", A.style.top = -V + "px", A.style.left = -In + "px");
      const pe = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ce = P ? getComputedStyle(A).getPropertyValue("--accent") : "";
      R.setTransform(1, 0, 0, 1, 0, 0), R.clearRect(0, 0, we, re), R.setTransform(ve, 0, 0, ve, In * ve, V * ve);
      const Ne = Ul(te, se.length, ee, de, (Me) => j[Me]);
      for (let Me = Ne.length - 1; Me >= 0; Me--)
        ne(Ne[Me], se[Me], Q, Me + 1, pe, ve, Ce, Z);
      if (Z) return;
      const Pe = R.createLinearGradient(0, Lr - 1, 0, os);
      Pe.addColorStop(0, "rgb(0 0 0 / 0)"), Pe.addColorStop(1, "rgb(0 0 0 / 1)"), R.globalCompositeOperation = "destination-out", R.fillStyle = Pe, R.fillRect(-In, Lr - 1, ee + In * 2, os), R.globalCompositeOperation = "source-over";
    }
    function ne({ x: K, y: Z, w: se, h: ee }, de, te, Q, ie, ve, Ae, V) {
      const { shine: we, dim: re, rim: pe } = tc[ie];
      if (V) {
        const Xe = (et, dt) => {
          R.beginPath(), R.roundRect(K - et, Z - et, se + et * 2, os - Z + Lr * 2, Lr + et), R.fillStyle = dt, R.fill();
        };
        Xe(1, js(pe, pe[3])), Xe(0, js(te.map((et) => et * (1 - re * Q))));
        return;
      }
      const Ce = Db(ie, ve), Ne = Math.min(dl, se / 2 + In) * ve, Pe = Math.min(ee, os - Z), Me = (Xe, et, dt, Fe, Qe) => R.drawImage(Ce, Xe, 0, et, Qe * ve, dt, Z - In, Fe, Qe);
      Me(0, Ne, K - In, Ne / ve, In + Pe), Me(dl * ve, ve, K - In + Ne / ve, se + In * 2 - Ne * 2 / ve, In + 1), Me(Ce.width - Ne, Ne, K + se + In - Ne / ve, Ne / ve, In + Pe);
      const Ke = (Xe = 0) => R.roundRect(K, Z + Xe, se, Pe + Lr, [Lr, Lr, 0, 0]);
      R.save(), R.beginPath(), Ke(), R.fillStyle = js(te), R.fill(), R.clip();
      const Re = s.get(de.s);
      if (Re) {
        const [Xe, et] = bi({ w: Re.width, h: Re.height }, se, ee), [dt, Fe] = [Re.width * Xe, Re.height * et], [Qe, _e] = [(Re.width - dt) / 2, (Re.height - Fe) / 2];
        R.drawImage(Re, Qe, _e, dt, Fe * Pe / ee, K, Z, se, Pe);
      }
      R.globalAlpha = Ae ? 0.5 : re * Q, R.fillStyle = Ae || "#000", R.fillRect(K, Z, se, Pe), we && (R.beginPath(), Ke(), Ke(1), R.globalAlpha = we, R.fillStyle = "#fff", R.fill("evenodd")), R.restore();
    }
    function me() {
      for (const K of W) z(K, oe);
      W.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(K, Z, se, ee, de, te = null) {
        me(), H = { frames: K, w: Z, h: se, look: ee, tint: de ?? [0.12, 0.12, 0.14] }, A.hidden = !1, p.add(oe), [D, E, F] = [0, 0, K.map(() => 0)];
        for (const Q of T(K.map(({ s: ie }) => ie), oe, te)) W.add(Q);
        $(performance.now(), W.size > 0);
      },
      /** The cover is another size. */
      resize(K, Z) {
        H && (Object.assign(H, { w: K, h: Z }), $(performance.now()));
      },
      hide() {
        H && (me(), H = null, P = !1, A.hidden = !0, p.delete(oe), c.delete(oe), d.delete(oe));
      },
      /** Pointed at, or not any more. */
      open(K) {
        !H || D === Number(K) || ([F, D, E] = [j, Number(K), performance.now()], K || (E -= iu), d.add(oe), w(oe));
      },
      /** Selected, or not any more. */
      wash(K) {
        P !== K && (P = K, H && w(oe));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!H) return /* @__PURE__ */ new Map();
        const K = Ul(H.look, H.frames.length, H.w, H.h, (Z) => j[Z]);
        return new Map(H.frames.map(({ id: Z }, se) => [Z, K[se]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, R = !1) {
      if (!A.length && !i) return;
      const H = A.flatMap((P) => P.close ? P.list : []).slice(0, r / 2).reverse().filter((P) => !M(P)).reverse();
      m()?.postMessage({ lists: A.map(({ list: P }) => P), needs: H, waiting: [...o.keys()], first: R });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((R) => {
        const W = /* @__PURE__ */ new Set(), H = {
          came(P) {
            W.delete(P), W.size || R();
          }
        };
        for (const P of T(A, H)) W.add(P);
        W.size || R();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of p) w(A);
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
  const s = (b, m) => {
    const y = b.rows[m];
    return kr(y, b.items, b.width, b.look).map(({ index: M, x: T, w: z, dy: I }) => ({
      index: M,
      x: T,
      y: y.top + I,
      w: z,
      h: y.height - I,
      top: y.top
    }));
  }, o = Qn(n.rows, ...a), l = Qn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), u = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: c, ofB: d } = Xb(n.rows, t.rows, i, u, n.middle, a[1] - a[0]), p = [], g = ({ x: b, w: m }) => b + m <= 0 || b >= n.width, w = (b, [m, y]) => b.top + b.height >= m && b.top <= y;
  for (const [b, m] of c) {
    if (!w(n.rows[b], a) && !w(t.rows[m], r)) continue;
    const y = s(n, b), M = s(t, m), T = Math.max(y[0].index, M[0].index), z = Math.min(y[y.length - 1].index, M[M.length - 1].index), I = (A, R) => A[R - A[0].index];
    for (const A of y) {
      const { index: R } = A, W = R >= T && R <= z, H = R < T ? T : z, P = W ? I(M, R) : fu(A, I(y, H), I(M, H));
      p.push({ index: R, a: A, b: P, only: W ? 0 : -1, fade: W || g(P) ? 0 : -1 });
    }
    for (const A of M) {
      const { index: R } = A;
      if (R >= T && R <= z) continue;
      const W = R < T ? T : z, H = fu(A, I(M, W), I(y, W));
      p.push({ index: R, a: H, b: A, only: 1, fade: g(H) ? 0 : 1 });
    }
  }
  const k = (b, m, y, M, T) => {
    const [z, I] = fl(b.rows, i, u);
    for (let A = z; A <= I; A++) {
      if (M.has(A) || !w(b.rows[A], y)) continue;
      const R = Jb(b, m, M, A);
      for (const W of s(b, A)) {
        const H = R(W);
        p.push({ index: W.index, a: T < 0 ? W : H, b: T < 0 ? H : W, only: T, fade: T });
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
  for (let w = l, k = u; w <= i && k <= c; ) {
    const b = Math.min(n[w].to, t[k].to) - Math.max(n[w].from, t[k].from), m = Math.abs(n[w].top + n[w].height / 2 - s);
    b > 0 && d.push({ i: w, j: k, worth: b / (1 + 2 * m / o) }), n[w].to < t[k].to ? w++ : k++;
  }
  d.sort((w, k) => k.worth - w.worth);
  const p = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
  for (const { i: w, j: k } of d)
    p.has(w) || g.has(k) || (p.set(w, k), g.set(k, w));
  return { ofA: p, ofB: g };
}
function fu(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Jb(n, t, a, r) {
  const s = t.size / n.size, o = (g) => g.top + g.height / 2, l = (g) => {
    for (let w = r + g; n.rows[w] && Math.abs(w - r) < 12; w += g)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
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
    online: mn,
    seen: (x) => it.has(Number(x.parentElement?.dataset.index)),
    most: mn ? 1200 : 400
  });
  let g = 0;
  const w = [];
  let k = 0, b = null, m = a.look ?? "plain", y = m, M = a.order ?? null, T = a.beside ?? !1, z = a.tall ?? Qs, I = Ds(z), A = 0, R = null, W = null, H = null, P = null, D = !1, E = !1, F = 0, j = 0, oe = 0, ue = a.onState || (() => {
  }), $ = !0, ne = 0, me = !1, K = !1, Z = null, se = !1;
  const ee = () => D || w.length > 0;
  function de(x) {
    x.length && !r.length && (k = Math.max(k, Gn(x[0])));
    for (const O of x) (Gn(O) <= k ? r : w).push(O);
    a.folded?.(w.length ? Gn(w[0]) : null, b);
  }
  function te(x) {
    if (F <= 0) return;
    const O = s.length, Y = Ye ? Ye.began : I;
    if (g = Vo(s, r, g, F, x, m, M, T, Y), s.length > O) {
      const J = s[s.length - 1];
      A = J.top + J.height + Dn;
      for (const he of s.slice(O)) o.push(...Nl(he, r, F, m));
    }
    ie();
  }
  function Q() {
    const x = b ? b.reduce((he, Se) => he + (Se.t <= k ? Se.tiles : 0), 0) : W;
    if (x === null || ee() || F <= 0 || g >= x) return 0;
    const O = s.length ? g / s.length : Math.max(1, F / I), Y = s.length ? A / s.length : I + Dn, J = Math.round((x - g) / O * Y);
    return Math.max(0, Math.min(J, ry - A));
  }
  function ie() {
    n.style.height = A + Q() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function ve() {
    return window.scrollY - n.offsetTop;
  }
  function Ae(x) {
    for (const he of [u, i])
      for (let Se = he.length - 1; Se >= 0; Se--)
        if (he[Se].classList.contains("stacked") === x) return he.splice(Se, 1)[0];
    const O = document.createElement("div");
    O.className = x ? "tile stacked" : "tile", O.tabIndex = -1;
    const Y = document.createElement("div");
    Y.className = "tile-photo";
    const J = document.createElement("img");
    return J.decoding = "async", J.draggable = !1, J.addEventListener("load", () => {
      Rn.get(O).thumbed = !0, Qe(O);
    }), J.addEventListener("error", () => O.classList.add("missing")), Y.appendChild(J), O.appendChild(Y), Rn.set(O, { img: J, photo: Y, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(O), O;
  }
  function V(x, O, Y = !1) {
    const J = Rn.get(O);
    for (const he of [J.img, ...J.cards.map((Se) => Se.firstChild)])
      he.complete || he.removeAttribute("src");
    if (Fe(J), J.deck?.hide(), J.asked = J.thumbed = !1, O.classList.remove("loaded", "missing", "error", "found"), J.photo.style.backgroundImage = "", l.delete(x), wt.delete(x), J.kept = Y && !O.contains(document.activeElement), J.kept) {
      u.push(O);
      return;
    }
    O.remove(), i.push(O);
  }
  function we(x) {
    const O = Rn.get(x);
    if (!O.asked) return;
    O.cards.slice(0, O.frames.length).every((J) => J.firstChild.complete) && x.classList.add("dealt");
  }
  function re(x, O) {
    const Y = Rn.get(x);
    for (!d && !Y.deck && (Y.deck = p.create(), x.insertBefore(Y.deck.el, Y.photo)); d && Y.cards.length < O; ) {
      const J = document.createElement("div");
      J.className = "print", J.hidden = !0;
      const he = document.createElement("img");
      he.decoding = "async", he.draggable = !1, he.fetchPriority = "low", he.addEventListener("load", () => {
        J.classList.add("in"), we(x);
      }), he.addEventListener("error", () => we(x)), J.appendChild(he), x.insertBefore(J, x.firstChild), J.style.setProperty("--deep", String(Y.cards.length + 1)), Y.cards.push(J);
    }
    Y.tally || (Y.tally = document.createElement("span"), Y.tally.className = "tally-chip", Y.tally.textContent = "0", Y.photo.appendChild(Y.tally));
  }
  function pe(x, O, Y, J, he, Se) {
    const ze = Rn.get(x);
    Y.length && re(x, Y.length), x.classList.remove("dealt"), ze.frames = d ? Y : [], ze.w = J, ze.h = he, !d && Y.length && ze.deck.show(Y, J, he, m, Ue(O), Se && !B ? null : () => Te(Number(x.dataset.index)));
    for (const Ze of ze.cards)
      Ze.hidden || (Ze.hidden = !0, Ze.className = "print");
    ze.tally && (ze.tally.firstChild.data = String(O.n));
  }
  function Ce(x, O) {
    const Y = Xi(m, x.frames.length, x.w, x.h);
    x.frames.forEach((J, he) => {
      const Se = x.cards[he];
      Se.dataset.id = String(J.id), Se.className = O ? "print" : "print prompt", Se.style.setProperty("--rest", He(Y[he].rest)), Se.style.setProperty("--open", He(Y[he].open)), Se.hidden = !1, Se.firstChild.src = _c(J.s);
    });
  }
  const Ne = /* @__PURE__ */ new Set(), Pe = /* @__PURE__ */ new Map();
  let Me = 0;
  const Ke = (x, O) => a.sharp && !Ne.has(x.s) && vm(x, O.w, O.h, devicePixelRatio);
  function Re(x = ve(), O = window.innerHeight) {
    if (!a.sharp || !$ || Ye || d && B >= Fo) return;
    const Y = d ? 0 : Math.min(O, B * _u) * (me ? -1 : 1), J = [];
    for (const [he, Se] of l) {
      const ze = Rn.get(Se), Ze = r[he];
      if (!ze.edge && !Ke(Ze, ze)) continue;
      const ct = ze.y + ze.h / 2 - x - O / 2, lt = Math.abs(ct - Y) - ze.h / 2, Nt = Math.max(ze.w, ze.h) * devicePixelRatio;
      ze.edge && lt > O * 2 ? (Fe(ze), Qe(Se)) : is(Nt) > ze.edge && lt < O && J.push({ el: Se, item: Ze, away: lt, long: Nt });
    }
    J.sort((he, Se) => he.away - Se.away);
    for (const { el: he, item: Se, long: ze } of J.slice(0, iy - Me)) Xe(he, Se.s, ze);
  }
  async function Xe(x, O, Y) {
    const J = Rn.get(x), he = new Image();
    dt(J), J.coming = he;
    const Se = new Promise((ze, Ze) => J.halt = Ze);
    J.edge = is(Y), he.alt = "", he.draggable = !1, he.src = Ys(O, Y), Me++;
    try {
      const ze = he.decode().catch((Ze) => {
        if (J.coming !== he || mn || J.edge === is(1 / 0)) throw Ze;
        return J.edge = is(1 / 0), he.src = Ys(O), he.decode();
      });
      await Promise.race([ze, Se]), J.coming === he && et(J, O, he);
    } catch {
      J.coming === he && (J.coming = null, J.sharp || (J.edge = 0, Ne.add(O)));
    }
    Qe(x), Me--, Re(ye.top, ye.vh);
  }
  function et(x, O, Y) {
    x.sharp?.remove(), x.sharp = Y, x.coming = null, x.img.after(Y), Pe.delete(O), Pe.set(O, { img: Y, edge: x.edge }), Pe.size > cy && Pe.delete(Pe.keys().next().value);
  }
  function dt(x) {
    x.coming?.removeAttribute("src"), x.coming = null, x.halt?.();
  }
  function Fe(x) {
    x.sharp?.remove(), dt(x), x.sharp = null, x.edge = 0;
  }
  function Qe(x) {
    const O = Rn.get(x), Y = r[Number(x.dataset.index)];
    if (!Y || !O.thumbed) return;
    const J = !O.sharp && x.classList.contains("backed") && d?.clear(Y.s) && Ke(Y, O);
    x.classList.toggle("loaded", !J);
  }
  let _e = null, xe = 0;
  function Le(x, O) {
    if (!d) return;
    const Y = B === 0;
    if (clearTimeout(xe), Y || (xe = setTimeout(() => {
      !$ || Ye || (B = 0, Le(ve(), window.innerHeight));
    }, Bo)), _e && _e.tall === I && _e.still === Y && _e.count === s.length && Math.abs(_e.top - x) < O / 4) return;
    _e = { top: x, tall: I, still: Y, count: s.length };
    const he = me ? -1 : 1, Se = x + O / 2 + B * _u * he, [ze, Ze] = me ? [bu, yu] : [yu, bu], ct = Qn(s, Se - O * (0.5 + ze), Se + O * (0.5 + Ze));
    if (!ct) return d.want([]);
    const lt = [];
    for (let on = ct[0]; on <= ct[1]; on++) {
      const ya = s[on], xa = (ya.top + ya.height / 2 - Se) * he;
      lt.push({ row: ya, away: xa < 0 ? -xa * 2 : xa });
    }
    lt.sort((on, ya) => on.away - ya.away);
    const Nt = [];
    for (const { row: on } of lt)
      for (const { index: ya, w: xa } of kr(on, r, F, m))
        (yi(Math.max(xa, on.height) * devicePixelRatio) || Y && Nt.length < py) && Nt.push(r[ya].s);
    d.want(Nt);
  }
  const He = ({ y: x, s: O }) => `translateY(${x.toFixed(2)}px) scale(${O.toFixed(4)})`;
  let rt = 0;
  function nt(x = ve()) {
    if (clearTimeout(rt), rt = 0, m === "plain" || !$ || !d) return;
    const O = window.innerHeight, Y = x - O / 2, J = Qn(s, Y, Y + O * 2);
    if (J)
      for (let he = s[J[0]].from; he < s[J[1]].to; he++) {
        const Se = Rn.get(l.get(he));
        if (!Se || Se.asked || (Se.asked = !0, !Se.frames.length)) continue;
        const ze = l.get(he).classList.contains("backed");
        Ce(Se, B === 0 && !Se.kept && !ze && it.has(he));
      }
  }
  let bt = 0, le = 0, B = 0, ye = { top: 0, vh: window.innerHeight };
  function Oe({ top: x, vh: O }) {
    B < Fo ? (nt(x), Re(x, O)) : (d || Re(x, O), clearTimeout(rt), rt = setTimeout(() => {
      B = 0, nt(), Re();
    }, Bo));
  }
  function ot(x, O, Y, J, he, Se) {
    let ze = l.get(x);
    const Ze = r[x];
    if (wt.delete(x)) {
      const ct = Rn.get(ze);
      ct.w = J, ct.h = he, ct.deck?.resize(J, he), ze.classList.contains("loaded") || c.push(x);
    }
    if (!ze) {
      const ct = go(m, Ze);
      ze = Ae(ct.length > 0), ze.dataset.index = String(x);
      const lt = Rn.get(ze).img;
      pe(ze, Ze, ct, J, he, Se), lt.fetchPriority = Se ? "high" : "low", ze.classList.remove("loaded", "missing"), lt.src = Ir(Ze.s), lt.complete && lt.naturalWidth && (Rn.get(ze).thumbed = !0, ze.classList.add("loaded"));
      const Nt = d?.has(Ze.s) ?? !1;
      ze.classList.toggle("backed", Nt);
      const on = Ke(Ze, Rn.get(ze)) ? Pe.get(Ze.s) : null;
      on && !on.img.isConnected && on.edge >= is(Math.max(J, he) * devicePixelRatio) && (Rn.get(ze).edge = on.edge, et(Rn.get(ze), Ze.s, on.img)), Nt || c.push(x), a.fill && a.fill(ze, Ze), pt(ze), ze.isConnected || n.appendChild(ze), l.set(x, ze);
    }
    Rn.get(ze).y = Y, ze.style.width = J + "px", ze.style.height = he + "px", ze.style.transform = "translate(" + O + "px," + Y + "px)";
  }
  function pt(x) {
    Rn.get(x).deck?.wash(x.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function Ue(x) {
    return x.tint === void 0 && (x.tint = x.th ? a.average(x.th) : null), x.tint;
  }
  function je(x, O) {
    O.th && (O.url === void 0 && (O.url = a.thumbHash(O.th)), O.url && (Rn.get(x).photo.style.backgroundImage = "url(" + O.url + ")"));
  }
  function st() {
    oe = 0;
    const x = performance.now() + ay, O = [];
    for (const J of c) {
      const he = l.get(J);
      he && !he.classList.contains("loaded") && O.push(J);
    }
    O.sort((J, he) => Number(it.has(he)) - Number(it.has(J)));
    let Y = 0;
    for (; Y < O.length && performance.now() < x; ) {
      const J = O[Y++];
      je(l.get(J), r[J]);
    }
    c.length = 0;
    for (const J of O.slice(Y)) c.push(J);
    c.length && (oe = requestAnimationFrame(st));
  }
  const gt = /* @__PURE__ */ new Map(), yt = [];
  let mt = "";
  function ae(x, O) {
    const Y = o.length ? Qn(o, x - O, x + O * 2) : null, J = Y ? Y.join() : "";
    if (J !== mt) {
      mt = J;
      for (const [he, Se] of gt)
        Y && he >= Y[0] && he <= Y[1] || (gt.delete(he), Se.remove(), yt.push(Se));
      for (let he = Y?.[0] ?? 0; Y && he <= Y[1]; he++) {
        if (gt.has(he)) continue;
        const Se = o[he], ze = yt.pop() ?? a.makeHead();
        ze.dataset.head = String(he), ke(ze, Se), n.appendChild(ze), gt.set(he, ze);
      }
    }
  }
  function ke(x, O) {
    x.style.width = O.w + "px", x.style.height = O.height + "px", x.style.transform = "translate(" + O.x + "px," + O.top + "px)", a.fillHead(x, O, O.part ? [] : at(O.at));
  }
  function qe() {
    for (const x of gt.values())
      x.remove(), yt.push(x);
    gt.clear(), o.length = 0, mt = "";
  }
  function at(x) {
    let O = x + 1;
    for (; O < r.length && !pi(r, O, M); ) O++;
    return r.slice(x, O);
  }
  let ut = 0;
  const wt = /* @__PURE__ */ new Set(), it = /* @__PURE__ */ new Set();
  let Rt = 0, Be = 0;
  function _t(x, O, Y) {
    cancelAnimationFrame(Rt), Rt = 0;
    const J = Y ? 1 / 0 : performance.now() + ty, he = s[x[0]].from, Se = s[x[1]].to, ze = [];
    for (const ln of l.keys()) (ln < he || ln >= Se) && ze.push(ln);
    const Ze = [];
    for (let ln = x[0]; ln <= x[1]; ln++) Ze.push(ln);
    const ct = window.innerHeight, lt = (ln) => ln.top < O + ct && ln.top + ln.height > O, Nt = (ln) => lt(ln) ? 0 : ln.top < O === me ? 1 : 2;
    Ze.sort((ln, Wn) => Nt(s[ln]) - Nt(s[Wn]) || (me ? Wn - ln : ln - Wn)), it.clear();
    for (const ln of Ze) {
      if (!lt(s[ln])) break;
      for (let Wn = s[ln].from; Wn < s[ln].to; Wn++) it.add(Wn);
    }
    let on = !1, ya = 0;
    const xa = !tt(O, ct);
    for (const ln of Ze) {
      const Wn = s[ln];
      if (!(!wt.size && l.has(Wn.from) && l.has(Wn.to - 1))) {
        if (!(xa && lt(Wn)) && J < 1 / 0 && (on = ya++ >= ey || performance.now() > J))
          break;
        for (let to = Wn.from; to < Wn.to && ze.length; to++) {
          const no = ze.pop();
          V(no, l.get(no), !0);
        }
        Dt(Wn, lt(Wn));
      }
    }
    for (const ln of u) ln.remove();
    for (i.push(...u.splice(0)); ze.length && !(on ||= performance.now() > J); ) {
      const ln = ze.pop();
      V(ln, l.get(ln));
    }
    on && (Rt = requestAnimationFrame(() => Pt())), c.length && !oe && (oe = requestAnimationFrame(st));
  }
  function Dt(x, O) {
    for (const Y of kr(x, r, F, m))
      ot(Y.index, Y.x, x.top + Y.dy, Y.w, x.height - Y.dy, O);
  }
  function Pt(x = !1) {
    if (!$ || Ye) return;
    const O = window.innerHeight, Y = window.scrollY, J = Y - n.offsetTop, he = performance.now();
    if (ye = { top: J, vh: O }, Y !== bt) {
      me = Y > 0 && Y < bt;
      const lt = Math.max(1, he - le);
      B += (Math.abs(Y - bt) / lt - B) * (1 - Math.exp(-lt / sy)), bt = ne = Y, le = he;
    } else he - le >= Bo && (B = 0);
    d?.paint({
      rows: s,
      items: r,
      width: F,
      look: m,
      top: J,
      upward: me,
      vh: O,
      whole: A,
      between: (lt, Nt) => Qn(s, lt, Nt)
    }), Le(J, O), ae(J, O);
    const Se = tt(J, O), ze = Se ? gu : me ? Yl : pu, Ze = Se ? gu : me ? pu : Yl, ct = Qn(s, J - O * ze, J + O * (1 + Ze));
    if (ct) {
      if (Y !== ut && (ut = Y, Xt = me ? Math.max(0, s[ct[0]].from - $b) : s[ct[0]].from), clearTimeout(Be), !x && B >= Fo && Se) {
        clearTimeout(rt), Be = setTimeout(Pt, Bo);
        return;
      }
      B && Ee(ct, O), _t(ct, J, x), Vt(ct, O), B || Ee(ct, O), Oe(ye);
    }
  }
  const Mt = /* @__PURE__ */ new Map();
  function Vt(x, O) {
    if (d || !a.readAhead || B < Fo) return;
    const Y = me ? -1 : 1, J = Math.min(B * uy, O * dy), he = s[me ? x[0] : x[1]];
    for (let Se = (me ? x[0] : x[1]) + Y; s[Se] && !(Math.abs(s[Se].top - he.top) > J); Se += Y)
      for (let ze = s[Se].from; ze < s[Se].to; ze++) {
        const { s: Ze } = r[ze];
        if (Mt.has(Ze)) continue;
        const ct = new Image();
        ct.fetchPriority = "low", ct.src = Ir(Ze), Mt.set(Ze, ct);
      }
    for (const [Se, ze] of Mt) {
      if (Mt.size <= fy) break;
      ze.complete || ze.removeAttribute("src"), Mt.delete(Se);
    }
  }
  let an = -1;
  function Te(x) {
    const O = x - x % Rs;
    return r.slice(O, O + Rs).flatMap((Y) => go(m, Y).map(({ s: J }) => J));
  }
  function Ee(x, O) {
    if (d || !a.readAhead || m === "plain") return;
    const Y = me ? x[0] : x[1];
    if (Y === an) return;
    an = Y;
    const J = (lt) => {
      const [Nt, on] = Qn(s, ye.top - O * lt, ye.top + O * (1 + lt)) ?? x;
      return [Math.floor(s[Nt].from / Rs), Math.ceil(s[on].to / Rs)];
    }, [he, Se] = J(vy), ze = J(hy), Ze = Math.floor(s[Y].from / Rs), ct = [];
    for (let lt = he; lt < Se; lt++) {
      const Nt = (lt - Ze) * (me ? -1 : 1);
      ct.push({ k: lt, away: Nt < 0 ? -Nt * 2 : Nt, close: lt >= ze[0] && lt < ze[1] });
    }
    ct.sort((lt, Nt) => lt.away - Nt.away), ct.length = Math.min(ct.length, gy), p.ahead(ct.map(({ k: lt, close: Nt }) => ({ list: Te(lt * Rs), close: Nt })), B > 0);
  }
  function tt(x, O) {
    const Y = d && Qn(s, x, x + O);
    if (!Y) return !1;
    const J = s[Y[0]].from, he = s[Y[1]].to;
    let Se = 0;
    for (let ze = J; ze < he; ze++) d.has(r[ze].s) || Se++;
    return Se <= (he - J) * 0.1;
  }
  function Je(x = ve()) {
    return F <= 0 || !$ ? !1 : A - (x + window.innerHeight) < vu;
  }
  function $e() {
    return a.readAhead && $ && F > 0 && !ee() && r.length < Zb;
  }
  function ft() {
    $e() ? Ct(!0) : d ? d.load() : At();
  }
  function At() {
    for (let x = 0; x < hu; x++) en();
  }
  let Ut = Promise.resolve();
  function Ct(x = !1) {
    return E || ee() || se || (E = !0, Ut = Mn(x)), Ut;
  }
  function Yt(x) {
    typeof x.stacks == "number" ? (W = x.stacks, H = typeof x.total == "number" ? x.total : null, P = x.stacked ?? null) : typeof x.total == "number" && (W = x.total);
  }
  function Lt(x, O) {
    R === null && (b = x.parts ?? null), de(x.photos), R = x.next, D = R === null, Yt(x), te(ee()), d?.spoil(), Pt(), d?.load(), ue({ loading: !O, count: r.length, exhausted: ee(), total: W, tiles: H, stacked: P });
  }
  async function kt() {
    const x = j, O = Z;
    let Y = !1;
    ue({ loading: !0, exhausted: !1 });
    try {
      const J = await a.fetchPage(null);
      if (x !== j) return;
      const he = [];
      Vo(he, J.photos, 0, F, J.next === null, m, O.order, O.beside, I);
      const Se = he.findIndex((Ze) => Ze.top > window.innerHeight - n.offsetTop), ze = J.photos.slice(0, he[Se < 0 ? he.length - 1 : Se]?.to ?? 0);
      if (await Ft(ze, O.pictures), x !== j) return;
      un(O.order, O.beside), Lt(J, !1);
    } catch (J) {
      if (Y = !0, x !== j) return;
      un(O.order, O.beside), ue({ error: String(J) });
    } finally {
      x === j && (E = !1, ue({ loading: !1, count: r.length, exhausted: ee(), total: W, tiles: H, stacked: P }), !Y && !ee() && Je() ? Ct() : Y || ft());
    }
  }
  function Ft(x, O) {
    const Y = x.filter(({ s: J }) => !d?.has(J)).map(({ s: J }) => {
      const he = new Image();
      return O.push(he), he.fetchPriority = "high", he.src = Ir(J), he.decode().catch(() => {
      });
    });
    return d || Y.push(p.ready(x.flatMap((J) => go(m, J).map(({ s: he }) => he)))), Promise.race([Promise.all(Y), new Promise((J) => setTimeout(J, Qb))]);
  }
  function un(x, O) {
    Z = null, Ta(), M = x, T = O;
    for (const [Y, J] of Array.from(l)) V(Y, J);
    p.ahead([]), an = -1, r.length = 0, w.length = 0, k = 0, b = null, a.folded?.(null, null), s.length = 0, qe(), c.length = 0, g = 0, A = 0, kn = ba = null, R = null, W = null, H = null, P = null, D = !1, n.style.height = "0px", d?.spoil(), ne = 0, $ && window.scrollTo(0, 0);
  }
  async function Mn(x) {
    const O = j;
    let Y = !1;
    ue({ loading: !x, count: r.length, exhausted: ee(), total: W, tiles: H, stacked: P });
    try {
      do {
        const J = await a.fetchPage(R);
        if (O !== j) return;
        Lt(J, x);
      } while (!ee() && Je());
    } catch (J) {
      Y = !0, O === j && ue({ error: String(J) });
    } finally {
      O === j && (E = !1, ue({ loading: !1, count: r.length, exhausted: ee(), total: W, tiles: H, stacked: P }), Y || ft());
    }
  }
  function fn() {
    w.length && (va(), k = Gn(w[0]), de(w.splice(0)), te(ee()), d?.spoil(), Pt(), ue({ count: r.length, exhausted: ee() }), Je() ? Ct() : ft());
  }
  const Nn = /* @__PURE__ */ new Set();
  let En = 0, Xt = 0;
  function pn(x) {
    for (let O = 0; O < r.length; O++) {
      Xt >= r.length && (Xt = 0);
      const Y = x(r[Xt]);
      if (Y) return Y;
      Xt++;
    }
    return null;
  }
  const $t = () => pn(({ s: x }) => Nn.has(x) || d?.has(x) ? null : x);
  function Qt(x) {
    const O = /* @__PURE__ */ new Set(), Y = ({ s: Se }) => !O.has(Se) && !d.asked(Se), J = (Se) => Y(Se) ? Se.s : null, he = (Se) => go(m, Se).find(Y)?.s;
    for (const Se of [J, he])
      for (let ze; O.size < x && (ze = pn(Se)); ) O.add(ze);
    return [...O];
  }
  async function en() {
    if (!a.readAhead || a.sparing || En >= hu) return;
    En++;
    let x = 0;
    for (let O; $ && !E && x < 3 && (O = $t()) !== null; ) {
      Nn.add(O);
      try {
        await (await fetch(Ir(O), { priority: "low" })).arrayBuffer(), x = 0;
      } catch {
        x++, Nn.delete(O), await new Promise((Y) => setTimeout(Y, 1e3));
      }
    }
    En--;
  }
  let ra = 0;
  function sa() {
    $ && (ne = window.scrollY, !ra && (ra = requestAnimationFrame(() => {
      ra = 0;
      const x = ve();
      Pt(), rn && Ge(), Je(x) && Ct();
    })));
  }
  let kn = null;
  function da() {
    const x = Qn(s, ve(), ve() + window.innerHeight), O = [];
    if (x)
      for (const Y of s.slice(x[0], x[1] + 1))
        for (let J = Y.from; J < Y.to; J++)
          O.push({ id: r[J].id, at: J, offset: Y.top - ve() });
    return O;
  }
  function lr() {
    if (kn?.y === window.scrollY) return [kn.anchor];
    const x = da(), O = x.filter((Y) => Y.offset >= n.offsetTop);
    return O.length ? O : x;
  }
  function Jn(x, O = null) {
    Ta(), ba = _e = null;
    const Y = O ?? da(), J = !d && !x && m === y;
    y = m;
    for (const [Ze, ct] of Array.from(l))
      J && !ct.classList.contains("backed") ? wt.add(Ze) : V(Ze, ct);
    s.length = 0, qe(), c.length = 0, g = 0, A = 0, d?.spoil();
    const he = Y.find((Ze) => Ze.offset >= n.offsetTop) ?? Y[0];
    let Se = kn && kn.y === window.scrollY ? kn.anchor : he;
    if (x) {
      x();
      const Ze = new Map(r.flatMap((lt, Nt) => (lt.m ?? [lt]).map((on) => [on.id, Nt]))), ct = Y.filter((lt) => Ze.has(lt.id)).map((lt) => ({ ...lt, at: Ze.get(lt.id), by: Math.abs(Ze.get(lt.id) - lt.at) }));
      Se = ct.reduce((lt, Nt) => Nt.by < lt.by ? Nt : lt, ct[0]);
    }
    te(ee());
    const ze = Se && s.find((Ze) => Ze.to > Se.at);
    ze && window.scrollY > 0 ? (window.scrollTo(0, ze.top + n.offsetTop - Se.offset), kn = { anchor: Se, y: window.scrollY }) : kn = null, Pt(!0);
    for (const Ze of wt) V(Ze, l.get(Ze));
    a.laid?.(), Je() && Ct();
  }
  let Ye = null, ba = null;
  const Yr = () => $ && d !== null && tt(ve(), window.innerHeight);
  function Kr(x, O) {
    const Y = x.rows.find((J) => J.to > O.at) ?? x.rows[x.rows.length - 1];
    return x.middle = O.at < 0 ? 0 : Y.top + Y.height / 2, x;
  }
  function Ar(x) {
    const O = -ir(x), Y = Qn(x.rows, O, O + window.innerHeight) ?? [0, 0], { from: J } = x.rows[Y[0]], { to: he } = x.rows[Y[1]];
    return (Se) => Vb(fa(Se).rows, J, he);
  }
  function fa(x) {
    let O = Ye.views.get(x);
    if (O) return O;
    O = x === Ye.began ? { rows: s, packed: g } : { rows: [] }, O.packed ??= Vo(O.rows, r, 0, F, ee(), m, M, T, x);
    const Y = O.rows[O.rows.length - 1];
    return Object.assign(O, { size: x, items: r, width: F, look: m, whole: Y.top + Y.height + Dn }), Ye.views.set(x, Kr(O, Ye.anchor)), O;
  }
  function Gr() {
    const x = window.scrollY;
    if (!Ye && ba?.y === x) return ba.anchor;
    if (x <= 0) return { at: -1, y: n.offsetTop };
    const O = (n.offsetTop + window.innerHeight) / 2, [Y] = Qn(s, ve() + O, ve() + O), J = (Se) => Math.abs(Se.x + Se.w / 2 - F / 2), { index: he } = kr(s[Y], r, F, m).reduce((Se, ze) => J(ze) < J(Se) ? ze : Se);
    return { at: he, y: s[Y].top + s[Y].height / 2 - ve() };
  }
  function Rr(x) {
    const O = performance.now();
    if (!Ye) {
      const Y = Gr(), J = n.offsetTop;
      Ye = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: Y,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: O,
        head: J,
        foot: document.documentElement.scrollHeight - J - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Vr)
      }, Ye.a = fa(I), clearTimeout(Be), clearTimeout(rt), cancelAnimationFrame(Rt);
    }
    Ye.dragged = O - Ye.since < wu, Ye.since = O, z = x, I = Ds(x);
  }
  const ir = (x) => Kb({
    middle: x.middle,
    y: Ye.anchor.y,
    whole: x.whole,
    head: Ye.head,
    foot: ee() ? Ye.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ks(x) {
    const O = Ye.dragged && x - Ye.since < wu;
    let Y = O ? z : I;
    if (Ye.b && !O) {
      const { a: { size: J }, b: { size: he } } = Ye;
      if (Y > Math.min(J, he) && Y < Math.max(J, he)) {
        const Se = Ar(Ye.a);
        Y = du(Se(I), Se(J), Se(he)) < 0.5 ? J : he;
      }
    }
    for (Object.assign(Ye, Ub(Ye, Y, Math.min(40, x - Ye.then), O), { then: x }); ; ) {
      if (!Ye.b) {
        const { size: he, a: Se } = Ye;
        if (he === Se.size) return 0;
        const ze = he > Se.size ? Math.max(he, Y) : Math.min(he, Y), Ze = uu(Se.size, ze, O ? Ar(Se) : null);
        if (Ze === null) return 0;
        Ye.b = fa(Ze);
      }
      const J = du(Ye.size, Ye.a.size, Ye.b.size);
      if (J > 0 && J < 1) return J;
      J >= 1 && (Ye.a = Ye.b), Ye.b = null;
    }
  }
  function Vr() {
    const x = performance.now(), O = window.innerHeight, Y = window.scrollY;
    if (Math.abs(Y - Ye.y) > O) {
      Ye.anchor = Gr();
      for (const Nt of Ye.views.values()) Kr(Nt, Ye.anchor);
      Ye.near = Ye.ahead = null;
    } else Y !== Ye.y && (Ye.anchor = { ...Ye.anchor, y: Ye.anchor.y - (Y - Ye.y) });
    Ye.y = Y;
    const J = ks(x), { a: he } = Ye, Se = Ye.b ?? he, ze = [he, Se].map(ir), Ze = (Nt) => Nt?.a === he && Nt.b === Se && Nt.spans.every(([on, ya], xa) => -ze[xa] >= on && O - ze[xa] <= ya);
    Ze(Ye.near) ? Ye.b && Jr(O) : (Ye.near = Ze(Ye.ahead) ? Ye.ahead : Xr(he, Se, O), Ye.ahead = null, cr(Ye.near, O), $s());
    const { near: ct } = Ye, lt = Y - Ye.head;
    n.classList.add("zooming"), d.glide(ct, ze.map((Nt, on) => Nt + ct.down[on]), J, { width: F, top: lt, vh: O }), Ga(ze, J, lt), !Ye.b && Ye.size === I && x - Ye.since > ly ? Qr() : Ye.frame = requestAnimationFrame(Vr);
  }
  function Xr(x, O, Y) {
    const J = Y * 0.4, he = [x, O].map(ir).map((Ze) => [-Ze - J, Y - Ze + J]), Se = Gb(x, O, he[0], he[1]), ze = Zr(O, 1, Se);
    return x !== O && ze.push(...Zr(x, 0, Se)), { a: x, b: O, near: Se, items: r, look: m, down: he.map(([Ze]) => Ze), spans: he, signs: ze };
  }
  function cr(x, O) {
    const [{ down: Y }, J] = [x, O / 2 + O * 0.4], he = [];
    for (const { index: Se, a: ze, b: Ze } of x.near)
      yi(Math.max(ze.w, ze.h, Ze.w, Ze.h) * devicePixelRatio) && he.push({ s: r[Se].s, away: Math.abs(Ze.y + Ze.h / 2 - Y[1] - J) });
    _e = null, d.want(he.sort((Se, ze) => Se.away - ze.away).map(({ s: Se }) => Se));
  }
  function Jr(x) {
    if (Ye.ahead) return;
    const { a: O, b: Y } = Ye, J = Y.size > O.size ? 1 / 0 : 0;
    let he = !1;
    const Se = Ar(Y), ze = uu(Y.size, J, (Ze) => Ye.views.has(Ze) ? Se(Ze) : he ? J : (he = !0, Se(Ze)));
    ze !== null && !he && (Ye.ahead = Xr(Y, fa(ze), x));
  }
  function $s() {
    for (const { el: x } of Ye.signs) x.remove();
    Ye.signs = Ye.near.signs, n.append(...Ye.signs.map(({ el: x }) => x));
  }
  function Zr(x, O, Y) {
    const J = /* @__PURE__ */ new Map();
    for (const ct of Y)
      (O ? ct.only >= 0 : ct.only < 0) && J.set(ct.index, ct);
    const he = [];
    if (!J.size) return he;
    const Se = Math.max(...J.keys()), ze = Math.min(...J.keys()), Ze = x.rows.filter((ct) => ct.to > ze && ct.from <= Se);
    for (const ct of Ze.flatMap((lt) => Nl(lt, r, F, m))) {
      const lt = J.get(ct.at);
      if (!lt) continue;
      const Nt = a.makeHead();
      Nt.classList.add("adrift"), ke(Nt, ct);
      const on = O ? lt.b : lt.a;
      ct.part && (Nt.style.width = ct.w + "px"), he.push({ el: Nt, box: lt, right: ct.x - on.x, down: ct.top - on.top });
    }
    return he;
  }
  function Ga(x, O, Y) {
    for (const { el: J, box: he, right: Se, down: ze } of Ye.signs) {
      const Ze = he.a.top + x[0], ct = he.a.x + (he.b.x - he.a.x) * O + Se, lt = Ze + (he.b.top + x[1] - Ze) * O + ze + Y;
      J.style.transform = "translate(" + ct.toFixed(2) + "px," + lt.toFixed(2) + "px)", he.only && (J.style.opacity = Yb(he.only, O).toFixed(3));
    }
  }
  function Ta() {
    if (Ye) {
      cancelAnimationFrame(Ye.frame);
      for (const { el: x } of Ye.signs) x.remove();
      Ye = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Qr() {
    const { a: x, anchor: O } = Ye, Y = Math.round(Ye.head - ir(x));
    if (Ta(), x.rows !== s) {
      for (const [J, he] of Array.from(l)) V(J, he);
      qe(), c.length = 0, s.length = 0;
      for (const J of x.rows) {
        s.push(J);
        for (const he of Nl(J, r, F, m)) o.push(he);
      }
      g = x.packed, A = x.whole, te(ee());
    }
    if (kn = null, !$) {
      ne = Y;
      return;
    }
    window.scrollY !== Y && window.scrollTo(0, Y), bt = ne = window.scrollY, le = performance.now(), B = 0, ba = { anchor: O, y: window.scrollY }, Pt(), a.laid?.(), Je() && Ct();
  }
  function va() {
    Ye && (Ye.a = fa(I), Qr());
  }
  async function Pr() {
    const x = ++j;
    E = !0, ue({ loading: !0 });
    const O = () => {
      if (!a.readAhead) return r.length;
      const Ze = Qn(s, ve(), ve() + window.innerHeight * (1 + Yl));
      return Ze ? s[Ze[1]].to : 0;
    }, Y = [], J = /* @__PURE__ */ new Map(), he = () => {
      if (!se || window.scrollY <= 0) return Y.length >= O();
      const Ze = lr(), ct = Ze.filter((lt) => J.has(lt.id)).map((lt) => J.get(lt.id));
      return ct.length * 2 > Ze.length && Y.length >= Math.max(...ct) + 2 * da().length;
    };
    let Se = null, ze = !1;
    try {
      do {
        const ct = await a.fetchPage(Se);
        if (x !== j) return;
        Se === null && (b = ct.parts ?? null);
        for (const lt of ct.photos) {
          if (se) for (const Nt of lt.m ?? [lt]) J.set(Nt.id, Y.length);
          Y.push(lt);
        }
        Se = ct.next, Yt(ct);
      } while (Se !== null && !he());
      const Ze = se ? lr() : null;
      se = !1, E = !1, R = Se, D = Se === null, Jn(() => {
        r.length = 0, w.length = 0, de(Y);
      }, Ze);
    } catch (Ze) {
      ze = !0, x === j && ue({ error: String(Ze) });
    } finally {
      x === j && (ze && (E = !1), ue({ loading: !1, count: r.length, exhausted: ee(), total: W, tiles: H, stacked: P }), ze || ft());
    }
  }
  function $r() {
    if (!$) return;
    const x = n.clientWidth;
    x === F || x <= 0 || (F = x, Jn());
  }
  let es = !1, rn = null, ja = 0, ta = null, Va = !1;
  function fe(x, O) {
    const Y = n.getBoundingClientRect();
    return { x: x - Y.left, y: O - Y.top };
  }
  function De(x) {
    ta || (ta = document.createElement("div"), ta.className = "marquee", n.appendChild(ta)), ta.hidden = !1, ta.style.width = x.right - x.left + "px", ta.style.height = x.bottom - x.top + "px", ta.style.transform = "translate(" + x.left + "px," + x.top + "px)";
  }
  function Ge() {
    if (!rn) return;
    const { x, y: O } = fe(rn.cx, rn.cy);
    if (!rn.live) {
      if (Math.abs(x - rn.ax) < mu && Math.abs(O - rn.ay) < mu) return;
      rn.live = !0, a.sweepStart(rn.index === null ? null : r[rn.index], rn.index);
    }
    const Y = {
      left: Math.min(rn.ax, x),
      right: Math.max(rn.ax, x),
      top: Math.min(rn.ay, O),
      bottom: Math.max(rn.ay, O)
    };
    De(Y), a.sweepMove(Il(s, r, F, Y, m).map((J) => r[J]));
  }
  function Tt(x) {
    if (va(), Va = !1, !es || x.button !== 0 || x.shiftKey) return;
    const { x: O, y: Y } = fe(x.clientX, x.clientY), he = Il(s, r, F, { left: O, top: Y, right: O, bottom: Y }, m);
    rn = {
      ax: O,
      ay: Y,
      cx: x.clientX,
      cy: x.clientY,
      index: he.length ? he[0] : null,
      live: !1
    }, window.addEventListener("pointermove", jt), window.addEventListener("pointerup", Jt), window.addEventListener("pointercancel", Jt);
  }
  function jt(x) {
    rn && (rn.cx = x.clientX, rn.cy = x.clientY, !ja && (ja = requestAnimationFrame(() => {
      ja = 0, Ge();
    })));
  }
  function Jt(x) {
    if (!rn) return;
    window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Jt), window.removeEventListener("pointercancel", Jt), cancelAnimationFrame(ja), ja = 0, rn.cx = x.clientX, rn.cy = x.clientY, Ge();
    const O = rn.live;
    rn = null, ta && (ta.hidden = !0), O && (Va = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Tt);
  function vn(x) {
    const O = x.target.closest(".tile");
    if (O || !d) return O;
    const { x: Y, y: J } = fe(x.clientX, x.clientY), [he] = Il(s, r, F, { left: Y, top: J, right: Y, bottom: J }, m);
    return he === void 0 ? null : (Pt(!0), l.get(he) ?? null);
  }
  function Hn(x) {
    if (Va) {
      Va = !1;
      return;
    }
    const O = x.target.closest(".day");
    if (O) {
      a.head(o[Number(O.dataset.head)], x);
      return;
    }
    const Y = vn(x);
    if (!Y || !n.contains(Y)) return;
    const J = Number(Y.dataset.index), he = r[J];
    he && a.activate && a.activate(he, x, Y, J);
  }
  n.addEventListener("click", Hn);
  let ur = null;
  const ts = matchMedia("(prefers-reduced-motion: reduce)");
  function ha(x) {
    const O = Rn.get(x.target.closest(".tile"));
    for (const J of O?.cards ?? []) J.classList.remove("prompt");
    const Y = x.type === "pointerover" && x.pointerType === "mouse" && !ts.matches ? O?.deck : null;
    Y !== ur && (ur?.open(!1), Y?.open(!0), ur = Y);
  }
  n.addEventListener("pointerover", ha), n.addEventListener("pointerleave", ha);
  const bn = new MutationObserver(p.redraw);
  bn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Tn(x) {
    const O = a.menu && vn(x);
    if (!O) return;
    const Y = Number(O.dataset.index);
    r[Y] && a.menu(r[Y], x, O, Y);
  }
  n.addEventListener("contextmenu", Tn), window.addEventListener("scroll", sa, { passive: !0 });
  let qn = 0;
  const dr = new ResizeObserver(() => {
    clearTimeout(qn), qn = setTimeout($r, 100);
  });
  dr.observe(n);
  const ns = new IntersectionObserver(
    (x) => {
      $ && x.some((O) => O.isIntersecting) && Ct();
    },
    { rootMargin: "0px 0px " + vu + "px 0px" }
  );
  ns.observe(t);
  let eo = 3, zr = 0;
  function Ea() {
    !a.readAhead || a.sparing || eo-- <= 0 || (_e = null, d = Lb(n, {
      next: (x) => $ ? Qt(x) : [],
      colour: Ue,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: At,
      lost: () => {
        d = null, Ta(), Jn(), ft(), zr = setTimeout(() => {
          Ea(), ft();
        }, ny);
      }
    }));
  }
  return F = n.clientWidth, Ct(), Ea(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(x = null, O = !1) {
      j++, se = !1;
      for (const Y of Z?.pictures ?? []) Y.complete || Y.removeAttribute("src");
      if (a.readAhead && r.length) {
        Z = { order: x, beside: O, pictures: [] }, E = !0, Ut = kt();
        return;
      }
      E = !1, un(x, O), Pt(), Ct();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(x) {
      const O = typeof x == "number" ? x : null;
      O !== W && (W = O, ie(), ue({ total: W }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [x, O] of gt) a.fillHead(O, o[x], at(o[x].at));
      if (a.fill)
        for (const [x, O] of l)
          a.fill(O, r[x]), pt(O);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(x, O = z, Y = M, J = T) {
      Z && (Object.assign(Z, { order: Y, beside: J }), [Y, J] = [M, T]);
      const he = x === m && Y === M && J === T;
      if (!(he && O === z)) {
        if (he && (Ye || Yr())) {
          Rr(O);
          return;
        }
        m = x, z = O, I = Ds(O), M = Y, T = J, F = n.clientWidth, Jn(), ft();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(x) {
      x !== $ && ($ = x, va(), clearTimeout(rt), x && (window.scrollTo(0, ne), $r(), Pt(!0), K ? this.refresh() : Je() ? Ct() : ft()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return K = !$, K ? Promise.resolve() : (Z ? this.reset(Z.order, Z.beside) : Ut = Pr(), Ut);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return se = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(x) {
      return { item: r[x], tile: l.get(x) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(x) {
      const O = (J) => J.id === x || J.m?.some((he) => he.id === x);
      let Y = 0;
      for (; ; ) {
        for (; Y < r.length; Y++) if (O(r[Y])) return Y;
        if (w.length) {
          fn();
          continue;
        }
        if (D) return -1;
        const J = r.length;
        if (await Ct(), r.length === J) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(x) {
      Ye && (va(), Pt(!0));
      const O = l.get(x);
      O && (O.classList.add("found"), setTimeout(() => O.classList.remove("found"), oy));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(x) {
      for (va(); x >= g && !ee(); ) {
        const he = g;
        if (await Ct(), g === he) break;
      }
      const O = s.find((he) => he.to > x);
      if (!O) return null;
      const Y = Math.max(0, (window.innerHeight - O.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + O.top - Y)), Pt(!0);
      const J = l.get(x);
      return J ? { item: r[x], tile: J } : null;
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
      const O = j, Y = Ur(r, x, M);
      let J = x;
      for (; !pi(r, J, M); ) J--;
      for (; ; ) {
        const he = at(J), Se = r.length;
        if (ee() || J + he.length < Se - Vi) return { from: J, day: Y, items: he };
        if (await Ct(), O !== j || r.length === Se) return { from: x, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(x, O) {
      return r.slice(Math.min(x, O), Math.max(x, O) + 1);
    },
    destroy() {
      j++, $ = !1, n.removeEventListener("click", Hn), n.removeEventListener("pointerover", ha), n.removeEventListener("pointerleave", ha), bn.disconnect(), p.destroy(), n.removeEventListener("contextmenu", Tn), clearTimeout(rt), n.removeEventListener("pointerdown", Tt), window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Jt), window.removeEventListener("pointercancel", Jt), window.removeEventListener("scroll", sa), dr.disconnect(), ns.disconnect(), clearTimeout(qn), clearTimeout(Be), clearTimeout(zr), cancelAnimationFrame(Rt), cancelAnimationFrame(oe), Ta(), d?.destroy(), cancelAnimationFrame(ja), ta?.remove();
    }
  };
}
var by = /* @__PURE__ */ S("<small> </small>"), yy = /* @__PURE__ */ S('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), xy = /* @__PURE__ */ S('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function xu(n, t) {
  zt(t, !0);
  let a = ce(t, "key", 3, ""), r = ce(t, "grouped", 3, ""), s = ce(t, "total", 3, null), o = ce(t, "triage", 3, !1), l = ce(t, "look", 3, "plain"), i = ce(t, "tall", 3, Qs), u = ce(t, "active", 3, !0), c = ce(t, "dated", 3, null), d = ce(t, "dates", 3, "above"), p = ce(t, "excludedDirs", 19, () => []), g = ce(t, "selecting", 3, !1), w = ce(t, "selectedKeys", 19, () => []), k = ce(t, "onActivate", 3, () => {
  }), b = ce(t, "onMenu", 3, null), m = ce(t, "onDay", 3, () => {
  }), y = ce(t, "onOverride", 3, async () => null), M = ce(t, "onExcludeFolder", 3, () => {
  }), T = ce(t, "onState", 3, () => {
  }), z = ce(t, "onSweepStart", 3, () => {
  }), I = ce(t, "onSweepMove", 3, () => {
  }), A = ce(t, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ X(null), W = /* @__PURE__ */ X(null), H = /* @__PURE__ */ X(null), P = null, D = "", E = "";
  const F = /* @__PURE__ */ q(() => new Set(w())), j = { null: "exclude", exclude: "include", include: "clear" };
  function oe(ae) {
    const ke = ae.toLowerCase().startsWith(Gs.toLowerCase()) ? ae.slice(Gs.length + 1) : ae;
    return ke.length > 64 ? "…" + ke.slice(-64) : ke;
  }
  function ue(ae) {
    const ke = document.createElement("div");
    ke.className = "tile-path", ae.appendChild(ke);
    const qe = document.createElement("button");
    qe.className = "chip", qe.type = "button", ae.appendChild(qe);
    const at = document.createElement("button");
    at.className = "dirchip", at.type = "button", at.textContent = "Exclude folder", ae.appendChild(at);
  }
  function $(ae, ke) {
    const qe = ae.querySelector(".tile-path");
    qe && (qe.textContent = ke.p ? oe(ke.p) : "");
    const at = ae.querySelector(".dirchip");
    if (at) {
      const wt = Kd(ke.p ?? ""), it = wt !== "" && Ki(p(), wt);
      at.hidden = wt === "", at.disabled = it, at.dataset.state = it ? "exclude" : "none", at.title = it ? `Already excluded: ${wt}` : `Exclude everything in ${wt}, subfolders too`;
    }
    const ut = ae.querySelector(".chip");
    ut && (ut.dataset.state = ke.o || "none", ut.textContent = ke.o === "exclude" ? "Excluded" : ke.o === "include" ? "Kept" : "Exclude this file", ut.title = ke.o === "exclude" ? "You excluded this file. Click to keep it" : ke.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ne = /* @__PURE__ */ q(() => d() === "off" ? null : c()), me = /* @__PURE__ */ q(() => d() === "beside"), K = sb();
  let Z = !0, se = !1;
  function ee() {
    if (Z && e(R).clientWidth > 0) {
      const ae = Ds(i());
      K.update(P.itemsBetween(0, 1 / 0), e(R).clientWidth, l(), se, e(ne), e(me), ae), Z = !1;
    }
    return K;
  }
  const de = (ae) => u() ? ee().dayAt(ae) : void 0;
  let te = /* @__PURE__ */ X(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Q() {
    Z = !0, e(ne) && requestIdleCallback(() => {
      e(R) && e(ne) && h(te, ee() && se ? K.months() : []);
    });
  }
  let ie = null;
  function ve(ae) {
    const ke = ae.target.closest(".tile");
    if (!ke || ae.ctrlKey || ae.altKey || ae.metaKey) return;
    const qe = Number(ke.dataset.index);
    if (ae.key === "Tab" && ae.shiftKey) {
      e(H).tabIndex = -1, setTimeout(() => e(H).tabIndex = 0);
      return;
    }
    if (ae.key === "Enter" || ae.key === " " && g()) {
      ae.preventDefault(), ae.repeat || k()(P.at(qe).item, ke, qe, ae.shiftKey);
      return;
    }
    const at = ee().step(qe, ae.key, window.innerHeight - e(R).offsetTop, ie);
    at && (ae.preventDefault(), ie = at.goal, at.at !== qe && Ae(at.at));
  }
  async function Ae(ae) {
    V(ae), P.at(ae).tile || await P.walkTo(ae), P.focus(ae);
  }
  function V(ae) {
    const { top: ke, height: qe, lead: at } = K.rowOf(ae), ut = ke - at, wt = qe + at, it = g() ? 78 : 14, Rt = ut + wt + e(R).offsetTop + it - window.innerHeight;
    window.scrollY > ut ? window.scrollTo(0, ut) : window.scrollY < Rt && window.scrollTo(0, Rt);
  }
  function we() {
    P.finishZoom();
    const ae = ee().firstBelow(window.scrollY);
    ae >= 0 && Ae(ae);
  }
  function re(ae) {
    const ke = ae.target.closest(".tile"), qe = ke && P.at(Number(ke.dataset.index)).item;
    if (!qe) return;
    const at = qe.d ? xr(qe.d) : "No date";
    ke.setAttribute("role", "button"), ke.setAttribute("aria-label", qe.n > 1 ? `${at}, stack of ${qe.n}` : at);
  }
  function pe() {
    e(H).tabIndex = 0, e(H).addEventListener("focus", we), e(R).addEventListener("keydown", ve), e(R).addEventListener("pointerdown", () => ie = null), e(R).addEventListener("focusin", re);
  }
  function Ce(ae) {
    const ke = document.createElement("span");
    ke.className = "tick", ae.appendChild(ke);
  }
  function Ne(ae, ke) {
    ae.dataset.selected = e(F).has(ul(ke)) ? "on" : "off";
  }
  function Pe() {
    const ae = document.createElement("div");
    ae.className = "day", ae.setAttribute("role", "heading"), ae.setAttribute("aria-level", "2");
    const ke = document.createElement("button");
    ke.type = "button", ke.className = "day-name", ke.tabIndex = -1;
    const qe = document.createElement("button");
    return qe.type = "button", qe.className = "day-all", qe.tabIndex = -1, ae.append(ke, qe), ae;
  }
  function Me(ae, ke, qe, at) {
    const ut = Gg(ke, qe);
    ae.replaceChildren(...["date", "weekday", "month", "year"].map((wt) => {
      const it = document.createElement("span");
      return it.className = wt, it.textContent = ut[wt], it;
    })), ae.classList.toggle("first", qe), ae.classList.toggle("leads", at);
  }
  let Ke = /* @__PURE__ */ X(
    null
    // the next part that is folded away
  ), Re = /* @__PURE__ */ X(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Xe(ae, ke) {
    const qe = e(Re).find((wt) => wt.t === ke), at = document.createElement("strong");
    at.textContent = qe?.title ?? "";
    const ut = document.createElement("span");
    ut.textContent = qe?.about ?? "", ae.replaceChildren(at, ` ${qe?.photos.toLocaleString() ?? ""}`, ut), ae.title = "";
  }
  function et(ae, { day: ke, month: qe, w: at, beside: ut, leads: wt, part: it = 0 }, Rt) {
    ae.classList.toggle("beside", ut === !0), ae.classList.toggle("part", it > 0);
    const [Be, _t] = ae.children;
    if (Be.disabled = it > 0, it) return Xe(Be, it);
    ut ? Me(Be, ke, qe, wt) : Be.replaceChildren(...Vg(ke, qe, at).flatMap(([Vt, an], Te) => {
      const Ee = document.createElement("strong");
      return Ee.textContent = Vt, [Te ? " · " : "", Ee, an && " " + an];
    }));
    const Dt = ke ? xr(ke) : "No date";
    Be.title = g() || !ke ? "" : `See only ${Dt}`;
    const Pt = g() ? Rt.filter((Vt) => e(F).has(ul(Vt))).length : 0, Mt = Pt ? Pt === Rt.length ? "all" : "some" : "none";
    _t.dataset.state = Mt, _t.title = Mt === "all" ? "Deselect the whole day" : "Select the whole day", _t.setAttribute("aria-label", `Select the whole day, ${Dt}`), _t.setAttribute("aria-pressed", Mt === "some" ? "mixed" : String(Mt === "all"));
  }
  _n(() => (P = _y(e(R), e(W), {
    fetchPage: (ae) => t.fetchPage(ae),
    thumbHash: Yi,
    average: Mp,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ue : Ce,
    fill: o() ? $ : Ne,
    look: gn(() => l()),
    tall: gn(() => i()),
    order: gn(() => e(ne)),
    beside: gn(() => e(me)),
    folded: (ae, ke) => {
      h(Ke, ae, !0), h(Re, ke ?? []);
    },
    makeHead: Pe,
    fillHead: et,
    head: ({ day: ae, at: ke, part: qe }, at) => {
      !qe && at.target.closest(".day-all, .day-name") && m()(ae, ke);
    },
    laid: Q,
    menu: b() ? (ae, ke, qe, at) => {
      ke.preventDefault(), b()(ae, qe, at, ke.clientX, ke.clientY);
    } : null,
    onState: (ae) => {
      se = ae.exhausted ?? se, Q(), T()(ae);
    },
    sweepStart: (ae, ke) => z()(ae, ke),
    sweepMove: (ae) => I()(ae),
    sweepEnd: () => A()(),
    activate: async (ae, ke, qe, at) => {
      if (ke.target.closest(".dirchip")) {
        M()(ae);
        return;
      }
      if (!ke.target.closest(".chip")) {
        k()(ae, qe, at, ke.shiftKey);
        return;
      }
      const ut = j[ae.o ?? "null"];
      ae.o = await y()(ae, ut), $(qe, ae);
    }
  }), D = a(), E = r(), P.setSweeping(g()), P.setActive(u()), o() || pe(), () => P?.destroy())), Et(() => {
    P?.setSweeping(g());
  }), Et(() => {
    const ae = a(), ke = r(), qe = s(), at = u(), ut = l(), wt = i(), it = e(ne), Rt = e(me);
    P && (P.setActive(at), at && (Z = !0, ae !== D ? (D = ae, h(te, []), P.setLook(ut, wt), P.reset(it, Rt)) : (P.setLook(ut, wt, it, Rt), ke !== E && P.regroup()), E = ke, qe !== null && P.setTotal(qe)));
  });
  function dt() {
    P?.finishZoom();
  }
  function Fe(ae) {
    return P?.walkTo(ae);
  }
  function Qe() {
    return P?.refresh();
  }
  function _e(ae) {
    return P?.at(ae);
  }
  function xe(ae) {
    P?.focus(ae);
  }
  async function Le(ae) {
    return await P?.indexOf(ae) ?? -1;
  }
  function He(ae) {
    P?.flash(ae);
  }
  function rt(ae, ke) {
    return P?.itemsBetween(ae, ke) ?? [];
  }
  async function nt(ae) {
    return await P?.dayAround(ae) ?? { from: ae, day: null, items: [] };
  }
  let bt = "";
  Et(() => {
    const ae = p().join(`
`);
    !P || ae === bt || (bt = ae, P.refill());
  });
  let le = null, B = !1;
  Et(() => {
    const ae = w(), ke = g();
    !P || ae === le && ke === B || (le = ae, B = ke, P.refill());
  });
  var ye = {
    finishZoom: dt,
    walkTo: Fe,
    refresh: Qe,
    tileAt: _e,
    focusTile: xe,
    indexOf: Le,
    flash: He,
    itemsBetween: rt,
    dayAround: nt
  }, Oe = xy();
  xt("resize", wn, () => Z = !0);
  var ot = We(Oe);
  {
    var pt = (ae) => {
      {
        let ke = /* @__PURE__ */ q(() => !u());
        db(ae, {
          dayAt: de,
          get months() {
            return e(te);
          },
          get hidden() {
            return e(ke);
          }
        });
      }
    };
    U(ot, (ae) => {
      e(ne) && ae(pt);
    });
  }
  var Ue = v(ot, 2);
  Cn(Ue, (ae) => h(H, ae), () => e(H));
  var je = v(Ue, 2);
  let st;
  var gt = f(je);
  Cn(gt, (ae) => h(W, ae), () => e(W)), Cn(je, (ae) => h(R, ae), () => e(R));
  var yt = v(je, 2);
  {
    var mt = (ae) => {
      const ke = /* @__PURE__ */ q(() => e(Re).find((Mt) => Mt.t === e(Ke))), qe = /* @__PURE__ */ q(() => e(Re).filter((Mt) => Mt.t > e(Ke)));
      var at = yy(), ut = f(at), wt = f(ut), it = v(wt), Rt = f(it), Be = v(ut, 2), _t = f(Be), Dt = v(Be, 2);
      {
        var Pt = (Mt) => {
          var Vt = by(), an = f(Vt);
          N((Te) => L(an, `Then ${Te ?? ""}`), [
            () => e(qe).map((Te) => `${Te.photos.toLocaleString()} ${Te.title.toLowerCase()}`).join(", ")
          ]), _(Mt, Vt);
        };
        U(Dt, (Mt) => {
          e(qe).length && Mt(Pt);
        });
      }
      N(
        (Mt, Vt) => {
          L(wt, `Show ${Mt ?? ""} more: `), L(Rt, Vt), L(_t, e(ke)?.about);
        },
        [
          () => e(ke)?.photos.toLocaleString(),
          () => e(ke)?.title.toLowerCase()
        ]
      ), G("click", ut, () => P.unfold()), _(ae, at);
    };
    U(yt, (ae) => {
      e(Ke) !== null && u() && ae(mt);
    });
  }
  return N(() => {
    ge(Ue, "hidden", !u()), st = Ve(je, 1, "canvas", null, st, { selecting: g() }), ge(je, "hidden", !u());
  }), _(n, Oe), Ot(ye);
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
  let a = ce(t, "rows", 19, () => []), r = ce(t, "rules", 19, () => []), s = ce(t, "root", 3, null), o = ce(t, "picked", 3, null), l = ce(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function u(k) {
    const b = t.screen.id === 0 && r().find((m) => m.predicate === k.key)?.term;
    return b ? ol(b) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const c = /* @__PURE__ */ q(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Gd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = aa(), g = We(p);
  {
    var w = (k) => {
      var b = Cy(), m = f(b), y = f(m), M = f(y);
      {
        var T = (H) => {
          var P = Ty();
          _(H, P);
        };
        U(M, (H) => {
          e(i) && H(T);
        });
      }
      var z = v(M), I = f(z), A = v(z, 3);
      {
        var R = (H) => {
          var P = Ey(), D = f(P);
          N(() => L(D, t.screen.heading[1])), _(H, P);
        };
        U(A, (H) => {
          t.screen.heading[1] && H(R);
        });
      }
      var W = v(m);
      St(W, 21, a, Ha, (H, P, D) => {
        const E = /* @__PURE__ */ q(() => e(c).get(e(P).key));
        var F = Ly();
        let j;
        var oe = f(F);
        {
          var ue = (V) => {
            const we = /* @__PURE__ */ q(() => l().has(e(P).key));
            var re = Ry(), pe = f(re);
            let Ce;
            var Ne = f(pe);
            {
              var Pe = (Me) => {
                var Ke = Ay();
                _(Me, Ke);
              };
              U(Ne, (Me) => {
                e(we) && Me(Pe);
              });
            }
            N(
              (Me) => {
                Ce = Ve(pe, 1, "check svelte-1v3p82v", null, Ce, { on: e(we) }), ge(pe, "aria-checked", e(we)), ge(pe, "aria-label", `Tick ${Me ?? ""}`);
              },
              [() => u(e(P))]
            ), G("click", pe, (Me) => {
              Me.stopPropagation(), t.oncheck(e(P), D, Me.shiftKey);
            }), _(V, re);
          };
          U(oe, (V) => {
            e(i) && V(ue);
          });
        }
        var $ = v(oe), ne = f($), me = f(ne);
        {
          var K = (V) => {
            var we = Py(), re = f(we);
            N(() => {
              ge(we, "aria-label", d[e(E)]), ge(re, "d", e(E) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _(V, we);
          };
          U(me, (V) => {
            e(E) && V(K);
          });
        }
        var Z = v(ne, 2);
        {
          var se = (V) => {
            var we = zy(), re = f(we);
            N(
              (pe) => {
                ge(we, "aria-pressed", o() === e(P).key), L(re, pe);
              },
              [() => u(e(P))]
            ), _(V, we);
          }, ee = (V) => {
            var we = cn();
            N((re) => L(we, re), [() => u(e(P))]), _(V, we);
          };
          U(Z, (V) => {
            t.screen.sheet !== !1 ? V(se) : V(ee, -1);
          });
        }
        var de = v($), te = f(de), Q = v(de), ie = f(Q), ve = v(Q);
        {
          var Ae = (V) => {
            var we = Oy(), re = f(we);
            N(() => L(re, e(P).detail ?? "")), _(V, we);
          };
          U(ve, (V) => {
            t.screen.heading[1] && V(Ae);
          });
        }
        N(
          (V, we) => {
            j = Ve(F, 1, "svelte-1v3p82v", null, j, {
              picked: o() === e(P).key,
              clickable: t.screen.sheet !== !1
            }), Ve(ne, 1, `mark ${e(E) ?? "" ?? ""}`, "svelte-1v3p82v"), ge(ne, "title", d[e(E)] ?? ""), L(te, V), L(ie, we);
          },
          [() => vt(e(P).paths), () => $n(e(P).bytes)]
        ), G("click", F, () => t.onpick(e(P))), _(H, F);
      }), N(() => L(I, t.screen.heading[0] ?? "")), _(k, b);
    };
    U(g, (k) => {
      a().length && k(w);
    });
  }
  _(n, p), Ot();
}
Bt(["click"]);
var Iy = /* @__PURE__ */ Xn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Dy = /* @__PURE__ */ S('<button class="menu svelte-1q6vvua"> </button>'), jy = /* @__PURE__ */ S('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Fy = /* @__PURE__ */ S('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Mu(n, t) {
  zt(t, !0);
  let a = ce(t, "error", 3, !1), r = ce(t, "action", 3, null), s = ce(t, "onclose", 3, () => {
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
      var z = Iy();
      _(T, z);
    };
    U(p, (T) => {
      a() && T(g);
    });
  }
  var w = v(p, 2), k = f(w), b = v(w, 2);
  {
    var m = (T) => {
      var z = Dy(), I = f(z);
      N(() => L(I, r().label)), G("click", z, () => {
        r().run(), s()();
      }), _(T, z);
    };
    U(b, (T) => {
      r() && T(m);
    });
  }
  var y = v(b, 2);
  {
    var M = (T) => {
      var z = jy();
      G("click", z, () => s()()), _(T, z);
    };
    U(y, (T) => {
      a() && T(M);
    });
  }
  On(c, (T) => Ln?.(T)), N(() => {
    d = Ve(c, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(k, t.text);
  }), xt("pointerenter", c, i), xt("pointerleave", c, u), G("focusin", c, i), G("focusout", c, u), _a(1, c, () => Ks, () => ({ duration: 180 })), _a(2, c, () => Ks, () => ({ duration: 120 })), _(n, c), Ot();
}
Bt(["focusin", "focusout", "click"]);
var By = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Hy = /* @__PURE__ */ S('<button class="twisty svelte-pucy57"><!></button>'), qy = /* @__PURE__ */ S('<span class="twisty svelte-pucy57"></span>'), Wy = /* @__PURE__ */ S('<span class="name root svelte-pucy57"> </span>'), Uy = /* @__PURE__ */ S('<button class="name svelte-pucy57"> </button>'), Yy = /* @__PURE__ */ S('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Ky = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Gy = /* @__PURE__ */ S('<div class="note svelte-pucy57"> </div>'), Vy = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Xy = /* @__PURE__ */ S('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Jy = /* @__PURE__ */ S('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Zy(n, t) {
  zt(t, !0);
  let a = ce(t, "version", 3, 0), r = ce(t, "excludedDirs", 19, () => []), s = ce(t, "picked", 3, null), o = ce(t, "busy", 3, !1), l = /* @__PURE__ */ X(Ht(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(Ht(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(Ht(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(Ht(/* @__PURE__ */ new Set()));
  async function d(y) {
    h(u, new Set(e(u)).add(y), !0);
    const M = await t.onload(y), T = new Map(e(l)), z = new Set(e(c));
    M ? (T.set(y, M), z.delete(y)) : z.add(y), h(l, T, !0), h(c, z, !0), h(u, new Set([...e(u)].filter((I) => I !== y)), !0);
  }
  function p(y) {
    if (e(i).has(y)) {
      h(i, new Set([...e(i)].filter((M) => M !== y)), !0);
      return;
    }
    h(i, new Set(e(i)).add(y), !0), e(l).has(y) || d(y);
  }
  let g = -1;
  Et(() => {
    const y = a();
    if (y !== g) {
      g = y, e(i).has(t.root) || h(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const w = /* @__PURE__ */ q(() => {
    const y = [], M = (A, R, W, H, P, D) => {
      const E = e(l).get(A), F = e(i).has(A);
      if (y.push({
        key: A,
        name: R,
        depth: W,
        paths: H,
        bytes: P,
        deeper: D,
        expanded: F,
        here: E?.here ?? null,
        truncated: !!E?.truncated,
        loading: e(u).has(A),
        failed: e(c).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ki(r(), A)
      }), !(!F || !E))
        for (const j of E.children)
          M(j.path, j.name, W + 1, j.paths, j.bytes, j.deeper);
    }, T = e(l).get(t.root), z = T ? T.children.reduce((A, R) => A + R.paths, 0) + T.here.paths : 0, I = T ? T.children.reduce((A, R) => A + R.bytes, 0) + T.here.bytes : 0;
    return M(t.root, t.root, 0, z, I, !0), y;
  }), k = 8;
  var b = Jy(), m = v(f(b), 2);
  St(m, 17, () => e(w), (y) => y.key, (y, M) => {
    var T = Xy(), z = We(T);
    let I;
    var A = f(z);
    let R;
    var W = v(A, 2);
    {
      var H = (Q) => {
        var ie = Hy(), ve = f(ie);
        {
          var Ae = (we) => {
            var re = cn("…");
            _(we, re);
          }, V = (we) => {
            var re = By(), pe = f(re);
            N(() => ge(pe, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(we, re);
          };
          U(ve, (we) => {
            e(M).loading ? we(Ae) : we(V, -1);
          });
        }
        N(() => {
          ge(ie, "aria-expanded", e(M).expanded), ge(ie, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ge(ie, "title", e(M).expanded ? "Close" : "Open");
        }), G("click", ie, () => p(e(M).key)), _(Q, ie);
      }, P = (Q) => {
        var ie = qy();
        _(Q, ie);
      };
      U(W, (Q) => {
        e(M).deeper ? Q(H) : Q(P, -1);
      });
    }
    var D = v(W, 2);
    {
      var E = (Q) => {
        var ie = Wy(), ve = f(ie);
        N(() => L(ve, e(M).key)), _(Q, ie);
      }, F = (Q) => {
        var ie = Uy(), ve = f(ie);
        N(() => {
          ge(ie, "title", `Show the kept files in ${e(M).key ?? ""}`), L(ve, e(M).name);
        }), G("click", ie, () => t.onpick(e(M))), _(Q, ie);
      };
      U(D, (Q) => {
        e(M).depth === 0 ? Q(E) : Q(F, -1);
      });
    }
    var j = v(D, 2), oe = f(j), ue = v(j, 2), $ = f(ue), ne = v(ue, 2), me = f(ne);
    {
      var K = (Q) => {
        var ie = Yy();
        N(() => {
          ie.disabled = o() || e(M).excluded, ge(ie, "aria-label", `Exclude ${e(M).name ?? ""}`), ge(ie, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), G("click", ie, () => t.onexclude(e(M))), _(Q, ie);
      };
      U(me, (Q) => {
        e(M).depth > 0 && Q(K);
      });
    }
    var Z = v(z, 2);
    {
      var se = (Q) => {
        var ie = Ky();
        let ve;
        N((Ae) => ve = Wt(ie, "", ve, Ae), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), _(Q, ie);
      }, ee = (Q) => {
        var ie = Gy();
        let ve;
        var Ae = f(ie);
        N(
          (V, we, re) => {
            ve = Wt(ie, "", ve, V), L(Ae, `${we ?? ""} files directly inside · ${re ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
            }),
            () => vt(e(M).here.paths),
            () => $n(e(M).here.bytes)
          ]
        ), _(Q, ie);
      };
      U(Z, (Q) => {
        e(M).expanded && e(M).failed ? Q(se) : e(M).expanded && e(M).here && e(M).here.paths > 0 && Q(ee, 1);
      });
    }
    var de = v(Z, 2);
    {
      var te = (Q) => {
        var ie = Vy();
        let ve;
        N((Ae) => ve = Wt(ie, "", ve, Ae), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), _(Q, ie);
      };
      U(de, (Q) => {
        e(M).truncated && Q(te);
      });
    }
    N(
      (Q, ie, ve) => {
        I = Ve(z, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), R = Wt(A, "", R, Q), L(oe, ie), L($, ve);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, k) * 11}px` }),
        () => vt(e(M).paths),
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
  let i = /* @__PURE__ */ X(Ht(Lh())), u = /* @__PURE__ */ X(!0), c = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(Ht(Di())), p = /* @__PURE__ */ X(Ht(window.innerWidth));
  const g = (E) => e(d) === "light" ? E.light : E.dark, w = (E) => E in ls ? ls : _r, k = (E) => `rgba(${E.r}, ${E.g}, ${E.b}, ${E.a})`, b = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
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
  function m(E) {
    h(i, Pl({ ...e(i), ...E }), !0), localStorage.setItem(a, JSON.stringify(e(i))), h(c, !1);
  }
  function y(E) {
    h(i, Pl(E), !0), localStorage.setItem(a, JSON.stringify(e(i))), h(c, !1);
  }
  function M(E) {
    m({ [E]: w(E)[E] });
  }
  function T() {
    h(d, ji(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), h(c, !0);
  }
  var I = s2();
  let A;
  var R = f(I), W = v(f(R), 4), H = f(W), P = v(R, 2);
  {
    var D = (E) => {
      var F = r2();
      {
        const Ce = (Pe, Me = Zt, Ke = Zt, Re = Zt) => {
          var Xe = Qy();
          let et;
          N(() => {
            et = Ve(Xe, 1, "undo svelte-1hh0fwb", null, et, { idle: !Ke() }), ge(Xe, "aria-label", `Reset ${Me() ?? ""}`);
          }), G("click", Xe, function(...dt) {
            Re()?.apply(this, dt);
          }), _(Pe, Xe);
        };
        var j = v(f(F), 2);
        St(j, 17, () => r, Ha, (Pe, Me) => {
          var Ke = e2(), Re = f(Ke), Xe = f(Re), et = v(Re, 2), dt = f(et), Fe = v(et, 2);
          St(Fe, 17, () => e(Me).rows, Ha, (Qe, _e) => {
            var xe = /* @__PURE__ */ q(() => gs(e(_e), 5));
            let Le = () => e(xe)[0], He = () => e(xe)[1], rt = () => e(xe)[2], nt = () => e(xe)[3], bt = () => e(xe)[4];
            const le = /* @__PURE__ */ q(() => e(i)[Le()] !== w(Le())[Le()]), B = /* @__PURE__ */ q(() => typeof nt() == "function" ? nt()(e(p)) : nt());
            var ye = $y();
            let Oe;
            var ot = f(ye), pt = f(ot), Ue = v(ot, 2), je = v(Ue, 2), st = v(je, 2);
            Ce(st, He, () => e(le), () => () => M(Le())), N(() => {
              Oe = Ve(ye, 1, "row svelte-1hh0fwb", null, Oe, { moved: e(le) }), L(pt, He()), ge(Ue, "min", rt()), ge(Ue, "max", e(B)), ge(Ue, "step", bt()), ge(Ue, "aria-label", He()), wr(Ue, e(i)[Le()]), ge(je, "min", rt()), ge(je, "max", e(B)), ge(je, "step", bt()), ge(je, "aria-label", `${He() ?? ""} value`), wr(je, e(i)[Le()]);
            }), G("input", Ue, (gt) => m({ [Le()]: Number(gt.currentTarget.value) })), G("input", je, (gt) => m({ [Le()]: Number(gt.currentTarget.value) })), _(Qe, ye);
          }), N(() => {
            L(Xe, e(Me).title), L(dt, e(Me).note);
          }), _(Pe, Ke);
        });
        var oe = v(j, 2), ue = f(oe), $ = v(oe, 2), ne = f($), me = v($, 2);
        St(me, 17, () => Oh, Ha, (Pe, Me) => {
          const Ke = /* @__PURE__ */ q(() => g(e(Me))), Re = /* @__PURE__ */ q(() => e(i)[e(Ke)]), Xe = /* @__PURE__ */ q(() => e(Me).base[e(Ke)]);
          var et = n2(), dt = f(et), Fe = f(dt), Qe = v(Fe), _e = f(Qe), xe = v(dt, 2), Le = f(xe), He = v(xe, 2);
          St(He, 17, () => o, Ha, (le, B) => {
            var ye = /* @__PURE__ */ q(() => gs(e(B), 3));
            let Oe = () => e(ye)[0], ot = () => e(ye)[1], pt = () => e(ye)[2];
            const Ue = /* @__PURE__ */ q(() => e(Re)[Oe()] !== e(Xe)[Oe()]);
            var je = t2();
            let st;
            var gt = f(je), yt = f(gt), mt = v(gt, 2), ae = v(mt, 2), ke = v(ae, 2);
            Ce(ke, ot, () => e(Ue), () => () => m({
              [e(Ke)]: { ...e(Re), [Oe()]: e(Xe)[Oe()] }
            })), N(() => {
              st = Ve(je, 1, "row svelte-1hh0fwb", null, st, { moved: e(Ue) }), L(yt, ot()), ge(mt, "max", pt()), ge(mt, "step", pt() === 1 ? 0.01 : 1), ge(mt, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${ot() ?? ""}`), wr(mt, e(Re)[Oe()]), ge(ae, "max", pt()), ge(ae, "step", pt() === 1 ? 0.01 : 1), ge(ae, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${ot() ?? ""} value`), wr(ae, e(Re)[Oe()]);
            }), G("input", mt, (qe) => m({
              [e(Ke)]: {
                ...e(Re),
                [Oe()]: Number(qe.currentTarget.value)
              }
            })), G("input", ae, (qe) => m({
              [e(Ke)]: {
                ...e(Re),
                [Oe()]: Number(qe.currentTarget.value)
              }
            })), _(le, je);
          });
          var rt = v(He, 2);
          let nt;
          var bt = f(rt);
          N(
            (le, B) => {
              L(Fe, `${s[e(Me).dark].title ?? ""} `), L(_e, e(d)), L(Le, s[e(Me).dark].note), nt = Wt(rt, "", nt, le), L(bt, B);
            },
            [
              () => ({ background: k(e(Re)) }),
              () => k(e(Re))
            ]
          ), _(Pe, et);
        });
        var K = v(me, 2), Z = v(f(K), 4);
        let Ne;
        var se = f(Z), ee = f(se), de = v(se, 2);
        Ce(de, () => "Blur at the edge", () => e(i).blurEdge !== ls.blurEdge, () => () => M("blurEdge"));
        var te = v(K, 2), Q = v(f(te), 4);
        St(Q, 21, () => l, Ha, (Pe, Me) => {
          var Ke = /* @__PURE__ */ q(() => gs(e(Me), 2));
          let Re = () => e(Ke)[0], Xe = () => e(Ke)[1];
          var et = a2(), dt = f(et), Fe = f(dt), Qe = v(dt);
          N(() => {
            L(Fe, Re()), L(Qe, ` — ${Xe() ?? ""}`);
          }), _(Pe, et);
        });
        var ie = v(te, 2), ve = v(f(ie), 4), Ae = f(ve), V = v(Ae, 2), we = v(V, 2), re = f(we), pe = v(ve, 2);
        N(() => {
          L(ue, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ne, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Ne = Ve(Z, 1, "row toggle svelte-1hh0fwb", null, Ne, { moved: e(i).blurEdge !== ls.blurEdge }), Sh(ee, e(i).blurEdge), L(re, e(c) ? "Copied" : "Copy"), wr(pe, e(b));
        }), G("click", $, T), G("change", ee, (Pe) => m({ blurEdge: Pe.currentTarget.checked })), G("click", Ae, () => y(_r)), G("click", V, () => y(ls)), G("click", we, z);
      }
      _(E, F);
    };
    U(P, (E) => {
      e(u) && E(D);
    });
  }
  N(() => {
    A = Ve(I, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(u) }), ge(W, "title", e(u) ? "Fold away" : "Open"), L(H, e(u) ? "–" : "+");
  }), Td("innerWidth", (E) => h(p, E, !0)), G("click", W, () => h(u, !e(u))), _(n, I), Ot();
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
  const a = location.pathname === "/tune", r = new T1("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? pw : v0);
  let o = /* @__PURE__ */ X("grid"), l = /* @__PURE__ */ X(0), i = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), u = /* @__PURE__ */ X(Ht([])), c = /* @__PURE__ */ X(null), d = /* @__PURE__ */ X(null), p = /* @__PURE__ */ X(Ht(/* @__PURE__ */ new Set())), g = /* @__PURE__ */ X(null), w = /* @__PURE__ */ X(null), k = /* @__PURE__ */ X(null), b = /* @__PURE__ */ X(null), m = /* @__PURE__ */ X(null), y = /* @__PURE__ */ X(!1), M = /* @__PURE__ */ X(!1), T = /* @__PURE__ */ X(!1), z = /* @__PURE__ */ X(!1), I = /* @__PURE__ */ X(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ X(null), R = /* @__PURE__ */ X(null), W = /* @__PURE__ */ X(null), H = /* @__PURE__ */ X(0);
  function P() {
    const C = new URLSearchParams(location.search).get("person");
    return !C || !/^[1-9][0-9]*$/.test(C) ? {} : (history.replaceState(null, "", location.pathname), { person: [C] });
  }
  let D = /* @__PURE__ */ X(null), E = /* @__PURE__ */ X(Ht(P())), F = /* @__PURE__ */ X("newest");
  const j = /* @__PURE__ */ q(() => e(F) === "newest" || e(F) === "oldest");
  let oe = /* @__PURE__ */ X(Ht(
    V1()
    // how much each style counts in Best photos, remembered too
  ));
  const ue = /* @__PURE__ */ q(() => e(D)?.mix?.sorts.includes(e(F)) ? e(D).mix.groups : null);
  let $ = /* @__PURE__ */ X(Ht(
    Xg()
    // "above" their days, "beside" them, or "off"
  )), ne = /* @__PURE__ */ X(Ht(Sy())), me = /* @__PURE__ */ X(Ht(
    Nm()
    // how large the photographs are drawn, remembered too
  )), K = /* @__PURE__ */ X(null), Z = /* @__PURE__ */ X(null), se = /* @__PURE__ */ X(null), ee = /* @__PURE__ */ X(null), de = /* @__PURE__ */ X(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const te = /* @__PURE__ */ q(() => e(se) ? e(ee) : e(Z)), Q = /* @__PURE__ */ q(() => e(se) ? e(de) : e(I)), ie = /* @__PURE__ */ q(() => e(o) === "grid" && !e(se) && e(I).total === null ? e(R) : null);
  let ve = /* @__PURE__ */ X(null), Ae = /* @__PURE__ */ X(!1), V = /* @__PURE__ */ X(Ht([])), we = /* @__PURE__ */ X(null), re = null;
  const pe = /* @__PURE__ */ q(() => Nc[e(l)]), Ce = /* @__PURE__ */ q(() => e(pe).table !== !1), Ne = /* @__PURE__ */ q(() => e(Ce) || e(pe).tree === !0), Pe = /* @__PURE__ */ q(() => e(pe).sheet !== !1 && (e(d) !== null || !e(Ne))), Me = /* @__PURE__ */ q(() => ({
    sort: e(F),
    ...e(ue) && { mix: Fc(jc(e(oe), e(ue))) },
    ...Object.fromEntries(Object.entries(e(E)).filter(([, C]) => C.length > 0))
  })), Ke = /* @__PURE__ */ q(() => ({ ...e(Me), ...Kl(e(ne)) })), Re = /* @__PURE__ */ q(() => e(E).kind?.length ? { kind: e(E).kind } : {}), Xe = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(se)?.day, ...e(Re) })), et = /* @__PURE__ */ q(() => ({ ...e(Xe), ...Kl(e(ne)) })), dt = /* @__PURE__ */ q(() => e(ne).on ? "deck" : "plain"), Fe = /* @__PURE__ */ q(() => e(V).map((C) => C.key)), Qe = /* @__PURE__ */ q(() => nb(e(V))), _e = /* @__PURE__ */ q(() => Rf(e(ne)));
  Et(() => {
    e(_e), gn(() => {
      h(V, [], !0), e(
        W
        // it would bring back stacks that are gone
      )?.undo && h(W, null);
    });
  }), Et(() => {
    e(Ke), gn(() => {
      h(we, null);
    });
  });
  const xe = (C) => e(o) === "grid" ? `grid:${JSON.stringify(C)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Le = /* @__PURE__ */ q(() => xe(e(Me))), He = /* @__PURE__ */ q(() => xe(e(Ke))), rt = /* @__PURE__ */ q(() => e(pe).rule === !1 || e(p).size === 0 ? [] : e(u).filter((C) => e(p).has(C.key)).map((C) => e(pe).toRule(C, e(i))).filter((C) => C && Gd(e(w)?.rules ?? [], C) !== "exclude")), nt = /* @__PURE__ */ q(() => (e(w)?.rules ?? []).filter((C) => C.decision === "exclude" && C.term?.column === "dir_under").map((C) => String(C.term.value).replace(/[\\/]+$/, "").toLowerCase())), bt = ug();
  function le(C, be = null) {
    const { text: Ie, again: ht, soon: It } = Nw(C, mn);
    if (mn && be && ht && e(o) === "grid" && !e(se) && e(I).total === null) {
      const hn = String(C).includes("/api/") ? "Your photos did not load" : Ie;
      h(
        R,
        {
          text: hn,
          soon: It,
          retries: new Set(e(R)?.retries).add(be)
        },
        !0
      );
      return;
    }
    const dn = new Set(e(A)?.retries);
    be && ht && dn.add(be), h(A, { text: Ie, retries: dn }, !0);
  }
  function B() {
    const { retries: C } = e(A);
    h(A, null);
    for (const be of C) be();
  }
  function ye() {
    for (const C of e(R).retries) C();
  }
  Et(() => {
    if (!e(ie)?.soon) return;
    const C = setInterval(() => document.hidden || ye(), 2e4);
    return () => clearInterval(C);
  });
  async function Oe(C, be = null) {
    try {
      return e(A)?.retries.size || h(A, null), await C();
    } catch (Ie) {
      return le(Ie, be), null;
    }
  }
  function ot(C, { undo: be = null } = {}) {
    h(W, { text: C, undo: be }, !0);
  }
  const pt = () => e(te)?.refresh();
  async function Ue(C) {
    const be = await C;
    return e(A)?.retries.has(pt) && h(A, null), be;
  }
  function je({ error: C, ...be }) {
    return C && le(C, pt), be;
  }
  const st = Id(
    () => {
      h(M, !0), Oe(async () => {
        const C = e(d), be = C?.at === "end" || C?.at === void 0 ? void 0 : 0, { stale: Ie, value: ht } = await bt(() => qt.counts(C, be));
        Ie || (h(w, ht, !0), h(k, C, !0));
      }).finally(() => {
        h(M, !1);
      });
    },
    220
  );
  async function gt() {
    h(b, "loading");
    const C = await Oe(() => qt.files());
    h(b, C, !0), h(y, !1), h(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function yt(C = !1) {
    if (e(o) !== "triage" || !e(Ce)) {
      h(u, [], !0);
      return;
    }
    h(z, !0);
    const be = e(pe).name === "source_folder" && e(i) ? { root: e(i) } : {};
    C && (be.live = "1");
    const Ie = await Oe(() => qt.screen(e(pe).name, be));
    h(u, Ie?.rows ?? [], !0), h(z, !1);
  }
  let mt = !1;
  Et(() => {
    e(l), e(o), gn(() => {
      h(c, null), h(d, null), h(i, null), ut(), e(o) === "triage" && (yt(), st.now(), mt || (mt = !0, gt()));
    });
  }), Et(() => {
    e(i), gn(() => {
      e(o) === "triage" && (ut(), yt());
    });
  });
  async function ae() {
    await Oe(
      async () => {
        h(D, await qt.facets(), !0);
      },
      ae
    );
  }
  _n(ae), Et(() => {
    if (!e(D)) return;
    const C = e(D).stacking?.levels ?? [];
    gn(() => {
      const be = My(e(ne), C);
      be !== e(ne) && h(ne, Su(be), !0);
    });
  });
  function ke(C, be) {
    h(E, { ...e(E), [C]: be }, !0);
  }
  function qe(C) {
    if (e(pe).sheet !== !1) {
      if (e(pe).drill && !e(i)) {
        h(c, C.key, !0), h(
          d,
          {
            ...e(pe).toRule(C, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), h(i, C.key, !0), st();
        return;
      }
      h(c, C.key, !0), h(
        d,
        {
          ...e(pe).toRule(C, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), st();
    }
  }
  function at(C, be, Ie) {
    const ht = new Set(e(p)), It = !ht.has(C.key), dn = Ie && e(g) !== null ? e(u).findIndex((sn) => sn.key === e(g)) : -1, [hn, tn] = dn < 0 ? [be, be] : dn < be ? [dn, be] : [be, dn];
    for (let sn = hn; sn <= tn; sn++)
      It ? ht.add(e(u)[sn].key) : ht.delete(e(u)[sn].key);
    h(p, ht, !0), h(g, C.key, !0);
  }
  function ut() {
    h(p, /* @__PURE__ */ new Set(), !0), h(g, null);
  }
  function wt(C) {
    h(d, C, !0), h(
      c,
      null
      // it no longer corresponds to a row
    ), st();
  }
  function it(C = !1) {
    h(d, null), h(c, null), C && h(i, null), st.now();
  }
  async function Rt() {
    h(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Ri(H), await yt(), st.now();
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
        note: `screen ${e(pe).id} ${e(pe).title}`
      },
      C
    ));
    h(T, !1), be && (h(d, null), h(c, null), await Rt());
  }
  async function _t() {
    const C = e(rt);
    if (!C.length) {
      ut();
      return;
    }
    h(T, !0);
    for (const be of C)
      if (!await Oe(() => qt.addRule({
        column: be.column,
        op: be.op,
        value: be.value,
        decision: "exclude",
        note: `screen ${e(pe).id} ${e(pe).title}`
      }))) break;
    h(T, !1), ut(), h(d, null), h(c, null), await Rt();
  }
  async function Dt(C) {
    if (!C || Ki(e(nt), C)) return;
    h(T, !0);
    const be = await Oe(() => qt.addRule({
      column: "dir_under",
      op: "=",
      value: C,
      decision: "exclude",
      note: `screen ${e(pe).id} ${e(pe).title}`
    }));
    h(T, !1), be && await Rt();
  }
  const Pt = (C) => Dt(Kd(C.p ?? "")), Mt = (C) => Dt(C.key);
  async function Vt(C) {
    h(T, !0), await Oe(() => qt.deleteRule(C.id)), h(T, !1), await Rt();
  }
  async function an(C, be) {
    h(T, !0), await Oe(() => qt.moveRule(C.id, be)), h(T, !1), await Rt();
  }
  async function Te() {
    await Oe(async () => {
      h(D, await qt.facets(), !0);
    });
  }
  async function Ee(C, be) {
    const Ie = await Oe(() => qt.override(C.s, be));
    return Ie ? (h(y, !0), st(), Ie.decision) : C.o ?? null;
  }
  let tt = /* @__PURE__ */ X(null);
  const Je = 15e3;
  let $e = !1;
  const ft = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, At = mn && !tr && zw() && (ft || navigator.serviceWorker.controller) ? Ow({
    onState: (C) => h(tt, C, !0),
    onSaid: Ct,
    views: Ut
  }) : null;
  function Ut() {
    const C = Kl(e(ne)), be = (Ie) => ({
      sort: Ie,
      ...e(D)?.mix?.sorts.includes(Ie) && { mix: Fc(jc(e(oe), e(D).mix.groups)) }
    });
    return [
      () => ci("/api/facets"),
      ...[
        { ...be("newest"), ...C },
        { ...be("oldest"), ...C },
        { ...be("best"), ...C },
        ...e(ne).on ? [be("newest")] : []
      ].map((Ie) => (ht) => ci("/api/photos", Ft(Ie, ht)))
    ];
  }
  function Ct({ signedOut: C, released: be, changed: Ie }) {
    C ? location.replace("/login") : be && performance.now() < Je && !e(K) && !e(ve) && !e(Ae) && !e(se) && !window.scrollY ? location.reload() : Ie && ($e = !0, Yt());
  }
  async function Yt() {
    !$e || e(K) || ($e = !1, e(se) && e(Z)?.refresh(), e(te)?.refresh(), h(D, await qt.facets().catch(() => null) ?? e(D), !0));
  }
  Et(() => {
    e(K) || gn(Yt);
  });
  let Lt = !1;
  Et(() => {
    Lt || !At || !e(D) || e(I).total === null || (Lt = !0, At.start(ft).catch(() => {
    }));
  });
  async function kt() {
    if (tr) return location.assign("/accounts");
    const C = !!At?.halt();
    await Oe(() => qt.signOut(C)) === null && At?.resume();
  }
  const Ft = (C, be) => ({ limit: be ? 1e3 : 200, ...C, ...be || {} });
  async function un(C) {
    if (e(o) !== "grid") return qt.page(e(d), C);
    const be = e(He), Ie = await Ue(qt.photos(Ft(e(Ke), C)));
    return e(V).length && be === e(He) && h(V, eb(e(V), Ie.photos.map(Es)), !0), Ie;
  }
  const Mn = (C) => C.m ?? [{ id: C.id, s: C.s, w: C.w, h: C.h }];
  function fn(C, be, Ie, ht = !1) {
    if (e(o) === "grid") {
      if (e(Ae) && !e(se)) {
        if (ht && e(we) !== null) {
          const It = e(Z)?.itemsBetween(e(we), Ie) ?? [];
          h(V, Hl(e(V), It.map(Es), !En(C)), !0);
        } else
          h(V, eu(e(V), Es(C)), !0);
        h(we, Ie, !0);
        return;
      }
      Nn(C, be, Ie);
      return;
    }
    Oe(() => qt.revealOrigin(C.id));
  }
  function Nn(C, be, Ie) {
    h(
      K,
      {
        name: C.k ?? null,
        frames: Mn(C),
        cover: C.id,
        origin: be && my(be),
        prints: be ? wy(be) : /* @__PURE__ */ new Map(),
        at: Ie,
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
    re = {
      from: e(V),
      adding: C === null || !En(C)
    }, be !== null && h(we, be, !0);
  }
  function pn(C) {
    h(V, Hl(re.from, C.map(Es), re.adding), !0);
  }
  function $t() {
    re = null;
  }
  function Qt() {
    h(V, [], !0), h(we, null);
  }
  function en() {
    const C = e(V);
    Qt(), !(C.length < 2) && ot("Selection cleared", {
      undo: () => {
        h(Ae, !0), h(V, C, !0);
      }
    });
  }
  function ra(C, be) {
    h(Ae, !0), h(V, eu(e(V), Es(C)), !0), h(we, be, !0);
  }
  async function sa(C, be = !1) {
    const Ie = e(He), { from: ht, items: It } = await e(Z)?.dayAround(C) ?? { from: C, items: [] };
    !It.length || Ie !== e(He) || (h(Ae, !0), h(V, Hl(e(V), It.map(Es), be || !It.every(En)), !0), h(we, ht, !0));
  }
  function kn(C, be) {
    e(Ae) ? sa(be) : C && Tt({ day: C }, be);
  }
  const da = /* @__PURE__ */ q(() => e(K) !== null && Gl(e(K).at, -1, e(Q).count, e(Q).exhausted) !== null), lr = /* @__PURE__ */ q(() => e(K) !== null && Gl(e(K).at, 1, e(Q).count, e(Q).exhausted) !== null), Jn = 120;
  let Ye = !1, ba = 0;
  async function Yr(C, be = !1) {
    const Ie = performance.now();
    if (!e(K) || Ye || be && Ie - ba < Jn) return;
    const ht = Gl(e(K).at, C, e(Q).count, e(Q).exhausted);
    if (ht !== null) {
      ba = Ie, Ye = !0;
      try {
        const It = await e(te)?.walkTo(ht);
        if (!It || !e(K)) return;
        Nn(It.item, It.tile, ht), e(K).still = !0;
      } finally {
        Ye = !1;
      }
    }
  }
  Et(() => {
    const C = e(K)?.at;
    if (C === void 0 || mn && !e(K).still) return;
    const be = setTimeout(
      () => {
        for (const Ie of [C + 1, C - 1]) {
          const ht = Ie >= 0 && Ie < e(Q).count ? e(te)?.tileAt(Ie)?.item : null;
          ht && !(mn && ht.m) && (new Image().src = Ys(ht.s));
        }
      },
      200
    );
    return () => clearTimeout(be);
  });
  async function Kr() {
    const C = e(K)?.at ?? null;
    h(K, null), await Ka(), C !== null && e(te)?.focusTile(C);
  }
  function Ar(C) {
    Oe(() => qt.revealPhoto(C.id));
  }
  let fa = /* @__PURE__ */ X(!1);
  const Gr = (C) => Rr(() => qt.fixStack(C));
  async function Rr(C) {
    if (e(fa)) return !1;
    h(fa, !0);
    try {
      return await Oe(async () => (await C(), !0)) ? (e(
        se
        // hidden, so it waits until it is shown
      ) && e(Z)?.refresh(), await e(te)?.refresh(), !0) : !1;
    } finally {
      h(fa, !1);
    }
  }
  async function ir(C, be) {
    const { frames: Ie, cover: ht, taken: It } = e(K), dn = C === "cover" ? Zw(Ie, be) : C === "remove" ? Qw(be) : $w(Ie, It);
    if (!await Gr(dn)) return;
    ot(C === "reset" && Ie.length === 1 ? "Put back in its stack" : Vr[C]);
    const hn = C === "remove" ? Ie.filter((sn) => sn.id !== be.id) : Ie, tn = C === "cover" ? be : hn.find((sn) => sn.id === ht) ?? hn[0];
    await ks(tn) && (e(K).taken = C === "remove" ? [...It, be.s] : C === "reset" ? [] : It);
  }
  async function ks(C) {
    if (!e(K)) return !1;
    const be = C ? await e(te)?.indexOf(C.id) ?? -1 : -1;
    if (!e(K)) return !1;
    if (be < 0)
      return h(K, null), !1;
    const { item: Ie, tile: ht } = e(te).tileAt(be);
    return Nn(Ie, ht, be), e(K).still = !0, !0;
  }
  const Vr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Xr = "out", cr = /* @__PURE__ */ q(() => e(E).kind?.includes(Xr) ?? !1);
  async function Jr(C, be) {
    if (!await Rr(() => qt.takeOut(C, be))) return !1;
    ot(`${vt(C.length)} ${C.length === 1 ? "photo" : "photos"} ${be ? "taken out" : "put back"}`, { undo: () => Jr(C, !be) }), await ae();
    const Ie = e(D)?.dimensions.find((ht) => ht.name === "kind")?.options ?? [];
    return e(cr) && !Ie.some((ht) => ht.value === Xr) && ke("kind", []), !0;
  }
  async function $s() {
    await Jr(e(V).flatMap((C) => C.shas), !e(cr)) && Qt();
  }
  async function Zr(C) {
    const { frames: be, cover: Ie } = e(K);
    if (!await Jr([C.s], !e(cr))) return;
    const ht = be.filter((It) => It.id !== C.id);
    await ks(ht.find((It) => It.id === Ie) ?? ht[0]);
  }
  let Ga = /* @__PURE__ */ X([]), Ta = !1;
  const Qr = /* @__PURE__ */ q(() => l2(e(V).length ? e(Ga) : [], e(E)));
  Et(() => {
    e(V), (!mn || hs) && gn(va);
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
    const Ie = e(V).flatMap((hn) => hn.shas);
    let ht;
    if (!await Rr(async () => ht = await qt.notIn(C, Ie))) return;
    Qt(), ot(`${be} taken off ${vt(ht.photos)} ${ht.photos === 1 ? "photo" : "photos"}`, { undo: () => $r(C, be, Ie, ht) }), await ae();
    const It = e(D)?.dimensions.find((hn) => hn.name === "person")?.options ?? [], dn = i2(e(E), It.map((hn) => hn.value));
    dn && ke("person", dn);
  }
  async function $r(C, be, Ie, ht) {
    await Rr(() => qt.undoNotIn(ht.undo)) && (ot(`${be} put back`), await Oe(async () => {
      let It = !1;
      for (; ; ) {
        const { people: dn, matching: hn } = await qt.whoIn(Ie);
        if (!hn || dn.find((tn) => tn.id === C)?.photos >= ht.photos) break;
        It = !0, await new Promise((tn) => setTimeout(tn, 1e3));
      }
      It && await e(te)?.refresh();
    }), await ae());
  }
  async function es() {
    const [C] = e(V)[0].ids, { photos: be } = e(Qe);
    if (!await Gr(Jw(e(V)))) return;
    Qt(), ot(`Stacked ${vt(be)} photos`);
    const Ie = await e(Z)?.indexOf(C) ?? -1;
    Ie >= 0 && e(Z).flash(Ie);
  }
  function rn(C, be, Ie, ht, It) {
    h(ve, { item: C, tile: be, at: Ie, x: ht, y: It }, !0);
  }
  function ja() {
    const C = e(ve)?.at ?? null;
    h(ve, null), C !== null && e(te)?.focusTile(C);
  }
  function ta({ item: C, tile: be, at: Ie }) {
    return [
      {
        label: C.m?.length > 1 ? "Open stack" : "Open",
        run: () => Nn(C, be, Ie)
      },
      ...e(se) ? [] : [
        {
          label: "Same day",
          run: () => Tt({ photo: C.id }, Ie)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => Ar(C) }],
      ...e(se) ? [] : [
        {
          label: En(C) ? "Deselect" : "Select",
          run: () => ra(C, Ie)
        }
      ],
      ...e(Ae) && !e(se) && e(j) && e($) !== "off" ? [{ label: "Select whole day", run: () => sa(Ie, !0) }] : []
    ];
  }
  const Va = (C) => qt.day({ photo: C, ...e(Re) }).catch(() => null), fe = (C) => location.pathname + (C ? `?day=${C}` : "");
  async function De(C, be) {
    const Ie = await Oe(() => qt.day({ ...C, ...e(Re) }), be);
    return Ie && !Ie.day && ot("That photo has no date, so it is not in any day"), Ie?.day ? Ie : null;
  }
  let Ge = null;
  async function Tt(C, be) {
    const Ie = await De(C, () => Tt(C, be));
    if (!Ie || e(se)) return;
    const ht = C.photo ?? null;
    h(K, null), Ge = be, e(
      Z
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ht, entered: !0 }, "", fe(Ie.day)), h(se, { ...Ie, photo: ht }, !0);
  }
  async function jt(C) {
    const be = await De({ day: C }, () => jt(C));
    !be || !e(se) || (history.replaceState({ ...history.state, photo: null }, "", fe(be.day)), h(se, { ...be, photo: null }, !0));
  }
  function Jt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", fe(null)), vn();
  }
  async function vn() {
    h(K, null), h(ve, null), e(se) && (h(se, null), await Ka(), Ge !== null && e(Z)?.flash(Ge), Ge = null);
  }
  async function Hn() {
    const C = new URLSearchParams(location.search).get("day"), be = C ? await De({ day: C }, Hn) : null;
    if (!be) {
      vn();
      return;
    }
    h(K, null), h(ve, null), h(se, { ...be, photo: history.state?.photo ?? null }, !0);
  }
  _n(Hn), Et(() => {
    const C = e(se)?.photo, be = e(ee);
    !C || !be || gn(async () => {
      const Ie = await be.indexOf(C);
      Ie < 0 || e(se)?.photo !== C || (await be.walkTo(Ie), be.flash(Ie));
    });
  });
  const ur = (C) => Ue(qt.photos({ limit: 500, ...e(et), ...C || {} }));
  async function ts() {
    const { photos: C } = e(Qe);
    try {
      await navigator.clipboard.writeText(rb(
        {
          stacking: e(ne),
          sort: e(F),
          filters: e(E)
        },
        e(V)
      )), ot(`Copied the ${C === 1 ? "id" : "ids"} of ${vt(C)} ${C === 1 ? "photo" : "photos"}`);
    } catch {
      h(
        A,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ha(C) {
    C.key !== "Escape" || e(o) !== "grid" || e(K) || e(ve) || document.querySelector(".popover") || (e(se) ? Jt() : e(V).length ? en() : h(Ae, !1));
  }
  Et(() => {
    document.title = e(se) ? `${xr(e(se).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var bn = O2();
  xt("popstate", wn, Hn), xt("keydown", wn, ha, !0);
  var Tn = We(bn);
  {
    var qn = (C) => {
      var be = d2(), Ie = f(be);
      {
        var ht = (tn) => {
          var sn = c2();
          _(tn, sn);
        }, It = (tn) => {
          var sn = u2(), Zn = We(sn), yn = f(Zn), Aa = v(Zn, 2);
          N(() => L(yn, e(ie).text)), G("click", Aa, ye), _(tn, sn);
        };
        U(Ie, (tn) => {
          e(ie).soon ? tn(ht) : tn(It, -1);
        });
      }
      var dn = v(Ie, 2), hn = f(dn);
      N(() => L(hn, tr ? "Stop viewing" : "Sign out")), G("click", dn, kt), _(C, be);
    }, dr = (C) => {
      var be = aa(), Ie = We(be);
      {
        let ht = /* @__PURE__ */ q(() => e(j) ? e($) : null), It = /* @__PURE__ */ q(() => !mn && e(ne).on && e(V).length > 1 ? es : null), dn = /* @__PURE__ */ q(() => hs ? $s : null), hn = /* @__PURE__ */ q(() => mn ? kt : null), tn = /* @__PURE__ */ q(() => hs ? () => location.assign("/people") : null);
        fh(Ie, () => e(s), (sn, Zn) => {
          Zn(sn, {
            get facets() {
              return e(D);
            },
            get filters() {
              return e(E);
            },
            get sort() {
              return e(F);
            },
            get dates() {
              return e(ht);
            },
            get stacking() {
              return e(ne);
            },
            get total() {
              return e(Q).total;
            },
            get tiles() {
              return e(Q).tiles;
            },
            get stacked() {
              return e(Q).stacked;
            },
            get loading() {
              return e(Q).loading;
            },
            get day() {
              return e(se);
            },
            onday: jt,
            onleaveday: Jt,
            get selecting() {
              return e(Ae);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: ke,
            onsort: (yn) => h(F, yn, !0),
            get mixes() {
              return e(ue);
            },
            get mix() {
              return e(oe);
            },
            onmix: (yn) => h(oe, X1(yn), !0),
            ondates: (yn) => h($, Jg(yn), !0),
            onstack: (yn) => h(ne, Su(yn), !0),
            get size() {
              return e(me);
            },
            onzoom: (yn) => h(me, Im(yn), !0),
            onclear: () => h(E, {}, !0),
            onselecting: (yn) => {
              h(Ae, yn, !0), yn || en();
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
              return e(tt);
            },
            onkeep: (yn) => At.keep(yn),
            onlookkeep: () => At.look(),
            onupdate: () => At.update()
          });
        });
      }
      _(C, be);
    };
    U(Tn, (C) => {
      e(ie) ? C(qn) : e(o) === "grid" && C(dr, 1);
    });
  }
  var ns = v(Tn, 2);
  {
    var eo = (C) => {
      o2(C, {});
    };
    U(ns, (C) => {
      a && C(eo);
    });
  }
  var zr = v(ns, 2);
  let Ea;
  var x = f(zr);
  {
    var O = (C) => {
      var be = b2(), Ie = f(be), ht = v(Ie, 4);
      St(ht, 21, () => Nc, Ha, (An, Un, Xa) => {
        var Sn = f2();
        let ga;
        var Fa = f(Sn), fr = f(Fa), Yn = v(Fa, 1, !0);
        N(() => {
          ga = Ve(Sn, 1, "nav svelte-1n46o8q", null, ga, { on: Xa === e(l) }), ge(Sn, "aria-current", Xa === e(l) ? "page" : void 0), L(fr, e(Un).id), L(Yn, e(Un).title);
        }), G("click", Sn, () => h(l, Xa, !0)), _(An, Sn);
      });
      var It = v(ht, 2);
      {
        var dn = (An) => {
          var Un = v2(), Xa = f(Un);
          N(() => L(Xa, e(pe).picker)), _(An, Un);
        };
        U(It, (An) => {
          e(pe).picker && An(dn);
        });
      }
      var hn = v(It, 2);
      {
        var tn = (An) => {
          var Un = _2(), Xa = We(Un);
          {
            var Sn = (Yn) => {
              var oa = m2(), la = f(oa);
              {
                var Ba = (Za) => {
                  var Qa = h2(), ia = We(Qa), $a = /* @__PURE__ */ q(() => it.bind(null, !0)), ao = v(ia, 2), ro = f(ao);
                  N(() => L(ro, `in ${e(i) ?? ""}`)), G("click", ia, function(...so) {
                    e($a)?.apply(this, so);
                  }), _(Za, Qa);
                }, Ja = (Za) => {
                  var Qa = p2(), ia = We(Qa), $a = f(ia), ao = v(ia, 2);
                  {
                    var ro = (so) => {
                      var jf = g2();
                      _(so, jf);
                    };
                    U(ao, (so) => {
                      e(u)[0]?.scope === "whole inventory" && so(ro);
                    });
                  }
                  N(() => L($a, e(pe).relive)), G("click", ia, () => yt(!0)), _(Za, Qa);
                };
                U(la, (Za) => {
                  e(pe).drill && e(i) ? Za(Ba) : Za(Ja, -1);
                });
              }
              _(Yn, oa);
            };
            U(Xa, (Yn) => {
              (e(pe).drill && e(i) || e(pe).relive) && Yn(Sn);
            });
          }
          var ga = v(Xa, 2);
          {
            var Fa = (Yn) => {
              var oa = w2();
              _(Yn, oa);
            };
            U(ga, (Yn) => {
              e(z) && Yn(Fa);
            });
          }
          var fr = v(ga, 2);
          {
            let Yn = /* @__PURE__ */ q(() => e(w)?.rules ?? []);
            Ny(fr, {
              get rows() {
                return e(u);
              },
              get screen() {
                return e(pe);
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
              onpick: qe,
              oncheck: at
            });
          }
          _(An, Un);
        };
        U(hn, (An) => {
          e(Ce) && An(tn);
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
              return e(H);
            },
            get excludedDirs() {
              return e(nt);
            },
            get picked() {
              return e(c);
            },
            get busy() {
              return e(T);
            },
            onload: (Un) => Oe(() => qt.tree(Un)),
            onpick: qe,
            onexclude: Mt
          });
        };
        U(sn, (An) => {
          e(pe).tree && An(Zn);
        });
      }
      var yn = v(sn, 2);
      {
        let An = /* @__PURE__ */ q(() => e(w)?.rules ?? []), Un = /* @__PURE__ */ q(() => e(w)?.unmatched ?? null);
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
      U_(Aa, { oncomplete: Te }), G("click", Ie, () => h(o, "grid")), _(C, be);
    };
    U(x, (C) => {
      e(o) === "triage" && C(O);
    });
  }
  var Y = v(x, 2), J = f(Y);
  {
    var he = (C) => {
      var be = T2(), Ie = We(be), ht = f(Ie), It = v(Ie, 2), dn = f(It), hn = v(It, 2);
      z1(hn, {
        get counts() {
          return e(w);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(m);
        },
        get stale() {
          return e(y);
        },
        get busy() {
          return e(M);
        },
        onfiles: gt
      });
      var tn = v(hn, 2);
      {
        var sn = (Sn) => {
          L_(Sn, {});
        };
        U(tn, (Sn) => {
          e(pe).name === "dimensions" && Sn(sn);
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
                  () => vt(e(rt).length),
                  () => e(rt).length < e(p).size ? ` ${vt(e(p).size - e(rt).length)} already excluded.` : ""
                ]
              ), _(ia, $a);
            };
            U(oa, (ia) => {
              e(rt).length ? ia(Ba, -1) : ia(la);
            });
          }
          var Ja = v(Yn, 2), Za = f(Ja), Qa = v(Ja, 2);
          N(
            (ia, $a) => {
              L(fr, `${ia ?? ""} ticked`), Ja.disabled = e(T) || !e(rt).length, L(Za, $a), Qa.disabled = e(T);
            },
            [
              () => vt(e(p).size),
              () => e(T) ? "Saving…" : `Exclude ${vt(e(rt).length)}`
            ]
          ), G("click", Ja, _t), G("click", Qa, ut), _(Sn, ga);
        };
        U(Zn, (Sn) => {
          e(p).size && Sn(yn);
        });
      }
      var Aa = v(Zn, 2);
      {
        let Sn = /* @__PURE__ */ q(() => e(k) === e(d) ? e(w) : null);
        V_(Aa, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(pe);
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
          onedit: wt,
          onconfirm: Be,
          onclear: it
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
              N((Ja) => L(Ba, `${Ja ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => vt(e(I).total ?? e(I).count)]), _(la, Ba);
            };
            U(fr, (la) => {
              e(I).exhausted && !e(I).count ? la(Yn) : la(oa, -1);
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
              var la = S2(), Ba = We(la), Ja = f(Ba), Za = v(Ba, 2), Qa = f(Za);
              N(() => {
                L(Ja, `${e(pe).prompt ?? ""} on the left`), L(Qa, `Its files appear here${e(pe).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(oa, la);
            };
            U(Fa, (oa) => {
              e(pe).sheet === !1 ? oa(fr) : oa(Yn, -1);
            });
          }
          _(Sn, ga);
        };
        U(An, (Sn) => {
          e(Pe) ? Sn(Un) : Sn(Xa, -1);
        });
      }
      N(() => {
        L(ht, e(pe).title), L(dn, e(pe).blurb);
      }), _(C, be);
    };
    U(J, (C) => {
      e(o) === "triage" && C(he);
    });
  }
  var Se = v(J, 2);
  {
    var ze = (C) => {
      var be = aa(), Ie = We(be);
      Us(Ie, () => e(o), (ht) => {
        {
          let It = /* @__PURE__ */ q(() => e(o) === "grid" ? e(_e) : ""), dn = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), hn = /* @__PURE__ */ q(() => e(o) === "triage"), tn = /* @__PURE__ */ q(() => e(o) === "grid" && e(Ae)), sn = /* @__PURE__ */ q(() => e(o) === "grid" ? e(dt) : "plain"), Zn = /* @__PURE__ */ q(() => e(o) === "grid" ? e(me) : void 0), yn = /* @__PURE__ */ q(() => !e(se)), Aa = /* @__PURE__ */ q(() => e(o) === "grid" && e(j) ? e(F) : null), An = /* @__PURE__ */ q(() => e(o) === "grid" ? rn : null);
          Cn(
            xu(ht, {
              get key() {
                return e(Le);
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
                return e(nt);
              },
              get selecting() {
                return e(tn);
              },
              get selectedKeys() {
                return e(Fe);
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
                return e($);
              },
              onDay: kn,
              get onMenu() {
                return e(An);
              },
              onActivate: fn,
              onOverride: Ee,
              onExcludeFolder: Pt,
              onSweepStart: Xt,
              onSweepMove: pn,
              onSweepEnd: $t,
              onState: (Un) => h(I, { ...e(I), ...je(Un) }, !0)
            }),
            (Un) => h(Z, Un, !0),
            () => e(Z)
          );
        }
      }), _(C, be);
    };
    U(Se, (C) => {
      (e(Pe) || e(o) === "grid") && C(ze);
    });
  }
  var Ze = v(Se, 2);
  {
    var ct = (C) => {
      var be = z2(), Ie = f(be);
      {
        var ht = (tn) => {
          var sn = E2(), Zn = v(We(sn), 2);
          G("click", Zn, Jt), _(tn, sn);
        }, It = (tn) => {
          var sn = A2(), Zn = v(We(sn), 2);
          G("click", Zn, () => h(E, {}, !0)), _(tn, sn);
        }, dn = /* @__PURE__ */ q(() => Object.values(e(E)).some((tn) => tn.length)), hn = (tn) => {
          var sn = P2(), Zn = v(We(sn), 2);
          {
            var yn = (Aa) => {
              var An = R2();
              G("click", An, () => location.assign("/add")), _(Aa, An);
            };
            U(Zn, (Aa) => {
              mn || Aa(yn);
            });
          }
          _(tn, sn);
        };
        U(Ie, (tn) => {
          e(se) ? tn(ht) : e(dn) ? tn(It, 1) : tn(hn, -1);
        });
      }
      _(C, be);
    };
    U(Ze, (C) => {
      e(o) === "grid" && e(Q).total === 0 && !e(Q).loading && C(ct);
    });
  }
  var lt = v(Ze, 2);
  {
    var Nt = (C) => {
      {
        let be = /* @__PURE__ */ q(() => JSON.stringify(e(Xe)));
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
              return e(dt);
            },
            get tall() {
              return e(me);
            },
            onMenu: rn,
            onActivate: fn,
            onState: (Ie) => h(de, { ...e(de), ...je(Ie) }, !0)
          }),
          (Ie) => h(ee, Ie, !0),
          () => e(ee)
        );
      }
    };
    U(lt, (C) => {
      e(se) && C(Nt);
    });
  }
  var on = v(zr, 2);
  {
    var ya = (C) => {
      {
        let be = /* @__PURE__ */ q(() => mn ? null : e(K).name), Ie = /* @__PURE__ */ q(() => e(se) ? null : (dn) => Tt({ photo: dn }, e(K).at)), ht = /* @__PURE__ */ q(() => mn ? null : Ar), It = /* @__PURE__ */ q(() => hs ? Zr : null);
        A_(C, {
          get frames() {
            return e(K).frames;
          },
          get cover() {
            return e(K).cover;
          },
          get origin() {
            return e(K).origin;
          },
          get prints() {
            return e(K).prints;
          },
          get name() {
            return e(be);
          },
          get still() {
            return e(K).still;
          },
          get fixing() {
            return e(fa);
          },
          onfix: ir,
          caption: Va,
          get onsameday() {
            return e(Ie);
          },
          get back() {
            return e(da);
          },
          get forward() {
            return e(lr);
          },
          onstep: Yr,
          get onreveal() {
            return e(ht);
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
    U(on, (C) => {
      e(K) && C(ya);
    });
  }
  var xa = v(on, 2);
  {
    var ln = (C) => {
      {
        let be = /* @__PURE__ */ q(() => ta(e(ve)));
        Ui(C, {
          get x() {
            return e(ve).x;
          },
          get y() {
            return e(ve).y;
          },
          get items() {
            return e(be);
          },
          onclose: ja
        });
      }
    };
    U(xa, (C) => {
      e(ve) && C(ln);
    });
  }
  var Wn = v(xa, 2);
  let to;
  var no = f(Wn);
  {
    var Nf = (C) => {
      {
        let be = /* @__PURE__ */ q(() => e(A)?.text), Ie = /* @__PURE__ */ q(() => e(A)?.retries.size ? { label: "Try again", run: B } : null);
        Mu(C, {
          error: !0,
          get text() {
            return e(be);
          },
          get action() {
            return e(Ie);
          },
          onclose: () => h(A, null)
        });
      }
    };
    U(no, (C) => {
      e(A) && C(Nf);
    });
  }
  var If = v(no, 2);
  {
    var Df = (C) => {
      var be = aa(), Ie = We(be);
      Us(Ie, () => e(W), (ht) => {
        {
          let It = /* @__PURE__ */ q(() => e(W)?.text), dn = /* @__PURE__ */ q(() => e(W)?.undo ? { label: "Undo", run: e(W).undo } : null);
          Mu(ht, {
            get text() {
              return e(It);
            },
            get action() {
              return e(dn);
            },
            onclose: () => h(W, null)
          });
        }
      }), _(C, be);
    };
    U(If, (C) => {
      e(W) && C(Df);
    });
  }
  N(() => {
    Ea = Ve(zr, 1, "shell", null, Ea, { bare: e(o) === "grid" }), to = Ve(Wn, 1, "status", null, to, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(K) || e(Ae) && !e(se))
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
  let s = /* @__PURE__ */ X((() => {
    const _e = new URLSearchParams(location.search).get("list");
    return Ho.find((xe) => xe.list === _e) ?? Ho[0];
  })()), o = /* @__PURE__ */ X([]), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X(""), d = null, p = /* @__PURE__ */ X(null), g = 0, w = /* @__PURE__ */ X(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, b = /* @__PURE__ */ X(!1), m = /* @__PURE__ */ X(!1), y = /* @__PURE__ */ X([]), M = /* @__PURE__ */ X(""), T = /* @__PURE__ */ X(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ q(() => e(m) || e(s).list === "rules");
  async function I(_e = !1) {
    if (_e && (e(u) || !e(l))) return;
    const xe = _e ? g : ++g;
    h(u, !0), h(c, "");
    try {
      const Le = await qt.out({ list: e(s).list, ..._e ? e(l) : {} });
      if (xe !== g) return;
      h(o, _e ? [...e(o), ...Le.photos] : Le.photos), h(l, Le.next), Le.counts && h(i, Le.counts);
    } catch (Le) {
      xe === g && h(c, Le.message, !0);
    } finally {
      xe === g && h(u, !1);
    }
  }
  function A(_e) {
    history.replaceState(null, "", _e === Ho[0] ? "/out" : `/out?list=${_e.list}`), h(s, _e), h(o, []), h(l, null), d = null, h(y, []), E(), scrollTo(0, 0), I();
  }
  async function R(_e, xe) {
    E();
    const Le = _e.shiftKey ? d : null;
    if (e(z)) {
      h(y, C2(e(y), Tu(e(o), xe, Le))), d = xe;
      return;
    }
    const He = Le === null ? !e(o)[xe].hidden : e(o)[Le].hidden, rt = Tu(e(o), xe, Le);
    d = xe;
    try {
      const nt = await qt.hide(rt, He);
      h(o, N2(e(o), nt.photos, nt.hidden)), h(i, { ...e(i), marked: nt.marked }), h(c, "");
    } catch (nt) {
      h(c, nt.message, !0);
    }
  }
  async function W(_e) {
    try {
      await navigator.clipboard.writeText(_e.join(`
`)), h(M, _e.length === 1 ? "ID copied" : `${vt(_e.length)} IDs copied`, !0), setTimeout(() => h(M, ""), 2e3);
    } catch (xe) {
      h(c, xe.message, !0);
    }
  }
  function H(_e) {
    h(m, _e, !0), h(y, []), d = null;
  }
  function P() {
    h(b, !1), E();
  }
  function D(_e, xe) {
    if (_e.pointerType !== "mouse" || xe.hidden && !e(b) || !xe.th) return;
    const Le = _e.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const He = Le.right + 540 < document.documentElement.clientWidth;
        h(w, {
          src: Eu(xe, { large: !0, show: e(b) }),
          x: He ? Le.right + 10 : Math.max(10, Le.left - 530),
          y: Math.max(10, Math.min(Le.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function E() {
    clearTimeout(k), h(w, null);
  }
  _n(() => (document.title = "Triaged out", I(), E)), Et(() => {
    if (e(o), !e(p) || !e(l)) return;
    const _e = new IntersectionObserver(([xe]) => xe.isIntersecting && I(!0), { rootMargin: "1200px" });
    return _e.observe(e(p)), () => _e.disconnect();
  });
  var F = nx();
  xt("scroll", wn, E), xt("blur", wn, P), xt("visibilitychange", Pi, () => document.hidden && P());
  var j = We(F);
  zo(j, { title: "Triaged out" });
  var oe = v(j, 2), ue = f(oe), $ = f(ue);
  St($, 17, () => Ho, (_e) => _e.list, (_e, xe) => {
    var Le = j2(), He = f(Le), rt = v(He);
    {
      var nt = (bt) => {
        var le = D2(), B = f(le);
        N((ye) => L(B, ye), [() => vt(e(i)[e(xe).list])]), _(bt, le);
      };
      U(rt, (bt) => {
        e(i) && bt(nt);
      });
    }
    N(() => {
      ge(Le, "aria-pressed", e(xe) === e(s)), L(He, e(xe).title);
    }), G("click", Le, () => A(e(xe))), _(_e, Le);
  });
  var ne = v($, 2), me = f(ne);
  {
    var K = (_e) => {
      var xe = F2();
      N(() => ge(xe, "aria-pressed", e(m))), G("click", xe, () => H(!e(m))), _(_e, xe);
    };
    U(me, (_e) => {
      e(s).list !== "rules" && _e(K);
    });
  }
  var Z = v(me, 2), se = f(Z), ee = v(ue, 2), de = f(ee), te = v(de);
  {
    var Q = (_e) => {
      var xe = cn();
      N((Le) => L(xe, `Another ${Le ?? ""} have no preview to show.`), [() => vt(e(i).no_preview)]), _(_e, xe);
    };
    U(te, (_e) => {
      e(s).list === "rules" && e(i)?.no_preview && _e(Q);
    });
  }
  var ie = v(ee, 2);
  {
    var ve = (_e) => {
      var xe = B2();
      _(_e, xe);
    }, Ae = (_e) => {
      var xe = H2();
      _(_e, xe);
    };
    U(ie, (_e) => {
      e(z) ? _e(ve) : e(s).list === "picked" && _e(Ae, 1);
    });
  }
  var V = v(ie, 2);
  {
    var we = (_e) => {
      var xe = q2();
      _(_e, xe);
    };
    U(V, (_e) => {
      e(b) && _e(we);
    });
  }
  var re = v(V, 2);
  {
    var pe = (_e) => {
      var xe = W2(), Le = f(xe);
      N(() => L(Le, `That did not work: ${e(c) ?? ""}`)), _(_e, xe);
    };
    U(re, (_e) => {
      e(c) && _e(pe);
    });
  }
  var Ce = v(re, 2);
  St(Ce, 23, () => e(o), (_e) => _e.s, (_e, xe, Le) => {
    var He = X2();
    let rt, nt;
    var bt = f(He);
    {
      var le = (Ue) => {
        var je = U2(), st = v(f(je), 2);
        {
          var gt = (yt) => {
            var mt = cn("Hidden from Claude");
            _(yt, mt);
          };
          U(st, (yt) => {
            e(s).list !== "rules" && yt(gt);
          });
        }
        _(Ue, je);
      }, B = (Ue) => {
        var je = K2(), st = We(je), gt = v(st, 2);
        {
          var yt = (mt) => {
            var ae = Y2();
            _(mt, ae);
          };
          U(gt, (mt) => {
            e(xe).hidden && e(s).list !== "rules" && mt(yt);
          });
        }
        N((mt) => ge(st, "src", mt), [() => Eu(e(xe), { show: e(b) })]), _(Ue, je);
      }, ye = (Ue) => {
        var je = G2(), st = f(je);
        N(() => L(st, e(xe).name ?? "No preview")), _(Ue, je);
      };
      U(bt, (Ue) => {
        e(xe).hidden && !e(b) ? Ue(le) : e(xe).th ? Ue(B, 1) : Ue(ye, -1);
      });
    }
    var Oe = v(bt, 2);
    {
      var ot = (Ue) => {
        var je = V2(), st = f(je);
        N((gt) => L(st, gt), [() => Au(e(xe))]), _(Ue, je);
      }, pt = /* @__PURE__ */ q(() => Au(e(xe)));
      U(Oe, (Ue) => {
        e(pt) && Ue(ot);
      });
    }
    N(
      (Ue, je, st) => {
        rt = Ve(He, 1, "photo svelte-g686va", null, rt, Ue), ge(He, "aria-pressed", je), ge(He, "aria-label", `${e(xe).name ?? "Unnamed" ?? ""}${e(xe).hidden ? ", hidden from Claude" : ""}`), ge(He, "title", e(xe).name), nt = Wt(He, "", nt, st);
      },
      [
        () => ({
          hidden: e(xe).hidden,
          selected: e(y).includes(e(xe).s)
        }),
        () => e(z) ? e(y).includes(e(xe).s) : e(xe).hidden,
        () => ({
          "--shape": I2(e(xe)),
          "background-image": e(xe).hidden && !e(b) && e(xe).th ? `url(${Yi(e(xe).th)})` : null
        })
      ]
    ), G("click", He, (Ue) => R(Ue, e(Le))), xt("pointerenter", He, (Ue) => D(Ue, e(xe))), xt("pointerleave", He, E), G("contextmenu", He, (Ue) => {
      Ue.preventDefault(), E(), h(T, { x: Ue.clientX, y: Ue.clientY, s: e(xe).s });
    }), _(_e, He);
  });
  var Ne = v(Ce, 2);
  {
    var Pe = (_e) => {
      var xe = J2();
      _(_e, xe);
    }, Me = (_e) => {
      var xe = Z2(), Le = f(xe);
      N(() => L(Le, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(_e, xe);
    };
    U(Ne, (_e) => {
      e(u) ? _e(Pe) : !e(o).length && !e(c) && _e(Me, 1);
    });
  }
  var Ke = v(Ne, 2);
  Cn(Ke, (_e) => h(p, _e), () => e(p));
  var Re = v(oe, 2);
  {
    var Xe = (_e) => {
      var xe = aa(), Le = We(xe);
      Us(Le, () => e(T), (He) => {
        {
          let rt = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((nt) => () => W([nt]))(e(T).s)
            }
          ]);
          Ui(He, {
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
    U(Re, (_e) => {
      e(T) && _e(Xe);
    });
  }
  var et = v(Re, 2);
  {
    var dt = (_e) => {
      var xe = ex(), Le = f(xe);
      {
        var He = (nt) => {
          var bt = Q2(), le = f(bt);
          N(() => L(le, e(M))), _(nt, bt);
        }, rt = (nt) => {
          var bt = $2(), le = We(bt), B = f(le), ye = v(le, 2), Oe = f(ye), ot = v(ye, 2);
          N(
            (pt) => {
              L(B, `${pt ?? ""} selected`), L(Oe, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => vt(e(y).length)]
          ), G("click", ye, () => W(e(y))), G("click", ot, () => h(y, [])), _(nt, bt);
        };
        U(Le, (nt) => {
          e(M) ? nt(He) : nt(rt, -1);
        });
      }
      _(_e, xe);
    };
    U(et, (_e) => {
      (e(y).length || e(M)) && _e(dt);
    });
  }
  var Fe = v(et, 2);
  {
    var Qe = (_e) => {
      var xe = tx();
      let Le;
      N(() => {
        ge(xe, "src", e(w).src), Le = Wt(xe, "", Le, {
          left: `${e(w).x ?? ""}px`,
          top: `${e(w).y ?? ""}px`
        });
      }), _(_e, xe);
    };
    U(Fe, (_e) => {
      e(w) && _e(Qe);
    });
  }
  N(() => {
    ge(Z, "aria-pressed", e(b)), L(se, e(b) ? "Blur hidden photos" : "Show hidden photos"), L(de, `${e(s).about ?? ""} `);
  }), G("click", Z, () => e(b) ? P() : h(b, !0)), _(n, F), Ot();
}
Bt(["click", "contextmenu"]);
const rx = 0.2, Vl = 30, sx = 0.45, ox = 1.5, lx = 60, ix = 90, Ru = 0.45;
function cx(n, t) {
  const a = Math.min(t.w / n.w, t.h / n.h), [r, s] = [n.w * a, n.h * a];
  return { x: (t.w - r) / 2, y: (t.h - s) / 2, w: r, h: s };
}
function ux([n, t, a, r], s, o) {
  const l = (p, g, w) => {
    const k = Math.max(g * w * (1 + 2 * rx), Vl), b = (p + g / 2) * w - k / 2, m = Math.max(0, Math.min(b, w - Vl));
    return [m, Math.max(Vl, Math.min(b + k, w) - m)];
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
  let a = ce(t, "scale", 3, 1);
  const r = /* @__PURE__ */ q(() => ux(t.box, t.w, t.h));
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
  let a = ce(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ce(t, "onpress", 3, () => {
  }), s = ce(t, "word", 3, "marked"), o = ce(t, "good", 3, !1);
  const l = 350, i = 380, u = 10;
  let c = /* @__PURE__ */ X(
    null
    // `{s, box, x, y}`
  ), d = /* @__PURE__ */ X(
    null
    // how large that is drawn
  ), p = 0, g = null, w = !1;
  function k(P, D) {
    if (P.pointerType !== "mouse") return;
    const E = P.currentTarget.getBoundingClientRect();
    clearTimeout(p), p = setTimeout(
      () => {
        const F = E.right + 340 < document.documentElement.clientWidth;
        h(d, null), h(
          c,
          {
            s: D.s,
            box: D.box,
            x: F ? E.right + 10 : E.left - 330,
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
  function m(P, D) {
    w = !1, P.pointerType !== "mouse" && (clearTimeout(p), g = { x: P.clientX, y: P.clientY }, p = setTimeout(
      () => {
        g = null, w = !0, navigator.vibrate?.(12), t.onlook(D);
      },
      i
    ));
  }
  function y() {
    g && clearTimeout(p), g = null;
  }
  function M(P) {
    g && Math.hypot(P.clientX - g.x, P.clientY - g.y) > u && y();
  }
  function T(P) {
    w || r()(P), w = !1;
  }
  function z(P) {
    b(), t.onlook(P);
  }
  Et(() => () => clearTimeout(p));
  var I = px();
  xt("scroll", wn, b);
  var A = We(I);
  let R;
  St(A, 23, () => t.faces, (P) => P.id, (P, D, E) => {
    var F = hx(), j = f(F);
    let oe;
    var ue = f(j), $ = v(j, 2);
    N(
      (ne, me, K) => {
        ge(F, "id", `face-${e(D).id ?? ""}`), oe = Ve(j, 1, "face svelte-1v0n1ex", null, oe, ne), ge(j, "aria-pressed", me), ge(j, "aria-label", `Face ${e(E) + 1}${K ?? ""}`), ge(ue, "src", `/f/${e(D).id ?? ""}`);
      },
      [
        () => ({ marked: a().has(e(D).id) }),
        () => a().has(e(D).id),
        () => a().has(e(D).id) ? `, ${s()}` : ""
      ]
    ), G("click", j, () => T(e(D))), xt("pointerenter", j, (ne) => k(ne, e(D))), xt("pointerleave", j, (ne) => ne.pointerType === "mouse" && b()), G("pointerdown", j, (ne) => m(ne, e(D))), G("pointermove", j, M), G("pointerup", j, y), xt("pointercancel", j, y), G("contextmenu", j, (ne) => (g || w) && ne.preventDefault()), G("click", $, () => z(e(D))), _(P, F);
  });
  var W = v(A, 2);
  {
    var H = (P) => {
      var D = gx();
      let E;
      var F = f(D), j = v(F, 2);
      {
        var oe = (ue) => {
          Lf(ue, {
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
        U(j, (ue) => {
          e(d) && e(c).box && ue(oe);
        });
      }
      N(
        (ue) => {
          E = Wt(D, "", E, {
            left: `${e(c).x ?? ""}px`,
            top: `${e(c).y ?? ""}px`
          }), ge(F, "src", ue);
        },
        [() => Ir(e(c).s)]
      ), xt("load", F, ({ currentTarget: ue }) => h(d, { w: ue.width, h: ue.height })), _(P, D);
    };
    U(W, (P) => {
      e(c) && P(H);
    });
  }
  N(() => R = Ve(A, 1, "faces svelte-1v0n1ex", null, R, { good: o() })), _(n, I), Ot();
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
  let a = ce(t, "at", 3, 0), r = ce(t, "known", 3, null), s = ce(t, "said", 3, () => null);
  const o = 170, l = 200;
  let i = /* @__PURE__ */ X(Ht(gn(() => a()))), u = /* @__PURE__ */ X(
    1
    // which side the next one comes in from
  ), c = /* @__PURE__ */ X(
    /* @__PURE__ */ new Map()
    // given since this was opened
  ), d = /* @__PURE__ */ X(!1);
  const p = /* @__PURE__ */ q(() => t.faces[e(i)]), g = /* @__PURE__ */ q(() => e(c).get(e(p).id) ?? s()(e(p)));
  let w = /* @__PURE__ */ X(null), k = /* @__PURE__ */ X(0), b = /* @__PURE__ */ X(0), m = /* @__PURE__ */ X(
    null
    // its shape, `{w, h}`, once the small one is here
  ), y = /* @__PURE__ */ X(
    !1
    // the larger one is here
  ), M = /* @__PURE__ */ X(
    !1
    // the one at its own size is wanted
  ), T = /* @__PURE__ */ X(Sa), z = /* @__PURE__ */ X(
    { x: 0, y: 0 }
    // how far a finger has it from its place
  ), I = /* @__PURE__ */ X(!1);
  const A = /* @__PURE__ */ q(() => ({ w: e(k), h: e(b) })), R = /* @__PURE__ */ q(() => e(m) && e(k) && e(b) ? cx(e(m), e(A)) : null), W = /* @__PURE__ */ q(() => e(R) ? Math.max(e(R).w, e(R).h) * devicePixelRatio : 0), H = /* @__PURE__ */ q(() => e(R) ? Mf(e(R), 0, devicePixelRatio) : 1), P = () => matchMedia("(prefers-reduced-motion: reduce)").matches, D = () => !mn || Sf(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  );
  Et(() => {
    if (e(M) || e(T).scale <= 1 || !Cd(e(W) * e(T).scale)) return;
    const B = setTimeout(() => h(M, !0), l);
    return () => clearTimeout(B);
  }), Et(() => {
    e(A), h(T, Sa);
  }), Et(() => {
    const B = t.faces[e(i) + e(u)];
    !e(y) || !B || (new Image().src = Ir(B.s), D() && (new Image().src = Ys(B.s, e(W))));
  });
  let E = !1;
  function F() {
    E || (E = !0, t.onend(e(p)));
  }
  function j(B) {
    const ye = e(i) + B;
    return ye < 0 || ye >= t.faces.length ? !1 : (h(u, B, !0), h(m, null), h(y, h(M, h(I, !1), !0), !0), h(T, Sa), h(z, { x: 0, y: 0 }), h(i, ye), !0);
  }
  let oe = 0;
  function ue(B) {
    e(d) || (h(c, new Map(e(c)).set(e(p).id, B)), t.onsay(e(p), B), h(d, !0), oe = setTimeout(
      () => {
        h(d, !1), j(1) || F();
      },
      o
    ));
  }
  let $, ne = { x: 0, y: 0 };
  const me = ({ x: B, y: ye }) => ({ x: B - ne.x, y: ye - ne.y }), K = Af({
    onpinch(B, ye, Oe, ot) {
      e(R) && (h(z, { x: 0, y: 0 }), h(T, Dr(Jo(e(T), B, me(ye), e(R), e(A), e(H)), Oe, ot, e(R), e(A))));
    },
    onpan(B, ye) {
      e(R) && (e(T).scale > 1 ? h(T, Dr(e(T), B, ye, e(R), e(A))) : e(z).x || !e(z).y && Math.abs(B) > Math.abs(ye) ? h(z, { x: e(z).x + B || 0.01, y: 0 }) : h(z, { x: 0, y: Math.max(0.01, e(z).y + ye) }));
    },
    onthrow: (B, ye) => $ = { x: B, y: ye },
    ontap(B, ye) {
      !ye || !e(R) || (h(I, !0), h(T, e(T).scale > 1 ? Sa : Jo(e(T), Tf, me(B), e(R), e(A), e(H))));
    }
  });
  function Z(B) {
    if (B.button !== 0 || e(d)) return;
    const { left: ye, top: Oe } = e(w).getBoundingClientRect();
    ne = { x: ye, y: Oe }, e(w).setPointerCapture(B.pointerId), h(I, !1), K.down(B);
  }
  function se(B) {
    $ = void 0, K.up(B), ee(fx(e(z), $));
  }
  function ee(B) {
    if (!(!e(z).x && !e(z).y)) {
      if (B === "close") return F();
      B && j(B) || (h(I, !0), h(z, { x: 0, y: 0 }));
    }
  }
  function de(B) {
    if (B.preventDefault(), !e(R)) return;
    const { left: ye, top: Oe } = e(w).getBoundingClientRect();
    h(I, !1), h(T, Jo(e(T), Ef(B), { x: B.clientX - ye, y: B.clientY - Oe }, e(R), e(A), e(H)));
  }
  function te() {
    e(R) && (h(I, !0), h(T, e(T).scale > 1 ? Sa : dx(e(p).box, e(R), e(A), e(H))));
  }
  function Q(B) {
    if (B.altKey || B.ctrlKey || B.metaKey || B.repeat && !B.key.startsWith("Arrow")) return;
    const ye = B.key.toLowerCase();
    if (ye === "arrowleft") j(-1);
    else if (ye === "arrowright") j(1);
    else if (ye === "y") ue(!0);
    else if (ye === "n") ue(!1);
    else return;
    B.preventDefault();
  }
  let ie = /* @__PURE__ */ X(null);
  _n(() => {
    e(ie).showModal(), e(ie).focus();
    const B = Wr(F);
    return () => {
      clearTimeout(oe), B();
    };
  });
  var ve = kx(), Ae = f(ve), V = f(Ae), we = f(V);
  Pu(we);
  var re = v(V, 2), pe = f(re), Ce = v(Ae, 2), Ne = f(Ce);
  let Pe;
  var Me = f(Ne);
  Us(Me, () => e(p).id, (B) => {
    var ye = bx(), Oe = f(ye);
    let ot;
    var pt = f(Oe), Ue = v(pt, 2);
    {
      var je = (st) => {
        var gt = _x(), yt = We(gt);
        let mt;
        var ae = v(yt, 2);
        {
          var ke = (ut) => {
            var wt = wx();
            N((it) => ge(wt, "src", it), [() => Nd(e(p).s)]), xt("load", wt, ({ currentTarget: it }) => it.classList.add("here")), _(ut, wt);
          };
          U(ae, (ut) => {
            e(M) && ut(ke);
          });
        }
        var qe = v(ae, 2);
        {
          var at = (ut) => {
            Lf(ut, {
              get box() {
                return e(p).box;
              },
              get w() {
                return e(R).w;
              },
              get h() {
                return e(R).h;
              },
              get scale() {
                return e(T).scale;
              }
            });
          };
          U(qe, (ut) => {
            e(p).box && ut(at);
          });
        }
        N(
          (ut) => {
            mt = Ve(yt, 1, "over svelte-2pplgi", null, mt, { here: e(y) }), ge(yt, "src", ut);
          },
          [() => Ys(e(p).s, e(W))]
        ), xt("load", yt, () => h(y, !0)), _(st, gt);
      };
      U(Ue, (st) => {
        e(R) && st(je);
      });
    }
    N(
      (st) => {
        ot = Wt(Oe, "", ot, {
          left: `${e(R)?.x ?? 0 ?? ""}px`,
          top: `${e(R)?.y ?? 0 ?? ""}px`,
          width: `${e(R)?.w ?? 0 ?? ""}px`,
          height: `${e(R)?.h ?? 0 ?? ""}px`,
          transform: `translate(${e(T).x + e(z).x}px, ${e(T).y + e(z).y}px) scale(${e(T).scale ?? ""})`
        }), ge(pt, "src", st);
      },
      [() => Ir(e(p).s)]
    ), xt("load", pt, ({ currentTarget: st }) => h(m, { w: st.naturalWidth, h: st.naturalHeight })), _a(1, ye, () => h0, () => ({ x: 56 * e(u), duration: P() ? 0 : 180 })), _(B, ye);
  }), Cn(Ne, (B) => h(w, B), () => e(w));
  var Ke = v(Ne, 2), Re = v(Ke, 2), Xe = v(Ce, 2), et = f(Xe), dt = f(et), Fe = f(dt), Qe = v(dt, 2), _e = f(Qe), xe = v(Qe, 2);
  {
    var Le = (B) => {
      var ye = yx(), Oe = f(ye), ot = v(Oe, 2), pt = f(ot);
      N(() => {
        ge(Oe, "src", `/f/${r().id ?? ""}`), L(pt, r().name);
      }), _(B, ye);
    }, He = (B) => {
      var ye = xx();
      _(B, ye);
    };
    U(xe, (B) => {
      r() && r().id !== e(p).id ? B(Le) : B(He, -1);
    });
  }
  var rt = v(et, 2), nt = f(rt), bt = f(nt);
  Pu(bt);
  var le = v(nt, 2);
  Cn(ve, (B) => h(ie, B), () => e(ie)), N(
    (B, ye, Oe) => {
      ge(ve, "aria-label", t.ask), L(pe, `${B ?? ""} of ${ye ?? ""}`), Pe = Ve(Ne, 1, "stage svelte-2pplgi", null, Pe, Oe), Ke.disabled = e(i) === 0, Re.disabled = e(i) === t.faces.length - 1, dt.disabled = !e(p).box, ge(dt, "title", e(p).box ? "Go in to this face" : null), ge(Fe, "src", `/f/${e(p).id ?? ""}`), L(_e, t.ask), ge(nt, "aria-pressed", e(g) === !1), ge(le, "aria-pressed", e(g) === !0);
    },
    [
      () => vt(e(i) + 1),
      () => vt(t.faces.length),
      () => ({ eased: e(I) && !P() })
    ]
  ), G("keydown", ve, Q), xt("close", ve, F), xt("cancel", ve, (B) => {
    B.preventDefault(), e(T).scale > 1 ? te() : F();
  }), G("click", V, F), G("pointerdown", Ne, Z), G("pointermove", Ne, (B) => K.move(B)), G("pointerup", Ne, se), xt("pointercancel", Ne, (B) => (K.cancel(B), ee(0))), xt("wheel", Ne, de), sr(Ne, "clientWidth", (B) => h(k, B)), sr(Ne, "clientHeight", (B) => h(b, B)), G(
    "click",
    /** @type {any} */
    /** @type {any} */
    /** @type {any} */
    Ke,
    () => j(-1)
  ), G("click", Re, () => j(1)), G("click", dt, te), G("click", nt, () => ue(!1)), G("click", le, () => ue(!0)), _(n, ve), Ot();
}
Bt([
  "keydown",
  "click",
  "pointerdown",
  "pointermove",
  "pointerup"
]);
var Sx = /* @__PURE__ */ S('<button title="See the whole photo" aria-label="See the whole photo" class="svelte-1ud09kg"><img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/></button>'), Mx = /* @__PURE__ */ S('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Tx = /* @__PURE__ */ S('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article> <!>', 1);
function zu(n, t) {
  zt(t, !0);
  let a = ce(t, "busy", 3, !1), r = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ X(Ht(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  )), l = /* @__PURE__ */ X(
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
    e(s) || await i(), h(l, e(s)?.find((oe) => oe.id === j) ?? null);
  }
  function d(j, oe) {
    e(o).has(j.id) === oe && h(o, cs(e(o), j.id), !0);
  }
  async function p(j) {
    h(l, null), await Ka(), jd(j);
  }
  function g(j) {
    j.preventDefault(), nr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(xg(e(r), t.group, e(s) ?? [], e(o)));
  }
  var w = Tx(), k = We(w), b = f(k);
  St(b, 20, () => t.group.faces.slice(0, 8), (j) => j, (j, oe) => {
    var ue = Sx(), $ = f(ue);
    N(() => ge($, "src", `/f/${oe ?? ""}`)), G("click", ue, () => c(oe)), _(j, ue);
  });
  var m = v(b, 2), y = f(m), M = v(y, 2), T = v(m, 2), z = f(T), I = f(z), A = v(z, 2), R = f(A), W = v(A, 2), H = f(W), P = v(T, 2);
  {
    var D = (j) => {
      var oe = Mx(), ue = f(oe), $ = f(ue), ne = v(ue, 2);
      xi(ne, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (me) => h(o, cs(e(o), me.id), !0),
        onlook: (me) => c(me.id)
      }), N((me) => L($, me), [
        () => e(o).size ? `${vt(e(o).size)} left out. The rest get the name.` : `Press any that are somebody else, then name the rest. ${Dd}`
      ]), _(j, oe);
    };
    U(P, (j) => {
      e(s) && j(D);
    });
  }
  var E = v(k, 2);
  {
    var F = (j) => {
      const oe = /* @__PURE__ */ q(() => t.group.faces.find((ue) => ue !== e(l).id));
      {
        let ue = /* @__PURE__ */ q(() => e(s).indexOf(e(l))), $ = /* @__PURE__ */ q(() => t.group.animal ?? "person"), ne = /* @__PURE__ */ q(() => e(oe) ? { id: e(oe), name: "The others" } : null);
        Cf(j, {
          get faces() {
            return e(s);
          },
          get at() {
            return e(ue);
          },
          get ask() {
            return `Is this the same ${e($) ?? ""}?`;
          },
          get known() {
            return e(ne);
          },
          said: (me) => e(o).has(me.id) ? !1 : null,
          onsay: d,
          onend: p
        });
      }
    };
    U(E, (j) => {
      e(l) && j(F);
    });
  }
  N(
    (j, oe) => {
      ge(y, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ge(y, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), M.disabled = j, L(I, `${oe ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ge(A, "aria-expanded", e(s) !== null), L(R, e(s) ? "Hide them" : "See them all"), W.disabled = a(), L(H, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !nr(e(r)),
      () => vt(t.group.photos)
    ]
  ), xt("submit", m, g), ys(y, () => e(r), (j) => h(r, j)), G("click", A, u), G("click", W, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, w), Ot();
}
Bt(["click"]);
var Ex = /* @__PURE__ */ S('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Ax = /* @__PURE__ */ S('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Rx = /* @__PURE__ */ S('<p class="svelte-16n09hc">Loading…</p>'), Px = /* @__PURE__ */ S('<p class="svelte-16n09hc"> </p>'), Ou = /* @__PURE__ */ S('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), zx = /* @__PURE__ */ S('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), Lu = /* @__PURE__ */ S("<button> </button>"), Ox = /* @__PURE__ */ S('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <button>One by one</button> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Lx = /* @__PURE__ */ S('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Cx = /* @__PURE__ */ S('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Nx = /* @__PURE__ */ S('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!> <!>', 1);
function Ix(n, t) {
  zt(t, !0);
  let a = ce(t, "busy", 3, !1), r = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ X(Ht(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ X(Ht(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ X(""), u = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(!1);
  Et(() => {
    t.version;
    const de = t.person.id;
    let te = !0;
    return qt.faces({ person: de }).then(
      (Q) => {
        te && (h(r, Q.faces), h(s, Q.wrong), h(o, Ac(e(o), e(r)), !0), h(l, Ac(e(l), e(s)), !0));
      },
      (Q) => te && t.onfail(Q)
    ), () => te = !1;
  });
  const d = /* @__PURE__ */ q(() => Sg(e(r) ?? [])), p = (de) => h(o, cs(e(o), de.id), !0);
  async function g(de) {
    await t.onanswer(de) && (h(o, /* @__PURE__ */ new Set(), !0), h(i, ""));
  }
  async function w(de) {
    de.preventDefault();
    const te = nr(e(u));
    if (!te || te === t.person.name) return h(c, !1);
    const Q = t.people.find((ie) => ie.id !== t.person.id && ie.name.toLowerCase() === te.toLowerCase());
    Q && !confirm(`${Q.name} is already here. Make ${t.person.name} and ${Q.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: te }) && h(c, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = gn(() => t.person.id), m = (de) => t.onanswer({ action: "yes", person: b, faces: de });
  let y = /* @__PURE__ */ X(
    null
    // `{faces, at}`, as they were when it was opened
  ), M = /* @__PURE__ */ X(
    /* @__PURE__ */ new Set()
    // said there to be them, and not yet sent
  ), T = /* @__PURE__ */ X(!1);
  function z(de, te) {
    h(y, {
      faces: de,
      at: Math.max(0, te ? de.indexOf(te) : de.findIndex((Q) => !e(o).has(Q.id)))
    });
  }
  function I(de, te) {
    const Q = de.id, ie = e(s).some((Ae) => Ae.id === Q);
    e(o).has(Q) !== (!te && !ie) && h(o, cs(e(o), Q), !0), e(l).has(Q) && h(l, cs(e(l), Q), !0);
    const ve = te && de.level !== "said";
    e(M).has(Q) !== ve && h(M, cs(e(M), Q));
  }
  async function A() {
    const de = e(M);
    de.size && await m([...de]) && h(M, new Set([...e(M)].filter((te) => !de.has(te))));
  }
  Et(() => {
    !e(T) || a() || (h(T, !1), gn(A));
  });
  async function R(de) {
    h(y, null), h(T, !0), await Ka(), jd(de);
  }
  Ed(() => {
    e(M).size && m([...e(M)]);
  });
  var W = Nx();
  xt("visibilitychange", Pi, () => document.hidden && h(T, !0));
  var H = We(W), P = f(H);
  {
    var D = (de) => {
      var te = Ex(), Q = f(te);
      pl(Q, !0);
      var ie = v(Q, 2), ve = v(ie, 2);
      N(() => ie.disabled = a()), xt("submit", te, w), ys(Q, () => e(u), (Ae) => h(u, Ae)), G("click", ve, () => h(c, !1)), _(de, te);
    }, E = (de) => {
      var te = Ax(), Q = We(te), ie = f(Q), ve = v(Q, 2), Ae = f(ve), V = v(ve, 2), we = v(V, 2);
      N(
        (re) => {
          L(ie, t.person.name), L(Ae, `See ${re ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), we.disabled = a();
        },
        [() => vt(t.person.photos)]
      ), G("click", ve, () => location.assign(`/?person=${t.person.id}`)), G("click", V, () => (h(u, t.person.name, !0), h(c, !0))), G("click", we, k), _(de, te);
    };
    U(P, (de) => {
      e(c) ? de(D) : de(E, -1);
    });
  }
  var F = v(H, 2);
  {
    var j = (de) => {
      var te = Rx();
      _(de, te);
    }, oe = (de) => {
      var te = Px(), Q = f(te);
      N(() => L(Q, `No faces are ${t.person.name ?? ""}’s any more.`)), _(de, te);
    }, ue = (de) => {
      var te = zx(), Q = We(te), ie = f(Q);
      St(ie, 17, () => e(d), (re) => re.level, (re, pe) => {
        var Ce = Ou(), Ne = f(Ce), Pe = v(Ne), Me = f(Pe);
        N(
          (Ke) => {
            L(Ne, `${e(pe).title ?? ""} `), L(Me, Ke);
          },
          [() => vt(e(pe).faces.length)]
        ), G("click", Ce, () => document.getElementById(e(pe).level)?.scrollIntoView({ behavior: "smooth" })), _(re, Ce);
      });
      var ve = v(ie, 2);
      {
        var Ae = (re) => {
          var pe = Ou(), Ce = f(pe), Ne = v(Ce), Pe = f(Ne);
          N(
            (Me) => {
              L(Ce, `Not ${t.person.name ?? ""} `), L(Pe, Me);
            },
            [() => vt(e(s).length)]
          ), G("click", pe, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(re, pe);
        };
        U(ve, (re) => {
          e(s).length && re(Ae);
        });
      }
      var V = v(Q, 2), we = f(V);
      N(() => L(we, `Press the ones that are not ${t.person.name ?? ""}. ${Dd ?? ""}`)), _(de, te);
    };
    U(F, (de) => {
      e(r) === null ? de(j) : e(d).length ? de(ue, -1) : de(oe, 1);
    });
  }
  var $ = v(F, 2);
  St($, 17, () => e(d), (de) => de.level, (de, te) => {
    const Q = /* @__PURE__ */ q(() => e(te).faces.filter((Me) => !e(o).has(Me.id)).map((Me) => Me.id));
    var ie = Ox(), ve = f(ie), Ae = f(ve), V = f(Ae), we = v(Ae, 2), re = v(we, 2);
    {
      var pe = (Me) => {
        var Ke = Lu(), Re = f(Ke);
        N(() => {
          Ke.disabled = a() || !e(Q).length, L(Re, e(Q).length < e(te).faces.length ? "The unmarked ones are right" : "These are all right");
        }), G("click", Ke, () => m(e(Q))), _(Me, Ke);
      };
      U(re, (Me) => {
        e(te).level !== "said" && Me(pe);
      });
    }
    var Ce = v(ve, 2), Ne = f(Ce), Pe = v(Ce, 2);
    xi(Pe, {
      get faces() {
        return e(te).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: p,
      onlook: (Me) => z(e(te).faces, Me)
    }), N(() => {
      ge(ie, "id", e(te).level), L(V, e(te).title), L(Ne, e(te).about);
    }), G("click", we, () => z(e(te).faces)), _(de, ie);
  });
  var ne = v($, 2);
  {
    var me = (de) => {
      var te = Lx(), Q = f(te), ie = f(Q), ve = f(ie), Ae = v(ie, 2);
      {
        var V = (Ce) => {
          var Ne = Lu(), Pe = f(Ne);
          N(
            (Me) => {
              Ne.disabled = a(), L(Pe, `${Me ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${vt(e(l).size)} are`
            ]
          ), G("click", Ne, () => m([...e(l)])), _(Ce, Ne);
        };
        U(Ae, (Ce) => {
          e(l).size && Ce(V);
        });
      }
      var we = v(Q, 2), re = f(we), pe = v(we, 2);
      xi(pe, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (Ce) => h(l, cs(e(l), Ce.id), !0),
        onlook: (Ce) => z(e(s), Ce)
      }), N(() => {
        L(ve, `Not ${t.person.name ?? ""}`), L(re, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(de, te);
    };
    U(ne, (de) => {
      e(s).length && de(me);
    });
  }
  var K = v(ne, 2);
  {
    var Z = (de) => {
      {
        let te = /* @__PURE__ */ q(() => t.person.face ? {
          id: t.person.face,
          name: t.person.name.split(" ")[0]
        } : null);
        Cf(de, {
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
            return e(te);
          },
          said: (Q) => e(o).has(Q.id) ? !1 : e(M).has(Q.id) || Q.level === "said" ? !0 : Q.level ? null : e(l).has(Q.id),
          onsay: I,
          onend: R
        });
      }
    };
    U(K, (de) => {
      e(y) && de(Z);
    });
  }
  var se = v(K, 2);
  {
    var ee = (de) => {
      var te = Cx(), Q = f(te), ie = f(Q), ve = v(Q, 2), Ae = f(ve), V = v(ve, 2), we = v(V, 2), re = v(we, 2);
      N(
        (pe, Ce) => {
          L(ie, pe), ve.disabled = a(), L(Ae, `Not ${t.person.name ?? ""}`), we.disabled = Ce;
        },
        [
          () => vt(e(o).size),
          () => a() || !nr(e(i))
        ]
      ), xt("submit", te, (pe) => {
        pe.preventDefault(), nr(e(i)) && g({
          action: "name",
          name: nr(e(i)),
          faces: [...e(o)]
        });
      }), G("click", ve, () => g({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ys(V, () => e(i), (pe) => h(i, pe)), G("click", re, () => h(o, /* @__PURE__ */ new Set(), !0)), _(de, te);
    };
    U(se, (de) => {
      e(o).size && de(ee);
    });
  }
  _(n, W), Ot();
}
Bt(["click"]);
var Dx = /* @__PURE__ */ S("<option></option>"), jx = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert"> </p>'), Fx = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Bx = /* @__PURE__ */ S('<p class="svelte-1rro77u">Loading…</p>'), Hx = /* @__PURE__ */ S('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), qx = /* @__PURE__ */ S('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Wx = /* @__PURE__ */ S('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Ux = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Yx = /* @__PURE__ */ S('<span class="blank svelte-1rro77u"></span>'), Kx = /* @__PURE__ */ S('<span class="unsure svelte-1rro77u"> </span>'), Gx = /* @__PURE__ */ S('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Vx = /* @__PURE__ */ S('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Xx = /* @__PURE__ */ S('<div class="end svelte-1rro77u"><button> </button></div>'), Jx = /* @__PURE__ */ S('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Zx = /* @__PURE__ */ S("<button>Show more</button>"), Qx = /* @__PURE__ */ S("<button> </button>"), $x = /* @__PURE__ */ S('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), ek = /* @__PURE__ */ S('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function tk(n, t) {
  zt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(""), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(0), i = /* @__PURE__ */ X(Ht(Number(new URLSearchParams(location.search).get("who")) || null)), u = /* @__PURE__ */ X(Ht(Ec)), c = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(!1);
  const p = /* @__PURE__ */ q(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), g = /* @__PURE__ */ q(() => yg(e(r)?.groups ?? [])), w = /* @__PURE__ */ q(() => e(c) ? [...e(g).likely, ...e(g).others] : e(g).likely), k = ($) => h(s, $.message, !0);
  let b = 0;
  async function m() {
    clearTimeout(b);
    try {
      h(r, await qt.people()), Ri(l);
    } catch ($) {
      k($);
    }
    e(r)?.matching && (b = setTimeout(m, 1200));
  }
  async function y($) {
    if (e(o)) return !1;
    h(o, !0), h(s, "");
    try {
      const { person: ne } = await qt.name($);
      return await m(), $.action === "rename" && M(ne, !0), !0;
    } catch (ne) {
      return k(ne), !1;
    } finally {
      h(o, !1);
    }
  }
  function M($, ne = !1) {
    const me = $ ? `/people?who=${$}` : "/people";
    ne ? history.replaceState(null, "", me) : history.pushState(null, "", me), h(i, $, !0), scrollTo(0, 0);
  }
  _n(() => {
    m();
    const $ = ({ data: ne }) => ne.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", $), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", $);
    };
  }), Et(() => {
    document.title = e(p) ? `${e(p).name} · People` : "People";
  });
  var T = ek();
  xt("popstate", wn, () => h(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = We(T);
  zo(z, { title: "People" });
  var I = v(z, 2);
  St(I, 21, () => e(r)?.people ?? [], ($) => $.id, ($, ne) => {
    var me = Dx(), K = {};
    N(() => {
      K !== (K = e(ne).name) && (me.value = (me.__value = e(ne).name) ?? "");
    }), _($, me);
  });
  var A = v(I, 2), R = f(A);
  {
    var W = ($) => {
      var ne = jx(), me = f(ne);
      N(() => L(me, `That did not work: ${e(s) ?? ""}`)), _($, ne);
    };
    U(R, ($) => {
      e(s) && $(W);
    });
  }
  var H = v(R, 2);
  {
    var P = ($) => {
      var ne = Fx();
      _($, ne);
    };
    U(H, ($) => {
      e(r)?.failed && $(P);
    });
  }
  var D = v(H, 2);
  {
    var E = ($) => {
      var ne = aa(), me = We(ne);
      {
        var K = (Z) => {
          var se = Bx();
          _(Z, se);
        };
        U(me, (Z) => {
          e(s) || Z(K);
        });
      }
      _($, ne);
    }, F = ($) => {
      var ne = Hx();
      _($, ne);
    }, j = ($) => {
      var ne = qx();
      _($, ne);
    }, oe = ($) => {
      var ne = Wx(), me = We(ne), K = v(me, 2);
      Us(K, () => e(p).id, (Z) => {
        Ix(Z, {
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
          onanswer: y,
          onfail: k
        });
      }), G("click", me, () => M(null)), _($, ne);
    }, ue = ($) => {
      var ne = $x(), me = We(ne);
      {
        var K = (Re) => {
          var Xe = Vx();
          St(Xe, 21, () => e(r).people, (et) => et.id, (et, dt) => {
            var Fe = Gx(), Qe = f(Fe);
            {
              var _e = (B) => {
                var ye = Ux();
                N(() => ge(ye, "src", `/f/${e(dt).face ?? ""}`)), _(B, ye);
              }, xe = (B) => {
                var ye = Yx();
                _(B, ye);
              };
              U(Qe, (B) => {
                e(dt).face ? B(_e) : B(xe, -1);
              });
            }
            var Le = v(Qe, 2), He = f(Le), rt = v(Le, 2), nt = f(rt), bt = v(rt, 2);
            {
              var le = (B) => {
                var ye = Kx(), Oe = f(ye);
                N((ot) => L(Oe, `${ot ?? ""} to check`), [() => vt(e(dt).unsure)]), _(B, ye);
              };
              U(bt, (B) => {
                e(dt).unsure && B(le);
              });
            }
            N(
              (B) => {
                L(He, e(dt).name), L(nt, `${B ?? ""} ${e(dt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => vt(e(dt).photos)]
            ), G("click", Fe, () => M(e(dt).id)), _(et, Fe);
          }), _(Re, Xe);
        };
        U(me, (Re) => {
          e(r).people.length && Re(K);
        });
      }
      var Z = v(me, 2);
      {
        var se = (Re) => {
          var Xe = Jx(), et = v(f(Xe), 4);
          St(et, 17, () => e(g).pets.slice(0, e(d) ? void 0 : a), (Qe) => Qe.grp, (Qe, _e) => {
            zu(Qe, {
              get group() {
                return e(_e);
              },
              get busy() {
                return e(o);
              },
              onanswer: y,
              onfail: k
            });
          });
          var dt = v(et, 2);
          {
            var Fe = (Qe) => {
              var _e = Xx(), xe = f(_e), Le = f(xe);
              N((He) => L(Le, `Show all ${He ?? ""}`), [() => vt(e(g).pets.length)]), G("click", xe, () => h(d, !0)), _(Qe, _e);
            };
            U(dt, (Qe) => {
              e(g).pets.length > a && !e(d) && Qe(Fe);
            });
          }
          _(Re, Xe);
        };
        U(Z, (Re) => {
          e(g).pets.length && Re(se);
        });
      }
      var ee = v(Z, 2), de = f(ee), te = f(de), Q = v(de, 2), ie = f(Q);
      {
        var ve = (Re) => {
          var Xe = cn("Finding more photos of the people you named…");
          _(Re, Xe);
        }, Ae = (Re) => {
          var Xe = cn();
          N((et) => L(Xe, `${et ?? ""} ${e(g).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => vt(e(g).likely.length)]), _(Re, Xe);
        }, V = (Re) => {
          var Xe = cn("Everybody you seem to know has a name.");
          _(Re, Xe);
        };
        U(ie, (Re) => {
          e(r).matching ? Re(ve) : e(g).likely.length ? Re(Ae, 1) : Re(V, -1);
        });
      }
      var we = v(ie, 2);
      {
        var re = (Re) => {
          var Xe = cn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(Re, Xe);
        };
        U(we, (Re) => {
          mn && Re(re);
        });
      }
      var pe = v(Q, 2);
      St(pe, 17, () => e(w).slice(0, e(u)), (Re) => Re.grp, (Re, Xe) => {
        zu(Re, {
          get group() {
            return e(Xe);
          },
          get busy() {
            return e(o);
          },
          onanswer: y,
          onfail: k
        });
      });
      var Ce = v(pe, 2), Ne = f(Ce);
      {
        var Pe = (Re) => {
          var Xe = Zx();
          G("click", Xe, () => h(u, e(u) + Ec)), _(Re, Xe);
        };
        U(Ne, (Re) => {
          e(w).length > e(u) && Re(Pe);
        });
      }
      var Me = v(Ne, 2);
      {
        var Ke = (Re) => {
          var Xe = Qx(), et = f(Xe);
          N((dt) => L(et, `Include ${dt ?? ""} who look like strangers`), [() => vt(e(g).others.length)]), G("click", Xe, () => h(c, !0)), _(Re, Xe);
        };
        U(Me, (Re) => {
          e(g).others.length && !e(c) && Re(Ke);
        });
      }
      N(() => L(te, e(r).people.length ? "Who else is here" : "Who is here")), _($, ne);
    };
    U(D, ($) => {
      e(r) === null ? $(E) : !e(r).ready && mn ? $(F, 1) : e(r).ready ? e(p) ? $(oe, 3) : $(ue, -1) : $(j, 2);
    });
  }
  _(n, T), Ot();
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
