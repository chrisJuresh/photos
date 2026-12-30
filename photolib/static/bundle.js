var dl = Array.isArray, yf = Array.prototype.indexOf, Vo = Array.prototype.includes, fl = Array.from, kf = Object.defineProperty, Cr = Object.getOwnPropertyDescriptor, xf = Object.getOwnPropertyDescriptors, Au = Object.prototype, Sf = Array.prototype, yi = Object.getPrototypeOf, $i = Object.isExtensible;
function Ts(n) {
  return typeof n == "function";
}
const Jt = () => {
};
function Mf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Ru() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function ki(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function ds(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Vn = 2, Ds = 4, vl = 8, Pu = 1 << 24, La = 16, Na = 32, yr = 64, Kl = 128, Ca = 512, jn = 1024, Fn = 2048, Wa = 4096, ua = 8192, xa = 16384, ws = 32768, Gl = 1 << 25, kr = 65536, Xo = 1 << 17, Ef = 1 << 18, Ys = 1 << 19, Tf = 1 << 20, Qa = 1 << 25, gs = 65536, Jo = 1 << 21, Os = 1 << 22, Nr = 1 << 23, Ir = Symbol("$state"), zu = Symbol("legacy props"), Af = Symbol(""), Ou = Symbol("attributes"), Vl = Symbol("class"), Xl = Symbol("style"), Jl = Symbol("text"), Bo = Symbol("form reset"), ko = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Rf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Lu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Pf() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function zf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Of(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Lf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Cf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Nf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function If(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Df() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function jf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ff() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Bf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Hf = 1, qf = 2, Cu = 4, Uf = 8, Wf = 16, Yf = 1, Kf = 4, Gf = 8, Vf = 16, Xf = 1, Jf = 2, Zf = 4, Nu = 1, Qf = 2, Dn = Symbol("uninitialized"), $f = "http://www.w3.org/1999/xhtml";
function ev() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function tv() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function nv() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Iu(n) {
  return n === this.v;
}
function av(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Du(n) {
  return !av(n, this.v);
}
const rv = [];
function ec(n, t = !1, a = !1) {
  return Ho(n, /* @__PURE__ */ new Map(), "", rv, null, a);
}
function Ho(n, t, a, r, s = null, o = !1) {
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
    if (dl(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Ho(u, t, a, r, null, o));
      }
      return i;
    }
    if (yi(n) === Au) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Ho(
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
      return Ho(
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
let $n = null;
function js(n) {
  $n = n;
}
function Nt(n, t = !1, a) {
  $n = {
    p: $n,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Kt
    ),
    l: null
  };
}
function It(n) {
  var t = (
    /** @type {ComponentContext} */
    $n
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      rd(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, $n = t.p, n ?? /** @type {T} */
  {};
}
function ju() {
  return !0;
}
let is = [];
function Fu() {
  var n = is;
  is = [], Mf(n);
}
function Ha(n) {
  if (is.length === 0 && !vo) {
    var t = is;
    queueMicrotask(() => {
      t === is && Fu();
    });
  }
  is.push(n);
}
function sv() {
  for (; is.length > 0; )
    Fu();
}
function Bu(n) {
  var t = Kt;
  if (t === null)
    return nn.f |= Nr, n;
  if ((t.f & ws) === 0 && (t.f & Ds) === 0)
    throw n;
  Lr(n, t);
}
function Lr(n, t) {
  if (!(t !== null && (t.f & xa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Kl) !== 0) {
        if ((t.f & ws) === 0)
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
const ov = -7169;
function zn(n, t) {
  n.f = n.f & ov | t;
}
function xi(n) {
  (n.f & Ca) !== 0 || n.deps === null ? zn(n, jn) : zn(n, Wa);
}
function Hu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Vn) === 0 || (t.f & gs) === 0 || (t.f ^= gs, Hu(
        /** @type {Derived} */
        t.deps
      ));
}
function qu(n, t, a) {
  (n.f & Fn) !== 0 ? t.add(n) : (n.f & Wa) !== 0 && a.add(n), Hu(n.deps), zn(n, jn);
}
let zo = !1;
function lv(n) {
  var t = zo;
  try {
    return zo = !1, [n(), zo];
  } finally {
    zo = t;
  }
}
function hl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Ha(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let tc = !1;
function iv() {
  tc || (tc = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Bo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function cv(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  Mo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function ar(n) {
  var t = nn, a = Kt;
  Ia(null), nr(null);
  try {
    return n();
  } finally {
    Ia(t), nr(a);
  }
}
function Uu(n, t, a, r = a) {
  n.addEventListener(t, () => ar(a));
  const s = (
    /** @type {any} */
    n[Bo]
  );
  s ? n[Bo] = () => {
    s(), r(!0);
  } : n[Bo] = () => r(!0), iv();
}
function Wu(n) {
  let t = 0, a = ps(0), r;
  return () => {
    Ai() && (e(a), Eo(() => (t === 0 && (r = yn(() => n(() => ho(a)))), t += 1, () => {
      Ha(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, ho(a));
      });
    })));
  };
}
var uv = kr | Ys;
function dv(n, t, a, r) {
  new fv(n, t, a, r);
}
class fv {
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
  #_ = Wu(() => (this.#d = ps(this.#g), () => {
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
        Kt
      );
      l.b = this, l.f |= Kl, r(o);
    }, this.parent = /** @type {Effect} */
    Kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Gs(() => {
      this.#v();
    }, uv);
  }
  #m() {
    try {
      this.#o = za(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#w(t);
    Ha(s), a && (this.#i = za(() => {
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
  #w(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        nv();
        return;
      }
      a = !0, r && Bf(), this.#i !== null && vs(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Lr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = za(() => t(this.#e)), Ha(() => {
      var a = this.#s = document.createDocumentFragment(), r = _r();
      a.append(r), this.#o = this.#h(() => za(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, vs(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#b(
        /** @type {Batch} */
        Yt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = za(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Pi(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = za(() => a(this.#e));
      } else
        this.#b(
          /** @type {Batch} */
          Yt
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
    qu(t, this.#f, this.#p);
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
    var a = Kt, r = nn, s = $n;
    nr(this.#r), Ia(this.#r), js(this.#r.ctx);
    try {
      return Dr.ensure(), t();
    } catch (o) {
      return Bu(o), null;
    } finally {
      nr(a), Ia(r), js(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && vs(this.#a, () => {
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
    this.#x(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Ha(() => {
      this.#u = !1, this.#d && Fs(this.#d, this.#g);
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
    Yt?.is_fork ? (this.#o && Yt.skip_effect(this.#o), this.#a && Yt.skip_effect(this.#a), this.#i && Yt.skip_effect(this.#i), Yt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (_a(this.#o), this.#o = null), this.#a && (_a(this.#a), this.#a = null), this.#i && (_a(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#w(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return za(() => {
            var i = (
              /** @type {Effect} */
              Kt
            );
            i.b = this, i.f |= Kl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Lr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Ha(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Lr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Lr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function vv(n, t, a, r) {
  const s = mo;
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Kt
  ), c = hv(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & xa) === 0) {
      c();
      try {
        r([...l, ...w]);
      } catch (x) {
        Lr(x, i);
      }
      Zo();
    }
  }
  var g = Yu();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(a.map((w) => /* @__PURE__ */ gv(w))).then(d).catch((w) => Lr(w, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), Zo();
  }) : h();
}
function hv() {
  var n = (
    /** @type {Effect} */
    Kt
  ), t = nn, a = $n, r = (
    /** @type {Batch} */
    Yt
  );
  return function(o = !0) {
    nr(n), Ia(t), js(a), o && (n.f & xa) === 0 && (r?.activate(), r?.apply());
  };
}
function Zo(n = !0) {
  nr(null), Ia(null), js(null), n && Yt?.deactivate();
}
function Yu() {
  var n = (
    /** @type {Effect} */
    Kt
  ), t = n.b, a = (
    /** @type {Batch} */
    Yt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function mo(n) {
  var t = Vn | Fn;
  return Kt !== null && (Kt.f |= Ys), {
    ctx: $n,
    deps: null,
    effects: null,
    equals: Iu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Dn
    ),
    wv: 0,
    parent: Kt,
    ac: null
  };
}
const so = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function gv(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Kt
  );
  r === null && Pf();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ps(
    /** @type {V} */
    Dn
  ), l = !nn, i = /* @__PURE__ */ new Set();
  return Pv(() => {
    var c = (
      /** @type {Effect} */
      Kt
    ), u = Ru();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (w) => {
        w !== ko && u.reject(w);
      }).finally(Zo);
    } catch (w) {
      u.reject(w), Zo();
    }
    var d = (
      /** @type {Batch} */
      Yt
    );
    if (l) {
      if ((c.f & ws) !== 0)
        var g = Yu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(so);
      else
        for (const w of i.values())
          w.reject(so);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (w, x = void 0) => {
      g?.(), i.delete(u), x !== so && (d.activate(), x ? (o.f |= Nr, Fs(o, x)) : ((o.f & Nr) !== 0 && (o.f ^= Nr), Fs(o, w)), d.deactivate());
    };
    u.promise.then(h, (w) => h(null, w || "unknown"));
  }), Mo(() => {
    for (const c of i)
      c.reject(so);
  }), new Promise((c) => {
    function u(d) {
      function g() {
        d === s ? c(o) : u(s);
      }
      d.then(g, g);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function U(n) {
  const t = /* @__PURE__ */ mo(n);
  return cd(t), t;
}
// @__NO_SIDE_EFFECTS__
function xo(n) {
  const t = /* @__PURE__ */ mo(n);
  return t.equals = Du, t;
}
function pv(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      _a(
        /** @type {Effect} */
        t[a]
      );
  }
}
function Si(n) {
  var t, a = Kt, r = n.parent;
  if (!xr && r !== null && n.v !== Dn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (xa | ua)) !== 0)
    return ev(), n.v;
  nr(r);
  try {
    n.f &= ~gs, pv(n), t = vd(n);
  } finally {
    nr(a);
  }
  return t;
}
function Ku(n) {
  var t = Si(n);
  if (!n.equals(t) && (n.wv = dd(), (!Yt?.is_fork || n.deps === null) && (Yt !== null ? (Yt.capture(n, t, !0), Zl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    zn(n, jn);
    return;
  }
  xr || (qa !== null ? (Ai() || Yt?.is_fork) && qa.set(n, t) : xi(n));
}
function mv(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && ar(() => {
        t.ac.abort(ko), t.ac = null;
      }), t.fn !== null && (t.teardown = Jt), _o(t, 0), Ri(t));
}
function Gu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Bs(t);
}
let kl = null, ys = null, Yt = null, Zl = null, qa = null, Ql = null, vo = !1, xl = !1, As = null, qo = null;
var nc = 0;
let _v = 1;
class Dr {
  id = _v++;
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
    ys === null ? kl = ys = this : (ys.#t = this, this.#n = ys), ys = this;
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
        zn(s, Fn), a(s);
      for (s of r.m)
        zn(s, Wa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, nc++ > 1e3 && (this.#h(), bv());
    for (const c of this.#c)
      this.#u.delete(c), zn(c, Fn), this.schedule(c);
    for (const c of this.#u)
      zn(c, Wa), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = As = [], r = [], s = qo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Ju(c), this.#_() || this.discard(), u;
      }
    if (Yt = null, s.length > 0) {
      var o = Dr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (As = null, qo = null, this.#_()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Xu(c, u);
      s.length > 0 && /** @type {unknown} */
      Yt.#m();
      return;
    }
    const l = this.#w();
    if (l) {
      this.#v(r), this.#v(a), l.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Zl = this, ac(r), ac(a), Zl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Yt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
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
  #y(t, a, r) {
    t.f ^= jn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Na | yr)) !== 0, i = l && (o & jn) !== 0, c = i || (o & ua) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= jn : (o & Ds) !== 0 ? a.push(s) : To(s) && ((o & La) !== 0 && this.#u.add(s), Bs(s));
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
  #w() {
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
  #k(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & Vn) !== 0 && (r.f & (Fn | Wa)) === 0))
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
            o & (Os | La) && !this.async_deriveds.has(l) && (this.#u.delete(l), zn(l, Fn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Yt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      qu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Dn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Nr) === 0 && (this.current.set(t, [a, r]), qa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Yt = this;
  }
  deactivate() {
    Yt = null, qa = null;
  }
  flush() {
    try {
      xl = !0, Yt = this, this.#m();
    } finally {
      nc = 0, Ql = null, As = null, qo = null, xl = !1, Yt = null, qa = null, fs.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(so);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #b() {
    for (let g = kl; g !== null; g = g.#t) {
      var t = g.id < this.id, a = [];
      for (const [h, [w, x]] of this.current) {
        if (g.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && w !== r)
            g.current.set(h, [w, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, w] of this.async_deriveds) {
          const x = g.async_deriveds.get(h);
          x && w.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...g.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        g.current.get(h)[1]
      );
      if (!(!g.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && g.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              g.unskip_effect(h, (w) => {
                (w.f & (La | Os)) !== 0 ? g.schedule(w) : g.#v([w]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Vu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, w]) => {
            const x = this.current.get(h);
            return x ? x[0] !== w[0] || x[1] !== w[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (xa | ua | Xo)) === 0 && Mi(h, u, i) && ((h.f & (Os | La)) !== 0 ? (zn(h, Fn), g.schedule(h)) : g.#c.add(h));
          if (g.#s.length > 0 && !g.#d) {
            g.apply();
            for (var d of g.#s)
              g.#y(d, [], []);
            g.#s = [];
          }
          g.deactivate();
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
    this.#d || (this.#d = !0, Ha(() => {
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
    return (this.#i ??= Ru()).promise;
  }
  static ensure() {
    if (Yt === null) {
      const t = Yt = new Dr();
      !xl && !vo && Ha(() => {
        t.#e || t.flush();
      });
    }
    return Yt;
  }
  apply() {
    {
      qa = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ql = t, t.b?.is_pending && (t.f & (Ds | vl | Pu)) !== 0 && (t.f & ws) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (As !== null && a === Kt && (nn === null || (nn.f & Vn) === 0))
        return;
      if ((r & (yr | Na)) !== 0) {
        if ((r & jn) === 0)
          return;
        a.f ^= jn;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? kl = a : t.#t = a, a === null ? ys = t : a.#n = t, this.linked = !1;
    }
  }
}
function wv(n) {
  var t = vo;
  vo = !0;
  try {
    for (var a; ; ) {
      if (sv(), Yt === null)
        return (
          /** @type {T} */
          a
        );
      Yt.flush();
    }
  } finally {
    vo = t;
  }
}
function bv() {
  try {
    Nf();
  } catch (n) {
    Lr(n, Ql);
  }
}
let fr = null;
function ac(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (xa | ua)) === 0 && To(r) && (fr = /* @__PURE__ */ new Set(), Bs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && od(r), fr?.size > 0)) {
        fs.clear();
        for (const s of fr) {
          if ((s.f & (xa | ua)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            fr.has(l) && (fr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (xa | ua)) === 0 && Bs(c);
          }
        }
        fr.clear();
      }
    }
    fr = null;
  }
}
function Vu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Vn) !== 0 ? Vu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Os | La)) !== 0 && (o & Fn) === 0 && Mi(s, t, r) && (zn(s, Fn), Ei(
        /** @type {Effect} */
        s
      ));
    }
}
function Mi(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Vo.call(t, s))
        return !0;
      if ((s.f & Vn) !== 0 && Mi(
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
function Ei(n) {
  Yt.schedule(n);
}
function Xu(n, t) {
  if (!((n.f & Na) !== 0 && (n.f & jn) !== 0)) {
    (n.f & Fn) !== 0 ? t.d.push(n) : (n.f & Wa) !== 0 && t.m.push(n), zn(n, jn);
    for (var a = n.first; a !== null; )
      Xu(a, t), a = a.next;
  }
}
function Ju(n) {
  zn(n, jn);
  for (var t = n.first; t !== null; )
    Ju(t), t = t.next;
}
let Qo = /* @__PURE__ */ new Set();
const fs = /* @__PURE__ */ new Map();
let Zu = !1;
function ps(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Iu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function Q(n, t) {
  const a = ps(n);
  return cd(a), a;
}
// @__NO_SIDE_EFFECTS__
function yv(n, t = !1, a = !0) {
  const r = ps(n);
  return t || (r.equals = Du), r;
}
function p(n, t, a = !1) {
  nn !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ua || (nn.f & Xo) !== 0) && ju() && (nn.f & (Vn | La | Os | Xo)) !== 0 && (tr === null || !tr.has(n)) && Ff();
  let r = a ? Ht(t) : t;
  return Fs(n, r, qo);
}
function Fs(n, t, a = null) {
  if (!n.equals(t)) {
    fs.set(n, xr ? t : n.v);
    var r = Dr.ensure();
    if (r.capture(n, t), (n.f & Vn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Fn) !== 0 && Si(s), qa === null && xi(s);
    }
    n.wv = dd(), Qu(n, Fn, a), Kt !== null && (Kt.f & jn) !== 0 && (Kt.f & (Na | yr)) === 0 && (Ra === null ? Lv([n]) : Ra.push(n)), !r.is_fork && Qo.size > 0 && !Zu && kv();
  }
  return t;
}
function kv() {
  Zu = !1;
  for (const n of Qo) {
    (n.f & jn) !== 0 && zn(n, Wa);
    let t;
    try {
      t = To(n);
    } catch {
      t = !0;
    }
    t && Bs(n);
  }
  Qo.clear();
}
function Ti(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return p(n, a), r;
}
function ho(n) {
  p(n, n.v + 1);
}
function Qu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Fn) === 0;
      if (c && zn(l, t), (i & Xo) !== 0)
        Qo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Vn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        qa?.delete(u), (i & gs) === 0 && (i & Ca && (Kt === null || (Kt.f & Jo) === 0) && (l.f |= gs), Qu(u, Wa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & La) !== 0 && fr !== null && fr.add(d), a !== null ? a.push(d) : Ei(d);
      }
    }
}
function Ht(n) {
  if (typeof n != "object" || n === null || Ir in n)
    return n;
  const t = yi(n);
  if (t !== Au && t !== Sf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = dl(n), s = /* @__PURE__ */ Q(0), o = hs, l = (i) => {
    if (hs === o)
      return i();
    var c = nn, u = hs;
    Ia(null), oc(o);
    var d = i();
    return Ia(c), oc(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ Q(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Df();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ Q(u.value);
          return a.set(c, g), g;
        }) : p(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ Q(Dn));
            a.set(c, d), ho(s);
          }
        } else
          p(u, Dn), ho(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Ir)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Cr(i, c)?.writable) && (d = l(() => {
          var w = Ht(g ? i[c] : Dn), x = /* @__PURE__ */ Q(w);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Dn ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var g = a.get(c), h = g?.v;
          if (g !== void 0 && h !== Dn)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Ir)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Dn || Reflect.has(i, c);
        if (u !== void 0 || Kt !== null && (!d || Cr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Ht(i[c]) : Dn, w = /* @__PURE__ */ Q(h);
            return w;
          }), a.set(c, u));
          var g = e(u);
          if (g === Dn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var g = a.get(c), h = c in i;
        if (r && c === "length")
          for (var w = u; w < /** @type {Source<number>} */
          g.v; w += 1) {
            var x = a.get(w + "");
            x !== void 0 ? p(x, Dn) : w in i && (x = l(() => /* @__PURE__ */ Q(Dn)), a.set(w + "", x));
          }
        if (g === void 0)
          (!h || Cr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ Q(void 0)), p(g, Ht(u)), a.set(c, g));
        else {
          h = g.v !== Dn;
          var b = l(() => Ht(u));
          p(g, b);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= y.v && p(y, M + 1);
          }
          ho(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var h = a.get(g);
          return h === void 0 || h.v !== Dn;
        });
        for (var [u, d] of a)
          d.v !== Dn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        jf();
      }
    }
  );
}
function rc(n) {
  try {
    if (n !== null && typeof n == "object" && Ir in n)
      return n[Ir];
  } catch {
  }
  return n;
}
function xv(n, t) {
  return Object.is(rc(n), rc(t));
}
var pn, $u, ed, td, nd;
function Sv() {
  if (pn === void 0) {
    pn = window, $u = document, ed = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    td = Cr(t, "firstChild").get, nd = Cr(t, "nextSibling").get, $i(n) && (n[Vl] = void 0, n[Ou] = null, n[Xl] = void 0, n.__e = void 0), $i(a) && (a[Jl] = void 0);
  }
}
function _r(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function vr(n) {
  return (
    /** @type {TemplateNode | null} */
    td.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function So(n) {
  return (
    /** @type {TemplateNode | null} */
    nd.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ vr(n);
}
function qe(n, t = !1) {
  {
    var a = /* @__PURE__ */ vr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ So(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ So(r);
  return r;
}
function Mv(n) {
  n.textContent = "";
}
function ad() {
  return !1;
}
function Ev(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Tv(n) {
  Kt === null && (nn === null && Cf(), Lf()), xr && Of();
}
function Av(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function Mr(n, t) {
  var a = Kt;
  a !== null && (a.f & ua) !== 0 && (n |= ua);
  var r = {
    ctx: $n,
    deps: null,
    nodes: null,
    f: n | Fn | Ca,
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
  Yt?.register_created_effect(r);
  var s = r;
  if ((n & Ds) !== 0)
    As !== null ? As.push(r) : Dr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Bs(r);
    } catch (l) {
      throw _a(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ys) === 0 && (s = s.first, (n & La) !== 0 && (n & kr) !== 0 && s !== null && (s.f |= kr));
  }
  if (s !== null && (s.parent = a, a !== null && Av(s, a), nn !== null && (nn.f & Vn) !== 0 && (n & yr) === 0)) {
    var o = (
      /** @type {Derived} */
      nn
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ai() {
  return nn !== null && !Ua;
}
function Mo(n) {
  const t = Mr(vl, null);
  return zn(t, jn), t.teardown = n, t;
}
function Tt(n) {
  Tv();
  var t = (
    /** @type {Effect} */
    Kt.f
  ), a = !nn && (t & Na) !== 0 && $n !== null && !$n.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      $n
    );
    (r.e ??= []).push(n);
  } else
    return rd(n);
}
function rd(n) {
  return Mr(Ds | Tf, n);
}
function Rv(n) {
  Dr.ensure();
  const t = Mr(yr | Ys, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? vs(t, () => {
      _a(t), r(void 0);
    }) : (_a(t), r(void 0));
  });
}
function Ks(n) {
  return Mr(Ds, n);
}
function Pv(n) {
  return Mr(Os | Ys, n);
}
function Eo(n, t = 0) {
  return Mr(vl | t, n);
}
function N(n, t = [], a = [], r = []) {
  vv(r, t, a, (s) => {
    Mr(vl, () => {
      n(...s.map(e));
    });
  });
}
function Gs(n, t = 0) {
  var a = Mr(La | t, n);
  return a;
}
function za(n) {
  return Mr(Na | Ys, n);
}
function sd(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = xr, r = nn;
    sc(!0), Ia(null);
    try {
      t.call(null);
    } finally {
      sc(a), Ia(r);
    }
  }
}
function Ri(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && ar(() => {
      s.abort(ko);
    });
    var r = a.next;
    (a.f & yr) !== 0 ? a.parent = null : _a(a, t), a = r;
  }
}
function zv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Na) === 0 && _a(t), t = a;
  }
}
function _a(n, t = !0) {
  var a = !1;
  (t || (n.f & Ef) !== 0) && n.nodes !== null && n.nodes.end !== null && (Ov(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Gl, Ri(n, t && !a), _o(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  sd(n), n.f ^= Gl, n.f |= xa;
  var s = n.parent;
  s !== null && s.first !== null && od(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Ov(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ So(n);
    n.remove(), n = a;
  }
}
function od(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function vs(n, t, a = !0) {
  var r = [];
  ld(n, r, !0);
  var s = () => {
    a && _a(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function ld(n, t, a) {
  if ((n.f & ua) === 0) {
    n.f ^= ua;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & yr) === 0) {
        var l = (s.f & kr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Na) !== 0 && (n.f & La) !== 0;
        ld(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function $o(n) {
  id(n, !0);
}
function id(n, t) {
  if ((n.f & ua) !== 0) {
    n.f ^= ua, (n.f & jn) === 0 && (zn(n, Fn), Dr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & kr) !== 0 || (a.f & Na) !== 0;
      id(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Pi(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ So(a);
      t.append(a), a = s;
    }
}
let Uo = !1, xr = !1;
function sc(n) {
  xr = n;
}
let nn = null, Ua = !1;
function Ia(n) {
  nn = n;
}
let Kt = null;
function nr(n) {
  Kt = n;
}
let tr = null;
function cd(n) {
  nn !== null && (tr ??= /* @__PURE__ */ new Set()).add(n);
}
let ma = null, ka = 0, Ra = null;
function Lv(n) {
  Ra = n;
}
let ud = 1, cs = 0, hs = cs;
function oc(n) {
  hs = n;
}
function dd() {
  return ++ud;
}
function To(n) {
  var t = n.f;
  if ((t & Fn) !== 0)
    return !0;
  if (t & Vn && (n.f &= ~gs), (t & Wa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (To(
        /** @type {Derived} */
        o
      ) && Ku(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Ca) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    qa === null && zn(n, jn);
  }
  return !1;
}
function fd(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(tr !== null && tr.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Vn) !== 0 ? fd(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? zn(o, Fn) : (o.f & jn) !== 0 && zn(o, Wa), Ei(
        /** @type {Effect} */
        o
      ));
    }
}
function vd(n) {
  var t = ma, a = ka, r = Ra, s = nn, o = tr, l = $n, i = Ua, c = hs, u = n.f;
  ma = /** @type {null | Value[]} */
  null, ka = 0, Ra = null, nn = (u & (Na | yr)) === 0 ? n : null, tr = null, js(n.ctx), Ua = !1, hs = ++cs, n.ac !== null && (ar(() => {
    n.ac.abort(ko);
  }), n.ac = null);
  try {
    n.f |= Jo;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= ws;
    var h = n.deps, w = Yt?.is_fork;
    if (ma !== null) {
      var x;
      if (w || _o(n, ka), h !== null && ka > 0)
        for (h.length = ka + ma.length, x = 0; x < ma.length; x++)
          h[ka + x] = ma[x];
      else
        n.deps = h = ma;
      if (Ai() && (n.f & Ca) !== 0)
        for (x = ka; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !w && h !== null && ka < h.length && (_o(n, ka), h.length = ka);
    if (ju() && Ra !== null && !Ua && h !== null && (n.f & (Vn | Wa | Fn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Ra.length; x++)
        fd(
          Ra[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (cs++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = cs;
      if (t !== null)
        for (const b of t)
          b.rv = cs;
      Ra !== null && (r === null ? r = Ra : r.push(.../** @type {Source[]} */
      Ra));
    }
    return (n.f & Nr) !== 0 && (n.f ^= Nr), g;
  } catch (b) {
    return Bu(b);
  } finally {
    n.f ^= Jo, ma = t, ka = a, Ra = r, nn = s, tr = o, js(l), Ua = i, hs = c;
  }
}
function Cv(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = yf.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Vn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ma === null || !Vo.call(ma, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Ca) !== 0 && (o.f ^= Ca, o.f &= ~gs), o.v !== Dn && xi(o), o.ac !== null && ar(() => {
      o.ac.abort(ko), o.ac = null, zn(o, Fn);
    }), mv(o), _o(o, 0);
  }
}
function _o(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Cv(n, a[r]);
}
function Bs(n) {
  var t = n.f;
  if ((t & xa) === 0) {
    zn(n, jn);
    var a = Kt, r = Uo;
    Kt = n, Uo = (t & (Na | yr)) === 0;
    try {
      (t & (La | Pu)) !== 0 ? zv(n) : Ri(n), sd(n);
      var s = vd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = ud;
      var o;
    } finally {
      Uo = r, Kt = a;
    }
  }
}
async function Sr() {
  await Promise.resolve(), wv();
}
function e(n) {
  var t = n.f, a = (t & Vn) !== 0;
  if (nn !== null && !Ua) {
    var r = Kt !== null && (Kt.f & xa) !== 0;
    if (!r && (tr === null || !tr.has(n))) {
      var s = nn.deps;
      if ((nn.f & Jo) !== 0)
        n.rv < cs && (n.rv = cs, ma === null && s !== null && s[ka] === n ? ka++ : ma === null ? ma = [n] : ma.push(n));
      else {
        nn.deps ??= [], Vo.call(nn.deps, n) || nn.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [nn] : Vo.call(o, nn) || o.push(nn);
      }
    }
  }
  if (xr && fs.has(n))
    return fs.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (xr) {
      var i = l.v;
      return ((l.f & jn) === 0 && l.reactions !== null || gd(l)) && (i = Si(l)), fs.set(l, i), i;
    }
    var c = (l.f & Ca) === 0 && !Ua && nn !== null && (Uo || (nn.f & Ca) !== 0), u = (l.f & ws) === 0;
    To(l) && (c && (l.f |= Ca), Ku(l)), c && !u && (Gu(l), hd(l));
  }
  if (qa?.has(n))
    return qa.get(n);
  if ((n.f & Nr) !== 0)
    throw n.v;
  return n.v;
}
function hd(n) {
  if (n.f |= Ca, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Vn) !== 0 && (t.f & Ca) === 0 && (Gu(
        /** @type {Derived} */
        t
      ), hd(
        /** @type {Derived} */
        t
      ));
}
function gd(n) {
  if (n.v === Dn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (fs.has(t) || (t.f & Vn) !== 0 && gd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function yn(n) {
  var t = Ua;
  try {
    return Ua = !0, n();
  } finally {
    Ua = t;
  }
}
const Nv = ["touchstart", "touchmove"];
function Iv(n) {
  return Nv.includes(n);
}
const oo = Symbol("events"), pd = /* @__PURE__ */ new Set(), $l = /* @__PURE__ */ new Set();
function md(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || ei.call(t, o), !o.cancelBubble)
      return ar(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ha(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Dv(n, t, a, r = {}) {
  var s = md(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Pt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = md(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Mo(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[oo] ??= {})[n] = a;
}
function Bt(n) {
  for (var t = 0; t < n.length; t++)
    pd.add(n[t]);
  for (var a of $l)
    a(n);
}
let lc = null;
function ei(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  lc = n;
  var l = 0, i = lc === n && n[oo];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[oo] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    kf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = nn, g = Kt;
    Ia(null), nr(null);
    try {
      for (var h, w = []; o !== null && o !== t; ) {
        try {
          var x = o[oo]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (b) {
          h ? w.push(b) : h = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of w)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      n[oo] = t, delete n.currentTarget, Ia(d), nr(g);
    }
  }
}
const jv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Fv(n) {
  return (
    /** @type {string} */
    jv?.createHTML(n) ?? n
  );
}
function _d(n) {
  var t = Ev("template");
  return t.innerHTML = Fv(n.replaceAll("<!>", "<!---->")), t.content;
}
function Hs(n, t) {
  var a = (
    /** @type {Effect} */
    Kt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function S(n, t) {
  var a = (t & Nu) !== 0, r = (t & Qf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = _d(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ vr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || ed ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ vr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Hs(i, c);
    } else
      Hs(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Bv(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Nu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        _d(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ vr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ vr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ vr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ vr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ vr(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Hs(d, g);
    } else
      Hs(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function ea(n, t) {
  return /* @__PURE__ */ Bv(n, t, "svg");
}
function cn(n = "") {
  {
    var t = _r(n + "");
    return Hs(t, t), t;
  }
}
function aa() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = _r();
  return n.append(t, a), Hs(t, a), n;
}
function _(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let ti = !0;
function O(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Jl] ??= n.nodeValue) && (n[Jl] = a, n.nodeValue = `${a}`);
}
function Hv(n, t) {
  return qv(n, t);
}
const Oo = /* @__PURE__ */ new Map();
function qv(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Sv();
  var c = void 0, u = Rv(() => {
    var d = a ?? t.appendChild(_r());
    dv(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (w) => {
        Nt({});
        var x = (
          /** @type {ComponentContext} */
          $n
        );
        o && (x.c = o), s && (r.$$events = s), ti = l, c = n(w, r) || {}, ti = !0, It();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (w) => {
      for (var x = 0; x < w.length; x++) {
        var b = w[x];
        if (!g.has(b)) {
          g.add(b);
          var m = Iv(b);
          for (const E of [t, document]) {
            var y = Oo.get(E);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Oo.set(E, y));
            var M = y.get(b);
            M === void 0 ? (E.addEventListener(b, ei, { passive: m }), y.set(b, 1)) : y.set(b, M + 1);
          }
        }
      }
    };
    return h(fl(pd)), $l.add(h), () => {
      for (var w of g)
        for (const m of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            Oo.get(m)
          ), b = (
            /** @type {number} */
            x.get(w)
          );
          --b == 0 ? (m.removeEventListener(w, ei), x.delete(w), x.size === 0 && Oo.delete(m)) : x.set(w, b);
        }
      $l.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Uv.set(c, u), c;
}
let Uv = /* @__PURE__ */ new WeakMap();
class gl {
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
        $o(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && ($o(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (_a(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Pi(l, u), u.append(_r()), this.#t.set(o, { effect: l, fragment: u });
          } else
            _a(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), vs(l, i, !1)) : i();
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
      a.includes(r) || (_a(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Yt
    ), s = ad();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = _r();
        o.append(l), this.#t.set(t, {
          effect: za(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          za(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [i, c] of this.#n)
        i === t ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function W(n, t, a = !1) {
  var r = new gl(n), s = a ? kr : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Gs(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Wv = Symbol("NaN");
function wo(n, t, a) {
  var r = new gl(n);
  Gs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Wv), r.ensure(s, a);
  });
}
function Ba(n, t) {
  return t;
}
function Yv(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    vs(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ni(n, fl(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = r.length === 0 && a !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      Mv(d), d.append(u), n.items.clear();
    }
    ni(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ni(n, t, a = !0) {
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
      Pi(o, l);
    } else
      _a(t[s], a);
  }
}
var ic;
function kt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Cu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(_r());
  }
  var d = null, g = /* @__PURE__ */ xo(() => {
    var E = a();
    return (
      /** @type {V[]} */
      dl(E) ? E : E == null ? [] : fl(E)
    );
  }), h, w = /* @__PURE__ */ new Map(), x = !0;
  function b(E) {
    (M.effect.f & xa) === 0 && (M.pending.delete(E), M.fallback = d, Kv(M, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Qa) === 0 ? $o(d) : (d.f ^= Qa, lo(d, null, l)) : vs(d, () => {
      d = null;
    })));
  }
  function m(E) {
    M.pending.delete(E);
  }
  var y = Gs(() => {
    h = /** @type {V[]} */
    e(g);
    for (var E = h.length, z = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Yt
    ), T = ad(), P = 0; P < E; P += 1) {
      var H = h[P], F = r(H, P), C = x ? null : i.get(F);
      C ? (C.v && Fs(C.v, H), C.i && Fs(C.i, P), T && I.unskip_effect(C.e)) : (C = Gv(
        i,
        x ? l : ic ??= _r(),
        H,
        F,
        P,
        s,
        t,
        a
      ), x || (C.e.f |= Qa), i.set(F, C)), z.add(F);
    }
    if (E === 0 && o && !d && (x ? d = za(() => o(l)) : (d = za(() => o(ic ??= _r())), d.f |= Qa)), E > z.size && zf(), !x)
      if (w.set(I, z), T) {
        for (const [j, A] of i)
          z.has(j) || I.skip_effect(A.e);
        I.oncommit(b), I.ondiscard(m);
      } else
        b(I);
    e(g);
  }), M = { effect: y, items: i, pending: w, outrogroups: null, fallback: d };
  x = !1;
}
function no(n) {
  for (; n !== null && (n.f & Na) === 0; )
    n = n.next;
  return n;
}
function Kv(n, t, a, r, s) {
  var o = (r & Uf) !== 0, l = t.length, i = n.items, c = no(n.effect.first), u, d = null, g, h = [], w = [], x, b, m, y;
  if (o)
    for (y = 0; y < l; y += 1)
      x = t[y], b = s(x, y), m = /** @type {EachItem} */
      i.get(b).e, (m.f & Qa) === 0 && (m.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < l; y += 1) {
    if (x = t[y], b = s(x, y), m = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const C of n.outrogroups)
        C.pending.delete(m), C.done.delete(m);
    if ((m.f & ua) !== 0 && ($o(m), o && (m.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & Qa) !== 0)
      if (m.f ^= Qa, m === c)
        lo(m, null, a);
      else {
        var M = d ? d.next : c;
        m === n.effect.last && (n.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Pr(n, d, m), Pr(n, m, M), lo(m, M, a), d = m, h = [], w = [], c = no(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (h.length < w.length) {
          var E = w[0], z;
          d = E.prev;
          var I = h[0], T = h[h.length - 1];
          for (z = 0; z < h.length; z += 1)
            lo(h[z], E, a);
          for (z = 0; z < w.length; z += 1)
            u.delete(w[z]);
          Pr(n, I.prev, T.next), Pr(n, d, I), Pr(n, T, E), c = E, d = T, y -= 1, h = [], w = [];
        } else
          u.delete(m), lo(m, c, a), Pr(n, m.prev, m.next), Pr(n, m, d === null ? n.effect.first : d.next), Pr(n, d, m), d = m;
        continue;
      }
      for (h = [], w = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = no(c.next);
      if (c === null)
        continue;
    }
    (m.f & Qa) === 0 && h.push(m), d = m, c = no(m.next);
  }
  if (n.outrogroups !== null) {
    for (const C of n.outrogroups)
      C.pending.size === 0 && (ni(n, fl(C.done)), n.outrogroups?.delete(C));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (m of u)
        (m.f & ua) === 0 && P.push(m);
    for (; c !== null; )
      (c.f & ua) === 0 && c !== n.fallback && P.push(c), c = no(c.next);
    var H = P.length;
    if (H > 0) {
      var F = (r & Cu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < H; y += 1)
          P[y].nodes?.a?.measure();
        for (y = 0; y < H; y += 1)
          P[y].nodes?.a?.fix();
      }
      Yv(n, P, F);
    }
  }
  o && Ha(() => {
    if (g !== void 0)
      for (m of g)
        m.nodes?.a?.apply();
  });
}
function Gv(n, t, a, r, s, o, l, i) {
  var c = (l & Hf) !== 0 ? (l & Wf) === 0 ? /* @__PURE__ */ yv(a, !1, !1) : ps(a) : null, u = (l & qf) !== 0 ? ps(s) : null;
  return {
    v: c,
    i: u,
    e: za(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function lo(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Qa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ So(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Pr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Ao(n, t, ...a) {
  var r = new gl(n);
  Gs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, kr);
}
function Vv(n, t, a) {
  var r = new gl(n);
  Gs(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, kr);
}
const Xv = () => performance.now(), hr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Xv(),
  tasks: /* @__PURE__ */ new Set()
};
function wd() {
  const n = hr.now();
  hr.tasks.forEach((t) => {
    t.c(n) || (hr.tasks.delete(t), t.f());
  }), hr.tasks.size !== 0 && hr.tick(wd);
}
function Jv(n) {
  let t;
  return hr.tasks.size === 0 && hr.tick(wd), {
    promise: new Promise((a) => {
      hr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      hr.tasks.delete(t);
    }
  };
}
function Lo(n, t) {
  ar(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Zv(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function cc(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Zv(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Qv = (n) => n;
function $v(n, t, a) {
  var r = (
    /** @type {Effect} */
    Kt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: n,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, a?.());
        i = el(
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
      if (!n.getAnimations().length) {
        var { position: u, width: d, height: g } = getComputedStyle(n);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = g;
          var w = n.getBoundingClientRect();
          if (o.left !== w.left || o.top !== w.top) {
            var x = `translate(${o.left - w.left}px, ${o.top - w.top}px)`;
            h.transform = h.transform ? `${h.transform} ${x}` : x;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          n.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = n;
}
function Sa(n, t, a, r) {
  var s = (n & Xf) !== 0, o = (n & Jf) !== 0, l = s && o, i = (n & Zf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, w;
  function x() {
    return ar(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        w?.abort(), w?.reset?.();
        return;
      }
      o || h?.abort(), h = el(
        t,
        x(),
        w,
        1,
        () => {
          Lo(t, "introstart");
        },
        () => {
          Lo(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(E) {
      if (!o) {
        E?.(), u = void 0;
        return;
      }
      t.inert = !0, w = el(
        t,
        x(),
        h,
        0,
        () => {
          Lo(t, "outrostart");
        },
        () => {
          Lo(t, "outroend"), E?.();
        }
      );
    },
    stop: () => {
      h?.abort(), w?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Kt
  );
  if ((m.nodes.t ??= []).push(b), s && ti) {
    var y = i;
    if (!y) {
      for (var M = (
        /** @type {Effect | null} */
        m.parent
      ); M && (M.f & kr) !== 0; )
        for (; (M = M.parent) && (M.f & La) === 0; )
          ;
      y = !M || (M.f & ws) !== 0;
    }
    y && Ks(() => {
      yn(() => b.in());
    });
  }
}
function el(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ts(t)) {
    var i, c = !1;
    return Ha(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = el(n, y, a, r, s, o);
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
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Jt,
      deactivate: Jt,
      reset: Jt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: g, easing: h = Qv } = t;
  var w = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var x = cc(d(0, 1));
    w.push(x, x);
  }
  var b = () => 1 - r, m = n.animate(w, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - y, E = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), z = [];
    if (E > 0) {
      var I = !1;
      if (d)
        for (var T = Math.ceil(E / 16.666666666666668), P = 0; P <= T; P += 1) {
          var H = y + M * h(P / T), F = cc(d(H, 1 - H));
          z.push(F), I ||= F.overflow === "hidden";
        }
      I && (n.style.overflow = "hidden"), b = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return y + M * h(C / E);
      }, g && Jv(() => {
        if (m.playState !== "running") return !1;
        var C = b();
        return g(C, 1 - C), !0;
      });
    }
    m = n.animate(z, { duration: E, fill: "forwards" }), m.onfinish = () => {
      b = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = Jt);
    },
    deactivate: () => {
      o = Jt;
    },
    reset: () => {
      r === 0 && g?.(1, 0);
    },
    t: () => b()
  };
}
function On(n, t, a) {
  Ks(() => {
    var r = yn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function bd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = bd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function eh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = bd(n)) && (r && (r += " "), r += t);
  return r;
}
function pl(n) {
  return typeof n == "object" ? eh(n) : n ?? "";
}
const uc = [...` 	
\r\f \v\uFEFF`];
function th(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || uc.includes(r[l - 1])) && (i === r.length || uc.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function dc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function nh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += dc(r)), s && (a += dc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ke(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Vl]
  );
  if (l !== a || l === void 0) {
    var i = th(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Vl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function Sl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Zt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Xl]
  );
  if (s !== t) {
    var o = nh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Xl] = t;
  } else r && (Array.isArray(r) ? (Sl(n, a?.[0], r[0]), Sl(n, a?.[1], r[1], "important")) : Sl(n, a, r));
  return r;
}
function io(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!dl(t))
      return tv();
    for (var r of n.options)
      r.selected = t.includes(fc(r));
    return;
  }
  for (r of n.options) {
    var s = fc(r);
    if (xv(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Co(n) {
  var t = new MutationObserver(() => {
    "__value" in n && io(n, n.__value);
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
  }), Mo(() => {
    t.disconnect();
  });
}
function fc(n) {
  return "__value" in n ? n.__value : n.value;
}
const ah = Symbol("is custom element"), rh = Symbol("is html"), sh = Rf ? "progress" : "PROGRESS";
function gr(n, t) {
  var a = zi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== sh) || (n.value = t ?? "");
}
function oh(n, t) {
  var a = zi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = zi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Af] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && lh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function zi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Ou] ??= {
      [ah]: n.nodeName.includes("-"),
      [rh]: n.namespaceURI === $f
    }
  );
}
var vc = /* @__PURE__ */ new Map();
function lh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = vc.get(t);
  if (a) return a;
  vc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = xf(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = yi(s);
  }
  return a;
}
function ms(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Uu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = Ml(n) ? El(o) : o, a(o), Yt !== null && r.add(Yt), await Sr(), o !== (o = t())) {
      var l = n.selectionStart, i = n.selectionEnd, c = n.value.length;
      if (n.value = o ?? "", i !== null) {
        var u = n.value.length;
        l === i && i === c && u > c ? (n.selectionStart = u, n.selectionEnd = u) : (n.selectionStart = l, n.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  yn(t) == null && n.value && (a(Ml(n) ? El(n.value) : n.value), Yt !== null && r.add(Yt)), Eo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Yt
      );
      if (r.has(o))
        return;
    }
    Ml(n) && s === El(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function ih(n, t, a = t) {
  Uu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  yn(t) == null && a(n.checked), Eo(() => {
    var r = t();
    n.checked = !!r;
  });
}
function Ml(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function El(n) {
  return n === "" ? null : +n;
}
class Oi {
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
          Oi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var ch = /* @__PURE__ */ new Oi({
  box: "border-box"
});
function jr(n, t, a) {
  var r = ch.observe(n, () => a(n[t]));
  Ks(() => (yn(() => a(n[t])), r));
}
function Tl(n, t) {
  return n === t || n?.[Ir] === t;
}
function Bn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    $n.r
  ), o = (
    /** @type {Effect} */
    Kt
  );
  return Ks(() => {
    var l, i;
    return Eo(() => {
      l = i, i = [], yn(() => {
        Tl(a(...i), n) || (t(n, ...i), l && Tl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Gl; )
        c = c.parent;
      const u = () => {
        i && Tl(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function uh(n, t, a = t) {
  var r = n === "x", s = () => ar(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Eo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ks(s), Mo(() => {
    removeEventListener("scroll", s);
  });
}
function yd(n, t) {
  cv(window, ["resize"], () => ar(() => t(window[n])));
}
const dh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ts(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ts(s) && (s = s());
      const o = Cr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ts(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Cr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Ir || t === zu) return !1;
    for (let a of n.props)
      if (Ts(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ts(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function fh(...n) {
  return new Proxy({ props: n }, dh);
}
function ie(n, t, a, r) {
  var s = !0, o = (a & Gf) !== 0, l = (a & Vf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ mo(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? yn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let g;
  if (o) {
    var h = Ir in n || zu in n;
    g = Cr(n, t)?.set ?? (h && t in n ? (z) => n[t] = z : void 0);
  }
  var w, x = !1;
  o ? [w, x] = lv(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), g && (If(), g(w)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (c = !0, z);
  }, (a & Kf) === 0)
    return b;
  if (g) {
    var m = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, I) {
        return arguments.length > 0 ? ((!I || m || x) && g(I ? b() : z), z) : b();
      })
    );
  }
  var y = !1, M = ((a & Yf) !== 0 ? mo : xo)(() => (y = !1, b()));
  o && e(M);
  var E = (
    /** @type {Effect} */
    Kt
  );
  return (
    /** @type {() => V} */
    (function(z, I) {
      if (arguments.length > 0) {
        const T = I ? e(M) : o ? Ht(z) : z;
        return p(M, T), y = !0, i !== void 0 && (i = T), z;
      }
      return xr && y || (E.f & xa) !== 0 ? M.v : e(M);
    })
  );
}
function kn(n) {
  $n === null && Lu(), Tt(() => {
    const t = yn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function vh(n) {
  $n === null && Lu(), kn(() => () => yn(n));
}
const hh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(hh);
const ai = "http://www.w3.org/2000/svg", rs = {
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
}, pr = {
  ...rs,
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
}, gh = [
  { dark: "tint", light: "tintLight", base: rs },
  { dark: "sheet", light: "sheetLight", base: pr },
  { dark: "control", light: "controlLight", base: pr },
  { dark: "ink", light: "inkLight", base: pr },
  { dark: "tally", light: "tallyLight", base: pr },
  { dark: "tallyInk", light: "tallyInkLight", base: pr }
], ri = /* @__PURE__ */ new Set();
let Oa = { ...pr };
function ph() {
  return Oa;
}
function Al(n) {
  Oa = wh(n), Li();
  for (const t of ri) t(Oa);
  return Oa;
}
function mh(n) {
  return ri.add(n), () => ri.delete(n);
}
function co(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function _h(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Kn(co(n.r, t.r), 0, 255),
    g: Kn(co(n.g, t.g), 0, 255),
    b: Kn(co(n.b, t.b), 0, 255),
    a: Kn(co(n.a, t.a), 0, 1)
  };
}
function wh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(pr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = _h(t[r], s) : a[r] = co(t[r], s);
  return a;
}
function Aa({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Pn(r, 3)})`;
}
function Pn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function hc(n, t) {
  const a = 0.4 + Kn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Kn(t, 0, 100) / 100) };
}
function gc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Kn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Kn(o ** (0.1 + Kn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const bh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function yh(n, t, a) {
  const r = Kn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const x = w / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const g = [], h = (w, x, b, m) => {
    let y = Math.atan2(w, -x);
    y < 0 && (y += Math.PI * 2);
    let M = Math.atan2(m, b);
    M < 0 && (M += Math.PI * 2);
    const E = Pn(gc(M, a), 3);
    g.push(`rgba(255, 255, 255, ${E}) ${Pn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [w, x, b] of bh)
    for (let m = 0; m <= u; m++) {
      const [y, M] = d[b ? u - m : m];
      h(w * (i + y), x * (c + M), w * y ** (r - 1), -x * M ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Pn(gc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function Li() {
  const n = Oa, t = document.documentElement.style, a = hc(n.refFresnelRange, n.refFresnelHardness), r = hc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Pn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Pn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Aa(n.tint)), t.setProperty("--glass-tint-light", Aa(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Aa(n.sheet)), t.setProperty("--glass-tint-sheet-light", Aa(n.sheetLight)), t.setProperty("--glass-ctl-dark", Aa(n.control)), t.setProperty("--glass-ctl-light", Aa(n.controlLight)), t.setProperty("--glass-text-dark", Aa(n.ink)), t.setProperty("--glass-text-light", Aa(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Aa(n.tally)), t.setProperty("--glass-tint-tally-light", Aa(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Aa(n.tallyInk)), t.setProperty("--glass-text-tally-light", Aa(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Pn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Pn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Pn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Pn(Math.max(n.pageTop, 0))}px`), t.setProperty(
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
function kh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const xh = 0.75;
function Sh(n, t, a) {
  const r = n / 2, s = t / 2, o = Kn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, w) => kh(h - r, w - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const w = 1 - h / d, x = Math.asin(Kn(w * w, 0, 1)), b = Math.asin(Kn(Math.sin(x) / c, 0, 1));
    g[h] = Math.tan(x - b) * i;
  }
  return (h, w) => {
    const x = Math.max(-u(h, w), xh);
    if (x >= i) return null;
    const b = g[Math.round(x / i * d)];
    if (b === 0) return null;
    const m = 0.75, y = u(h + m, w) - u(h - m, w), M = u(h, w + m) - u(h, w - m), E = Math.hypot(y, M);
    if (E === 0) return null;
    const z = -b / E;
    return { dx: y * z, dy: M * z };
  };
}
function Mh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let w = 0;
  for (let b = 0; b < o; b++)
    for (let m = 0; m < s; m++) {
      const y = r((m + 0.5) / a, (b + 0.5) / a);
      if (!y) continue;
      const M = b * s + m;
      g[M] = y.dx, h[M] = y.dy;
      const E = Math.hypot(y.dx, y.dy);
      E > w && (w = E);
    }
  const x = w > 0 ? 127 / w : 0;
  for (let b = 0; b < d; b++) {
    const m = b * 4;
    u[m] = 128 + Kn(Math.round(g[b] * x), -127, 127), u[m + 1] = 128 + Kn(Math.round(h[b] * x), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: w * 2 };
}
const Rl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Pl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Pn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Eh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ks = null, Th = 0;
function Ah() {
  if (ks) return ks;
  const n = document.createElementNS(ai, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), ks = document.createElementNS(ai, "defs"), n.appendChild(ks), document.body.appendChild(n), ks.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Eh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ks;
}
function Ln(n) {
  const t = `glass-refract-${++Th}`, a = document.createElementNS(ai, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Ah().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Oa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Oa.blurEdge ? d : "");
  }
  function w() {
    const I = getComputedStyle(n), T = I.borderTopLeftRadius, P = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...Oa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Oa.shapeRadius,
      shapeRoundness: P ? 2 ** P : Oa.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", yh(r, s, w()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = w(), T = Mh(r, s, o, Sh(r, s, I)), P = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + Pl(T.scale * (1 + P), Rl[0], "r") + Pl(T.scale, Rl[1], "g") + Pl(T.scale * (1 - P), Rl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const H = getComputedStyle(n).backdropFilter.includes("url(");
    H || (d = "", h()), n.classList.toggle("bends", H), u = c.map((F) => Oa[F]).join(" ");
  }
  function m() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([I]) => {
    const T = I.borderBoxSize?.[0], P = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, x(), m());
  });
  y.observe(n);
  let M = null;
  function E() {
    M?.removeEventListener("change", E), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", E), m();
  }
  E();
  const z = mh(() => {
    x(), c.map((I) => Oa[I]).join(" ") !== u ? m() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), y.disconnect(), M.removeEventListener("change", E), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const kd = "photos.theme", xd = "dark", Rh = { dark: "#000000", light: "#ffffff" };
function Sd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Rh[n]), n;
}
function Ci() {
  return document.documentElement.dataset.theme === "light" ? "light" : xd;
}
function Ph() {
  const n = localStorage.getItem(kd);
  return Sd(n === "dark" || n === "light" ? n : xd);
}
function Ni(n) {
  return localStorage.setItem(kd, n), Sd(n);
}
var zh = /* @__PURE__ */ ea('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Oh = /* @__PURE__ */ ea('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Lh = /* @__PURE__ */ S('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function si(n, t) {
  Nt(t, !0);
  let a = /* @__PURE__ */ Q(Ht(Ci()));
  const r = /* @__PURE__ */ U(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Lh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = zh();
      _(u, d);
    }, c = (u) => {
      var d = Oh();
      _(u, d);
    };
    W(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  N(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), X("click", s, () => p(a, Ni(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), It();
}
Bt(["click"]);
var Ch = /* @__PURE__ */ S('<h1 class="svelte-1i8pk67"> </h1>'), Nh = /* @__PURE__ */ S('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ro(n, t) {
  Nt(t, !0);
  let a = ie(t, "title", 3, "Add photos"), r = ie(t, "children", 3, void 0), s = ie(t, "wide", 3, !1), o = ie(t, "height", 15, 0);
  var l = Nh();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var w = (y) => {
      var M = aa(), E = qe(M);
      Ao(E, r), _(y, M);
    }, x = (y) => {
      var M = Ch(), E = f(M);
      N(() => O(E, a())), _(y, M);
    };
    W(h, (y) => {
      r() ? y(w) : y(x, -1);
    });
  }
  var b = v(g, 2), m = f(b);
  si(m, {}), On(c, (y) => Ln?.(y)), Ks(() => jr(c, "clientHeight", o)), N(() => i = Ke(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), _(n, l), It();
}
Bt(["click"]);
const Ih = (n) => `lists-${n}`, Dh = "X-Keep", jh = "X-Stay", bo = 1 / 0, Po = (n) => n === bo ? "full" : String(n), Md = (n) => n === "full" ? bo : Number(n), Fh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Bh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Hh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function qh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: bo, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Uh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Wh = (n = "") => /^\/as\/[0-9a-f]{16}(?=\/)/.exec(n)?.[0] ?? "", Fr = Wh(globalThis.location?.pathname), $a = globalThis.document?.documentElement?.dataset.as ?? "", Ls = [768, 1536], Ed = 0.9, bn = globalThis.document?.documentElement.dataset.hosted !== void 0, us = globalThis.document?.documentElement.dataset.hosted === "out", Ii = /* @__PURE__ */ new Set();
function Yh(n = []) {
  for (const t of n) Ii.add(t);
}
const Di = (n, t) => `/${n}/${t}.webp${Ii.has(t) ? "?hidden" : ""}`, Rs = (n, t = bn) => t ? `${Fr}/p/384/${n}` : Di("t", n), pc = (n, t = bn) => t ? `${Fr}/p/160/${n}` : Di("t", n), ss = (n) => Ls.find((t) => n * Ed <= t) ?? Ls[Ls.length - 1], tl = (n, t = 1 / 0, a = bn) => a ? `${Fr}/p/${ss(t)}/${n}` : Di(ss(t) === Ls[0] ? "m" : "d", n), Td = Ls[Ls.length - 1], Kh = (n) => n * Ed > Td, Gh = (n, t = bn) => t ? `${Fr}/p/full/${n}` : `/x/${n}.avif${Ii.has(n) ? "?hidden" : ""}`;
function Vh(n) {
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
const oi = (n, t = {}) => n + Vh(t);
async function ca(n, t = {}) {
  const a = await fetch(Fr + oi(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Yh(r.hidden), r;
}
async function pa(n, t) {
  const a = await fetch(Fr + n, {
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
function mc(n) {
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
  counts: (n, t) => ca("/api/triage/counts", { ...mc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ca("/api/triage/files"),
  screen: (n, t = {}) => ca("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ca("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ca("/api/triage/page", { ...mc(n), limit: a, ...t || {} }),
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
      const a = await fetch("/logout", { method: "POST", headers: n ? { [jh]: "1" } : {} });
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
function Xh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Ad(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const _c = ["B", "KB", "MB", "GB", "TB"];
function Qn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < _c.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${_c[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Jh = "bdfghjkmnprstvwz", Zh = "aeiou", wc = 5;
function bc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Jh[r % 16] + Zh[Math.floor(r / 16) % 5], a = Array.from(n(wc * 2), t);
  return Array.from({ length: wc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Qh(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const yc = (
  /** @type {const} */
  [["day", 86400], ["hour", 3600], ["minute", 60]]
);
function $h(n, t) {
  const a = t - n, [r, s] = yc.find(([, o]) => a >= o) ?? yc[2];
  return a < 360 ? "just now" : new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(a / s), r);
}
const eg = (n, t) => `${n}
Password: ${t}`;
function kc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 400 \(session\)/.test(n) ? "That device is no longer signed in. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
var tg = /* @__PURE__ */ S("<button>Sign out</button>"), ng = /* @__PURE__ */ S('<li class="svelte-a2hlo7"><span class="svelte-a2hlo7"> <small class="svelte-a2hlo7"> </small></span> <!></li>'), ag = /* @__PURE__ */ S('<button class="all svelte-a2hlo7"> </button>'), rg = /* @__PURE__ */ S('<ul class="svelte-a2hlo7"></ul> <!>', 1), sg = /* @__PURE__ */ S('<p class="svelte-a2hlo7">Not signed in anywhere.</p>');
function xc(n, t) {
  Nt(t, !0);
  let a = ie(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ U(() => t.devices.filter((g) => !g.here)), o = /* @__PURE__ */ U(() => [
    ...t.devices.filter((g) => g.here),
    ...e(s)
  ]), l = (g) => new Date(g * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = aa(), c = qe(i);
  {
    var u = (g) => {
      var h = rg(), w = qe(h);
      kt(w, 21, () => e(o), (m) => m.id, (m, y) => {
        var M = ng(), E = f(M), z = f(E), I = v(z), T = f(I), P = v(E, 2);
        {
          var H = (F) => {
            var C = tg();
            N(() => {
              C.disabled = a(), ve(C, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), X("click", C, () => t.onend(e(y))), _(F, C);
          };
          W(P, (F) => {
            e(y).here || F(H);
          });
        }
        N(
          (F, C) => {
            O(z, `${(e(y).device || "Unknown device") ?? ""} `), O(T, `${F ?? ""} · signed in ${C ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${$h(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), _(m, M);
      });
      var x = v(w, 2);
      {
        var b = (m) => {
          var y = ag(), M = f(y);
          N(() => {
            y.disabled = a(), O(M, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), X("click", y, function(...E) {
            t.onendall?.apply(this, E);
          }), _(m, y);
        };
        W(x, (m) => {
          e(s).length > 1 && m(b);
        });
      }
      _(g, h);
    }, d = (g) => {
      var h = sg();
      _(g, h);
    };
    W(c, (g) => {
      t.devices.length ? g(u) : g(d, -1);
    });
  }
  _(n, i), It();
}
Bt(["click"]);
const Sc = 40;
function og(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const er = (n) => n.trim().split(/\s+/).join(" ");
function lg(n, t, a, r) {
  return r.size ? { action: "name", name: er(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: er(n), grp: t.grp };
}
const ig = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function cg(n) {
  return ig.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Mc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function li(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var ug = /* @__PURE__ */ S('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), dg = /* @__PURE__ */ S(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), fg = /* @__PURE__ */ S('<p class="failed svelte-1wjmhws" role="alert"> </p>'), vg = /* @__PURE__ */ S('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function Ec(n, t) {
  Nt(t, !0);
  let a = ie(t, "account", 3, null), r = ie(t, "busy", 3, !1), s = ie(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ Q(Ht(o?.name ?? "")), i = /* @__PURE__ */ Q(Ht(o?.people.filter((Z) => t.people.some((we) => we.id === Z)) ?? [])), c = /* @__PURE__ */ Q(Ht(o?.unsure ?? !1)), u = /* @__PURE__ */ Q(Ht(o ? "" : bc())), d = /* @__PURE__ */ Q(
    null
    // how many photographs that is: `{sure, all}`
  );
  const g = /* @__PURE__ */ U(() => e(i).join(",")), h = /* @__PURE__ */ U(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ U(() => er(e(l)) && e(i).length && !e(h) && (o || e(u))), x = (Z) => `${ft(Z)} ${Z === 1 ? "photo" : "photos"}`;
  Tt(() => {
    const Z = e(g);
    if (p(d, null), !Z) return;
    let we = !0;
    return qt.accountPhotos(Z).then(
      (ue) => we && p(d, ue),
      () => {
      }
      // the number is only not shown
    ), () => we = !1;
  });
  const b = (Z) => p(
    i,
    e(i).includes(Z) ? e(i).filter((we) => we !== Z) : [...e(i), Z],
    !0
  );
  function m(Z) {
    Z.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: er(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var y = vg(), M = f(y), E = v(f(M), 2);
  hl(E, !o);
  var z = v(M, 2), I = v(f(z), 2);
  kt(I, 21, () => t.people, (Z) => Z.id, (Z, we) => {
    const ue = /* @__PURE__ */ U(() => e(i).includes(e(we).id));
    var _e = ug();
    let Xe;
    var $e = f(_e), Oe = v($e), Ae = f(Oe);
    N(
      (Qe) => {
        ve(_e, "aria-pressed", e(ue)), Xe = Ke(_e, 1, "svelte-1wjmhws", null, Xe, { on: e(ue) }), O($e, e(we).name), O(Ae, Qe);
      },
      [
        () => ft(e(c) ? e(we).all : e(we).sure)
      ]
    ), X("click", _e, () => b(e(we).id)), _(Z, _e);
  });
  var T = v(I, 2), P = f(T), H = v(P, 2), F = f(H), C = v(T, 2), j = f(C);
  {
    var A = (Z) => {
      var we = cn("Choose one or more people. A photo is shown if any of them is in it.");
      _(Z, we);
    }, B = (Z) => {
      var we = dg(), ue = qe(we), _e = v(ue);
      N(
        (Xe) => {
          O(ue, `They will see ${Xe ?? ""}. `), ve(_e, "href", `/?person=${e(g) ?? ""}`);
        },
        [
          () => x(e(c) ? e(d).all : e(d).sure)
        ]
      ), _(Z, we);
    }, D = (Z) => {
      var we = cn(" ");
      _(Z, we);
    };
    W(j, (Z) => {
      e(i).length ? e(d) ? Z(B, 1) : Z(D, -1) : Z(A);
    });
  }
  var $ = v(z, 2), ae = f($), J = f(ae), te = v(ae, 2), fe = f(te), Y = v(fe, 2), K = v($, 2);
  let ee;
  var V = f(K), be = v(K, 2);
  {
    var he = (Z) => {
      var we = fg(), ue = f(we);
      N(() => O(ue, s())), _(Z, we);
    };
    W(be, (Z) => {
      s() && Z(he);
    });
  }
  var le = v(be, 2), de = f(le), pe = f(de), ze = v(de, 2);
  N(
    (Z) => {
      O(F, `Include matches that are less sure${Z ?? ""} `), O(J, o ? "New password" : "Password"), ve(fe, "placeholder", o ? "Unchanged" : ""), ee = Ke(K, 1, "svelte-1wjmhws", null, ee, { failed: e(h) }), O(V, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), de.disabled = !e(w) || r(), O(pe, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Pt("submit", y, m), ms(E, () => e(l), (Z) => p(l, Z)), ih(P, () => e(c), (Z) => p(c, Z)), ms(fe, () => e(u), (Z) => p(u, Z)), X("click", Y, () => p(u, bc(), !0)), X("click", ze, function(...Z) {
    t.oncancel?.apply(this, Z);
  }), _(n, y), It();
}
Bt(["click"]);
var hg = /* @__PURE__ */ S('<p class="ended svelte-9lrgvc"> </p>'), gg = /* @__PURE__ */ S('<div role="status"><!></div>'), pg = /* @__PURE__ */ S('<p class="failed svelte-9lrgvc" role="alert"> </p>'), mg = /* @__PURE__ */ S('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To see what they see, press View beside their name. There is no need to sign in as them, which would remove the photos kept on this device.</p></section>'), _g = /* @__PURE__ */ S('<p class="svelte-9lrgvc">Loading…</p>'), wg = /* @__PURE__ */ S('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), bg = /* @__PURE__ */ S("<button>New account</button>"), yg = /* @__PURE__ */ S('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!>', 1), kg = /* @__PURE__ */ S('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>View</button> <button>Change</button> <button>Remove</button></div> <!> <!>', 1), xg = /* @__PURE__ */ S('<li class="svelte-9lrgvc"><!></li>'), Sg = /* @__PURE__ */ S(
  `<!> <ul class="svelte-9lrgvc"><li class="svelte-9lrgvc"><div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc">You</strong><span class="svelte-9lrgvc">All your photos</span></div></div> <!> <!></li> <!></ul> <p class="after svelte-9lrgvc">A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.</p>`,
  1
), Mg = /* @__PURE__ */ S('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Eg(n, t) {
  Nt(t, !0);
  const a = (A, B = Jt) => {
    var D = gg(), $ = f(D);
    {
      var ae = (J) => {
        var te = hg(), fe = f(te);
        N(() => O(fe, e(u).said)), _(J, te);
      };
      W($, (J) => {
        e(u)?.id === B() && J(ae);
      });
    }
    _(A, D);
  };
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(""), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(null);
  const d = (A) => `${ft(A)} ${A === 1 ? "photo" : "photos"}`, g = location.origin;
  kn(async () => {
    try {
      p(r, await qt.accounts());
    } catch (A) {
      p(s, kc(A, 0), !0);
    }
  });
  async function h(A) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      return p(r, await qt.account(A)), !0;
    } catch (B) {
      return p(s, kc(B, e(r).shortest), !0), !1;
    } finally {
      p(o, !1);
    }
  }
  async function w(A) {
    await h({ action: "save", ...A }) && (p(l, null), p(c, !1), p(i, A.password ? { name: A.name, password: A.password } : null), scrollTo(0, 0));
  }
  function x(A) {
    p(s, ""), p(u, null), p(i, null), p(l, A, !0);
  }
  async function b(A) {
    confirm(`Remove ${A.name}? They are signed out and their password stops working.`) && (p(i, null), p(u, null), await h({ action: "remove", id: A.id }));
  }
  async function m(A, B) {
    if (p(u, null), !await h({
      action: "sign-out",
      ...B ? { session: B.id } : A && { id: A.id }
    })) return;
    const D = B ? B.device || "The device" : A ? `${A.name}, on every device,` : "Every other device", $ = A ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    p(u, { id: A?.id ?? "", said: `${D} is signed out. ${$}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(eg(g, e(i).password)), p(c, !0);
    } catch {
      p(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var M = Mg(), E = qe(M);
  Ro(E, { title: "Accounts" });
  var z = v(E, 2), I = f(z);
  {
    var T = (A) => {
      var B = pg(), D = f(B);
      N(() => O(D, e(s))), _(A, B);
    };
    W(I, (A) => {
      e(s) && !e(l) && A(T);
    });
  }
  var P = v(I, 2);
  {
    var H = (A) => {
      var B = mg(), D = f(B), $ = f(D), ae = v(D, 4), J = v(f(ae), 2), te = f(J), fe = v(J, 4), Y = f(fe), K = v(ae, 2), ee = f(K), V = f(ee), be = v(ee, 2);
      N(() => {
        O($, `${e(i).name ?? ""} can sign in now`), O(te, g), O(Y, e(i).password), O(V, e(c) ? "Copied" : "Copy both");
      }), X("click", ee, y), X("click", be, () => p(i, null)), _(A, B);
    };
    W(P, (A) => {
      e(i) && A(H);
    });
  }
  var F = v(P, 2);
  {
    var C = (A) => {
      var B = aa(), D = qe(B);
      {
        var $ = (ae) => {
          var J = _g();
          _(ae, J);
        };
        W(D, (ae) => {
          e(s) || ae($);
        });
      }
      _(A, B);
    }, j = (A) => {
      var B = Sg(), D = qe(B);
      {
        var $ = (ee) => {
          var V = wg();
          _(ee, V);
        }, ae = (ee) => {
          var V = yg(), be = qe(V), he = v(f(be), 2);
          {
            var le = (ze) => {
              var Z = bg();
              X("click", Z, () => x("new")), _(ze, Z);
            };
            W(he, (ze) => {
              e(l) !== "new" && ze(le);
            });
          }
          var de = v(be, 4);
          {
            var pe = (ze) => {
              Ec(ze, {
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
                oncancel: () => p(l, null)
              });
            };
            W(de, (ze) => {
              e(l) === "new" && ze(pe);
            });
          }
          _(ee, V);
        };
        W(D, (ee) => {
          e(r).people.length ? ee(ae, -1) : ee($);
        });
      }
      var J = v(D, 2), te = f(J), fe = v(f(te), 2);
      xc(fe, {
        get devices() {
          return e(r).devices;
        },
        get busy() {
          return e(o);
        },
        onend: (ee) => m(null, ee),
        onendall: () => m(null, null)
      });
      var Y = v(fe, 2);
      a(Y, () => "");
      var K = v(te, 2);
      kt(K, 17, () => e(r).accounts, (ee) => ee.id, (ee, V) => {
        var be = xg(), he = f(be);
        {
          var le = (pe) => {
            Ec(pe, {
              get account() {
                return e(V);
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
              oncancel: () => p(l, null)
            });
          }, de = (pe) => {
            var ze = kg(), Z = qe(ze), we = f(Z), ue = f(we), _e = f(ue), Xe = v(ue, 2), $e = f(Xe), Oe = v(we, 2), Ae = v(Oe, 2), Qe = v(Ae, 2), Ee = v(Z, 2);
            xc(Ee, {
              get devices() {
                return e(V).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (tt) => m(e(V), tt),
              onendall: () => m(e(V), null)
            });
            var Ge = v(Ee, 2);
            a(Ge, () => e(V).id), N(
              (tt, gt) => {
                O(_e, e(V).name), O($e, `${tt ?? ""} · ${gt ?? ""}`), Ae.disabled = e(o), Qe.disabled = e(o);
              },
              [
                () => Qh(e(V).people, e(r).people) || "Nobody who is still named",
                () => d(e(V).photos)
              ]
            ), X("click", Oe, () => location.assign(`/as/${e(V).id}/`)), X("click", Ae, () => x(e(V).id)), X("click", Qe, () => b(e(V))), _(pe, ze);
          };
          W(he, (pe) => {
            e(l) === e(V).id ? pe(le) : pe(de, -1);
          });
        }
        _(ee, be);
      }), _(A, B);
    };
    W(F, (A) => {
      e(r) === null ? A(C) : A(j, -1);
    });
  }
  _(n, M), It();
}
Bt(["click"]);
const [Tg, Ag] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function wr(n, t = "long") {
  return (t === "long" ? Tg : Ag).format(ml(n));
}
const Rg = new Intl.DateTimeFormat(void 0, { month: "long" }), ji = new Intl.DateTimeFormat(void 0, { month: "short" }), Pg = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Rd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function ml(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function zg(n) {
  return n ? { name: ji.format(ml(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Og(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = ml(n);
  return {
    month: ji.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Rd.format(a)
  };
}
function Lg(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = ml(n), s = n.slice(0, 4), o = Pg.format(r), l = Rd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Rg : ji).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Fi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Pd = "photos.days";
function Cg() {
  const n = localStorage.getItem(Pd);
  return Fi.some(({ value: t }) => t === n) ? n : "above";
}
function Ng(n) {
  return localStorage.setItem(Pd, n), n;
}
async function ur(n, t) {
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
const Tc = 2e3, Pa = {
  status: () => ur(""),
  drives: () => ur("/drives"),
  shots: () => ur("/shots"),
  pick: () => ur("/pick", {}),
  scan: (n) => ur("/scan", n === void 0 ? {} : { source: n }),
  add: () => ur("/add", {}),
  stop: () => ur("/stop", {}),
  drop: () => ur("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += Tc)
      await ur("/choose", { [n]: t.slice(a, a + Tc) });
  }
}, ii = (n) => `/api/import/t/${n.s}.webp`, Ig = (n) => `/api/import/p/${n.s}.webp`, Dg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, nl = (n) => Dg[n.hint], zd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", ci = (n) => n ? wr(n) : "No reliable date";
function jg(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function _l(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ui = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, di = (n, t) => [n && ui(n, "photo"), t && ui(t, "video")].filter(Boolean).join(" and ");
var Fg = /* @__PURE__ */ S('<h2 class="svelte-6fjrsh"> </h2>'), Bg = /* @__PURE__ */ S("<section><!> <!></section>");
function Bi(n, t) {
  let a = ie(t, "title", 3, ""), r = ie(t, "middle", 3, !1);
  var s = Bg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Fg(), g = f(d);
      N(() => O(g, a())), _(u, d);
    };
    W(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  Ao(c, () => t.children), On(s, (u) => Ln?.(u)), N(() => o = Ke(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
}
var Hg = /* @__PURE__ */ S('<span class="where svelte-7wjaef"> </span>'), qg = /* @__PURE__ */ ea('<path d="m15 25 6.5 6.5L34 18"></path>'), Ug = /* @__PURE__ */ ea('<path d="M24 14v13M24 33.5v.1"></path>'), Wg = /* @__PURE__ */ S(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Yg = /* @__PURE__ */ S(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Kg = /* @__PURE__ */ S('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Gg = /* @__PURE__ */ S('<li class="dim svelte-7wjaef"> </li>'), Vg = /* @__PURE__ */ S('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Xg = /* @__PURE__ */ S('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Jg = /* @__PURE__ */ S('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Zg(n, t) {
  Nt(t, !0);
  const a = (i) => {
    var c = Hg(), u = f(c);
    N(
      (d) => {
        ve(c, "title", t.batch.source), O(u, d);
      },
      [() => _l(t.batch.source)]
    ), _(i, c);
  }, r = /* @__PURE__ */ U(() => t.batch.summary), s = /* @__PURE__ */ U(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ U(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ U(() => [
    [
      "Added",
      di(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Qn(e(r).bytes)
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
  Bi(n, {
    middle: !0,
    children: (i, c) => {
      var u = Jg(), d = qe(u);
      let g;
      var h = v(f(d));
      {
        var w = (H) => {
          var F = qg();
          _(H, F);
        }, x = (H) => {
          var F = Ug();
          _(H, F);
        };
        W(h, (H) => {
          e(r).complete ? H(w) : H(x, -1);
        });
      }
      var b = v(d, 2);
      {
        var m = (H) => {
          var F = Wg(), C = v(qe(F), 2), j = v(f(C));
          a(j), _(H, F);
        }, y = (H) => {
          var F = Yg(), C = v(qe(F), 2), j = f(C);
          a(j), _(H, F);
        }, M = (H) => {
          var F = Vg(), C = v(qe(F), 2), j = f(C), A = v(j);
          a(A);
          var B = v(A), D = v(C, 2), $ = f(D);
          kt($, 17, () => e(r).problems, (te) => te.name + te.why, (te, fe) => {
            var Y = Kg(), K = f(Y), ee = f(K), V = v(K, 2), be = f(V);
            N(() => {
              O(ee, e(fe).name), O(be, e(fe).why);
            }), _(te, Y);
          });
          var ae = v($, 2);
          {
            var J = (te) => {
              var fe = Gg(), Y = f(fe);
              N((K) => O(Y, `and ${K ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), _(te, fe);
            };
            W(ae, (te) => {
              e(r).problem_count > e(r).problems.length && te(J);
            });
          }
          N(
            (te) => {
              O(j, `${te ?? ""} in `), O(B, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ui(e(r).problem_count, "file")]
          ), _(H, F);
        };
        W(b, (H) => {
          e(r).complete ? H(m) : e(r).checked ? H(M, -1) : H(y, 1);
        });
      }
      var E = v(b, 2);
      kt(E, 21, () => e(l), ([H, F]) => H, (H, F) => {
        var C = /* @__PURE__ */ U(() => ds(e(F), 2));
        let j = () => e(C)[0], A = () => e(C)[1];
        var B = Xg(), D = f(B), $ = f(D), ae = v(D), J = f(ae);
        N(() => {
          O($, j()), O(J, A());
        }), _(H, B);
      });
      var z = v(E, 2), I = f(z), T = v(I, 2), P = f(T);
      N(() => {
        g = Ke(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), O(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", I, function(...H) {
        t.onread?.apply(this, H);
      }), X("click", T, () => {
        t.onread(), location.assign("/");
      }), _(i, u);
    },
    $$slots: { default: !0 }
  }), It();
}
Bt(["click"]);
const na = (
  /** @type {any} */
  globalThis.photosApp ?? null
), os = [];
na && addEventListener("photosback", () => {
  const n = os.pop();
  na.over(os.length), n?.();
});
function Qg(n) {
  const t = () => n();
  return os.push(t), na.over(os.length), () => {
    const a = os.indexOf(t);
    a < 0 || (os.splice(a, 1), na.over(os.length));
  };
}
function _s(n) {
  if (na) return Qg(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const $g = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function wl(n) {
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
  const o = ao(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = $g[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ao(d)[ao(d).indexOf(t) + u];
    else if (d) {
      const g = ao(d);
      i = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const g = [...a.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], w = h ? ao(h) : [];
      i = w.find((x) => x.dataset.current === "true") ?? w[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function ao(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function al(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function qs(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var ep = /* @__PURE__ */ S('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), tp = /* @__PURE__ */ S('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Hi(n, t) {
  Nt(t, !0);
  let a = ie(t, "items", 19, () => []), r = ie(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Q(null), o = /* @__PURE__ */ Q(0), l = /* @__PURE__ */ Q(0);
  Tt(() => {
    p(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), p(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), kn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), kn(() => _s(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = tp();
  Pt("pointerdown", pn, (d) => e(s) && !e(s).contains(d.target) && r()()), Pt("scroll", pn, () => r()()), Pt("blur", pn, () => r()()), Pt("keydown", pn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  kt(c, 21, a, (d) => d.label, (d, g) => {
    var h = ep(), w = f(h), x = f(w);
    N(() => O(x, e(g).label)), X("click", h, () => i(e(g))), _(d, h);
  }), Bn(c, (d) => p(s, d), () => e(s)), On(c, (d) => Ln?.(d)), N(() => u = Zt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", c, function(...d) {
    wl?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), Sa(1, c, () => al, () => ({ duration: 140 })), Sa(2, c, () => al, () => ({ duration: 90 })), _(n, c), It();
}
Bt(["keydown", "contextmenu", "click"]);
var np = /* @__PURE__ */ S('<button class="menu svelte-boz1c"> </button>'), ap = /* @__PURE__ */ S('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function zl(n, t) {
  Nt(t, !0);
  let a = ie(t, "no", 3, "Keep reviewing"), r = ie(t, "lasting", 3, !1), s = /* @__PURE__ */ Q(void 0);
  Tt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = ap(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  Ao(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (m) => {
      var y = np(), M = f(y);
      N(() => O(M, a())), X("click", y, function(...E) {
        t.onno?.apply(this, E);
      }), _(m, y);
    };
    W(g, (m) => {
      a() && m(h);
    });
  }
  var w = v(g, 2);
  let x;
  var b = f(w);
  On(o, (m) => Ln?.(m)), Bn(o, (m) => p(s, m), () => e(s)), N(() => {
    ve(o, "aria-label", t.title), O(c, t.title), x = Ke(w, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), O(b, t.yes);
  }), Pt("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), X("click", o, (m) => m.target === e(s) && t.onno()), X("keydown", o, (m) => m.stopPropagation()), X("click", w, function(...m) {
    t.onyes?.apply(this, m);
  }), _(n, o), It();
}
Bt(["click", "keydown"]);
const es = 236, rp = 300, Ps = 6, Wo = 8, fi = 12, sp = 42, Ac = 58, Od = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function Ld(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: zd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function op(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Rc(a, s, r, t)), s = [];
  }, l = Ld(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: Ac, indices: u }), r += Ac;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (ts([g], t) < es * 0.8) {
        o();
        const x = [[]];
        for (const m of d.items)
          ts([{ unit: d, items: x.at(-1) }], t) <= es && x.push([]), x.at(-1).push(m);
        const b = ts([{ unit: d, items: x[0] }], t);
        x.forEach((m, y) => {
          const M = y === x.length - 1;
          r = Rc(a, [{ unit: d, items: m, first: !y, last: M }], r, t, b);
        });
        continue;
      }
      const h = ts(s, t), w = ts([...s, g], t);
      s.length && w < es && es / w > h / es && o(), s.push(g), ts(s, t) <= es && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Cs = (n) => n.unit.items.length > 1;
function Cd(n, t) {
  return Cs(n) || Cs(t) ? fi : Ps;
}
function ts(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ps * (s.items.length - 1) + (Cs(s) ? Wo * 2 : 0), o && (a -= Cd(n[o - 1], s));
    for (const l of s.items) r += Od(l);
  }), r ? a / r : 1 / 0;
}
function Rc(n, t, a, r, s = 0) {
  const o = ts(t, r), l = s ? Math.min(o, s) : o <= rp ? o : es, i = Math.round(l), c = t.some(Cs), { first: u, last: d } = t[0], g = c && u ? sp : 0, h = d ? Wo : Ps;
  c && n.at(-1)?.panels?.length === 0 && (a += fi - Ps);
  const w = [], x = [];
  let b = 0;
  t.forEach((y, M) => {
    M && (b += Cd(t[M - 1], y));
    const E = Math.round(b);
    if (Cs(y) && (b += Wo), y.items.forEach((z, I) => {
      I && (b += Ps);
      const T = Math.round(b);
      b += Od(z) * l, w.push({ index: z.index, twin: z.twin, x: T, y: g, w: Math.round(b) - T, h: i });
    }), Cs(y)) {
      b += Wo;
      const { g: z, size: I } = y.unit, T = s ? r : Math.round(b) - E;
      x.push({ g: z, size: I, x: E, w: T, h: g + i + h, label: u, last: d });
    }
  });
  const m = g + i + (c ? h : 0);
  return n.push({ top: a, height: m, tiles: w, panels: x }), a + m + (c ? d ? fi : 0 : Ps);
}
function lp(n, t, a) {
  const r = n.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === t) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = r[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function ip(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Ol(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Yo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Nd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const cp = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Pc(n, t, a, r = Nd(t)) {
  const s = t.filter((l) => Yo[n].has(l, r, a)), o = Ld(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function up(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function qi(n) {
  try {
    const t = Uint8Array.from(atob(n), (A) => A.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), w = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, b = 0;
    const m = (A, B, D) => {
      const $ = [];
      for (let ae = 0; ae < B; ae++)
        for (let J = ae ? 0 : 1; J * B < A * (B - ae); J++) {
          const te = t[x + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          $.push((te / 7.5 - 1) * D);
        }
      return $;
    }, y = m(h, w, i), M = m(3, 3, u * 1.25), E = m(3, 3, d * 1.25), z = h / w, I = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), T = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), P = document.createElement("canvas");
    P.width = I, P.height = T;
    const H = P.getContext("2d", { willReadFrequently: !0 }), F = H.createImageData(I, T), C = [], j = [];
    for (let A = 0, B = 0; A < T; A++)
      for (let D = 0; D < I; D++, B += 4) {
        let $ = s, ae = o, J = l;
        for (let K = 0; K < h; K++) C[K] = Math.cos(Math.PI / I * (D + 0.5) * K);
        for (let K = 0; K < w; K++) j[K] = Math.cos(Math.PI / T * (A + 0.5) * K);
        for (let K = 0, ee = 0; K < w; K++)
          for (let V = K ? 0 : 1; V * w < h * (w - K); V++, ee++)
            $ += y[ee] * C[V] * j[K] * 2;
        for (let K = 0, ee = 0; K < 3; K++)
          for (let V = K ? 0 : 1; V < 3 - K; V++, ee++) {
            const be = C[V] * j[K] * 2;
            ae += M[ee] * be, J += E[ee] * be;
          }
        const te = $ - 2 / 3 * ae, fe = (3 * $ - te + J) / 2, Y = fe - J;
        F.data[B] = Math.max(0, Math.min(255, Math.round(255 * fe))), F.data[B + 1] = Math.max(0, Math.min(255, Math.round(255 * Y))), F.data[B + 2] = Math.max(0, Math.min(255, Math.round(255 * te))), F.data[B + 3] = 255;
      }
    return H.putImageData(F, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var dp = /* @__PURE__ */ S("<span> </span>"), fp = /* @__PURE__ */ S('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), vp = /* @__PURE__ */ S('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function hp(n, t) {
  Nt(t, !0);
  const a = /* @__PURE__ */ U(() => [
    t.best && "Best",
    nl(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = vp();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  kt(c, 20, () => e(a), (w) => w, (w, x) => {
    var b = dp();
    let m;
    var y = f(b);
    N(
      (M) => {
        m = Ke(b, 1, "svelte-1q5l86f", null, m, M), O(y, x);
      },
      [
        () => ({ best: x === "Best", hint: x === nl(t.shot) })
      ]
    ), _(w, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (w) => {
      var x = cn("Discard");
      _(w, x);
    }, h = (w) => {
      var x = fp(), b = qe(x), m = f(b);
      N(() => O(m, t.shot.old ? "Turned down before" : "Discarded")), _(w, x);
    };
    W(d, (w) => {
      t.kept ? w(g) : w(h, -1);
    });
  }
  N(
    (w, x) => {
      s = Ke(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Zt(r, "", o, w), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", x), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${qi(t.shot.th)})` : null
      }),
      () => ii(t.shot)
    ]
  ), X("contextmenu", r, function(...w) {
    t.onmenu?.apply(this, w);
  }), X("click", l, function(...w) {
    t.onopen?.apply(this, w);
  }), X("click", u, function(...w) {
    t.onflip?.apply(this, w);
  }), _(n, r), It();
}
Bt(["contextmenu", "click"]);
var gp = /* @__PURE__ */ S('<span class="hint svelte-nogjv9"> </span>'), pp = /* @__PURE__ */ S('<img alt="" decoding="sync" draggable="false"/>'), mp = /* @__PURE__ */ S('<figcaption class="svelte-nogjv9">New</figcaption>'), _p = /* @__PURE__ */ S('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), wp = /* @__PURE__ */ S('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), bp = /* @__PURE__ */ S('<span class="best svelte-nogjv9">Best</span> ', 1), yp = /* @__PURE__ */ S('<span class="which svelte-nogjv9"><!> alike</span>'), kp = /* @__PURE__ */ S('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), xp = /* @__PURE__ */ S('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Sp(n, t) {
  Nt(t, !0);
  const a = 15, r = /* @__PURE__ */ U(() => t.members[t.index]), s = /* @__PURE__ */ U(() => e(r).twin ?? t.group.find((ue) => ue.twin)?.twin), o = /* @__PURE__ */ U(() => {
    const ue = t.members.findIndex((Oe) => Oe.g === e(r).g), _e = t.members.filter((Oe) => Oe.g === e(r).g).length, Xe = _e > a ? t.index : ue + Math.floor((_e - 1) / 2), $e = Math.max(0, Math.min(Xe - Math.floor(a / 2), t.members.length - a));
    return t.members.slice($e, $e + a).map((Oe, Ae) => ({ item: Oe, at: $e + Ae }));
  }), l = /* @__PURE__ */ U(() => t.members.map((ue, _e) => ({ item: ue, at: _e })).filter(({ item: ue, at: _e }) => Math.abs(_e - t.index) < 2 || ue.g === e(r).g && Math.abs(_e - t.index) < 12));
  let i = /* @__PURE__ */ Q(0), c = /* @__PURE__ */ Q(0);
  function u(ue) {
    if (!ue.w || !ue.h) return { w: e(i), h: e(c) };
    const _e = Math.min(e(i) / ue.w, e(c) / ue.h);
    return { w: Math.round(ue.w * _e), h: Math.round(ue.h * _e) };
  }
  let d = /* @__PURE__ */ Q(null);
  Tt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ Q(null);
  Tt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = xp(), w = f(h), x = f(w), b = f(x), m = v(x, 2), y = f(m), M = v(m, 2);
  {
    var E = (ue) => {
      var _e = gp(), Xe = f(_e);
      N(($e) => O(Xe, $e), [() => nl(e(r))]), _(ue, _e);
    }, z = /* @__PURE__ */ U(() => nl(e(r)));
    W(M, (ue) => {
      e(z) && ue(E);
    });
  }
  var I = v(M, 4), T = f(I), P = v(I, 2);
  On(P, (ue) => Ln?.(ue));
  var H = v(w, 2), F = f(H);
  On(F, (ue) => Ln?.(ue));
  var C = v(F, 2);
  let j;
  var A = f(C);
  kt(A, 21, () => e(l), ({ item: ue, at: _e }) => ue.s, (ue, _e) => {
    let Xe = () => e(_e).item, $e = () => e(_e).at;
    const Oe = /* @__PURE__ */ U(() => u(Xe()));
    var Ae = pp();
    let Qe, Ee;
    N(
      (Ge, tt) => {
        ve(Ae, "src", Ge), Qe = Ke(Ae, 1, "svelte-nogjv9", null, Qe, { now: $e() === t.index }), Ee = Zt(Ae, "", Ee, tt);
      },
      [
        () => Ig(Xe()),
        () => ({
          width: `${e(Oe).w ?? ""}px`,
          height: `${e(Oe).h ?? ""}px`,
          "background-image": `url(${ii(Xe()) ?? ""})`
        })
      ]
    ), _(ue, Ae);
  });
  var B = v(A, 2);
  {
    var D = (ue) => {
      var _e = mp();
      _(ue, _e);
    };
    W(B, (ue) => {
      e(s) && ue(D);
    });
  }
  var $ = v(C, 2);
  {
    var ae = (ue) => {
      const _e = /* @__PURE__ */ U(() => u(e(s)));
      var Xe = _p(), $e = f(Xe), Oe = f($e);
      let Ae;
      var Qe = v($e, 2), Ee = f(Qe);
      N(
        (Ge) => {
          ve(Oe, "src", `/d/${e(s).s ?? ""}.webp?now`), Ae = Zt(Oe, "", Ae, {
            width: `${e(_e).w ?? ""}px`,
            height: `${e(_e).h ?? ""}px`
          }), O(Ee, `Already in your library${Ge ?? ""}`);
        },
        [
          () => e(s).t ? `, ${ci(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(ue, Xe);
    };
    W($, (ue) => {
      e(s) && ue(ae);
    });
  }
  var J = v($, 2);
  On(J, (ue) => Ln?.(ue));
  var te = v(H, 2), fe = f(te);
  kt(fe, 21, () => e(o), ({ item: ue, at: _e }) => ue.s, (ue, _e) => {
    let Xe = () => e(_e).item, $e = () => e(_e).at;
    var Oe = wp();
    let Ae;
    var Qe = f(Oe);
    N(
      (Ee) => {
        Ae = Ke(Oe, 1, "small svelte-nogjv9", null, Ae, {
          now: $e() === t.index,
          out: !t.kept[Xe().s],
          linked: $e() > 0 && t.members[$e() - 1].g === Xe().g
        }), ve(Oe, "aria-label", Xe().files[0]), ve(Qe, "src", Ee);
      },
      [() => ii(Xe())]
    ), X("click", Oe, () => t.ongo($e() - t.index)), _(ue, Oe);
  }), Bn(fe, (ue) => p(g, ue), () => e(g));
  var Y = v(fe, 2), K = f(Y);
  {
    var ee = (ue) => {
      var _e = yp(), Xe = f(_e);
      {
        var $e = (Ae) => {
          var Qe = bp(), Ee = v(qe(Qe));
          N(() => O(Ee, ` of ${t.group.length ?? ""}`)), _(Ae, Qe);
        }, Oe = (Ae) => {
          var Qe = cn();
          N((Ee) => O(Qe, `${Ee ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), _(Ae, Qe);
        };
        W(Xe, (Ae) => {
          t.best ? Ae($e) : Ae(Oe, -1);
        });
      }
      _(ue, _e);
    };
    W(K, (ue) => {
      t.group.length > 1 && ue(ee);
    });
  }
  var V = v(K, 2);
  let be;
  var he = f(V), le = v(V, 2), de = f(le), pe = v(de), ze = f(pe), Z = v(le, 2);
  {
    var we = (ue) => {
      var _e = kp();
      X("click", _e, function(...Xe) {
        t.onbest?.apply(this, Xe);
      }), _(ue, _e);
    };
    W(Z, (ue) => {
      t.group.length > 1 && ue(we);
    });
  }
  On(Y, (ue) => Ln?.(ue)), Bn(h, (ue) => p(d, ue), () => e(d)), N(
    (ue, _e, Xe, $e) => {
      ve(h, "aria-label", e(r).files[0]), O(b, ue), O(y, `${_e ?? ""}${Xe ?? ""} · ${$e ?? ""}`), O(T, `${t.index + 1} of ${t.members.length ?? ""}`), F.disabled = t.index === 0, j = Ke(C, 1, "svelte-nogjv9", null, j, { out: !t.kept[e(r).s] }), J.disabled = t.index === t.members.length - 1, be = Ke(V, 1, "state svelte-nogjv9", null, be, { gone: !t.kept[e(r).s] }), O(he, t.kept[e(r).s] ? "Keeping" : "Discarded"), O(de, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), O(ze, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ci(zd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Qn(e(r).bytes)
    ]
  ), Pt("cancel", h, (ue) => {
    ue.preventDefault(), t.onclose();
  }), Pt("wheel", h, (ue) => ue.preventDefault()), X("click", P, function(...ue) {
    t.onclose?.apply(this, ue);
  }), X("click", F, () => t.ongo(-1)), jr(A, "clientWidth", (ue) => p(i, ue)), jr(A, "clientHeight", (ue) => p(c, ue)), X("click", J, () => t.ongo(1)), X("click", le, function(...ue) {
    t.onflip?.apply(this, ue);
  }), _(n, h), It();
}
Bt(["click"]);
var Mp = /* @__PURE__ */ S('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Ep = /* @__PURE__ */ S('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Tp = /* @__PURE__ */ S('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Ap = /* @__PURE__ */ S("<div><!></div>"), Rp = /* @__PURE__ */ S('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Pp = /* @__PURE__ */ S('<div class="row svelte-1bn1j5r"><!> <!></div>'), zp = /* @__PURE__ */ S('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Op = /* @__PURE__ */ S('<p class="empty svelte-1bn1j5r"> </p>'), Lp = /* @__PURE__ */ S('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Cp = /* @__PURE__ */ S('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), zc = /* @__PURE__ */ S("<li> </li>"), Np = /* @__PURE__ */ S('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Ip = /* @__PURE__ */ S("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Dp = /* @__PURE__ */ S('<kbd class="svelte-1bn1j5r"> </kbd>'), jp = /* @__PURE__ */ S('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Fp = /* @__PURE__ */ S('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Bp = /* @__PURE__ */ S('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Hp(n, t) {
  Nt(t, !0);
  let a = ie(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Q([]), o = /* @__PURE__ */ Q(Ht({})), l = /* @__PURE__ */ Q(!1), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q("all"), u = /* @__PURE__ */ Q([]), d = /* @__PURE__ */ Q(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ Q(
    !1
    // drawn round it once a key has been used
  ), h = !1, w = /* @__PURE__ */ Q(!1), x = /* @__PURE__ */ Q(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ Q([]), m = /* @__PURE__ */ Q(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ Q(0), M = /* @__PURE__ */ Q(0), E = /* @__PURE__ */ Q(800), z = /* @__PURE__ */ Q(56);
  const I = /* @__PURE__ */ U(() => Nd(e(s))), T = /* @__PURE__ */ U(() => new Set([...e(I).values()].filter((se) => se.length > 1).map((se) => Ol(se).s))), P = /* @__PURE__ */ U(() => op(e(u), e(y))), H = /* @__PURE__ */ U(() => e(P).rows.filter((se) => se.top + se.height > e(M) - r && se.top < e(M) + e(E) + r)), F = /* @__PURE__ */ U(() => {
    const se = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const re of e(s))
      e(o)[re.s] ? (se.keeping += 1, se.bytes += re.bytes, re.k === "video" && (se.videos += 1)) : re.old || (se.discarding += 1);
    return se;
  }), C = /* @__PURE__ */ U(() => di(e(F).keeping - e(F).videos, e(F).videos)), j = /* @__PURE__ */ U(() => Object.keys(Yo).map((se) => [
    se,
    e(s).reduce((re, Re) => re + (Yo[se].has(Re, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function A() {
    try {
      p(s, cp((await Pa.shots()).shots)), p(o, Object.fromEntries(e(s).map((se) => [se.s, se.keep])), !0), e(l) ? p(u, Pc(e(c), e(s), e(o))) : await ae(D.view ?? e(c)), p(l, !0);
    } catch (se) {
      p(i, se.message, !0);
    }
  }
  const B = "photos.import.places";
  let D = {};
  const $ = () => {
    e(l) && (D = {
      ...D,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(B, JSON.stringify(D)));
  };
  kn(() => {
    const se = JSON.parse(sessionStorage.getItem(B) ?? "{}");
    se.of === t.batch.created_at && (D = se), A();
  });
  async function ae(se) {
    $();
    const re = se === e(c) && e(l) ? 0 : D[se] ?? 0;
    p(c, se, !0), p(u, Pc(se, e(s), e(o), e(I))), p(d, 0), p(g, h = !1, !0), await Sr(), scrollTo(0, re);
  }
  let J = Promise.resolve();
  function te(se) {
    for (const [re, Re] of se) e(o)[re] = Re;
    J = J.then(async () => {
      try {
        for (const re of [!0, !1]) {
          const Re = se.filter((De) => De[1] === re).map((De) => De[0]);
          Re.length && await Pa.choose(re ? "keep" : "discard", Re);
        }
        p(i, "");
      } catch (re) {
        await A(), p(i, `That was not saved. ${re.message}`);
      }
    });
  }
  function fe(se) {
    const re = se.filter(([Re, De]) => e(o)[Re.s] !== De).map(([Re, De]) => [Re.s, De]);
    return re.length ? (p(b, [
      ...e(b),
      re.map(([Re, De]) => [Re, !De])
    ]), te(re), !0) : !1;
  }
  function Y() {
    const se = e(b).at(-1);
    if (!se) return;
    p(b, e(b).slice(0, -1)), te(se);
    const re = e(u).findIndex((Re) => Re.s === se[0][0]);
    re >= 0 && he(re);
  }
  const K = (se, re) => fe(e(I).get(se).map((Re) => [Re, re]));
  function ee(se) {
    const re = Ol(e(I).get(se));
    fe(e(I).get(se).map((Re) => [Re, Re === re])), e(w) && e(u).includes(re) && he(e(u).indexOf(re));
  }
  function V(se) {
    p(d, se, !0), h = p(w, !0);
  }
  function be(se) {
    const re = [
      { label: "Open", run: () => V(e(u).indexOf(se)) },
      {
        label: e(o)[se.s] ? "Discard" : "Keep",
        run: () => fe([[se, !e(o)[se.s]]])
      }
    ];
    return e(I).get(se.g).length < 2 ? re : [
      ...re,
      {
        label: "Keep only the best alike",
        run: () => ee(se.g)
      },
      { label: "Keep all alike", run: () => K(se.g, !0) },
      { label: "Discard all alike", run: () => K(se.g, !1) }
    ];
  }
  async function he(se) {
    p(d, Math.min(Math.max(se, 0), e(u).length - 1), !0), p(g, h = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Sr();
    const re = le(e(d));
    if (!re) return;
    const Re = e(z) + 30;
    re.top < scrollY ? scrollTo({ top: re.top - 12 }) : re.top + re.height + Re > scrollY + innerHeight - 90 && scrollTo({ top: re.top + re.height + Re - innerHeight + 90 });
  }
  const le = (se) => e(P).rows.find((re) => re.tiles?.some((Re) => Re.index === se));
  function de() {
    const se = le(e(d)), re = se && se.top + e(z) + 30 - scrollY;
    return h && se && re + se.height > e(z) && re < innerHeight;
  }
  function pe(se) {
    if (!se.movementX && !se.movementY) return;
    const re = se.target.closest("[data-shot]");
    re && (p(d, Number(re.dataset.at), !0), h = !0, p(g, !1));
  }
  function ze(se) {
    if (e(x) || e(m) || !e(u).length || se.altKey || se.metaKey) return;
    const re = se.key.length === 1 ? se.key.toLowerCase() : se.key, Re = e(u)[e(d)];
    if (se.ctrlKey) {
      if (re !== "z") return;
      Y();
    } else if (re === "Escape") p(w, !1);
    else if (re === "?") p(x, "keys");
    else if (re === "u") Y();
    else {
      if ((re === "Enter" || re === " ") && se.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Z.has(re)) {
        if (!e(w) && !de()) he(ue());
        else if (e(w) && (re === "ArrowUp" || re === "ArrowDown"))
          he(ip(e(u), e(d), re === "ArrowDown" ? 1 : -1));
        else if (re.startsWith("Arrow")) he(lp(e(P).rows, e(d), re));
        else if (re === "Enter" || re === " ")
          p(w, !e(w)), p(g, !0);
        else if (re === "a") K(Re.g, !0);
        else if (re === "b") ee(Re.g);
        else if (re === "k") fe([[Re, !0]]);
        else if ((re === "x" || re === "Delete") && se.shiftKey) K(Re.g, !1);
        else if (re === "x" || re === "Delete") {
          const De = e(o)[Re.s];
          fe([[Re, !De]]), De && e(w) && he(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !se.ctrlKey && re.length === 1 && p(g, h, !0), se.preventDefault();
  }
  const Z = /* @__PURE__ */ new Set([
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
  function we(se) {
    const re = se.filter((Re) => e(u)[Re].k === "video").length;
    return di(se.length - re, re);
  }
  function ue() {
    return e(P).rows.find((re) => re.tiles?.some((Re) => Re.index !== void 0) && re.top >= scrollY)?.tiles.find((re) => re.index !== void 0).index ?? 0;
  }
  function _e(se) {
    const re = e(I).get(se.g), Re = re.filter((ct) => e(o)[ct.s]), De = se.size < re.length ? `${se.size} of ${re.length} alike` : `${re.length} alike`;
    return {
      several: re.length > 1,
      says: re.length > 1 ? De : "Like one you have",
      twin: re.length > 1 && re.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Re.length < re.length ? `keeping ${Re.length ? ft(Re.length) : "none"}` : "",
      best: Re.length === 1 && Re[0] === Ol(re),
      all: Re.length === re.length,
      none: !Re.length
    };
  }
  var Xe = Bp();
  Pt("keydown", pn, ze), Pt("pagehide", pn, $);
  var $e = qe(Xe);
  Ro($e, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(se) {
      p(z, se, !0);
    },
    children: (se, re) => {
      var Re = aa(), De = qe(Re);
      kt(De, 17, () => e(j), ([ct, yt]) => ct, (ct, yt) => {
        var Ue = /* @__PURE__ */ U(() => ds(e(yt), 2));
        let Ne = () => e(Ue)[0], ut = () => e(Ue)[1];
        var ht = aa(), St = qe(ht);
        {
          var pt = (ne) => {
            var xe = Mp();
            let Be;
            var at = f(xe), mt = v(at), _t = f(mt);
            N(
              (lt) => {
                Be = Ke(xe, 1, "menu", null, Be, { on: e(c) === Ne() }), ve(xe, "aria-pressed", e(c) === Ne()), O(at, `${Yo[Ne()].label ?? ""} `), O(_t, lt);
              },
              [() => ft(ut())]
            ), X("click", xe, () => ae(Ne())), _(ne, xe);
          };
          W(St, (ne) => {
            (ut() || Ne() === "all" || Ne() === e(c)) && ne(pt);
          });
        }
        _(ct, ht);
      }), _(se, Re);
    },
    $$slots: { default: !0 }
  });
  var Oe = v($e, 2);
  let Ae;
  var Qe = f(Oe);
  let Ee;
  kt(Qe, 21, () => e(H), (se) => se.top, (se, re) => {
    var Re = aa(), De = qe(Re);
    {
      var ct = (Ue) => {
        var Ne = Pp();
        let ut;
        var ht = f(Ne);
        kt(ht, 17, () => e(re).panels, (pt) => pt.x, (pt, ne) => {
          var xe = Ap();
          let Be, at;
          var mt = f(xe);
          {
            var _t = (lt) => {
              const At = /* @__PURE__ */ U(() => _e(e(ne)));
              var je = Tp(), vt = qe(je), Dt = f(vt), Rt = f(Dt), xt = v(Dt, 2);
              {
                var Gt = (Me) => {
                  var et = cn();
                  N((Ye) => O(et, Ye), [
                    () => [e(At).twin, e(At).keeping].filter(Boolean).join(", ")
                  ]), _(Me, et);
                };
                W(xt, (Me) => {
                  e(ne).w > 480 && Me(Gt);
                });
              }
              var an = v(vt, 2);
              {
                var Se = (Me) => {
                  var et = Ep(), Ye = qe(et), Ze = v(Ye, 2), it = v(Ze, 2);
                  N(() => {
                    Ye.disabled = e(At).best, Ze.disabled = e(At).all, it.disabled = e(At).none;
                  }), X("click", Ye, () => ee(e(ne).g)), X("click", Ze, () => K(e(ne).g, !0)), X("click", it, () => K(e(ne).g, !1)), _(Me, et);
                };
                W(an, (Me) => {
                  e(At).several && Me(Se);
                });
              }
              N(() => O(Rt, e(At).says)), _(lt, je);
            };
            W(mt, (lt) => {
              e(ne).label && lt(_t);
            });
          }
          N(() => {
            Be = Ke(xe, 1, "panel svelte-1bn1j5r", null, Be, { first: e(ne).label, last: e(ne).last }), at = Zt(xe, "", at, {
              left: `${e(ne).x ?? ""}px`,
              width: `${e(ne).w ?? ""}px`,
              height: `${e(ne).h ?? ""}px`
            });
          }), _(pt, xe);
        });
        var St = v(ht, 2);
        kt(St, 17, () => e(re).tiles, (pt) => pt.twin ? `twin ${pt.x}` : e(u)[pt.index].s, (pt, ne) => {
          var xe = aa(), Be = qe(xe);
          {
            var at = (_t) => {
              var lt = Rp();
              let At;
              var je = f(lt);
              N(() => {
                At = Zt(lt, "", At, {
                  left: `${e(ne).x ?? ""}px`,
                  top: `${e(ne).y ?? ""}px`,
                  width: `${e(ne).w ?? ""}px`,
                  height: `${e(ne).h ?? ""}px`
                }), ve(je, "src", `/t/${e(ne).twin.s ?? ""}.webp?now`);
              }), _(_t, lt);
            }, mt = (_t) => {
              const lt = /* @__PURE__ */ U(() => e(u)[e(ne).index]);
              {
                let At = /* @__PURE__ */ U(() => e(T).has(e(lt).s)), je = /* @__PURE__ */ U(() => e(g) && e(d) === e(ne).index);
                hp(_t, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e(ne);
                  },
                  get kept() {
                    return e(o)[e(lt).s];
                  },
                  get best() {
                    return e(At);
                  },
                  get focused() {
                    return e(je);
                  },
                  onopen: () => V(e(ne).index),
                  onflip: () => fe([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (vt) => {
                    vt.preventDefault(), p(d, e(ne).index, !0), p(m, { x: vt.clientX, y: vt.clientY, shot: e(lt) });
                  }
                });
              }
            };
            W(Be, (_t) => {
              e(ne).twin ? _t(at) : _t(mt, -1);
            });
          }
          _(pt, xe);
        }), N(() => ut = Zt(Ne, "", ut, {
          top: `${e(re).top ?? ""}px`,
          height: `${e(re).height ?? ""}px`
        })), _(Ue, Ne);
      }, yt = (Ue) => {
        var Ne = zp();
        let ut;
        var ht = f(Ne), St = v(ht), pt = f(St);
        N(
          (ne, xe) => {
            ut = Zt(Ne, "", ut, { top: `${e(re).top ?? ""}px` }), O(ht, `${ne ?? ""} `), O(pt, xe);
          },
          [
            () => ci(e(re).day),
            () => we(e(re).indices)
          ]
        ), _(Ue, Ne);
      };
      W(De, (Ue) => {
        e(re).tiles ? Ue(ct) : Ue(yt, -1);
      });
    }
    _(se, Re);
  });
  var Ge = v(Qe, 2);
  {
    var tt = (se) => {
      var re = Op(), Re = f(re);
      N(() => O(Re, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(se, re);
    };
    W(Ge, (se) => {
      e(l) && !e(u).length && se(tt);
    });
  }
  var gt = v(Oe, 2);
  {
    var Ie = (se) => {
      var re = Cp(), Re = f(re);
      {
        var De = (_t) => {
          var lt = Lp(), At = f(lt);
          N(() => O(At, e(i) || a())), _(_t, lt);
        };
        W(Re, (_t) => {
          (e(i) || a()) && _t(De);
        });
      }
      var ct = v(Re, 2), yt = f(ct);
      let Ue;
      var Ne = v(f(yt)), ut = f(Ne), ht = v(Ne, 4);
      let St;
      var pt = f(ht), ne = v(yt, 2), xe = v(ne, 2), Be = v(xe, 2), at = v(Be, 2), mt = f(at);
      On(ct, (_t) => Ln?.(_t)), N(
        (_t, lt, At) => {
          Ue = Zt(yt, "", Ue, _t), O(ut, lt), St = Ke(ht, 1, "svelte-1bn1j5r", null, St, { some: e(F).discarding }), O(pt, At), Be.disabled = !e(b).length, at.disabled = !e(l), O(mt, e(C) ? `Add ${e(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(F).keeping),
          () => ft(e(F).discarding)
        ]
      ), X("click", ne, () => p(x, "cancel")), X("click", xe, () => p(x, "keys")), X("click", Be, Y), X("click", at, () => p(x, "add")), _(se, re);
    };
    W(gt, (se) => {
      (e(l) || e(i)) && se(Ie);
    });
  }
  var Je = v(gt, 2);
  {
    var me = (se) => {
      {
        let re = /* @__PURE__ */ U(() => be(e(m).shot));
        Hi(se, {
          get x() {
            return e(m).x;
          },
          get y() {
            return e(m).y;
          },
          get items() {
            return e(re);
          },
          onclose: () => p(m, null)
        });
      }
    };
    W(Je, (se) => {
      e(m) && se(me);
    });
  }
  var ke = v(Je, 2);
  {
    var Pe = (se) => {
      const re = /* @__PURE__ */ U(() => e(I).get(e(u)[e(d)].g));
      {
        let Re = /* @__PURE__ */ U(() => e(T).has(e(u)[e(d)].s));
        Sp(se, {
          get members() {
            return e(u);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Re);
          },
          get group() {
            return e(re);
          },
          ongo: (De) => he(e(d) + De),
          onflip: () => fe([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ee(e(u)[e(d)].g),
          onclose: () => p(w, !1)
        });
      }
    };
    W(ke, (se) => {
      e(w) && e(u)[e(d)] && se(Pe);
    });
  }
  var Fe = v(ke, 2);
  {
    var rt = (se) => {
      {
        let re = /* @__PURE__ */ U(() => e(C) ? `Add ${e(C)}?` : "Finish without adding any?"), Re = /* @__PURE__ */ U(() => e(C) ? `Add ${e(C)}` : "Finish");
        zl(se, {
          get title() {
            return e(re);
          },
          get yes() {
            return e(Re);
          },
          onno: () => p(x, ""),
          onyes: async () => {
            p(x, ""), await J, t.onadd();
          },
          children: (De, ct) => {
            var yt = Np(), Ue = f(yt);
            {
              var Ne = (xe) => {
                var Be = zc(), at = f(Be);
                N((mt) => O(at, `${mt ?? ""} will be copied into the library.`), [() => Qn(e(F).bytes)]), _(xe, Be);
              };
              W(Ue, (xe) => {
                e(C) && xe(Ne);
              });
            }
            var ut = v(Ue, 2);
            {
              var ht = (xe) => {
                var Be = zc(), at = f(Be);
                N((mt) => O(at, `The ${mt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(F).discarding)]), _(xe, Be);
              };
              W(ut, (xe) => {
                e(F).discarding && xe(ht);
              });
            }
            var St = v(ut, 2), pt = v(f(St)), ne = f(pt);
            N(
              (xe) => {
                ve(pt, "title", t.batch.source), O(ne, xe);
              },
              [() => _l(t.batch.source)]
            ), _(De, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, nt = (se) => {
      zl(se, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => p(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (re, Re) => {
          var De = Ip();
          _(re, De);
        },
        $$slots: { default: !0 }
      });
    }, wt = (se) => {
      zl(se, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => p(x, ""),
        onyes: () => p(x, ""),
        children: (re, Re) => {
          var De = Fp(), ct = qe(De);
          kt(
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
            ([yt, Ue]) => yt,
            (yt, Ue) => {
              var Ne = /* @__PURE__ */ U(() => ds(Ue, 2));
              let ut = () => e(Ne)[0], ht = () => e(Ne)[1];
              var St = jp(), pt = qe(St);
              kt(pt, 20, () => ut().split(" "), (Be) => Be, (Be, at) => {
                var mt = Dp(), _t = f(mt);
                N(() => O(_t, at)), _(Be, mt);
              });
              var ne = v(pt, 2), xe = f(ne);
              N(() => O(xe, ht())), _(yt, St);
            }
          ), _(re, De);
        },
        $$slots: { default: !0 }
      });
    };
    W(Fe, (se) => {
      e(x) === "add" ? se(rt) : e(x) === "cancel" ? se(nt, 1) : e(x) === "keys" && se(wt, 2);
    });
  }
  N(() => {
    Ae = Zt(Oe, "", Ae, { "padding-top": `${e(z) + 30}px` }), Ee = Zt(Qe, "", Ee, { height: `${e(P).height ?? ""}px` });
  }), uh("y", () => e(M), (se) => p(M, se, !0)), yd("innerHeight", (se) => p(E, se, !0)), X("pointermove", Qe, pe), jr(Qe, "clientWidth", (se) => p(y, se)), _(n, Xe), It();
}
Bt(["click", "pointermove"]);
var qp = /* @__PURE__ */ S('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Up = /* @__PURE__ */ S('<div class="drive none svelte-n43wxv"> </div>'), Wp = /* @__PURE__ */ S('<p class="error svelte-n43wxv" role="alert"> </p>'), Yp = /* @__PURE__ */ S(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Kp(n, t) {
  Nt(t, !0);
  let a = ie(t, "error", 3, ""), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(void 0);
  async function u() {
    p(s, (await Pa.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  kn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    p(o, !0), p(i, "");
    try {
      const h = (await Pa.pick()).path;
      h && (p(r, h, !0), await Sr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      p(i, h.message, !0);
    } finally {
      p(o, !1);
    }
  }
  async function g(h) {
    p(l, h, !0), p(i, ""), await t.onscan(h), p(l, "");
  }
  Bi(n, {
    title: "Where are the new photos?",
    children: (h, w) => {
      var x = Yp(), b = v(qe(x), 2);
      kt(
        b,
        17,
        () => e(s) ?? [],
        (C) => C.path,
        (C, j) => {
          var A = qp(), B = v(f(A), 2), D = f(B), $ = f(D), ae = v(D, 2), J = f(ae), te = v(B, 2), fe = f(te);
          N(
            (Y, K) => {
              A.disabled = !!e(l), ve(A, "title", e(j).path), O($, e(j).label || "Card"), O(J, `${Y ?? ""} · ${K ?? ""} on it`), O(fe, e(l) === e(j).path ? "Starting…" : "Find new photos");
            },
            [
              () => _l(e(j).path, 40),
              () => Qn(e(j).used)
            ]
          ), X("click", A, () => g(e(j).path)), _(C, A);
        },
        (C) => {
          var j = Up(), A = f(j);
          N(() => O(A, e(s) ? "Put a card in and it will show up here." : "")), _(C, j);
        }
      );
      var m = v(b, 2), y = v(f(m), 2), M = f(y);
      hl(M, !0);
      var E = v(M, 2), z = f(E), I = v(E, 2);
      let T;
      var P = f(I);
      Bn(I, (C) => p(c, C), () => e(c));
      var H = v(m, 2);
      {
        var F = (C) => {
          var j = Wp(), A = f(j);
          N(() => O(A, e(i) || a())), _(C, j);
        };
        W(H, (C) => {
          (e(i) || a()) && C(F);
        });
      }
      N(
        (C, j) => {
          ve(M, "title", e(r)), E.disabled = e(o), O(z, e(o) ? "Choosing…" : "Choose…"), T = Ke(I, 1, "menu", null, T, C), I.disabled = j, O(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Pt("submit", m, (C) => {
        C.preventDefault(), g(e(r));
      }), ms(M, () => e(r), (C) => p(r, C)), X("click", E, d), _(h, x);
    },
    $$slots: { default: !0 }
  }), It();
}
Bt(["click"]);
var Gp = /* @__PURE__ */ S('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Vp = /* @__PURE__ */ ea('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Xp = /* @__PURE__ */ S('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Jp = /* @__PURE__ */ S('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Zp = /* @__PURE__ */ S('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Qp = /* @__PURE__ */ S('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), $p = /* @__PURE__ */ S('<button class="menu">Cancel import</button>'), e1 = /* @__PURE__ */ S('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), t1 = /* @__PURE__ */ S('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), n1 = /* @__PURE__ */ S('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function a1(n, t) {
  Nt(t, !0);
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
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ U(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Qn(x) : ft(x), d = /* @__PURE__ */ U(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ U(() => e(d) > 0.05 ? jg(e(l).left) : ""), h = /* @__PURE__ */ U(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), w = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Bi(n, {
      get title() {
        return e(x);
      },
      children: (b, m) => {
        var y = n1(), M = qe(y), E = f(M), z = v(M, 2);
        {
          var I = (T) => {
            var P = t1(), H = qe(P);
            wo(H, () => e(i), (Y) => {
              var K = Gp();
              let ee;
              var V = f(K);
              let be;
              N(
                (he) => {
                  ee = Ke(K, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !e(d) }), ve(K, "aria-label", a[e(o)[e(i)]]), ve(K, "aria-valuenow", he), be = Zt(V, "", be, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(Y, K);
            });
            var F = v(H, 2), C = f(F), j = f(C), A = v(C, 2), B = f(A), D = v(F, 2);
            kt(D, 22, () => e(o), (Y) => Y, (Y, K, ee) => {
              var V = Xp();
              let be;
              var he = f(V), le = f(he);
              {
                var de = (ze) => {
                  var Z = Vp();
                  _(ze, Z);
                };
                W(le, (ze) => {
                  e(ee) < e(i) && ze(de);
                });
              }
              var pe = v(he);
              N(() => {
                ve(V, "aria-current", e(ee) === e(i) ? "step" : void 0), be = Ke(V, 1, "svelte-1p70u5a", null, be, {
                  done: e(ee) < e(i),
                  now: e(ee) === e(i),
                  still: !t.running
                }), O(pe, ` ${a[K] ?? ""}`);
              }), _(Y, V);
            });
            var $ = v(D, 2);
            {
              var ae = (Y) => {
                var K = Zp(), ee = f(K), V = f(ee), be = f(V), he = v(V), le = f(he), de = v(ee, 2);
                kt(de, 17, () => e(h), ([pe, ze]) => pe, (pe, ze) => {
                  var Z = /* @__PURE__ */ U(() => ds(e(ze), 2));
                  let we = () => e(Z)[0], ue = () => e(Z)[1];
                  var _e = Jp(), Xe = f(_e), $e = f(Xe), Oe = v(Xe), Ae = f(Oe);
                  N(
                    (Qe) => {
                      Ke(_e, 1, pl(we()), "svelte-1p70u5a"), O($e, Qe), O(Ae, ue());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[we()] ?? 0) : "–"
                    ]
                  ), _(pe, _e);
                }), N(
                  (pe, ze) => {
                    O(be, pe), O(le, `found${ze ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Qn(t.batch.bytes)}` : ""
                  ]
                ), _(Y, K);
              };
              W($, (Y) => {
                e(s) || Y(ae);
              });
            }
            var J = v($, 2);
            {
              var te = (Y) => {
                var K = Qp(), ee = v(f(K), 2);
                X("click", ee, function(...V) {
                  t.onstop?.apply(this, V);
                }), _(Y, K);
              }, fe = (Y) => {
                var K = e1(), ee = f(K);
                let V;
                var be = f(ee), he = v(ee, 2);
                {
                  var le = (pe) => {
                    var ze = $p();
                    X("click", ze, function(...Z) {
                      t.oncancel?.apply(this, Z);
                    }), _(pe, ze);
                  };
                  W(he, (pe) => {
                    e(s) || pe(le);
                  });
                }
                var de = v(he, 2);
                N(
                  (pe) => {
                    V = Ke(ee, 1, "svelte-1p70u5a", null, V, pe), O(be, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), X("click", de, function(...pe) {
                  t.oncontinue?.apply(this, pe);
                }), _(Y, K);
              };
              W(J, (Y) => {
                t.running ? Y(te) : Y(fe, -1);
              });
            }
            N(
              (Y) => {
                O(j, `${Y ?? ""} `), O(B, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), _(T, P);
          };
          W(z, (T) => {
            t.running !== "drop" && T(I);
          });
        }
        N(
          (T) => {
            ve(M, "title", t.batch?.source), O(E, `${T ?? ""} `);
          },
          [
            () => t.batch ? _l(t.batch.source, 72) : ""
          ]
        ), _(b, y);
      },
      $$slots: { default: !0 }
    });
  }
  It();
}
Bt(["click"]);
var r1 = /* @__PURE__ */ S('<p class="quiet svelte-1aecffl"> </p>'), s1 = /* @__PURE__ */ S("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), o1 = /* @__PURE__ */ S('<!> <main class="svelte-1aecffl"><!></main>', 1);
function l1(n, t) {
  Nt(t, !0);
  let a = /* @__PURE__ */ Q(null), r = /* @__PURE__ */ Q("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Q(Ht(localStorage.getItem(s)));
  const l = /* @__PURE__ */ U(() => e(a)?.batch ?? null), i = /* @__PURE__ */ U(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      p(a, await Pa.status(), !0), p(r, "");
    } catch (b) {
      p(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (m) {
      await c(), p(r, m.message, !0);
    }
  }
  Tt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], m = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : m ?? "Add photos";
  }), kn(() => {
    let b = 0;
    const m = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(m, e(a)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(b);
  });
  function d() {
    p(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = aa(), h = qe(g);
  {
    var w = (b) => {
      {
        let m = /* @__PURE__ */ U(() => e(a).error || e(r));
        Hp(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Pa.add),
          oncancel: () => u(Pa.drop),
          get error() {
            return e(m);
          }
        });
      }
    }, x = (b) => {
      var m = o1(), y = qe(m);
      Ro(y, {});
      var M = v(y, 2), E = f(M);
      {
        var z = (F) => {
          var C = r1(), j = f(C);
          N(() => O(j, e(r) || "Loading…")), _(F, C);
        }, I = (F) => {
          var C = s1();
          _(F, C);
        }, T = (F) => {
          {
            let C = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Kp(F, {
              onscan: (j) => u(() => Pa.scan(j)),
              get error() {
                return e(C);
              }
            });
          }
        }, P = (F) => {
          Zg(F, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, H = (F) => {
          {
            let C = /* @__PURE__ */ U(() => e(i) === "start" ? null : e(l)), j = /* @__PURE__ */ U(() => e(r) || e(a).error);
            a1(F, {
              get batch() {
                return e(C);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(j);
              },
              onstop: () => u(Pa.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Pa.add() : Pa.scan()),
              oncancel: () => u(Pa.drop)
            });
          }
        };
        W(E, (F) => {
          e(a) === null ? F(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? F(T, 2) : e(i) === "done" && !e(a).running ? F(P, 3) : F(H, -1) : F(I, 1);
        });
      }
      _(b, m);
    };
    W(h, (b) => {
      e(i) === "review" && !e(a).running ? b(w) : b(x, -1);
    });
  }
  _(n, g), It();
}
class i1 {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Wu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const c1 = /\(.+\)/, u1 = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class d1 extends i1 {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = c1.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => u1.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Dv(s, "change", o)
    );
  }
}
const Us = "G:\\photos", Oc = [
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
      value: t ? `${Us}\\${t}\\${n.key}` : `${Us}\\${n.key}`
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
function Id(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Us.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ui(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function f1(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Lc = { width: "wide", height: "tall", long_edge: "on the long side" };
function rl(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Lc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Lc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function v1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Dd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && v1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const No = (n, t = Jt, a = Jt, r = Jt, s = Jt) => {
  var o = h1(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  N(
    (w, x) => {
      Ke(l, 1, pl(t()), "svelte-1vgp6n7"), O(i, a()), O(d, w), O(h, x);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : Qn(s())
    ]
  ), _(n, o);
};
var h1 = /* @__PURE__ */ S('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), g1 = /* @__PURE__ */ S('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function p1(n, t) {
  Nt(t, !0);
  let a = ie(t, "counts", 3, null), r = ie(t, "files", 3, null), s = ie(t, "filesAt", 3, null), o = ie(t, "stale", 3, !1), l = ie(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => r() === "loading");
  var c = g1(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  No(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = v(h, 2);
  No(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), b = v(f(x), 2), m = f(b);
  let y;
  var M = f(m);
  No(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var E = v(M, 2);
  No(E, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = v(m, 2), I = f(z), T = v(b, 2);
  let P;
  var H = f(T);
  {
    var F = (B) => {
      var D = cn("This can take half a minute.");
      _(B, D);
    }, C = (B) => {
      var D = cn("Rules changed since this count. Recounting can take half a minute.");
      _(B, D);
    }, j = (B) => {
      var D = cn();
      N(() => O(D, `Saved rules only, counted at ${s() ?? ""}.`)), _(B, D);
    }, A = (B) => {
      var D = cn("Not counted yet.");
      _(B, D);
    };
    W(H, (B) => {
      e(i) ? B(F) : o() ? B(C, 1) : r() ? B(j, 2) : B(A, -1);
    });
  }
  N(() => {
    d = Ke(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Ke(m, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), z.disabled = e(i), O(I, e(i) ? "Counting…" : "Recount"), P = Ke(T, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), X("click", z, function(...B) {
    t.onfiles?.apply(this, B);
  }), _(n, c), It();
}
Bt(["click"]);
function jd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function m1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function _1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Fd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Cc = "";
var w1 = /* @__PURE__ */ S('<span class="badge"> </span>'), b1 = /* @__PURE__ */ S('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), y1 = /* @__PURE__ */ S('<button class="link">Name people</button>'), k1 = /* @__PURE__ */ S('<button class="link">Share</button>'), x1 = /* @__PURE__ */ S('<button class="link">Clear</button>'), S1 = /* @__PURE__ */ S('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), M1 = /* @__PURE__ */ S('<span class="n"> </span>'), E1 = /* @__PURE__ */ S('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), T1 = /* @__PURE__ */ S('<p class="quiet svelte-19tg5h7"> </p>'), A1 = /* @__PURE__ */ S('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), R1 = /* @__PURE__ */ S('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Bd(n, t) {
  Nt(t, !0);
  let a = ie(t, "dimensions", 19, () => []), r = ie(t, "filters", 19, () => ({})), s = ie(t, "onfilter", 3, () => {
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
    const [I, T] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return I !== void 0 && T !== void 0 && I !== T;
  };
  let c = /* @__PURE__ */ Q(Ht(Cc)), u = /* @__PURE__ */ Q("");
  const d = (z) => r()[z] ?? [], g = /* @__PURE__ */ U(() => a().find((z) => z.name === e(c)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: I }) => !z && I.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ U(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ U(() => (e(g)?.options ?? []).filter((z) => e(h).every((I) => z.label.toLowerCase().includes(I))));
  function x(z) {
    p(c, Cc = z, !0), p(u, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(u) || (z.preventDefault(), z.stopPropagation(), p(u, ""));
  }
  var m = R1(), y = f(m);
  kt(y, 23, a, (z) => z.name, (z, I, T, P) => {
    const H = /* @__PURE__ */ U(() => d(e(I).name).length);
    var F = b1();
    let C;
    var j = f(F), A = f(j), B = v(j, 2);
    {
      var D = ($) => {
        var ae = w1(), J = f(ae);
        N(() => O(J, e(H))), _($, ae);
      };
      W(B, ($) => {
        e(H) && $(D);
      });
    }
    N(
      ($) => {
        C = Ke(F, 1, "item kind svelte-19tg5h7", null, C, $), ve(F, "aria-selected", e(I) === e(g)), ve(F, "data-current", e(I) === e(g)), O(A, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(g),
          starts: i(e(T))
        })
      ]
    ), X("click", F, () => x(e(I).name)), _(z, F);
  });
  var M = v(y, 2);
  {
    var E = (z) => {
      var I = A1(), T = f(I), P = f(T), H = f(P), F = v(P, 2);
      {
        var C = (te) => {
          var fe = y1();
          X("click", fe, () => location.assign("/people")), _(te, fe);
        }, j = (te) => {
          var fe = k1();
          X("click", fe, () => location.assign("/accounts")), _(te, fe);
        };
        W(F, (te) => {
          e(g).name === "person" && !bn ? te(C) : e(g).name === "person" && us && te(j, 1);
        });
      }
      var A = v(F, 2);
      {
        var B = (te) => {
          var fe = x1();
          X("click", fe, () => s()(e(g).name, [])), _(te, fe);
        }, D = /* @__PURE__ */ U(() => d(e(g).name).length);
        W(A, (te) => {
          e(D) && te(B);
        });
      }
      var $ = v(T, 2);
      {
        var ae = (te) => {
          var fe = S1();
          N(() => ve(fe, "aria-label", `Search ${e(g).title ?? ""}`)), X("keydown", fe, b), ms(fe, () => e(u), (Y) => p(u, Y)), _(te, fe);
        };
        W($, (te) => {
          e(g).options.length > o && te(ae);
        });
      }
      var J = v($, 2);
      kt(
        J,
        21,
        () => e(w),
        (te) => te.value,
        (te, fe) => {
          const Y = /* @__PURE__ */ U(() => m1(e(g), r(), e(fe).value));
          var K = E1();
          let ee;
          var V = f(K), be = v(V, 2), he = f(be), le = v(be, 2);
          {
            var de = (pe) => {
              var ze = M1(), Z = f(ze);
              N((we) => O(Z, we), [() => ft(e(fe).count)]), _(pe, ze);
            };
            W(le, (pe) => {
              e(fe).count !== null && pe(de);
            });
          }
          N(() => {
            ee = Ke(K, 1, "item", null, ee, { on: e(Y) }), ve(K, "role", e(g).one ? "radio" : "checkbox"), ve(K, "aria-checked", e(Y)), ve(K, "title", e(fe).label), Ke(V, 1, pl(e(g).one ? "tickmark" : "box")), O(he, e(fe).label);
          }), X("click", K, () => s()(e(g).name, _1(e(g), r(), e(fe).value))), _(te, K);
        },
        (te) => {
          var fe = T1(), Y = f(fe);
          N((K) => O(Y, K), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), _(te, fe);
        }
      ), N(() => {
        ve(I, "aria-label", e(g).title), O(H, e(g).title), ve(J, "role", e(g).one ? "radiogroup" : null), ve(J, "aria-label", e(g).one ? e(g).title : null);
      }), _(z, I);
    };
    W(M, (z) => {
      e(g) && z(E);
    });
  }
  _(n, m), It();
}
Bt(["click", "keydown"]);
const Hd = "photolib.mix";
function P1(n, t) {
  return n[t.name] ?? t.start;
}
function z1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function qd(n) {
  return Object.keys(n).length > 0;
}
function Nc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Ic(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function O1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function L1() {
  try {
    const n = JSON.parse(localStorage.getItem(Hd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function C1(n) {
  try {
    localStorage.setItem(Hd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var N1 = /* @__PURE__ */ S('<button class="link">Reset</button>'), I1 = /* @__PURE__ */ S('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), D1 = /* @__PURE__ */ S('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), j1 = /* @__PURE__ */ S('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Ud(n, t) {
  Nt(t, !0);
  let a = ie(t, "groups", 19, () => []), r = ie(t, "mix", 19, () => ({})), s = ie(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Q(Ht({ ...r() }));
  const l = Ad((y) => s()(y), 220);
  vh(() => l.now(ec(e(o))));
  const i = /* @__PURE__ */ U(() => a().flatMap((y) => y.sliders));
  function c(y, M) {
    p(o, z1(e(o), y, M), !0), l(ec(e(o)));
  }
  function u(y) {
    p(o, y, !0), l.now(y);
  }
  var d = j1(), g = f(d), h = v(f(g), 2), w = v(h, 2);
  {
    var x = (y) => {
      var M = N1();
      X("click", M, () => u({})), _(y, M);
    }, b = /* @__PURE__ */ U(() => qd(e(o)));
    W(w, (y) => {
      e(b) && y(x);
    });
  }
  var m = v(g, 2);
  kt(m, 21, a, (y) => y.title, (y, M) => {
    var E = D1(), z = f(E), I = f(z), T = v(z, 2);
    kt(T, 17, () => e(M).sliders, (P) => P.name, (P, H) => {
      const F = /* @__PURE__ */ U(() => P1(e(o), e(H)));
      var C = I1();
      let j;
      var A = f(C), B = f(A), D = v(A, 2);
      let $;
      var ae = f(D);
      N(
        (J) => {
          ve(C, "title", e(H).about), j = Ke(C, 1, "svelte-1t49skv", null, j, { moved: e(H).name in e(o) }), O(B, e(H).label), $ = Zt(D, "", $, { "--at": (e(F) + 100) / 200 }), gr(ae, e(F)), ve(ae, "aria-label", e(H).label), ve(ae, "aria-valuetext", J);
        },
        [
          () => e(F) === 0 ? "Not counted" : `${Math.abs(e(F))}% ${e(F) < 0 ? "less" : "more"}`
        ]
      ), X("input", ae, (J) => c(e(H), J.currentTarget.valueAsNumber)), X("dblclick", ae, () => c(e(H), e(H).start)), _(P, C);
    }), N(() => O(I, e(M).title)), _(y, E);
  }), X("click", h, () => u(O1(e(i)))), _(n, d), It();
}
Bt(["click", "input", "dblclick"]);
var F1 = /* @__PURE__ */ S('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ro(n, t) {
  Nt(t, !0);
  let a = ie(t, "left", 3, 0), r = /* @__PURE__ */ Q(null);
  kn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = F1();
  let o;
  var l = f(s);
  Ao(l, () => t.children), Bn(s, (i) => p(r, i), () => e(r)), On(s, (i) => Ln?.(i)), N(() => {
    ve(s, "aria-label", t.label), o = Zt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    wl?.apply(this, i);
  }), Sa(1, s, () => al, () => ({ duration: 180 })), Sa(2, s, () => al, () => ({ duration: 110 })), _(n, s), It();
}
Bt(["keydown"]);
var B1 = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), H1 = /* @__PURE__ */ S('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), q1 = /* @__PURE__ */ S('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), U1 = /* @__PURE__ */ S("<!> <!>", 1), W1 = /* @__PURE__ */ S('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Y1 = /* @__PURE__ */ S('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Wd(n, t) {
  Nt(t, !0);
  let a = ie(t, "offered", 3, null), r = ie(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ie(t, "none", 3, !1), o = ie(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => a()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Q(null);
  function u(E) {
    const z = { ...t.stacking, ...E };
    r().photos > 0 ? p(c, z, !0) : o()(z);
  }
  function d(E) {
    E !== e(i) && u({ level: E === a().default ? null : E });
  }
  var g = Y1(), h = f(g), w = v(f(h), 2);
  let x;
  var b = v(h, 2);
  {
    var m = (E) => {
      var z = U1(), I = qe(z);
      {
        var T = (F) => {
          var C = H1(), j = v(f(C), 2);
          kt(j, 21, () => e(l), (D) => D.value, (D, $) => {
            var ae = B1();
            let J;
            var te = f(ae);
            N(() => {
              J = Ke(ae, 1, "segment", null, J, { on: e($).value === e(i) }), ve(ae, "aria-checked", e($).value === e(i)), O(te, e($).label);
            }), X("click", ae, () => d(e($).value)), _(D, ae);
          });
          var A = v(j, 2), B = f(A);
          N((D) => O(B, D), [
            () => e(l).find((D) => D.value === e(i))?.hint ?? ""
          ]), _(F, C);
        };
        W(I, (F) => {
          e(l).length && F(T);
        });
      }
      var P = v(I, 2);
      {
        var H = (F) => {
          var C = q1();
          _(F, C);
        };
        W(P, (F) => {
          s() && F(H);
        });
      }
      _(E, z);
    };
    W(b, (E) => {
      t.stacking.on && E(m);
    });
  }
  var y = v(b, 2);
  {
    var M = (E) => {
      var z = W1(), I = f(z), T = f(I), P = v(I, 2), H = f(P), F = v(H, 2);
      N(
        (C) => O(T, `This clears your selection of ${C ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), X("click", H, () => p(c, null)), X("click", F, () => {
        const C = e(c);
        p(c, null), o()(C);
      }), _(E, z);
    };
    W(y, (E) => {
      e(c) && E(M);
    });
  }
  N(() => {
    ve(h, "aria-checked", t.stacking.on), x = Ke(w, 1, "switch", null, x, { on: t.stacking.on });
  }), X("click", h, () => u({ on: !t.stacking.on })), _(n, g), It();
}
Bt(["click"]);
var K1 = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), G1 = /* @__PURE__ */ S('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), V1 = /* @__PURE__ */ S('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Yd(n, t) {
  Nt(t, !0);
  let a = ie(t, "disabled", 3, !1);
  var r = V1(), s = v(f(r), 2);
  kt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = G1(), c = f(i);
    {
      var u = (x) => {
        var b = K1();
        N(() => ve(b, "src", `/f/${e(l).face ?? ""}`)), _(x, b);
      };
      W(c, (x) => {
        e(l).face && x(u);
      });
    }
    var d = v(c, 2), g = f(d), h = v(d, 2), w = f(h);
    N(
      (x) => {
        i.disabled = a(), O(g, `Not ${e(l).name ?? ""}`), O(w, `${x ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), X("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), It();
}
Bt(["click"]);
var X1 = /* @__PURE__ */ S('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function J1(n, t) {
  Nt(t, !0);
  let a = ie(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ Q(null);
  const o = /* @__PURE__ */ U(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  kn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = X1();
  let i;
  var c = f(l);
  Yd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Bn(l, (u) => p(s, u), () => e(s)), On(l, (u) => Ln?.(u)), N(() => i = Zt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), X("keydown", l, function(...u) {
    wl?.apply(this, u);
  }), Sa(1, l, () => qs, () => ({ duration: 160 })), Sa(2, l, () => qs, () => ({ duration: 100 })), _(n, l), It();
}
Bt(["keydown"]);
const In = 4, Vs = 220, Kd = 380, sl = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Dc = 384, Z1 = 0.9;
function Q1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Dc ? !1 : Math.max(t, a) * r >= Dc * Z1;
}
const $1 = 3;
function Gd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (sl[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function bl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Wi = 28, vi = 34, em = 24, ol = 28, Vd = 14, jc = 6, tm = 2, nm = 0.375, am = 0.95, rm = 2e-3, sm = 0.01, om = 0.12, lm = 960, im = 0.02, cm = 800, um = 640, dm = 1.5, fm = 3, vm = [1, 0.9, 0.8, 0.7], Xd = 76, Fc = 48, Gn = (n) => n.t ?? 0;
function hi(n, t, a) {
  return t === 0 || Gn(n[t]) !== Gn(n[t - 1]) ? !0 : Br(n, t, a) !== Br(n, t - 1, a);
}
const Yi = 8;
function Br(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Yi && s < n.length && Gn(n[s]) === Gn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Bc = 2 ** 20;
function hm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Gn(n[t]) !== Gn(n[t - 1]);
  let d = s && t > 0 && !u ? Br(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const w = Math.round(bl(n[h]) * Bc) / Bc, x = s ? Br(n, h, s) : d;
    l[h - t + 1] = l[h - t] + w, i[h - t + 1] = i[h - t] + w * Gd(r, n[h]), c[h - t + 1] = c[h - t] + (x === d ? 0 : 1), d = x;
  }
  const g = (h, w) => c[w - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, w) => l[w - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: g,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => g(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, w) {
      const x = g(h + 1, w), b = o ? (ol + In) * g(h, w) + Vd * x : (Wi - In) * x;
      return (a - In * (w - h - 1) - b + i[w - t] - i[h - t]) / (l[w - t] - l[h - t]);
    }
  };
}
function gm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, m; b < t; b = m) {
    for (m = b + 1; m < t && !l(m); ) m++;
    (s || !l(b) || o(b, m) < a * am) && u.fill(1, b - n, m - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const m = b === t ? r : l(b), y = u[b - 1 - n];
    for (let M = b - 1; M >= n && !(u[M - n] !== y || y && !s && i(M + 1, b)); M--) {
      if (!d(M)) continue;
      const E = o(M, b);
      let z = Math.log(E / a) ** 2;
      if (E < a && z >= g[b - n]) break;
      let I = 0;
      if (E > a) {
        const P = rm + (m ? sm : om) * (1 - a / E);
        b === t && !r ? z = 0 : !s && P < z && ([z, I] = [P, 1]);
      }
      s && !l(M) && i(M + 1, b) && (z += im);
      const T = g[M - n] + z;
      T < g[b - n] && (g[b - n] = T, h[b - n] = M, w[b - n] = I);
    }
  }
  const x = [];
  for (let b = t; b > n; b = x[0].from) {
    const m = h[b - n];
    x.unshift({ from: m, to: b, height: o(m, b), short: w[b - n] === 1 });
  }
  return x;
}
function pm(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Yi, d = hm(n, t, a, o, l, i), g = a <= um && c >= Kd, h = g ? a * dm : c / (1 + nm * c / a), w = g ? a * fm : cm, x = a <= lm;
  let b = t, m = t;
  for (; b < u; ) {
    for (; m < u && d.wide(b, m) * h < a * jc; ) m++;
    const y = d.wide(b, m) * h < a * jc;
    if (y && !r) break;
    const M = gm(b, m, h, y, x, d);
    y || (M.length = Math.max(1, M.length - tm));
    for (const E of M) {
      const z = E.short || E.height > w;
      s(E.from, E.to, Math.round(z ? h : E.height), z), b = E.to;
    }
  }
  return b;
}
function Ko(n, t, a, r, s, o, l = null, i = !1, c = Vs) {
  for (; ; ) {
    const u = a < t.length ? Gn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Gn(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = mm(n, h, a, r, g || s, o, l, i, c * vm[u]), !g) return a;
  }
}
function mm(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + In : 0;
  return pm(t, a, r, s, (h, w, x, b = !1) => {
    const m = [];
    for (let z = h; l && z < w; z++) {
      if (!hi(t, z, l)) continue;
      const I = Br(t, z, l), P = z === 0 || Gn(t[z]) !== Gn(t[z - 1]) ? void 0 : Br(t, z - 1, l);
      m.push({ at: z, day: I, month: P === void 0 || I?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const y = Gn(t[h]), M = y > 0 && (h === 0 || Gn(t[h - 1]) !== y), E = (m.length && !i ? vi + (h > 0 && !M ? em : 0) : 0) + (M ? Xd : 0);
    n.push({ top: d + E, height: x, from: h, to: w, lead: E, loose: b, days: m, beside: i, part: M ? y : 0 }), d += E + x + In;
  }, o, l, i, c);
}
function br(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += ol + In + (l > n.from ? Vd : 0) : l > n.from && (o += Wi - In));
    const i = Gd(r, t[l]), c = Math.round(bl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + In;
  }
  return s;
}
function Ll(n, t, a, r) {
  const s = _m(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Xd - Fc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Fc }, ...s];
}
function _m(n, t, a, r) {
  if (!n.days.length) return [];
  const s = br(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - In - ol;
    return { ...o, beside: !0, leads: l === 0, x: i, w: ol, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Wi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - vi, height: vi };
  });
}
function wm(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function uo(n, t) {
  return sl[n] ? wm(t, sl[n].steps.length) : [];
}
function Ki(n, t, a, r) {
  const { steps: s, lean: o } = sl[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + $1 * (u + 1) / t) };
  });
}
function Cl(n, t, a, r, s) {
  const o = Zn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of br(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Zn(n, t, a) {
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
const Ws = [95, 125, 165, Vs, 290, Kd], Gi = Ws.flatMap((n, t) => t ? [Math.round(Math.sqrt(Ws[t - 1] * n)), n] : [n]);
function Ns(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Gi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const yo = Ws[0], Vi = Ws[Ws.length - 1], Jd = "photos.zoom";
function go(n, t, a = Ws) {
  const r = Ns(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Zd(n) {
  return 100 * Math.log(n / yo) / Math.log(Vi / yo);
}
function Qd(n) {
  return Math.round(yo * (Vi / yo) ** (n / 100));
}
function bm() {
  const n = Number(localStorage.getItem(Jd));
  return n >= yo && n <= Vi ? n : Vs;
}
function ym(n) {
  return localStorage.setItem(Jd, String(n)), n;
}
var km = /* @__PURE__ */ S('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), xm = /* @__PURE__ */ S('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Hc(n, t) {
  Nt(t, !0);
  const a = (g, h = Jt, w = Jt, x = Jt, b = Jt, m = Jt, y = Jt, M = Jt, E = Jt) => {
    const z = /* @__PURE__ */ U(() => go(t.size, h()));
    var I = km(), T = f(I), P = f(T);
    N(() => {
      ve(I, "title", x()), ve(I, "aria-label", w()), ve(I, "aria-disabled", e(z) === null), ve(P, "x", b()), ve(P, "y", m()), ve(P, "width", y()), ve(P, "height", M()), ve(P, "rx", E());
    }), X("click", I, () => e(z) !== null && t.onzoom(e(z))), _(g, I);
  }, r = /* @__PURE__ */ U(() => Zd(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const w = go(t.size, h, Gi);
    w !== null && t.onzoom(w);
  }
  var o = xm(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (g) => {
      c = Zt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${g ?? ""} pixels tall`), gr(u, e(r));
    },
    [() => Ns(t.size)]
  ), X("keydown", u, s), X("input", u, (g) => t.onzoom(Qd(g.currentTarget.valueAsNumber))), _(n, o), It();
}
Bt(["click", "keydown", "input"]);
var Sm = /* @__PURE__ */ S('<span class="badge"> </span>'), Mm = /* @__PURE__ */ S("Filters<!>", 1), Em = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Tm = /* @__PURE__ */ S('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Am = /* @__PURE__ */ S('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Rm = /* @__PURE__ */ S('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Pm = /* @__PURE__ */ S('<button class="link svelte-zne36e">Clear all</button>'), zm = /* @__PURE__ */ S("<div><!> <!></div>"), Om = /* @__PURE__ */ S('<button class="menu on viewing svelte-zne36e" title="Back to Accounts"><span class="svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Lm = /* @__PURE__ */ S('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Cm = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Nm = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), Im = /* @__PURE__ */ S('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Dm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), jm = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Fm = /* @__PURE__ */ S('<!> <button class="item" data-item=""><span class="name"> </span></button>', 1), Bm = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Hm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col=""><!></div>'), qm = /* @__PURE__ */ S('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Um = /* @__PURE__ */ S("<button>Stack these</button>"), Wm = /* @__PURE__ */ S('<button class="menu go"> </button>'), Ym = /* @__PURE__ */ S('<span class="in svelte-zne36e"> </span>'), Km = /* @__PURE__ */ S('<button><span class="name svelte-zne36e"> </span> <!></button>'), Gm = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Vm = /* @__PURE__ */ S('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Xm = /* @__PURE__ */ S('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Jm = /* @__PURE__ */ S('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Zm = /* @__PURE__ */ S('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Qm(n, t) {
  Nt(t, !0);
  const a = (je, vt = Jt, Dt) => {
    let Rt = /* @__PURE__ */ xo(() => ki(Dt?.(), !1));
    var xt = Em();
    let Gt;
    var an = f(xt);
    {
      var Se = (Ze) => {
        var it = cn();
        N(() => O(it, e(ze))), _(Ze, it);
      }, Me = (Ze) => {
        var it = cn("Style");
        _(Ze, it);
      }, et = (Ze) => {
        var it = Mm(), Et = v(qe(it));
        {
          var Ut = (Ot) => {
            var Wt = Sm(), zt = f(Wt);
            N(() => O(zt, e(Z))), _(Ot, Wt);
          };
          W(Et, (Ot) => {
            e(Z) && Ot(Ut);
          });
        }
        _(Ze, it);
      }, Ye = (Ze) => {
        var it = cn();
        N(() => O(it, i().on ? "Stacks" : "Stacks off")), _(Ze, it);
      };
      W(an, (Ze) => {
        vt() === "sort" ? Ze(Se) : vt() === "mix" ? Ze(Me, 1) : vt() === "filters" ? Ze(et, 2) : Ze(Ye, -1);
      });
    }
    N(() => {
      Gt = Ke(xt, 1, "menu svelte-zne36e", null, Gt, { open: e(K) === vt(), on: e(Rt) }), ve(xt, "aria-expanded", e(K) === vt());
    }), X("click", xt, (Ze) => Qe(vt(), Ze)), _(je, xt);
  };
  let r = ie(t, "facets", 3, null), s = ie(t, "filters", 19, () => ({})), o = ie(t, "sort", 3, "newest"), l = ie(t, "dates", 3, null), i = ie(t, "stacking", 19, () => ({ on: !1, level: null })), c = ie(t, "total", 3, null), u = ie(t, "tiles", 3, null), d = ie(t, "stacked", 3, null), g = ie(t, "loading", 3, !1), h = ie(t, "day", 3, null), w = ie(t, "selecting", 3, !1), x = ie(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ie(t, "onfilter", 3, () => {
  }), m = ie(t, "onsort", 3, () => {
  }), y = ie(t, "mixes", 3, null), M = ie(t, "mix", 19, () => ({})), E = ie(t, "onmix", 3, () => {
  }), z = ie(t, "ondates", 3, () => {
  }), I = ie(t, "onstack", 3, () => {
  }), T = ie(t, "onzoom", 3, () => {
  }), P = ie(t, "onclear", 3, () => {
  }), H = ie(t, "onday", 3, () => {
  }), F = ie(t, "onleaveday", 3, () => {
  }), C = ie(t, "onselecting", 3, () => {
  }), j = ie(t, "oncopy", 3, () => {
  }), A = ie(t, "ondeselect", 3, () => {
  }), B = ie(t, "onstackthese", 3, null), D = ie(t, "ontakeout", 3, null), $ = ie(t, "seeingOut", 3, !1), ae = ie(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), J = ie(t, "onnot", 3, () => {
  }), te = ie(t, "fixing", 3, !1), fe = ie(t, "ontriage", 3, () => {
  }), Y = ie(t, "onsignout", 3, null), K = /* @__PURE__ */ Q(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ee = /* @__PURE__ */ Q(null), V = /* @__PURE__ */ Q(0), be = /* @__PURE__ */ Q(null);
  const he = /* @__PURE__ */ U(() => u() ?? c()), le = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), de = /* @__PURE__ */ U(() => jd(r(), s())), pe = /* @__PURE__ */ U(() => r()?.sorts ?? []), ze = /* @__PURE__ */ U(() => e(pe).find((je) => je.value === o())?.label ?? o()), Z = /* @__PURE__ */ U(() => Object.values(s()).reduce((je, vt) => je + vt.length, 0)), we = /* @__PURE__ */ U(() => Fd(e(de), s()));
  function ue(je) {
    b()(je.dimension, s()[je.dimension].filter((vt) => vt !== je.value));
  }
  let _e = /* @__PURE__ */ Q(!1);
  const Xe = /* @__PURE__ */ U(() => e(K) === "filters" ? e(_e) : e(we).length > 0), $e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Oe = /* @__PURE__ */ U(() => Math.min($e[e(K)] ?? 0, e(V))), Ae = /* @__PURE__ */ U(() => Math.max(0, Math.min((e(be)?.offsetLeft ?? 0) - 13, e(V) - e(Oe))));
  function Qe(je, vt) {
    p(be, vt.currentTarget, !0), p(_e, e(we).length > 0), p(K, e(K) === je ? "" : je, !0);
  }
  function Ee() {
    p(K, ""), e(be)?.focus({ preventScroll: !0 });
  }
  function Ge(je) {
    je.key === "Escape" && e(K) && Ee();
  }
  let tt = /* @__PURE__ */ Q(
    0
    // of the button the list of who is selected stands over
  );
  function gt(je) {
    const { left: vt, width: Dt } = je.currentTarget.getBoundingClientRect();
    p(tt, vt + Dt / 2), Qe("who", je);
  }
  function Ie(je) {
    p(K, ""), J()(je);
  }
  function Je(je) {
    e(K) && !je.target.closest(".popover, [aria-haspopup]") && p(K, "");
  }
  function me(je) {
    e(K) && !je.target.closest(".popover, [aria-haspopup]") && p(K, "");
  }
  Tt(() => {
    h()?.day, p(K, "");
  }), kn(() => {
    const je = new ResizeObserver(([vt]) => {
      const Dt = Math.round(vt.borderBoxSize?.[0]?.blockSize ?? vt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Dt + "px");
    });
    return je.observe(e(ee)), () => {
      je.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ke = Zm();
  Pt("keydown", pn, Ge), Pt("pointerdown", pn, Je), Pt("focusin", pn, me);
  var Pe = qe(ke), Fe = f(Pe), rt = f(Fe);
  let nt;
  var wt = f(rt), se = f(wt), re = f(se), Re = v(se, 2), De = f(Re), ct = v(Re, 2);
  {
    var yt = (je) => {
      var vt = Tm(), Dt = v(qe(vt), 2), Rt = f(Dt), xt = v(Dt, 2), Gt = f(xt);
      N(
        (an) => {
          O(Rt, an), O(Gt, e(le) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(le))]
      ), _(je, vt);
    };
    W(ct, (je) => {
      e(le) && je(yt);
    });
  }
  On(rt, (je) => Ln?.(je));
  var Ue = v(Fe, 2), Ne = f(Ue);
  let ut;
  var ht = f(Ne);
  {
    var St = (je) => {
      var vt = Am(), Dt = qe(vt), Rt = f(Dt), xt = v(Dt, 2), Gt = f(xt), an = v(Gt, 2), Se = f(an), Me = v(an, 2), et = v(xt, 2), Ye = f(et);
      a(Ye, () => "stacks", () => !i().on);
      var Ze = v(Ye, 2);
      Hc(Ze, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var it = v(Ze, 2);
      si(it, {}), N(
        (Et, Ut, Ot) => {
          ve(Gt, "title", Et), Gt.disabled = !h().previous, O(Se, Ut), ve(Me, "title", Ot), Me.disabled = !h().next;
        },
        [
          () => h().previous ? wr(h().previous) : "No earlier photos",
          () => wr(h().day),
          () => h().next ? wr(h().next) : "No later photos"
        ]
      ), X("click", Rt, () => F()()), X("click", Gt, () => H()(h().previous)), X("click", Me, () => H()(h().next)), _(je, vt);
    }, pt = (je) => {
      var vt = Lm(), Dt = qe(vt), Rt = f(Dt);
      a(Rt, () => "sort");
      var xt = v(Rt, 2);
      {
        var Gt = (Ft) => {
          {
            let un = /* @__PURE__ */ U(() => qd(M()));
            a(Ft, () => "mix", () => e(un));
          }
        };
        W(xt, (Ft) => {
          y() && Ft(Gt);
        });
      }
      var an = v(xt, 2);
      a(an, () => "filters", () => e(Z) > 0);
      var Se = v(an, 2);
      a(Se, () => "stacks", () => !i().on);
      var Me = v(Se, 2);
      let et;
      var Ye = v(Me, 2);
      {
        var Ze = (Ft) => {
          var un = zm();
          let Mn;
          var fn = f(un);
          kt(fn, 17, () => e(we), (Vt) => Vt.dimension + " " + Vt.value, (Vt, gn) => {
            var $t = Rm(), Qt = f($t), en = f(Qt);
            N(() => {
              ve($t, "title", `${e(gn).title ?? ""}: ${e(gn).label ?? ""}`), ve($t, "aria-label", `Remove ${e(gn).title ?? ""}: ${e(gn).label ?? ""}`), O(en, e(gn).label);
            }), X("click", $t, () => ue(e(gn))), _(Vt, $t);
          });
          var Cn = v(fn, 2);
          {
            var Tn = (Vt) => {
              var gn = Pm();
              X("click", gn, () => P()()), _(Vt, gn);
            };
            W(Cn, (Vt) => {
              e(we).length > 1 && Vt(Tn);
            });
          }
          N(() => Mn = Ke(un, 1, "chips svelte-zne36e", null, Mn, { waiting: !e(Xe) })), _(Ft, un);
        };
        W(Ye, (Ft) => {
          (e(we).length || e(Xe)) && Ft(Ze);
        });
      }
      var it = v(Dt, 2), Et = f(it);
      {
        var Ut = (Ft) => {
          var un = Om(), Mn = f(un), fn = f(Mn);
          N(() => O(fn, `Viewing as ${$a ?? ""}`)), X("click", un, () => Y()()), _(Ft, un);
        };
        W(Et, (Ft) => {
          $a && Ft(Ut);
        });
      }
      var Ot = v(Et, 2);
      Hc(Ot, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Wt = v(Ot, 2);
      si(Wt, {});
      var zt = v(Wt, 2);
      let bt;
      N(() => {
        et = Ke(Me, 1, "menu svelte-zne36e", null, et, { on: w() }), ve(Me, "aria-checked", w()), bt = Ke(zt, 1, "menu round svelte-zne36e", null, bt, { open: e(K) === "more" }), ve(zt, "aria-expanded", e(K) === "more");
      }), X("click", Me, () => C()(!w())), X("click", zt, (Ft) => Qe("more", Ft)), _(je, vt);
    };
    W(ht, (je) => {
      h() ? je(St) : je(pt, -1);
    });
  }
  On(Ne, (je) => Ln?.(je));
  var ne = v(Ne, 2);
  {
    var xe = (je) => {
      ro(je, {
        label: "Sort",
        get left() {
          return e(Ae);
        },
        get width() {
          return e(Oe);
        },
        children: (vt, Dt) => {
          var Rt = Dm(), xt = qe(Rt);
          kt(xt, 23, () => e(pe), (Se) => Se.value, (Se, Me, et) => {
            var Ye = Cm();
            let Ze;
            var it = f(Ye), Et = f(it);
            N(() => {
              Ze = Ke(Ye, 1, "item svelte-zne36e", null, Ze, {
                pair: e(et) > 0 && e(et) % 2 === 0,
                on: e(Me).value === o()
              }), ve(Ye, "aria-checked", e(Me).value === o()), ve(Ye, "data-current", e(Me).value === o()), O(Et, e(Me).label);
            }), X("click", Ye, () => {
              m()(e(Me).value), Ee();
            }), _(Se, Ye);
          });
          var Gt = v(xt, 2);
          {
            var an = (Se) => {
              var Me = Im(), et = v(f(Me), 2);
              kt(et, 21, () => Fi, (Ye) => Ye.value, (Ye, Ze) => {
                var it = Nm();
                let Et;
                var Ut = f(it);
                N(() => {
                  Et = Ke(it, 1, "segment", null, Et, { on: e(Ze).value === l() }), ve(it, "aria-checked", e(Ze).value === l()), O(Ut, e(Ze).label);
                }), X("click", it, () => z()(e(Ze).value)), _(Ye, it);
              }), _(Se, Me);
            };
            W(Gt, (Se) => {
              l() !== null && Se(an);
            });
          }
          _(vt, Rt);
        },
        $$slots: { default: !0 }
      });
    }, Be = (je) => {
      ro(je, {
        label: "Style",
        get left() {
          return e(Ae);
        },
        get width() {
          return e(Oe);
        },
        children: (vt, Dt) => {
          Ud(vt, {
            get groups() {
              return y();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return E();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, at = (je) => {
      ro(je, {
        label: "Filters",
        get left() {
          return e(Ae);
        },
        get width() {
          return e(Oe);
        },
        children: (vt, Dt) => {
          Bd(vt, {
            get dimensions() {
              return e(de);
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
    }, mt = (je) => {
      ro(je, {
        label: "Stacks",
        get left() {
          return e(Ae);
        },
        get width() {
          return e(Oe);
        },
        children: (vt, Dt) => {
          {
            let Rt = /* @__PURE__ */ U(() => r()?.stacking), xt = /* @__PURE__ */ U(() => !g() && c() !== null && c() === u());
            Wd(vt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Rt);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(xt);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, _t = (je) => {
      ro(je, {
        label: "More",
        get left() {
          return e(Ae);
        },
        get width() {
          return e(Oe);
        },
        children: (vt, Dt) => {
          var Rt = Hm(), xt = f(Rt);
          {
            var Gt = (Se) => {
              var Me = Fm(), et = qe(Me);
              {
                var Ye = (Ut) => {
                  var Ot = jm(), Wt = qe(Ot), zt = v(Wt, 2);
                  X("click", Wt, () => location.assign("/people")), X("click", zt, () => location.assign("/accounts")), _(Ut, Ot);
                };
                W(et, (Ut) => {
                  us && Ut(Ye);
                });
              }
              var Ze = v(et, 2), it = f(Ze), Et = f(it);
              N(() => O(Et, $a ? "Stop viewing" : "Sign out")), X("click", Ze, () => Y()()), _(Se, Me);
            }, an = (Se) => {
              var Me = Bm(), et = qe(Me), Ye = v(et, 2), Ze = v(Ye, 2), it = v(Ze, 2);
              X("click", et, () => location.assign("/add")), X("click", Ye, () => location.assign("/people")), X("click", Ze, () => fe()()), X("click", it, () => location.assign("/out")), _(Se, Me);
            };
            W(xt, (Se) => {
              Y() ? Se(Gt) : Se(an, -1);
            });
          }
          _(vt, Rt);
        },
        $$slots: { default: !0 }
      });
    };
    W(ne, (je) => {
      e(K) === "sort" ? je(xe) : e(K) === "mix" && y() ? je(Be, 1) : e(K) === "filters" ? je(at, 2) : e(K) === "stacks" ? je(mt, 3) : e(K) === "more" && je(_t, 4);
    });
  }
  Bn(Pe, (je) => p(ee, je), () => e(ee));
  var lt = v(Pe, 2);
  {
    var At = (je) => {
      var vt = Jm(), Dt = qe(vt), Rt = f(Dt);
      {
        var xt = (Me) => {
          var et = Vm(), Ye = qe(et), Ze = f(Ye), it = f(Ze), Et = v(Ze, 2), Ut = f(Et), Ot = v(Et, 2);
          {
            var Wt = ($t) => {
              var Qt = qm(), en = v(qe(Qt), 2), ra = f(en), sa = v(en, 2), xn = f(sa);
              N(
                (da) => {
                  O(ra, da), O(xn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(x().stacks)]
              ), _($t, Qt);
            };
            W(Ot, ($t) => {
              x().stacks && $t(Wt);
            });
          }
          var zt = v(Ye, 2);
          {
            var bt = ($t) => {
              var Qt = Um();
              let en;
              N(() => {
                en = Ke(Qt, 1, "menu", null, en, { go: !ae().theirs }), Qt.disabled = te();
              }), X("click", Qt, () => B()()), _($t, Qt);
            };
            W(zt, ($t) => {
              B() && $t(bt);
            });
          }
          var Ft = v(zt, 2);
          {
            var un = ($t) => {
              var Qt = Wm(), en = f(Qt);
              N(() => {
                Qt.disabled = te(), O(en, $() ? "Put back" : "Take out");
              }), X("click", Qt, () => D()()), _($t, Qt);
            };
            W(Ft, ($t) => {
              D() && $t(un);
            });
          }
          var Mn = v(Ft, 2);
          {
            var fn = ($t) => {
              const Qt = /* @__PURE__ */ U(() => {
                const { name: Xn, photos: He } = ae().one;
                return { name: Xn, photos: He };
              });
              var en = Km();
              let ra;
              var sa = f(en), xn = f(sa), da = v(sa, 2);
              {
                var rr = (Xn) => {
                  var He = Ym(), wa = f(He);
                  N((Hr) => O(wa, `in ${Hr ?? ""}`), [() => ft(e(Qt).photos)]), _(Xn, He);
                };
                W(da, (Xn) => {
                  e(Qt).photos < x().photos && Xn(rr);
                });
              }
              N(() => {
                ra = Ke(en, 1, "menu not svelte-zne36e", null, ra, { go: ae().theirs }), en.disabled = te(), ve(en, "title", `${e(Qt).name ?? ""} is in none of the selected photos`), O(xn, `Not ${e(Qt).name ?? ""}`);
              }), X("click", en, () => Ie(ae().one)), _($t, en);
            };
            W(Mn, ($t) => {
              ae().one && $t(fn);
            });
          }
          var Cn = v(Mn, 2);
          {
            var Tn = ($t) => {
              var Qt = Gm();
              let en;
              var ra = f(Qt);
              {
                var sa = (xn) => {
                  var da = cn("Wrong person");
                  _(xn, da);
                };
                W(ra, (xn) => {
                  ae().one || xn(sa);
                });
              }
              N(() => {
                en = Ke(Qt, 1, "menu svelte-zne36e", null, en, { round: ae().one, open: e(K) === "who" }), Qt.disabled = te(), ve(Qt, "aria-label", ae().one ? "Somebody else who is not in these" : null), ve(Qt, "aria-expanded", e(K) === "who");
              }), X("click", Qt, gt), _($t, Qt);
            };
            W(Cn, ($t) => {
              ae().all.length > 1 && $t(Tn);
            });
          }
          var Vt = v(Cn, 2), gn = v(Vt, 2);
          N(
            ($t) => {
              O(it, $t), O(Ut, x().photos === 1 ? "photo" : "photos");
            },
            [() => ft(x().photos)]
          ), X("click", Vt, () => j()()), X("click", gn, () => A()()), _(Me, et);
        }, Gt = (Me) => {
          var et = Xm(), Ye = v(qe(et), 2);
          X("click", Ye, () => C()(!1)), _(Me, et);
        };
        W(Rt, (Me) => {
          x().photos ? Me(xt) : Me(Gt, -1);
        });
      }
      On(Dt, (Me) => Ln?.(Me));
      var an = v(Dt, 2);
      {
        var Se = (Me) => {
          J1(Me, {
            get x() {
              return e(tt);
            },
            get people() {
              return ae().all;
            },
            get disabled() {
              return te();
            },
            onnot: Ie
          });
        };
        W(an, (Me) => {
          e(K) === "who" && ae().all.length && Me(Se);
        });
      }
      Sa(1, Dt, () => qs, () => ({ duration: 180 })), Sa(2, Dt, () => qs, () => ({ duration: 120 })), _(je, vt);
    };
    W(lt, (je) => {
      w() && !h() && je(At);
    });
  }
  N(
    (je) => {
      nt = Ke(rt, 1, "glass lifts tally svelte-zne36e", null, nt, { paired: i().on, loading: g() }), ve(rt, "aria-busy", g()), O(re, je), O(De, e(he) === 1 ? "photo" : "photos"), ut = Ke(Ne, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Xe) });
    },
    [() => e(he) === null ? "…" : ft(e(he))]
  ), jr(Ue, "clientWidth", (je) => p(V, je)), _(n, ke), It();
}
Bt(["click"]);
function $m(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function e0(n, { delay: t = 0, duration: a = 400, easing: r = $m, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * g}px;padding-${u[1]}: ${y * h}px;margin-${u[0]}: ${y * w}px;margin-${u[1]}: ${y * x}px;border-${u[0]}-width: ${y * b}px;border-${u[1]}-width: ${y * m}px;min-${i}: 0`
  };
}
var t0 = /* @__PURE__ */ ea('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function mr(n, t) {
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
  var r = t0(), s = f(r);
  N(() => ve(s, "d", a[t.name])), _(n, r);
}
var n0 = /* @__PURE__ */ S('<button class="back svelte-1rx2grp" aria-label="Back"><!></button>'), a0 = /* @__PURE__ */ S('<div class="head svelte-1rx2grp"><!> <h2> </h2></div>'), r0 = /* @__PURE__ */ S('<span class="n"> </span>'), s0 = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), o0 = /* @__PURE__ */ S('<p class="quiet foot svelte-1rx2grp" role="status">The sizes did not load. That needs a connection.</p>'), l0 = /* @__PURE__ */ S('<div role="radiogroup" aria-label="How much to keep on this phone"></div> <!>', 1), i0 = /* @__PURE__ */ S('<!> <p class="says svelte-1rx2grp"><!> To have them here again, you download them again. Your gallery still has every photo.</p> <div class="answers svelte-1rx2grp" data-row=""><button class="answer svelte-1rx2grp" data-item="" data-first="">Keep them</button> <button class="answer remove svelte-1rx2grp" data-item="">Remove</button></div>', 1), c0 = /* @__PURE__ */ S("<!> <!>", 1), u0 = /* @__PURE__ */ S('<strong class="svelte-1rx2grp">That did not work.</strong> Nothing has changed.', 1), d0 = /* @__PURE__ */ S('<section class="card update svelte-1rx2grp" aria-labelledby="update"><h2 id="update" class="svelte-1rx2grp">Update the app</h2> <p class="svelte-1rx2grp"> </p> <button class="answer go svelte-1rx2grp" data-item=""> </button> <p class="quiet svelte-1rx2grp" role="status"><!></p></section>'), f0 = /* @__PURE__ */ S('<div><div class="svelte-1rx2grp"></div></div>'), v0 = /* @__PURE__ */ S('<p class="sum svelte-1rx2grp"> </p>'), h0 = /* @__PURE__ */ S('<div><p class="now svelte-1rx2grp" role="status"><!> <strong> </strong></p> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>'), g0 = /* @__PURE__ */ S('<!> <!> <button class="item svelte-1rx2grp" data-item="" data-first=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <span class="link svelte-1rx2grp">Change</span></button>', 1), p0 = /* @__PURE__ */ S('<!> <p class="says svelte-1rx2grp">They open at once, with no connection needed.<!></p> <!>', 1), m0 = /* @__PURE__ */ S('<button class="item svelte-1rx2grp" data-item=""><span class="name">Android app <small class="svelte-1rx2grp"> </small></span> <span class="link svelte-1rx2grp">Get</span></button>'), _0 = /* @__PURE__ */ S("<br/> ", 1), w0 = /* @__PURE__ */ S('<!> <!> <!> <p class="quiet foot svelte-1rx2grp"> <!></p>', 1), b0 = /* @__PURE__ */ S('<div class="keep svelte-1rx2grp" data-col=""><!></div>');
function y0(n, t) {
  Nt(t, !0);
  const a = (A, B = Jt) => {
    var D = a0(), $ = f(D);
    {
      var ae = (fe) => {
        var Y = n0(), K = f(Y);
        mr(K, { name: "back" }), X("click", Y, z), _(fe, Y);
      };
      W($, (fe) => {
        e(o) && fe(ae);
      });
    }
    var J = v($, 2), te = f(J);
    N(() => O(te, B())), _(A, D);
  }, r = (A) => {
    var B = l0(), D = qe(B);
    kt(D, 21, () => e(g), (J) => J.edge, (J, te) => {
      const fe = /* @__PURE__ */ U(() => e(te).edge === t.keeping.level);
      var Y = s0();
      let K;
      var ee = f(Y), V = f(ee), be = v(V), he = f(be), le = v(ee, 2);
      {
        var de = (pe) => {
          var ze = r0(), Z = f(ze);
          N((we) => O(Z, we), [() => Qn(e(te).bytes)]), _(pe, ze);
        };
        W(le, (pe) => {
          e(te).bytes && pe(de);
        });
      }
      N(() => {
        K = Ke(Y, 1, "item svelte-1rx2grp", null, K, { on: e(fe) }), ve(Y, "aria-checked", e(fe)), ve(Y, "data-first", e(fe) || void 0), Y.disabled = !t.keeping.offers && !e(fe) && e(te).edge > 0, O(V, e(te).name), O(he, e(te).hint);
      }), X("click", Y, () => T(e(te))), _(J, Y);
    });
    var $ = v(D, 2);
    {
      var ae = (J) => {
        var te = o0();
        _(J, te);
      };
      W($, (J) => {
        t.keeping.unasked && J(ae);
      });
    }
    _(A, B);
  };
  let s = /* @__PURE__ */ Q(null), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(null);
  kn(() => t.onlook());
  const i = {
    edge: 0,
    name: "Nothing",
    hint: "Photos load as you look at them"
  }, c = {
    384: ["Small photos", "Sharp in the grid"],
    768: ["Medium photos", "Sharp with the grid zoomed in"],
    1536: ["Large photos", "Sharp on the full screen"],
    [bo]: ["Full size", "Sharp zoomed all the way in"]
  }, u = [384, 768, 1536, bo], d = ({ edge: A, bytes: B = 0 }) => {
    const [D, $] = c[A] ?? [`Up to ${A} pixels`, "To zoom in further"];
    return { edge: A, bytes: B, name: D, hint: $ };
  }, g = /* @__PURE__ */ U(() => [
    i,
    ...(t.keeping.offers ?? u.map((A) => ({ edge: A }))).map(d)
  ]), h = /* @__PURE__ */ U(() => d({ edge: t.keeping.level })), w = /* @__PURE__ */ U(() => t.keeping.closed || !!/** @type {any} */
  navigator.connection?.type), x = /* @__PURE__ */ U(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), b = /* @__PURE__ */ U(() => t.keeping.total ? `${Qn(t.keeping.done)} of ${Qn(t.keeping.total)}` : ""), m = /* @__PURE__ */ U(() => t.keeping.closed ? "Goes on with the app closed." : "Leave this open until it is done."), y = /* @__PURE__ */ U(() => ({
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
  })[t.keeping.state]), M = (A) => t.keeping.total && t.keeping.state !== "sealing" ? Math.max(0, t.keeping.done - (A.bytes ?? 0)) : null;
  async function E(A) {
    A(), await Sr(), e(s)?.querySelector("[data-first]")?.focus({ preventScroll: !0 });
  }
  const z = () => E(() => e(l) ? p(l, null) : p(o, !1));
  function I(A) {
    p(l, null), p(o, !1), t.onkeep(A);
  }
  const T = (A) => E(() => {
    A.edge === t.keeping.level ? p(o, !1) : A.edge < t.keeping.level && M(A) !== 0 ? p(l, A, !0) : I(A.edge);
  });
  Tt(() => e(o) ? _s(z) : void 0), Tt(() => e(l) ? _s(z) : void 0);
  var P = b0();
  Pt("online", pn, () => t.onlook());
  var H = f(P);
  {
    var F = (A) => {
      var B = i0(), D = qe(B);
      a(D, () => e(l).edge ? "Remove the larger photos?" : "Remove all kept photos?");
      var $ = v(D, 2), ae = f($);
      {
        var J = (ee) => {
          var V = cn();
          N((be) => O(V, `This takes ${be ?? ""} off this phone.`), [() => Qn(M(e(l)))]), _(ee, V);
        }, te = /* @__PURE__ */ U(() => M(e(l)));
        W(ae, (ee) => {
          e(te) && ee(J);
        });
      }
      var fe = v($, 2), Y = f(fe), K = v(Y, 2);
      X("click", Y, z), X("click", K, () => E(() => I(e(l).edge))), _(A, B);
    }, C = (A) => {
      var B = c0(), D = qe(B);
      a(D, () => "How much to keep");
      var $ = v(D, 2);
      r($), _(A, B);
    }, j = (A) => {
      var B = w0(), D = qe(B);
      {
        var $ = (he) => {
          var le = d0(), de = v(f(le), 2), pe = f(de), ze = v(de, 2), Z = f(ze), we = v(ze, 2), ue = f(we);
          {
            var _e = (Oe) => {
              var Ae = u0();
              _(Oe, Ae);
            }, Xe = (Oe) => {
              var Ae = cn("The app closes to update. Then open it again.");
              _(Oe, Ae);
            }, $e = (Oe) => {
              var Ae = cn("It downloads in your browser. Open the file to install it.");
              _(Oe, Ae);
            };
            W(ue, (Oe) => {
              t.keeping.updating === "failed" ? Oe(_e) : t.keeping.byItself ? Oe(Xe, 1) : Oe($e, -1);
            });
          }
          N(() => {
            O(pe, `Version ${t.keeping.app ?? ""} is out. This is version ${t.keeping.have ?? ""}.`), ve(ze, "aria-disabled", t.keeping.updating === "working"), O(Z, { working: "Updating…", failed: "Try again" }[t.keeping.updating] ?? "Update");
          }), X("click", ze, () => t.keeping.updating !== "working" && t.onupdate()), _(he, le);
        };
        W(D, (he) => {
          t.keeping.app && t.keeping.closed && he($);
        });
      }
      var ae = v(D, 2);
      {
        var J = (he) => {
          var le = g0(), de = qe(le);
          a(de, () => "Photos on this phone");
          var pe = v(de, 2);
          {
            var ze = ($e) => {
              const Oe = /* @__PURE__ */ U(() => {
                const [nt, wt, se] = e(y);
                return { title: nt, sum: wt, hint: se };
              });
              var Ae = h0();
              let Qe;
              var Ee = f(Ae), Ge = f(Ee);
              {
                var tt = (nt) => {
                  mr(nt, { name: "select" });
                };
                W(Ge, (nt) => {
                  t.keeping.state === "kept" && nt(tt);
                });
              }
              var gt = v(Ge, 2), Ie = f(gt), Je = v(Ee, 2);
              {
                var me = (nt) => {
                  var wt = f0();
                  let se;
                  var re = f(wt);
                  let Re;
                  N(
                    (De) => {
                      se = Ke(wt, 1, "bar svelte-1rx2grp", null, se, De), Re = Zt(re, "", Re, { width: `${e(x) * 100}%` });
                    },
                    [
                      () => ({
                        still: !["working", "sealing"].includes(t.keeping.state)
                      })
                    ]
                  ), _(nt, wt);
                };
                W(Je, (nt) => {
                  t.keeping.state !== "kept" && nt(me);
                });
              }
              var ke = v(Je, 2);
              {
                var Pe = (nt) => {
                  var wt = v0(), se = f(wt);
                  N(() => O(se, e(Oe).sum)), _(nt, wt);
                };
                W(ke, (nt) => {
                  e(Oe).sum && nt(Pe);
                });
              }
              var Fe = v(ke, 2), rt = f(Fe);
              N(() => {
                Qe = Ke(Ae, 1, "card svelte-1rx2grp", null, Qe, { full: t.keeping.state === "full" }), O(Ie, e(Oe).title), O(rt, e(Oe).hint);
              }), _($e, Ae);
            };
            W(pe, ($e) => {
              e(y) && $e(ze);
            });
          }
          var Z = v(pe, 2), we = f(Z), ue = f(we), _e = v(ue), Xe = f(_e);
          N(() => {
            O(ue, e(h).name), O(Xe, e(h).hint);
          }), X("click", Z, () => E(() => p(o, !0))), _(he, le);
        }, te = (he) => {
          var le = p0(), de = qe(le);
          a(de, () => "Keep photos on this phone");
          var pe = v(de, 2), ze = v(f(pe));
          {
            var Z = (ue) => {
              var _e = cn();
              _e.nodeValue = " They download on Wi-Fi only.", _(ue, _e);
            };
            W(ze, (ue) => {
              e(w) && ue(Z);
            });
          }
          var we = v(pe, 2);
          r(we), _(he, le);
        };
        W(ae, (he) => {
          t.keeping.level ? he(J) : he(te, -1);
        });
      }
      var fe = v(ae, 2);
      {
        var Y = (he) => {
          var le = m0(), de = f(le), pe = v(f(de)), ze = f(pe);
          N(() => {
            le.disabled = t.keeping.updating === "working", O(ze, t.keeping.updating === "failed" ? "That did not work. Try again" : "Downloads photos while closed");
          }), X("click", le, () => t.onupdate()), _(he, le);
        };
        W(fe, (he) => {
          t.keeping.app && !t.keeping.closed && he(Y);
        });
      }
      var K = v(fe, 2), ee = f(K), V = v(ee);
      {
        var be = (he) => {
          var le = _0(), de = v(qe(le));
          N(() => O(de, `App version ${t.keeping.latest ?? ""}, up to date.`)), _(he, le);
        };
        W(V, (he) => {
          t.keeping.latest && he(be);
        });
      }
      N(() => O(ee, `${t.keeping.sealed ? "Kept photos are encrypted. Signing out locks them" : "Signing out locks kept photos"} until you sign in again. `)), _(A, B);
    };
    W(H, (A) => {
      e(l) ? A(F) : e(o) ? A(C, 1) : A(j, -1);
    });
  }
  Bn(P, (A) => p(s, A), () => e(s)), _(n, P), It();
}
Bt(["click"]);
var k0 = /* @__PURE__ */ S('<div role="dialog" tabindex="-1"><!></div>');
function $r(n, t) {
  Nt(t, !0);
  let a = ie(t, "slim", 3, !1), r = /* @__PURE__ */ Q(null);
  kn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (g) => {
        const h = (1 - g) ** 3;
        return `opacity: ${Math.min(1, g * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = k0();
  let l;
  var i = f(o);
  Ao(i, () => t.children), Bn(o, (c) => p(r, c), () => e(r)), On(o, (c) => Ln?.(c)), N(() => {
    l = Ke(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    wl?.apply(this, c);
  }), Sa(1, o, () => s, () => ({ duration: 240 })), Sa(2, o, () => s, () => ({ duration: 120 })), _(n, o), It();
}
Bt(["keydown"]);
var x0 = /* @__PURE__ */ S('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function S0(n, t) {
  Nt(t, !0);
  let a = /* @__PURE__ */ Q(!1);
  const r = /* @__PURE__ */ U(() => Zd(t.size) / 100);
  function s(b) {
    const m = go(t.size, b);
    m !== null && t.onzoom(m);
  }
  function o(b) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    m && (b.preventDefault(), b.stopPropagation(), s(m));
  }
  var l = x0();
  let i, c;
  var u = f(l), d = f(u);
  mr(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), w = v(g, 2), x = f(w);
  mr(x, { name: "larger" }), N(
    (b, m) => {
      i = Ke(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Zt(l, "", c, { "--at": e(r) }), u.disabled = b, ve(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), gr(h, e(r) * 100), w.disabled = m;
    },
    [
      () => go(t.size, -1) === null,
      () => go(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", h, (b) => t.onzoom(Qd(b.currentTarget.valueAsNumber))), X("keydown", h, o), X("pointerdown", h, () => p(a, !0)), X("pointerup", h, () => p(a, !1)), Pt("pointercancel", h, () => p(a, !1)), X("change", h, () => p(a, !1)), X("click", w, () => s(1)), _(n, l), It();
}
Bt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const xs = (n, t = Jt, a = Jt, r = Jt, s) => {
  let o = /* @__PURE__ */ xo(() => ki(s?.(), !1));
  var l = T0(), i = f(l);
  mr(i, {
    get name() {
      return t();
    }
  }), N(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), _(n, l);
}, qc = (n, t = Jt, a = Jt, r = Jt, s = Jt) => {
  var o = P0();
  kt(o, 21, a, (l) => l.value, (l, i) => {
    var c = R0();
    let u;
    var d = f(c);
    N(() => {
      u = Ke(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), O(d, e(i).label);
    }), X("click", c, () => s()(e(i).value)), _(l, c);
  }), N(() => ve(o, "aria-label", t())), _(n, o);
};
var M0 = /* @__PURE__ */ S('<span class="badge svelte-cmxzsd"> </span>'), E0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <!></button>'), T0 = /* @__PURE__ */ S('<button class="tool svelte-cmxzsd"><!></button>'), A0 = /* @__PURE__ */ S("<!> <!> <!>", 1), R0 = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), P0 = /* @__PURE__ */ S('<div class="segments" role="radiogroup" data-row=""></div>'), z0 = /* @__PURE__ */ S('<button aria-label="People"><!></button>'), O0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!></button>'), L0 = /* @__PURE__ */ S('<button><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd"> </span></span></button>'), C0 = /* @__PURE__ */ S('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), N0 = /* @__PURE__ */ S('<div class="chips svelte-cmxzsd"></div>'), I0 = /* @__PURE__ */ S('<small class="svelte-cmxzsd"> </small>'), D0 = /* @__PURE__ */ S('<strong class="svelte-cmxzsd"> </strong> <!>', 1), j0 = /* @__PURE__ */ S('<strong class="svelte-cmxzsd">Tap photos</strong>'), F0 = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd">Stack</button>'), B0 = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd"> </button>'), H0 = /* @__PURE__ */ S('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), q0 = /* @__PURE__ */ S('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), U0 = /* @__PURE__ */ S("<!> <!> <!> <!>", 1), W0 = /* @__PURE__ */ S("<!> <!> <!> <!> <!>", 1), Y0 = /* @__PURE__ */ S('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), K0 = /* @__PURE__ */ S('<button class="clear svelte-cmxzsd">Accounts</button>'), G0 = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2>Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), V0 = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), X0 = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><!></section>'), J0 = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Z0 = /* @__PURE__ */ S('<div class="head"><h2>Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Q0 = /* @__PURE__ */ S('<div class="styles svelte-cmxzsd"><!></div>'), $0 = /* @__PURE__ */ S('<div class="stacks svelte-cmxzsd"><!></div>'), e_ = /* @__PURE__ */ S('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function t_(n, t) {
  Nt(t, !0);
  const a = (Se, Me = Jt, et = Jt, Ye = Jt, Ze) => {
    let it = /* @__PURE__ */ xo(() => ki(Ze?.(), 0));
    var Et = E0();
    let Ut;
    var Ot = f(Et);
    mr(Ot, {
      get name() {
        return et();
      }
    });
    var Wt = v(Ot, 2);
    {
      var zt = (bt) => {
        var Ft = M0(), un = f(Ft);
        N(() => O(un, e(it))), _(bt, Ft);
      };
      W(Wt, (bt) => {
        e(it) && bt(zt);
      });
    }
    N(() => {
      Ut = Ke(Et, 1, "tool svelte-cmxzsd", null, Ut, { on: e(he) === Me() }), ve(Et, "aria-label", Ye()), ve(Et, "aria-expanded", e(he) === Me());
    }), X("click", Et, (bt) => Je(Me(), bt)), _(Se, Et);
  }, r = (Se) => {
    var Me = A0(), et = qe(Me);
    a(et, () => "stacks", () => "stacks", () => "Stacks");
    var Ye = v(et, 2);
    a(Ye, () => "zoom", () => "zoom", () => "Zoom");
    var Ze = v(Ye, 2);
    xs(Ze, () => e(ze) === "dark" ? "sun" : "moon", () => e(ze) === "dark" ? "White background" : "Black background", () => () => p(ze, Ni(e(ze) === "dark" ? "light" : "dark"), !0)), _(Se, Me);
  };
  let s = ie(t, "facets", 3, null), o = ie(t, "filters", 19, () => ({})), l = ie(t, "sort", 3, "newest"), i = ie(t, "dates", 3, null), c = ie(t, "stacking", 19, () => ({ on: !1, level: null })), u = ie(t, "total", 3, null), d = ie(t, "tiles", 3, null), g = ie(t, "stacked", 3, null), h = ie(t, "loading", 3, !1), w = ie(t, "day", 3, null), x = ie(t, "selecting", 3, !1), b = ie(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ie(t, "onfilter", 3, () => {
  }), y = ie(t, "onsort", 3, () => {
  }), M = ie(t, "mixes", 3, null), E = ie(t, "mix", 19, () => ({})), z = ie(t, "onmix", 3, () => {
  }), I = ie(t, "ondates", 3, () => {
  }), T = ie(t, "onstack", 3, () => {
  }), P = ie(t, "onzoom", 3, () => {
  }), H = ie(t, "onclear", 3, () => {
  }), F = ie(t, "onday", 3, () => {
  }), C = ie(t, "onleaveday", 3, () => {
  }), j = ie(t, "onselecting", 3, () => {
  }), A = ie(t, "oncopy", 3, () => {
  }), B = ie(t, "onstackthese", 3, null), D = ie(t, "ontakeout", 3, null), $ = ie(t, "seeingOut", 3, !1), ae = ie(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), J = ie(t, "onnot", 3, () => {
  }), te = ie(t, "fixing", 3, !1), fe = ie(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), Y = ie(
    t,
    "onpeople",
    3,
    null
    // the same
  ), K = ie(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ee = ie(t, "onkeep", 3, () => {
  }), V = ie(t, "onlookkeep", 3, () => {
  }), be = ie(
    t,
    "onupdate",
    3,
    () => {
    }
    // or to do it now
  ), he = /* @__PURE__ */ Q(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), le = /* @__PURE__ */ Q(0), de = null, pe = /* @__PURE__ */ Q(null), ze = /* @__PURE__ */ Q(Ht(Ci())), Z = /* @__PURE__ */ Q(
    !1
    // the corner's icon has opened into its words
  );
  const we = /* @__PURE__ */ U(() => d() ?? u()), ue = /* @__PURE__ */ U(() => c().on ? g() ?? 0 : 0), _e = /* @__PURE__ */ U(() => jd(s(), o())), Xe = /* @__PURE__ */ U(() => Fd(e(_e), o())), $e = /* @__PURE__ */ U(() => x() && !w()), Oe = /* @__PURE__ */ U(() => !!(K()?.app && K().closed)), Ae = (Se, Me) => `${ft(Se)} ${Se === 1 ? Me : Me + "s"}`, Qe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ee = /* @__PURE__ */ U(() => s()?.sorts ?? []), Ge = /* @__PURE__ */ U(() => e(Ee).flatMap((Se, Me) => Me % 2 ? [] : [
    {
      name: Qe[Se.value] ?? Se.label,
      ways: e(Ee).slice(Me, Me + 2)
    }
  ])), tt = /* @__PURE__ */ U(() => e(Ge).find(({ ways: Se }) => Se.some((Me) => Me.value === l()))), gt = /* @__PURE__ */ U(() => e(Ee).find((Se) => Se.value === l())?.label ?? "");
  function Ie(Se) {
    m()(Se.dimension, o()[Se.dimension].filter((Me) => Me !== Se.value));
  }
  function Je(Se, Me) {
    de = Me.currentTarget;
    const { left: et, width: Ye } = de.getBoundingClientRect();
    p(le, et + Ye / 2), p(he, e(he) === Se ? "" : Se, !0);
  }
  Tt(() => e(he) ? _s(() => p(he, "")) : void 0), Tt(() => e($e) && !e(he) ? _s(() => j()(!1)) : void 0);
  function me(Se) {
    Se.key !== "Escape" || !e(he) || (p(he, ""), de?.focus({ preventScroll: !0 }));
  }
  function ke() {
    e(Z) && fe()(), p(Z, !e(Z));
  }
  Tt(() => {
    if (!e(Z)) return;
    const Se = setTimeout(() => p(Z, !1), 5e3);
    return () => clearTimeout(Se);
  });
  function Pe(Se) {
    Se.target.closest(".out") || p(Z, !1), !(!e(he) || Se.target.closest(".popover, .pill, .corner")) && (Se.preventDefault(), Se.stopPropagation(), p(he, ""));
  }
  Tt(() => {
    w()?.day, e($e), p(he, "");
  }), Tt(() => document.documentElement.style.setProperty("--rail", e(he) || e(Z) ? "hidden" : "visible"));
  const Fe = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  kn(() => {
    const Se = document.documentElement.style, Me = new ResizeObserver(() => Se.setProperty("--header-h", `calc(${e(pe).offsetHeight}px - var(--header-top))`));
    Me.observe(e(pe));
    for (const [et, Ye] of Object.entries(Fe)) Se.setProperty(et, Ye);
    return () => {
      Me.disconnect();
      for (const et in Fe) Se.removeProperty(et);
    };
  });
  var rt = e_();
  Pt("keydown", pn, me), Pt("click", pn, Pe, !0);
  var nt = qe(rt);
  let wt;
  var se = f(nt);
  let re;
  var Re = f(se), De = v(se, 2), ct = f(De), yt = v(De, 2);
  {
    var Ue = (Se) => {
      var Me = z0();
      let et;
      var Ye = f(Me);
      mr(Ye, { name: "person" }), N(() => et = Ke(Me, 1, "corner svelte-cmxzsd", null, et, { away: e(Z), beside: K() })), X("click", Me, () => Y()()), _(Se, Me);
    };
    W(yt, (Se) => {
      Y() && !w() && Se(Ue);
    });
  }
  var Ne = v(yt, 2);
  {
    var ut = (Se) => {
      var Me = O0();
      let et;
      var Ye = f(Me);
      mr(Ye, { name: "keep" }), N(() => {
        et = Ke(Me, 1, "corner svelte-cmxzsd", null, et, { away: e(Z), marked: e(Oe) }), ve(Me, "aria-label", e(Oe) ? "Photos on this phone. The app has an update" : "Photos on this phone"), ve(Me, "aria-expanded", e(he) === "keep");
      }), X("click", Me, (Ze) => Je("keep", Ze)), _(Se, Me);
    };
    W(Ne, (Se) => {
      K() && !w() && Se(ut);
    });
  }
  var ht = v(Ne, 2);
  {
    var St = (Se) => {
      var Me = L0();
      let et;
      var Ye = f(Me);
      mr(Ye, { name: "out" });
      var Ze = v(Ye), it = f(Ze), Et = f(it);
      N(() => {
        et = Ke(Me, 1, "out svelte-cmxzsd", null, et, { open: e(Z) }), ve(Me, "aria-label", $a ? "Stop viewing" : "Sign out"), ve(Me, "aria-expanded", e(Z)), O(Et, $a ? "Stop viewing" : "Sign out");
      }), X("click", Me, ke), _(Se, Me);
    };
    W(ht, (Se) => {
      fe() && !w() && Se(St);
    });
  }
  var pt = v(ht, 2);
  {
    var ne = (Se) => {
      var Me = N0();
      kt(Me, 21, () => e(Xe), (et) => et.dimension + " " + et.value, (et, Ye) => {
        var Ze = C0(), it = f(Ze), Et = f(it);
        N(() => {
          ve(Ze, "aria-label", `Remove ${e(Ye).title ?? ""}: ${e(Ye).label ?? ""}`), O(Et, e(Ye).label);
        }), X("click", Ze, () => Ie(e(Ye))), _(et, Ze);
      }), _(Se, Me);
    };
    W(pt, (Se) => {
      e(Xe).length && !w() && Se(ne);
    });
  }
  Bn(nt, (Se) => p(pe, Se), () => e(pe));
  var xe = v(nt, 2);
  let Be;
  var at = f(xe);
  {
    var mt = (Se) => {
      var Me = q0(), et = qe(Me);
      xs(et, () => "close", () => "Stop selecting", () => () => j()(!1));
      var Ye = v(et, 2), Ze = f(Ye);
      {
        var it = (Wt) => {
          var zt = D0(), bt = qe(zt), Ft = f(bt), un = v(bt, 2);
          {
            var Mn = (fn) => {
              var Cn = I0(), Tn = f(Cn);
              N((Vt) => O(Tn, Vt), [() => Ae(b().stacks, "stack")]), _(fn, Cn);
            };
            W(un, (fn) => {
              b().stacks && fn(Mn);
            });
          }
          N((fn) => O(Ft, fn), [() => Ae(b().photos, "photo")]), _(Wt, zt);
        }, Et = (Wt) => {
          var zt = j0();
          _(Wt, zt);
        };
        W(Ze, (Wt) => {
          b().photos ? Wt(it) : Wt(Et, -1);
        });
      }
      var Ut = v(Ye, 2);
      {
        var Ot = (Wt) => {
          var zt = H0(), bt = qe(zt);
          {
            var Ft = (Vt) => {
              a(Vt, () => "who", () => "person", () => "Who is not in these photos");
            };
            W(bt, (Vt) => {
              ae().all.length && Vt(Ft);
            });
          }
          var un = v(bt, 2), Mn = v(un, 2);
          {
            var fn = (Vt) => {
              var gn = F0();
              N(() => gn.disabled = te()), X("click", gn, () => B()()), _(Vt, gn);
            };
            W(Mn, (Vt) => {
              B() && Vt(fn);
            });
          }
          var Cn = v(Mn, 2);
          {
            var Tn = (Vt) => {
              var gn = B0(), $t = f(gn);
              N(() => {
                gn.disabled = te(), O($t, $() ? "Put back" : "Take out");
              }), X("click", gn, () => D()()), _(Vt, gn);
            };
            W(Cn, (Vt) => {
              D() && Vt(Tn);
            });
          }
          X("click", un, () => A()()), _(Wt, zt);
        };
        W(Ut, (Wt) => {
          b().photos && Wt(Ot);
        });
      }
      _(Se, Me);
    }, _t = (Se) => {
      var Me = U0(), et = qe(Me);
      xs(et, () => "close", () => "Back to all photos", () => () => C()());
      var Ye = v(et, 2);
      xs(Ye, () => "back", () => "Previous day", () => () => F()(w().previous), () => !w().previous);
      var Ze = v(Ye, 2);
      xs(Ze, () => "next", () => "Next day", () => () => F()(w().next), () => !w().next);
      var it = v(Ze, 2);
      r(it), _(Se, Me);
    }, lt = (Se) => {
      var Me = W0(), et = qe(Me);
      a(et, () => "filters", () => "filter", () => "Filters", () => e(Xe).length);
      var Ye = v(et, 2);
      a(Ye, () => "sort", () => "sort", () => "Sort");
      var Ze = v(Ye, 2);
      {
        var it = (Ot) => {
          a(Ot, () => "mix", () => "mix", () => "Style");
        };
        W(Ze, (Ot) => {
          M() && Ot(it);
        });
      }
      var Et = v(Ze, 2);
      r(Et);
      var Ut = v(Et, 2);
      xs(Ut, () => "select", () => "Select", () => () => j()(!0)), _(Se, Me);
    };
    W(at, (Se) => {
      e($e) ? Se(mt) : w() ? Se(_t, 1) : Se(lt, -1);
    });
  }
  On(xe, (Se) => Ln?.(Se));
  var At = v(xe, 2);
  {
    var je = (Se) => {
      $r(Se, {
        label: "Filters",
        get from() {
          return e(le);
        },
        children: (Me, et) => {
          var Ye = G0(), Ze = qe(Ye), it = v(f(Ze), 2);
          {
            var Et = (zt) => {
              var bt = Y0(), Ft = qe(bt), un = f(Ft), Mn = v(Ft, 2);
              N((fn) => O(un, fn), [
                () => e(we) === null ? "" : Ae(e(we), "photo")
              ]), X("click", Mn, () => H()()), _(zt, bt);
            }, Ut = (zt) => {
              var bt = K0();
              X("click", bt, () => location.assign("/accounts")), _(zt, bt);
            };
            W(it, (zt) => {
              e(Xe).length ? zt(Et) : us && zt(Ut, 1);
            });
          }
          var Ot = v(Ze, 2), Wt = f(Ot);
          Bd(Wt, {
            get dimensions() {
              return e(_e);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), _(Me, Ye);
        },
        $$slots: { default: !0 }
      });
    }, vt = (Se) => {
      $r(Se, {
        label: "Sort",
        get from() {
          return e(le);
        },
        children: (Me, et) => {
          var Ye = Z0(), Ze = v(qe(Ye), 2), it = f(Ze);
          kt(it, 21, () => e(Ge), (zt) => zt.name, (zt, bt) => {
            var Ft = V0();
            let un;
            var Mn = f(Ft), fn = f(Mn);
            N(() => {
              un = Ke(Ft, 1, "item svelte-cmxzsd", null, un, { on: e(bt) === e(tt) }), ve(Ft, "aria-checked", e(bt) === e(tt)), O(fn, e(bt).name);
            }), X("click", Ft, () => e(bt) !== e(tt) && y()(e(bt).ways[0].value)), _(zt, Ft);
          });
          var Et = v(it, 2);
          {
            var Ut = (zt) => {
              var bt = X0(), Ft = f(bt);
              qc(Ft, () => "Order", () => e(tt).ways, l, y), _(zt, bt);
            };
            W(Et, (zt) => {
              e(tt) && zt(Ut);
            });
          }
          var Ot = v(Et, 2);
          {
            var Wt = (zt) => {
              var bt = J0(), Ft = v(f(bt), 2);
              qc(Ft, () => "Dates", () => Fi, i, I), Sa(3, bt, () => e0, () => ({ duration: 200 })), _(zt, bt);
            };
            W(Ot, (zt) => {
              i() !== null && zt(Wt);
            });
          }
          _(Me, Ye);
        },
        $$slots: { default: !0 }
      });
    }, Dt = (Se) => {
      $r(Se, {
        label: "Style",
        get from() {
          return e(le);
        },
        children: (Me, et) => {
          var Ye = Q0(), Ze = f(Ye);
          Ud(Ze, {
            get groups() {
              return M();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return z();
            }
          }), _(Me, Ye);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (Se) => {
      $r(Se, {
        label: "Stacks",
        get from() {
          return e(le);
        },
        children: (Me, et) => {
          var Ye = $0(), Ze = f(Ye);
          {
            let it = /* @__PURE__ */ U(() => s()?.stacking), Et = /* @__PURE__ */ U(() => !h() && u() !== null && u() === d());
            Wd(Ze, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(it);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(Et);
              },
              get onstack() {
                return T();
              }
            });
          }
          _(Me, Ye);
        },
        $$slots: { default: !0 }
      });
    }, xt = (Se) => {
      $r(Se, {
        label: "Photos on this phone",
        get from() {
          return e(le);
        },
        children: (Me, et) => {
          y0(Me, {
            get keeping() {
              return K();
            },
            get onkeep() {
              return ee();
            },
            get onlook() {
              return V();
            },
            get onupdate() {
              return be();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Gt = (Se) => {
      $r(Se, {
        label: "Who is not in these photos",
        get from() {
          return e(le);
        },
        children: (Me, et) => {
          Yd(Me, {
            get people() {
              return ae().all;
            },
            get disabled() {
              return te();
            },
            onnot: (Ye) => {
              p(he, ""), J()(Ye);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, an = (Se) => {
      $r(Se, {
        label: "Zoom",
        get from() {
          return e(le);
        },
        slim: !0,
        children: (Me, et) => {
          S0(Me, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    W(At, (Se) => {
      e(he) === "filters" ? Se(je) : e(he) === "sort" ? Se(vt, 1) : e(he) === "mix" && M() ? Se(Dt, 2) : e(he) === "stacks" ? Se(Rt, 3) : e(he) === "keep" && K() ? Se(xt, 4) : e(he) === "who" && ae().all.length ? Se(Gt, 5) : e(he) === "zoom" && Se(an, 6);
    });
  }
  N(
    (Se, Me) => {
      wt = Ke(nt, 1, "title svelte-cmxzsd", null, wt, { three: Y() && K() && !w() }), ve(se, "aria-busy", h()), re = Ke(se, 1, "svelte-cmxzsd", null, re, { loading: h() }), O(Re, Se), O(ct, Me), Be = Ke(xe, 1, "glass pill svelte-cmxzsd", null, Be, { picking: e($e) });
    },
    [
      () => w() ? wr(w().day, "short") : e(we) === null ? "Photos" : Ae(e(we), "photo"),
      () => [
        $a && `Viewing as ${$a}`,
        w() ? e(we) !== null && Ae(e(we), "photo") : e(gt),
        e(ue) > 0 && Ae(e(ue), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), _(n, rt), It();
}
Bt(["click"]);
const po = 12, $d = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function n_(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(po)), o = new Uint8Array(await crypto.subtle.encrypt($d(s, t, a), n, r)), l = new Uint8Array(po + o.length);
  return l.set(s), l.set(o, po), l;
}
async function a_(n, t, a, r) {
  return crypto.subtle.decrypt($d(new Uint8Array(r, 0, po), t, a), n, new Uint8Array(r, po));
}
const Xi = "index.json", r_ = /^(sealed|pictures)-(\d+|full)$/, yl = () => navigator.storage.getDirectory(), Ji = (n, t) => `${t ? "pictures" : "sealed"}-${Po(n)}`;
async function Zi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await yl()).keys()
  ) {
    const [, r, s] = r_.exec(a) ?? [];
    n.includes(r) && t.add(Md(s));
  }
  return [...t];
}
const ef = () => Zi(["sealed", "pictures"]), tf = () => Zi(["pictures"]);
async function gi(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await yl()).getDirectoryHandle(Ji(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Xi)).getFile()).text());
  } catch (o) {
    if (o.name !== "NotFoundError" && !(o instanceof SyntaxError)) throw o;
  }
  return { folder: r, packs: s };
}
async function nf(n) {
  (await tf()).includes(n) && await (await yl()).removeEntry(Ji(n, !0), { recursive: !0 });
}
async function af(n) {
  await nf(n), (await Zi(["sealed"])).includes(n) && await (await yl()).removeEntry(Ji(n, !1), { recursive: !0 });
}
class zs extends Error {
}
async function rf(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new zs("could not be written", { cause: r });
  }
}
let s_ = 0;
async function sf(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => n_(t, Po(a), l, i))), o = `${Date.now().toString(36)}-${s_++}`;
  try {
    await rf(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function o_(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function l_(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await a_(t, Po(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const of = (n, t) => rf(n, Xi, JSON.stringify(t));
async function pi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Xi && t.add(a);
  return t;
}
async function Go(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const i_ = {
  goesOn: !0,
  can: () => !0,
  app: () => na.version?.() ?? 1,
  // which the first does not say
  update: () => na.update?.(),
  byItself: () => (na.version?.() ?? 1) > 5,
  // version 5 asks for it where it no longer is
  level: () => Md(na.level()),
  choose: (n) => na.keep(Po(n)),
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
    for (const n of await ef()) await af(n);
    return null;
  }
};
function c_(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const lf = "photos.keep", u_ = 4, cf = 3e3, uf = 3e7, Nl = () => Math.max(0, Number(localStorage.getItem(lf)) || 0), ll = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function mi({ folder: n, packs: t }) {
  await of(n, t), ll();
}
async function d_({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${Po(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = c_(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await sf(t.folder, r, n, c));
}
const Il = (n) => n.reduce((t, a) => t + a, 0);
async function df(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: u_ }, () => t(r).catch(o))), s;
}
async function f_(n, t, a) {
  const r = [];
  for (const i of await tf()) {
    const { folder: c, packs: u } = await gi(i, { plain: !0 }), d = await pi(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: g }) => d.has(g)) });
  }
  if (!r.length) return;
  const s = Il(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > uf ? await ff() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await gi(i, { create: !0 }), g = await pi(d.folder);
      d.packs = d.packs.filter(({ name: M }) => g.delete(M)), await Go(d.folder, g);
      const h = new Set(d.packs.flatMap(({ ids: M }) => M)), w = [];
      let x = performance.now();
      const b = async () => {
        for (let M = !1; ; M = !0) {
          const E = w.splice(0);
          try {
            await mi(d), await Go(c, E.map(({ pack: z }) => z.name));
          } catch (z) {
            const I = E.pop();
            if (!(z instanceof zs) || !I) throw z;
            if (w.unshift(...E), u.push(I.pack), o -= Il(I.pack.sizes), !I.sealed) continue;
            d.packs.splice(d.packs.indexOf(I.sealed), 1), await Go(d.folder, [I.sealed.name]);
            continue;
          }
          if (M && !E.length) throw new zs("no room for a pack and the index");
          return E.length;
        }
      };
      let m = Promise.resolve(0);
      const y = () => (x = performance.now(), m = m.catch(() => 0).then(b));
      for (; ; ) {
        const M = await df(t, async (z) => {
          for (let I; !z.aborted && (I = u.shift()); ) {
            try {
              const T = I.ids.every((H) => h.has(H)) ? null : await o_(c, I), P = T && await sf(d.folder, n, i, T);
              P && d.packs.push(P), w.push({ pack: I, sealed: P });
            } catch (T) {
              throw u.push(I), T;
            }
            o += Il(I.sizes), a({ done: o }), performance.now() - x > cf && await y();
          }
        }), E = await y();
        if (t.aborted) return;
        if (!M && !u.length) break;
        if (M && !(M instanceof zs)) throw M;
        if (!E) throw M ?? new zs("no room for the index");
      }
      await nf(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  ll();
}
async function ff() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const v_ = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Nl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(lf, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Nl();
    for (const g of await ef()) g > l && await af(g);
    if (ll(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await f_(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: g, bytes: h, photos: w } of i) {
      if (g > l || !w.length) continue;
      const { folder: x, packs: b } = await gi(g, { create: !0 }), m = await pi(x);
      let y = b.filter(({ name: T }) => m.has(T));
      await l_(x, t, g, y) || (y = []);
      const { good: M, missing: E } = Hh(w, y);
      for (const { name: T } of M) m.delete(T);
      await Go(x, m), M.length < b.length && await of(x, M);
      const z = { folder: x, packs: M }, I = h / w.length;
      d += h, u += I * (w.length - E.length);
      for (const T of Bh(E, Fh(g))) c.push({ size: z, edge: g, list: T, each: I });
    }
    return ll(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (g) => {
      const h = new Set(c.map(({ size: x }) => x)), w = d - u > uf ? await ff() : null;
      try {
        await g();
        let x = performance.now();
        const b = await df(n, async (m) => {
          for (let y; !m.aborted && (y = c.shift()); ) {
            if (o(), Nl() !== l) return void s();
            await d_(y, t, m), u += y.each * y.list.length, m.aborted || r({ done: u }), !(performance.now() - x < cf) && (x = performance.now(), await mi(y.size));
          }
        });
        for (const m of h) await mi(m).catch(() => {
        });
        if (b) throw b;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, wn = na ? i_ : v_, Io = "photos.keep.views", h_ = 3e4, g_ = 5 * 6e4, p_ = () => "serviceWorker" in navigator && "caches" in window && wn.can();
class Dl extends Error {
}
function m_({ onState: n, onSaid: t, views: a }) {
  const r = { level: wn.level(), offers: null, unasked: !1, app: 0, have: wn.app(), latest: 0, updating: "", byItself: !1, state: "", done: 0, total: 0, closed: wn.goesOn, sealed: !wn.goesOn || wn.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1, d = 0;
  const g = (j) => {
    Object.assign(r, j), n({ ...r });
  }, h = wn.follow ? () => {
  } : g, w = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), x = () => {
    if (w()) throw new Dl();
  }, b = () => navigator.serviceWorker.controller;
  function m() {
    return new Promise((j) => {
      const { port1: A, port2: B } = new MessageChannel();
      A.onmessage = ({ data: D }) => j(D), b().postMessage({ ask: "check", key: !!(wn.needsKey && wn.level()) }, [B]);
    });
  }
  async function y() {
    if (!b()) return;
    i = Date.now();
    const j = await m();
    if (t(j), !j.signedOut) {
      if (wn.signedIn?.(j.who), j.app && (d = j.app, E()), !j.offline)
        return l = j.key ?? null, I(j.mark);
      i = 0, wn.level() && r.state !== "kept" && h({ state: "offline" });
    }
  }
  async function M(j) {
    const A = await fetch("/api/pictures", { signal: j });
    if (!A.ok) throw new Error(`/api/pictures ${A.status}`);
    const B = await A.json(), D = qh(B);
    return d = B.app?.version ?? 0, g({ offers: Uh(D), unasked: !1 }), E(), D;
  }
  function E() {
    if (!d) return;
    const j = d > wn.app();
    g({
      app: j ? d : 0,
      latest: j || !wn.update ? 0 : wn.app(),
      byItself: wn.byItself?.() ?? !1
    });
  }
  async function z() {
    E();
    const j = await fetch("/api/mark", { cache: "no-store" });
    j.ok && (d = (await j.json()).app ?? d, E());
  }
  function I(j = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: A } = s;
    u = !1;
    const B = () => navigator.locks.request("keep", { signal: A }, () => T(A, j));
    return o = o.then(B).catch((D) => {
      if (A.aborted) return;
      const $ = D instanceof zs;
      u = D instanceof Dl;
      const ae = $ ? "full" : u ? "wifi" : "offline";
      h(r.state === "sealing" ? { state: ae, done: 0, total: 0 } : { state: ae }), !$ && !u && (c = setTimeout(() => I(j), h_));
    }), o;
  }
  async function T(j, A) {
    if (j.aborted) return;
    const B = wn.level();
    g({ level: B });
    const D = await wn.settle({ signal: j, key: l, read: M, show: h, again: () => I(), wifi: x });
    if (!B || j.aborted) return;
    if (w()) {
      if (D) throw new Dl();
      u = await H(A);
      return;
    }
    const $ = () => F(j, A);
    await (D ? D($) : $());
  }
  const P = (j) => `${j} ${JSON.stringify(a().map((A) => A(null)))}`, H = async (j) => !!j && (localStorage.getItem(Io) !== P(j) || !await caches.has(Ih(j)));
  async function F(j, A) {
    if (!await H(A)) return;
    localStorage.removeItem(Io);
    const B = P(A);
    for (const D of a())
      for (let $ = null; ; ) {
        x();
        const ae = await fetch(D($), { signal: j, priority: "low", headers: { [Dh]: "1" } });
        if (!ae.ok) throw new Error(`the lists ${ae.status}`);
        if ($ = (await ae.json()).next, !$) break;
      }
    localStorage.setItem(Io, B);
  }
  const C = () => {
    document.hidden || navigator.onLine && (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > g_) && y();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(j) {
      wn.follow ? wn.follow(g) : g({}), navigator.serviceWorker.addEventListener("message", ({ data: A }) => A.news ? y() : t(A)), document.addEventListener("visibilitychange", C), window.addEventListener("online", C), navigator.connection?.addEventListener?.("change", C), navigator.serviceWorker.addEventListener("controllerchange", () => i && y()), j && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, b() || await new Promise((A) => navigator.serviceWorker.addEventListener("controllerchange", A, { once: !0 })), await y();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => (r.offers ? z() : M()).catch(() => r.offers || g({ unasked: !0 })),
    /** Gets the app there is, or a later one. The browser is given a link that needs no sign-in, as it may leave the
     * download to something that has none. The app opens it outside, where it is of another address than the page. */
    async update() {
      if (g({ updating: "working" }), wn.byItself?.()) return wn.update();
      try {
        const j = await fetch("/api/app", { cache: "no-store" });
        if (!j.ok) throw new Error(`/api/app ${j.status}`);
        const { path: A, outside: B } = await j.json();
        location.assign(`${wn.goesOn ? B : ""}${A}`), g({ updating: "" });
      } catch {
        g({ updating: "failed" });
      }
    },
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(j) {
      return wn.choose(j), localStorage.removeItem(Io), g({ level: j }), h({ state: j ? "working" : "" }), b() && j ? y() : I();
    },
    /** After a sign-out that did not go through. */
    resume: y,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && wn.lock?.(), wn.level() > 0 && !!b();
    }
  };
}
const __ = [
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
], Uc = "That photo is no longer in the library.", Wc = "The file for that photo is not where it should be.", w_ = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Uc,
  "/api/reveal 404": Uc,
  "/api/reveal 403": Wc,
  "/api/reveal 409": Wc
};
function b_(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = __.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: w_[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function y_(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function k_(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = y_ } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = x_(n), h = n.clientWidth / a.width / g, w = n.clientHeight / a.height / g, x = t.left + t.width * u, b = t.top + t.height * d, m = a.left + a.width * u, y = a.top + a.height * d, M = (x - m) * h, E = (b - y) * w, z = t.width / a.width, I = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + E * E)) : o,
    easing: l,
    css: (T, P) => {
      var H = P * M, F = P * E, C = T + P * z, j = T + P * I;
      return `transform: ${c} translate(${H}px, ${F}px) scale(${C}, ${j});`;
    }
  };
}
function x_(n) {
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
const S_ = 0.92;
async function M_(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * S_ : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const E_ = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, T_ = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, A_ = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var R_ = /* @__PURE__ */ ea('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), P_ = /* @__PURE__ */ ea('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), z_ = /* @__PURE__ */ ea('<path d="M9 5.6v4M9 12.1v.1"></path>'), O_ = /* @__PURE__ */ S('<span class="n svelte-90l7ri"> </span>'), L_ = /* @__PURE__ */ S('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), C_ = /* @__PURE__ */ S('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function N_(n, t) {
  Nt(t, !0);
  let a = ie(t, "state", 3, null), r = ie(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = ie(t, "pixels", 3, 0), o = ie(t, "shown", 3, !1), l = ie(t, "corner", 19, () => ({ x: 0, y: 0 })), i = ie(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ U(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ U(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = C_();
  let h;
  var w = f(g);
  let x;
  var b = f(w);
  {
    var m = (y) => {
      var M = L_(), E = qe(M);
      let z;
      var I = v(f(E));
      {
        var T = ($) => {
          var ae = R_();
          ve(ae, "stroke-dasharray", c);
          let J;
          N(() => J = Zt(ae, "", J, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), _($, ae);
        };
        W(I, ($) => {
          a() !== "failed" && $(T);
        });
      }
      var P = v(I);
      {
        var H = ($) => {
          var ae = P_();
          _($, ae);
        };
        W(P, ($) => {
          e(u) && $(H);
        });
      }
      var F = v(P);
      {
        var C = ($) => {
          var ae = z_();
          _($, ae);
        };
        W(F, ($) => {
          a() === "failed" && $(C);
        });
      }
      var j = v(E, 2), A = f(j), B = v(j, 2);
      {
        var D = ($) => {
          var ae = O_(), J = f(ae);
          N((te) => O(J, te), [() => T_(s())]), _($, ae);
        };
        W(B, ($) => {
          a() === "full" && $(D);
        });
      }
      N(() => {
        z = Ke(E, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), O(A, e(d));
      }), _(y, M);
    };
    W(b, (y) => {
      o() && y(m);
    });
  }
  On(w, (y) => Ln?.(y)), N(() => {
    h = Zt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ke(w, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), _(n, g), It();
}
function I_(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function D_(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function j_(n) {
  return { action: "remove", photos: [n.s] };
}
function F_(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function B_(n) {
  return n?.endsWith("-alone") ?? !1;
}
const H_ = 25;
function Yc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = bl(o) * a;
    s + In + l > t && (r.push([]), s = -In), r.at(-1).push(l), s += In + l;
  }
  return r;
}
function Kc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(bl)));
  const o = (d) => {
    const g = Yc(n, t, d).length;
    return g * d + In * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < H_ && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = Yc(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + In * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - In * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((w) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + g * (r + In)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return h += w + In, x;
    });
  });
}
function Gc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function q_(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const ns = { scale: 1, x: 0, y: 0 }, U_ = 8, W_ = 2, Y_ = 2e-3, K_ = 0.01, G_ = 33, V_ = (n, t, a) => Math.max(U_, W_ * t / (Math.max(n.w, n.h, 1) * a)), X_ = 2.5, J_ = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? G_ : 1) * (a && Math.abs(n) < 50 ? K_ : Y_));
function Vc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function fo(n, t, a, r, s) {
  return n.scale <= 1 ? ns : {
    scale: n.scale,
    x: Vc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Vc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Z_(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return fo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const Q_ = 8, $_ = 300, ew = 40, tw = 60;
function nw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, m] = [...s.values()];
    return m ? { x: (b.x + m.x) / 2, y: (b.y + m.y) / 2, gap: Math.max(1, Math.hypot(b.x - m.x, b.y - m.y)) } : b && { ...b, gap: 0 };
  }
  function g({ pointerId: b, clientX: m, clientY: y, timeStamp: M }) {
    s.set(b, { x: m, y }), i = s.size > 1, l = { x: m, y }, c = { x: 0, y: 0, at: M }, o = d();
  }
  function h({ pointerId: b, clientX: m, clientY: y, timeStamp: M }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: m, y }), !i) {
      if (Math.hypot(m - l.x, y - l.y) < Q_) return;
      i = !0, o = d(), c.at = M;
      return;
    }
    const E = d(), [z, I] = [E.x - o.x, E.y - o.y];
    if (s.size > 1) n(E.gap / o.gap, o, z, I);
    else {
      const T = Math.max(1, M - c.at);
      c = { x: c.x * 0.3 + z / T * 0.7, y: c.y * 0.3 + I / T * 0.7, at: M }, t(z, I);
    }
    o = E;
  }
  function w({ pointerId: b, clientX: m, clientY: y, timeStamp: M }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - c.at < tw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const E = u !== null && M - u.at < $_ && Math.hypot(m - u.x, y - u.y) < ew;
    u = E ? null : { x: m, y, at: M }, r({ x: m, y }, E);
  }
  function x({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: w, cancel: x, moved: () => i };
}
const jl = (n) => {
  var t = aw();
  _(n, t);
};
var aw = /* @__PURE__ */ ea('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), rw = /* @__PURE__ */ S('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), sw = /* @__PURE__ */ S('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), ow = /* @__PURE__ */ S('<button class="picture svelte-5g1i2z" type="button"><!></button>'), lw = /* @__PURE__ */ S('<div class="picture svelte-5g1i2z"><!></div>'), iw = /* @__PURE__ */ S('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), cw = /* @__PURE__ */ S('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), uw = /* @__PURE__ */ S('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), dw = /* @__PURE__ */ S("<div><!> <!></div>"), fw = /* @__PURE__ */ S('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), vw = /* @__PURE__ */ S('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), hw = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), gw = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), pw = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z"> </button>'), mw = /* @__PURE__ */ S('<button class="reset svelte-5g1i2z" type="button"> </button>'), _w = /* @__PURE__ */ S('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function ww(n, t) {
  Nt(t, !0);
  const a = (oe, Ce = Jt, We = Jt, Mt = Jt) => {
    var jt = sw(), Xt = qe(jt), vn = v(Xt, 2);
    let Hn;
    var lr = v(vn, 2);
    {
      var Zr = (ha) => {
        var mn = rw();
        N(() => ve(mn, "src", e(Xe))), Pt("load", mn, (En) => {
          const qn = (
            /** @type {HTMLImageElement} */
            En.currentTarget
          );
          qn.classList.add("loaded"), p(Z, Math.max(qn.naturalWidth, qn.naturalHeight), !0), p(_e, E_(qn.naturalWidth, qn.naturalHeight, Td));
        }), Pt("error", mn, Be), _(ha, mn);
      };
      W(lr, (ha) => {
        Ce().id === e(ue) && e(Xe) && e($e) === e(ue) && ha(Zr);
      });
    }
    N(
      (ha, mn, En) => {
        ve(Xt, "src", ha), ve(Xt, "decoding", bn && !Mt() ? "async" : "sync"), ve(vn, "src", mn), ve(vn, "decoding", e(Y) >= 0 ? "sync" : "async"), Hn = Ke(vn, 1, "svelte-5g1i2z", null, Hn, En);
      },
      [
        () => Rs(Ce().s),
        () => tl(Ce().s, Math.max(We().w, We().h) * devicePixelRatio),
        () => ({ loaded: e($).has(Ce().id) })
      ]
    ), Pt("load", vn, () => p($, new Set(e($)).add(Ce().id), !0)), _(oe, jt);
  };
  let r = ie(t, "frames", 19, () => []), s = ie(t, "cover", 3, null), o = ie(t, "origin", 3, null), l = ie(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ie(t, "caption", 3, async () => null), c = ie(t, "onsameday", 3, null), u = ie(t, "name", 3, null), d = ie(t, "onfix", 3, () => {
  }), g = ie(t, "fixing", 3, !1), h = ie(t, "still", 3, !1), w = ie(t, "back", 3, !1), x = ie(t, "forward", 3, !1), b = ie(t, "onstep", 3, () => {
  }), m = ie(t, "onreveal", 3, null), y = ie(t, "ontakeout", 3, null), M = ie(t, "seeingOut", 3, !1), E = ie(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ Q(Ht(document.documentElement.clientWidth)), I = /* @__PURE__ */ Q(Ht(document.documentElement.clientHeight));
  const T = 84, P = 44, H = /* @__PURE__ */ U(() => e(z) < 640), F = /* @__PURE__ */ U(() => e(H) ? 64 : 28), C = /* @__PURE__ */ U(() => e(H) ? 12 : 72), j = /* @__PURE__ */ U(() => r().length > 1), A = /* @__PURE__ */ U(() => e(j) ? `${r().length} photos in this stack` : "One photo"), B = /* @__PURE__ */ U(() => r().findIndex((oe) => oe.id === s()));
  let D = /* @__PURE__ */ Q(null), $ = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set()));
  const ae = /* @__PURE__ */ U(() => Math.max(0, e(z) - e(C) * 2)), J = /* @__PURE__ */ U(() => Math.max(0, e(I) - e(F) - T)), te = /* @__PURE__ */ U(() => Kc(r(), e(ae), e(J)));
  let fe = /* @__PURE__ */ Q(null);
  const Y = /* @__PURE__ */ U(() => q_(r(), e(fe))), K = /* @__PURE__ */ U(() => e(te).map((oe, Ce) => Ce === e(Y) ? Kc([r()[Ce]], e(ae), e(J))[0] : oe)), ee = /* @__PURE__ */ U(() => e(Y) >= 0 ? `${e(Y) + 1} of ${r().length}` : `${r().length} photos`), V = /* @__PURE__ */ U(() => r()[e(Y) >= 0 ? e(Y) : Math.max(0, e(B))]), be = 200, he = 500, le = /* @__PURE__ */ U(() => e(j) ? e(Y) : 0);
  let de = /* @__PURE__ */ Q(ns), pe = /* @__PURE__ */ Q(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), ze = /* @__PURE__ */ Q(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), Z = /* @__PURE__ */ Q(
    0
    // the longer side of the photograph at its own size, once it is here
  ), we = /* @__PURE__ */ Q(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ue = /* @__PURE__ */ Q(null), _e = /* @__PURE__ */ Q(
    { state: null }
    // what has become of that one, for `Detail`
  ), Xe = /* @__PURE__ */ Q(null), $e = /* @__PURE__ */ Q(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Oe = /* @__PURE__ */ U(() => ({ w: e(z), h: e(I) })), Ae = (oe) => ({
    ...e(K)[oe],
    x: e(K)[oe].x + e(C),
    y: e(K)[oe].y + e(F)
  });
  function Qe(oe) {
    e(le) < 0 || e(bt) || (oe.preventDefault(), !e(we) && (Se(), Wt(), Ee(J_(oe), { x: oe.clientX, y: oe.clientY })));
  }
  function Ee(oe, Ce) {
    const We = Ae(e(le)), Mt = V_(We, e(Ne) === e(ue) ? e(Z) : 0, devicePixelRatio);
    p(de, Z_(e(de), oe, Ce, We, e(Oe), Mt)), e(Ne) === e(ue) && e(_e).state === "failed" && performance.now() - xe > pt && Ti(ne);
  }
  const Ge = 300, tt = 300;
  let gt = 1, Ie = null, Je = !1, me = 0, ke = 0, Pe = 0, Fe = !1, rt = !1, nt = /* @__PURE__ */ Q(
    !1
    // a double tap's change of size is seen to happen
  );
  const wt = nw({
    onpinch(oe, Ce, We, Mt) {
      if (e(bt) || e(pe) > 1.01) return;
      if (e(le) >= 0) {
        const vn = Ae(e(le)), Hn = Ie && {
          x: vn.x + vn.w / 2 + e(de).x + Ie.x * vn.w * e(de).scale,
          y: vn.y + vn.h / 2 + e(de).y + Ie.y * vn.h * e(de).scale
        };
        Ee(oe, Hn ?? Ce), p(de, fo(e(de), We, Mt, vn, e(Oe)));
        return;
      }
      if (gt *= oe, gt < 1.06) return;
      const jt = ut(Ce), Xt = Ae(jt);
      Ie = {
        x: (Ce.x - Xt.x) / Xt.w - 0.5,
        y: (Ce.y - Xt.y) / Xt.h - 0.5
      }, Ye(jt, !1);
    },
    onpan(oe, Ce) {
      e(le) >= 0 && e(pe) <= 1.01 && p(de, fo(e(de), oe, Ce, Ae(e(le)), e(Oe)));
    },
    onthrow(oe, Ce) {
      if (e(le) < 0 || e(de).scale <= 1 || Dt()) return;
      let We = performance.now();
      const Mt = (jt) => {
        const Xt = Math.min(Math.max(jt - We, 0), 32);
        if (We = jt, Pe = 0, e(le) < 0 || e(bt)) return;
        const vn = e(de);
        if (p(de, fo(e(de), oe * Xt, Ce * Xt, Ae(e(le)), e(Oe))), Xt && e(
          de
          // at its edge
        ).x === vn.x && e(de).y === vn.y) return;
        const Hn = Math.exp(-Xt / tt);
        [oe, Ce] = [oe * Hn, Ce * Hn], Math.hypot(oe, Ce) > 0.03 && (Pe = requestAnimationFrame(Mt));
      };
      Pe = requestAnimationFrame(Mt);
    },
    ontap(oe, Ce) {
      if (Je) return Tn();
      !Ce || e(le) < 0 || e(bt) || e(pe) > 1.01 || (me = performance.now() + Ge, Se(), p(nt, !Dt()), e(de).scale > 1 ? p(de, ns) : Ee(X_, oe));
    }
  });
  function se() {
    cancelAnimationFrame(Pe), Pe = 0, clearTimeout(ke);
  }
  function re(oe) {
    oe.target.closest(".lane, .actions, .tools") || (Fe = Pe !== 0, se(), p(nt, !1), gt = 1, Ie = null, Je = !oe.target.closest(".frame"), wt.down(oe));
  }
  function Re(oe) {
    if (oe.pointerType !== "touch") return Ue();
    wt.up(oe), (wt.moved() || Fe) && (me = performance.now() + Ge);
  }
  function De(oe, Ce) {
    performance.now() < me || (oe !== e(Y) ? Ye(oe, Ce.detail === 0) : rt && Ce.detail !== 0 ? (clearTimeout(ke), ke = setTimeout(() => e(Y) >= 0 && !e(bt) && Ze(), Ge)) : Ze());
  }
  function ct(oe) {
    e(de).scale <= 1 || p(we, { x: oe.clientX, y: oe.clientY, gone: !1 }, !0);
  }
  function yt(oe) {
    if (!e(we)) return;
    const [Ce, We] = [oe.clientX - e(we).x, oe.clientY - e(we).y];
    !e(we).gone && Math.hypot(Ce, We) < 4 || (p(de, fo(e(de), Ce, We, Ae(e(le)), e(Oe))), p(we, { x: oe.clientX, y: oe.clientY, gone: !0 }, !0));
  }
  function Ue() {
    if (e(we)?.gone) {
      const oe = (Ce) => Ce.stopPropagation();
      window.addEventListener("click", oe, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", oe, { capture: !0 }));
    }
    p(we, null);
  }
  const Ne = /* @__PURE__ */ U(() => r()[e(le)]?.id);
  Tt(() => {
    e(Ne), p(de, ns), p(we, null), p(nt, !1), se(), yn(() => e(_e).state) === "loading" && p(ue, null);
  });
  function ut({ x: oe, y: Ce }) {
    const We = (Mt) => {
      const jt = Ae(Mt);
      return Math.hypot(jt.x + jt.w / 2 - oe, jt.y + jt.h / 2 - Ce);
    };
    return r().reduce((Mt, jt, Xt) => We(Xt) < We(Mt) ? Xt : Mt, 0);
  }
  const ht = () => !bn || A_(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), St = /* @__PURE__ */ U(() => {
    const oe = e(de).scale * e(pe);
    if (e(bt) || oe <= 1.01 && (e(le) < 0 || !ht())) return null;
    const { x: Ce, y: We } = e(ze), Mt = window.visualViewport, jt = e(le) < 0 ? ut({ x: Ce + Mt.width / 2, y: We + Mt.height / 2 }) : e(le);
    return e(K)[jt] && Kh(Math.max(e(K)[jt].w, e(K)[jt].h) * devicePixelRatio * oe) ? r()[jt].id : null;
  });
  Tt(() => {
    const oe = e(St) ?? (e(le) >= 0 && !e(bt) && ht() ? e(Ne) : null);
    if (!oe) return;
    const Ce = setTimeout(() => p(ue, oe, !0), e(St) ? be : he);
    return () => clearTimeout(Ce);
  }), Tt(() => {
    e(St) && p($e, e(St), !0);
  });
  const pt = 1e3;
  let ne = /* @__PURE__ */ Q(0), xe = 0;
  function Be() {
    xe = performance.now(), p(_e, { state: "failed" });
  }
  Tt(() => {
    e(ne);
    const oe = e(ue), Ce = yn(() => r().find((jt) => jt.id === oe)?.s);
    if (p(Z, 0), p(_e, { state: null }), !Ce) return;
    const We = new AbortController();
    let Mt = null;
    return p(_e, { state: "loading", share: null }), M_(Gh(Ce), (jt) => !We.signal.aborted && p(_e, { state: "loading", share: jt }), We.signal).then((jt) => {
      We.signal.aborted || (jt ? p(Xe, Mt = URL.createObjectURL(jt), !0) : p(_e, { state: "most" }));
    }).catch(() => We.signal.aborted || Be()), () => {
      We.abort(), p(Xe, null), Mt && URL.revokeObjectURL(Mt);
    };
  }), kn(() => {
    const oe = window.visualViewport, Ce = () => {
      e(pe) !== oe.scale && Wt(), p(pe, oe.scale, !0), p(ze, { x: oe.offsetLeft, y: oe.offsetTop });
    };
    Ce();
    for (const We of ["resize", "scroll"]) oe.addEventListener(We, Ce);
    return () => {
      for (const We of ["resize", "scroll"]) oe.removeEventListener(We, Ce);
    };
  });
  function at(oe, Ce, We) {
    const Mt = oe.id === s() || We === e(Y) ? o() : l().get(oe.id);
    return Mt ? Gc(
      {
        x: Mt.left - e(C),
        y: Mt.top - e(_t) - e(F),
        w: Mt.width,
        h: Mt.height
      },
      Ce
    ) : null;
  }
  let mt = window.scrollY, _t = /* @__PURE__ */ Q(0);
  Tt(() => {
    o(), mt = window.scrollY;
  });
  let lt = /* @__PURE__ */ Q(null);
  const At = /* @__PURE__ */ U(() => e(V)?.id);
  Tt(() => {
    const oe = e(At);
    let Ce = !0;
    const We = setTimeout(
      async () => {
        const Mt = await i()(oe);
        Ce && p(lt, Mt, !0);
      },
      90
    );
    return () => {
      Ce = !1, clearTimeout(We);
    };
  });
  const je = 220, vt = 110, Dt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Rt = /* @__PURE__ */ Q(null), xt = null, Gt = 0;
  const an = (oe) => e(D)?.querySelectorAll(".frame")[oe];
  function Se() {
    xt?.cancel(), xt = null, p(Rt, null);
  }
  async function Me(oe, Ce) {
    const We = e(D).querySelector(".frames").getBoundingClientRect(), Mt = an(oe).getBoundingClientRect();
    if (Se(), p(fe, Ce, !0), Dt() || (p(Rt, r()[oe].id, !0), await Sr(), !e(
      D
      // closed meanwhile
    ))) return;
    const jt = {
      x: Mt.left - We.left,
      y: Mt.top - We.top,
      w: Mt.width,
      h: Mt.height
    }, Xt = an(oe)?.animate({ transform: [Gc(jt, e(K)[oe]) ?? "none", "none"] }, {
      duration: je,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Xt) return Se();
    xt = Xt, Xt.onfinish = () => xt === Xt && Se();
  }
  let et = !1;
  function Ye(oe, Ce) {
    e(bt) || (et = Ce, Me(oe, { id: r()[oe].id, at: oe }), e(D).focus({ preventScroll: !0 }));
  }
  async function Ze() {
    const oe = e(Y);
    p(de, ns), await Me(oe, null), et && e(D) && an(oe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function it(oe) {
    const Ce = e(Y) + oe;
    Ce < 0 || Ce >= r().length || (Se(), p(fe, { id: r()[Ce].id, at: Ce }, !0));
  }
  Tt(() => {
    e(Y), r().length < 2 && p(fe, null), Sr().then(() => {
      document.activeElement === document.body && e(D)?.focus({ preventScroll: !0 });
    });
  });
  const Et = 1600;
  let Ut = /* @__PURE__ */ Q(!1), Ot = 0;
  function Wt() {
    p(Ut, !1), clearTimeout(Ot), Ot = setTimeout(() => p(Ut, !0), Et);
  }
  const zt = 220;
  let bt = /* @__PURE__ */ Q(!1), Ft = 0;
  const un = 2400, Mn = /* @__PURE__ */ U(() => e(_e).state !== null && e(_e).state !== "loading");
  let fn = /* @__PURE__ */ Q(!1);
  Tt(() => {
    if (!e(Mn)) return;
    p(fn, !0);
    const oe = setTimeout(() => p(fn, !1), un);
    return () => {
      clearTimeout(oe), p(fn, !1);
    };
  });
  const Cn = /* @__PURE__ */ U(() => e(_e).state !== null && e(de).scale * e(pe) > 1.01 && !e(bt) && (e(le) < 0 || e(Ne) === e(ue)) && (!e(Mn) || e(fn) || !e(Ut)));
  function Tn() {
    e(bt) || (Se(), p(de, ns), p(_t, window.scrollY - mt), p(bt, !0), Ft = setTimeout(E(), zt));
  }
  function Vt(oe, Ce = !1) {
    if (e(bt)) return;
    if (e(Y) < 0) {
      b()(oe, Ce);
      return;
    }
    const We = performance.now();
    Ce && We - Gt < vt || (Gt = We, it(oe));
  }
  function gn(oe) {
    const Ce = [...e(D).querySelectorAll("button:not(:disabled)")].filter((jt) => jt.checkVisibility({ visibilityProperty: !0 })), We = Ce.indexOf(document.activeElement), Mt = We >= 0 || document.activeElement === e(D);
    (oe.shiftKey ? We > 0 : Mt && We < Ce.length - 1) || (oe.preventDefault(), Ce.at(oe.shiftKey ? -1 : 0)?.focus());
  }
  function $t(oe) {
    if (!(oe.altKey || oe.ctrlKey || oe.metaKey)) {
      if (oe.key === "Tab") {
        gn(oe);
        return;
      }
      if (oe.key === "Escape") {
        e(de).scale > 1 ? p(de, ns) : e(Y) >= 0 && !e(bt) ? Ze() : Tn();
        return;
      }
      if ((oe.key === "Enter" || oe.key === " ") && oe.target === e(D)) {
        if (oe.preventDefault(), oe.repeat || !e(j)) return;
        e(Y) >= 0 ? Ze() : Ye(Math.max(0, e(B)), !1);
        return;
      }
      oe.key !== "ArrowLeft" && oe.key !== "ArrowRight" || (oe.preventDefault(), Vt(oe.key === "ArrowLeft" ? -1 : 1, oe.repeat));
    }
  }
  function Qt(oe) {
    if (!(oe.button !== 0 || !e(D).contains(oe.target))) {
      if (rt = oe.pointerType === "touch", rt) return re(oe);
      oe.target.closest(".frame.near") && ct(oe), oe.target.closest(".frame, .lane, .actions") || Tn();
    }
  }
  kn(() => _s(Tn)), Tt(() => e(Y) >= 0 ? _s(() => !e(bt) && Ze()) : void 0), kn(() => (e(D)?.focus(), Wt(), () => {
    xt?.cancel(), se(), clearTimeout(Ot), clearTimeout(Ft);
  }));
  var en = _w();
  Pt("keydown", pn, $t), Pt("pointerdown", pn, Qt), Pt("pointermove", pn, (oe) => (Wt(), oe.pointerType === "touch" ? wt.move(oe) : yt(oe))), Pt("pointerup", pn, Re), Pt("pointercancel", pn, (oe) => (wt.cancel(oe), Ue()));
  let ra, sa;
  var xn = f(en);
  let da, rr;
  kt(xn, 31, r, (oe) => oe.id, (oe, Ce, We) => {
    var Mt = dw();
    let jt, Xt;
    var vn = f(Mt);
    {
      var Hn = (mn) => {
        var En = ow(), qn = f(En);
        a(qn, () => e(Ce), () => e(K)[e(We)], () => e(We) === e(B)), N(() => ve(En, "aria-label", e(We) === e(Y) ? "Back to the whole stack" : `Enlarge photo ${e(We) + 1} of ${r().length}${e(We) === e(B) ? ", the cover" : ""}`)), X("click", En, (ir) => De(e(We), ir)), _(mn, En);
      }, lr = (mn) => {
        var En = lw(), qn = f(En);
        a(qn, () => e(Ce), () => e(K)[e(We)], () => !0), _(mn, En);
      };
      W(vn, (mn) => {
        e(j) ? mn(Hn) : mn(lr, -1);
      });
    }
    var Zr = v(vn, 2);
    {
      var ha = (mn) => {
        var En = uw();
        let qn;
        var ir = f(En);
        {
          var Qr = (Ea) => {
            var k = iw(), R = f(k);
            jl(R), _(Ea, k);
          }, Js = (Ea) => {
            var k = cw(), R = f(k);
            jl(R), X("click", k, () => d()("cover", e(Ce))), _(Ea, k);
          };
          W(ir, (Ea) => {
            e(We) === e(B) ? Ea(Qr) : Ea(Js, -1);
          });
        }
        var Rr = v(ir, 2);
        N(() => qn = Ke(En, 1, "tools svelte-5g1i2z", null, qn, {
          small: e(K)[e(We)].w < 264,
          tiny: e(K)[e(We)].w < 130
        })), X("click", Rr, () => d()("remove", e(Ce))), _(mn, En);
      };
      W(Zr, (mn) => {
        e(j) && u() && mn(ha);
      });
    }
    N(
      (mn, En) => {
        jt = Ke(Mt, 1, "frame svelte-5g1i2z", null, jt, mn), Xt = Zt(Mt, "", Xt, En);
      },
      [
        () => ({
          cover: e(We) === e(B),
          large: e(We) === e(Y),
          top: e(Ce).id === e(Rt),
          near: e(We) === e(le) && e(de).scale > 1,
          eased: e(We) === e(le) && e(nt),
          held: e(We) === e(le) && e(we) !== null,
          flies: e(We) === e(B) || l().has(e(Ce).id) || e(bt) && e(We) === e(Y)
        }),
        () => ({
          left: `${e(K)[e(We)].x ?? ""}px`,
          top: `${e(K)[e(We)].y ?? ""}px`,
          width: `${e(K)[e(We)].w ?? ""}px`,
          height: `${e(K)[e(We)].h ?? ""}px`,
          "--flight": at(e(Ce), e(K)[e(We)], e(We)),
          scale: e(We) === e(le) && e(de).scale > 1 ? e(de).scale : null,
          translate: e(We) === e(le) && e(de).scale > 1 ? `${e(de).x}px ${e(de).y}px` : null
        })
      ]
    ), $v(Mt, () => k_, () => ({ duration: e(Y) >= 0 || Dt() ? 0 : 220 })), _(oe, Mt);
  });
  var Xn = v(xn, 2);
  let He;
  var wa = f(Xn);
  {
    var Hr = (oe) => {
      var Ce = fw(), We = f(Ce);
      N(() => O(We, e(ee))), _(oe, Ce);
    };
    W(wa, (oe) => {
      e(j) && oe(Hr);
    });
  }
  var qr = v(wa, 2), Er = f(qr), fa = v(qr, 2);
  {
    var Ur = (oe) => {
      var Ce = vw(), We = qe(Ce);
      let Mt;
      var jt = f(We);
      jl(jt);
      var Xt = v(jt, 1, !0), vn = v(We, 2), Hn = f(vn);
      N(() => {
        Mt = Ke(We, 1, "crown svelte-5g1i2z", null, Mt, { on: e(Y) === e(B) }), ve(We, "aria-disabled", e(Y) === e(B)), O(Xt, e(Y) === e(B) ? "Cover" : "Make cover"), O(Hn, e(H) ? "Take out" : "Take out of stack");
      }), X("click", We, () => e(Y) !== e(B) && d()("cover", e(V))), X("click", vn, () => d()("remove", e(V))), _(oe, Ce);
    }, Tr = (oe) => {
      var Ce = hw(), We = v(f(Ce)), Mt = f(We);
      N(
        (jt) => {
          Ce.disabled = !e(lt)?.day, O(Mt, jt);
        },
        [() => e(lt)?.day ? ft(e(lt).count) : ""]
      ), X("click", Ce, () => c()(s())), _(oe, Ce);
    };
    W(fa, (oe) => {
      e(Y) >= 0 && u() ? oe(Ur) : c() && oe(Tr, 1);
    });
  }
  var sr = v(fa, 2);
  {
    var bs = (oe) => {
      var Ce = gw();
      N(() => ve(Ce, "title", e(j) && e(Y) < 0 ? "Show the cover in its folder" : null)), X("click", Ce, () => m()(e(V))), _(oe, Ce);
    };
    W(sr, (oe) => {
      m() && !(e(H) && e(Y) >= 0) && oe(bs);
    });
  }
  var Wr = v(sr, 2);
  {
    var Yr = (oe) => {
      var Ce = pw(), We = f(Ce);
      N(() => O(We, M() ? "Put back" : "Take out")), X("click", Ce, () => y()(e(V))), _(oe, Ce);
    };
    W(Wr, (oe) => {
      y() && (!e(j) || e(Y) >= 0) && oe(Yr);
    });
  }
  var or = v(Wr, 2);
  {
    var Kr = (oe) => {
      var Ce = mw(), We = f(Ce);
      N(() => O(We, e(j) ? "Reset stack" : "Put back in stack")), X("click", Ce, () => d()("reset")), _(oe, Ce);
    }, Xs = /* @__PURE__ */ U(() => e(Y) < 0 && u() && (e(j) || B_(u())));
    W(or, (oe) => {
      e(Xs) && oe(Kr);
    });
  }
  On(Xn, (oe) => Ln?.(oe));
  var Gr = v(Xn, 2);
  N_(Gr, fh(() => e(_e), {
    get shown() {
      return e(Cn);
    },
    get corner() {
      return e(ze);
    },
    get pinch() {
      return e(pe);
    }
  }));
  var Ya = v(Gr, 2);
  let Ma, Vr;
  var va = f(Ya);
  On(va, (oe) => Ln?.(oe));
  var Ar = v(Ya, 2);
  let Xr, Jr;
  var rn = f(Ar);
  On(rn, (oe) => Ln?.(oe));
  var Da = v(Ar, 2);
  let ta;
  var Ka = f(Da);
  On(Ka, (oe) => Ln?.(oe)), Bn(en, (oe) => p(D, oe), () => e(D)), N(
    (oe) => {
      ra = Ke(en, 1, "glass pane svelte-5g1i2z", null, ra, {
        resting: e(Ut),
        leaving: e(bt),
        still: h(),
        fixing: g()
      }), ve(en, "aria-label", e(A)), sa = Zt(en, "", sa, {
        "--leave": "220ms",
        "touch-action": e(pe) > 1.01 ? "auto" : "none"
      }), da = Ke(xn, 1, "frames svelte-5g1i2z", null, da, { one: e(Y) >= 0, moving: e(Rt) !== null }), rr = Zt(xn, "", rr, { inset: `${e(F) ?? ""}px ${e(C) ?? ""}px 84px` }), He = Ke(Xn, 1, "glass actions svelte-5g1i2z", null, He, { narrow: e(H) }), O(Er, oe), Ma = Ke(Ya, 1, "lane svelte-5g1i2z", null, Ma, { narrow: e(H) }), Vr = Zt(Ya, "", Vr, {
        width: "44px",
        left: `${(e(H) ? e(C) : (e(C) - P) / 2) ?? ""}px`
      }), ve(va, "title", `${e(Y) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(va, "aria-label", e(Y) >= 0 ? "Previous in this stack" : "Previous"), va.disabled = e(Y) >= 0 ? e(Y) === 0 : !w(), Xr = Ke(Ar, 1, "lane svelte-5g1i2z", null, Xr, { narrow: e(H) }), Jr = Zt(Ar, "", Jr, {
        width: "44px",
        right: `${(e(H) ? e(C) : (e(C) - P) / 2) ?? ""}px`
      }), ve(rn, "title", `${e(Y) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(rn, "aria-label", e(Y) >= 0 ? "Next in this stack" : "Next"), rn.disabled = e(Y) >= 0 ? e(Y) === r().length - 1 : !x(), ta = Zt(Da, "", ta, {
        width: "44px",
        right: `${(e(H) ? e(C) : (e(C) - P) / 2) ?? ""}px`
      }), ve(Ka, "title", e(Y) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? wr(e(lt).day, e(H) ? "short" : "long") : ""
    ]
  ), Pt("wheel", en, Qe), X("click", va, () => Vt(-1)), X("click", rn, () => Vt(1)), X("click", Ka, Tn), jr(en, "clientWidth", (oe) => p(z, oe)), jr(en, "clientHeight", (oe) => p(I, oe)), _(n, en), It();
}
Bt(["click"]);
var bw = /* @__PURE__ */ S('<span class="err svelte-uzy12d"> </span>'), yw = /* @__PURE__ */ S('<span class="muted svelte-uzy12d"> </span>'), kw = /* @__PURE__ */ S(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), xw = /* @__PURE__ */ S('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Sw(n, t) {
  Nt(t, !0);
  let a = /* @__PURE__ */ Q(null), r = /* @__PURE__ */ Q(!1), s = /* @__PURE__ */ Q(null);
  async function o() {
    p(r, !0), p(s, null);
    try {
      p(a, await qt.probe(), !0);
    } catch (h) {
      p(s, String(h), !0);
    } finally {
      p(r, !1);
    }
  }
  var l = xw(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var w = bw(), x = f(w);
      N(() => O(x, e(s))), _(h, w);
    }, g = (h) => {
      var w = aa(), x = qe(w);
      {
        var b = (y) => {
          var M = yw(), E = f(M);
          N(
            (z) => O(E, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, M);
        }, m = (y) => {
          var M = kw(), E = f(M), z = f(E), I = v(E, 2), T = f(I);
          N(
            (P) => {
              O(z, P), O(T, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), _(y, M);
        };
        W(x, (y) => {
          e(a).worklist === 0 ? y(b) : y(m, -1);
        });
      }
      _(h, w);
    };
    W(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  N(() => {
    i.disabled = e(r), O(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), _(n, l), It();
}
Bt(["click"]);
var Mw = /* @__PURE__ */ S("<button> </button>"), Ew = /* @__PURE__ */ S('<p class="bad svelte-1xjbga"> </p>'), Tw = /* @__PURE__ */ S('<p class="muted svelte-1xjbga"> </p>'), Aw = /* @__PURE__ */ ea('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Rw = /* @__PURE__ */ ea('<path d="m4 4 8 8M12 4l-8 8"></path>'), Pw = /* @__PURE__ */ ea('<circle cx="8" cy="8"></circle>'), zw = /* @__PURE__ */ S('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Ow = /* @__PURE__ */ S('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Lw = /* @__PURE__ */ S(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Cw = /* @__PURE__ */ S('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Nw(n, t) {
  Nt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(!1), o = /* @__PURE__ */ Q(null), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null);
  const c = /* @__PURE__ */ U(() => e(r)?.state === "running"), u = /* @__PURE__ */ U(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ U(() => e(r)?.steps.find((V) => V.state === "failed"));
  Tt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const V = await qt.rebuildStatus();
      p(r, V, !0), p(o, null), V.state === "done" && V.started_at !== e(i) && (p(i, V.started_at, !0), t.oncomplete?.());
    } catch (V) {
      p(o, String(V), !0);
    }
  }
  kn(() => {
    g();
  }), Tt(() => {
    if (!e(c)) return;
    const V = setInterval(g, 700);
    return () => clearInterval(V);
  });
  async function h() {
    p(s, !0), p(o, null);
    try {
      p(r, await qt.rebuild(), !0);
    } catch (V) {
      p(o, String(V), !0);
    }
  }
  var w = Cw(), x = qe(w), b = f(x), m = f(b), y = v(b, 2);
  {
    var M = (V) => {
      var be = Mw();
      let he;
      var le = f(be);
      N(() => {
        he = Ke(be, 1, "link svelte-1xjbga", null, he, { bad: e(r).state === "failed" }), O(le, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", be, () => p(s, !0)), _(V, be);
    };
    W(y, (V) => {
      e(r) && e(r).state !== "idle" && V(M);
    });
  }
  var E = v(x, 2), z = f(E), I = f(z), T = f(I), P = v(I, 2);
  {
    var H = (V) => {
      var be = Ew(), he = f(be);
      N(() => O(he, e(o))), _(V, be);
    };
    W(P, (V) => {
      e(o) && V(H);
    });
  }
  var F = v(P, 2), C = f(F);
  {
    var j = (V) => {
      var be = cn();
      N(() => O(be, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(V, be);
    }, A = (V) => {
      var be = cn("The grid now matches your rules.");
      _(V, be);
    }, B = (V) => {
      var be = cn("This can take a few minutes. You can close this and it carries on.");
      _(V, be);
    };
    W(C, (V) => {
      e(r)?.state === "failed" ? V(j) : e(r)?.state === "done" ? V(A, 1) : e(c) && V(B, 2);
    });
  }
  var D = v(F, 2);
  {
    var $ = (V) => {
      var be = Tw(), he = f(be);
      N(() => O(he, e(r).error)), _(V, be);
    };
    W(D, (V) => {
      e(r)?.state === "failed" && V($);
    });
  }
  var ae = v(D, 2);
  kt(ae, 21, () => e(r)?.steps ?? [], Ba, (V, be) => {
    var he = Ow(), le = f(he), de = f(le), pe = f(de);
    {
      var ze = (Ge) => {
        var tt = Aw();
        _(Ge, tt);
      }, Z = (Ge) => {
        var tt = Rw();
        _(Ge, tt);
      }, we = (Ge) => {
        var tt = Pw();
        N(() => ve(tt, "r", e(be).state === "running" ? 4 : 2)), _(Ge, tt);
      };
      W(pe, (Ge) => {
        e(be).state === "done" ? Ge(ze) : e(be).state === "failed" ? Ge(Z, 1) : Ge(we, -1);
      });
    }
    var ue = v(le, 2), _e = f(ue), Xe = v(_e), $e = f(Xe), Oe = v(ue, 2), Ae = f(Oe), Qe = v(Oe, 2);
    {
      var Ee = (Ge) => {
        var tt = zw(), gt = v(f(tt), 2), Ie = f(gt);
        N(
          (Je) => {
            tt.open = e(be).state === "failed", O(Ie, Je);
          },
          [() => e(be).log.join(`
`)]
        ), _(Ge, tt);
      };
      W(Qe, (Ge) => {
        e(be).log.length && Ge(Ee);
      });
    }
    N(() => {
      Ke(he, 1, pl(e(be).state), "svelte-1xjbga"), O(_e, a[e(be).name] ?? e(be).name), O($e, `, ${e(be).state ?? ""}`), O(Ae, e(be).seconds === null ? "" : e(be).seconds + " s");
    }), _(V, he);
  });
  var J = v(ae, 2);
  {
    var te = (V) => {
      var be = Lw(), he = v(f(be), 6), le = f(he);
      N(() => O(le, `python -m photolib.restore_state ${e(u) ?? ""}`)), _(V, be);
    };
    W(J, (V) => {
      e(u) && V(te);
    });
  }
  var fe = v(J, 2), Y = f(fe), K = f(Y), ee = v(Y, 2);
  hl(ee, !0), Bn(E, (V) => p(l, V), () => e(l)), N(() => {
    b.disabled = e(c), O(m, e(c) ? "Applying…" : "Apply to grid"), O(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), O(K, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", b, h), Pt("close", E, () => p(s, !1)), X("click", E, (V) => V.target === e(l) && p(s, !1)), X("click", ee, () => p(s, !1)), _(n, w), It();
}
Bt(["click"]);
var Iw = /* @__PURE__ */ S('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Xc = /* @__PURE__ */ S("<option> </option>"), Dw = /* @__PURE__ */ S('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), jw = /* @__PURE__ */ S('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Fw(n, t) {
  Nt(t, !0);
  let a = ie(t, "candidate", 3, null), r = ie(t, "saving", 3, !1), s = ie(t, "counts", 3, null), o = ie(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ U(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ U(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ U(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, I = Qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const T = `${ft(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${I})`;
    return z > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function b(z, I) {
    const T = { ...a(), [z]: I };
    if (z === "column") {
      const P = i[I] ?? ["="];
      P.includes(T.op) || (T.op = P[0]), T.value = d.has(I) ? 0 : "";
    }
    z === "op" && I === "is null" && (T.value = null), z === "value" && d.has(T.column) && (T.value = Number(I) || 0), t.onedit(T);
  }
  var m = aa(), y = qe(m);
  {
    var M = (z) => {
      var I = Iw(), T = f(I), P = f(T), H = v(T, 2);
      N((F) => O(P, `Showing ${F ?? ""}.`), [() => rl(a()).toLowerCase()]), X("click", H, function(...F) {
        t.onclear?.apply(this, F);
      }), _(z, I);
    }, E = (z) => {
      var I = jw(), T = f(I), P = f(T), H = f(P);
      H.value = H.__value = "exclude";
      var F = v(H);
      F.value = F.__value = "include";
      var C;
      Co(P);
      var j = v(P, 2);
      kt(j, 21, () => l, Ba, (Z, we) => {
        var ue = Xc(), _e = f(ue), Xe = {};
        N(() => {
          O(_e, c[e(we)]), Xe !== (Xe = e(we)) && (ue.value = (ue.__value = e(we)) ?? "");
        }), _(Z, ue);
      });
      var A;
      Co(j);
      var B = v(j, 2);
      kt(B, 21, () => e(g), Ba, (Z, we) => {
        var ue = Xc(), _e = f(ue), Xe = {};
        N(() => {
          O(_e, u[e(we)]), Xe !== (Xe = e(we)) && (ue.value = (ue.__value = e(we)) ?? "");
        }), _(Z, ue);
      });
      var D;
      Co(B);
      var $ = v(B, 2);
      {
        var ae = (Z) => {
          var we = Dw();
          N(() => gr(we, a().value ?? "")), X("input", we, (ue) => b("value", ue.currentTarget.value)), _(Z, we);
        };
        W($, (Z) => {
          e(h) && Z(ae);
        });
      }
      var J = v($, 2), te = f(J);
      te.value = te.__value = "end";
      var fe = v(te);
      fe.value = fe.__value = "0";
      var Y;
      Co(J);
      var K = v(T, 2), ee = f(K), V = f(ee), be = f(V), he = v(V, 2), le = f(he), de = v(ee, 2), pe = f(de), ze = v(de, 2);
      N(
        (Z, we, ue) => {
          C !== (C = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", io(P, a().decision ?? "exclude")), A !== (A = a().column) && (j.value = (j.__value = a().column) ?? "", io(j, a().column)), D !== (D = a().op) && (B.value = (B.__value = a().op) ?? "", io(B, a().op)), Y !== (Y = Z) && (J.value = (J.__value = Z) ?? "", io(J, Z)), O(be, e(x)), ve(he, "title", we), O(le, ue), de.disabled = r(), O(pe, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => f1(a()),
          () => rl(a())
        ]
      ), X("change", P, (Z) => b("decision", Z.currentTarget.value)), X("change", j, (Z) => b("column", Z.currentTarget.value)), X("change", B, (Z) => b("op", Z.currentTarget.value)), X("change", J, (Z) => b("at", Z.currentTarget.value)), X("click", de, function(...Z) {
        t.onconfirm?.apply(this, Z);
      }), X("click", ze, function(...Z) {
        t.onclear?.apply(this, Z);
      }), _(z, I);
    };
    W(y, (z) => {
      a() && t.screen.rule === !1 ? z(M) : a() && z(E, 1);
    });
  }
  _(n, m), It();
}
Bt(["click", "change", "input"]);
var Bw = /* @__PURE__ */ S('<span class="svelte-aof9c2"> </span>'), Hw = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), qw = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Uw = /* @__PURE__ */ S('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Ww(n, t) {
  Nt(t, !0);
  let a = ie(t, "rules", 19, () => []), r = ie(t, "unmatched", 3, null), s = ie(t, "busy", 3, !1);
  var o = Uw(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var m = Bw(), y = f(m);
      N(() => O(y, a().length)), _(b, m);
    };
    W(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  kt(h, 19, a, (b) => b.id, (b, m, y) => {
    var M = Hw(), E = f(M), z = f(E), I = v(E, 2), T = f(I), P = v(I, 2);
    let H;
    var F = f(P), C = v(P, 2), j = f(C), A = v(C, 2), B = f(A), D = v(B, 2), $ = v(D, 2);
    N(
      (ae, J, te) => {
        O(z, e(y) + 1), ve(I, "title", e(m).predicate), O(T, ae), H = Ke(P, 1, "dec svelte-aof9c2", null, H, { exclude: e(m).decision === "exclude" }), O(F, e(m).decision === "exclude" ? "Exclude" : "Keep"), O(j, `${J ?? ""} files · ${te ?? ""}`), B.disabled = s() || e(y) === 0, ve(B, "aria-label", `Move rule ${e(y) + 1} up`), D.disabled = s() || e(y) === a().length - 1, ve(D, "aria-label", `Move rule ${e(y) + 1} down`), $.disabled = s(), ve($, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => rl(e(m).term),
        () => ft(e(m).paths),
        () => Qn(e(m).bytes)
      ]
    ), X("click", B, () => t.onmove(e(m), e(y) - 1)), X("click", D, () => t.onmove(e(m), e(y) + 1)), X("click", $, () => t.ondelete(e(m))), _(b, M);
  });
  var w = v(h, 2);
  {
    var x = (b) => {
      var m = qw(), y = v(f(m), 6), M = f(y);
      N((E, z) => O(M, `${E ?? ""} files · ${z ?? ""}`), [
        () => ft(r().paths),
        () => Qn(r().bytes)
      ]), _(b, m);
    };
    W(w, (b) => {
      r() && b(x);
    });
  }
  N(() => O(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), _(n, o), It();
}
Bt(["click"]);
function il(n) {
  return n.k ?? n.s;
}
function Ss(n) {
  const t = n.m ?? [n];
  return {
    key: il(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function Yw(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || Kw(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function Kw(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Jc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Fl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function Gw(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function Vw(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${vf(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function vf(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function Xw(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return Vw(n) + `
` + a;
}
function Jw() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Gn(n[u.from]) !== Gn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, w = null, x = !1, b = Vs) {
      (!(d === r && g === s && w === o && x === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = w, l = x, i = b), n = u, !(r <= 0) && (a = Ko(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Zn(t, u, u);
      if (!d) return;
      const g = t[d[0]];
      return c(g) ? null : Br(n, g.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[hf(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Zn(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => Zw({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function hf(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function Zw({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = hf(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, m(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, m(n[d].top + l));
  else return null;
  const h = br(n[d], t, a, r)[s - n[d].from], w = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: w };
  const x = (y) => Math.max(y.x - w, w - y.x - y.w, 0);
  return { at: br(n[g], t, a, r).reduce(
    (y, M) => x(M) < x(y) ? M : y
  ).index, goal: w };
  function m(y) {
    return Zn(n, y, y)[0];
  }
}
function Qw(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: m }, y) => {
    if (!b) return;
    const M = b.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: b, top: m, end: Math.max(m, Math.min(t, n[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let w = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const m = { year: b.year, y: w, tall: u + (b === g ? 12 * c : 0), slots: Array(12).fill(null) }, y = b === g ? c : Math.max(0, u - c) / 12;
    for (const M of b.held) {
      const E = Number(M.day.slice(5, 7)) - 1, z = l ? 11 - E : E;
      m.slots[z] = { ...M, y: w + c + z * y, tall: y };
    }
    return w += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function Bl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var $w = /* @__PURE__ */ S("<b> </b>"), eb = /* @__PURE__ */ S("<div><span> </span> <!></div>"), tb = /* @__PURE__ */ S('<div role="presentation" aria-hidden="true"></div>');
function nb(n, t) {
  Nt(t, !0);
  let a = ie(t, "months", 19, () => []), r = ie(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ Q(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ Q(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ Q(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Q(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ U(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ U(() => Qw(a(), e(g), e(l), e(d))), w = /* @__PURE__ */ U(() => e(h).rungs), x = /* @__PURE__ */ U(() => e(i) === null || !e(w).length ? null : Bl(e(h), e(i))), b = /* @__PURE__ */ U(() => {
    const j = Array.from({ length: 12 }, (A, B) => zg(`2001-${String(B + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? j.reverse() : j;
  });
  Tt(() => {
    const j = e(o)?.slice(0, 4);
    if (e(c) || !j) return;
    const A = setTimeout(() => p(d, j, !0), s);
    return () => clearTimeout(A);
  });
  let m = null;
  Tt(() => {
    r() || !a().length || (m = null, yn(M));
  });
  function y({ day: j, top: A }) {
    window.scrollTo(0, A), m = { day: j, y: window.scrollY }, M();
  }
  function M() {
    m?.y !== window.scrollY && (m = null);
    const j = m ? m.day : t.dayAt(window.scrollY);
    j !== void 0 && j?.slice(0, 7) !== e(o)?.slice(0, 7) && p(o, j, !0), e(o) && p(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Tt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), kn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const E = (j) => Math.max(0, Math.min(e(l), j.clientY - j.currentTarget.getBoundingClientRect().top));
  function z(j) {
    j.button !== 0 || !e(w).length || (j.preventDefault(), j.currentTarget.setPointerCapture(j.pointerId), p(c, !0), p(i, E(j), !0), y(Bl(e(h), e(i))));
  }
  function I(j) {
    const A = e(i);
    p(i, E(j), !0), e(c) && e(i) !== A && y(Bl(e(h), e(i)));
  }
  function T(j) {
    p(c, !1), p(i, null), j.pointerType !== "mouse" && p(u, !1);
  }
  function P() {
    e(c) || (p(u, !1), p(i, null));
  }
  var H = tb();
  let F, C;
  kt(H, 21, () => a().length > 1 ? e(w) : [], (j) => j.year, (j, A) => {
    const B = /* @__PURE__ */ U(() => e(o)?.startsWith(e(A).year));
    var D = eb();
    let $, ae;
    var J = f(D);
    let te;
    var fe = f(J), Y = v(J, 2);
    kt(Y, 17, () => e(A).slots, Ba, (K, ee, V) => {
      var be = $w();
      let he;
      Zt(be, "", {}, { "--slot": V + 1 });
      var le = f(be);
      N(
        (de) => {
          he = Ke(be, 1, "svelte-13u5rpl", null, he, de), O(le, e(ee) ? e(b)[V] : "");
        },
        [
          () => ({
            none: !e(ee),
            here: e(B) && e(ee)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ee) && e(ee).day === e(x)?.day
          })
        ]
      ), _(K, be);
    }), N(
      (K, ee) => {
        $ = Ke(D, 1, "rung svelte-13u5rpl", null, $, { open: e(h).named && e(A).year === e(d) }), ae = Zt(D, "", ae, { "--y": `${e(A).y ?? ""}px` }), te = Ke(J, 1, "svelte-13u5rpl", null, te, K), O(fe, ee);
      },
      [
        () => ({
          here: e(B),
          aim: e(x)?.day.startsWith(e(A).year)
        }),
        () => e(A).year.slice(2)
      ]
    ), _(j, D);
  }), N(() => {
    F = Ke(H, 1, "edge svelte-13u5rpl", null, F, { using: e(u) }), ve(H, "hidden", r()), C = Zt(H, "", C, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Pt("pointerenter", H, () => p(u, !0)), X("pointerdown", H, z), X("pointermove", H, I), X("pointerup", H, T), Pt("pointercancel", H, T), Pt("pointerleave", H, P), jr(H, "clientHeight", (j) => p(l, j)), _(n, H), It();
}
Bt(["pointerdown", "pointermove", "pointerup"]);
const ls = 640, ab = ls * ls / 2, dr = 32, Zc = 24, Qc = 8, rb = 3, sb = 15e3, ob = 2, lb = 4, ib = 80;
function cb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), b = 0, m = 0, y = 0, M = 0, E = !1, z = !1;
  function I(A) {
    if (!z) {
      g = A.slice(0, dr * (E ? s.length : Zc)), h = new Set(g);
      for (let B = g.length - 1; B >= 0; B--) {
        const D = o.get(g[B]);
        D !== void 0 && (o.delete(g[B]), o.set(g[B], D));
      }
      T();
    }
  }
  function T() {
    const A = performance.now();
    for (; !z && y < rb && u.length < Qc * 2; ) {
      const B = [];
      for (const D of g)
        if (!(o.has(D) || i.has(D) || A - (c.get(D) ?? -1 / 0) < sb) && B.push(D) === Qc)
          break;
      if (!B.length) return;
      for (const D of B) i.add(D);
      P(B);
    }
  }
  async function P(A) {
    y++;
    try {
      const B = await fetch("/g?l=" + A.join("."));
      if (!B.ok) throw new Error(String(B.status));
      const D = new Uint8Array(await B.arrayBuffer());
      let $ = A.length;
      A.forEach((ae, J) => {
        if (D[J] !== 1) {
          c.set(ae, performance.now()), i.delete(ae);
          return;
        }
        u.push({ hash: ae, data: D.subarray($, $ += ab) });
      });
    } catch {
      for (const B of A)
        c.set(B, performance.now()), i.delete(B);
    }
    y--, !z && (u.length && !M && (M = requestAnimationFrame(C)), T());
  }
  function H() {
    for (; !E; ) F();
    if (l.length) return l.pop();
    for (const [A, B] of o)
      if (!(h.has(A) || w.has(A)))
        return o.delete(A), B;
    return null;
  }
  function F() {
    const A = n.createTexture();
    if (n.bindTexture(r, A), n.texStorage3D(r, 1, t, ls, ls, dr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(A), E = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const B = s.push(A) * dr - dr;
    for (let D = dr - 1; D >= 0; D--) l.push(B + D);
    E = s.length === Zc;
  }
  function C() {
    if (M = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const A = performance.now() + 2;
    for (; u.length && d.length < lb && performance.now() < A; ) {
      for (let B = 0; B < ob && u.length; ) {
        const { hash: D, data: $ } = u.shift();
        if (i.delete(D), !h.has(D)) continue;
        const ae = H();
        if (ae === null) {
          c.set(D, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ae / dr)]), n.compressedTexSubImage3D(r, 0, 0, 0, ae % dr, ls, ls, 1, t, $), o.set(D, ae), x.add(D), B++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (M = requestAnimationFrame(C)), x.size && !m && (m = setTimeout(j, Math.max(0, b + ib - performance.now()))), T();
  }
  function j() {
    m = 0, b = performance.now();
    const A = x;
    x = /* @__PURE__ */ new Set(), a(A);
  }
  return {
    SIDE: ls,
    want: I,
    /** Where a photograph's is, or null. */
    find(A) {
      const B = o.get(A);
      return B === void 0 ? null : { texture: s[Math.floor(B / dr)], layer: B % dr };
    },
    /** These stay where they are until something else is pinned. */
    pin(A) {
      w = A;
    },
    stop() {
      z = !0, cancelAnimationFrame(M), clearTimeout(m), u.length = 0, o.clear();
    }
  };
}
const Or = 256, $c = Or * Or / 2, ub = 0.9, Ms = 256, db = 128, fb = 64, eu = 2, vb = 2, hb = 5e3, gb = 8, pb = 16, mb = 4, _b = 5, tu = 1, nu = [4, 4, 4, 4, 3, 2], Hl = 21, Qi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, wb = 12, bb = `#version 300 es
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
}`, yb = `#version 300 es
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
function _i(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function au(n, t, { x: a, y: r, w: s, h: o }) {
  return Ki(n, t, s, o).map(({ rest: l }) => {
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
const wi = (n) => n > Or * ub;
function kb(n, t, a, r, s) {
  const o = s ? a - t * (1 + tu) : t * tu;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function xb(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, bb], [n.FRAGMENT_SHADER, yb]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function Sb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? xb(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let w = 0, x = !1, b = !1;
  r.useProgram(o);
  const m = (Ie) => r.getUniformLocation(o, Ie), y = m("size"), M = m("from"), E = m("to"), z = m("turn"), I = m("spread"), T = m("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ie of nu.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const H = cb(r, l, (Ie) => {
    for (const Je of Ie) pe.has(Je) && (Z = !0);
    Z && t.arrived();
  }), F = [];
  let C = 0, j = !1, A = 0, B = 0;
  function D() {
    for (; !b && !x && !j && C < eu && C + F.length < eu + vb; ) {
      const Ie = t.next(fb);
      if (!Ie.length) break;
      for (const Je of Ie) d.add(Je);
      ae(Ie);
    }
    b || C || F.length || (g.size && !x && !B && A < gb && (B = setTimeout($, hb * 2 ** Math.min(A++, 4))), t.idle());
  }
  function $() {
    clearTimeout(B), B = 0, j = !1;
    for (const Ie of g) d.delete(Ie);
    g.clear(), D();
  }
  async function ae(Ie) {
    C++;
    try {
      const Je = await fetch("/g?s=" + Ie.join("."));
      if (!Je.ok) throw new Error(String(Je.status));
      const me = new Uint8Array(await Je.arrayBuffer()), ke = Ie.filter((Pe, Fe) => me[Fe] === 1);
      ke.length && (F.push({ hashes: ke, data: me.subarray(Ie.length) }), A = 0), Ie.forEach((Pe, Fe) => me[Fe] === 1 || g.add(Pe));
    } catch {
      for (const Je of Ie) g.add(Je);
      j = !0;
    }
    C--, !b && (F.length && fe(), D());
  }
  const J = [];
  let te = 0;
  function fe() {
    !te && !b && (te = requestAnimationFrame(Y));
  }
  function Y() {
    if (te = 0, b) return;
    for (; J.length && r.getSyncParameter(J[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(J.shift());
    const Ie = performance.now() + 2;
    let Je = !1;
    for (; F.length && !x && J.length < mb && performance.now() < Ie; ) {
      const me = F[0], ke = w % Ms;
      if (ke === 0 && !K()) break;
      const Pe = Math.min(pb, me.hashes.length, Ms - ke);
      r.bindTexture(i, h[Math.floor(w / Ms)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ke,
        Or,
        Or,
        Pe,
        l,
        me.data.subarray(0, Pe * $c)
      );
      for (const Fe of me.hashes.splice(0, Pe))
        u.set(Fe, w++), de.has(Fe) && (Z = !0);
      me.data = me.data.subarray(Pe * $c), me.hashes.length || F.shift(), J.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Je = !0;
    }
    x && (F.length = 0), Je && t.arrived(), F.length && fe(), D();
  }
  function K() {
    if (h.length >= db)
      return x = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Or, Or, Ms), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ee = 0, V = 0, be = 0, he = 0, le = !0;
  const de = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set();
  let ze = /* @__PURE__ */ new Set(), Z = !1, we = "";
  function ue() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === we && !le) return !1;
    we = Ie;
    const { rim: Je, ink: me, drops: ke, shine: Pe, dim: Fe } = Qi[we];
    return r.uniform1f(m("px"), he), r.uniform4fv(m("rim"), Je), r.uniform3fv(m("shadow"), me), r.uniform3fv(m("drops"), ke), r.uniform1f(m("shine"), Pe), r.uniform1f(m("dim"), Fe), !0;
  }
  function _e(Ie, Je, me) {
    Je === V && Ie === be && me === he || (V = Je, be = Ie, he = me, a.width = Math.round(Ie * me), a.height = Math.round(Je * me), a.style.width = Ie + "px", a.style.height = Je + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), le = !0);
  }
  function Xe({ rows: Ie, items: Je, width: me, look: ke, top: Pe, upward: Fe, vh: rt, whole: nt, between: wt }) {
    if (b || me <= 0) return;
    const se = window.devicePixelRatio || 1, re = Math.min(rt * _b, Math.ceil(nt), Math.floor(c / se));
    if (a.hidden = re <= 0, a.hidden) return;
    _e(me, re, se), ue() && (le = !0);
    const Re = kb(Pe, rt, V, nt, Fe), De = Pe - ee < rt * (Fe ? 2 : 0.25) && ee > 0 || ee + V - Pe - rt < rt * (Fe ? 0.25 : 2) && ee + V < nt;
    if (!le && (!De || Re === ee)) return;
    le = !1, ee = Re, a.style.transform = "translateY(" + ee + "px)";
    const ct = [], yt = wt(ee, ee + V);
    for (let Ne = yt ? yt[0] : 0; yt && Ne <= yt[1]; Ne++) {
      const { top: ut, height: ht } = Ie[Ne];
      for (const { index: St, x: pt, w: ne, dy: xe } of br(Ie[Ne], Je, me, ke)) {
        const Be = { x: pt, y: ut + xe, w: ne, h: ht - xe };
        ct.push({ index: St, a: Be, b: Be, fade: 0 });
      }
    }
    const Ue = $e(ct, Je, ke, ee, ee);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, Ue.data, r.STREAM_DRAW), Oe(Ue);
  }
  function $e(Ie, Je, me, ke, Pe) {
    const Fe = he;
    de.clear(), pe.clear(), ze = /* @__PURE__ */ new Set(), Z = !1;
    const rt = [[], []];
    let nt = 0;
    const wt = (De, ct, yt, Ue, Ne, ut, ht) => {
      let St = u.get(De.s);
      St === void 0 && (de.add(De.s), St = u.get(ct.s), De = ct);
      let pt = St === void 0 ? null : h[Math.floor(St / Ms)], ne = St === void 0 ? -1 : St % Ms;
      const xe = wi(Math.max(Ue.w, Ue.h, Ne.w, Ne.h) * Fe);
      if (ut <= 0 && (xe || St === void 0)) {
        const je = H.find(De.s);
        je && ({ texture: pt, layer: ne } = je), xe && (je ? ze : pe).add(De.s);
      }
      const [Be, at] = _i(De, Ue.w, Ue.h), [mt, _t] = Ue === Ne ? [Be, at] : _i(De, Ne.w, Ne.h), lt = rt[ht ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let At = lt.get(pt);
      At || lt.set(pt, At = []), At.push(
        Ue.x * Fe,
        (Ue.y - ke) * Fe,
        Ue.w * Fe,
        Ue.h * Fe,
        Ne.x * Fe,
        (Ne.y - Pe) * Fe,
        Ne.w * Fe,
        Ne.h * Fe,
        Be,
        at,
        mt,
        _t,
        ne,
        (ut < 0 ? 3 : 5) * Fe,
        ut,
        ht,
        yt[0],
        yt[1],
        yt[2],
        Math.min(Ue.shown ?? Ue.h, Ue.h) * Fe,
        Math.min(Ne.shown ?? Ne.h, Ne.h) * Fe
      ), nt++;
    };
    for (const { index: De, a: ct, b: yt, fade: Ue } of Ie) {
      const Ne = Je[De], ut = u.has(Ne.s) ? [0, 0, 0] : t.colour(Ne);
      if (!ut) {
        de.add(Ne.s);
        continue;
      }
      const ht = uo(me, Ne);
      if (wt(Ne, Ne, ut, ct, yt, ht.length ? 0 : -1, Ue), !ht.length) continue;
      const St = au(me, ht.length, ct), pt = ct === yt ? St : au(me, ht.length, yt);
      ht.forEach((ne, xe) => wt(ne, Ne, ut, St[xe], pt[xe], xe + 1, Ue));
    }
    for (const De of rt) De.reverse();
    const se = new Float32Array(nt * Hl);
    let re = 0;
    for (const De of rt.flat())
      for (const ct of De?.values() ?? [])
        se.set(ct, re), re += ct.length;
    const Re = rt.map(
      (De) => De.filter(Boolean).map(
        (ct) => [...ct].map(([yt, Ue]) => ({ texture: yt, floats: Ue.length }))
      )
    );
    return { data: se, passes: Re };
  }
  function Oe({ passes: Ie }) {
    let Je = 0;
    for (const me of Ie)
      for (const ke of me) {
        me.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, wb * he), Ae(Je, ke.reduce((Pe, { floats: Fe }) => Pe + Fe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Pe, floats: Fe } of ke)
          r.bindTexture(i, Pe), r.uniform1f(T, h.includes(Pe) ? Or : H.SIDE), Ae(Je, Fe), Je += Fe;
      }
  }
  function Ae(Ie, Je) {
    let me = Ie * 4;
    nu.forEach((ke, Pe) => {
      r.vertexAttribPointer(Pe, ke, r.FLOAT, !1, Hl * 4, me), me += ke * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Je / Hl);
  }
  const Qe = r.createBuffer();
  let Ee = null;
  function Ge(Ie, Je, me, { width: ke, top: Pe, vh: Fe }) {
    if (b) return;
    const rt = window.devicePixelRatio || 1;
    a.hidden = !1, _e(ke, Math.max(V, Fe), rt), (Pe < ee || Pe + Fe > ee + V) && (ee = Pe < ee ? Pe : Pe + Fe - V, a.style.transform = "translateY(" + ee + "px)"), ue(), le = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Ee?.near !== Ie.near || Z) && (Ee = { near: Ie.near, set: $e(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), H.pin(ze)), r.uniform1f(M, (Je[0] + Pe - ee) * rt), r.uniform1f(E, (Je[1] + Pe - ee) * rt), r.uniform1f(z, me), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ee + V - Pe - Fe) * rt), a.width, Math.ceil(Fe * rt) + 1), Oe(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function tt() {
    Ee = null, H.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(z, 0), le = !0;
  }
  function gt() {
    b = !0, clearTimeout(B), cancelAnimationFrame(te), F.length = 0, u.clear(), H.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (gt(), t.lost());
  }), n.prepend(a), {
    paint: Xe,
    glide: Ge,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: tt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: H.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => ze.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      A = 0, j ? $() : D();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      le = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Z && (le = !0), Z;
    },
    destroy() {
      gt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Nn = 8, as = 18, zr = 5, cl = 24, Mb = 3, Eb = 380, ru = 50, Tb = 16, gf = (n, t, a) => n + (t - n) * a;
function ql(n, t, a, r, s = () => 0) {
  return Ki(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = gf(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Is = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, su = /* @__PURE__ */ new Map();
function Ab(n, t) {
  const a = `${n} ${t}`;
  let r = su.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Qi[n];
  r = document.createElement("canvas"), r.width = Math.round((cl * 2 + 1) * t), r.height = Math.round((Nn * 2 + as + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(Nn - u, Nn - u, cl * 2 + 1 - (Nn - u) * 2, 200, zr + u);
  };
  c(0), i.fillStyle = Is(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Is(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Is(s, s[3]), i.fill(), su.set(a, r), r;
}
function Rb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function w(T) {
    T && u.add(T), h ||= requestAnimationFrame((P) => {
      h = 0;
      for (const C of d) C.draw(P);
      const H = performance.now() + Mb, F = [...u].map((C) => ({ one: C, near: a(C.el) }));
      F.sort((C, j) => Number(j.near) - Number(C.near));
      for (const { one: C, near: j } of F) {
        if (!j && performance.now() > H) break;
        u.delete(C), C.draw(P);
      }
      (u.size || d.size) && w();
    });
  }
  function x(T, P) {
    s.set(T, P), s.size > r && s.delete(s.keys().next().value);
  }
  function b(T) {
    const P = o.get(T);
    o.delete(T);
    for (const H of P ?? []) H.came(T);
  }
  function m() {
    if (i || c || !t) return i;
    try {
      i = new Worker(`${Fr}/cards.js`, { name: Fr });
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [P, H] of T)
        H ? x(P, H) : o.has(P) && y(P), s.has(P) && b(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        y(T), s.has(T) && b(T);
    }, i;
  }
  function y(T) {
    if (l.has(T)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = n(T), P.complete && P.naturalWidth) {
      x(T, P);
      return;
    }
    l.set(T, P);
    const H = (F) => {
      l.get(T) === P && (l.delete(T), F && x(T, P), b(T));
    };
    P.decode().then(() => H(!0), () => H(!1));
  }
  function M(T) {
    const P = s.get(T);
    return P ? (s.delete(T), s.set(T, P), !0) : !1;
  }
  function E(T, P, H = null) {
    let F = T.filter((j) => !M(j));
    const C = F.length && H ? m() : null;
    C || F.forEach(y), F = F.filter((j) => !s.has(j));
    for (const j of F)
      o.has(j) || o.set(j, /* @__PURE__ */ new Set()), o.get(j).add(P);
    return C && C.postMessage({ need: F, list: H() }), F;
  }
  function z(T, P) {
    const H = o.get(T);
    H?.delete(P), !(!H || H.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function I() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const P = T.getContext("2d", { willReadFrequently: !0 }), H = /* @__PURE__ */ new Set();
    let F = null, C = !1, j = 0, A = 0, B = [], D = [];
    const $ = { el: T, came: ae, draw: J };
    function ae(Y) {
      H.delete(Y), H.size || w($);
    }
    function J(Y, K = !1) {
      if (!F) return;
      const { frames: ee, w: V, h: be, look: he, tint: le } = F;
      let de = !1;
      D = ee.map((Ae, Qe) => {
        const Ee = Math.min(1, Math.max(0, (Y - A - ru - (Qe + 1) * Tb) / Eb));
        return de ||= Ee < 1 && B[Qe] !== j, gf(B[Qe] ?? 0, j, 1 - (1 - Ee) ** 3);
      }), de ? d.add($) : d.delete($);
      const pe = window.devicePixelRatio || 1, ze = ql(he, ee.length, V, be, () => 1), Z = Math.ceil(Nn - ze[ze.length - 1].y), we = Math.round((V + Nn * 2) * pe), ue = Math.round((Z + as) * pe);
      (T.width !== we || T.height !== ue) && (T.width = we, T.height = ue, T.style.width = V + Nn * 2 + "px", T.style.height = Z + as + "px", T.style.top = -Z + "px", T.style.left = -Nn + "px");
      const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark", Xe = C ? getComputedStyle(T).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, we, ue), P.setTransform(pe, 0, 0, pe, Nn * pe, Z * pe);
      const $e = ql(he, ee.length, V, be, (Ae) => D[Ae]);
      for (let Ae = $e.length - 1; Ae >= 0; Ae--)
        te($e[Ae], ee[Ae], le, Ae + 1, _e, pe, Xe, K);
      if (K) return;
      const Oe = P.createLinearGradient(0, zr - 1, 0, as);
      Oe.addColorStop(0, "rgb(0 0 0 / 0)"), Oe.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = Oe, P.fillRect(-Nn, zr - 1, V + Nn * 2, as), P.globalCompositeOperation = "source-over";
    }
    function te({ x: Y, y: K, w: ee, h: V }, be, he, le, de, pe, ze, Z) {
      const { shine: we, dim: ue, rim: _e } = Qi[de];
      if (Z) {
        const Ge = (tt, gt) => {
          P.beginPath(), P.roundRect(Y - tt, K - tt, ee + tt * 2, as - K + zr * 2, zr + tt), P.fillStyle = gt, P.fill();
        };
        Ge(1, Is(_e, _e[3])), Ge(0, Is(he.map((tt) => tt * (1 - ue * le))));
        return;
      }
      const Xe = Ab(de, pe), $e = Math.min(cl, ee / 2 + Nn) * pe, Oe = Math.min(V, as - K), Ae = (Ge, tt, gt, Ie, Je) => P.drawImage(Xe, Ge, 0, tt, Je * pe, gt, K - Nn, Ie, Je);
      Ae(0, $e, Y - Nn, $e / pe, Nn + Oe), Ae(cl * pe, pe, Y - Nn + $e / pe, ee + Nn * 2 - $e * 2 / pe, Nn + 1), Ae(Xe.width - $e, $e, Y + ee + Nn - $e / pe, $e / pe, Nn + Oe);
      const Qe = (Ge = 0) => P.roundRect(Y, K + Ge, ee, Oe + zr, [zr, zr, 0, 0]);
      P.save(), P.beginPath(), Qe(), P.fillStyle = Is(he), P.fill(), P.clip();
      const Ee = s.get(be.s);
      if (Ee) {
        const [Ge, tt] = _i({ w: Ee.width, h: Ee.height }, ee, V), [gt, Ie] = [Ee.width * Ge, Ee.height * tt], [Je, me] = [(Ee.width - gt) / 2, (Ee.height - Ie) / 2];
        P.drawImage(Ee, Je, me, gt, Ie * Oe / V, Y, K, ee, Oe);
      }
      P.globalAlpha = ze ? 0.5 : ue * le, P.fillStyle = ze || "#000", P.fillRect(Y, K, ee, Oe), we && (P.beginPath(), Qe(), Qe(1), P.globalAlpha = we, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function fe() {
      for (const Y of H) z(Y, $);
      H.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(Y, K, ee, V, be, he = null) {
        fe(), F = { frames: Y, w: K, h: ee, look: V, tint: be ?? [0.12, 0.12, 0.14] }, T.hidden = !1, g.add($), [j, A, B] = [0, 0, Y.map(() => 0)];
        for (const le of E(Y.map(({ s: de }) => de), $, he)) H.add(le);
        J(performance.now(), H.size > 0);
      },
      /** The cover is another size. */
      resize(Y, K) {
        F && (Object.assign(F, { w: Y, h: K }), J(performance.now()));
      },
      hide() {
        F && (fe(), F = null, C = !1, T.hidden = !0, g.delete($), u.delete($), d.delete($));
      },
      /** Pointed at, or not any more. */
      open(Y) {
        !F || j === Number(Y) || ([B, j, A] = [D, Number(Y), performance.now()], Y || (A -= ru), d.add($), w($));
      },
      /** Selected, or not any more. */
      wash(Y) {
        C !== Y && (C = Y, F && w($));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!F) return /* @__PURE__ */ new Map();
        const Y = ql(F.look, F.frames.length, F.w, F.h, (K) => D[K]);
        return new Map(F.frames.map(({ id: K }, ee) => [K, Y[ee]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, P = !1) {
      if (!T.length && !i) return;
      const F = T.flatMap((C) => C.close ? C.list : []).slice(0, r / 2).reverse().filter((C) => !M(C)).reverse();
      m()?.postMessage({ lists: T.map(({ list: C }) => C), needs: F, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((P) => {
        const H = /* @__PURE__ */ new Set(), F = {
          came(C) {
            H.delete(C), H.size || P();
          }
        };
        for (const C of E(T, F)) H.add(C);
        H.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of g) w(T);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const Pb = 1.35, zb = 1.55, Ob = 1.1, Lb = 25, Cb = 15;
function Nb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Lb : Cb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function ou(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Gi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? zb : Pb));
  return a ? l.find((i) => s(a(i), a(n)) >= Ob) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const lu = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Ib(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Db({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function jb(n, t, a, r) {
  const s = (b, m) => {
    const y = b.rows[m];
    return br(y, b.items, b.width, b.look).map(({ index: M, x: E, w: z, dy: I }) => ({
      index: M,
      x: E,
      y: y.top + I,
      w: z,
      h: y.height - I,
      top: y.top
    }));
  }, o = Zn(n.rows, ...a), l = Zn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Bb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: m }) => b + m <= 0 || b >= n.width, w = (b, [m, y]) => b.top + b.height >= m && b.top <= y;
  for (const [b, m] of u) {
    if (!w(n.rows[b], a) && !w(t.rows[m], r)) continue;
    const y = s(n, b), M = s(t, m), E = Math.max(y[0].index, M[0].index), z = Math.min(y[y.length - 1].index, M[M.length - 1].index), I = (T, P) => T[P - T[0].index];
    for (const T of y) {
      const { index: P } = T, H = P >= E && P <= z, F = P < E ? E : z, C = H ? I(M, P) : iu(T, I(y, F), I(M, F));
      g.push({ index: P, a: T, b: C, only: H ? 0 : -1, fade: H || h(C) ? 0 : -1 });
    }
    for (const T of M) {
      const { index: P } = T;
      if (P >= E && P <= z) continue;
      const H = P < E ? E : z, F = iu(T, I(M, H), I(y, H));
      g.push({ index: P, a: F, b: T, only: 1, fade: h(F) ? 0 : 1 });
    }
  }
  const x = (b, m, y, M, E) => {
    const [z, I] = ul(b.rows, i, c);
    for (let T = z; T <= I; T++) {
      if (M.has(T) || !w(b.rows[T], y)) continue;
      const P = Hb(b, m, M, T);
      for (const H of s(b, T)) {
        const F = P(H);
        g.push({ index: H.index, a: E < 0 ? H : F, b: E < 0 ? F : H, only: E, fade: E });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), g;
}
function ul(n, t, a) {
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
function Fb(n, t, a) {
  let [r] = ul(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Bb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = ul(n, a, r), [c, u] = ul(t, a, r), d = [];
  for (let w = l, x = c; w <= i && x <= u; ) {
    const b = Math.min(n[w].to, t[x].to) - Math.max(n[w].from, t[x].from), m = Math.abs(n[w].top + n[w].height / 2 - s);
    b > 0 && d.push({ i: w, j: x, worth: b / (1 + 2 * m / o) }), n[w].to < t[x].to ? w++ : x++;
  }
  d.sort((w, x) => x.worth - w.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: w, j: x } of d)
    g.has(w) || h.has(x) || (g.set(w, x), h.set(x, w));
  return { ofA: g, ofB: h };
}
function iu(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Hb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let w = r + h; n.rows[w] && Math.abs(w - r) < 12; w += h)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const cu = 2500, qb = 6e4, Ub = 1500, uu = 2, Wb = 200, du = 0.5, Yb = 2, Kb = 2, Gb = 3e3, Vb = 4, fu = 1, Ul = 2, vu = 4, Xb = 3e7, Do = 1.2, jo = 110, Jb = 40, Zb = 2200, hu = 120, Qb = 450, $b = 4, ey = 80, gu = 150, ty = 900, ny = 4, ay = 400, Es = 8, ry = 12, sy = 4, oy = 48, pu = 4, mu = 1, ly = 200, Rn = /* @__PURE__ */ new WeakMap();
function iy(n) {
  return Rn.get(n).photo.getBoundingClientRect();
}
function cy(n) {
  const { cards: t, photo: a, deck: r } = Rn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function uy(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = Rb({
    address: pc,
    online: bn,
    seen: (k) => lt.has(Number(k.parentElement?.dataset.index)),
    most: bn ? 1200 : 400
  });
  let h = 0;
  const w = [];
  let x = 0, b = null, m = a.look ?? "plain", y = m, M = a.order ?? null, E = a.beside ?? !1, z = a.tall ?? Vs, I = Ns(z), T = 0, P = null, H = null, F = null, C = null, j = !1, A = !1, B = 0, D = 0, $ = 0, ae = a.onState || (() => {
  }), J = !0, te = 0, fe = !1, Y = !1, K = null, ee = !1;
  const V = () => j || w.length > 0;
  function be(k) {
    k.length && !r.length && (x = Math.max(x, Gn(k[0])));
    for (const R of k) (Gn(R) <= x ? r : w).push(R);
    a.folded?.(w.length ? Gn(w[0]) : null, b);
  }
  function he(k) {
    if (B <= 0) return;
    const R = s.length, q = He ? He.began : I;
    if (h = Ko(s, r, h, B, k, m, M, E, q), s.length > R) {
      const G = s[s.length - 1];
      T = G.top + G.height + In;
      for (const ce of s.slice(R)) o.push(...Ll(ce, r, B, m));
    }
    de();
  }
  function le() {
    const k = b ? b.reduce((ce, ye) => ce + (ye.t <= x ? ye.tiles : 0), 0) : H;
    if (k === null || V() || B <= 0 || h >= k) return 0;
    const R = s.length ? h / s.length : Math.max(1, B / I), q = s.length ? T / s.length : I + In, G = Math.round((k - h) / R * q);
    return Math.max(0, Math.min(G, Xb - T));
  }
  function de() {
    n.style.height = T + le() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function pe() {
    return window.scrollY - n.offsetTop;
  }
  function ze(k) {
    for (const ce of [c, i])
      for (let ye = ce.length - 1; ye >= 0; ye--)
        if (ce[ye].classList.contains("stacked") === k) return ce.splice(ye, 1)[0];
    const R = document.createElement("div");
    R.className = k ? "tile stacked" : "tile", R.tabIndex = -1;
    const q = document.createElement("div");
    q.className = "tile-photo";
    const G = document.createElement("img");
    return G.decoding = "async", G.draggable = !1, G.addEventListener("load", () => {
      Rn.get(R).thumbed = !0, Je(R);
    }), G.addEventListener("error", () => R.classList.add("missing")), q.appendChild(G), R.appendChild(q), Rn.set(R, { img: G, photo: q, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(R), R;
  }
  function Z(k, R, q = !1) {
    const G = Rn.get(R);
    for (const ce of [G.img, ...G.cards.map((ye) => ye.firstChild)])
      ce.complete || ce.removeAttribute("src");
    if (Ie(G), G.deck?.hide(), G.asked = G.thumbed = !1, R.classList.remove("loaded", "missing", "error", "found"), G.photo.style.backgroundImage = "", l.delete(k), _t.delete(k), G.kept = q && !R.contains(document.activeElement), G.kept) {
      c.push(R);
      return;
    }
    R.remove(), i.push(R);
  }
  function we(k) {
    const R = Rn.get(k);
    if (!R.asked) return;
    R.cards.slice(0, R.frames.length).every((G) => G.firstChild.complete) && k.classList.add("dealt");
  }
  function ue(k, R) {
    const q = Rn.get(k);
    for (!d && !q.deck && (q.deck = g.create(), k.insertBefore(q.deck.el, q.photo)); d && q.cards.length < R; ) {
      const G = document.createElement("div");
      G.className = "print", G.hidden = !0;
      const ce = document.createElement("img");
      ce.decoding = "async", ce.draggable = !1, ce.fetchPriority = "low", ce.addEventListener("load", () => {
        G.classList.add("in"), we(k);
      }), ce.addEventListener("error", () => we(k)), G.appendChild(ce), k.insertBefore(G, k.firstChild), G.style.setProperty("--deep", String(q.cards.length + 1)), q.cards.push(G);
    }
    q.tally || (q.tally = document.createElement("span"), q.tally.className = "tally-chip", q.tally.textContent = "0", q.photo.appendChild(q.tally));
  }
  function _e(k, R, q, G, ce, ye) {
    const Te = Rn.get(k);
    q.length && ue(k, q.length), k.classList.remove("dealt"), Te.frames = d ? q : [], Te.w = G, Te.h = ce, !d && q.length && Te.deck.show(q, G, ce, m, Ue(R), ye && !re ? null : () => Se(Number(k.dataset.index)));
    for (const Ve of Te.cards)
      Ve.hidden || (Ve.hidden = !0, Ve.className = "print");
    Te.tally && (Te.tally.firstChild.data = String(R.n));
  }
  function Xe(k, R) {
    const q = Ki(m, k.frames.length, k.w, k.h);
    k.frames.forEach((G, ce) => {
      const ye = k.cards[ce];
      ye.dataset.id = String(G.id), ye.className = R ? "print" : "print prompt", ye.style.setProperty("--rest", Fe(q[ce].rest)), ye.style.setProperty("--open", Fe(q[ce].open)), ye.hidden = !1, ye.firstChild.src = pc(G.s);
    });
  }
  const $e = /* @__PURE__ */ new Set(), Oe = /* @__PURE__ */ new Map();
  let Ae = 0;
  const Qe = (k, R) => a.sharp && !$e.has(k.s) && Q1(k, R.w, R.h, devicePixelRatio);
  function Ee(k = pe(), R = window.innerHeight) {
    if (!a.sharp || !J || He || d && re >= Do) return;
    const q = d ? 0 : Math.min(R, re * gu) * (fe ? -1 : 1), G = [];
    for (const [ce, ye] of l) {
      const Te = Rn.get(ye), Ve = r[ce];
      if (!Te.edge && !Qe(Ve, Te)) continue;
      const ot = Te.y + Te.h / 2 - k - R / 2, st = Math.abs(ot - q) - Te.h / 2, Lt = Math.max(Te.w, Te.h) * devicePixelRatio;
      Te.edge && st > R * 2 ? (Ie(Te), Je(ye)) : ss(Lt) > Te.edge && st < R && G.push({ el: ye, item: Ve, away: st, long: Lt });
    }
    G.sort((ce, ye) => ce.away - ye.away);
    for (const { el: ce, item: ye, long: Te } of G.slice(0, $b - Ae)) Ge(ce, ye.s, Te);
  }
  async function Ge(k, R, q) {
    const G = Rn.get(k), ce = new Image();
    gt(G), G.coming = ce;
    const ye = new Promise((Te, Ve) => G.halt = Ve);
    G.edge = ss(q), ce.alt = "", ce.draggable = !1, ce.src = tl(R, q), Ae++;
    try {
      const Te = ce.decode().catch((Ve) => {
        if (G.coming !== ce || bn || G.edge === ss(1 / 0)) throw Ve;
        return G.edge = ss(1 / 0), ce.src = tl(R), ce.decode();
      });
      await Promise.race([Te, ye]), G.coming === ce && tt(G, R, ce);
    } catch {
      G.coming === ce && (G.coming = null, G.sharp || (G.edge = 0, $e.add(R)));
    }
    Je(k), Ae--, Ee(Re.top, Re.vh);
  }
  function tt(k, R, q) {
    k.sharp?.remove(), k.sharp = q, k.coming = null, k.img.after(q), Oe.delete(R), Oe.set(R, { img: q, edge: k.edge }), Oe.size > ey && Oe.delete(Oe.keys().next().value);
  }
  function gt(k) {
    k.coming?.removeAttribute("src"), k.coming = null, k.halt?.();
  }
  function Ie(k) {
    k.sharp?.remove(), gt(k), k.sharp = null, k.edge = 0;
  }
  function Je(k) {
    const R = Rn.get(k), q = r[Number(k.dataset.index)];
    if (!q || !R.thumbed) return;
    const G = !R.sharp && k.classList.contains("backed") && d?.clear(q.s) && Qe(q, R);
    k.classList.toggle("loaded", !G);
  }
  let me = null, ke = 0;
  function Pe(k, R) {
    if (!d) return;
    const q = re === 0;
    if (clearTimeout(ke), q || (ke = setTimeout(() => {
      !J || He || (re = 0, Pe(pe(), window.innerHeight));
    }, jo)), me && me.tall === I && me.still === q && me.count === s.length && Math.abs(me.top - k) < R / 4) return;
    me = { top: k, tall: I, still: q, count: s.length };
    const ce = fe ? -1 : 1, ye = k + R / 2 + re * gu * ce, [Te, Ve] = fe ? [pu, mu] : [mu, pu], ot = Zn(s, ye - R * (0.5 + Te), ye + R * (0.5 + Ve));
    if (!ot) return d.want([]);
    const st = [];
    for (let on = ot[0]; on <= ot[1]; on++) {
      const ba = s[on], ya = (ba.top + ba.height / 2 - ye) * ce;
      st.push({ row: ba, away: ya < 0 ? -ya * 2 : ya });
    }
    st.sort((on, ba) => on.away - ba.away);
    const Lt = [];
    for (const { row: on } of st)
      for (const { index: ba, w: ya } of br(on, r, B, m))
        (wi(Math.max(ya, on.height) * devicePixelRatio) || q && Lt.length < ly) && Lt.push(r[ba].s);
    d.want(Lt);
  }
  const Fe = ({ y: k, s: R }) => `translateY(${k.toFixed(2)}px) scale(${R.toFixed(4)})`;
  let rt = 0;
  function nt(k = pe()) {
    if (clearTimeout(rt), rt = 0, m === "plain" || !J || !d) return;
    const R = window.innerHeight, q = k - R / 2, G = Zn(s, q, q + R * 2);
    if (G)
      for (let ce = s[G[0]].from; ce < s[G[1]].to; ce++) {
        const ye = Rn.get(l.get(ce));
        if (!ye || ye.asked || (ye.asked = !0, !ye.frames.length)) continue;
        const Te = l.get(ce).classList.contains("backed");
        Xe(ye, re === 0 && !ye.kept && !Te && lt.has(ce));
      }
  }
  let wt = 0, se = 0, re = 0, Re = { top: 0, vh: window.innerHeight };
  function De({ top: k, vh: R }) {
    re < Do ? (nt(k), Ee(k, R)) : (d || Ee(k, R), clearTimeout(rt), rt = setTimeout(() => {
      re = 0, nt(), Ee();
    }, jo));
  }
  function ct(k, R, q, G, ce, ye) {
    let Te = l.get(k);
    const Ve = r[k];
    if (_t.delete(k)) {
      const ot = Rn.get(Te);
      ot.w = G, ot.h = ce, ot.deck?.resize(G, ce), Te.classList.contains("loaded") || u.push(k);
    }
    if (!Te) {
      const ot = uo(m, Ve);
      Te = ze(ot.length > 0), Te.dataset.index = String(k);
      const st = Rn.get(Te).img;
      _e(Te, Ve, ot, G, ce, ye), st.fetchPriority = ye ? "high" : "low", Te.classList.remove("loaded", "missing"), st.src = Rs(Ve.s), st.complete && st.naturalWidth && (Rn.get(Te).thumbed = !0, Te.classList.add("loaded"));
      const Lt = d?.has(Ve.s) ?? !1;
      Te.classList.toggle("backed", Lt);
      const on = Qe(Ve, Rn.get(Te)) ? Oe.get(Ve.s) : null;
      on && !on.img.isConnected && on.edge >= ss(Math.max(G, ce) * devicePixelRatio) && (Rn.get(Te).edge = on.edge, tt(Rn.get(Te), Ve.s, on.img)), Lt || u.push(k), a.fill && a.fill(Te, Ve), yt(Te), Te.isConnected || n.appendChild(Te), l.set(k, Te);
    }
    Rn.get(Te).y = q, Te.style.width = G + "px", Te.style.height = ce + "px", Te.style.transform = "translate(" + R + "px," + q + "px)";
  }
  function yt(k) {
    Rn.get(k).deck?.wash(k.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function Ue(k) {
    return k.tint === void 0 && (k.tint = k.th ? a.average(k.th) : null), k.tint;
  }
  function Ne(k, R) {
    R.th && (R.url === void 0 && (R.url = a.thumbHash(R.th)), R.url && (Rn.get(k).photo.style.backgroundImage = "url(" + R.url + ")"));
  }
  function ut() {
    $ = 0;
    const k = performance.now() + Vb, R = [];
    for (const G of u) {
      const ce = l.get(G);
      ce && !ce.classList.contains("loaded") && R.push(G);
    }
    R.sort((G, ce) => Number(lt.has(ce)) - Number(lt.has(G)));
    let q = 0;
    for (; q < R.length && performance.now() < k; ) {
      const G = R[q++];
      Ne(l.get(G), r[G]);
    }
    u.length = 0;
    for (const G of R.slice(q)) u.push(G);
    u.length && ($ = requestAnimationFrame(ut));
  }
  const ht = /* @__PURE__ */ new Map(), St = [];
  let pt = "";
  function ne(k, R) {
    const q = o.length ? Zn(o, k - R, k + R * 2) : null, G = q ? q.join() : "";
    if (G !== pt) {
      pt = G;
      for (const [ce, ye] of ht)
        q && ce >= q[0] && ce <= q[1] || (ht.delete(ce), ye.remove(), St.push(ye));
      for (let ce = q?.[0] ?? 0; q && ce <= q[1]; ce++) {
        if (ht.has(ce)) continue;
        const ye = o[ce], Te = St.pop() ?? a.makeHead();
        Te.dataset.head = String(ce), xe(Te, ye), n.appendChild(Te), ht.set(ce, Te);
      }
    }
  }
  function xe(k, R) {
    k.style.width = R.w + "px", k.style.height = R.height + "px", k.style.transform = "translate(" + R.x + "px," + R.top + "px)", a.fillHead(k, R, R.part ? [] : at(R.at));
  }
  function Be() {
    for (const k of ht.values())
      k.remove(), St.push(k);
    ht.clear(), o.length = 0, pt = "";
  }
  function at(k) {
    let R = k + 1;
    for (; R < r.length && !hi(r, R, M); ) R++;
    return r.slice(k, R);
  }
  let mt = 0;
  const _t = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let At = 0, je = 0;
  function vt(k, R, q) {
    cancelAnimationFrame(At), At = 0;
    const G = q ? 1 / 0 : performance.now() + Kb, ce = s[k[0]].from, ye = s[k[1]].to, Te = [];
    for (const ln of l.keys()) (ln < ce || ln >= ye) && Te.push(ln);
    const Ve = [];
    for (let ln = k[0]; ln <= k[1]; ln++) Ve.push(ln);
    const ot = window.innerHeight, st = (ln) => ln.top < R + ot && ln.top + ln.height > R, Lt = (ln) => st(ln) ? 0 : ln.top < R === fe ? 1 : 2;
    Ve.sort((ln, Un) => Lt(s[ln]) - Lt(s[Un]) || (fe ? Un - ln : ln - Un)), lt.clear();
    for (const ln of Ve) {
      if (!st(s[ln])) break;
      for (let Un = s[ln].from; Un < s[ln].to; Un++) lt.add(Un);
    }
    let on = !1, ba = 0;
    const ya = !et(R, ot);
    for (const ln of Ve) {
      const Un = s[ln];
      if (!(!_t.size && l.has(Un.from) && l.has(Un.to - 1))) {
        if (!(ya && st(Un)) && G < 1 / 0 && (on = ba++ >= Yb || performance.now() > G))
          break;
        for (let Zs = Un.from; Zs < Un.to && Te.length; Zs++) {
          const Qs = Te.pop();
          Z(Qs, l.get(Qs), !0);
        }
        Dt(Un, st(Un));
      }
    }
    for (const ln of c) ln.remove();
    for (i.push(...c.splice(0)); Te.length && !(on ||= performance.now() > G); ) {
      const ln = Te.pop();
      Z(ln, l.get(ln));
    }
    on && (At = requestAnimationFrame(() => Rt())), u.length && !$ && ($ = requestAnimationFrame(ut));
  }
  function Dt(k, R) {
    for (const q of br(k, r, B, m))
      ct(q.index, q.x, k.top + q.dy, q.w, k.height - q.dy, R);
  }
  function Rt(k = !1) {
    if (!J || He) return;
    const R = window.innerHeight, q = window.scrollY, G = q - n.offsetTop, ce = performance.now();
    if (Re = { top: G, vh: R }, q !== wt) {
      fe = q > 0 && q < wt;
      const st = Math.max(1, ce - se);
      re += (Math.abs(q - wt) / st - re) * (1 - Math.exp(-st / Jb)), wt = te = q, se = ce;
    } else ce - se >= jo && (re = 0);
    d?.paint({
      rows: s,
      items: r,
      width: B,
      look: m,
      top: G,
      upward: fe,
      vh: R,
      whole: T,
      between: (st, Lt) => Zn(s, st, Lt)
    }), Pe(G, R), ne(G, R);
    const ye = et(G, R), Te = ye ? du : fe ? Ul : fu, Ve = ye ? du : fe ? fu : Ul, ot = Zn(s, G - R * Te, G + R * (1 + Ve));
    if (ot) {
      if (q !== mt && (mt = q, Vt = fe ? Math.max(0, s[ot[0]].from - Wb) : s[ot[0]].from), clearTimeout(je), !k && re >= Do && ye) {
        clearTimeout(rt), je = setTimeout(Rt, jo);
        return;
      }
      re && Me(ot, R), vt(ot, G, k), Gt(ot, R), re || Me(ot, R), De(Re);
    }
  }
  const xt = /* @__PURE__ */ new Map();
  function Gt(k, R) {
    if (d || !a.readAhead || re < Do) return;
    const q = fe ? -1 : 1, G = Math.min(re * ty, R * ny), ce = s[fe ? k[0] : k[1]];
    for (let ye = (fe ? k[0] : k[1]) + q; s[ye] && !(Math.abs(s[ye].top - ce.top) > G); ye += q)
      for (let Te = s[ye].from; Te < s[ye].to; Te++) {
        const { s: Ve } = r[Te];
        if (xt.has(Ve)) continue;
        const ot = new Image();
        ot.fetchPriority = "low", ot.src = Rs(Ve), xt.set(Ve, ot);
      }
    for (const [ye, Te] of xt) {
      if (xt.size <= ay) break;
      Te.complete || Te.removeAttribute("src"), xt.delete(ye);
    }
  }
  let an = -1;
  function Se(k) {
    const R = k - k % Es;
    return r.slice(R, R + Es).flatMap((q) => uo(m, q).map(({ s: G }) => G));
  }
  function Me(k, R) {
    if (d || !a.readAhead || m === "plain") return;
    const q = fe ? k[0] : k[1];
    if (q === an) return;
    an = q;
    const G = (st) => {
      const [Lt, on] = Zn(s, Re.top - R * st, Re.top + R * (1 + st)) ?? k;
      return [Math.floor(s[Lt].from / Es), Math.ceil(s[on].to / Es)];
    }, [ce, ye] = G(ry), Te = G(sy), Ve = Math.floor(s[q].from / Es), ot = [];
    for (let st = ce; st < ye; st++) {
      const Lt = (st - Ve) * (fe ? -1 : 1);
      ot.push({ k: st, away: Lt < 0 ? -Lt * 2 : Lt, close: st >= Te[0] && st < Te[1] });
    }
    ot.sort((st, Lt) => st.away - Lt.away), ot.length = Math.min(ot.length, oy), g.ahead(ot.map(({ k: st, close: Lt }) => ({ list: Se(st * Es), close: Lt })), re > 0);
  }
  function et(k, R) {
    const q = d && Zn(s, k, k + R);
    if (!q) return !1;
    const G = s[q[0]].from, ce = s[q[1]].to;
    let ye = 0;
    for (let Te = G; Te < ce; Te++) d.has(r[Te].s) || ye++;
    return ye <= (ce - G) * 0.1;
  }
  function Ye(k = pe()) {
    return B <= 0 || !J ? !1 : T - (k + window.innerHeight) < cu;
  }
  function Ze() {
    return a.readAhead && J && B > 0 && !V() && r.length < qb;
  }
  function it() {
    Ze() ? Ot(!0) : d ? d.load() : Et();
  }
  function Et() {
    for (let k = 0; k < uu; k++) en();
  }
  let Ut = Promise.resolve();
  function Ot(k = !1) {
    return A || V() || ee || (A = !0, Ut = Mn(k)), Ut;
  }
  function Wt(k) {
    typeof k.stacks == "number" ? (H = k.stacks, F = typeof k.total == "number" ? k.total : null, C = k.stacked ?? null) : typeof k.total == "number" && (H = k.total);
  }
  function zt(k, R) {
    P === null && (b = k.parts ?? null), be(k.photos), P = k.next, j = P === null, Wt(k), he(V()), d?.spoil(), Rt(), d?.load(), ae({ loading: !R, count: r.length, exhausted: V(), total: H, tiles: F, stacked: C });
  }
  async function bt() {
    const k = D, R = K;
    let q = !1;
    ae({ loading: !0, exhausted: !1 });
    try {
      const G = await a.fetchPage(null);
      if (k !== D) return;
      const ce = [];
      Ko(ce, G.photos, 0, B, G.next === null, m, R.order, R.beside, I);
      const ye = ce.findIndex((Ve) => Ve.top > window.innerHeight - n.offsetTop), Te = G.photos.slice(0, ce[ye < 0 ? ce.length - 1 : ye]?.to ?? 0);
      if (await Ft(Te, R.pictures), k !== D) return;
      un(R.order, R.beside), zt(G, !1);
    } catch (G) {
      if (q = !0, k !== D) return;
      un(R.order, R.beside), ae({ error: String(G) });
    } finally {
      k === D && (A = !1, ae({ loading: !1, count: r.length, exhausted: V(), total: H, tiles: F, stacked: C }), !q && !V() && Ye() ? Ot() : q || it());
    }
  }
  function Ft(k, R) {
    const q = k.filter(({ s: G }) => !d?.has(G)).map(({ s: G }) => {
      const ce = new Image();
      return R.push(ce), ce.fetchPriority = "high", ce.src = Rs(G), ce.decode().catch(() => {
      });
    });
    return d || q.push(g.ready(k.flatMap((G) => uo(m, G).map(({ s: ce }) => ce)))), Promise.race([Promise.all(q), new Promise((G) => setTimeout(G, Ub))]);
  }
  function un(k, R) {
    K = null, Ma(), M = k, E = R;
    for (const [q, G] of Array.from(l)) Z(q, G);
    g.ahead([]), an = -1, r.length = 0, w.length = 0, x = 0, b = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, h = 0, T = 0, xn = wa = null, P = null, H = null, F = null, C = null, j = !1, n.style.height = "0px", d?.spoil(), te = 0, J && window.scrollTo(0, 0);
  }
  async function Mn(k) {
    const R = D;
    let q = !1;
    ae({ loading: !k, count: r.length, exhausted: V(), total: H, tiles: F, stacked: C });
    try {
      do {
        const G = await a.fetchPage(P);
        if (R !== D) return;
        zt(G, k);
      } while (!V() && Ye());
    } catch (G) {
      q = !0, R === D && ae({ error: String(G) });
    } finally {
      R === D && (A = !1, ae({ loading: !1, count: r.length, exhausted: V(), total: H, tiles: F, stacked: C }), q || it());
    }
  }
  function fn() {
    w.length && (va(), x = Gn(w[0]), be(w.splice(0)), he(V()), d?.spoil(), Rt(), ae({ count: r.length, exhausted: V() }), Ye() ? Ot() : it());
  }
  const Cn = /* @__PURE__ */ new Set();
  let Tn = 0, Vt = 0;
  function gn(k) {
    for (let R = 0; R < r.length; R++) {
      Vt >= r.length && (Vt = 0);
      const q = k(r[Vt]);
      if (q) return q;
      Vt++;
    }
    return null;
  }
  const $t = () => gn(({ s: k }) => Cn.has(k) || d?.has(k) ? null : k);
  function Qt(k) {
    const R = /* @__PURE__ */ new Set(), q = ({ s: ye }) => !R.has(ye) && !d.asked(ye), G = (ye) => q(ye) ? ye.s : null, ce = (ye) => uo(m, ye).find(q)?.s;
    for (const ye of [G, ce])
      for (let Te; R.size < k && (Te = gn(ye)); ) R.add(Te);
    return [...R];
  }
  async function en() {
    if (!a.readAhead || a.sparing || Tn >= uu) return;
    Tn++;
    let k = 0;
    for (let R; J && !A && k < 3 && (R = $t()) !== null; ) {
      Cn.add(R);
      try {
        await (await fetch(Rs(R), { priority: "low" })).arrayBuffer(), k = 0;
      } catch {
        k++, Cn.delete(R), await new Promise((q) => setTimeout(q, 1e3));
      }
    }
    Tn--;
  }
  let ra = 0;
  function sa() {
    J && (te = window.scrollY, !ra && (ra = requestAnimationFrame(() => {
      ra = 0;
      const k = pe();
      Rt(), rn && We(), Ye(k) && Ot();
    })));
  }
  let xn = null;
  function da() {
    const k = Zn(s, pe(), pe() + window.innerHeight), R = [];
    if (k)
      for (const q of s.slice(k[0], k[1] + 1))
        for (let G = q.from; G < q.to; G++)
          R.push({ id: r[G].id, at: G, offset: q.top - pe() });
    return R;
  }
  function rr() {
    if (xn?.y === window.scrollY) return [xn.anchor];
    const k = da(), R = k.filter((q) => q.offset >= n.offsetTop);
    return R.length ? R : k;
  }
  function Xn(k, R = null) {
    Ma(), wa = me = null;
    const q = R ?? da(), G = !d && !k && m === y;
    y = m;
    for (const [Ve, ot] of Array.from(l))
      G && !ot.classList.contains("backed") ? _t.add(Ve) : Z(Ve, ot);
    s.length = 0, Be(), u.length = 0, h = 0, T = 0, d?.spoil();
    const ce = q.find((Ve) => Ve.offset >= n.offsetTop) ?? q[0];
    let ye = xn && xn.y === window.scrollY ? xn.anchor : ce;
    if (k) {
      k();
      const Ve = new Map(r.flatMap((st, Lt) => (st.m ?? [st]).map((on) => [on.id, Lt]))), ot = q.filter((st) => Ve.has(st.id)).map((st) => ({ ...st, at: Ve.get(st.id), by: Math.abs(Ve.get(st.id) - st.at) }));
      ye = ot.reduce((st, Lt) => Lt.by < st.by ? Lt : st, ot[0]);
    }
    he(V());
    const Te = ye && s.find((Ve) => Ve.to > ye.at);
    Te && window.scrollY > 0 ? (window.scrollTo(0, Te.top + n.offsetTop - ye.offset), xn = { anchor: ye, y: window.scrollY }) : xn = null, Rt(!0);
    for (const Ve of _t) Z(Ve, l.get(Ve));
    a.laid?.(), Ye() && Ot();
  }
  let He = null, wa = null;
  const Hr = () => J && d !== null && et(pe(), window.innerHeight);
  function qr(k, R) {
    const q = k.rows.find((G) => G.to > R.at) ?? k.rows[k.rows.length - 1];
    return k.middle = R.at < 0 ? 0 : q.top + q.height / 2, k;
  }
  function Er(k) {
    const R = -sr(k), q = Zn(k.rows, R, R + window.innerHeight) ?? [0, 0], { from: G } = k.rows[q[0]], { to: ce } = k.rows[q[1]];
    return (ye) => Fb(fa(ye).rows, G, ce);
  }
  function fa(k) {
    let R = He.views.get(k);
    if (R) return R;
    R = k === He.began ? { rows: s, packed: h } : { rows: [] }, R.packed ??= Ko(R.rows, r, 0, B, V(), m, M, E, k);
    const q = R.rows[R.rows.length - 1];
    return Object.assign(R, { size: k, items: r, width: B, look: m, whole: q.top + q.height + In }), He.views.set(k, qr(R, He.anchor)), R;
  }
  function Ur() {
    const k = window.scrollY;
    if (!He && wa?.y === k) return wa.anchor;
    if (k <= 0) return { at: -1, y: n.offsetTop };
    const R = (n.offsetTop + window.innerHeight) / 2, [q] = Zn(s, pe() + R, pe() + R), G = (ye) => Math.abs(ye.x + ye.w / 2 - B / 2), { index: ce } = br(s[q], r, B, m).reduce((ye, Te) => G(Te) < G(ye) ? Te : ye);
    return { at: ce, y: s[q].top + s[q].height / 2 - pe() };
  }
  function Tr(k) {
    const R = performance.now();
    if (!He) {
      const q = Ur(), G = n.offsetTop;
      He = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: q,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: R,
        head: G,
        foot: document.documentElement.scrollHeight - G - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Wr)
      }, He.a = fa(I), clearTimeout(je), clearTimeout(rt), cancelAnimationFrame(At);
    }
    He.dragged = R - He.since < hu, He.since = R, z = k, I = Ns(k);
  }
  const sr = (k) => Db({
    middle: k.middle,
    y: He.anchor.y,
    whole: k.whole,
    head: He.head,
    foot: V() ? He.foot : 1 / 0,
    vh: window.innerHeight
  });
  function bs(k) {
    const R = He.dragged && k - He.since < hu;
    let q = R ? z : I;
    if (He.b && !R) {
      const { a: { size: G }, b: { size: ce } } = He;
      if (q > Math.min(G, ce) && q < Math.max(G, ce)) {
        const ye = Er(He.a);
        q = lu(ye(I), ye(G), ye(ce)) < 0.5 ? G : ce;
      }
    }
    for (Object.assign(He, Nb(He, q, Math.min(40, k - He.then), R), { then: k }); ; ) {
      if (!He.b) {
        const { size: ce, a: ye } = He;
        if (ce === ye.size) return 0;
        const Te = ce > ye.size ? Math.max(ce, q) : Math.min(ce, q), Ve = ou(ye.size, Te, R ? Er(ye) : null);
        if (Ve === null) return 0;
        He.b = fa(Ve);
      }
      const G = lu(He.size, He.a.size, He.b.size);
      if (G > 0 && G < 1) return G;
      G >= 1 && (He.a = He.b), He.b = null;
    }
  }
  function Wr() {
    const k = performance.now(), R = window.innerHeight, q = window.scrollY;
    if (Math.abs(q - He.y) > R) {
      He.anchor = Ur();
      for (const Lt of He.views.values()) qr(Lt, He.anchor);
      He.near = He.ahead = null;
    } else q !== He.y && (He.anchor = { ...He.anchor, y: He.anchor.y - (q - He.y) });
    He.y = q;
    const G = bs(k), { a: ce } = He, ye = He.b ?? ce, Te = [ce, ye].map(sr), Ve = (Lt) => Lt?.a === ce && Lt.b === ye && Lt.spans.every(([on, ba], ya) => -Te[ya] >= on && R - Te[ya] <= ba);
    Ve(He.near) ? He.b && Kr(R) : (He.near = Ve(He.ahead) ? He.ahead : Yr(ce, ye, R), He.ahead = null, or(He.near, R), Xs());
    const { near: ot } = He, st = q - He.head;
    n.classList.add("zooming"), d.glide(ot, Te.map((Lt, on) => Lt + ot.down[on]), G, { width: B, top: st, vh: R }), Ya(Te, G, st), !He.b && He.size === I && k - He.since > Qb ? Vr() : He.frame = requestAnimationFrame(Wr);
  }
  function Yr(k, R, q) {
    const G = q * 0.4, ce = [k, R].map(sr).map((Ve) => [-Ve - G, q - Ve + G]), ye = jb(k, R, ce[0], ce[1]), Te = Gr(R, 1, ye);
    return k !== R && Te.push(...Gr(k, 0, ye)), { a: k, b: R, near: ye, items: r, look: m, down: ce.map(([Ve]) => Ve), spans: ce, signs: Te };
  }
  function or(k, R) {
    const [{ down: q }, G] = [k, R / 2 + R * 0.4], ce = [];
    for (const { index: ye, a: Te, b: Ve } of k.near)
      wi(Math.max(Te.w, Te.h, Ve.w, Ve.h) * devicePixelRatio) && ce.push({ s: r[ye].s, away: Math.abs(Ve.y + Ve.h / 2 - q[1] - G) });
    me = null, d.want(ce.sort((ye, Te) => ye.away - Te.away).map(({ s: ye }) => ye));
  }
  function Kr(k) {
    if (He.ahead) return;
    const { a: R, b: q } = He, G = q.size > R.size ? 1 / 0 : 0;
    let ce = !1;
    const ye = Er(q), Te = ou(q.size, G, (Ve) => He.views.has(Ve) ? ye(Ve) : ce ? G : (ce = !0, ye(Ve)));
    Te !== null && !ce && (He.ahead = Yr(q, fa(Te), k));
  }
  function Xs() {
    for (const { el: k } of He.signs) k.remove();
    He.signs = He.near.signs, n.append(...He.signs.map(({ el: k }) => k));
  }
  function Gr(k, R, q) {
    const G = /* @__PURE__ */ new Map();
    for (const ot of q)
      (R ? ot.only >= 0 : ot.only < 0) && G.set(ot.index, ot);
    const ce = [];
    if (!G.size) return ce;
    const ye = Math.max(...G.keys()), Te = Math.min(...G.keys()), Ve = k.rows.filter((ot) => ot.to > Te && ot.from <= ye);
    for (const ot of Ve.flatMap((st) => Ll(st, r, B, m))) {
      const st = G.get(ot.at);
      if (!st) continue;
      const Lt = a.makeHead();
      Lt.classList.add("adrift"), xe(Lt, ot);
      const on = R ? st.b : st.a;
      ot.part && (Lt.style.width = ot.w + "px"), ce.push({ el: Lt, box: st, right: ot.x - on.x, down: ot.top - on.top });
    }
    return ce;
  }
  function Ya(k, R, q) {
    for (const { el: G, box: ce, right: ye, down: Te } of He.signs) {
      const Ve = ce.a.top + k[0], ot = ce.a.x + (ce.b.x - ce.a.x) * R + ye, st = Ve + (ce.b.top + k[1] - Ve) * R + Te + q;
      G.style.transform = "translate(" + ot.toFixed(2) + "px," + st.toFixed(2) + "px)", ce.only && (G.style.opacity = Ib(ce.only, R).toFixed(3));
    }
  }
  function Ma() {
    if (He) {
      cancelAnimationFrame(He.frame);
      for (const { el: k } of He.signs) k.remove();
      He = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Vr() {
    const { a: k, anchor: R } = He, q = Math.round(He.head - sr(k));
    if (Ma(), k.rows !== s) {
      for (const [G, ce] of Array.from(l)) Z(G, ce);
      Be(), u.length = 0, s.length = 0;
      for (const G of k.rows) {
        s.push(G);
        for (const ce of Ll(G, r, B, m)) o.push(ce);
      }
      h = k.packed, T = k.whole, he(V());
    }
    if (xn = null, !J) {
      te = q;
      return;
    }
    window.scrollY !== q && window.scrollTo(0, q), wt = te = window.scrollY, se = performance.now(), re = 0, wa = { anchor: R, y: window.scrollY }, Rt(), a.laid?.(), Ye() && Ot();
  }
  function va() {
    He && (He.a = fa(I), Vr());
  }
  async function Ar() {
    const k = ++D;
    A = !0, ae({ loading: !0 });
    const R = () => {
      if (!a.readAhead) return r.length;
      const Ve = Zn(s, pe(), pe() + window.innerHeight * (1 + Ul));
      return Ve ? s[Ve[1]].to : 0;
    }, q = [], G = /* @__PURE__ */ new Map(), ce = () => {
      if (!ee || window.scrollY <= 0) return q.length >= R();
      const Ve = rr(), ot = Ve.filter((st) => G.has(st.id)).map((st) => G.get(st.id));
      return ot.length * 2 > Ve.length && q.length >= Math.max(...ot) + 2 * da().length;
    };
    let ye = null, Te = !1;
    try {
      do {
        const ot = await a.fetchPage(ye);
        if (k !== D) return;
        ye === null && (b = ot.parts ?? null);
        for (const st of ot.photos) {
          if (ee) for (const Lt of st.m ?? [st]) G.set(Lt.id, q.length);
          q.push(st);
        }
        ye = ot.next, Wt(ot);
      } while (ye !== null && !ce());
      const Ve = ee ? rr() : null;
      ee = !1, A = !1, P = ye, j = ye === null, Xn(() => {
        r.length = 0, w.length = 0, be(q);
      }, Ve);
    } catch (Ve) {
      Te = !0, k === D && ae({ error: String(Ve) });
    } finally {
      k === D && (Te && (A = !1), ae({ loading: !1, count: r.length, exhausted: V(), total: H, tiles: F, stacked: C }), Te || it());
    }
  }
  function Xr() {
    if (!J) return;
    const k = n.clientWidth;
    k === B || k <= 0 || (B = k, Xn());
  }
  let Jr = !1, rn = null, Da = 0, ta = null, Ka = !1;
  function oe(k, R) {
    const q = n.getBoundingClientRect();
    return { x: k - q.left, y: R - q.top };
  }
  function Ce(k) {
    ta || (ta = document.createElement("div"), ta.className = "marquee", n.appendChild(ta)), ta.hidden = !1, ta.style.width = k.right - k.left + "px", ta.style.height = k.bottom - k.top + "px", ta.style.transform = "translate(" + k.left + "px," + k.top + "px)";
  }
  function We() {
    if (!rn) return;
    const { x: k, y: R } = oe(rn.cx, rn.cy);
    if (!rn.live) {
      if (Math.abs(k - rn.ax) < vu && Math.abs(R - rn.ay) < vu) return;
      rn.live = !0, a.sweepStart(rn.index === null ? null : r[rn.index], rn.index);
    }
    const q = {
      left: Math.min(rn.ax, k),
      right: Math.max(rn.ax, k),
      top: Math.min(rn.ay, R),
      bottom: Math.max(rn.ay, R)
    };
    Ce(q), a.sweepMove(Cl(s, r, B, q, m).map((G) => r[G]));
  }
  function Mt(k) {
    if (va(), Ka = !1, !Jr || k.button !== 0 || k.shiftKey) return;
    const { x: R, y: q } = oe(k.clientX, k.clientY), ce = Cl(s, r, B, { left: R, top: q, right: R, bottom: q }, m);
    rn = {
      ax: R,
      ay: q,
      cx: k.clientX,
      cy: k.clientY,
      index: ce.length ? ce[0] : null,
      live: !1
    }, window.addEventListener("pointermove", jt), window.addEventListener("pointerup", Xt), window.addEventListener("pointercancel", Xt);
  }
  function jt(k) {
    rn && (rn.cx = k.clientX, rn.cy = k.clientY, !Da && (Da = requestAnimationFrame(() => {
      Da = 0, We();
    })));
  }
  function Xt(k) {
    if (!rn) return;
    window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), cancelAnimationFrame(Da), Da = 0, rn.cx = k.clientX, rn.cy = k.clientY, We();
    const R = rn.live;
    rn = null, ta && (ta.hidden = !0), R && (Ka = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Mt);
  function vn(k) {
    const R = k.target.closest(".tile");
    if (R || !d) return R;
    const { x: q, y: G } = oe(k.clientX, k.clientY), [ce] = Cl(s, r, B, { left: q, top: G, right: q, bottom: G }, m);
    return ce === void 0 ? null : (Rt(!0), l.get(ce) ?? null);
  }
  function Hn(k) {
    if (Ka) {
      Ka = !1;
      return;
    }
    const R = k.target.closest(".day");
    if (R) {
      a.head(o[Number(R.dataset.head)], k);
      return;
    }
    const q = vn(k);
    if (!q || !n.contains(q)) return;
    const G = Number(q.dataset.index), ce = r[G];
    ce && a.activate && a.activate(ce, k, q, G);
  }
  n.addEventListener("click", Hn);
  let lr = null;
  const Zr = matchMedia("(prefers-reduced-motion: reduce)");
  function ha(k) {
    const R = Rn.get(k.target.closest(".tile"));
    for (const G of R?.cards ?? []) G.classList.remove("prompt");
    const q = k.type === "pointerover" && k.pointerType === "mouse" && !Zr.matches ? R?.deck : null;
    q !== lr && (lr?.open(!1), q?.open(!0), lr = q);
  }
  n.addEventListener("pointerover", ha), n.addEventListener("pointerleave", ha);
  const mn = new MutationObserver(g.redraw);
  mn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function En(k) {
    const R = a.menu && vn(k);
    if (!R) return;
    const q = Number(R.dataset.index);
    r[q] && a.menu(r[q], k, R, q);
  }
  n.addEventListener("contextmenu", En), window.addEventListener("scroll", sa, { passive: !0 });
  let qn = 0;
  const ir = new ResizeObserver(() => {
    clearTimeout(qn), qn = setTimeout(Xr, 100);
  });
  ir.observe(n);
  const Qr = new IntersectionObserver(
    (k) => {
      J && k.some((R) => R.isIntersecting) && Ot();
    },
    { rootMargin: "0px 0px " + cu + "px 0px" }
  );
  Qr.observe(t);
  let Js = 3, Rr = 0;
  function Ea() {
    !a.readAhead || a.sparing || Js-- <= 0 || (me = null, d = Sb(n, {
      next: (k) => J ? Qt(k) : [],
      colour: Ue,
      arrived: () => {
        d.freshen() && Rt();
      },
      idle: Et,
      lost: () => {
        d = null, Ma(), Xn(), it(), Rr = setTimeout(() => {
          Ea(), it();
        }, Gb);
      }
    }));
  }
  return B = n.clientWidth, Ot(), Ea(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(k = null, R = !1) {
      D++, ee = !1;
      for (const q of K?.pictures ?? []) q.complete || q.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: k, beside: R, pictures: [] }, A = !0, Ut = bt();
        return;
      }
      A = !1, un(k, R), Rt(), Ot();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(k) {
      const R = typeof k == "number" ? k : null;
      R !== H && (H = R, de(), ae({ total: H }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [k, R] of ht) a.fillHead(R, o[k], at(o[k].at));
      if (a.fill)
        for (const [k, R] of l)
          a.fill(R, r[k]), yt(R);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(k, R = z, q = M, G = E) {
      K && (Object.assign(K, { order: q, beside: G }), [q, G] = [M, E]);
      const ce = k === m && q === M && G === E;
      if (!(ce && R === z)) {
        if (ce && (He || Hr())) {
          Tr(R);
          return;
        }
        m = k, z = R, I = Ns(R), M = q, E = G, B = n.clientWidth, Xn(), it();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(k) {
      k !== J && (J = k, va(), clearTimeout(rt), k && (window.scrollTo(0, te), Xr(), Rt(!0), Y ? this.refresh() : Ye() ? Ot() : it()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Y = !J, Y ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : Ut = Ar(), Ut);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ee = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(k) {
      return { item: r[k], tile: l.get(k) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(k) {
      const R = (G) => G.id === k || G.m?.some((ce) => ce.id === k);
      let q = 0;
      for (; ; ) {
        for (; q < r.length; q++) if (R(r[q])) return q;
        if (w.length) {
          fn();
          continue;
        }
        if (j) return -1;
        const G = r.length;
        if (await Ot(), r.length === G) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(k) {
      He && (va(), Rt(!0));
      const R = l.get(k);
      R && (R.classList.add("found"), setTimeout(() => R.classList.remove("found"), Zb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(k) {
      for (va(); k >= h && !V(); ) {
        const ce = h;
        if (await Ot(), h === ce) break;
      }
      const R = s.find((ce) => ce.to > k);
      if (!R) return null;
      const q = Math.max(0, (window.innerHeight - R.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + R.top - q)), Rt(!0);
      const G = l.get(k);
      return G ? { item: r[k], tile: G } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: va,
    unfold: fn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(k) {
      l.get(k)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(k) {
      Jr = k;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(k) {
      const R = D, q = Br(r, k, M);
      let G = k;
      for (; !hi(r, G, M); ) G--;
      for (; ; ) {
        const ce = at(G), ye = r.length;
        if (V() || G + ce.length < ye - Yi) return { from: G, day: q, items: ce };
        if (await Ot(), R !== D || r.length === ye) return { from: k, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(k, R) {
      return r.slice(Math.min(k, R), Math.max(k, R) + 1);
    },
    destroy() {
      D++, J = !1, n.removeEventListener("click", Hn), n.removeEventListener("pointerover", ha), n.removeEventListener("pointerleave", ha), mn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", En), clearTimeout(rt), n.removeEventListener("pointerdown", Mt), window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), window.removeEventListener("scroll", sa), ir.disconnect(), Qr.disconnect(), clearTimeout(qn), clearTimeout(je), clearTimeout(Rr), cancelAnimationFrame(At), cancelAnimationFrame($), Ma(), d?.destroy(), cancelAnimationFrame(Da), ta?.remove();
    }
  };
}
var dy = /* @__PURE__ */ S("<small> </small>"), fy = /* @__PURE__ */ S('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), vy = /* @__PURE__ */ S('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function _u(n, t) {
  Nt(t, !0);
  let a = ie(t, "key", 3, ""), r = ie(t, "grouped", 3, ""), s = ie(t, "total", 3, null), o = ie(t, "triage", 3, !1), l = ie(t, "look", 3, "plain"), i = ie(t, "tall", 3, Vs), c = ie(t, "active", 3, !0), u = ie(t, "dated", 3, null), d = ie(t, "dates", 3, "above"), g = ie(t, "excludedDirs", 19, () => []), h = ie(t, "selecting", 3, !1), w = ie(t, "selectedKeys", 19, () => []), x = ie(t, "onActivate", 3, () => {
  }), b = ie(t, "onMenu", 3, null), m = ie(t, "onDay", 3, () => {
  }), y = ie(t, "onOverride", 3, async () => null), M = ie(t, "onExcludeFolder", 3, () => {
  }), E = ie(t, "onState", 3, () => {
  }), z = ie(t, "onSweepStart", 3, () => {
  }), I = ie(t, "onSweepMove", 3, () => {
  }), T = ie(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ Q(null), H = /* @__PURE__ */ Q(null), F = /* @__PURE__ */ Q(null), C = null, j = "", A = "";
  const B = /* @__PURE__ */ U(() => new Set(w())), D = { null: "exclude", exclude: "include", include: "clear" };
  function $(ne) {
    const xe = ne.toLowerCase().startsWith(Us.toLowerCase()) ? ne.slice(Us.length + 1) : ne;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function ae(ne) {
    const xe = document.createElement("div");
    xe.className = "tile-path", ne.appendChild(xe);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", ne.appendChild(Be);
    const at = document.createElement("button");
    at.className = "dirchip", at.type = "button", at.textContent = "Exclude folder", ne.appendChild(at);
  }
  function J(ne, xe) {
    const Be = ne.querySelector(".tile-path");
    Be && (Be.textContent = xe.p ? $(xe.p) : "");
    const at = ne.querySelector(".dirchip");
    if (at) {
      const _t = Id(xe.p ?? ""), lt = _t !== "" && Ui(g(), _t);
      at.hidden = _t === "", at.disabled = lt, at.dataset.state = lt ? "exclude" : "none", at.title = lt ? `Already excluded: ${_t}` : `Exclude everything in ${_t}, subfolders too`;
    }
    const mt = ne.querySelector(".chip");
    mt && (mt.dataset.state = xe.o || "none", mt.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", mt.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const te = /* @__PURE__ */ U(() => d() === "off" ? null : u()), fe = /* @__PURE__ */ U(() => d() === "beside"), Y = Jw();
  let K = !0, ee = !1;
  function V() {
    if (K && e(P).clientWidth > 0) {
      const ne = Ns(i());
      Y.update(C.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), ee, e(te), e(fe), ne), K = !1;
    }
    return Y;
  }
  const be = (ne) => c() ? V().dayAt(ne) : void 0;
  let he = /* @__PURE__ */ Q(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function le() {
    K = !0, e(te) && requestIdleCallback(() => {
      e(P) && e(te) && p(he, V() && ee ? Y.months() : []);
    });
  }
  let de = null;
  function pe(ne) {
    const xe = ne.target.closest(".tile");
    if (!xe || ne.ctrlKey || ne.altKey || ne.metaKey) return;
    const Be = Number(xe.dataset.index);
    if (ne.key === "Tab" && ne.shiftKey) {
      e(F).tabIndex = -1, setTimeout(() => e(F).tabIndex = 0);
      return;
    }
    if (ne.key === "Enter" || ne.key === " " && h()) {
      ne.preventDefault(), ne.repeat || x()(C.at(Be).item, xe, Be, ne.shiftKey);
      return;
    }
    const at = V().step(Be, ne.key, window.innerHeight - e(P).offsetTop, de);
    at && (ne.preventDefault(), de = at.goal, at.at !== Be && ze(at.at));
  }
  async function ze(ne) {
    Z(ne), C.at(ne).tile || await C.walkTo(ne), C.focus(ne);
  }
  function Z(ne) {
    const { top: xe, height: Be, lead: at } = Y.rowOf(ne), mt = xe - at, _t = Be + at, lt = h() ? 78 : 14, At = mt + _t + e(P).offsetTop + lt - window.innerHeight;
    window.scrollY > mt ? window.scrollTo(0, mt) : window.scrollY < At && window.scrollTo(0, At);
  }
  function we() {
    C.finishZoom();
    const ne = V().firstBelow(window.scrollY);
    ne >= 0 && ze(ne);
  }
  function ue(ne) {
    const xe = ne.target.closest(".tile"), Be = xe && C.at(Number(xe.dataset.index)).item;
    if (!Be) return;
    const at = Be.d ? wr(Be.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", Be.n > 1 ? `${at}, stack of ${Be.n}` : at);
  }
  function _e() {
    e(F).tabIndex = 0, e(F).addEventListener("focus", we), e(P).addEventListener("keydown", pe), e(P).addEventListener("pointerdown", () => de = null), e(P).addEventListener("focusin", ue);
  }
  function Xe(ne) {
    const xe = document.createElement("span");
    xe.className = "tick", ne.appendChild(xe);
  }
  function $e(ne, xe) {
    ne.dataset.selected = e(B).has(il(xe)) ? "on" : "off";
  }
  function Oe() {
    const ne = document.createElement("div");
    ne.className = "day", ne.setAttribute("role", "heading"), ne.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, ne.append(xe, Be), ne;
  }
  function Ae(ne, xe, Be, at) {
    const mt = Og(xe, Be);
    ne.replaceChildren(...["date", "weekday", "month", "year"].map((_t) => {
      const lt = document.createElement("span");
      return lt.className = _t, lt.textContent = mt[_t], lt;
    })), ne.classList.toggle("first", Be), ne.classList.toggle("leads", at);
  }
  let Qe = /* @__PURE__ */ Q(
    null
    // the next part that is folded away
  ), Ee = /* @__PURE__ */ Q(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Ge(ne, xe) {
    const Be = e(Ee).find((_t) => _t.t === xe), at = document.createElement("strong");
    at.textContent = Be?.title ?? "";
    const mt = document.createElement("span");
    mt.textContent = Be?.about ?? "", ne.replaceChildren(at, ` ${Be?.photos.toLocaleString() ?? ""}`, mt), ne.title = "";
  }
  function tt(ne, { day: xe, month: Be, w: at, beside: mt, leads: _t, part: lt = 0 }, At) {
    ne.classList.toggle("beside", mt === !0), ne.classList.toggle("part", lt > 0);
    const [je, vt] = ne.children;
    if (je.disabled = lt > 0, lt) return Ge(je, lt);
    mt ? Ae(je, xe, Be, _t) : je.replaceChildren(...Lg(xe, Be, at).flatMap(([Gt, an], Se) => {
      const Me = document.createElement("strong");
      return Me.textContent = Gt, [Se ? " · " : "", Me, an && " " + an];
    }));
    const Dt = xe ? wr(xe) : "No date";
    je.title = h() || !xe ? "" : `See only ${Dt}`;
    const Rt = h() ? At.filter((Gt) => e(B).has(il(Gt))).length : 0, xt = Rt ? Rt === At.length ? "all" : "some" : "none";
    vt.dataset.state = xt, vt.title = xt === "all" ? "Deselect the whole day" : "Select the whole day", vt.setAttribute("aria-label", `Select the whole day, ${Dt}`), vt.setAttribute("aria-pressed", xt === "some" ? "mixed" : String(xt === "all"));
  }
  kn(() => (C = uy(e(P), e(H), {
    fetchPage: (ne) => t.fetchPage(ne),
    thumbHash: qi,
    average: up,
    readAhead: !o(),
    sparing: bn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ae : Xe,
    fill: o() ? J : $e,
    look: yn(() => l()),
    tall: yn(() => i()),
    order: yn(() => e(te)),
    beside: yn(() => e(fe)),
    folded: (ne, xe) => {
      p(Qe, ne, !0), p(Ee, xe ?? []);
    },
    makeHead: Oe,
    fillHead: tt,
    head: ({ day: ne, at: xe, part: Be }, at) => {
      !Be && at.target.closest(".day-all, .day-name") && m()(ne, xe);
    },
    laid: le,
    menu: b() ? (ne, xe, Be, at) => {
      xe.preventDefault(), b()(ne, Be, at, xe.clientX, xe.clientY);
    } : null,
    onState: (ne) => {
      ee = ne.exhausted ?? ee, le(), E()(ne);
    },
    sweepStart: (ne, xe) => z()(ne, xe),
    sweepMove: (ne) => I()(ne),
    sweepEnd: () => T()(),
    activate: async (ne, xe, Be, at) => {
      if (xe.target.closest(".dirchip")) {
        M()(ne);
        return;
      }
      if (!xe.target.closest(".chip")) {
        x()(ne, Be, at, xe.shiftKey);
        return;
      }
      const mt = D[ne.o ?? "null"];
      ne.o = await y()(ne, mt), J(Be, ne);
    }
  }), j = a(), A = r(), C.setSweeping(h()), C.setActive(c()), o() || _e(), () => C?.destroy())), Tt(() => {
    C?.setSweeping(h());
  }), Tt(() => {
    const ne = a(), xe = r(), Be = s(), at = c(), mt = l(), _t = i(), lt = e(te), At = e(fe);
    C && (C.setActive(at), at && (K = !0, ne !== j ? (j = ne, p(he, []), C.setLook(mt, _t), C.reset(lt, At)) : (C.setLook(mt, _t, lt, At), xe !== A && C.regroup()), A = xe, Be !== null && C.setTotal(Be)));
  });
  function gt() {
    C?.finishZoom();
  }
  function Ie(ne) {
    return C?.walkTo(ne);
  }
  function Je() {
    return C?.refresh();
  }
  function me(ne) {
    return C?.at(ne);
  }
  function ke(ne) {
    C?.focus(ne);
  }
  async function Pe(ne) {
    return await C?.indexOf(ne) ?? -1;
  }
  function Fe(ne) {
    C?.flash(ne);
  }
  function rt(ne, xe) {
    return C?.itemsBetween(ne, xe) ?? [];
  }
  async function nt(ne) {
    return await C?.dayAround(ne) ?? { from: ne, day: null, items: [] };
  }
  let wt = "";
  Tt(() => {
    const ne = g().join(`
`);
    !C || ne === wt || (wt = ne, C.refill());
  });
  let se = null, re = !1;
  Tt(() => {
    const ne = w(), xe = h();
    !C || ne === se && xe === re || (se = ne, re = xe, C.refill());
  });
  var Re = {
    finishZoom: gt,
    walkTo: Ie,
    refresh: Je,
    tileAt: me,
    focusTile: ke,
    indexOf: Pe,
    flash: Fe,
    itemsBetween: rt,
    dayAround: nt
  }, De = vy();
  Pt("resize", pn, () => K = !0);
  var ct = qe(De);
  {
    var yt = (ne) => {
      {
        let xe = /* @__PURE__ */ U(() => !c());
        nb(ne, {
          dayAt: be,
          get months() {
            return e(he);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    W(ct, (ne) => {
      e(te) && ne(yt);
    });
  }
  var Ue = v(ct, 2);
  Bn(Ue, (ne) => p(F, ne), () => e(F));
  var Ne = v(Ue, 2);
  let ut;
  var ht = f(Ne);
  Bn(ht, (ne) => p(H, ne), () => e(H)), Bn(Ne, (ne) => p(P, ne), () => e(P));
  var St = v(Ne, 2);
  {
    var pt = (ne) => {
      const xe = /* @__PURE__ */ U(() => e(Ee).find((xt) => xt.t === e(Qe))), Be = /* @__PURE__ */ U(() => e(Ee).filter((xt) => xt.t > e(Qe)));
      var at = fy(), mt = f(at), _t = f(mt), lt = v(_t), At = f(lt), je = v(mt, 2), vt = f(je), Dt = v(je, 2);
      {
        var Rt = (xt) => {
          var Gt = dy(), an = f(Gt);
          N((Se) => O(an, `Then ${Se ?? ""}`), [
            () => e(Be).map((Se) => `${Se.photos.toLocaleString()} ${Se.title.toLowerCase()}`).join(", ")
          ]), _(xt, Gt);
        };
        W(Dt, (xt) => {
          e(Be).length && xt(Rt);
        });
      }
      N(
        (xt, Gt) => {
          O(_t, `Show ${xt ?? ""} more: `), O(At, Gt), O(vt, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), X("click", mt, () => C.unfold()), _(ne, at);
    };
    W(St, (ne) => {
      e(Qe) !== null && c() && ne(pt);
    });
  }
  return N(() => {
    ve(Ue, "hidden", !c()), ut = Ke(Ne, 1, "canvas", null, ut, { selecting: h() }), ve(Ne, "hidden", !c());
  }), _(n, De), It(Re);
}
Bt(["click"]);
const pf = "photos.stack", wu = { on: !0, level: null };
function hy(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...wu };
  }
  return t === null || typeof t != "object" ? { ...wu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function gy() {
  return hy(localStorage.getItem(pf));
}
function bu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(pf, JSON.stringify(a)), a;
}
function py(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Wl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var my = /* @__PURE__ */ S('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), _y = /* @__PURE__ */ S('<th class="num svelte-1v3p82v"> </th>'), wy = /* @__PURE__ */ ea('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), by = /* @__PURE__ */ S('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), yy = /* @__PURE__ */ ea('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), ky = /* @__PURE__ */ S('<button type="button" class="pick svelte-1v3p82v"> </button>'), xy = /* @__PURE__ */ S('<td class="num svelte-1v3p82v"> </td>'), Sy = /* @__PURE__ */ S('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), My = /* @__PURE__ */ S('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Ey(n, t) {
  Nt(t, !0);
  let a = ie(t, "rows", 19, () => []), r = ie(t, "rules", 19, () => []), s = ie(t, "root", 3, null), o = ie(t, "picked", 3, null), l = ie(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ U(() => t.screen.rule !== !1);
  function c(x) {
    const b = t.screen.id === 0 && r().find((m) => m.predicate === x.key)?.term;
    return b ? rl(b) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ U(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : Dd(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = aa(), h = qe(g);
  {
    var w = (x) => {
      var b = My(), m = f(b), y = f(m), M = f(y);
      {
        var E = (F) => {
          var C = my();
          _(F, C);
        };
        W(M, (F) => {
          e(i) && F(E);
        });
      }
      var z = v(M), I = f(z), T = v(z, 3);
      {
        var P = (F) => {
          var C = _y(), j = f(C);
          N(() => O(j, t.screen.heading[1])), _(F, C);
        };
        W(T, (F) => {
          t.screen.heading[1] && F(P);
        });
      }
      var H = v(m);
      kt(H, 21, a, Ba, (F, C, j) => {
        const A = /* @__PURE__ */ U(() => e(u).get(e(C).key));
        var B = Sy();
        let D;
        var $ = f(B);
        {
          var ae = (Z) => {
            const we = /* @__PURE__ */ U(() => l().has(e(C).key));
            var ue = by(), _e = f(ue);
            let Xe;
            var $e = f(_e);
            {
              var Oe = (Ae) => {
                var Qe = wy();
                _(Ae, Qe);
              };
              W($e, (Ae) => {
                e(we) && Ae(Oe);
              });
            }
            N(
              (Ae) => {
                Xe = Ke(_e, 1, "check svelte-1v3p82v", null, Xe, { on: e(we) }), ve(_e, "aria-checked", e(we)), ve(_e, "aria-label", `Tick ${Ae ?? ""}`);
              },
              [() => c(e(C))]
            ), X("click", _e, (Ae) => {
              Ae.stopPropagation(), t.oncheck(e(C), j, Ae.shiftKey);
            }), _(Z, ue);
          };
          W($, (Z) => {
            e(i) && Z(ae);
          });
        }
        var J = v($), te = f(J), fe = f(te);
        {
          var Y = (Z) => {
            var we = yy(), ue = f(we);
            N(() => {
              ve(we, "aria-label", d[e(A)]), ve(ue, "d", e(A) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _(Z, we);
          };
          W(fe, (Z) => {
            e(A) && Z(Y);
          });
        }
        var K = v(te, 2);
        {
          var ee = (Z) => {
            var we = ky(), ue = f(we);
            N(
              (_e) => {
                ve(we, "aria-pressed", o() === e(C).key), O(ue, _e);
              },
              [() => c(e(C))]
            ), _(Z, we);
          }, V = (Z) => {
            var we = cn();
            N((ue) => O(we, ue), [() => c(e(C))]), _(Z, we);
          };
          W(K, (Z) => {
            t.screen.sheet !== !1 ? Z(ee) : Z(V, -1);
          });
        }
        var be = v(J), he = f(be), le = v(be), de = f(le), pe = v(le);
        {
          var ze = (Z) => {
            var we = xy(), ue = f(we);
            N(() => O(ue, e(C).detail ?? "")), _(Z, we);
          };
          W(pe, (Z) => {
            t.screen.heading[1] && Z(ze);
          });
        }
        N(
          (Z, we) => {
            D = Ke(B, 1, "svelte-1v3p82v", null, D, {
              picked: o() === e(C).key,
              clickable: t.screen.sheet !== !1
            }), Ke(te, 1, `mark ${e(A) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(te, "title", d[e(A)] ?? ""), O(he, Z), O(de, we);
          },
          [() => ft(e(C).paths), () => Qn(e(C).bytes)]
        ), X("click", B, () => t.onpick(e(C))), _(F, B);
      }), N(() => O(I, t.screen.heading[0] ?? "")), _(x, b);
    };
    W(h, (x) => {
      a().length && x(w);
    });
  }
  _(n, g), It();
}
Bt(["click"]);
var Ty = /* @__PURE__ */ ea('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Ay = /* @__PURE__ */ S('<button class="menu svelte-1q6vvua"> </button>'), Ry = /* @__PURE__ */ S('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Py = /* @__PURE__ */ S('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function yu(n, t) {
  Nt(t, !0);
  let a = ie(t, "error", 3, !1), r = ie(t, "action", 3, null), s = ie(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  kn(() => (c(), i));
  var u = Py();
  let d;
  var g = f(u);
  {
    var h = (E) => {
      var z = Ty();
      _(E, z);
    };
    W(g, (E) => {
      a() && E(h);
    });
  }
  var w = v(g, 2), x = f(w), b = v(w, 2);
  {
    var m = (E) => {
      var z = Ay(), I = f(z);
      N(() => O(I, r().label)), X("click", z, () => {
        r().run(), s()();
      }), _(E, z);
    };
    W(b, (E) => {
      r() && E(m);
    });
  }
  var y = v(b, 2);
  {
    var M = (E) => {
      var z = Ry();
      X("click", z, () => s()()), _(E, z);
    };
    W(y, (E) => {
      a() && E(M);
    });
  }
  On(u, (E) => Ln?.(E)), N(() => {
    d = Ke(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), O(x, t.text);
  }), Pt("pointerenter", u, i), Pt("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), Sa(1, u, () => qs, () => ({ duration: 180 })), Sa(2, u, () => qs, () => ({ duration: 120 })), _(n, u), It();
}
Bt(["focusin", "focusout", "click"]);
var zy = /* @__PURE__ */ ea('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Oy = /* @__PURE__ */ S('<button class="twisty svelte-pucy57"><!></button>'), Ly = /* @__PURE__ */ S('<span class="twisty svelte-pucy57"></span>'), Cy = /* @__PURE__ */ S('<span class="name root svelte-pucy57"> </span>'), Ny = /* @__PURE__ */ S('<button class="name svelte-pucy57"> </button>'), Iy = /* @__PURE__ */ S('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Dy = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), jy = /* @__PURE__ */ S('<div class="note svelte-pucy57"> </div>'), Fy = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), By = /* @__PURE__ */ S('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Hy = /* @__PURE__ */ S('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function qy(n, t) {
  Nt(t, !0);
  let a = ie(t, "version", 3, 0), r = ie(t, "excludedDirs", 19, () => []), s = ie(t, "picked", 3, null), o = ie(t, "busy", 3, !1), l = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set()));
  async function d(y) {
    p(c, new Set(e(c)).add(y), !0);
    const M = await t.onload(y), E = new Map(e(l)), z = new Set(e(u));
    M ? (E.set(y, M), z.delete(y)) : z.add(y), p(l, E, !0), p(u, z, !0), p(c, new Set([...e(c)].filter((I) => I !== y)), !0);
  }
  function g(y) {
    if (e(i).has(y)) {
      p(i, new Set([...e(i)].filter((M) => M !== y)), !0);
      return;
    }
    p(i, new Set(e(i)).add(y), !0), e(l).has(y) || d(y);
  }
  let h = -1;
  Tt(() => {
    const y = a();
    if (y !== h) {
      h = y, e(i).has(t.root) || p(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const w = /* @__PURE__ */ U(() => {
    const y = [], M = (T, P, H, F, C, j) => {
      const A = e(l).get(T), B = e(i).has(T);
      if (y.push({
        key: T,
        name: P,
        depth: H,
        paths: F,
        bytes: C,
        deeper: j,
        expanded: B,
        here: A?.here ?? null,
        truncated: !!A?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ui(r(), T)
      }), !(!B || !A))
        for (const D of A.children)
          M(D.path, D.name, H + 1, D.paths, D.bytes, D.deeper);
    }, E = e(l).get(t.root), z = E ? E.children.reduce((T, P) => T + P.paths, 0) + E.here.paths : 0, I = E ? E.children.reduce((T, P) => T + P.bytes, 0) + E.here.bytes : 0;
    return M(t.root, t.root, 0, z, I, !0), y;
  }), x = 8;
  var b = Hy(), m = v(f(b), 2);
  kt(m, 17, () => e(w), (y) => y.key, (y, M) => {
    var E = By(), z = qe(E);
    let I;
    var T = f(z);
    let P;
    var H = v(T, 2);
    {
      var F = (le) => {
        var de = Oy(), pe = f(de);
        {
          var ze = (we) => {
            var ue = cn("…");
            _(we, ue);
          }, Z = (we) => {
            var ue = zy(), _e = f(ue);
            N(() => ve(_e, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(we, ue);
          };
          W(pe, (we) => {
            e(M).loading ? we(ze) : we(Z, -1);
          });
        }
        N(() => {
          ve(de, "aria-expanded", e(M).expanded), ve(de, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ve(de, "title", e(M).expanded ? "Close" : "Open");
        }), X("click", de, () => g(e(M).key)), _(le, de);
      }, C = (le) => {
        var de = Ly();
        _(le, de);
      };
      W(H, (le) => {
        e(M).deeper ? le(F) : le(C, -1);
      });
    }
    var j = v(H, 2);
    {
      var A = (le) => {
        var de = Cy(), pe = f(de);
        N(() => O(pe, e(M).key)), _(le, de);
      }, B = (le) => {
        var de = Ny(), pe = f(de);
        N(() => {
          ve(de, "title", `Show the kept files in ${e(M).key ?? ""}`), O(pe, e(M).name);
        }), X("click", de, () => t.onpick(e(M))), _(le, de);
      };
      W(j, (le) => {
        e(M).depth === 0 ? le(A) : le(B, -1);
      });
    }
    var D = v(j, 2), $ = f(D), ae = v(D, 2), J = f(ae), te = v(ae, 2), fe = f(te);
    {
      var Y = (le) => {
        var de = Iy();
        N(() => {
          de.disabled = o() || e(M).excluded, ve(de, "aria-label", `Exclude ${e(M).name ?? ""}`), ve(de, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), X("click", de, () => t.onexclude(e(M))), _(le, de);
      };
      W(fe, (le) => {
        e(M).depth > 0 && le(Y);
      });
    }
    var K = v(z, 2);
    {
      var ee = (le) => {
        var de = Dy();
        let pe;
        N((ze) => pe = Zt(de, "", pe, ze), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), _(le, de);
      }, V = (le) => {
        var de = jy();
        let pe;
        var ze = f(de);
        N(
          (Z, we, ue) => {
            pe = Zt(de, "", pe, Z), O(ze, `${we ?? ""} files directly inside · ${ue ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
            }),
            () => ft(e(M).here.paths),
            () => Qn(e(M).here.bytes)
          ]
        ), _(le, de);
      };
      W(K, (le) => {
        e(M).expanded && e(M).failed ? le(ee) : e(M).expanded && e(M).here && e(M).here.paths > 0 && le(V, 1);
      });
    }
    var be = v(K, 2);
    {
      var he = (le) => {
        var de = Fy();
        let pe;
        N((ze) => pe = Zt(de, "", pe, ze), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), _(le, de);
      };
      W(be, (le) => {
        e(M).truncated && le(he);
      });
    }
    N(
      (le, de, pe) => {
        I = Ke(z, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), P = Zt(T, "", P, le), O($, de), O(J, pe);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, x) * 11}px` }),
        () => ft(e(M).paths),
        () => Qn(e(M).bytes)
      ]
    ), _(y, E);
  }), _(n, b), It();
}
Bt(["click"]);
var Uy = /* @__PURE__ */ S('<button title="Back to its default">↺</button>'), Wy = /* @__PURE__ */ S('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Yy = /* @__PURE__ */ S('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Ky = /* @__PURE__ */ S('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Gy = /* @__PURE__ */ S('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Vy = /* @__PURE__ */ S('<li><code class="svelte-1hh0fwb"> </code> </li>'), Xy = /* @__PURE__ */ S(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Jy = /* @__PURE__ */ S('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Zy(n, t) {
  Nt(t, !0);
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
        ["headerSide", "Sides", 0, (A) => Math.floor(A / 2), 1],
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
  let i = /* @__PURE__ */ Q(Ht(ph())), c = /* @__PURE__ */ Q(!0), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(Ht(Ci())), g = /* @__PURE__ */ Q(Ht(window.innerWidth));
  const h = (A) => e(d) === "light" ? A.light : A.dark, w = (A) => A in rs ? rs : pr, x = (A) => `rgba(${A.r}, ${A.g}, ${A.b}, ${A.a})`, b = /* @__PURE__ */ U(() => JSON.stringify(e(i), null, 2));
  kn(() => {
    const A = localStorage.getItem(a);
    if (A)
      try {
        p(i, Al(JSON.parse(A)), !0);
        return;
      } catch {
      }
    Li();
  });
  function m(A) {
    p(i, Al({ ...e(i), ...A }), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function y(A) {
    p(i, Al(A), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function M(A) {
    m({ [A]: w(A)[A] });
  }
  function E() {
    p(d, Ni(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), p(u, !0);
  }
  var I = Jy();
  let T;
  var P = f(I), H = v(f(P), 4), F = f(H), C = v(P, 2);
  {
    var j = (A) => {
      var B = Xy();
      {
        const Xe = (Oe, Ae = Jt, Qe = Jt, Ee = Jt) => {
          var Ge = Uy();
          let tt;
          N(() => {
            tt = Ke(Ge, 1, "undo svelte-1hh0fwb", null, tt, { idle: !Qe() }), ve(Ge, "aria-label", `Reset ${Ae() ?? ""}`);
          }), X("click", Ge, function(...gt) {
            Ee()?.apply(this, gt);
          }), _(Oe, Ge);
        };
        var D = v(f(B), 2);
        kt(D, 17, () => r, Ba, (Oe, Ae) => {
          var Qe = Yy(), Ee = f(Qe), Ge = f(Ee), tt = v(Ee, 2), gt = f(tt), Ie = v(tt, 2);
          kt(Ie, 17, () => e(Ae).rows, Ba, (Je, me) => {
            var ke = /* @__PURE__ */ U(() => ds(e(me), 5));
            let Pe = () => e(ke)[0], Fe = () => e(ke)[1], rt = () => e(ke)[2], nt = () => e(ke)[3], wt = () => e(ke)[4];
            const se = /* @__PURE__ */ U(() => e(i)[Pe()] !== w(Pe())[Pe()]), re = /* @__PURE__ */ U(() => typeof nt() == "function" ? nt()(e(g)) : nt());
            var Re = Wy();
            let De;
            var ct = f(Re), yt = f(ct), Ue = v(ct, 2), Ne = v(Ue, 2), ut = v(Ne, 2);
            Xe(ut, Fe, () => e(se), () => () => M(Pe())), N(() => {
              De = Ke(Re, 1, "row svelte-1hh0fwb", null, De, { moved: e(se) }), O(yt, Fe()), ve(Ue, "min", rt()), ve(Ue, "max", e(re)), ve(Ue, "step", wt()), ve(Ue, "aria-label", Fe()), gr(Ue, e(i)[Pe()]), ve(Ne, "min", rt()), ve(Ne, "max", e(re)), ve(Ne, "step", wt()), ve(Ne, "aria-label", `${Fe() ?? ""} value`), gr(Ne, e(i)[Pe()]);
            }), X("input", Ue, (ht) => m({ [Pe()]: Number(ht.currentTarget.value) })), X("input", Ne, (ht) => m({ [Pe()]: Number(ht.currentTarget.value) })), _(Je, Re);
          }), N(() => {
            O(Ge, e(Ae).title), O(gt, e(Ae).note);
          }), _(Oe, Qe);
        });
        var $ = v(D, 2), ae = f($), J = v($, 2), te = f(J), fe = v(J, 2);
        kt(fe, 17, () => gh, Ba, (Oe, Ae) => {
          const Qe = /* @__PURE__ */ U(() => h(e(Ae))), Ee = /* @__PURE__ */ U(() => e(i)[e(Qe)]), Ge = /* @__PURE__ */ U(() => e(Ae).base[e(Qe)]);
          var tt = Gy(), gt = f(tt), Ie = f(gt), Je = v(Ie), me = f(Je), ke = v(gt, 2), Pe = f(ke), Fe = v(ke, 2);
          kt(Fe, 17, () => o, Ba, (se, re) => {
            var Re = /* @__PURE__ */ U(() => ds(e(re), 3));
            let De = () => e(Re)[0], ct = () => e(Re)[1], yt = () => e(Re)[2];
            const Ue = /* @__PURE__ */ U(() => e(Ee)[De()] !== e(Ge)[De()]);
            var Ne = Ky();
            let ut;
            var ht = f(Ne), St = f(ht), pt = v(ht, 2), ne = v(pt, 2), xe = v(ne, 2);
            Xe(xe, ct, () => e(Ue), () => () => m({
              [e(Qe)]: { ...e(Ee), [De()]: e(Ge)[De()] }
            })), N(() => {
              ut = Ke(Ne, 1, "row svelte-1hh0fwb", null, ut, { moved: e(Ue) }), O(St, ct()), ve(pt, "max", yt()), ve(pt, "step", yt() === 1 ? 0.01 : 1), ve(pt, "aria-label", `${e(d) ?? ""} ${s[e(Ae).dark].title ?? ""} ${ct() ?? ""}`), gr(pt, e(Ee)[De()]), ve(ne, "max", yt()), ve(ne, "step", yt() === 1 ? 0.01 : 1), ve(ne, "aria-label", `${e(d) ?? ""} ${s[e(Ae).dark].title ?? ""} ${ct() ?? ""} value`), gr(ne, e(Ee)[De()]);
            }), X("input", pt, (Be) => m({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(Be.currentTarget.value)
              }
            })), X("input", ne, (Be) => m({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(Be.currentTarget.value)
              }
            })), _(se, Ne);
          });
          var rt = v(Fe, 2);
          let nt;
          var wt = f(rt);
          N(
            (se, re) => {
              O(Ie, `${s[e(Ae).dark].title ?? ""} `), O(me, e(d)), O(Pe, s[e(Ae).dark].note), nt = Zt(rt, "", nt, se), O(wt, re);
            },
            [
              () => ({ background: x(e(Ee)) }),
              () => x(e(Ee))
            ]
          ), _(Oe, tt);
        });
        var Y = v(fe, 2), K = v(f(Y), 4);
        let $e;
        var ee = f(K), V = f(ee), be = v(ee, 2);
        Xe(be, () => "Blur at the edge", () => e(i).blurEdge !== rs.blurEdge, () => () => M("blurEdge"));
        var he = v(Y, 2), le = v(f(he), 4);
        kt(le, 21, () => l, Ba, (Oe, Ae) => {
          var Qe = /* @__PURE__ */ U(() => ds(e(Ae), 2));
          let Ee = () => e(Qe)[0], Ge = () => e(Qe)[1];
          var tt = Vy(), gt = f(tt), Ie = f(gt), Je = v(gt);
          N(() => {
            O(Ie, Ee()), O(Je, ` — ${Ge() ?? ""}`);
          }), _(Oe, tt);
        });
        var de = v(he, 2), pe = v(f(de), 4), ze = f(pe), Z = v(ze, 2), we = v(Z, 2), ue = f(we), _e = v(pe, 2);
        N(() => {
          O(ae, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), O(te, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), $e = Ke(K, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: e(i).blurEdge !== rs.blurEdge }), oh(V, e(i).blurEdge), O(ue, e(u) ? "Copied" : "Copy"), gr(_e, e(b));
        }), X("click", J, E), X("change", V, (Oe) => m({ blurEdge: Oe.currentTarget.checked })), X("click", ze, () => y(pr)), X("click", Z, () => y(rs)), X("click", we, z);
      }
      _(A, B);
    };
    W(C, (A) => {
      e(c) && A(j);
    });
  }
  N(() => {
    T = Ke(I, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), ve(H, "title", e(c) ? "Fold away" : "Open"), O(F, e(c) ? "–" : "+");
  }), yd("innerWidth", (A) => p(g, A, !0)), X("click", H, () => p(c, !e(c))), _(n, I), It();
}
Bt(["click", "input", "change"]);
function Yl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Qy(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function $y(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var e2 = /* @__PURE__ */ S('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), t2 = /* @__PURE__ */ S('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), n2 = /* @__PURE__ */ S('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q"> </button></main>'), a2 = /* @__PURE__ */ S('<button><span class="n svelte-1n46o8q"> </span> </button>'), r2 = /* @__PURE__ */ S("<h2> </h2>"), s2 = /* @__PURE__ */ S('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), o2 = /* @__PURE__ */ S('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), l2 = /* @__PURE__ */ S('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), i2 = /* @__PURE__ */ S('<div class="tablehead svelte-1n46o8q"><!></div>'), c2 = /* @__PURE__ */ S('<div class="muted pad svelte-1n46o8q">Loading…</div>'), u2 = /* @__PURE__ */ S("<!> <!> <!>", 1), d2 = /* @__PURE__ */ S('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), f2 = /* @__PURE__ */ S('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), v2 = /* @__PURE__ */ S(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), h2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), g2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), p2 = /* @__PURE__ */ S('<div class="empty svelte-1n46o8q"><!></div>'), m2 = /* @__PURE__ */ S('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), _2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), w2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), b2 = /* @__PURE__ */ S('<button class="svelte-1n46o8q">Add photos</button>'), y2 = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), k2 = /* @__PURE__ */ S('<div class="nothing svelte-1n46o8q"><!></div>'), x2 = /* @__PURE__ */ S('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function S2(n, t) {
  Nt(t, !0);
  const a = location.pathname === "/tune", r = new d1("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ U(() => r.current ? t_ : Qm);
  let o = /* @__PURE__ */ Q("grid"), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Q(Ht([])), u = /* @__PURE__ */ Q(null), d = /* @__PURE__ */ Q(null), g = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Q(null), w = /* @__PURE__ */ Q(null), x = /* @__PURE__ */ Q(null), b = /* @__PURE__ */ Q(null), m = /* @__PURE__ */ Q(null), y = /* @__PURE__ */ Q(!1), M = /* @__PURE__ */ Q(!1), E = /* @__PURE__ */ Q(!1), z = /* @__PURE__ */ Q(!1), I = /* @__PURE__ */ Q(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ Q(null), P = /* @__PURE__ */ Q(null), H = /* @__PURE__ */ Q(null), F = /* @__PURE__ */ Q(0);
  function C() {
    const L = new URLSearchParams(location.search).get("person");
    return !L || !/^[1-9][0-9]*$/.test(L) ? {} : (history.replaceState(null, "", location.pathname), { person: [L] });
  }
  let j = /* @__PURE__ */ Q(null), A = /* @__PURE__ */ Q(Ht(C())), B = /* @__PURE__ */ Q("newest");
  const D = /* @__PURE__ */ U(() => e(B) === "newest" || e(B) === "oldest");
  let $ = /* @__PURE__ */ Q(Ht(
    L1()
    // how much each style counts in Best photos, remembered too
  ));
  const ae = /* @__PURE__ */ U(() => e(j)?.mix?.sorts.includes(e(B)) ? e(j).mix.groups : null);
  let J = /* @__PURE__ */ Q(Ht(
    Cg()
    // "above" their days, "beside" them, or "off"
  )), te = /* @__PURE__ */ Q(Ht(gy())), fe = /* @__PURE__ */ Q(Ht(
    bm()
    // how large the photographs are drawn, remembered too
  )), Y = /* @__PURE__ */ Q(null), K = /* @__PURE__ */ Q(null), ee = /* @__PURE__ */ Q(null), V = /* @__PURE__ */ Q(null), be = /* @__PURE__ */ Q(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const he = /* @__PURE__ */ U(() => e(ee) ? e(V) : e(K)), le = /* @__PURE__ */ U(() => e(ee) ? e(be) : e(I)), de = /* @__PURE__ */ U(() => e(o) === "grid" && !e(ee) && e(I).total === null ? e(P) : null);
  let pe = /* @__PURE__ */ Q(null), ze = /* @__PURE__ */ Q(!1), Z = /* @__PURE__ */ Q(Ht([])), we = /* @__PURE__ */ Q(null), ue = null;
  const _e = /* @__PURE__ */ U(() => Oc[e(l)]), Xe = /* @__PURE__ */ U(() => e(_e).table !== !1), $e = /* @__PURE__ */ U(() => e(Xe) || e(_e).tree === !0), Oe = /* @__PURE__ */ U(() => e(_e).sheet !== !1 && (e(d) !== null || !e($e))), Ae = /* @__PURE__ */ U(() => ({
    sort: e(B),
    ...e(ae) && { mix: Ic(Nc(e($), e(ae))) },
    ...Object.fromEntries(Object.entries(e(A)).filter(([, L]) => L.length > 0))
  })), Qe = /* @__PURE__ */ U(() => ({ ...e(Ae), ...Wl(e(te)) })), Ee = /* @__PURE__ */ U(() => e(A).kind?.length ? { kind: e(A).kind } : {}), Ge = /* @__PURE__ */ U(() => ({ sort: "oldest", day: e(ee)?.day, ...e(Ee) })), tt = /* @__PURE__ */ U(() => ({ ...e(Ge), ...Wl(e(te)) })), gt = /* @__PURE__ */ U(() => e(te).on ? "deck" : "plain"), Ie = /* @__PURE__ */ U(() => e(Z).map((L) => L.key)), Je = /* @__PURE__ */ U(() => Gw(e(Z))), me = /* @__PURE__ */ U(() => vf(e(te)));
  Tt(() => {
    e(me), yn(() => {
      p(Z, [], !0), e(
        H
        // it would bring back stacks that are gone
      )?.undo && p(H, null);
    });
  }), Tt(() => {
    e(Qe), yn(() => {
      p(we, null);
    });
  });
  const ke = (L) => e(o) === "grid" ? `grid:${JSON.stringify(L)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Pe = /* @__PURE__ */ U(() => ke(e(Ae))), Fe = /* @__PURE__ */ U(() => ke(e(Qe))), rt = /* @__PURE__ */ U(() => e(_e).rule === !1 || e(g).size === 0 ? [] : e(c).filter((L) => e(g).has(L.key)).map((L) => e(_e).toRule(L, e(i))).filter((L) => L && Dd(e(w)?.rules ?? [], L) !== "exclude")), nt = /* @__PURE__ */ U(() => (e(w)?.rules ?? []).filter((L) => L.decision === "exclude" && L.term?.column === "dir_under").map((L) => String(L.term.value).replace(/[\\/]+$/, "").toLowerCase())), wt = Xh();
  function se(L, ge = null) {
    const { text: Le, again: dt, soon: Ct } = b_(L, bn);
    if (bn && ge && dt && e(o) === "grid" && !e(ee) && e(I).total === null) {
      const hn = String(L).includes("/api/") ? "Your photos did not load" : Le;
      p(
        P,
        {
          text: hn,
          soon: Ct,
          retries: new Set(e(P)?.retries).add(ge)
        },
        !0
      );
      return;
    }
    const dn = new Set(e(T)?.retries);
    ge && dt && dn.add(ge), p(T, { text: Le, retries: dn }, !0);
  }
  function re() {
    const { retries: L } = e(T);
    p(T, null);
    for (const ge of L) ge();
  }
  function Re() {
    for (const L of e(P).retries) L();
  }
  Tt(() => {
    if (!e(de)?.soon) return;
    const L = setInterval(() => document.hidden || Re(), 2e4);
    return () => clearInterval(L);
  });
  async function De(L, ge = null) {
    try {
      return e(T)?.retries.size || p(T, null), await L();
    } catch (Le) {
      return se(Le, ge), null;
    }
  }
  function ct(L, { undo: ge = null } = {}) {
    p(H, { text: L, undo: ge }, !0);
  }
  const yt = () => e(he)?.refresh();
  async function Ue(L) {
    const ge = await L;
    return e(T)?.retries.has(yt) && p(T, null), ge;
  }
  function Ne({ error: L, ...ge }) {
    return L && se(L, yt), ge;
  }
  const ut = Ad(
    () => {
      p(M, !0), De(async () => {
        const L = e(d), ge = L?.at === "end" || L?.at === void 0 ? void 0 : 0, { stale: Le, value: dt } = await wt(() => qt.counts(L, ge));
        Le || (p(w, dt, !0), p(x, L, !0));
      }).finally(() => {
        p(M, !1);
      });
    },
    220
  );
  async function ht() {
    p(b, "loading");
    const L = await De(() => qt.files());
    p(b, L, !0), p(y, !1), p(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function St(L = !1) {
    if (e(o) !== "triage" || !e(Xe)) {
      p(c, [], !0);
      return;
    }
    p(z, !0);
    const ge = e(_e).name === "source_folder" && e(i) ? { root: e(i) } : {};
    L && (ge.live = "1");
    const Le = await De(() => qt.screen(e(_e).name, ge));
    p(c, Le?.rows ?? [], !0), p(z, !1);
  }
  let pt = !1;
  Tt(() => {
    e(l), e(o), yn(() => {
      p(u, null), p(d, null), p(i, null), mt(), e(o) === "triage" && (St(), ut.now(), pt || (pt = !0, ht()));
    });
  }), Tt(() => {
    e(i), yn(() => {
      e(o) === "triage" && (mt(), St());
    });
  });
  async function ne() {
    await De(
      async () => {
        p(j, await qt.facets(), !0);
      },
      ne
    );
  }
  kn(ne), Tt(() => {
    if (!e(j)) return;
    const L = e(j).stacking?.levels ?? [];
    yn(() => {
      const ge = py(e(te), L);
      ge !== e(te) && p(te, bu(ge), !0);
    });
  });
  function xe(L, ge) {
    p(A, { ...e(A), [L]: ge }, !0);
  }
  function Be(L) {
    if (e(_e).sheet !== !1) {
      if (e(_e).drill && !e(i)) {
        p(u, L.key, !0), p(
          d,
          {
            ...e(_e).toRule(L, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), p(i, L.key, !0), ut();
        return;
      }
      p(u, L.key, !0), p(
        d,
        {
          ...e(_e).toRule(L, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function at(L, ge, Le) {
    const dt = new Set(e(g)), Ct = !dt.has(L.key), dn = Le && e(h) !== null ? e(c).findIndex((sn) => sn.key === e(h)) : -1, [hn, tn] = dn < 0 ? [ge, ge] : dn < ge ? [dn, ge] : [ge, dn];
    for (let sn = hn; sn <= tn; sn++)
      Ct ? dt.add(e(c)[sn].key) : dt.delete(e(c)[sn].key);
    p(g, dt, !0), p(h, L.key, !0);
  }
  function mt() {
    p(g, /* @__PURE__ */ new Set(), !0), p(h, null);
  }
  function _t(L) {
    p(d, L, !0), p(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(L = !1) {
    p(d, null), p(u, null), L && p(i, null), ut.now();
  }
  async function At() {
    p(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Ti(F), await St(), ut.now();
  }
  async function je() {
    if (!e(d)) return;
    p(E, !0);
    const L = e(d).at === "end" ? void 0 : 0, ge = await De(() => qt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      },
      L
    ));
    p(E, !1), ge && (p(d, null), p(u, null), await At());
  }
  async function vt() {
    const L = e(rt);
    if (!L.length) {
      mt();
      return;
    }
    p(E, !0);
    for (const ge of L)
      if (!await De(() => qt.addRule({
        column: ge.column,
        op: ge.op,
        value: ge.value,
        decision: "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      }))) break;
    p(E, !1), mt(), p(d, null), p(u, null), await At();
  }
  async function Dt(L) {
    if (!L || Ui(e(nt), L)) return;
    p(E, !0);
    const ge = await De(() => qt.addRule({
      column: "dir_under",
      op: "=",
      value: L,
      decision: "exclude",
      note: `screen ${e(_e).id} ${e(_e).title}`
    }));
    p(E, !1), ge && await At();
  }
  const Rt = (L) => Dt(Id(L.p ?? "")), xt = (L) => Dt(L.key);
  async function Gt(L) {
    p(E, !0), await De(() => qt.deleteRule(L.id)), p(E, !1), await At();
  }
  async function an(L, ge) {
    p(E, !0), await De(() => qt.moveRule(L.id, ge)), p(E, !1), await At();
  }
  async function Se() {
    await De(async () => {
      p(j, await qt.facets(), !0);
    });
  }
  async function Me(L, ge) {
    const Le = await De(() => qt.override(L.s, ge));
    return Le ? (p(y, !0), ut(), Le.decision) : L.o ?? null;
  }
  let et = /* @__PURE__ */ Q(null);
  const Ye = 15e3;
  let Ze = !1;
  const it = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Et = bn && !$a && p_() && (it || navigator.serviceWorker.controller) ? m_({
    onState: (L) => p(et, L, !0),
    onSaid: Ot,
    views: Ut
  }) : null;
  function Ut() {
    const L = Wl(e(te)), ge = (Le) => ({
      sort: Le,
      ...e(j)?.mix?.sorts.includes(Le) && { mix: Ic(Nc(e($), e(j).mix.groups)) }
    });
    return [
      () => oi("/api/facets"),
      ...[
        { ...ge("newest"), ...L },
        { ...ge("oldest"), ...L },
        { ...ge("best"), ...L },
        ...e(te).on ? [ge("newest")] : []
      ].map((Le) => (dt) => oi("/api/photos", Ft(Le, dt)))
    ];
  }
  function Ot({ signedOut: L, released: ge, changed: Le }) {
    L ? location.replace("/login") : ge && performance.now() < Ye && !e(Y) && !e(pe) && !e(ze) && !e(ee) && !window.scrollY ? location.reload() : Le && (Ze = !0, Wt());
  }
  async function Wt() {
    !Ze || e(Y) || (Ze = !1, e(ee) && e(K)?.refresh(), e(he)?.refresh(), p(j, await qt.facets().catch(() => null) ?? e(j), !0));
  }
  Tt(() => {
    e(Y) || yn(Wt);
  });
  let zt = !1;
  Tt(() => {
    zt || !Et || !e(j) || e(I).total === null || (zt = !0, Et.start(it).catch(() => {
    }));
  });
  async function bt() {
    if ($a) return location.assign("/accounts");
    const L = !!Et?.halt();
    await De(() => qt.signOut(L)) === null && Et?.resume();
  }
  const Ft = (L, ge) => ({ limit: ge ? 1e3 : 200, ...L, ...ge || {} });
  async function un(L) {
    if (e(o) !== "grid") return qt.page(e(d), L);
    const ge = e(Fe), Le = await Ue(qt.photos(Ft(e(Qe), L)));
    return e(Z).length && ge === e(Fe) && p(Z, Yw(e(Z), Le.photos.map(Ss)), !0), Le;
  }
  const Mn = (L) => L.m ?? [{ id: L.id, s: L.s, w: L.w, h: L.h }];
  function fn(L, ge, Le, dt = !1) {
    if (e(o) === "grid") {
      if (e(ze) && !e(ee)) {
        if (dt && e(we) !== null) {
          const Ct = e(K)?.itemsBetween(e(we), Le) ?? [];
          p(Z, Fl(e(Z), Ct.map(Ss), !Tn(L)), !0);
        } else
          p(Z, Jc(e(Z), Ss(L)), !0);
        p(we, Le, !0);
        return;
      }
      Cn(L, ge, Le);
      return;
    }
    De(() => qt.revealOrigin(L.id));
  }
  function Cn(L, ge, Le) {
    p(
      Y,
      {
        name: L.k ?? null,
        frames: Mn(L),
        cover: L.id,
        origin: ge && iy(ge),
        prints: ge ? cy(ge) : /* @__PURE__ */ new Map(),
        at: Le,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Tn = (L) => e(Z).some((ge) => ge.key === il(L));
  function Vt(L, ge) {
    ue = {
      from: e(Z),
      adding: L === null || !Tn(L)
    }, ge !== null && p(we, ge, !0);
  }
  function gn(L) {
    p(Z, Fl(ue.from, L.map(Ss), ue.adding), !0);
  }
  function $t() {
    ue = null;
  }
  function Qt() {
    p(Z, [], !0), p(we, null);
  }
  function en() {
    const L = e(Z);
    Qt(), !(L.length < 2) && ct("Selection cleared", {
      undo: () => {
        p(ze, !0), p(Z, L, !0);
      }
    });
  }
  function ra(L, ge) {
    p(ze, !0), p(Z, Jc(e(Z), Ss(L)), !0), p(we, ge, !0);
  }
  async function sa(L, ge = !1) {
    const Le = e(Fe), { from: dt, items: Ct } = await e(K)?.dayAround(L) ?? { from: L, items: [] };
    !Ct.length || Le !== e(Fe) || (p(ze, !0), p(Z, Fl(e(Z), Ct.map(Ss), ge || !Ct.every(Tn)), !0), p(we, dt, !0));
  }
  function xn(L, ge) {
    e(ze) ? sa(ge) : L && Mt({ day: L }, ge);
  }
  const da = /* @__PURE__ */ U(() => e(Y) !== null && Yl(e(Y).at, -1, e(le).count, e(le).exhausted) !== null), rr = /* @__PURE__ */ U(() => e(Y) !== null && Yl(e(Y).at, 1, e(le).count, e(le).exhausted) !== null), Xn = 120;
  let He = !1, wa = 0;
  async function Hr(L, ge = !1) {
    const Le = performance.now();
    if (!e(Y) || He || ge && Le - wa < Xn) return;
    const dt = Yl(e(Y).at, L, e(le).count, e(le).exhausted);
    if (dt !== null) {
      wa = Le, He = !0;
      try {
        const Ct = await e(he)?.walkTo(dt);
        if (!Ct || !e(Y)) return;
        Cn(Ct.item, Ct.tile, dt), e(Y).still = !0;
      } finally {
        He = !1;
      }
    }
  }
  Tt(() => {
    const L = e(Y)?.at;
    if (L === void 0 || bn && !e(Y).still) return;
    const ge = setTimeout(
      () => {
        for (const Le of [L + 1, L - 1]) {
          const dt = Le >= 0 && Le < e(le).count ? e(he)?.tileAt(Le)?.item : null;
          dt && !(bn && dt.m) && (new Image().src = tl(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(ge);
  });
  async function qr() {
    const L = e(Y)?.at ?? null;
    p(Y, null), await Sr(), L !== null && e(he)?.focusTile(L);
  }
  function Er(L) {
    De(() => qt.revealPhoto(L.id));
  }
  let fa = /* @__PURE__ */ Q(!1);
  const Ur = (L) => Tr(() => qt.fixStack(L));
  async function Tr(L) {
    if (e(fa)) return !1;
    p(fa, !0);
    try {
      return await De(async () => (await L(), !0)) ? (e(
        ee
        // hidden, so it waits until it is shown
      ) && e(K)?.refresh(), await e(he)?.refresh(), !0) : !1;
    } finally {
      p(fa, !1);
    }
  }
  async function sr(L, ge) {
    const { frames: Le, cover: dt, taken: Ct } = e(Y), dn = L === "cover" ? D_(Le, ge) : L === "remove" ? j_(ge) : F_(Le, Ct);
    if (!await Ur(dn)) return;
    ct(L === "reset" && Le.length === 1 ? "Put back in its stack" : Wr[L]);
    const hn = L === "remove" ? Le.filter((sn) => sn.id !== ge.id) : Le, tn = L === "cover" ? ge : hn.find((sn) => sn.id === dt) ?? hn[0];
    await bs(tn) && (e(Y).taken = L === "remove" ? [...Ct, ge.s] : L === "reset" ? [] : Ct);
  }
  async function bs(L) {
    if (!e(Y)) return !1;
    const ge = L ? await e(he)?.indexOf(L.id) ?? -1 : -1;
    if (!e(Y)) return !1;
    if (ge < 0)
      return p(Y, null), !1;
    const { item: Le, tile: dt } = e(he).tileAt(ge);
    return Cn(Le, dt, ge), e(Y).still = !0, !0;
  }
  const Wr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Yr = "out", or = /* @__PURE__ */ U(() => e(A).kind?.includes(Yr) ?? !1);
  async function Kr(L, ge) {
    if (!await Tr(() => qt.takeOut(L, ge))) return !1;
    ct(`${ft(L.length)} ${L.length === 1 ? "photo" : "photos"} ${ge ? "taken out" : "put back"}`, { undo: () => Kr(L, !ge) }), await ne();
    const Le = e(j)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(or) && !Le.some((dt) => dt.value === Yr) && xe("kind", []), !0;
  }
  async function Xs() {
    await Kr(e(Z).flatMap((L) => L.shas), !e(or)) && Qt();
  }
  async function Gr(L) {
    const { frames: ge, cover: Le } = e(Y);
    if (!await Kr([L.s], !e(or))) return;
    const dt = ge.filter((Ct) => Ct.id !== L.id);
    await bs(dt.find((Ct) => Ct.id === Le) ?? dt[0]);
  }
  let Ya = /* @__PURE__ */ Q([]), Ma = !1;
  const Vr = /* @__PURE__ */ U(() => Qy(e(Z).length ? e(Ya) : [], e(A)));
  Tt(() => {
    e(Z), (!bn || us) && yn(va);
  });
  async function va() {
    if (Ma) return;
    Ma = !0;
    let L = null;
    try {
      for (; L !== e(Z); )
        L = e(Z), p(Ya, L.length ? (await qt.whoIn(L.flatMap((ge) => ge.shas))).people : []);
    } catch {
      p(Ya, []);
    } finally {
      Ma = !1;
    }
  }
  async function Ar({ id: L, name: ge }) {
    const Le = e(Z).flatMap((hn) => hn.shas);
    let dt;
    if (!await Tr(async () => dt = await qt.notIn(L, Le))) return;
    Qt(), ct(`${ge} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Xr(L, ge, Le, dt) }), await ne();
    const Ct = e(j)?.dimensions.find((hn) => hn.name === "person")?.options ?? [], dn = $y(e(A), Ct.map((hn) => hn.value));
    dn && xe("person", dn);
  }
  async function Xr(L, ge, Le, dt) {
    await Tr(() => qt.undoNotIn(dt.undo)) && (ct(`${ge} put back`), await De(async () => {
      let Ct = !1;
      for (; ; ) {
        const { people: dn, matching: hn } = await qt.whoIn(Le);
        if (!hn || dn.find((tn) => tn.id === L)?.photos >= dt.photos) break;
        Ct = !0, await new Promise((tn) => setTimeout(tn, 1e3));
      }
      Ct && await e(he)?.refresh();
    }), await ne());
  }
  async function Jr() {
    const [L] = e(Z)[0].ids, { photos: ge } = e(Je);
    if (!await Ur(I_(e(Z)))) return;
    Qt(), ct(`Stacked ${ft(ge)} photos`);
    const Le = await e(K)?.indexOf(L) ?? -1;
    Le >= 0 && e(K).flash(Le);
  }
  function rn(L, ge, Le, dt, Ct) {
    p(pe, { item: L, tile: ge, at: Le, x: dt, y: Ct }, !0);
  }
  function Da() {
    const L = e(pe)?.at ?? null;
    p(pe, null), L !== null && e(he)?.focusTile(L);
  }
  function ta({ item: L, tile: ge, at: Le }) {
    return [
      {
        label: L.m?.length > 1 ? "Open stack" : "Open",
        run: () => Cn(L, ge, Le)
      },
      ...e(ee) ? [] : [
        {
          label: "Same day",
          run: () => Mt({ photo: L.id }, Le)
        }
      ],
      ...bn ? [] : [{ label: "Show in folder", run: () => Er(L) }],
      ...e(ee) ? [] : [
        {
          label: Tn(L) ? "Deselect" : "Select",
          run: () => ra(L, Le)
        }
      ],
      ...e(ze) && !e(ee) && e(D) && e(J) !== "off" ? [{ label: "Select whole day", run: () => sa(Le, !0) }] : []
    ];
  }
  const Ka = (L) => qt.day({ photo: L, ...e(Ee) }).catch(() => null), oe = (L) => location.pathname + (L ? `?day=${L}` : "");
  async function Ce(L, ge) {
    const Le = await De(() => qt.day({ ...L, ...e(Ee) }), ge);
    return Le && !Le.day && ct("That photo has no date, so it is not in any day"), Le?.day ? Le : null;
  }
  let We = null;
  async function Mt(L, ge) {
    const Le = await Ce(L, () => Mt(L, ge));
    if (!Le || e(ee)) return;
    const dt = L.photo ?? null;
    p(Y, null), We = ge, e(
      K
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", oe(Le.day)), p(ee, { ...Le, photo: dt }, !0);
  }
  async function jt(L) {
    const ge = await Ce({ day: L }, () => jt(L));
    !ge || !e(ee) || (history.replaceState({ ...history.state, photo: null }, "", oe(ge.day)), p(ee, { ...ge, photo: null }, !0));
  }
  function Xt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", oe(null)), vn();
  }
  async function vn() {
    p(Y, null), p(pe, null), e(ee) && (p(ee, null), await Sr(), We !== null && e(K)?.flash(We), We = null);
  }
  async function Hn() {
    const L = new URLSearchParams(location.search).get("day"), ge = L ? await Ce({ day: L }, Hn) : null;
    if (!ge) {
      vn();
      return;
    }
    p(Y, null), p(pe, null), p(ee, { ...ge, photo: history.state?.photo ?? null }, !0);
  }
  kn(Hn), Tt(() => {
    const L = e(ee)?.photo, ge = e(V);
    !L || !ge || yn(async () => {
      const Le = await ge.indexOf(L);
      Le < 0 || e(ee)?.photo !== L || (await ge.walkTo(Le), ge.flash(Le));
    });
  });
  const lr = (L) => Ue(qt.photos({ limit: 500, ...e(tt), ...L || {} }));
  async function Zr() {
    const { photos: L } = e(Je);
    try {
      await navigator.clipboard.writeText(Xw(
        {
          stacking: e(te),
          sort: e(B),
          filters: e(A)
        },
        e(Z)
      )), ct(`Copied the ${L === 1 ? "id" : "ids"} of ${ft(L)} ${L === 1 ? "photo" : "photos"}`);
    } catch {
      p(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ha(L) {
    L.key !== "Escape" || e(o) !== "grid" || e(Y) || e(pe) || document.querySelector(".popover") || (e(ee) ? Xt() : e(Z).length ? en() : p(ze, !1));
  }
  Tt(() => {
    document.title = e(ee) ? `${wr(e(ee).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var mn = x2();
  Pt("popstate", pn, Hn), Pt("keydown", pn, ha, !0);
  var En = qe(mn);
  {
    var qn = (L) => {
      var ge = n2(), Le = f(ge);
      {
        var dt = (tn) => {
          var sn = e2();
          _(tn, sn);
        }, Ct = (tn) => {
          var sn = t2(), Jn = qe(sn), _n = f(Jn), Ta = v(Jn, 2);
          N(() => O(_n, e(de).text)), X("click", Ta, Re), _(tn, sn);
        };
        W(Le, (tn) => {
          e(de).soon ? tn(dt) : tn(Ct, -1);
        });
      }
      var dn = v(Le, 2), hn = f(dn);
      N(() => O(hn, $a ? "Stop viewing" : "Sign out")), X("click", dn, bt), _(L, ge);
    }, ir = (L) => {
      var ge = aa(), Le = qe(ge);
      {
        let dt = /* @__PURE__ */ U(() => e(D) ? e(J) : null), Ct = /* @__PURE__ */ U(() => !bn && e(te).on && e(Z).length > 1 ? Jr : null), dn = /* @__PURE__ */ U(() => us ? Xs : null), hn = /* @__PURE__ */ U(() => bn ? bt : null), tn = /* @__PURE__ */ U(() => us ? () => location.assign("/people") : null);
        Vv(Le, () => e(s), (sn, Jn) => {
          Jn(sn, {
            get facets() {
              return e(j);
            },
            get filters() {
              return e(A);
            },
            get sort() {
              return e(B);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(te);
            },
            get total() {
              return e(le).total;
            },
            get tiles() {
              return e(le).tiles;
            },
            get stacked() {
              return e(le).stacked;
            },
            get loading() {
              return e(le).loading;
            },
            get day() {
              return e(ee);
            },
            onday: jt,
            onleaveday: Xt,
            get selecting() {
              return e(ze);
            },
            get selectedTally() {
              return e(Je);
            },
            onfilter: xe,
            onsort: (_n) => p(B, _n, !0),
            get mixes() {
              return e(ae);
            },
            get mix() {
              return e($);
            },
            onmix: (_n) => p($, C1(_n), !0),
            ondates: (_n) => p(J, Ng(_n), !0),
            onstack: (_n) => p(te, bu(_n), !0),
            get size() {
              return e(fe);
            },
            onzoom: (_n) => p(fe, ym(_n), !0),
            onclear: () => p(A, {}, !0),
            onselecting: (_n) => {
              p(ze, _n, !0), _n || en();
            },
            oncopy: Zr,
            get onstackthese() {
              return e(Ct);
            },
            get ontakeout() {
              return e(dn);
            },
            get seeingOut() {
              return e(or);
            },
            get who() {
              return e(Vr);
            },
            onnot: Ar,
            get fixing() {
              return e(fa);
            },
            ondeselect: en,
            ontriage: () => p(o, "triage"),
            get onsignout() {
              return e(hn);
            },
            get onpeople() {
              return e(tn);
            },
            get keeping() {
              return e(et);
            },
            onkeep: (_n) => Et.keep(_n),
            onlookkeep: () => Et.look(),
            onupdate: () => Et.update()
          });
        });
      }
      _(L, ge);
    };
    W(En, (L) => {
      e(de) ? L(qn) : e(o) === "grid" && L(ir, 1);
    });
  }
  var Qr = v(En, 2);
  {
    var Js = (L) => {
      Zy(L, {});
    };
    W(Qr, (L) => {
      a && L(Js);
    });
  }
  var Rr = v(Qr, 2);
  let Ea;
  var k = f(Rr);
  {
    var R = (L) => {
      var ge = d2(), Le = f(ge), dt = v(Le, 4);
      kt(dt, 21, () => Oc, Ba, (An, Wn, Ga) => {
        var Sn = a2();
        let ga;
        var ja = f(Sn), cr = f(ja), Yn = v(ja, 1, !0);
        N(() => {
          ga = Ke(Sn, 1, "nav svelte-1n46o8q", null, ga, { on: Ga === e(l) }), ve(Sn, "aria-current", Ga === e(l) ? "page" : void 0), O(cr, e(Wn).id), O(Yn, e(Wn).title);
        }), X("click", Sn, () => p(l, Ga, !0)), _(An, Sn);
      });
      var Ct = v(dt, 2);
      {
        var dn = (An) => {
          var Wn = r2(), Ga = f(Wn);
          N(() => O(Ga, e(_e).picker)), _(An, Wn);
        };
        W(Ct, (An) => {
          e(_e).picker && An(dn);
        });
      }
      var hn = v(Ct, 2);
      {
        var tn = (An) => {
          var Wn = u2(), Ga = qe(Wn);
          {
            var Sn = (Yn) => {
              var oa = i2(), la = f(oa);
              {
                var Fa = (Xa) => {
                  var Ja = s2(), ia = qe(Ja), Za = /* @__PURE__ */ U(() => lt.bind(null, !0)), $s = v(ia, 2), eo = f($s);
                  N(() => O(eo, `in ${e(i) ?? ""}`)), X("click", ia, function(...to) {
                    e(Za)?.apply(this, to);
                  }), _(Xa, Ja);
                }, Va = (Xa) => {
                  var Ja = l2(), ia = qe(Ja), Za = f(ia), $s = v(ia, 2);
                  {
                    var eo = (to) => {
                      var bf = o2();
                      _(to, bf);
                    };
                    W($s, (to) => {
                      e(c)[0]?.scope === "whole inventory" && to(eo);
                    });
                  }
                  N(() => O(Za, e(_e).relive)), X("click", ia, () => St(!0)), _(Xa, Ja);
                };
                W(la, (Xa) => {
                  e(_e).drill && e(i) ? Xa(Fa) : Xa(Va, -1);
                });
              }
              _(Yn, oa);
            };
            W(Ga, (Yn) => {
              (e(_e).drill && e(i) || e(_e).relive) && Yn(Sn);
            });
          }
          var ga = v(Ga, 2);
          {
            var ja = (Yn) => {
              var oa = c2();
              _(Yn, oa);
            };
            W(ga, (Yn) => {
              e(z) && Yn(ja);
            });
          }
          var cr = v(ga, 2);
          {
            let Yn = /* @__PURE__ */ U(() => e(w)?.rules ?? []);
            Ey(cr, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(_e);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(g);
              },
              get rules() {
                return e(Yn);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: at
            });
          }
          _(An, Wn);
        };
        W(hn, (An) => {
          e(Xe) && An(tn);
        });
      }
      var sn = v(hn, 2);
      {
        var Jn = (An) => {
          qy(An, {
            get root() {
              return Us;
            },
            get version() {
              return e(F);
            },
            get excludedDirs() {
              return e(nt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(E);
            },
            onload: (Wn) => De(() => qt.tree(Wn)),
            onpick: Be,
            onexclude: xt
          });
        };
        W(sn, (An) => {
          e(_e).tree && An(Jn);
        });
      }
      var _n = v(sn, 2);
      {
        let An = /* @__PURE__ */ U(() => e(w)?.rules ?? []), Wn = /* @__PURE__ */ U(() => e(w)?.unmatched ?? null);
        Ww(_n, {
          get rules() {
            return e(An);
          },
          get unmatched() {
            return e(Wn);
          },
          get busy() {
            return e(E);
          },
          ondelete: Gt,
          onmove: an
        });
      }
      var Ta = v(_n, 2);
      Nw(Ta, { oncomplete: Se }), X("click", Le, () => p(o, "grid")), _(L, ge);
    };
    W(k, (L) => {
      e(o) === "triage" && L(R);
    });
  }
  var q = v(k, 2), G = f(q);
  {
    var ce = (L) => {
      var ge = m2(), Le = qe(ge), dt = f(Le), Ct = v(Le, 2), dn = f(Ct), hn = v(Ct, 2);
      p1(hn, {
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
        onfiles: ht
      });
      var tn = v(hn, 2);
      {
        var sn = (Sn) => {
          Sw(Sn, {});
        };
        W(tn, (Sn) => {
          e(_e).name === "dimensions" && Sn(sn);
        });
      }
      var Jn = v(tn, 2);
      {
        var _n = (Sn) => {
          var ga = f2(), ja = f(ga), cr = f(ja), Yn = v(ja, 2), oa = f(Yn);
          {
            var la = (ia) => {
              var Za = cn("Already excluded.");
              _(ia, Za);
            }, Fa = (ia) => {
              var Za = cn();
              N(
                ($s, eo) => O(Za, `Saves ${$s ?? ""} exclude ${e(rt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${eo ?? ""}`),
                [
                  () => ft(e(rt).length),
                  () => e(rt).length < e(g).size ? ` ${ft(e(g).size - e(rt).length)} already excluded.` : ""
                ]
              ), _(ia, Za);
            };
            W(oa, (ia) => {
              e(rt).length ? ia(Fa, -1) : ia(la);
            });
          }
          var Va = v(Yn, 2), Xa = f(Va), Ja = v(Va, 2);
          N(
            (ia, Za) => {
              O(cr, `${ia ?? ""} ticked`), Va.disabled = e(E) || !e(rt).length, O(Xa, Za), Ja.disabled = e(E);
            },
            [
              () => ft(e(g).size),
              () => e(E) ? "Saving…" : `Exclude ${ft(e(rt).length)}`
            ]
          ), X("click", Va, vt), X("click", Ja, mt), _(Sn, ga);
        };
        W(Jn, (Sn) => {
          e(g).size && Sn(_n);
        });
      }
      var Ta = v(Jn, 2);
      {
        let Sn = /* @__PURE__ */ U(() => e(x) === e(d) ? e(w) : null);
        Fw(Ta, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(_e);
          },
          get saving() {
            return e(E);
          },
          get counts() {
            return e(Sn);
          },
          get busy() {
            return e(M);
          },
          onedit: _t,
          onconfirm: je,
          onclear: lt
        });
      }
      var An = v(Ta, 2);
      {
        var Wn = (Sn) => {
          var ga = v2(), ja = f(ga), cr = f(ja);
          {
            var Yn = (la) => {
              var Fa = cn("No kept files match.");
              _(la, Fa);
            }, oa = (la) => {
              var Fa = cn();
              N((Va) => O(Fa, `${Va ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => ft(e(I).total ?? e(I).count)]), _(la, Fa);
            };
            W(cr, (la) => {
              e(I).exhausted && !e(I).count ? la(Yn) : la(oa, -1);
            });
          }
          _(Sn, ga);
        }, Ga = (Sn) => {
          var ga = p2(), ja = f(ga);
          {
            var cr = (oa) => {
              var la = h2();
              _(oa, la);
            }, Yn = (oa) => {
              var la = g2(), Fa = qe(la), Va = f(Fa), Xa = v(Fa, 2), Ja = f(Xa);
              N(() => {
                O(Va, `${e(_e).prompt ?? ""} on the left`), O(Ja, `Its files appear here${e(_e).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(oa, la);
            };
            W(ja, (oa) => {
              e(_e).sheet === !1 ? oa(cr) : oa(Yn, -1);
            });
          }
          _(Sn, ga);
        };
        W(An, (Sn) => {
          e(Oe) ? Sn(Wn) : Sn(Ga, -1);
        });
      }
      N(() => {
        O(dt, e(_e).title), O(dn, e(_e).blurb);
      }), _(L, ge);
    };
    W(G, (L) => {
      e(o) === "triage" && L(ce);
    });
  }
  var ye = v(G, 2);
  {
    var Te = (L) => {
      var ge = aa(), Le = qe(ge);
      wo(Le, () => e(o), (dt) => {
        {
          let Ct = /* @__PURE__ */ U(() => e(o) === "grid" ? e(me) : ""), dn = /* @__PURE__ */ U(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), hn = /* @__PURE__ */ U(() => e(o) === "triage"), tn = /* @__PURE__ */ U(() => e(o) === "grid" && e(ze)), sn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(gt) : "plain"), Jn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(fe) : void 0), _n = /* @__PURE__ */ U(() => !e(ee)), Ta = /* @__PURE__ */ U(() => e(o) === "grid" && e(D) ? e(B) : null), An = /* @__PURE__ */ U(() => e(o) === "grid" ? rn : null);
          Bn(
            _u(dt, {
              get key() {
                return e(Pe);
              },
              get grouped() {
                return e(Ct);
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
                return e(Ie);
              },
              get look() {
                return e(sn);
              },
              get tall() {
                return e(Jn);
              },
              get active() {
                return e(_n);
              },
              get dated() {
                return e(Ta);
              },
              get dates() {
                return e(J);
              },
              onDay: xn,
              get onMenu() {
                return e(An);
              },
              onActivate: fn,
              onOverride: Me,
              onExcludeFolder: Rt,
              onSweepStart: Vt,
              onSweepMove: gn,
              onSweepEnd: $t,
              onState: (Wn) => p(I, { ...e(I), ...Ne(Wn) }, !0)
            }),
            (Wn) => p(K, Wn, !0),
            () => e(K)
          );
        }
      }), _(L, ge);
    };
    W(ye, (L) => {
      (e(Oe) || e(o) === "grid") && L(Te);
    });
  }
  var Ve = v(ye, 2);
  {
    var ot = (L) => {
      var ge = k2(), Le = f(ge);
      {
        var dt = (tn) => {
          var sn = _2(), Jn = v(qe(sn), 2);
          X("click", Jn, Xt), _(tn, sn);
        }, Ct = (tn) => {
          var sn = w2(), Jn = v(qe(sn), 2);
          X("click", Jn, () => p(A, {}, !0)), _(tn, sn);
        }, dn = /* @__PURE__ */ U(() => Object.values(e(A)).some((tn) => tn.length)), hn = (tn) => {
          var sn = y2(), Jn = v(qe(sn), 2);
          {
            var _n = (Ta) => {
              var An = b2();
              X("click", An, () => location.assign("/add")), _(Ta, An);
            };
            W(Jn, (Ta) => {
              bn || Ta(_n);
            });
          }
          _(tn, sn);
        };
        W(Le, (tn) => {
          e(ee) ? tn(dt) : e(dn) ? tn(Ct, 1) : tn(hn, -1);
        });
      }
      _(L, ge);
    };
    W(Ve, (L) => {
      e(o) === "grid" && e(le).total === 0 && !e(le).loading && L(ot);
    });
  }
  var st = v(Ve, 2);
  {
    var Lt = (L) => {
      {
        let ge = /* @__PURE__ */ U(() => JSON.stringify(e(Ge)));
        Bn(
          _u(L, {
            get key() {
              return e(ge);
            },
            get grouped() {
              return e(me);
            },
            fetchPage: lr,
            get look() {
              return e(gt);
            },
            get tall() {
              return e(fe);
            },
            onMenu: rn,
            onActivate: fn,
            onState: (Le) => p(be, { ...e(be), ...Ne(Le) }, !0)
          }),
          (Le) => p(V, Le, !0),
          () => e(V)
        );
      }
    };
    W(st, (L) => {
      e(ee) && L(Lt);
    });
  }
  var on = v(Rr, 2);
  {
    var ba = (L) => {
      {
        let ge = /* @__PURE__ */ U(() => bn ? null : e(Y).name), Le = /* @__PURE__ */ U(() => e(ee) ? null : (dn) => Mt({ photo: dn }, e(Y).at)), dt = /* @__PURE__ */ U(() => bn ? null : Er), Ct = /* @__PURE__ */ U(() => us ? Gr : null);
        ww(L, {
          get frames() {
            return e(Y).frames;
          },
          get cover() {
            return e(Y).cover;
          },
          get origin() {
            return e(Y).origin;
          },
          get prints() {
            return e(Y).prints;
          },
          get name() {
            return e(ge);
          },
          get still() {
            return e(Y).still;
          },
          get fixing() {
            return e(fa);
          },
          onfix: sr,
          caption: Ka,
          get onsameday() {
            return e(Le);
          },
          get back() {
            return e(da);
          },
          get forward() {
            return e(rr);
          },
          onstep: Hr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Ct);
          },
          get seeingOut() {
            return e(or);
          },
          onclose: qr
        });
      }
    };
    W(on, (L) => {
      e(Y) && L(ba);
    });
  }
  var ya = v(on, 2);
  {
    var ln = (L) => {
      {
        let ge = /* @__PURE__ */ U(() => ta(e(pe)));
        Hi(L, {
          get x() {
            return e(pe).x;
          },
          get y() {
            return e(pe).y;
          },
          get items() {
            return e(ge);
          },
          onclose: Da
        });
      }
    };
    W(ya, (L) => {
      e(pe) && L(ln);
    });
  }
  var Un = v(ya, 2);
  let Zs;
  var Qs = f(Un);
  {
    var mf = (L) => {
      {
        let ge = /* @__PURE__ */ U(() => e(T)?.text), Le = /* @__PURE__ */ U(() => e(T)?.retries.size ? { label: "Try again", run: re } : null);
        yu(L, {
          error: !0,
          get text() {
            return e(ge);
          },
          get action() {
            return e(Le);
          },
          onclose: () => p(T, null)
        });
      }
    };
    W(Qs, (L) => {
      e(T) && L(mf);
    });
  }
  var _f = v(Qs, 2);
  {
    var wf = (L) => {
      var ge = aa(), Le = qe(ge);
      wo(Le, () => e(H), (dt) => {
        {
          let Ct = /* @__PURE__ */ U(() => e(H)?.text), dn = /* @__PURE__ */ U(() => e(H)?.undo ? { label: "Undo", run: e(H).undo } : null);
          yu(dt, {
            get text() {
              return e(Ct);
            },
            get action() {
              return e(dn);
            },
            onclose: () => p(H, null)
          });
        }
      }), _(L, ge);
    };
    W(_f, (L) => {
      e(H) && L(wf);
    });
  }
  N(() => {
    Ea = Ke(Rr, 1, "shell", null, Ea, { bare: e(o) === "grid" }), Zs = Ke(Un, 1, "status", null, Zs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(Y) || e(ze) && !e(ee))
    });
  }), _(n, mn), It();
}
Bt(["click"]);
const Fo = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function ku(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function M2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function xu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function E2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const T2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Su = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var A2 = /* @__PURE__ */ S('<span class="svelte-g686va"> </span>'), R2 = /* @__PURE__ */ S('<button class="svelte-g686va"> <!></button>'), P2 = /* @__PURE__ */ S('<button class="svelte-g686va">Select</button>'), z2 = /* @__PURE__ */ S('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), O2 = /* @__PURE__ */ S('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), L2 = /* @__PURE__ */ S('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), C2 = /* @__PURE__ */ S('<p class="failed svelte-g686va" role="alert"> </p>'), N2 = /* @__PURE__ */ S('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), I2 = /* @__PURE__ */ S('<span class="told svelte-g686va">Hidden from Claude</span>'), D2 = /* @__PURE__ */ S('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), j2 = /* @__PURE__ */ S('<span class="none svelte-g686va"> </span>'), F2 = /* @__PURE__ */ S('<span class="badge svelte-g686va"> </span>'), B2 = /* @__PURE__ */ S("<button><!> <!></button>"), H2 = /* @__PURE__ */ S('<p class="svelte-g686va">Loading…</p>'), q2 = /* @__PURE__ */ S('<p class="svelte-g686va"> </p>'), U2 = /* @__PURE__ */ S('<strong class="svelte-g686va"> </strong>'), W2 = /* @__PURE__ */ S('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Y2 = /* @__PURE__ */ S('<div class="foot svelte-g686va" role="status"><!></div>'), K2 = /* @__PURE__ */ S('<img class="large svelte-g686va" alt=""/>'), G2 = /* @__PURE__ */ S('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function V2(n, t) {
  Nt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Q((() => {
    const me = new URLSearchParams(location.search).get("list");
    return Fo.find((ke) => ke.list === me) ?? Fo[0];
  })()), o = /* @__PURE__ */ Q([]), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(""), d = null, g = /* @__PURE__ */ Q(null), h = 0, w = /* @__PURE__ */ Q(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, b = /* @__PURE__ */ Q(!1), m = /* @__PURE__ */ Q(!1), y = /* @__PURE__ */ Q([]), M = /* @__PURE__ */ Q(""), E = /* @__PURE__ */ Q(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ U(() => e(m) || e(s).list === "rules");
  async function I(me = !1) {
    if (me && (e(c) || !e(l))) return;
    const ke = me ? h : ++h;
    p(c, !0), p(u, "");
    try {
      const Pe = await qt.out({ list: e(s).list, ...me ? e(l) : {} });
      if (ke !== h) return;
      p(o, me ? [...e(o), ...Pe.photos] : Pe.photos), p(l, Pe.next), Pe.counts && p(i, Pe.counts);
    } catch (Pe) {
      ke === h && p(u, Pe.message, !0);
    } finally {
      ke === h && p(c, !1);
    }
  }
  function T(me) {
    history.replaceState(null, "", me === Fo[0] ? "/out" : `/out?list=${me.list}`), p(s, me), p(o, []), p(l, null), d = null, p(y, []), A(), scrollTo(0, 0), I();
  }
  async function P(me, ke) {
    A();
    const Pe = me.shiftKey ? d : null;
    if (e(z)) {
      p(y, M2(e(y), ku(e(o), ke, Pe))), d = ke;
      return;
    }
    const Fe = Pe === null ? !e(o)[ke].hidden : e(o)[Pe].hidden, rt = ku(e(o), ke, Pe);
    d = ke;
    try {
      const nt = await qt.hide(rt, Fe);
      p(o, E2(e(o), nt.photos, nt.hidden)), p(i, { ...e(i), marked: nt.marked }), p(u, "");
    } catch (nt) {
      p(u, nt.message, !0);
    }
  }
  async function H(me) {
    try {
      await navigator.clipboard.writeText(me.join(`
`)), p(M, me.length === 1 ? "ID copied" : `${ft(me.length)} IDs copied`, !0), setTimeout(() => p(M, ""), 2e3);
    } catch (ke) {
      p(u, ke.message, !0);
    }
  }
  function F(me) {
    p(m, me, !0), p(y, []), d = null;
  }
  function C() {
    p(b, !1), A();
  }
  function j(me, ke) {
    if (me.pointerType !== "mouse" || ke.hidden && !e(b) || !ke.th) return;
    const Pe = me.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Fe = Pe.right + 540 < document.documentElement.clientWidth;
        p(w, {
          src: xu(ke, { large: !0, show: e(b) }),
          x: Fe ? Pe.right + 10 : Math.max(10, Pe.left - 530),
          y: Math.max(10, Math.min(Pe.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function A() {
    clearTimeout(x), p(w, null);
  }
  kn(() => (document.title = "Triaged out", I(), A)), Tt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const me = new IntersectionObserver(([ke]) => ke.isIntersecting && I(!0), { rootMargin: "1200px" });
    return me.observe(e(g)), () => me.disconnect();
  });
  var B = G2();
  Pt("scroll", pn, A), Pt("blur", pn, C), Pt("visibilitychange", $u, () => document.hidden && C());
  var D = qe(B);
  Ro(D, { title: "Triaged out" });
  var $ = v(D, 2), ae = f($), J = f(ae);
  kt(J, 17, () => Fo, (me) => me.list, (me, ke) => {
    var Pe = R2(), Fe = f(Pe), rt = v(Fe);
    {
      var nt = (wt) => {
        var se = A2(), re = f(se);
        N((Re) => O(re, Re), [() => ft(e(i)[e(ke).list])]), _(wt, se);
      };
      W(rt, (wt) => {
        e(i) && wt(nt);
      });
    }
    N(() => {
      ve(Pe, "aria-pressed", e(ke) === e(s)), O(Fe, e(ke).title);
    }), X("click", Pe, () => T(e(ke))), _(me, Pe);
  });
  var te = v(J, 2), fe = f(te);
  {
    var Y = (me) => {
      var ke = P2();
      N(() => ve(ke, "aria-pressed", e(m))), X("click", ke, () => F(!e(m))), _(me, ke);
    };
    W(fe, (me) => {
      e(s).list !== "rules" && me(Y);
    });
  }
  var K = v(fe, 2), ee = f(K), V = v(ae, 2), be = f(V), he = v(be);
  {
    var le = (me) => {
      var ke = cn();
      N((Pe) => O(ke, `Another ${Pe ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), _(me, ke);
    };
    W(he, (me) => {
      e(s).list === "rules" && e(i)?.no_preview && me(le);
    });
  }
  var de = v(V, 2);
  {
    var pe = (me) => {
      var ke = z2();
      _(me, ke);
    }, ze = (me) => {
      var ke = O2();
      _(me, ke);
    };
    W(de, (me) => {
      e(z) ? me(pe) : e(s).list === "picked" && me(ze, 1);
    });
  }
  var Z = v(de, 2);
  {
    var we = (me) => {
      var ke = L2();
      _(me, ke);
    };
    W(Z, (me) => {
      e(b) && me(we);
    });
  }
  var ue = v(Z, 2);
  {
    var _e = (me) => {
      var ke = C2(), Pe = f(ke);
      N(() => O(Pe, `That did not work: ${e(u) ?? ""}`)), _(me, ke);
    };
    W(ue, (me) => {
      e(u) && me(_e);
    });
  }
  var Xe = v(ue, 2);
  kt(Xe, 23, () => e(o), (me) => me.s, (me, ke, Pe) => {
    var Fe = B2();
    let rt, nt;
    var wt = f(Fe);
    {
      var se = (Ue) => {
        var Ne = N2(), ut = v(f(Ne), 2);
        {
          var ht = (St) => {
            var pt = cn("Hidden from Claude");
            _(St, pt);
          };
          W(ut, (St) => {
            e(s).list !== "rules" && St(ht);
          });
        }
        _(Ue, Ne);
      }, re = (Ue) => {
        var Ne = D2(), ut = qe(Ne), ht = v(ut, 2);
        {
          var St = (pt) => {
            var ne = I2();
            _(pt, ne);
          };
          W(ht, (pt) => {
            e(ke).hidden && e(s).list !== "rules" && pt(St);
          });
        }
        N((pt) => ve(ut, "src", pt), [() => xu(e(ke), { show: e(b) })]), _(Ue, Ne);
      }, Re = (Ue) => {
        var Ne = j2(), ut = f(Ne);
        N(() => O(ut, e(ke).name ?? "No preview")), _(Ue, Ne);
      };
      W(wt, (Ue) => {
        e(ke).hidden && !e(b) ? Ue(se) : e(ke).th ? Ue(re, 1) : Ue(Re, -1);
      });
    }
    var De = v(wt, 2);
    {
      var ct = (Ue) => {
        var Ne = F2(), ut = f(Ne);
        N((ht) => O(ut, ht), [() => Su(e(ke))]), _(Ue, Ne);
      }, yt = /* @__PURE__ */ U(() => Su(e(ke)));
      W(De, (Ue) => {
        e(yt) && Ue(ct);
      });
    }
    N(
      (Ue, Ne, ut) => {
        rt = Ke(Fe, 1, "photo svelte-g686va", null, rt, Ue), ve(Fe, "aria-pressed", Ne), ve(Fe, "aria-label", `${e(ke).name ?? "Unnamed" ?? ""}${e(ke).hidden ? ", hidden from Claude" : ""}`), ve(Fe, "title", e(ke).name), nt = Zt(Fe, "", nt, ut);
      },
      [
        () => ({
          hidden: e(ke).hidden,
          selected: e(y).includes(e(ke).s)
        }),
        () => e(z) ? e(y).includes(e(ke).s) : e(ke).hidden,
        () => ({
          "--shape": T2(e(ke)),
          "background-image": e(ke).hidden && !e(b) && e(ke).th ? `url(${qi(e(ke).th)})` : null
        })
      ]
    ), X("click", Fe, (Ue) => P(Ue, e(Pe))), Pt("pointerenter", Fe, (Ue) => j(Ue, e(ke))), Pt("pointerleave", Fe, A), X("contextmenu", Fe, (Ue) => {
      Ue.preventDefault(), A(), p(E, { x: Ue.clientX, y: Ue.clientY, s: e(ke).s });
    }), _(me, Fe);
  });
  var $e = v(Xe, 2);
  {
    var Oe = (me) => {
      var ke = H2();
      _(me, ke);
    }, Ae = (me) => {
      var ke = q2(), Pe = f(ke);
      N(() => O(Pe, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(me, ke);
    };
    W($e, (me) => {
      e(c) ? me(Oe) : !e(o).length && !e(u) && me(Ae, 1);
    });
  }
  var Qe = v($e, 2);
  Bn(Qe, (me) => p(g, me), () => e(g));
  var Ee = v($, 2);
  {
    var Ge = (me) => {
      var ke = aa(), Pe = qe(ke);
      wo(Pe, () => e(E), (Fe) => {
        {
          let rt = /* @__PURE__ */ U(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((nt) => () => H([nt]))(e(E).s)
            }
          ]);
          Hi(Fe, {
            get x() {
              return e(E).x;
            },
            get y() {
              return e(E).y;
            },
            get items() {
              return e(rt);
            },
            onclose: () => p(E, null)
          });
        }
      }), _(me, ke);
    };
    W(Ee, (me) => {
      e(E) && me(Ge);
    });
  }
  var tt = v(Ee, 2);
  {
    var gt = (me) => {
      var ke = Y2(), Pe = f(ke);
      {
        var Fe = (nt) => {
          var wt = U2(), se = f(wt);
          N(() => O(se, e(M))), _(nt, wt);
        }, rt = (nt) => {
          var wt = W2(), se = qe(wt), re = f(se), Re = v(se, 2), De = f(Re), ct = v(Re, 2);
          N(
            (yt) => {
              O(re, `${yt ?? ""} selected`), O(De, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(y).length)]
          ), X("click", Re, () => H(e(y))), X("click", ct, () => p(y, [])), _(nt, wt);
        };
        W(Pe, (nt) => {
          e(M) ? nt(Fe) : nt(rt, -1);
        });
      }
      _(me, ke);
    };
    W(tt, (me) => {
      (e(y).length || e(M)) && me(gt);
    });
  }
  var Ie = v(tt, 2);
  {
    var Je = (me) => {
      var ke = K2();
      let Pe;
      N(() => {
        ve(ke, "src", e(w).src), Pe = Zt(ke, "", Pe, {
          left: `${e(w).x ?? ""}px`,
          top: `${e(w).y ?? ""}px`
        });
      }), _(me, ke);
    };
    W(Ie, (me) => {
      e(w) && me(Je);
    });
  }
  N(() => {
    ve(K, "aria-pressed", e(b)), O(ee, e(b) ? "Blur hidden photos" : "Show hidden photos"), O(be, `${e(s).about ?? ""} `);
  }), X("click", K, () => e(b) ? C() : p(b, !0)), _(n, B), It();
}
Bt(["click", "contextmenu"]);
var X2 = /* @__PURE__ */ S('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), J2 = /* @__PURE__ */ S('<img class="whole svelte-1v0n1ex" alt=""/>'), Z2 = /* @__PURE__ */ S("<div></div> <!>", 1);
function bi(n, t) {
  Nt(t, !0);
  let a = ie(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ie(t, "onpress", 3, () => {
  }), s = ie(t, "word", 3, "marked"), o = ie(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ Q(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(m, y) {
    if (m.pointerType !== "mouse") return;
    const M = m.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const E = M.right + 340 < document.documentElement.clientWidth;
        p(
          i,
          {
            s: y.s,
            x: E ? M.right + 10 : M.left - 330,
            y: Math.max(10, Math.min(M.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(c), p(i, null);
  }
  Tt(() => () => clearTimeout(c));
  var g = Z2();
  Pt("scroll", pn, d);
  var h = qe(g);
  let w;
  kt(h, 23, () => t.faces, (m) => m.id, (m, y, M) => {
    var E = X2();
    let z;
    var I = f(E);
    N(
      (T, P, H) => {
        ve(E, "aria-pressed", T), ve(E, "aria-label", `Face ${e(M) + 1}${P ?? ""}`), z = Ke(E, 1, "svelte-1v0n1ex", null, z, H), ve(I, "src", `/f/${e(y).id ?? ""}`);
      },
      [
        () => a().has(e(y).id),
        () => a().has(e(y).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(y).id) })
      ]
    ), X("click", E, () => r()(e(y))), Pt("pointerenter", E, (T) => u(T, e(y))), Pt("pointerleave", E, d), _(m, E);
  });
  var x = v(h, 2);
  {
    var b = (m) => {
      var y = J2();
      let M;
      N(
        (E) => {
          ve(y, "src", E), M = Zt(y, "", M, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Rs(e(i).s)]
      ), _(m, y);
    };
    W(x, (m) => {
      e(i) && m(b);
    });
  }
  N(() => w = Ke(h, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), _(n, g), It();
}
Bt(["click"]);
var Q2 = /* @__PURE__ */ S('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), $2 = /* @__PURE__ */ S('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), ek = /* @__PURE__ */ S('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function Mu(n, t) {
  Nt(t, !0);
  let a = ie(t, "busy", 3, !1), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Q(Ht(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      p(s, null), p(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      p(s, (await qt.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), er(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(lg(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = ek(), u = f(c);
  kt(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, P) => {
    var H = Q2();
    N(() => ve(H, "src", `/f/${P ?? ""}`)), _(T, H);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), w = v(d, 2), x = f(w), b = f(x), m = v(x, 2), y = f(m), M = v(m, 2), E = f(M), z = v(w, 2);
  {
    var I = (T) => {
      var P = $2(), H = f(P), F = f(H), C = v(H, 2);
      bi(C, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (j) => p(o, li(e(o), j.id), !0)
      }), N((j) => O(F, j), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), _(T, P);
    };
    W(z, (T) => {
      e(s) && T(I);
    });
  }
  N(
    (T, P) => {
      ve(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, O(b, `${P ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(m, "aria-expanded", e(s) !== null), O(y, e(s) ? "Hide them" : "See them all"), M.disabled = a(), O(E, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !er(e(r)),
      () => ft(t.group.photos)
    ]
  ), Pt("submit", d, i), ms(g, () => e(r), (T) => p(r, T)), X("click", m, l), X("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, c), It();
}
Bt(["click"]);
var tk = /* @__PURE__ */ S('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), nk = /* @__PURE__ */ S('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), ak = /* @__PURE__ */ S('<p class="svelte-16n09hc">Loading…</p>'), rk = /* @__PURE__ */ S('<p class="svelte-16n09hc"> </p>'), Eu = /* @__PURE__ */ S('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), sk = /* @__PURE__ */ S('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), Tu = /* @__PURE__ */ S("<button> </button>"), ok = /* @__PURE__ */ S('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), lk = /* @__PURE__ */ S('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), ik = /* @__PURE__ */ S('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), ck = /* @__PURE__ */ S('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function uk(n, t) {
  Nt(t, !0);
  let a = ie(t, "busy", 3, !1), r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Q(Ht(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(""), u = /* @__PURE__ */ Q(!1);
  Tt(() => {
    t.version;
    const D = t.person.id;
    let $ = !0;
    return qt.faces({ person: D }).then(
      (ae) => {
        $ && (p(r, ae.faces), p(s, ae.wrong), p(o, Mc(e(o), e(r)), !0), p(l, Mc(e(l), e(s)), !0));
      },
      (ae) => $ && t.onfail(ae)
    ), () => $ = !1;
  });
  const d = /* @__PURE__ */ U(() => cg(e(r) ?? [])), g = (D) => p(o, li(e(o), D.id), !0);
  async function h(D) {
    await t.onanswer(D) && (p(o, /* @__PURE__ */ new Set(), !0), p(i, ""));
  }
  async function w(D) {
    D.preventDefault();
    const $ = er(e(c));
    if (!$ || $ === t.person.name) return p(u, !1);
    const ae = t.people.find((J) => J.id !== t.person.id && J.name.toLowerCase() === $.toLowerCase());
    ae && !confirm(`${ae.name} is already here. Make ${t.person.name} and ${ae.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: $ }) && p(u, !1);
  }
  function x() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (D) => t.onanswer({ action: "yes", person: t.person.id, faces: D });
  var m = ck(), y = qe(m), M = f(y);
  {
    var E = (D) => {
      var $ = tk(), ae = f($);
      hl(ae, !0);
      var J = v(ae, 2), te = v(J, 2);
      N(() => J.disabled = a()), Pt("submit", $, w), ms(ae, () => e(c), (fe) => p(c, fe)), X("click", te, () => p(u, !1)), _(D, $);
    }, z = (D) => {
      var $ = nk(), ae = qe($), J = f(ae), te = v(ae, 2), fe = f(te), Y = v(te, 2), K = v(Y, 2);
      N(
        (ee) => {
          O(J, t.person.name), O(fe, `See ${ee ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), K.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), X("click", te, () => location.assign(`/?person=${t.person.id}`)), X("click", Y, () => (p(c, t.person.name, !0), p(u, !0))), X("click", K, x), _(D, $);
    };
    W(M, (D) => {
      e(u) ? D(E) : D(z, -1);
    });
  }
  var I = v(y, 2);
  {
    var T = (D) => {
      var $ = ak();
      _(D, $);
    }, P = (D) => {
      var $ = rk(), ae = f($);
      N(() => O(ae, `No faces are ${t.person.name ?? ""}’s any more.`)), _(D, $);
    }, H = (D) => {
      var $ = sk(), ae = qe($), J = f(ae);
      kt(J, 17, () => e(d), (ee) => ee.level, (ee, V) => {
        var be = Eu(), he = f(be), le = v(he), de = f(le);
        N(
          (pe) => {
            O(he, `${e(V).title ?? ""} `), O(de, pe);
          },
          [() => ft(e(V).faces.length)]
        ), X("click", be, () => document.getElementById(e(V).level)?.scrollIntoView({ behavior: "smooth" })), _(ee, be);
      });
      var te = v(J, 2);
      {
        var fe = (ee) => {
          var V = Eu(), be = f(V), he = v(be), le = f(he);
          N(
            (de) => {
              O(be, `Not ${t.person.name ?? ""} `), O(le, de);
            },
            [() => ft(e(s).length)]
          ), X("click", V, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(ee, V);
        };
        W(te, (ee) => {
          e(s).length && ee(fe);
        });
      }
      var Y = v(ae, 2), K = f(Y);
      N(() => O(K, `Press the ones that are not ${t.person.name ?? ""}.`)), _(D, $);
    };
    W(I, (D) => {
      e(r) === null ? D(T) : e(d).length ? D(H, -1) : D(P, 1);
    });
  }
  var F = v(I, 2);
  kt(F, 17, () => e(d), (D) => D.level, (D, $) => {
    const ae = /* @__PURE__ */ U(() => e($).faces.filter((le) => !e(o).has(le.id)).map((le) => le.id));
    var J = ok(), te = f(J), fe = f(te), Y = f(fe), K = v(fe, 2);
    {
      var ee = (le) => {
        var de = Tu(), pe = f(de);
        N(() => {
          de.disabled = a() || !e(ae).length, O(pe, e(ae).length < e($).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", de, () => b(e(ae))), _(le, de);
      };
      W(K, (le) => {
        e($).level !== "said" && le(ee);
      });
    }
    var V = v(te, 2), be = f(V), he = v(V, 2);
    bi(he, {
      get faces() {
        return e($).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: g
    }), N(() => {
      ve(J, "id", e($).level), O(Y, e($).title), O(be, e($).about);
    }), _(D, J);
  });
  var C = v(F, 2);
  {
    var j = (D) => {
      var $ = lk(), ae = f($), J = f(ae), te = f(J), fe = v(J, 2);
      {
        var Y = (be) => {
          var he = Tu(), le = f(he);
          N(
            (de) => {
              he.disabled = a(), O(le, `${de ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), X("click", he, () => b([...e(l)])), _(be, he);
        };
        W(fe, (be) => {
          e(l).size && be(Y);
        });
      }
      var K = v(ae, 2), ee = f(K), V = v(K, 2);
      bi(V, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (be) => p(l, li(e(l), be.id), !0)
      }), N(() => {
        O(te, `Not ${t.person.name ?? ""}`), O(ee, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(D, $);
    };
    W(C, (D) => {
      e(s).length && D(j);
    });
  }
  var A = v(C, 2);
  {
    var B = (D) => {
      var $ = ik(), ae = f($), J = f(ae), te = v(ae, 2), fe = f(te), Y = v(te, 2), K = v(Y, 2), ee = v(K, 2);
      N(
        (V, be) => {
          O(J, V), te.disabled = a(), O(fe, `Not ${t.person.name ?? ""}`), K.disabled = be;
        },
        [
          () => ft(e(o).size),
          () => a() || !er(e(i))
        ]
      ), Pt("submit", $, (V) => {
        V.preventDefault(), er(e(i)) && h({
          action: "name",
          name: er(e(i)),
          faces: [...e(o)]
        });
      }), X("click", te, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ms(Y, () => e(i), (V) => p(i, V)), X("click", ee, () => p(o, /* @__PURE__ */ new Set(), !0)), _(D, $);
    };
    W(A, (D) => {
      e(o).size && D(B);
    });
  }
  _(n, m), It();
}
Bt(["click"]);
var dk = /* @__PURE__ */ S("<option></option>"), fk = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert"> </p>'), vk = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), hk = /* @__PURE__ */ S('<p class="svelte-1rro77u">Loading…</p>'), gk = /* @__PURE__ */ S('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), pk = /* @__PURE__ */ S('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), mk = /* @__PURE__ */ S('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), _k = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-1rro77u"/>'), wk = /* @__PURE__ */ S('<span class="blank svelte-1rro77u"></span>'), bk = /* @__PURE__ */ S('<span class="unsure svelte-1rro77u"> </span>'), yk = /* @__PURE__ */ S('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), kk = /* @__PURE__ */ S('<section class="named svelte-1rro77u" aria-label="Named"></section>'), xk = /* @__PURE__ */ S('<div class="end svelte-1rro77u"><button> </button></div>'), Sk = /* @__PURE__ */ S('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Mk = /* @__PURE__ */ S("<button>Show more</button>"), Ek = /* @__PURE__ */ S("<button> </button>"), Tk = /* @__PURE__ */ S('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Ak = /* @__PURE__ */ S('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Rk(n, t) {
  Nt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(""), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(Ht(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Q(Ht(Sc)), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(!1);
  const g = /* @__PURE__ */ U(() => e(r)?.people.find((J) => J.id === e(i)) ?? null), h = /* @__PURE__ */ U(() => og(e(r)?.groups ?? [])), w = /* @__PURE__ */ U(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (J) => p(s, J.message, !0);
  let b = 0;
  async function m() {
    clearTimeout(b);
    try {
      p(r, await qt.people()), Ti(l);
    } catch (J) {
      x(J);
    }
    e(r)?.matching && (b = setTimeout(m, 1200));
  }
  async function y(J) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      const { person: te } = await qt.name(J);
      return await m(), J.action === "rename" && M(te, !0), !0;
    } catch (te) {
      return x(te), !1;
    } finally {
      p(o, !1);
    }
  }
  function M(J, te = !1) {
    const fe = J ? `/people?who=${J}` : "/people";
    te ? history.replaceState(null, "", fe) : history.pushState(null, "", fe), p(i, J, !0), scrollTo(0, 0);
  }
  kn(() => {
    m();
    const J = ({ data: te }) => te.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", J), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", J);
    };
  }), Tt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var E = Ak();
  Pt("popstate", pn, () => p(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = qe(E);
  Ro(z, { title: "People" });
  var I = v(z, 2);
  kt(I, 21, () => e(r)?.people ?? [], (J) => J.id, (J, te) => {
    var fe = dk(), Y = {};
    N(() => {
      Y !== (Y = e(te).name) && (fe.value = (fe.__value = e(te).name) ?? "");
    }), _(J, fe);
  });
  var T = v(I, 2), P = f(T);
  {
    var H = (J) => {
      var te = fk(), fe = f(te);
      N(() => O(fe, `That did not work: ${e(s) ?? ""}`)), _(J, te);
    };
    W(P, (J) => {
      e(s) && J(H);
    });
  }
  var F = v(P, 2);
  {
    var C = (J) => {
      var te = vk();
      _(J, te);
    };
    W(F, (J) => {
      e(r)?.failed && J(C);
    });
  }
  var j = v(F, 2);
  {
    var A = (J) => {
      var te = aa(), fe = qe(te);
      {
        var Y = (K) => {
          var ee = hk();
          _(K, ee);
        };
        W(fe, (K) => {
          e(s) || K(Y);
        });
      }
      _(J, te);
    }, B = (J) => {
      var te = gk();
      _(J, te);
    }, D = (J) => {
      var te = pk();
      _(J, te);
    }, $ = (J) => {
      var te = mk(), fe = qe(te), Y = v(fe, 2);
      wo(Y, () => e(g).id, (K) => {
        uk(K, {
          get person() {
            return e(g);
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
          onfail: x
        });
      }), X("click", fe, () => M(null)), _(J, te);
    }, ae = (J) => {
      var te = Tk(), fe = qe(te);
      {
        var Y = (Ee) => {
          var Ge = kk();
          kt(Ge, 21, () => e(r).people, (tt) => tt.id, (tt, gt) => {
            var Ie = yk(), Je = f(Ie);
            {
              var me = (re) => {
                var Re = _k();
                N(() => ve(Re, "src", `/f/${e(gt).face ?? ""}`)), _(re, Re);
              }, ke = (re) => {
                var Re = wk();
                _(re, Re);
              };
              W(Je, (re) => {
                e(gt).face ? re(me) : re(ke, -1);
              });
            }
            var Pe = v(Je, 2), Fe = f(Pe), rt = v(Pe, 2), nt = f(rt), wt = v(rt, 2);
            {
              var se = (re) => {
                var Re = bk(), De = f(Re);
                N((ct) => O(De, `${ct ?? ""} to check`), [() => ft(e(gt).unsure)]), _(re, Re);
              };
              W(wt, (re) => {
                e(gt).unsure && re(se);
              });
            }
            N(
              (re) => {
                O(Fe, e(gt).name), O(nt, `${re ?? ""} ${e(gt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(gt).photos)]
            ), X("click", Ie, () => M(e(gt).id)), _(tt, Ie);
          }), _(Ee, Ge);
        };
        W(fe, (Ee) => {
          e(r).people.length && Ee(Y);
        });
      }
      var K = v(fe, 2);
      {
        var ee = (Ee) => {
          var Ge = Sk(), tt = v(f(Ge), 4);
          kt(tt, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Je) => Je.grp, (Je, me) => {
            Mu(Je, {
              get group() {
                return e(me);
              },
              get busy() {
                return e(o);
              },
              onanswer: y,
              onfail: x
            });
          });
          var gt = v(tt, 2);
          {
            var Ie = (Je) => {
              var me = xk(), ke = f(me), Pe = f(ke);
              N((Fe) => O(Pe, `Show all ${Fe ?? ""}`), [() => ft(e(h).pets.length)]), X("click", ke, () => p(d, !0)), _(Je, me);
            };
            W(gt, (Je) => {
              e(h).pets.length > a && !e(d) && Je(Ie);
            });
          }
          _(Ee, Ge);
        };
        W(K, (Ee) => {
          e(h).pets.length && Ee(ee);
        });
      }
      var V = v(K, 2), be = f(V), he = f(be), le = v(be, 2), de = f(le);
      {
        var pe = (Ee) => {
          var Ge = cn("Finding more photos of the people you named…");
          _(Ee, Ge);
        }, ze = (Ee) => {
          var Ge = cn();
          N((tt) => O(Ge, `${tt ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), _(Ee, Ge);
        }, Z = (Ee) => {
          var Ge = cn("Everybody you seem to know has a name.");
          _(Ee, Ge);
        };
        W(de, (Ee) => {
          e(r).matching ? Ee(pe) : e(h).likely.length ? Ee(ze, 1) : Ee(Z, -1);
        });
      }
      var we = v(de, 2);
      {
        var ue = (Ee) => {
          var Ge = cn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(Ee, Ge);
        };
        W(we, (Ee) => {
          bn && Ee(ue);
        });
      }
      var _e = v(le, 2);
      kt(_e, 17, () => e(w).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Ge) => {
        Mu(Ee, {
          get group() {
            return e(Ge);
          },
          get busy() {
            return e(o);
          },
          onanswer: y,
          onfail: x
        });
      });
      var Xe = v(_e, 2), $e = f(Xe);
      {
        var Oe = (Ee) => {
          var Ge = Mk();
          X("click", Ge, () => p(c, e(c) + Sc)), _(Ee, Ge);
        };
        W($e, (Ee) => {
          e(w).length > e(c) && Ee(Oe);
        });
      }
      var Ae = v($e, 2);
      {
        var Qe = (Ee) => {
          var Ge = Ek(), tt = f(Ge);
          N((gt) => O(tt, `Include ${gt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), X("click", Ge, () => p(u, !0)), _(Ee, Ge);
        };
        W(Ae, (Ee) => {
          e(h).others.length && !e(u) && Ee(Qe);
        });
      }
      N(() => O(he, e(r).people.length ? "Who else is here" : "Who is here")), _(J, te);
    };
    W(j, (J) => {
      e(r) === null ? J(A) : !e(r).ready && bn ? J(B, 1) : e(r).ready ? e(g) ? J($, 3) : J(ae, -1) : J(D, 2);
    });
  }
  _(n, E), It();
}
Bt(["click"]);
const Pk = 6e4;
async function zk() {
  return (await fetch("/api/here", { cache: "no-store" }).catch(() => null))?.status === 401;
}
function Ok(n) {
  return new Promise((t) => {
    const { port1: a, port2: r } = new MessageChannel();
    a.onmessage = t, setTimeout(t, 5e3), n.postMessage({ ask: "check" }, [r]);
  });
}
function Lk() {
  async function n() {
    if (document.hidden || !navigator.onLine || !await zk()) return;
    const t = navigator.serviceWorker?.controller;
    t && await Ok(t), location.replace("/login");
  }
  setInterval(n, Pk), document.addEventListener("visibilitychange", n), window.addEventListener("online", n);
}
Ph();
Li();
document.documentElement.dataset.hosted !== void 0 && Lk();
const Ck = { "/accounts": Eg, "/add": l1, "/people": Rk, "/out": V2 };
Hv(Ck[location.pathname] ?? S2, { target: document.getElementById("app") });
