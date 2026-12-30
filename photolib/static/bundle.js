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
  var o = n.filter((_) => !_.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Kt
  ), c = hv(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((_) => _.promise)) : null;
  function d(_) {
    if ((i.f & xa) === 0) {
      c();
      try {
        r([...l, ..._]);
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
    Promise.all(a.map((_) => /* @__PURE__ */ gv(_))).then(d).catch((_) => Lr(_, i)).finally(g);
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
      Promise.resolve(n()).then(u.resolve, (_) => {
        _ !== ko && u.reject(_);
      }).finally(Zo);
    } catch (_) {
      u.reject(_), Zo();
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
        for (const _ of i.values())
          _.reject(so);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (_, x = void 0) => {
      g?.(), i.delete(u), x !== so && (d.activate(), x ? (o.f |= Nr, Fs(o, x)) : ((o.f & Nr) !== 0 && (o.f ^= Nr), Fs(o, _)), d.deactivate());
    };
    u.promise.then(h, (_) => h(null, _ || "unknown"));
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
      for (const [h, [_, x]] of this.current) {
        if (g.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && _ !== r)
            g.current.set(h, [_, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, _] of this.async_deriveds) {
          const x = g.async_deriveds.get(h);
          x && _.promise.then(x.resolve).catch(x.reject);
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
              g.unskip_effect(h, (_) => {
                (_.f & (La | Os)) !== 0 ? g.schedule(_) : g.#v([_]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Vu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, _]) => {
            const x = this.current.get(h);
            return x ? x[0] !== _[0] || x[1] !== _[1] : !0;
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
          var _ = Ht(g ? i[c] : Dn), x = /* @__PURE__ */ Q(_);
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
            var h = d ? Ht(i[c]) : Dn, _ = /* @__PURE__ */ Q(h);
            return _;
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
          for (var _ = u; _ < /** @type {Source<number>} */
          g.v; _ += 1) {
            var x = a.get(_ + "");
            x !== void 0 ? p(x, Dn) : _ in i && (x = l(() => /* @__PURE__ */ Q(Dn)), a.set(_ + "", x));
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
function I(n, t = [], a = [], r = []) {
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
    var h = n.deps, _ = Yt?.is_fork;
    if (ma !== null) {
      var x;
      if (_ || _o(n, ka), h !== null && ka > 0)
        for (h.length = ka + ma.length, x = 0; x < ma.length; x++)
          h[ka + x] = ma[x];
      else
        n.deps = h = ma;
      if (Ai() && (n.f & Ca) !== 0)
        for (x = ka; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !_ && h !== null && ka < h.length && (_o(n, ka), h.length = ka);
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
function J(n, t, a) {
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
      for (var h, _ = []; o !== null && o !== t; ) {
        try {
          var x = o[oo]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (b) {
          h ? _.push(b) : h = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of _)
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
function dn(n = "") {
  {
    var t = _r(n + "");
    return Hs(t, t), t;
  }
}
function aa() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = _r();
  return n.append(t, a), Hs(t, a), n;
}
function w(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let ti = !0;
function L(n, t) {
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
      (_) => {
        Nt({});
        var x = (
          /** @type {ComponentContext} */
          $n
        );
        o && (x.c = o), s && (r.$$events = s), ti = l, c = n(_, r) || {}, ti = !0, It();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (_) => {
      for (var x = 0; x < _.length; x++) {
        var b = _[x];
        if (!g.has(b)) {
          g.add(b);
          var m = Iv(b);
          for (const T of [t, document]) {
            var y = Oo.get(T);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Oo.set(T, y));
            var M = y.get(b);
            M === void 0 ? (T.addEventListener(b, ei, { passive: m }), y.set(b, 1)) : y.set(b, M + 1);
          }
        }
      }
    };
    return h(fl(pd)), $l.add(h), () => {
      for (var _ of g)
        for (const m of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            Oo.get(m)
          ), b = (
            /** @type {number} */
            x.get(_)
          );
          --b == 0 ? (m.removeEventListener(_, ei), x.delete(_), x.size === 0 && Oo.delete(m)) : x.set(_, b);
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
function yt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Cu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(_r());
  }
  var d = null, g = /* @__PURE__ */ xo(() => {
    var T = a();
    return (
      /** @type {V[]} */
      dl(T) ? T : T == null ? [] : fl(T)
    );
  }), h, _ = /* @__PURE__ */ new Map(), x = !0;
  function b(T) {
    (M.effect.f & xa) === 0 && (M.pending.delete(T), M.fallback = d, Kv(M, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Qa) === 0 ? $o(d) : (d.f ^= Qa, lo(d, null, l)) : vs(d, () => {
      d = null;
    })));
  }
  function m(T) {
    M.pending.delete(T);
  }
  var y = Gs(() => {
    h = /** @type {V[]} */
    e(g);
    for (var T = h.length, O = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      Yt
    ), E = ad(), z = 0; z < T; z += 1) {
      var H = h[z], F = r(H, z), N = x ? null : i.get(F);
      N ? (N.v && Fs(N.v, H), N.i && Fs(N.i, z), E && D.unskip_effect(N.e)) : (N = Gv(
        i,
        x ? l : ic ??= _r(),
        H,
        F,
        z,
        s,
        t,
        a
      ), x || (N.e.f |= Qa), i.set(F, N)), O.add(F);
    }
    if (T === 0 && o && !d && (x ? d = za(() => o(l)) : (d = za(() => o(ic ??= _r())), d.f |= Qa)), T > O.size && zf(), !x)
      if (_.set(D, O), E) {
        for (const [R, P] of i)
          O.has(R) || D.skip_effect(P.e);
        D.oncommit(b), D.ondiscard(m);
      } else
        b(D);
    e(g);
  }), M = { effect: y, items: i, pending: _, outrogroups: null, fallback: d };
  x = !1;
}
function no(n) {
  for (; n !== null && (n.f & Na) === 0; )
    n = n.next;
  return n;
}
function Kv(n, t, a, r, s) {
  var o = (r & Uf) !== 0, l = t.length, i = n.items, c = no(n.effect.first), u, d = null, g, h = [], _ = [], x, b, m, y;
  if (o)
    for (y = 0; y < l; y += 1)
      x = t[y], b = s(x, y), m = /** @type {EachItem} */
      i.get(b).e, (m.f & Qa) === 0 && (m.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < l; y += 1) {
    if (x = t[y], b = s(x, y), m = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const N of n.outrogroups)
        N.pending.delete(m), N.done.delete(m);
    if ((m.f & ua) !== 0 && ($o(m), o && (m.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & Qa) !== 0)
      if (m.f ^= Qa, m === c)
        lo(m, null, a);
      else {
        var M = d ? d.next : c;
        m === n.effect.last && (n.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Pr(n, d, m), Pr(n, m, M), lo(m, M, a), d = m, h = [], _ = [], c = no(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (h.length < _.length) {
          var T = _[0], O;
          d = T.prev;
          var D = h[0], E = h[h.length - 1];
          for (O = 0; O < h.length; O += 1)
            lo(h[O], T, a);
          for (O = 0; O < _.length; O += 1)
            u.delete(_[O]);
          Pr(n, D.prev, E.next), Pr(n, d, D), Pr(n, E, T), c = T, d = E, y -= 1, h = [], _ = [];
        } else
          u.delete(m), lo(m, c, a), Pr(n, m.prev, m.next), Pr(n, m, d === null ? n.effect.first : d.next), Pr(n, d, m), d = m;
        continue;
      }
      for (h = [], _ = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), _.push(c), c = no(c.next);
      if (c === null)
        continue;
    }
    (m.f & Qa) === 0 && h.push(m), d = m, c = no(m.next);
  }
  if (n.outrogroups !== null) {
    for (const N of n.outrogroups)
      N.pending.size === 0 && (ni(n, fl(N.done)), n.outrogroups?.delete(N));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (m of u)
        (m.f & ua) === 0 && z.push(m);
    for (; c !== null; )
      (c.f & ua) === 0 && c !== n.fallback && z.push(c), c = no(c.next);
    var H = z.length;
    if (H > 0) {
      var F = (r & Cu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < H; y += 1)
          z[y].nodes?.a?.measure();
        for (y = 0; y < H; y += 1)
          z[y].nodes?.a?.fix();
      }
      Yv(n, z, F);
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
          var _ = n.getBoundingClientRect();
          if (o.left !== _.left || o.top !== _.top) {
            var x = `translate(${o.left - _.left}px, ${o.top - _.top}px)`;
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
  var s = (n & Xf) !== 0, o = (n & Jf) !== 0, l = s && o, i = (n & Zf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, _;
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
        _?.abort(), _?.reset?.();
        return;
      }
      o || h?.abort(), h = el(
        t,
        x(),
        _,
        1,
        () => {
          Lo(t, "introstart");
        },
        () => {
          Lo(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      t.inert = !0, _ = el(
        t,
        x(),
        h,
        0,
        () => {
          Lo(t, "outrostart");
        },
        () => {
          Lo(t, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      h?.abort(), _?.abort();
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
  var _ = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var x = cc(d(0, 1));
    _.push(x, x);
  }
  var b = () => 1 - r, m = n.animate(_, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - y, T = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), O = [];
    if (T > 0) {
      var D = !1;
      if (d)
        for (var E = Math.ceil(T / 16.666666666666668), z = 0; z <= E; z += 1) {
          var H = y + M * h(z / E), F = cc(d(H, 1 - H));
          O.push(F), D ||= F.overflow === "hidden";
        }
      D && (n.style.overflow = "hidden"), b = () => {
        var N = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return y + M * h(N / T);
      }, g && Jv(() => {
        if (m.playState !== "running") return !1;
        var N = b();
        return g(N, 1 - N), !0;
      });
    }
    m = n.animate(O, { duration: T, fill: "forwards" }), m.onfinish = () => {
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
function oe(n, t, a, r) {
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
    g = Cr(n, t)?.set ?? (h && t in n ? (O) => n[t] = O : void 0);
  }
  var _, x = !1;
  o ? [_, x] = lv(() => (
    /** @type {V} */
    n[t]
  )) : _ = /** @type {V} */
  n[t], _ === void 0 && r !== void 0 && (_ = d(), g && (If(), g(_)));
  var b;
  if (b = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & Kf) === 0)
    return b;
  if (g) {
    var m = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, D) {
        return arguments.length > 0 ? ((!D || m || x) && g(D ? b() : O), O) : b();
      })
    );
  }
  var y = !1, M = ((a & Yf) !== 0 ? mo : xo)(() => (y = !1, b()));
  o && e(M);
  var T = (
    /** @type {Effect} */
    Kt
  );
  return (
    /** @type {() => V} */
    (function(O, D) {
      if (arguments.length > 0) {
        const E = D ? e(M) : o ? Ht(O) : O;
        return p(M, E), y = !0, i !== void 0 && (i = E), O;
      }
      return xr && y || (T.f & xa) !== 0 ? M.v : e(M);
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
  for (let _ = 0; _ <= u; _++) {
    const x = _ / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const g = [], h = (_, x, b, m) => {
    let y = Math.atan2(_, -x);
    y < 0 && (y += Math.PI * 2);
    let M = Math.atan2(m, b);
    M < 0 && (M += Math.PI * 2);
    const T = Pn(gc(M, a), 3);
    g.push(`rgba(255, 255, 255, ${T}) ${Pn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [_, x, b] of bh)
    for (let m = 0; m <= u; m++) {
      const [y, M] = d[b ? u - m : m];
      h(_ * (i + y), x * (c + M), _ * y ** (r - 1), -x * M ** (r - 1));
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
  const r = n / 2, s = t / 2, o = Kn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, _) => kh(h - r, _ - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const _ = 1 - h / d, x = Math.asin(Kn(_ * _, 0, 1)), b = Math.asin(Kn(Math.sin(x) / c, 0, 1));
    g[h] = Math.tan(x - b) * i;
  }
  return (h, _) => {
    const x = Math.max(-u(h, _), xh);
    if (x >= i) return null;
    const b = g[Math.round(x / i * d)];
    if (b === 0) return null;
    const m = 0.75, y = u(h + m, _) - u(h - m, _), M = u(h, _ + m) - u(h, _ - m), T = Math.hypot(y, M);
    if (T === 0) return null;
    const O = -b / T;
    return { dx: y * O, dy: M * O };
  };
}
function Mh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let _ = 0;
  for (let b = 0; b < o; b++)
    for (let m = 0; m < s; m++) {
      const y = r((m + 0.5) / a, (b + 0.5) / a);
      if (!y) continue;
      const M = b * s + m;
      g[M] = y.dx, h[M] = y.dy;
      const T = Math.hypot(y.dx, y.dy);
      T > _ && (_ = T);
    }
  const x = _ > 0 ? 127 / _ : 0;
  for (let b = 0; b < d; b++) {
    const m = b * 4;
    u[m] = 128 + Kn(Math.round(g[b] * x), -127, 127), u[m + 1] = 128 + Kn(Math.round(h[b] * x), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: _ * 2 };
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
  function _() {
    const D = getComputedStyle(n), E = D.borderTopLeftRadius, z = Number.parseFloat(D.getPropertyValue("--glass-roundness"));
    return {
      ...Oa,
      shapeRadius: E.endsWith("px") ? Number.parseFloat(E) : Oa.shapeRadius,
      shapeRoundness: z ? 2 ** z : Oa.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", yh(r, s, _()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const D = _(), E = Mh(r, s, o, Sh(r, s, D)), z = D.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Pl(E.scale * (1 + z), Rl[0], "r") + Pl(E.scale, Rl[1], "g") + Pl(E.scale * (1 - z), Rl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const H = getComputedStyle(n).backdropFilter.includes("url(");
    H || (d = "", h()), n.classList.toggle("bends", H), u = c.map((F) => Oa[F]).join(" ");
  }
  function m() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([D]) => {
    const E = D.borderBoxSize?.[0], z = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(D.contentRect.width), h: Math.round(D.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, x(), m());
  });
  y.observe(n);
  let M = null;
  function T() {
    M?.removeEventListener("change", T), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", T), m();
  }
  T();
  const O = mh(() => {
    x(), c.map((D) => Oa[D]).join(" ") !== u ? m() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), y.disconnect(), M.removeEventListener("change", T), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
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
      w(u, d);
    }, c = (u) => {
      var d = Oh();
      w(u, d);
    };
    W(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  I(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), J("click", s, () => p(a, Ni(e(a) === "dark" ? "light" : "dark"), !0)), w(n, s), It();
}
Bt(["click"]);
var Ch = /* @__PURE__ */ S('<h1 class="svelte-1i8pk67"> </h1>'), Nh = /* @__PURE__ */ S('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ro(n, t) {
  Nt(t, !0);
  let a = oe(t, "title", 3, "Add photos"), r = oe(t, "children", 3, void 0), s = oe(t, "wide", 3, !1), o = oe(t, "height", 15, 0);
  var l = Nh();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var _ = (y) => {
      var M = aa(), T = qe(M);
      Ao(T, r), w(y, M);
    }, x = (y) => {
      var M = Ch(), T = f(M);
      I(() => L(T, a())), w(y, M);
    };
    W(h, (y) => {
      r() ? y(_) : y(x, -1);
    });
  }
  var b = v(g, 2), m = f(b);
  si(m, {}), On(c, (y) => Ln?.(y)), Ks(() => jr(c, "clientHeight", o)), I(() => i = Ke(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), J("click", d, () => location.assign("/")), w(n, l), It();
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
  let a = oe(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ U(() => t.devices.filter((g) => !g.here)), o = /* @__PURE__ */ U(() => [
    ...t.devices.filter((g) => g.here),
    ...e(s)
  ]), l = (g) => new Date(g * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = aa(), c = qe(i);
  {
    var u = (g) => {
      var h = rg(), _ = qe(h);
      yt(_, 21, () => e(o), (m) => m.id, (m, y) => {
        var M = ng(), T = f(M), O = f(T), D = v(O), E = f(D), z = v(T, 2);
        {
          var H = (F) => {
            var N = tg();
            I(() => {
              N.disabled = a(), ve(N, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), J("click", N, () => t.onend(e(y))), w(F, N);
          };
          W(z, (F) => {
            e(y).here || F(H);
          });
        }
        I(
          (F, N) => {
            L(O, `${(e(y).device || "Unknown device") ?? ""} `), L(E, `${F ?? ""} · signed in ${N ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${$h(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), w(m, M);
      });
      var x = v(_, 2);
      {
        var b = (m) => {
          var y = ag(), M = f(y);
          I(() => {
            y.disabled = a(), L(M, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), J("click", y, function(...T) {
            t.onendall?.apply(this, T);
          }), w(m, y);
        };
        W(x, (m) => {
          e(s).length > 1 && m(b);
        });
      }
      w(g, h);
    }, d = (g) => {
      var h = sg();
      w(g, h);
    };
    W(c, (g) => {
      t.devices.length ? g(u) : g(d, -1);
    });
  }
  w(n, i), It();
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
  let a = oe(t, "account", 3, null), r = oe(t, "busy", 3, !1), s = oe(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ Q(Ht(o?.name ?? "")), i = /* @__PURE__ */ Q(Ht(o?.people.filter((Z) => t.people.some((be) => be.id === Z)) ?? [])), c = /* @__PURE__ */ Q(Ht(o?.unsure ?? !1)), u = /* @__PURE__ */ Q(Ht(o ? "" : bc())), d = /* @__PURE__ */ Q(
    null
    // how many photographs that is: `{sure, all}`
  );
  const g = /* @__PURE__ */ U(() => e(i).join(",")), h = /* @__PURE__ */ U(() => e(u) !== "" && e(u).length < t.shortest), _ = /* @__PURE__ */ U(() => er(e(l)) && e(i).length && !e(h) && (o || e(u))), x = (Z) => `${ft(Z)} ${Z === 1 ? "photo" : "photos"}`;
  Tt(() => {
    const Z = e(g);
    if (p(d, null), !Z) return;
    let be = !0;
    return qt.accountPhotos(Z).then(
      (fe) => be && p(d, fe),
      () => {
      }
      // the number is only not shown
    ), () => be = !1;
  });
  const b = (Z) => p(
    i,
    e(i).includes(Z) ? e(i).filter((be) => be !== Z) : [...e(i), Z],
    !0
  );
  function m(Z) {
    Z.preventDefault(), !(!e(_) || r()) && t.onsave({
      ...o && { id: o.id },
      name: er(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var y = vg(), M = f(y), T = v(f(M), 2);
  hl(T, !o);
  var O = v(M, 2), D = v(f(O), 2);
  yt(D, 21, () => t.people, (Z) => Z.id, (Z, be) => {
    const fe = /* @__PURE__ */ U(() => e(i).includes(e(be).id));
    var we = ug();
    let Ge;
    var Ve = f(we), Le = v(Ve), Re = f(Le);
    I(
      (et) => {
        ve(we, "aria-pressed", e(fe)), Ge = Ke(we, 1, "svelte-1wjmhws", null, Ge, { on: e(fe) }), L(Ve, e(be).name), L(Re, et);
      },
      [
        () => ft(e(c) ? e(be).all : e(be).sure)
      ]
    ), J("click", we, () => b(e(be).id)), w(Z, we);
  });
  var E = v(D, 2), z = f(E), H = v(z, 2), F = f(H), N = v(E, 2), R = f(N);
  {
    var P = (Z) => {
      var be = dn("Choose one or more people. A photo is shown if any of them is in it.");
      w(Z, be);
    }, B = (Z) => {
      var be = dg(), fe = qe(be), we = v(fe);
      I(
        (Ge) => {
          L(fe, `They will see ${Ge ?? ""}. `), ve(we, "href", `/?person=${e(g) ?? ""}`);
        },
        [
          () => x(e(c) ? e(d).all : e(d).sure)
        ]
      ), w(Z, be);
    }, j = (Z) => {
      var be = dn(" ");
      w(Z, be);
    };
    W(R, (Z) => {
      e(i).length ? e(d) ? Z(B, 1) : Z(j, -1) : Z(P);
    });
  }
  var ee = v(O, 2), ae = f(ee), X = f(ae), ne = v(ae, 2), de = f(ne), K = v(de, 2), Y = v(ee, 2);
  let $;
  var V = f(Y), he = v(Y, 2);
  {
    var me = (Z) => {
      var be = fg(), fe = f(be);
      I(() => L(fe, s())), w(Z, be);
    };
    W(he, (Z) => {
      s() && Z(me);
    });
  }
  var ce = v(he, 2), ue = f(ce), _e = f(ue), Ce = v(ue, 2);
  I(
    (Z) => {
      L(F, `Include matches that are less sure${Z ?? ""} `), L(X, o ? "New password" : "Password"), ve(de, "placeholder", o ? "Unchanged" : ""), $ = Ke(Y, 1, "svelte-1wjmhws", null, $, { failed: e(h) }), L(V, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), ue.disabled = !e(_) || r(), L(_e, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Pt("submit", y, m), ms(T, () => e(l), (Z) => p(l, Z)), ih(z, () => e(c), (Z) => p(c, Z)), ms(de, () => e(u), (Z) => p(u, Z)), J("click", K, () => p(u, bc(), !0)), J("click", Ce, function(...Z) {
    t.oncancel?.apply(this, Z);
  }), w(n, y), It();
}
Bt(["click"]);
var hg = /* @__PURE__ */ S('<p class="ended svelte-9lrgvc"> </p>'), gg = /* @__PURE__ */ S('<div role="status"><!></div>'), pg = /* @__PURE__ */ S('<p class="failed svelte-9lrgvc" role="alert"> </p>'), mg = /* @__PURE__ */ S('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To see what they see, press View beside their name. There is no need to sign in as them, which would remove the photos kept on this device.</p></section>'), _g = /* @__PURE__ */ S('<p class="svelte-9lrgvc">Loading…</p>'), wg = /* @__PURE__ */ S('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), bg = /* @__PURE__ */ S("<button>New account</button>"), yg = /* @__PURE__ */ S('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!>', 1), kg = /* @__PURE__ */ S('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>View</button> <button>Change</button> <button>Remove</button></div> <!> <!>', 1), xg = /* @__PURE__ */ S('<li class="svelte-9lrgvc"><!></li>'), Sg = /* @__PURE__ */ S(
  `<!> <ul class="svelte-9lrgvc"><li class="svelte-9lrgvc"><div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc">You</strong><span class="svelte-9lrgvc">All your photos</span></div></div> <!> <!></li> <!></ul> <p class="after svelte-9lrgvc">A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.</p>`,
  1
), Mg = /* @__PURE__ */ S('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Eg(n, t) {
  Nt(t, !0);
  const a = (P, B = Jt) => {
    var j = gg(), ee = f(j);
    {
      var ae = (X) => {
        var ne = hg(), de = f(ne);
        I(() => L(de, e(u).said)), w(X, ne);
      };
      W(ee, (X) => {
        e(u)?.id === B() && X(ae);
      });
    }
    w(P, j);
  };
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(""), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(null);
  const d = (P) => `${ft(P)} ${P === 1 ? "photo" : "photos"}`, g = location.origin;
  kn(async () => {
    try {
      p(r, await qt.accounts());
    } catch (P) {
      p(s, kc(P, 0), !0);
    }
  });
  async function h(P) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      return p(r, await qt.account(P)), !0;
    } catch (B) {
      return p(s, kc(B, e(r).shortest), !0), !1;
    } finally {
      p(o, !1);
    }
  }
  async function _(P) {
    await h({ action: "save", ...P }) && (p(l, null), p(c, !1), p(i, P.password ? { name: P.name, password: P.password } : null), scrollTo(0, 0));
  }
  function x(P) {
    p(s, ""), p(u, null), p(i, null), p(l, P, !0);
  }
  async function b(P) {
    confirm(`Remove ${P.name}? They are signed out and their password stops working.`) && (p(i, null), p(u, null), await h({ action: "remove", id: P.id }));
  }
  async function m(P, B) {
    if (p(u, null), !await h({
      action: "sign-out",
      ...B ? { session: B.id } : P && { id: P.id }
    })) return;
    const j = B ? B.device || "The device" : P ? `${P.name}, on every device,` : "Every other device", ee = P ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    p(u, { id: P?.id ?? "", said: `${j} is signed out. ${ee}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(eg(g, e(i).password)), p(c, !0);
    } catch {
      p(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var M = Mg(), T = qe(M);
  Ro(T, { title: "Accounts" });
  var O = v(T, 2), D = f(O);
  {
    var E = (P) => {
      var B = pg(), j = f(B);
      I(() => L(j, e(s))), w(P, B);
    };
    W(D, (P) => {
      e(s) && !e(l) && P(E);
    });
  }
  var z = v(D, 2);
  {
    var H = (P) => {
      var B = mg(), j = f(B), ee = f(j), ae = v(j, 4), X = v(f(ae), 2), ne = f(X), de = v(X, 4), K = f(de), Y = v(ae, 2), $ = f(Y), V = f($), he = v($, 2);
      I(() => {
        L(ee, `${e(i).name ?? ""} can sign in now`), L(ne, g), L(K, e(i).password), L(V, e(c) ? "Copied" : "Copy both");
      }), J("click", $, y), J("click", he, () => p(i, null)), w(P, B);
    };
    W(z, (P) => {
      e(i) && P(H);
    });
  }
  var F = v(z, 2);
  {
    var N = (P) => {
      var B = aa(), j = qe(B);
      {
        var ee = (ae) => {
          var X = _g();
          w(ae, X);
        };
        W(j, (ae) => {
          e(s) || ae(ee);
        });
      }
      w(P, B);
    }, R = (P) => {
      var B = Sg(), j = qe(B);
      {
        var ee = ($) => {
          var V = wg();
          w($, V);
        }, ae = ($) => {
          var V = yg(), he = qe(V), me = v(f(he), 2);
          {
            var ce = (Ce) => {
              var Z = bg();
              J("click", Z, () => x("new")), w(Ce, Z);
            };
            W(me, (Ce) => {
              e(l) !== "new" && Ce(ce);
            });
          }
          var ue = v(he, 4);
          {
            var _e = (Ce) => {
              Ec(Ce, {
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
                onsave: _,
                oncancel: () => p(l, null)
              });
            };
            W(ue, (Ce) => {
              e(l) === "new" && Ce(_e);
            });
          }
          w($, V);
        };
        W(j, ($) => {
          e(r).people.length ? $(ae, -1) : $(ee);
        });
      }
      var X = v(j, 2), ne = f(X), de = v(f(ne), 2);
      xc(de, {
        get devices() {
          return e(r).devices;
        },
        get busy() {
          return e(o);
        },
        onend: ($) => m(null, $),
        onendall: () => m(null, null)
      });
      var K = v(de, 2);
      a(K, () => "");
      var Y = v(ne, 2);
      yt(Y, 17, () => e(r).accounts, ($) => $.id, ($, V) => {
        var he = xg(), me = f(he);
        {
          var ce = (_e) => {
            Ec(_e, {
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
              onsave: _,
              oncancel: () => p(l, null)
            });
          }, ue = (_e) => {
            var Ce = kg(), Z = qe(Ce), be = f(Z), fe = f(be), we = f(fe), Ge = v(fe, 2), Ve = f(Ge), Le = v(be, 2), Re = v(Le, 2), et = v(Re, 2), Ee = v(Z, 2);
            xc(Ee, {
              get devices() {
                return e(V).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (nt) => m(e(V), nt),
              onendall: () => m(e(V), null)
            });
            var Xe = v(Ee, 2);
            a(Xe, () => e(V).id), I(
              (nt, gt) => {
                L(we, e(V).name), L(Ve, `${nt ?? ""} · ${gt ?? ""}`), Re.disabled = e(o), et.disabled = e(o);
              },
              [
                () => Qh(e(V).people, e(r).people) || "Nobody who is still named",
                () => d(e(V).photos)
              ]
            ), J("click", Le, () => location.assign(`/as/${e(V).id}/`)), J("click", Re, () => x(e(V).id)), J("click", et, () => b(e(V))), w(_e, Ce);
          };
          W(me, (_e) => {
            e(l) === e(V).id ? _e(ce) : _e(ue, -1);
          });
        }
        w($, he);
      }), w(P, B);
    };
    W(F, (P) => {
      e(r) === null ? P(N) : P(R, -1);
    });
  }
  w(n, M), It();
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
  let a = oe(t, "title", 3, ""), r = oe(t, "middle", 3, !1);
  var s = Bg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Fg(), g = f(d);
      I(() => L(g, a())), w(u, d);
    };
    W(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  Ao(c, () => t.children), On(s, (u) => Ln?.(u)), I(() => o = Ke(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), w(n, s);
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
    I(
      (d) => {
        ve(c, "title", t.batch.source), L(u, d);
      },
      [() => _l(t.batch.source)]
    ), w(i, c);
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
        var _ = (H) => {
          var F = qg();
          w(H, F);
        }, x = (H) => {
          var F = Ug();
          w(H, F);
        };
        W(h, (H) => {
          e(r).complete ? H(_) : H(x, -1);
        });
      }
      var b = v(d, 2);
      {
        var m = (H) => {
          var F = Wg(), N = v(qe(F), 2), R = v(f(N));
          a(R), w(H, F);
        }, y = (H) => {
          var F = Yg(), N = v(qe(F), 2), R = f(N);
          a(R), w(H, F);
        }, M = (H) => {
          var F = Vg(), N = v(qe(F), 2), R = f(N), P = v(R);
          a(P);
          var B = v(P), j = v(N, 2), ee = f(j);
          yt(ee, 17, () => e(r).problems, (ne) => ne.name + ne.why, (ne, de) => {
            var K = Kg(), Y = f(K), $ = f(Y), V = v(Y, 2), he = f(V);
            I(() => {
              L($, e(de).name), L(he, e(de).why);
            }), w(ne, K);
          });
          var ae = v(ee, 2);
          {
            var X = (ne) => {
              var de = Gg(), K = f(de);
              I((Y) => L(K, `and ${Y ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), w(ne, de);
            };
            W(ae, (ne) => {
              e(r).problem_count > e(r).problems.length && ne(X);
            });
          }
          I(
            (ne) => {
              L(R, `${ne ?? ""} in `), L(B, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ui(e(r).problem_count, "file")]
          ), w(H, F);
        };
        W(b, (H) => {
          e(r).complete ? H(m) : e(r).checked ? H(M, -1) : H(y, 1);
        });
      }
      var T = v(b, 2);
      yt(T, 21, () => e(l), ([H, F]) => H, (H, F) => {
        var N = /* @__PURE__ */ U(() => ds(e(F), 2));
        let R = () => e(N)[0], P = () => e(N)[1];
        var B = Xg(), j = f(B), ee = f(j), ae = v(j), X = f(ae);
        I(() => {
          L(ee, R()), L(X, P());
        }), w(H, B);
      });
      var O = v(T, 2), D = f(O), E = v(D, 2), z = f(E);
      I(() => {
        g = Ke(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), L(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), J("click", D, function(...H) {
        t.onread?.apply(this, H);
      }), J("click", E, () => {
        t.onread(), location.assign("/");
      }), w(i, u);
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
      const g = [...a.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], _ = h ? ao(h) : [];
      i = _.find((x) => x.dataset.current === "true") ?? _[0];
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
  let a = oe(t, "items", 19, () => []), r = oe(t, "onclose", 3, () => {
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
  yt(c, 21, a, (d) => d.label, (d, g) => {
    var h = ep(), _ = f(h), x = f(_);
    I(() => L(x, e(g).label)), J("click", h, () => i(e(g))), w(d, h);
  }), Bn(c, (d) => p(s, d), () => e(s)), On(c, (d) => Ln?.(d)), I(() => u = Zt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", c, function(...d) {
    wl?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), Sa(1, c, () => al, () => ({ duration: 140 })), Sa(2, c, () => al, () => ({ duration: 90 })), w(n, c), It();
}
Bt(["keydown", "contextmenu", "click"]);
var np = /* @__PURE__ */ S('<button class="menu svelte-boz1c"> </button>'), ap = /* @__PURE__ */ S('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function zl(n, t) {
  Nt(t, !0);
  let a = oe(t, "no", 3, "Keep reviewing"), r = oe(t, "lasting", 3, !1), s = /* @__PURE__ */ Q(void 0);
  Tt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = ap(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  Ao(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (m) => {
      var y = np(), M = f(y);
      I(() => L(M, a())), J("click", y, function(...T) {
        t.onno?.apply(this, T);
      }), w(m, y);
    };
    W(g, (m) => {
      a() && m(h);
    });
  }
  var _ = v(g, 2);
  let x;
  var b = f(_);
  On(o, (m) => Ln?.(m)), Bn(o, (m) => p(s, m), () => e(s)), I(() => {
    ve(o, "aria-label", t.title), L(c, t.title), x = Ke(_, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), L(b, t.yes);
  }), Pt("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), J("click", o, (m) => m.target === e(s) && t.onno()), J("keydown", o, (m) => m.stopPropagation()), J("click", _, function(...m) {
    t.onyes?.apply(this, m);
  }), w(n, o), It();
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
      const h = ts(s, t), _ = ts([...s, g], t);
      s.length && _ < es && es / _ > h / es && o(), s.push(g), ts(s, t) <= es && o();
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
  const _ = [], x = [];
  let b = 0;
  t.forEach((y, M) => {
    M && (b += Cd(t[M - 1], y));
    const T = Math.round(b);
    if (Cs(y) && (b += Wo), y.items.forEach((O, D) => {
      D && (b += Ps);
      const E = Math.round(b);
      b += Od(O) * l, _.push({ index: O.index, twin: O.twin, x: E, y: g, w: Math.round(b) - E, h: i });
    }), Cs(y)) {
      b += Wo;
      const { g: O, size: D } = y.unit, E = s ? r : Math.round(b) - T;
      x.push({ g: O, size: D, x: T, w: E, h: g + i + h, label: u, last: d });
    }
  });
  const m = g + i + (c ? h : 0);
  return n.push({ top: a, height: m, tiles: _, panels: x }), a + m + (c ? d ? fi : 0 : Ps);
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
    const t = Uint8Array.from(atob(n), (P) => P.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), _ = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, b = 0;
    const m = (P, B, j) => {
      const ee = [];
      for (let ae = 0; ae < B; ae++)
        for (let X = ae ? 0 : 1; X * B < P * (B - ae); X++) {
          const ne = t[x + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ee.push((ne / 7.5 - 1) * j);
        }
      return ee;
    }, y = m(h, _, i), M = m(3, 3, u * 1.25), T = m(3, 3, d * 1.25), O = h / _, D = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), E = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = D, z.height = E;
    const H = z.getContext("2d", { willReadFrequently: !0 }), F = H.createImageData(D, E), N = [], R = [];
    for (let P = 0, B = 0; P < E; P++)
      for (let j = 0; j < D; j++, B += 4) {
        let ee = s, ae = o, X = l;
        for (let Y = 0; Y < h; Y++) N[Y] = Math.cos(Math.PI / D * (j + 0.5) * Y);
        for (let Y = 0; Y < _; Y++) R[Y] = Math.cos(Math.PI / E * (P + 0.5) * Y);
        for (let Y = 0, $ = 0; Y < _; Y++)
          for (let V = Y ? 0 : 1; V * _ < h * (_ - Y); V++, $++)
            ee += y[$] * N[V] * R[Y] * 2;
        for (let Y = 0, $ = 0; Y < 3; Y++)
          for (let V = Y ? 0 : 1; V < 3 - Y; V++, $++) {
            const he = N[V] * R[Y] * 2;
            ae += M[$] * he, X += T[$] * he;
          }
        const ne = ee - 2 / 3 * ae, de = (3 * ee - ne + X) / 2, K = de - X;
        F.data[B] = Math.max(0, Math.min(255, Math.round(255 * de))), F.data[B + 1] = Math.max(0, Math.min(255, Math.round(255 * K))), F.data[B + 2] = Math.max(0, Math.min(255, Math.round(255 * ne))), F.data[B + 3] = 255;
      }
    return H.putImageData(F, 0, 0), z.toDataURL();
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
  yt(c, 20, () => e(a), (_) => _, (_, x) => {
    var b = dp();
    let m;
    var y = f(b);
    I(
      (M) => {
        m = Ke(b, 1, "svelte-1q5l86f", null, m, M), L(y, x);
      },
      [
        () => ({ best: x === "Best", hint: x === nl(t.shot) })
      ]
    ), w(_, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (_) => {
      var x = dn("Discard");
      w(_, x);
    }, h = (_) => {
      var x = fp(), b = qe(x), m = f(b);
      I(() => L(m, t.shot.old ? "Turned down before" : "Discarded")), w(_, x);
    };
    W(d, (_) => {
      t.kept ? _(g) : _(h, -1);
    });
  }
  I(
    (_, x) => {
      s = Ke(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Zt(r, "", o, _), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", x), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  ), J("contextmenu", r, function(..._) {
    t.onmenu?.apply(this, _);
  }), J("click", l, function(..._) {
    t.onopen?.apply(this, _);
  }), J("click", u, function(..._) {
    t.onflip?.apply(this, _);
  }), w(n, r), It();
}
Bt(["contextmenu", "click"]);
var gp = /* @__PURE__ */ S('<span class="hint svelte-nogjv9"> </span>'), pp = /* @__PURE__ */ S('<img alt="" decoding="sync" draggable="false"/>'), mp = /* @__PURE__ */ S('<figcaption class="svelte-nogjv9">New</figcaption>'), _p = /* @__PURE__ */ S('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), wp = /* @__PURE__ */ S('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), bp = /* @__PURE__ */ S('<span class="best svelte-nogjv9">Best</span> ', 1), yp = /* @__PURE__ */ S('<span class="which svelte-nogjv9"><!> alike</span>'), kp = /* @__PURE__ */ S('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), xp = /* @__PURE__ */ S('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Sp(n, t) {
  Nt(t, !0);
  const a = 15, r = /* @__PURE__ */ U(() => t.members[t.index]), s = /* @__PURE__ */ U(() => e(r).twin ?? t.group.find((fe) => fe.twin)?.twin), o = /* @__PURE__ */ U(() => {
    const fe = t.members.findIndex((Le) => Le.g === e(r).g), we = t.members.filter((Le) => Le.g === e(r).g).length, Ge = we > a ? t.index : fe + Math.floor((we - 1) / 2), Ve = Math.max(0, Math.min(Ge - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(Ve, Ve + a).map((Le, Re) => ({ item: Le, at: Ve + Re }));
  }), l = /* @__PURE__ */ U(() => t.members.map((fe, we) => ({ item: fe, at: we })).filter(({ item: fe, at: we }) => Math.abs(we - t.index) < 2 || fe.g === e(r).g && Math.abs(we - t.index) < 12));
  let i = /* @__PURE__ */ Q(0), c = /* @__PURE__ */ Q(0);
  function u(fe) {
    if (!fe.w || !fe.h) return { w: e(i), h: e(c) };
    const we = Math.min(e(i) / fe.w, e(c) / fe.h);
    return { w: Math.round(fe.w * we), h: Math.round(fe.h * we) };
  }
  let d = /* @__PURE__ */ Q(null);
  Tt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ Q(null);
  Tt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = xp(), _ = f(h), x = f(_), b = f(x), m = v(x, 2), y = f(m), M = v(m, 2);
  {
    var T = (fe) => {
      var we = gp(), Ge = f(we);
      I((Ve) => L(Ge, Ve), [() => nl(e(r))]), w(fe, we);
    }, O = /* @__PURE__ */ U(() => nl(e(r)));
    W(M, (fe) => {
      e(O) && fe(T);
    });
  }
  var D = v(M, 4), E = f(D), z = v(D, 2);
  On(z, (fe) => Ln?.(fe));
  var H = v(_, 2), F = f(H);
  On(F, (fe) => Ln?.(fe));
  var N = v(F, 2);
  let R;
  var P = f(N);
  yt(P, 21, () => e(l), ({ item: fe, at: we }) => fe.s, (fe, we) => {
    let Ge = () => e(we).item, Ve = () => e(we).at;
    const Le = /* @__PURE__ */ U(() => u(Ge()));
    var Re = pp();
    let et, Ee;
    I(
      (Xe, nt) => {
        ve(Re, "src", Xe), et = Ke(Re, 1, "svelte-nogjv9", null, et, { now: Ve() === t.index }), Ee = Zt(Re, "", Ee, nt);
      },
      [
        () => Ig(Ge()),
        () => ({
          width: `${e(Le).w ?? ""}px`,
          height: `${e(Le).h ?? ""}px`,
          "background-image": `url(${ii(Ge()) ?? ""})`
        })
      ]
    ), w(fe, Re);
  });
  var B = v(P, 2);
  {
    var j = (fe) => {
      var we = mp();
      w(fe, we);
    };
    W(B, (fe) => {
      e(s) && fe(j);
    });
  }
  var ee = v(N, 2);
  {
    var ae = (fe) => {
      const we = /* @__PURE__ */ U(() => u(e(s)));
      var Ge = _p(), Ve = f(Ge), Le = f(Ve);
      let Re;
      var et = v(Ve, 2), Ee = f(et);
      I(
        (Xe) => {
          ve(Le, "src", `/d/${e(s).s ?? ""}.webp?now`), Re = Zt(Le, "", Re, {
            width: `${e(we).w ?? ""}px`,
            height: `${e(we).h ?? ""}px`
          }), L(Ee, `Already in your library${Xe ?? ""}`);
        },
        [
          () => e(s).t ? `, ${ci(e(s).t.slice(0, 10))}` : ""
        ]
      ), w(fe, Ge);
    };
    W(ee, (fe) => {
      e(s) && fe(ae);
    });
  }
  var X = v(ee, 2);
  On(X, (fe) => Ln?.(fe));
  var ne = v(H, 2), de = f(ne);
  yt(de, 21, () => e(o), ({ item: fe, at: we }) => fe.s, (fe, we) => {
    let Ge = () => e(we).item, Ve = () => e(we).at;
    var Le = wp();
    let Re;
    var et = f(Le);
    I(
      (Ee) => {
        Re = Ke(Le, 1, "small svelte-nogjv9", null, Re, {
          now: Ve() === t.index,
          out: !t.kept[Ge().s],
          linked: Ve() > 0 && t.members[Ve() - 1].g === Ge().g
        }), ve(Le, "aria-label", Ge().files[0]), ve(et, "src", Ee);
      },
      [() => ii(Ge())]
    ), J("click", Le, () => t.ongo(Ve() - t.index)), w(fe, Le);
  }), Bn(de, (fe) => p(g, fe), () => e(g));
  var K = v(de, 2), Y = f(K);
  {
    var $ = (fe) => {
      var we = yp(), Ge = f(we);
      {
        var Ve = (Re) => {
          var et = bp(), Ee = v(qe(et));
          I(() => L(Ee, ` of ${t.group.length ?? ""}`)), w(Re, et);
        }, Le = (Re) => {
          var et = dn();
          I((Ee) => L(et, `${Ee ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), w(Re, et);
        };
        W(Ge, (Re) => {
          t.best ? Re(Ve) : Re(Le, -1);
        });
      }
      w(fe, we);
    };
    W(Y, (fe) => {
      t.group.length > 1 && fe($);
    });
  }
  var V = v(Y, 2);
  let he;
  var me = f(V), ce = v(V, 2), ue = f(ce), _e = v(ue), Ce = f(_e), Z = v(ce, 2);
  {
    var be = (fe) => {
      var we = kp();
      J("click", we, function(...Ge) {
        t.onbest?.apply(this, Ge);
      }), w(fe, we);
    };
    W(Z, (fe) => {
      t.group.length > 1 && fe(be);
    });
  }
  On(K, (fe) => Ln?.(fe)), Bn(h, (fe) => p(d, fe), () => e(d)), I(
    (fe, we, Ge, Ve) => {
      ve(h, "aria-label", e(r).files[0]), L(b, fe), L(y, `${we ?? ""}${Ge ?? ""} · ${Ve ?? ""}`), L(E, `${t.index + 1} of ${t.members.length ?? ""}`), F.disabled = t.index === 0, R = Ke(N, 1, "svelte-nogjv9", null, R, { out: !t.kept[e(r).s] }), X.disabled = t.index === t.members.length - 1, he = Ke(V, 1, "state svelte-nogjv9", null, he, { gone: !t.kept[e(r).s] }), L(me, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(ue, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Ce, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ci(zd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Qn(e(r).bytes)
    ]
  ), Pt("cancel", h, (fe) => {
    fe.preventDefault(), t.onclose();
  }), Pt("wheel", h, (fe) => fe.preventDefault()), J("click", z, function(...fe) {
    t.onclose?.apply(this, fe);
  }), J("click", F, () => t.ongo(-1)), jr(P, "clientWidth", (fe) => p(i, fe)), jr(P, "clientHeight", (fe) => p(c, fe)), J("click", X, () => t.ongo(1)), J("click", ce, function(...fe) {
    t.onflip?.apply(this, fe);
  }), w(n, h), It();
}
Bt(["click"]);
var Mp = /* @__PURE__ */ S('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Ep = /* @__PURE__ */ S('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Tp = /* @__PURE__ */ S('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Ap = /* @__PURE__ */ S("<div><!></div>"), Rp = /* @__PURE__ */ S('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Pp = /* @__PURE__ */ S('<div class="row svelte-1bn1j5r"><!> <!></div>'), zp = /* @__PURE__ */ S('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Op = /* @__PURE__ */ S('<p class="empty svelte-1bn1j5r"> </p>'), Lp = /* @__PURE__ */ S('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Cp = /* @__PURE__ */ S('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), zc = /* @__PURE__ */ S("<li> </li>"), Np = /* @__PURE__ */ S('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Ip = /* @__PURE__ */ S("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Dp = /* @__PURE__ */ S('<kbd class="svelte-1bn1j5r"> </kbd>'), jp = /* @__PURE__ */ S('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Fp = /* @__PURE__ */ S('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Bp = /* @__PURE__ */ S('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Hp(n, t) {
  Nt(t, !0);
  let a = oe(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Q([]), o = /* @__PURE__ */ Q(Ht({})), l = /* @__PURE__ */ Q(!1), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q("all"), u = /* @__PURE__ */ Q([]), d = /* @__PURE__ */ Q(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ Q(
    !1
    // drawn round it once a key has been used
  ), h = !1, _ = /* @__PURE__ */ Q(!1), x = /* @__PURE__ */ Q(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ Q([]), m = /* @__PURE__ */ Q(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ Q(0), M = /* @__PURE__ */ Q(0), T = /* @__PURE__ */ Q(800), O = /* @__PURE__ */ Q(56);
  const D = /* @__PURE__ */ U(() => Nd(e(s))), E = /* @__PURE__ */ U(() => new Set([...e(D).values()].filter((le) => le.length > 1).map((le) => Ol(le).s))), z = /* @__PURE__ */ U(() => op(e(u), e(y))), H = /* @__PURE__ */ U(() => e(z).rows.filter((le) => le.top + le.height > e(M) - r && le.top < e(M) + e(T) + r)), F = /* @__PURE__ */ U(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const re of e(s))
      e(o)[re.s] ? (le.keeping += 1, le.bytes += re.bytes, re.k === "video" && (le.videos += 1)) : re.old || (le.discarding += 1);
    return le;
  }), N = /* @__PURE__ */ U(() => di(e(F).keeping - e(F).videos, e(F).videos)), R = /* @__PURE__ */ U(() => Object.keys(Yo).map((le) => [
    le,
    e(s).reduce((re, Ae) => re + (Yo[le].has(Ae, e(D), e(o)) ? 1 : 0), 0)
  ]));
  async function P() {
    try {
      p(s, cp((await Pa.shots()).shots)), p(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? p(u, Pc(e(c), e(s), e(o))) : await ae(j.view ?? e(c)), p(l, !0);
    } catch (le) {
      p(i, le.message, !0);
    }
  }
  const B = "photos.import.places";
  let j = {};
  const ee = () => {
    e(l) && (j = {
      ...j,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(B, JSON.stringify(j)));
  };
  kn(() => {
    const le = JSON.parse(sessionStorage.getItem(B) ?? "{}");
    le.of === t.batch.created_at && (j = le), P();
  });
  async function ae(le) {
    ee();
    const re = le === e(c) && e(l) ? 0 : j[le] ?? 0;
    p(c, le, !0), p(u, Pc(le, e(s), e(o), e(D))), p(d, 0), p(g, h = !1, !0), await Sr(), scrollTo(0, re);
  }
  let X = Promise.resolve();
  function ne(le) {
    for (const [re, Ae] of le) e(o)[re] = Ae;
    X = X.then(async () => {
      try {
        for (const re of [!0, !1]) {
          const Ae = le.filter((je) => je[1] === re).map((je) => je[0]);
          Ae.length && await Pa.choose(re ? "keep" : "discard", Ae);
        }
        p(i, "");
      } catch (re) {
        await P(), p(i, `That was not saved. ${re.message}`);
      }
    });
  }
  function de(le) {
    const re = le.filter(([Ae, je]) => e(o)[Ae.s] !== je).map(([Ae, je]) => [Ae.s, je]);
    return re.length ? (p(b, [
      ...e(b),
      re.map(([Ae, je]) => [Ae, !je])
    ]), ne(re), !0) : !1;
  }
  function K() {
    const le = e(b).at(-1);
    if (!le) return;
    p(b, e(b).slice(0, -1)), ne(le);
    const re = e(u).findIndex((Ae) => Ae.s === le[0][0]);
    re >= 0 && me(re);
  }
  const Y = (le, re) => de(e(D).get(le).map((Ae) => [Ae, re]));
  function $(le) {
    const re = Ol(e(D).get(le));
    de(e(D).get(le).map((Ae) => [Ae, Ae === re])), e(_) && e(u).includes(re) && me(e(u).indexOf(re));
  }
  function V(le) {
    p(d, le, !0), h = p(_, !0);
  }
  function he(le) {
    const re = [
      { label: "Open", run: () => V(e(u).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => de([[le, !e(o)[le.s]]])
      }
    ];
    return e(D).get(le.g).length < 2 ? re : [
      ...re,
      {
        label: "Keep only the best alike",
        run: () => $(le.g)
      },
      { label: "Keep all alike", run: () => Y(le.g, !0) },
      { label: "Discard all alike", run: () => Y(le.g, !1) }
    ];
  }
  async function me(le) {
    p(d, Math.min(Math.max(le, 0), e(u).length - 1), !0), p(g, h = !0, !0), e(
      _
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Sr();
    const re = ce(e(d));
    if (!re) return;
    const Ae = e(O) + 30;
    re.top < scrollY ? scrollTo({ top: re.top - 12 }) : re.top + re.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: re.top + re.height + Ae - innerHeight + 90 });
  }
  const ce = (le) => e(z).rows.find((re) => re.tiles?.some((Ae) => Ae.index === le));
  function ue() {
    const le = ce(e(d)), re = le && le.top + e(O) + 30 - scrollY;
    return h && le && re + le.height > e(O) && re < innerHeight;
  }
  function _e(le) {
    if (!le.movementX && !le.movementY) return;
    const re = le.target.closest("[data-shot]");
    re && (p(d, Number(re.dataset.at), !0), h = !0, p(g, !1));
  }
  function Ce(le) {
    if (e(x) || e(m) || !e(u).length || le.altKey || le.metaKey) return;
    const re = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(u)[e(d)];
    if (le.ctrlKey) {
      if (re !== "z") return;
      K();
    } else if (re === "Escape") p(_, !1);
    else if (re === "?") p(x, "keys");
    else if (re === "u") K();
    else {
      if ((re === "Enter" || re === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Z.has(re)) {
        if (!e(_) && !ue()) me(fe());
        else if (e(_) && (re === "ArrowUp" || re === "ArrowDown"))
          me(ip(e(u), e(d), re === "ArrowDown" ? 1 : -1));
        else if (re.startsWith("Arrow")) me(lp(e(z).rows, e(d), re));
        else if (re === "Enter" || re === " ")
          p(_, !e(_)), p(g, !0);
        else if (re === "a") Y(Ae.g, !0);
        else if (re === "b") $(Ae.g);
        else if (re === "k") de([[Ae, !0]]);
        else if ((re === "x" || re === "Delete") && le.shiftKey) Y(Ae.g, !1);
        else if (re === "x" || re === "Delete") {
          const je = e(o)[Ae.s];
          de([[Ae, !je]]), je && e(_) && me(e(d) + 1);
        }
      } else return;
    }
    !e(_) && !le.ctrlKey && re.length === 1 && p(g, h, !0), le.preventDefault();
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
  function be(le) {
    const re = le.filter((Ae) => e(u)[Ae].k === "video").length;
    return di(le.length - re, re);
  }
  function fe() {
    return e(z).rows.find((re) => re.tiles?.some((Ae) => Ae.index !== void 0) && re.top >= scrollY)?.tiles.find((re) => re.index !== void 0).index ?? 0;
  }
  function we(le) {
    const re = e(D).get(le.g), Ae = re.filter((ct) => e(o)[ct.s]), je = le.size < re.length ? `${le.size} of ${re.length} alike` : `${re.length} alike`;
    return {
      several: re.length > 1,
      says: re.length > 1 ? je : "Like one you have",
      twin: re.length > 1 && re.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < re.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Ol(re),
      all: Ae.length === re.length,
      none: !Ae.length
    };
  }
  var Ge = Bp();
  Pt("keydown", pn, Ce), Pt("pagehide", pn, ee);
  var Ve = qe(Ge);
  Ro(Ve, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(le) {
      p(O, le, !0);
    },
    children: (le, re) => {
      var Ae = aa(), je = qe(Ae);
      yt(je, 17, () => e(R), ([ct, bt]) => ct, (ct, bt) => {
        var Ue = /* @__PURE__ */ U(() => ds(e(bt), 2));
        let Ie = () => e(Ue)[0], ut = () => e(Ue)[1];
        var ht = aa(), St = qe(ht);
        {
          var pt = (te) => {
            var xe = Mp();
            let Be;
            var at = f(xe), mt = v(at), _t = f(mt);
            I(
              (lt) => {
                Be = Ke(xe, 1, "menu", null, Be, { on: e(c) === Ie() }), ve(xe, "aria-pressed", e(c) === Ie()), L(at, `${Yo[Ie()].label ?? ""} `), L(_t, lt);
              },
              [() => ft(ut())]
            ), J("click", xe, () => ae(Ie())), w(te, xe);
          };
          W(St, (te) => {
            (ut() || Ie() === "all" || Ie() === e(c)) && te(pt);
          });
        }
        w(ct, ht);
      }), w(le, Ae);
    },
    $$slots: { default: !0 }
  });
  var Le = v(Ve, 2);
  let Re;
  var et = f(Le);
  let Ee;
  yt(et, 21, () => e(H), (le) => le.top, (le, re) => {
    var Ae = aa(), je = qe(Ae);
    {
      var ct = (Ue) => {
        var Ie = Pp();
        let ut;
        var ht = f(Ie);
        yt(ht, 17, () => e(re).panels, (pt) => pt.x, (pt, te) => {
          var xe = Ap();
          let Be, at;
          var mt = f(xe);
          {
            var _t = (lt) => {
              const At = /* @__PURE__ */ U(() => we(e(te)));
              var De = Tp(), vt = qe(De), Dt = f(vt), Rt = f(Dt), xt = v(Dt, 2);
              {
                var Gt = (Me) => {
                  var tt = dn();
                  I((Ye) => L(tt, Ye), [
                    () => [e(At).twin, e(At).keeping].filter(Boolean).join(", ")
                  ]), w(Me, tt);
                };
                W(xt, (Me) => {
                  e(te).w > 480 && Me(Gt);
                });
              }
              var an = v(vt, 2);
              {
                var Se = (Me) => {
                  var tt = Ep(), Ye = qe(tt), $e = v(Ye, 2), it = v($e, 2);
                  I(() => {
                    Ye.disabled = e(At).best, $e.disabled = e(At).all, it.disabled = e(At).none;
                  }), J("click", Ye, () => $(e(te).g)), J("click", $e, () => Y(e(te).g, !0)), J("click", it, () => Y(e(te).g, !1)), w(Me, tt);
                };
                W(an, (Me) => {
                  e(At).several && Me(Se);
                });
              }
              I(() => L(Rt, e(At).says)), w(lt, De);
            };
            W(mt, (lt) => {
              e(te).label && lt(_t);
            });
          }
          I(() => {
            Be = Ke(xe, 1, "panel svelte-1bn1j5r", null, Be, { first: e(te).label, last: e(te).last }), at = Zt(xe, "", at, {
              left: `${e(te).x ?? ""}px`,
              width: `${e(te).w ?? ""}px`,
              height: `${e(te).h ?? ""}px`
            });
          }), w(pt, xe);
        });
        var St = v(ht, 2);
        yt(St, 17, () => e(re).tiles, (pt) => pt.twin ? `twin ${pt.x}` : e(u)[pt.index].s, (pt, te) => {
          var xe = aa(), Be = qe(xe);
          {
            var at = (_t) => {
              var lt = Rp();
              let At;
              var De = f(lt);
              I(() => {
                At = Zt(lt, "", At, {
                  left: `${e(te).x ?? ""}px`,
                  top: `${e(te).y ?? ""}px`,
                  width: `${e(te).w ?? ""}px`,
                  height: `${e(te).h ?? ""}px`
                }), ve(De, "src", `/t/${e(te).twin.s ?? ""}.webp?now`);
              }), w(_t, lt);
            }, mt = (_t) => {
              const lt = /* @__PURE__ */ U(() => e(u)[e(te).index]);
              {
                let At = /* @__PURE__ */ U(() => e(E).has(e(lt).s)), De = /* @__PURE__ */ U(() => e(g) && e(d) === e(te).index);
                hp(_t, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e(te);
                  },
                  get kept() {
                    return e(o)[e(lt).s];
                  },
                  get best() {
                    return e(At);
                  },
                  get focused() {
                    return e(De);
                  },
                  onopen: () => V(e(te).index),
                  onflip: () => de([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (vt) => {
                    vt.preventDefault(), p(d, e(te).index, !0), p(m, { x: vt.clientX, y: vt.clientY, shot: e(lt) });
                  }
                });
              }
            };
            W(Be, (_t) => {
              e(te).twin ? _t(at) : _t(mt, -1);
            });
          }
          w(pt, xe);
        }), I(() => ut = Zt(Ie, "", ut, {
          top: `${e(re).top ?? ""}px`,
          height: `${e(re).height ?? ""}px`
        })), w(Ue, Ie);
      }, bt = (Ue) => {
        var Ie = zp();
        let ut;
        var ht = f(Ie), St = v(ht), pt = f(St);
        I(
          (te, xe) => {
            ut = Zt(Ie, "", ut, { top: `${e(re).top ?? ""}px` }), L(ht, `${te ?? ""} `), L(pt, xe);
          },
          [
            () => ci(e(re).day),
            () => be(e(re).indices)
          ]
        ), w(Ue, Ie);
      };
      W(je, (Ue) => {
        e(re).tiles ? Ue(ct) : Ue(bt, -1);
      });
    }
    w(le, Ae);
  });
  var Xe = v(et, 2);
  {
    var nt = (le) => {
      var re = Op(), Ae = f(re);
      I(() => L(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), w(le, re);
    };
    W(Xe, (le) => {
      e(l) && !e(u).length && le(nt);
    });
  }
  var gt = v(Le, 2);
  {
    var Ne = (le) => {
      var re = Cp(), Ae = f(re);
      {
        var je = (_t) => {
          var lt = Lp(), At = f(lt);
          I(() => L(At, e(i) || a())), w(_t, lt);
        };
        W(Ae, (_t) => {
          (e(i) || a()) && _t(je);
        });
      }
      var ct = v(Ae, 2), bt = f(ct);
      let Ue;
      var Ie = v(f(bt)), ut = f(Ie), ht = v(Ie, 4);
      let St;
      var pt = f(ht), te = v(bt, 2), xe = v(te, 2), Be = v(xe, 2), at = v(Be, 2), mt = f(at);
      On(ct, (_t) => Ln?.(_t)), I(
        (_t, lt, At) => {
          Ue = Zt(bt, "", Ue, _t), L(ut, lt), St = Ke(ht, 1, "svelte-1bn1j5r", null, St, { some: e(F).discarding }), L(pt, At), Be.disabled = !e(b).length, at.disabled = !e(l), L(mt, e(N) ? `Add ${e(N)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(F).keeping),
          () => ft(e(F).discarding)
        ]
      ), J("click", te, () => p(x, "cancel")), J("click", xe, () => p(x, "keys")), J("click", Be, K), J("click", at, () => p(x, "add")), w(le, re);
    };
    W(gt, (le) => {
      (e(l) || e(i)) && le(Ne);
    });
  }
  var Qe = v(gt, 2);
  {
    var pe = (le) => {
      {
        let re = /* @__PURE__ */ U(() => he(e(m).shot));
        Hi(le, {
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
    W(Qe, (le) => {
      e(m) && le(pe);
    });
  }
  var ke = v(Qe, 2);
  {
    var Pe = (le) => {
      const re = /* @__PURE__ */ U(() => e(D).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ U(() => e(E).has(e(u)[e(d)].s));
        Sp(le, {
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
            return e(Ae);
          },
          get group() {
            return e(re);
          },
          ongo: (je) => me(e(d) + je),
          onflip: () => de([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => $(e(u)[e(d)].g),
          onclose: () => p(_, !1)
        });
      }
    };
    W(ke, (le) => {
      e(_) && e(u)[e(d)] && le(Pe);
    });
  }
  var Fe = v(ke, 2);
  {
    var Ze = (le) => {
      {
        let re = /* @__PURE__ */ U(() => e(N) ? `Add ${e(N)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ U(() => e(N) ? `Add ${e(N)}` : "Finish");
        zl(le, {
          get title() {
            return e(re);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => p(x, ""),
          onyes: async () => {
            p(x, ""), await X, t.onadd();
          },
          children: (je, ct) => {
            var bt = Np(), Ue = f(bt);
            {
              var Ie = (xe) => {
                var Be = zc(), at = f(Be);
                I((mt) => L(at, `${mt ?? ""} will be copied into the library.`), [() => Qn(e(F).bytes)]), w(xe, Be);
              };
              W(Ue, (xe) => {
                e(N) && xe(Ie);
              });
            }
            var ut = v(Ue, 2);
            {
              var ht = (xe) => {
                var Be = zc(), at = f(Be);
                I((mt) => L(at, `The ${mt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(F).discarding)]), w(xe, Be);
              };
              W(ut, (xe) => {
                e(F).discarding && xe(ht);
              });
            }
            var St = v(ut, 2), pt = v(f(St)), te = f(pt);
            I(
              (xe) => {
                ve(pt, "title", t.batch.source), L(te, xe);
              },
              [() => _l(t.batch.source)]
            ), w(je, bt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ot = (le) => {
      zl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => p(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (re, Ae) => {
          var je = Ip();
          w(re, je);
        },
        $$slots: { default: !0 }
      });
    }, kt = (le) => {
      zl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => p(x, ""),
        onyes: () => p(x, ""),
        children: (re, Ae) => {
          var je = Fp(), ct = qe(je);
          yt(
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
            ([bt, Ue]) => bt,
            (bt, Ue) => {
              var Ie = /* @__PURE__ */ U(() => ds(Ue, 2));
              let ut = () => e(Ie)[0], ht = () => e(Ie)[1];
              var St = jp(), pt = qe(St);
              yt(pt, 20, () => ut().split(" "), (Be) => Be, (Be, at) => {
                var mt = Dp(), _t = f(mt);
                I(() => L(_t, at)), w(Be, mt);
              });
              var te = v(pt, 2), xe = f(te);
              I(() => L(xe, ht())), w(bt, St);
            }
          ), w(re, je);
        },
        $$slots: { default: !0 }
      });
    };
    W(Fe, (le) => {
      e(x) === "add" ? le(Ze) : e(x) === "cancel" ? le(ot, 1) : e(x) === "keys" && le(kt, 2);
    });
  }
  I(() => {
    Re = Zt(Le, "", Re, { "padding-top": `${e(O) + 30}px` }), Ee = Zt(et, "", Ee, { height: `${e(z).height ?? ""}px` });
  }), uh("y", () => e(M), (le) => p(M, le, !0)), yd("innerHeight", (le) => p(T, le, !0)), J("pointermove", et, _e), jr(et, "clientWidth", (le) => p(y, le)), w(n, Ge), It();
}
Bt(["click", "pointermove"]);
var qp = /* @__PURE__ */ S('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Up = /* @__PURE__ */ S('<div class="drive none svelte-n43wxv"> </div>'), Wp = /* @__PURE__ */ S('<p class="error svelte-n43wxv" role="alert"> </p>'), Yp = /* @__PURE__ */ S(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Kp(n, t) {
  Nt(t, !0);
  let a = oe(t, "error", 3, ""), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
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
    children: (h, _) => {
      var x = Yp(), b = v(qe(x), 2);
      yt(
        b,
        17,
        () => e(s) ?? [],
        (N) => N.path,
        (N, R) => {
          var P = qp(), B = v(f(P), 2), j = f(B), ee = f(j), ae = v(j, 2), X = f(ae), ne = v(B, 2), de = f(ne);
          I(
            (K, Y) => {
              P.disabled = !!e(l), ve(P, "title", e(R).path), L(ee, e(R).label || "Card"), L(X, `${K ?? ""} · ${Y ?? ""} on it`), L(de, e(l) === e(R).path ? "Starting…" : "Find new photos");
            },
            [
              () => _l(e(R).path, 40),
              () => Qn(e(R).used)
            ]
          ), J("click", P, () => g(e(R).path)), w(N, P);
        },
        (N) => {
          var R = Up(), P = f(R);
          I(() => L(P, e(s) ? "Put a card in and it will show up here." : "")), w(N, R);
        }
      );
      var m = v(b, 2), y = v(f(m), 2), M = f(y);
      hl(M, !0);
      var T = v(M, 2), O = f(T), D = v(T, 2);
      let E;
      var z = f(D);
      Bn(D, (N) => p(c, N), () => e(c));
      var H = v(m, 2);
      {
        var F = (N) => {
          var R = Wp(), P = f(R);
          I(() => L(P, e(i) || a())), w(N, R);
        };
        W(H, (N) => {
          (e(i) || a()) && N(F);
        });
      }
      I(
        (N, R) => {
          ve(M, "title", e(r)), T.disabled = e(o), L(O, e(o) ? "Choosing…" : "Choose…"), E = Ke(D, 1, "menu", null, E, N), D.disabled = R, L(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Pt("submit", m, (N) => {
        N.preventDefault(), g(e(r));
      }), ms(M, () => e(r), (N) => p(r, N)), J("click", T, d), w(h, x);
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
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ U(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Qn(x) : ft(x), d = /* @__PURE__ */ U(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ U(() => e(d) > 0.05 ? jg(e(l).left) : ""), h = /* @__PURE__ */ U(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), _ = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Bi(n, {
      get title() {
        return e(x);
      },
      children: (b, m) => {
        var y = n1(), M = qe(y), T = f(M), O = v(M, 2);
        {
          var D = (E) => {
            var z = t1(), H = qe(z);
            wo(H, () => e(i), (K) => {
              var Y = Gp();
              let $;
              var V = f(Y);
              let he;
              I(
                (me) => {
                  $ = Ke(Y, 1, "track svelte-1p70u5a", null, $, { unknown: t.running && !e(d) }), ve(Y, "aria-label", a[e(o)[e(i)]]), ve(Y, "aria-valuenow", me), he = Zt(V, "", he, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), w(K, Y);
            });
            var F = v(H, 2), N = f(F), R = f(N), P = v(N, 2), B = f(P), j = v(F, 2);
            yt(j, 22, () => e(o), (K) => K, (K, Y, $) => {
              var V = Xp();
              let he;
              var me = f(V), ce = f(me);
              {
                var ue = (Ce) => {
                  var Z = Vp();
                  w(Ce, Z);
                };
                W(ce, (Ce) => {
                  e($) < e(i) && Ce(ue);
                });
              }
              var _e = v(me);
              I(() => {
                ve(V, "aria-current", e($) === e(i) ? "step" : void 0), he = Ke(V, 1, "svelte-1p70u5a", null, he, {
                  done: e($) < e(i),
                  now: e($) === e(i),
                  still: !t.running
                }), L(_e, ` ${a[Y] ?? ""}`);
              }), w(K, V);
            });
            var ee = v(j, 2);
            {
              var ae = (K) => {
                var Y = Zp(), $ = f(Y), V = f($), he = f(V), me = v(V), ce = f(me), ue = v($, 2);
                yt(ue, 17, () => e(h), ([_e, Ce]) => _e, (_e, Ce) => {
                  var Z = /* @__PURE__ */ U(() => ds(e(Ce), 2));
                  let be = () => e(Z)[0], fe = () => e(Z)[1];
                  var we = Jp(), Ge = f(we), Ve = f(Ge), Le = v(Ge), Re = f(Le);
                  I(
                    (et) => {
                      Ke(we, 1, pl(be()), "svelte-1p70u5a"), L(Ve, et), L(Re, fe());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[be()] ?? 0) : "–"
                    ]
                  ), w(_e, we);
                }), I(
                  (_e, Ce) => {
                    L(he, _e), L(ce, `found${Ce ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Qn(t.batch.bytes)}` : ""
                  ]
                ), w(K, Y);
              };
              W(ee, (K) => {
                e(s) || K(ae);
              });
            }
            var X = v(ee, 2);
            {
              var ne = (K) => {
                var Y = Qp(), $ = v(f(Y), 2);
                J("click", $, function(...V) {
                  t.onstop?.apply(this, V);
                }), w(K, Y);
              }, de = (K) => {
                var Y = e1(), $ = f(Y);
                let V;
                var he = f($), me = v($, 2);
                {
                  var ce = (_e) => {
                    var Ce = $p();
                    J("click", Ce, function(...Z) {
                      t.oncancel?.apply(this, Z);
                    }), w(_e, Ce);
                  };
                  W(me, (_e) => {
                    e(s) || _e(ce);
                  });
                }
                var ue = v(me, 2);
                I(
                  (_e) => {
                    V = Ke($, 1, "svelte-1p70u5a", null, V, _e), L(he, e(_));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(_)) })
                  ]
                ), J("click", ue, function(..._e) {
                  t.oncontinue?.apply(this, _e);
                }), w(K, Y);
              };
              W(X, (K) => {
                t.running ? K(ne) : K(de, -1);
              });
            }
            I(
              (K) => {
                L(R, `${K ?? ""} `), L(B, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), w(E, z);
          };
          W(O, (E) => {
            t.running !== "drop" && E(D);
          });
        }
        I(
          (E) => {
            ve(M, "title", t.batch?.source), L(T, `${E ?? ""} `);
          },
          [
            () => t.batch ? _l(t.batch.source, 72) : ""
          ]
        ), w(b, y);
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
    var _ = (b) => {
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
      var M = v(y, 2), T = f(M);
      {
        var O = (F) => {
          var N = r1(), R = f(N);
          I(() => L(R, e(r) || "Loading…")), w(F, N);
        }, D = (F) => {
          var N = s1();
          w(F, N);
        }, E = (F) => {
          {
            let N = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Kp(F, {
              onscan: (R) => u(() => Pa.scan(R)),
              get error() {
                return e(N);
              }
            });
          }
        }, z = (F) => {
          Zg(F, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, H = (F) => {
          {
            let N = /* @__PURE__ */ U(() => e(i) === "start" ? null : e(l)), R = /* @__PURE__ */ U(() => e(r) || e(a).error);
            a1(F, {
              get batch() {
                return e(N);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(R);
              },
              onstop: () => u(Pa.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Pa.add() : Pa.scan()),
              oncancel: () => u(Pa.drop)
            });
          }
        };
        W(T, (F) => {
          e(a) === null ? F(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? F(E, 2) : e(i) === "done" && !e(a).running ? F(z, 3) : F(H, -1) : F(D, 1);
        });
      }
      w(b, m);
    };
    W(h, (b) => {
      e(i) === "review" && !e(a).running ? b(_) : b(x, -1);
    });
  }
  w(n, g), It();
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
  I(
    (_, x) => {
      Ke(l, 1, pl(t()), "svelte-1vgp6n7"), L(i, a()), L(d, _), L(h, x);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : Qn(s())
    ]
  ), w(n, o);
};
var h1 = /* @__PURE__ */ S('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), g1 = /* @__PURE__ */ S('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function p1(n, t) {
  Nt(t, !0);
  let a = oe(t, "counts", 3, null), r = oe(t, "files", 3, null), s = oe(t, "filesAt", 3, null), o = oe(t, "stale", 3, !1), l = oe(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => r() === "loading");
  var c = g1(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  No(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var _ = v(h, 2);
  No(_, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), b = v(f(x), 2), m = f(b);
  let y;
  var M = f(m);
  No(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var T = v(M, 2);
  No(T, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = v(m, 2), D = f(O), E = v(b, 2);
  let z;
  var H = f(E);
  {
    var F = (B) => {
      var j = dn("This can take half a minute.");
      w(B, j);
    }, N = (B) => {
      var j = dn("Rules changed since this count. Recounting can take half a minute.");
      w(B, j);
    }, R = (B) => {
      var j = dn();
      I(() => L(j, `Saved rules only, counted at ${s() ?? ""}.`)), w(B, j);
    }, P = (B) => {
      var j = dn("Not counted yet.");
      w(B, j);
    };
    W(H, (B) => {
      e(i) ? B(F) : o() ? B(N, 1) : r() ? B(R, 2) : B(P, -1);
    });
  }
  I(() => {
    d = Ke(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Ke(m, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), O.disabled = e(i), L(D, e(i) ? "Counting…" : "Recount"), z = Ke(E, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), J("click", O, function(...B) {
    t.onfiles?.apply(this, B);
  }), w(n, c), It();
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
  }, i = (O) => {
    const [D, E] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return D !== void 0 && E !== void 0 && D !== E;
  };
  let c = /* @__PURE__ */ Q(Ht(Cc)), u = /* @__PURE__ */ Q("");
  const d = (O) => r()[O] ?? [], g = /* @__PURE__ */ U(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: D }) => !O && D.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ U(() => e(u).trim().toLowerCase().split(/\s+/)), _ = /* @__PURE__ */ U(() => (e(g)?.options ?? []).filter((O) => e(h).every((D) => O.label.toLowerCase().includes(D))));
  function x(O) {
    p(c, Cc = O, !0), p(u, "");
  }
  function b(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), p(u, ""));
  }
  var m = R1(), y = f(m);
  yt(y, 23, a, (O) => O.name, (O, D, E, z) => {
    const H = /* @__PURE__ */ U(() => d(e(D).name).length);
    var F = b1();
    let N;
    var R = f(F), P = f(R), B = v(R, 2);
    {
      var j = (ee) => {
        var ae = w1(), X = f(ae);
        I(() => L(X, e(H))), w(ee, ae);
      };
      W(B, (ee) => {
        e(H) && ee(j);
      });
    }
    I(
      (ee) => {
        N = Ke(F, 1, "item kind svelte-19tg5h7", null, N, ee), ve(F, "aria-selected", e(D) === e(g)), ve(F, "data-current", e(D) === e(g)), L(P, e(D).title);
      },
      [
        () => ({
          here: e(D) === e(g),
          starts: i(e(E))
        })
      ]
    ), J("click", F, () => x(e(D).name)), w(O, F);
  });
  var M = v(y, 2);
  {
    var T = (O) => {
      var D = A1(), E = f(D), z = f(E), H = f(z), F = v(z, 2);
      {
        var N = (ne) => {
          var de = y1();
          J("click", de, () => location.assign("/people")), w(ne, de);
        }, R = (ne) => {
          var de = k1();
          J("click", de, () => location.assign("/accounts")), w(ne, de);
        };
        W(F, (ne) => {
          e(g).name === "person" && !bn ? ne(N) : e(g).name === "person" && us && ne(R, 1);
        });
      }
      var P = v(F, 2);
      {
        var B = (ne) => {
          var de = x1();
          J("click", de, () => s()(e(g).name, [])), w(ne, de);
        }, j = /* @__PURE__ */ U(() => d(e(g).name).length);
        W(P, (ne) => {
          e(j) && ne(B);
        });
      }
      var ee = v(E, 2);
      {
        var ae = (ne) => {
          var de = S1();
          I(() => ve(de, "aria-label", `Search ${e(g).title ?? ""}`)), J("keydown", de, b), ms(de, () => e(u), (K) => p(u, K)), w(ne, de);
        };
        W(ee, (ne) => {
          e(g).options.length > o && ne(ae);
        });
      }
      var X = v(ee, 2);
      yt(
        X,
        21,
        () => e(_),
        (ne) => ne.value,
        (ne, de) => {
          const K = /* @__PURE__ */ U(() => m1(e(g), r(), e(de).value));
          var Y = E1();
          let $;
          var V = f(Y), he = v(V, 2), me = f(he), ce = v(he, 2);
          {
            var ue = (_e) => {
              var Ce = M1(), Z = f(Ce);
              I((be) => L(Z, be), [() => ft(e(de).count)]), w(_e, Ce);
            };
            W(ce, (_e) => {
              e(de).count !== null && _e(ue);
            });
          }
          I(() => {
            $ = Ke(Y, 1, "item", null, $, { on: e(K) }), ve(Y, "role", e(g).one ? "radio" : "checkbox"), ve(Y, "aria-checked", e(K)), ve(Y, "title", e(de).label), Ke(V, 1, pl(e(g).one ? "tickmark" : "box")), L(me, e(de).label);
          }), J("click", Y, () => s()(e(g).name, _1(e(g), r(), e(de).value))), w(ne, Y);
        },
        (ne) => {
          var de = T1(), K = f(de);
          I((Y) => L(K, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), w(ne, de);
        }
      ), I(() => {
        ve(D, "aria-label", e(g).title), L(H, e(g).title), ve(X, "role", e(g).one ? "radiogroup" : null), ve(X, "aria-label", e(g).one ? e(g).title : null);
      }), w(O, D);
    };
    W(M, (O) => {
      e(g) && O(T);
    });
  }
  w(n, m), It();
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
  let a = oe(t, "groups", 19, () => []), r = oe(t, "mix", 19, () => ({})), s = oe(t, "onmix", 3, () => {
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
  var d = j1(), g = f(d), h = v(f(g), 2), _ = v(h, 2);
  {
    var x = (y) => {
      var M = N1();
      J("click", M, () => u({})), w(y, M);
    }, b = /* @__PURE__ */ U(() => qd(e(o)));
    W(_, (y) => {
      e(b) && y(x);
    });
  }
  var m = v(g, 2);
  yt(m, 21, a, (y) => y.title, (y, M) => {
    var T = D1(), O = f(T), D = f(O), E = v(O, 2);
    yt(E, 17, () => e(M).sliders, (z) => z.name, (z, H) => {
      const F = /* @__PURE__ */ U(() => P1(e(o), e(H)));
      var N = I1();
      let R;
      var P = f(N), B = f(P), j = v(P, 2);
      let ee;
      var ae = f(j);
      I(
        (X) => {
          ve(N, "title", e(H).about), R = Ke(N, 1, "svelte-1t49skv", null, R, { moved: e(H).name in e(o) }), L(B, e(H).label), ee = Zt(j, "", ee, { "--at": (e(F) + 100) / 200 }), gr(ae, e(F)), ve(ae, "aria-label", e(H).label), ve(ae, "aria-valuetext", X);
        },
        [
          () => e(F) === 0 ? "Not counted" : `${Math.abs(e(F))}% ${e(F) < 0 ? "less" : "more"}`
        ]
      ), J("input", ae, (X) => c(e(H), X.currentTarget.valueAsNumber)), J("dblclick", ae, () => c(e(H), e(H).start)), w(z, N);
    }), I(() => L(D, e(M).title)), w(y, T);
  }), J("click", h, () => u(O1(e(i)))), w(n, d), It();
}
Bt(["click", "input", "dblclick"]);
var F1 = /* @__PURE__ */ S('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ro(n, t) {
  Nt(t, !0);
  let a = oe(t, "left", 3, 0), r = /* @__PURE__ */ Q(null);
  kn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = F1();
  let o;
  var l = f(s);
  Ao(l, () => t.children), Bn(s, (i) => p(r, i), () => e(r)), On(s, (i) => Ln?.(i)), I(() => {
    ve(s, "aria-label", t.label), o = Zt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    wl?.apply(this, i);
  }), Sa(1, s, () => al, () => ({ duration: 180 })), Sa(2, s, () => al, () => ({ duration: 110 })), w(n, s), It();
}
Bt(["keydown"]);
var B1 = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), H1 = /* @__PURE__ */ S('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), q1 = /* @__PURE__ */ S('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), U1 = /* @__PURE__ */ S("<!> <!>", 1), W1 = /* @__PURE__ */ S('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Y1 = /* @__PURE__ */ S('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Wd(n, t) {
  Nt(t, !0);
  let a = oe(t, "offered", 3, null), r = oe(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = oe(t, "none", 3, !1), o = oe(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => a()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Q(null);
  function u(T) {
    const O = { ...t.stacking, ...T };
    r().photos > 0 ? p(c, O, !0) : o()(O);
  }
  function d(T) {
    T !== e(i) && u({ level: T === a().default ? null : T });
  }
  var g = Y1(), h = f(g), _ = v(f(h), 2);
  let x;
  var b = v(h, 2);
  {
    var m = (T) => {
      var O = U1(), D = qe(O);
      {
        var E = (F) => {
          var N = H1(), R = v(f(N), 2);
          yt(R, 21, () => e(l), (j) => j.value, (j, ee) => {
            var ae = B1();
            let X;
            var ne = f(ae);
            I(() => {
              X = Ke(ae, 1, "segment", null, X, { on: e(ee).value === e(i) }), ve(ae, "aria-checked", e(ee).value === e(i)), L(ne, e(ee).label);
            }), J("click", ae, () => d(e(ee).value)), w(j, ae);
          });
          var P = v(R, 2), B = f(P);
          I((j) => L(B, j), [
            () => e(l).find((j) => j.value === e(i))?.hint ?? ""
          ]), w(F, N);
        };
        W(D, (F) => {
          e(l).length && F(E);
        });
      }
      var z = v(D, 2);
      {
        var H = (F) => {
          var N = q1();
          w(F, N);
        };
        W(z, (F) => {
          s() && F(H);
        });
      }
      w(T, O);
    };
    W(b, (T) => {
      t.stacking.on && T(m);
    });
  }
  var y = v(b, 2);
  {
    var M = (T) => {
      var O = W1(), D = f(O), E = f(D), z = v(D, 2), H = f(z), F = v(H, 2);
      I(
        (N) => L(E, `This clears your selection of ${N ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), J("click", H, () => p(c, null)), J("click", F, () => {
        const N = e(c);
        p(c, null), o()(N);
      }), w(T, O);
    };
    W(y, (T) => {
      e(c) && T(M);
    });
  }
  I(() => {
    ve(h, "aria-checked", t.stacking.on), x = Ke(_, 1, "switch", null, x, { on: t.stacking.on });
  }), J("click", h, () => u({ on: !t.stacking.on })), w(n, g), It();
}
Bt(["click"]);
var K1 = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), G1 = /* @__PURE__ */ S('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), V1 = /* @__PURE__ */ S('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Yd(n, t) {
  Nt(t, !0);
  let a = oe(t, "disabled", 3, !1);
  var r = V1(), s = v(f(r), 2);
  yt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = G1(), c = f(i);
    {
      var u = (x) => {
        var b = K1();
        I(() => ve(b, "src", `/f/${e(l).face ?? ""}`)), w(x, b);
      };
      W(c, (x) => {
        e(l).face && x(u);
      });
    }
    var d = v(c, 2), g = f(d), h = v(d, 2), _ = f(h);
    I(
      (x) => {
        i.disabled = a(), L(g, `Not ${e(l).name ?? ""}`), L(_, `${x ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), J("click", i, () => t.onnot(e(l))), w(o, i);
  }), w(n, r), It();
}
Bt(["click"]);
var X1 = /* @__PURE__ */ S('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function J1(n, t) {
  Nt(t, !0);
  let a = oe(t, "disabled", 3, !1);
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
  }), Bn(l, (u) => p(s, u), () => e(s)), On(l, (u) => Ln?.(u)), I(() => i = Zt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), J("keydown", l, function(...u) {
    wl?.apply(this, u);
  }), Sa(1, l, () => qs, () => ({ duration: 160 })), Sa(2, l, () => qs, () => ({ duration: 100 })), w(n, l), It();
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
    const _ = Math.round(bl(n[h]) * Bc) / Bc, x = s ? Br(n, h, s) : d;
    l[h - t + 1] = l[h - t] + _, i[h - t + 1] = i[h - t] + _ * Gd(r, n[h]), c[h - t + 1] = c[h - t] + (x === d ? 0 : 1), d = x;
  }
  const g = (h, _) => c[_ - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, _) => l[_ - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: g,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => g(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, _) {
      const x = g(h + 1, _), b = o ? (ol + In) * g(h, _) + Vd * x : (Wi - In) * x;
      return (a - In * (_ - h - 1) - b + i[_ - t] - i[h - t]) / (l[_ - t] - l[h - t]);
    }
  };
}
function gm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, m; b < t; b = m) {
    for (m = b + 1; m < t && !l(m); ) m++;
    (s || !l(b) || o(b, m) < a * am) && u.fill(1, b - n, m - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), _ = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const m = b === t ? r : l(b), y = u[b - 1 - n];
    for (let M = b - 1; M >= n && !(u[M - n] !== y || y && !s && i(M + 1, b)); M--) {
      if (!d(M)) continue;
      const T = o(M, b);
      let O = Math.log(T / a) ** 2;
      if (T < a && O >= g[b - n]) break;
      let D = 0;
      if (T > a) {
        const z = rm + (m ? sm : om) * (1 - a / T);
        b === t && !r ? O = 0 : !s && z < O && ([O, D] = [z, 1]);
      }
      s && !l(M) && i(M + 1, b) && (O += im);
      const E = g[M - n] + O;
      E < g[b - n] && (g[b - n] = E, h[b - n] = M, _[b - n] = D);
    }
  }
  const x = [];
  for (let b = t; b > n; b = x[0].from) {
    const m = h[b - n];
    x.unshift({ from: m, to: b, height: o(m, b), short: _[b - n] === 1 });
  }
  return x;
}
function pm(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Yi, d = hm(n, t, a, o, l, i), g = a <= um && c >= Kd, h = g ? a * dm : c / (1 + nm * c / a), _ = g ? a * fm : cm, x = a <= lm;
  let b = t, m = t;
  for (; b < u; ) {
    for (; m < u && d.wide(b, m) * h < a * jc; ) m++;
    const y = d.wide(b, m) * h < a * jc;
    if (y && !r) break;
    const M = gm(b, m, h, y, x, d);
    y || (M.length = Math.max(1, M.length - tm));
    for (const T of M) {
      const O = T.short || T.height > _;
      s(T.from, T.to, Math.round(O ? h : T.height), O), b = T.to;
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
  return pm(t, a, r, s, (h, _, x, b = !1) => {
    const m = [];
    for (let O = h; l && O < _; O++) {
      if (!hi(t, O, l)) continue;
      const D = Br(t, O, l), z = O === 0 || Gn(t[O]) !== Gn(t[O - 1]) ? void 0 : Br(t, O - 1, l);
      m.push({ at: O, day: D, month: z === void 0 || D?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const y = Gn(t[h]), M = y > 0 && (h === 0 || Gn(t[h - 1]) !== y), T = (m.length && !i ? vi + (h > 0 && !M ? em : 0) : 0) + (M ? Xd : 0);
    n.push({ top: d + T, height: x, from: h, to: _, lead: T, loose: b, days: m, beside: i, part: M ? y : 0 }), d += T + x + In;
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
  const a = (g, h = Jt, _ = Jt, x = Jt, b = Jt, m = Jt, y = Jt, M = Jt, T = Jt) => {
    const O = /* @__PURE__ */ U(() => go(t.size, h()));
    var D = km(), E = f(D), z = f(E);
    I(() => {
      ve(D, "title", x()), ve(D, "aria-label", _()), ve(D, "aria-disabled", e(O) === null), ve(z, "x", b()), ve(z, "y", m()), ve(z, "width", y()), ve(z, "height", M()), ve(z, "rx", T());
    }), J("click", D, () => e(O) !== null && t.onzoom(e(O))), w(g, D);
  }, r = /* @__PURE__ */ U(() => Zd(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const _ = go(t.size, h, Gi);
    _ !== null && t.onzoom(_);
  }
  var o = xm(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), I(
    (g) => {
      c = Zt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${g ?? ""} pixels tall`), gr(u, e(r));
    },
    [() => Ns(t.size)]
  ), J("keydown", u, s), J("input", u, (g) => t.onzoom(Qd(g.currentTarget.valueAsNumber))), w(n, o), It();
}
Bt(["click", "keydown", "input"]);
var Sm = /* @__PURE__ */ S('<span class="badge"> </span>'), Mm = /* @__PURE__ */ S("Filters<!>", 1), Em = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Tm = /* @__PURE__ */ S('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Am = /* @__PURE__ */ S('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Rm = /* @__PURE__ */ S('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Pm = /* @__PURE__ */ S('<button class="link svelte-zne36e">Clear all</button>'), zm = /* @__PURE__ */ S("<div><!> <!></div>"), Om = /* @__PURE__ */ S('<button class="menu on viewing svelte-zne36e" title="Back to Accounts"><span class="svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Lm = /* @__PURE__ */ S('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Cm = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Nm = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), Im = /* @__PURE__ */ S('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Dm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), jm = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Fm = /* @__PURE__ */ S('<!> <button class="item" data-item=""><span class="name"> </span></button>', 1), Bm = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Hm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col=""><!></div>'), qm = /* @__PURE__ */ S('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Um = /* @__PURE__ */ S("<button>Stack these</button>"), Wm = /* @__PURE__ */ S('<button class="menu go"> </button>'), Ym = /* @__PURE__ */ S('<span class="in svelte-zne36e"> </span>'), Km = /* @__PURE__ */ S('<button><span class="name svelte-zne36e"> </span> <!></button>'), Gm = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Vm = /* @__PURE__ */ S('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Xm = /* @__PURE__ */ S('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Jm = /* @__PURE__ */ S('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Zm = /* @__PURE__ */ S('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Qm(n, t) {
  Nt(t, !0);
  const a = (De, vt = Jt, Dt) => {
    let Rt = /* @__PURE__ */ xo(() => ki(Dt?.(), !1));
    var xt = Em();
    let Gt;
    var an = f(xt);
    {
      var Se = ($e) => {
        var it = dn();
        I(() => L(it, e(Ce))), w($e, it);
      }, Me = ($e) => {
        var it = dn("Style");
        w($e, it);
      }, tt = ($e) => {
        var it = Mm(), Et = v(qe(it));
        {
          var Ut = (Ot) => {
            var Wt = Sm(), zt = f(Wt);
            I(() => L(zt, e(Z))), w(Ot, Wt);
          };
          W(Et, (Ot) => {
            e(Z) && Ot(Ut);
          });
        }
        w($e, it);
      }, Ye = ($e) => {
        var it = dn();
        I(() => L(it, i().on ? "Stacks" : "Stacks off")), w($e, it);
      };
      W(an, ($e) => {
        vt() === "sort" ? $e(Se) : vt() === "mix" ? $e(Me, 1) : vt() === "filters" ? $e(tt, 2) : $e(Ye, -1);
      });
    }
    I(() => {
      Gt = Ke(xt, 1, "menu svelte-zne36e", null, Gt, { open: e(Y) === vt(), on: e(Rt) }), ve(xt, "aria-expanded", e(Y) === vt());
    }), J("click", xt, ($e) => et(vt(), $e)), w(De, xt);
  };
  let r = oe(t, "facets", 3, null), s = oe(t, "filters", 19, () => ({})), o = oe(t, "sort", 3, "newest"), l = oe(t, "dates", 3, null), i = oe(t, "stacking", 19, () => ({ on: !1, level: null })), c = oe(t, "total", 3, null), u = oe(t, "tiles", 3, null), d = oe(t, "stacked", 3, null), g = oe(t, "loading", 3, !1), h = oe(t, "day", 3, null), _ = oe(t, "selecting", 3, !1), x = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = oe(t, "onfilter", 3, () => {
  }), m = oe(t, "onsort", 3, () => {
  }), y = oe(t, "mixes", 3, null), M = oe(t, "mix", 19, () => ({})), T = oe(t, "onmix", 3, () => {
  }), O = oe(t, "ondates", 3, () => {
  }), D = oe(t, "onstack", 3, () => {
  }), E = oe(t, "onzoom", 3, () => {
  }), z = oe(t, "onclear", 3, () => {
  }), H = oe(t, "onday", 3, () => {
  }), F = oe(t, "onleaveday", 3, () => {
  }), N = oe(t, "onselecting", 3, () => {
  }), R = oe(t, "oncopy", 3, () => {
  }), P = oe(t, "ondeselect", 3, () => {
  }), B = oe(t, "onstackthese", 3, null), j = oe(t, "ontakeout", 3, null), ee = oe(t, "seeingOut", 3, !1), ae = oe(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), X = oe(t, "onnot", 3, () => {
  }), ne = oe(t, "fixing", 3, !1), de = oe(t, "ontriage", 3, () => {
  }), K = oe(t, "onsignout", 3, null), Y = /* @__PURE__ */ Q(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), $ = /* @__PURE__ */ Q(null), V = /* @__PURE__ */ Q(0), he = /* @__PURE__ */ Q(null);
  const me = /* @__PURE__ */ U(() => u() ?? c()), ce = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), ue = /* @__PURE__ */ U(() => jd(r(), s())), _e = /* @__PURE__ */ U(() => r()?.sorts ?? []), Ce = /* @__PURE__ */ U(() => e(_e).find((De) => De.value === o())?.label ?? o()), Z = /* @__PURE__ */ U(() => Object.values(s()).reduce((De, vt) => De + vt.length, 0)), be = /* @__PURE__ */ U(() => Fd(e(ue), s()));
  function fe(De) {
    b()(De.dimension, s()[De.dimension].filter((vt) => vt !== De.value));
  }
  let we = /* @__PURE__ */ Q(!1);
  const Ge = /* @__PURE__ */ U(() => e(Y) === "filters" ? e(we) : e(be).length > 0), Ve = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Le = /* @__PURE__ */ U(() => Math.min(Ve[e(Y)] ?? 0, e(V))), Re = /* @__PURE__ */ U(() => Math.max(0, Math.min((e(he)?.offsetLeft ?? 0) - 13, e(V) - e(Le))));
  function et(De, vt) {
    p(he, vt.currentTarget, !0), p(we, e(be).length > 0), p(Y, e(Y) === De ? "" : De, !0);
  }
  function Ee() {
    p(Y, ""), e(he)?.focus({ preventScroll: !0 });
  }
  function Xe(De) {
    De.key === "Escape" && e(Y) && Ee();
  }
  let nt = /* @__PURE__ */ Q(
    0
    // of the button the list of who is selected stands over
  );
  function gt(De) {
    const { left: vt, width: Dt } = De.currentTarget.getBoundingClientRect();
    p(nt, vt + Dt / 2), et("who", De);
  }
  function Ne(De) {
    p(Y, ""), X()(De);
  }
  function Qe(De) {
    e(Y) && !De.target.closest(".popover, [aria-haspopup]") && p(Y, "");
  }
  function pe(De) {
    e(Y) && !De.target.closest(".popover, [aria-haspopup]") && p(Y, "");
  }
  Tt(() => {
    h()?.day, p(Y, "");
  }), kn(() => {
    const De = new ResizeObserver(([vt]) => {
      const Dt = Math.round(vt.borderBoxSize?.[0]?.blockSize ?? vt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Dt + "px");
    });
    return De.observe(e($)), () => {
      De.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ke = Zm();
  Pt("keydown", pn, Xe), Pt("pointerdown", pn, Qe), Pt("focusin", pn, pe);
  var Pe = qe(ke), Fe = f(Pe), Ze = f(Fe);
  let ot;
  var kt = f(Ze), le = f(kt), re = f(le), Ae = v(le, 2), je = f(Ae), ct = v(Ae, 2);
  {
    var bt = (De) => {
      var vt = Tm(), Dt = v(qe(vt), 2), Rt = f(Dt), xt = v(Dt, 2), Gt = f(xt);
      I(
        (an) => {
          L(Rt, an), L(Gt, e(ce) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(ce))]
      ), w(De, vt);
    };
    W(ct, (De) => {
      e(ce) && De(bt);
    });
  }
  On(Ze, (De) => Ln?.(De));
  var Ue = v(Fe, 2), Ie = f(Ue);
  let ut;
  var ht = f(Ie);
  {
    var St = (De) => {
      var vt = Am(), Dt = qe(vt), Rt = f(Dt), xt = v(Dt, 2), Gt = f(xt), an = v(Gt, 2), Se = f(an), Me = v(an, 2), tt = v(xt, 2), Ye = f(tt);
      a(Ye, () => "stacks", () => !i().on);
      var $e = v(Ye, 2);
      Hc($e, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return E();
        }
      });
      var it = v($e, 2);
      si(it, {}), I(
        (Et, Ut, Ot) => {
          ve(Gt, "title", Et), Gt.disabled = !h().previous, L(Se, Ut), ve(Me, "title", Ot), Me.disabled = !h().next;
        },
        [
          () => h().previous ? wr(h().previous) : "No earlier photos",
          () => wr(h().day),
          () => h().next ? wr(h().next) : "No later photos"
        ]
      ), J("click", Rt, () => F()()), J("click", Gt, () => H()(h().previous)), J("click", Me, () => H()(h().next)), w(De, vt);
    }, pt = (De) => {
      var vt = Lm(), Dt = qe(vt), Rt = f(Dt);
      a(Rt, () => "sort");
      var xt = v(Rt, 2);
      {
        var Gt = (Ft) => {
          {
            let cn = /* @__PURE__ */ U(() => qd(M()));
            a(Ft, () => "mix", () => e(cn));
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
      let tt;
      var Ye = v(Me, 2);
      {
        var $e = (Ft) => {
          var cn = zm();
          let Mn;
          var fn = f(cn);
          yt(fn, 17, () => e(be), (Vt) => Vt.dimension + " " + Vt.value, (Vt, gn) => {
            var $t = Rm(), Qt = f($t), en = f(Qt);
            I(() => {
              ve($t, "title", `${e(gn).title ?? ""}: ${e(gn).label ?? ""}`), ve($t, "aria-label", `Remove ${e(gn).title ?? ""}: ${e(gn).label ?? ""}`), L(en, e(gn).label);
            }), J("click", $t, () => fe(e(gn))), w(Vt, $t);
          });
          var Cn = v(fn, 2);
          {
            var Tn = (Vt) => {
              var gn = Pm();
              J("click", gn, () => z()()), w(Vt, gn);
            };
            W(Cn, (Vt) => {
              e(be).length > 1 && Vt(Tn);
            });
          }
          I(() => Mn = Ke(cn, 1, "chips svelte-zne36e", null, Mn, { waiting: !e(Ge) })), w(Ft, cn);
        };
        W(Ye, (Ft) => {
          (e(be).length || e(Ge)) && Ft($e);
        });
      }
      var it = v(Dt, 2), Et = f(it);
      {
        var Ut = (Ft) => {
          var cn = Om(), Mn = f(cn), fn = f(Mn);
          I(() => L(fn, `Viewing as ${$a ?? ""}`)), J("click", cn, () => K()()), w(Ft, cn);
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
          return E();
        }
      });
      var Wt = v(Ot, 2);
      si(Wt, {});
      var zt = v(Wt, 2);
      let wt;
      I(() => {
        tt = Ke(Me, 1, "menu svelte-zne36e", null, tt, { on: _() }), ve(Me, "aria-checked", _()), wt = Ke(zt, 1, "menu round svelte-zne36e", null, wt, { open: e(Y) === "more" }), ve(zt, "aria-expanded", e(Y) === "more");
      }), J("click", Me, () => N()(!_())), J("click", zt, (Ft) => et("more", Ft)), w(De, vt);
    };
    W(ht, (De) => {
      h() ? De(St) : De(pt, -1);
    });
  }
  On(Ie, (De) => Ln?.(De));
  var te = v(Ie, 2);
  {
    var xe = (De) => {
      ro(De, {
        label: "Sort",
        get left() {
          return e(Re);
        },
        get width() {
          return e(Le);
        },
        children: (vt, Dt) => {
          var Rt = Dm(), xt = qe(Rt);
          yt(xt, 23, () => e(_e), (Se) => Se.value, (Se, Me, tt) => {
            var Ye = Cm();
            let $e;
            var it = f(Ye), Et = f(it);
            I(() => {
              $e = Ke(Ye, 1, "item svelte-zne36e", null, $e, {
                pair: e(tt) > 0 && e(tt) % 2 === 0,
                on: e(Me).value === o()
              }), ve(Ye, "aria-checked", e(Me).value === o()), ve(Ye, "data-current", e(Me).value === o()), L(Et, e(Me).label);
            }), J("click", Ye, () => {
              m()(e(Me).value), Ee();
            }), w(Se, Ye);
          });
          var Gt = v(xt, 2);
          {
            var an = (Se) => {
              var Me = Im(), tt = v(f(Me), 2);
              yt(tt, 21, () => Fi, (Ye) => Ye.value, (Ye, $e) => {
                var it = Nm();
                let Et;
                var Ut = f(it);
                I(() => {
                  Et = Ke(it, 1, "segment", null, Et, { on: e($e).value === l() }), ve(it, "aria-checked", e($e).value === l()), L(Ut, e($e).label);
                }), J("click", it, () => O()(e($e).value)), w(Ye, it);
              }), w(Se, Me);
            };
            W(Gt, (Se) => {
              l() !== null && Se(an);
            });
          }
          w(vt, Rt);
        },
        $$slots: { default: !0 }
      });
    }, Be = (De) => {
      ro(De, {
        label: "Style",
        get left() {
          return e(Re);
        },
        get width() {
          return e(Le);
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
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, at = (De) => {
      ro(De, {
        label: "Filters",
        get left() {
          return e(Re);
        },
        get width() {
          return e(Le);
        },
        children: (vt, Dt) => {
          Bd(vt, {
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
    }, mt = (De) => {
      ro(De, {
        label: "Stacks",
        get left() {
          return e(Re);
        },
        get width() {
          return e(Le);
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
                return D();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, _t = (De) => {
      ro(De, {
        label: "More",
        get left() {
          return e(Re);
        },
        get width() {
          return e(Le);
        },
        children: (vt, Dt) => {
          var Rt = Hm(), xt = f(Rt);
          {
            var Gt = (Se) => {
              var Me = Fm(), tt = qe(Me);
              {
                var Ye = (Ut) => {
                  var Ot = jm(), Wt = qe(Ot), zt = v(Wt, 2);
                  J("click", Wt, () => location.assign("/people")), J("click", zt, () => location.assign("/accounts")), w(Ut, Ot);
                };
                W(tt, (Ut) => {
                  us && Ut(Ye);
                });
              }
              var $e = v(tt, 2), it = f($e), Et = f(it);
              I(() => L(Et, $a ? "Stop viewing" : "Sign out")), J("click", $e, () => K()()), w(Se, Me);
            }, an = (Se) => {
              var Me = Bm(), tt = qe(Me), Ye = v(tt, 2), $e = v(Ye, 2), it = v($e, 2);
              J("click", tt, () => location.assign("/add")), J("click", Ye, () => location.assign("/people")), J("click", $e, () => de()()), J("click", it, () => location.assign("/out")), w(Se, Me);
            };
            W(xt, (Se) => {
              K() ? Se(Gt) : Se(an, -1);
            });
          }
          w(vt, Rt);
        },
        $$slots: { default: !0 }
      });
    };
    W(te, (De) => {
      e(Y) === "sort" ? De(xe) : e(Y) === "mix" && y() ? De(Be, 1) : e(Y) === "filters" ? De(at, 2) : e(Y) === "stacks" ? De(mt, 3) : e(Y) === "more" && De(_t, 4);
    });
  }
  Bn(Pe, (De) => p($, De), () => e($));
  var lt = v(Pe, 2);
  {
    var At = (De) => {
      var vt = Jm(), Dt = qe(vt), Rt = f(Dt);
      {
        var xt = (Me) => {
          var tt = Vm(), Ye = qe(tt), $e = f(Ye), it = f($e), Et = v($e, 2), Ut = f(Et), Ot = v(Et, 2);
          {
            var Wt = ($t) => {
              var Qt = qm(), en = v(qe(Qt), 2), ra = f(en), sa = v(en, 2), xn = f(sa);
              I(
                (da) => {
                  L(ra, da), L(xn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(x().stacks)]
              ), w($t, Qt);
            };
            W(Ot, ($t) => {
              x().stacks && $t(Wt);
            });
          }
          var zt = v(Ye, 2);
          {
            var wt = ($t) => {
              var Qt = Um();
              let en;
              I(() => {
                en = Ke(Qt, 1, "menu", null, en, { go: !ae().theirs }), Qt.disabled = ne();
              }), J("click", Qt, () => B()()), w($t, Qt);
            };
            W(zt, ($t) => {
              B() && $t(wt);
            });
          }
          var Ft = v(zt, 2);
          {
            var cn = ($t) => {
              var Qt = Wm(), en = f(Qt);
              I(() => {
                Qt.disabled = ne(), L(en, ee() ? "Put back" : "Take out");
              }), J("click", Qt, () => j()()), w($t, Qt);
            };
            W(Ft, ($t) => {
              j() && $t(cn);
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
                  I((Hr) => L(wa, `in ${Hr ?? ""}`), [() => ft(e(Qt).photos)]), w(Xn, He);
                };
                W(da, (Xn) => {
                  e(Qt).photos < x().photos && Xn(rr);
                });
              }
              I(() => {
                ra = Ke(en, 1, "menu not svelte-zne36e", null, ra, { go: ae().theirs }), en.disabled = ne(), ve(en, "title", `${e(Qt).name ?? ""} is in none of the selected photos`), L(xn, `Not ${e(Qt).name ?? ""}`);
              }), J("click", en, () => Ne(ae().one)), w($t, en);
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
                  var da = dn("Wrong person");
                  w(xn, da);
                };
                W(ra, (xn) => {
                  ae().one || xn(sa);
                });
              }
              I(() => {
                en = Ke(Qt, 1, "menu svelte-zne36e", null, en, { round: ae().one, open: e(Y) === "who" }), Qt.disabled = ne(), ve(Qt, "aria-label", ae().one ? "Somebody else who is not in these" : null), ve(Qt, "aria-expanded", e(Y) === "who");
              }), J("click", Qt, gt), w($t, Qt);
            };
            W(Cn, ($t) => {
              ae().all.length > 1 && $t(Tn);
            });
          }
          var Vt = v(Cn, 2), gn = v(Vt, 2);
          I(
            ($t) => {
              L(it, $t), L(Ut, x().photos === 1 ? "photo" : "photos");
            },
            [() => ft(x().photos)]
          ), J("click", Vt, () => R()()), J("click", gn, () => P()()), w(Me, tt);
        }, Gt = (Me) => {
          var tt = Xm(), Ye = v(qe(tt), 2);
          J("click", Ye, () => N()(!1)), w(Me, tt);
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
              return e(nt);
            },
            get people() {
              return ae().all;
            },
            get disabled() {
              return ne();
            },
            onnot: Ne
          });
        };
        W(an, (Me) => {
          e(Y) === "who" && ae().all.length && Me(Se);
        });
      }
      Sa(1, Dt, () => qs, () => ({ duration: 180 })), Sa(2, Dt, () => qs, () => ({ duration: 120 })), w(De, vt);
    };
    W(lt, (De) => {
      _() && !h() && De(At);
    });
  }
  I(
    (De) => {
      ot = Ke(Ze, 1, "glass lifts tally svelte-zne36e", null, ot, { paired: i().on, loading: g() }), ve(Ze, "aria-busy", g()), L(re, De), L(je, e(me) === 1 ? "photo" : "photos"), ut = Ke(Ie, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ge) });
    },
    [() => e(me) === null ? "…" : ft(e(me))]
  ), jr(Ue, "clientWidth", (De) => p(V, De)), w(n, ke), It();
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
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), _ = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * g}px;padding-${u[1]}: ${y * h}px;margin-${u[0]}: ${y * _}px;margin-${u[1]}: ${y * x}px;border-${u[0]}-width: ${y * b}px;border-${u[1]}-width: ${y * m}px;min-${i}: 0`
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
  I(() => ve(s, "d", a[t.name])), w(n, r);
}
var n0 = /* @__PURE__ */ S('<button class="back svelte-1rx2grp" aria-label="Back"><!></button>'), a0 = /* @__PURE__ */ S('<div class="head svelte-1rx2grp"><!> <h2> </h2></div>'), r0 = /* @__PURE__ */ S('<span class="n"> </span>'), s0 = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), o0 = /* @__PURE__ */ S('<p class="quiet foot svelte-1rx2grp" role="status">Choosing a size needs a connection.</p>'), l0 = /* @__PURE__ */ S('<div role="radiogroup" aria-label="How much to keep on this phone"></div> <!>', 1), i0 = /* @__PURE__ */ S('<!> <p class="says svelte-1rx2grp"><!> To have them here again, you download them again. Your gallery still has every photo.</p> <div class="answers svelte-1rx2grp" data-row=""><button class="answer svelte-1rx2grp" data-item="" data-first="">Keep them</button> <button class="answer remove svelte-1rx2grp" data-item="">Remove</button></div>', 1), c0 = /* @__PURE__ */ S("<!> <!>", 1), u0 = /* @__PURE__ */ S('<strong class="svelte-1rx2grp">That did not work.</strong> Nothing has changed.', 1), d0 = /* @__PURE__ */ S('<section class="card update svelte-1rx2grp" aria-labelledby="update"><h2 id="update" class="svelte-1rx2grp">Update the app</h2> <p class="svelte-1rx2grp"> </p> <button class="answer go svelte-1rx2grp" data-item=""> </button> <p class="quiet svelte-1rx2grp" role="status"><!></p></section>'), f0 = /* @__PURE__ */ S('<div><div class="svelte-1rx2grp"></div></div>'), v0 = /* @__PURE__ */ S('<p class="sum svelte-1rx2grp"> </p>'), h0 = /* @__PURE__ */ S('<div><p class="now svelte-1rx2grp" role="status"><!> <strong> </strong></p> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>'), g0 = /* @__PURE__ */ S('<!> <!> <button class="item svelte-1rx2grp" data-item="" data-first=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <span class="link svelte-1rx2grp">Change</span></button>', 1), p0 = /* @__PURE__ */ S('<!> <p class="says svelte-1rx2grp">They open at once, with no connection needed. They download on Wi-Fi only.</p> <!>', 1), m0 = /* @__PURE__ */ S('<button class="item svelte-1rx2grp" data-item=""><span class="name">Android app <small class="svelte-1rx2grp"> </small></span> <span class="link svelte-1rx2grp">Get</span></button>'), _0 = /* @__PURE__ */ S("<br/> ", 1), w0 = /* @__PURE__ */ S('<!> <!> <!> <p class="quiet foot svelte-1rx2grp"> <!></p>', 1), b0 = /* @__PURE__ */ S('<div class="keep svelte-1rx2grp" data-col=""><!></div>');
function y0(n, t) {
  Nt(t, !0);
  const a = (R, P = Jt) => {
    var B = a0(), j = f(B);
    {
      var ee = (ne) => {
        var de = n0(), K = f(de);
        mr(K, { name: "back" }), J("click", de, T), w(ne, de);
      };
      W(j, (ne) => {
        e(o) && ne(ee);
      });
    }
    var ae = v(j, 2), X = f(ae);
    I(() => L(X, P())), w(R, B);
  }, r = (R) => {
    var P = l0(), B = qe(P);
    yt(B, 21, () => e(g), (ae) => ae.edge, (ae, X) => {
      const ne = /* @__PURE__ */ U(() => e(X).edge === t.keeping.level);
      var de = s0();
      let K;
      var Y = f(de), $ = f(Y), V = v($), he = f(V), me = v(Y, 2);
      {
        var ce = (ue) => {
          var _e = r0(), Ce = f(_e);
          I((Z) => L(Ce, Z), [() => Qn(e(X).bytes)]), w(ue, _e);
        };
        W(me, (ue) => {
          e(X).bytes && ue(ce);
        });
      }
      I(() => {
        K = Ke(de, 1, "item svelte-1rx2grp", null, K, { on: e(ne) }), ve(de, "aria-checked", e(ne)), ve(de, "data-first", e(ne) || void 0), de.disabled = !t.keeping.offers && !e(ne) && e(X).edge > 0, L($, e(X).name), L(he, e(X).hint);
      }), J("click", de, () => D(e(X))), w(ae, de);
    });
    var j = v(B, 2);
    {
      var ee = (ae) => {
        var X = o0();
        w(ae, X);
      };
      W(j, (ae) => {
        t.keeping.unasked && ae(ee);
      });
    }
    w(R, P);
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
  }, u = [384, 768, 1536, bo], d = ({ edge: R, bytes: P = 0 }) => {
    const [B, j] = c[R] ?? [`Up to ${R} pixels`, "To zoom in further"];
    return { edge: R, bytes: P, name: B, hint: j };
  }, g = /* @__PURE__ */ U(() => [
    i,
    ...(t.keeping.offers ?? u.map((R) => ({ edge: R }))).map(d)
  ]), h = /* @__PURE__ */ U(() => d({ edge: t.keeping.level })), _ = /* @__PURE__ */ U(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), x = /* @__PURE__ */ U(() => t.keeping.total ? `${Qn(t.keeping.done)} of ${Qn(t.keeping.total)}` : ""), b = /* @__PURE__ */ U(() => t.keeping.closed ? "Goes on with the app closed." : "Leave this open until it is done."), m = /* @__PURE__ */ U(() => ({
    working: e(x) ? ["Downloading", e(x), e(b)] : ["Starting…", "", e(b)],
    sealing: [
      "Encrypting",
      e(x),
      `These are the photos already here. ${e(b)}`
    ],
    wifi: [
      "Waiting for Wi-Fi",
      e(x),
      "Goes on by itself on Wi-Fi."
    ],
    offline: [
      "No connection",
      e(x),
      "Goes on by itself once there is one."
    ],
    full: [
      "This phone is full",
      e(x),
      "Choose a smaller size, or make room on the phone."
    ],
    kept: [
      "All here",
      "",
      t.keeping.closed ? "New photos are added on Wi-Fi." : "New photos are added when you open this."
    ]
  })[t.keeping.state]), y = (R) => t.keeping.total && t.keeping.state !== "sealing" ? Math.max(0, t.keeping.done - (R.bytes ?? 0)) : null;
  async function M(R) {
    R(), await Sr(), e(s)?.querySelector("[data-first]")?.focus({ preventScroll: !0 });
  }
  const T = () => M(() => e(l) ? p(l, null) : p(o, !1));
  function O(R) {
    p(l, null), p(o, !1), t.onkeep(R);
  }
  const D = (R) => M(() => {
    R.edge === t.keeping.level ? p(o, !1) : R.edge < t.keeping.level && y(R) !== 0 ? p(l, R, !0) : O(R.edge);
  });
  Tt(() => e(o) ? _s(T) : void 0), Tt(() => e(l) ? _s(T) : void 0);
  var E = b0();
  Pt("online", pn, () => t.onlook());
  var z = f(E);
  {
    var H = (R) => {
      var P = i0(), B = qe(P);
      a(B, () => e(l).edge ? "Remove the larger photos?" : "Remove all kept photos?");
      var j = v(B, 2), ee = f(j);
      {
        var ae = (Y) => {
          var $ = dn();
          I((V) => L($, `This takes ${V ?? ""} off this phone.`), [() => Qn(y(e(l)))]), w(Y, $);
        }, X = /* @__PURE__ */ U(() => y(e(l)));
        W(ee, (Y) => {
          e(X) && Y(ae);
        });
      }
      var ne = v(j, 2), de = f(ne), K = v(de, 2);
      J("click", de, T), J("click", K, () => M(() => O(e(l).edge))), w(R, P);
    }, F = (R) => {
      var P = c0(), B = qe(P);
      a(B, () => "How much to keep");
      var j = v(B, 2);
      r(j), w(R, P);
    }, N = (R) => {
      var P = w0(), B = qe(P);
      {
        var j = (he) => {
          var me = d0(), ce = v(f(me), 2), ue = f(ce), _e = v(ce, 2), Ce = f(_e), Z = v(_e, 2), be = f(Z);
          {
            var fe = (Ve) => {
              var Le = u0();
              w(Ve, Le);
            }, we = (Ve) => {
              var Le = dn("The app closes to update. Then open it again.");
              w(Ve, Le);
            }, Ge = (Ve) => {
              var Le = dn("It downloads in your browser. Open the file to install it.");
              w(Ve, Le);
            };
            W(be, (Ve) => {
              t.keeping.updating === "failed" ? Ve(fe) : t.keeping.byItself ? Ve(we, 1) : Ve(Ge, -1);
            });
          }
          I(() => {
            L(ue, `Version ${t.keeping.app ?? ""} is out. This is version ${t.keeping.have ?? ""}.`), ve(_e, "aria-disabled", t.keeping.updating === "working"), L(Ce, { working: "Updating…", failed: "Try again" }[t.keeping.updating] ?? "Update");
          }), J("click", _e, () => t.keeping.updating !== "working" && t.onupdate()), w(he, me);
        };
        W(B, (he) => {
          t.keeping.app && t.keeping.closed && he(j);
        });
      }
      var ee = v(B, 2);
      {
        var ae = (he) => {
          var me = g0(), ce = qe(me);
          a(ce, () => "Photos on this phone");
          var ue = v(ce, 2);
          {
            var _e = (Ge) => {
              const Ve = /* @__PURE__ */ U(() => {
                const [Ze, ot, kt] = e(m);
                return { title: Ze, sum: ot, hint: kt };
              });
              var Le = h0();
              let Re;
              var et = f(Le), Ee = f(et);
              {
                var Xe = (Ze) => {
                  mr(Ze, { name: "select" });
                };
                W(Ee, (Ze) => {
                  t.keeping.state === "kept" && Ze(Xe);
                });
              }
              var nt = v(Ee, 2), gt = f(nt), Ne = v(et, 2);
              {
                var Qe = (Ze) => {
                  var ot = f0();
                  let kt;
                  var le = f(ot);
                  let re;
                  I(
                    (Ae) => {
                      kt = Ke(ot, 1, "bar svelte-1rx2grp", null, kt, Ae), re = Zt(le, "", re, { width: `${e(_) * 100}%` });
                    },
                    [
                      () => ({
                        still: !["working", "sealing"].includes(t.keeping.state)
                      })
                    ]
                  ), w(Ze, ot);
                };
                W(Ne, (Ze) => {
                  t.keeping.state !== "kept" && Ze(Qe);
                });
              }
              var pe = v(Ne, 2);
              {
                var ke = (Ze) => {
                  var ot = v0(), kt = f(ot);
                  I(() => L(kt, e(Ve).sum)), w(Ze, ot);
                };
                W(pe, (Ze) => {
                  e(Ve).sum && Ze(ke);
                });
              }
              var Pe = v(pe, 2), Fe = f(Pe);
              I(() => {
                Re = Ke(Le, 1, "card svelte-1rx2grp", null, Re, { full: t.keeping.state === "full" }), L(gt, e(Ve).title), L(Fe, e(Ve).hint);
              }), w(Ge, Le);
            };
            W(ue, (Ge) => {
              e(m) && Ge(_e);
            });
          }
          var Ce = v(ue, 2), Z = f(Ce), be = f(Z), fe = v(be), we = f(fe);
          I(() => {
            L(be, e(h).name), L(we, e(h).hint);
          }), J("click", Ce, () => M(() => p(o, !0))), w(he, me);
        }, X = (he) => {
          var me = p0(), ce = qe(me);
          a(ce, () => "Keep photos on this phone");
          var ue = v(ce, 4);
          r(ue), w(he, me);
        };
        W(ee, (he) => {
          t.keeping.level ? he(ae) : he(X, -1);
        });
      }
      var ne = v(ee, 2);
      {
        var de = (he) => {
          var me = m0(), ce = f(me), ue = v(f(ce)), _e = f(ue);
          I(() => {
            me.disabled = t.keeping.updating === "working", L(_e, t.keeping.updating === "failed" ? "That did not work. Try again" : "Downloads photos while closed");
          }), J("click", me, () => t.onupdate()), w(he, me);
        };
        W(ne, (he) => {
          t.keeping.app && !t.keeping.closed && he(de);
        });
      }
      var K = v(ne, 2), Y = f(K), $ = v(Y);
      {
        var V = (he) => {
          var me = _0(), ce = v(qe(me));
          I(() => L(ce, `App version ${t.keeping.latest ?? ""}, up to date.`)), w(he, me);
        };
        W($, (he) => {
          t.keeping.latest && he(V);
        });
      }
      I(() => L(Y, `${t.keeping.sealed ? "Kept photos are encrypted. Signing out locks them" : "Signing out locks kept photos"} until you sign in again. `)), w(R, P);
    };
    W(z, (R) => {
      e(l) ? R(H) : e(o) ? R(F, 1) : R(N, -1);
    });
  }
  Bn(E, (R) => p(s, R), () => e(s)), w(n, E), It();
}
Bt(["click"]);
var k0 = /* @__PURE__ */ S('<div role="dialog" tabindex="-1"><!></div>');
function $r(n, t) {
  Nt(t, !0);
  let a = oe(t, "slim", 3, !1), r = /* @__PURE__ */ Q(null);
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
  Ao(i, () => t.children), Bn(o, (c) => p(r, c), () => e(r)), On(o, (c) => Ln?.(c)), I(() => {
    l = Ke(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), J("keydown", o, function(...c) {
    wl?.apply(this, c);
  }), Sa(1, o, () => s, () => ({ duration: 240 })), Sa(2, o, () => s, () => ({ duration: 120 })), w(n, o), It();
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
  var g = v(u, 2), h = v(f(g), 4), _ = v(g, 2), x = f(_);
  mr(x, { name: "larger" }), I(
    (b, m) => {
      i = Ke(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Zt(l, "", c, { "--at": e(r) }), u.disabled = b, ve(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), gr(h, e(r) * 100), _.disabled = m;
    },
    [
      () => go(t.size, -1) === null,
      () => go(t.size, 1) === null
    ]
  ), J("click", u, () => s(-1)), J("input", h, (b) => t.onzoom(Qd(b.currentTarget.valueAsNumber))), J("keydown", h, o), J("pointerdown", h, () => p(a, !0)), J("pointerup", h, () => p(a, !1)), Pt("pointercancel", h, () => p(a, !1)), J("change", h, () => p(a, !1)), J("click", _, () => s(1)), w(n, l), It();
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
  }), I(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), J("click", l, function(...c) {
    r()?.apply(this, c);
  }), w(n, l);
}, qc = (n, t = Jt, a = Jt, r = Jt, s = Jt) => {
  var o = P0();
  yt(o, 21, a, (l) => l.value, (l, i) => {
    var c = R0();
    let u;
    var d = f(c);
    I(() => {
      u = Ke(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), J("click", c, () => s()(e(i).value)), w(l, c);
  }), I(() => ve(o, "aria-label", t())), w(n, o);
};
var M0 = /* @__PURE__ */ S('<span class="badge svelte-cmxzsd"> </span>'), E0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <!></button>'), T0 = /* @__PURE__ */ S('<button class="tool svelte-cmxzsd"><!></button>'), A0 = /* @__PURE__ */ S("<!> <!> <!>", 1), R0 = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), P0 = /* @__PURE__ */ S('<div class="segments" role="radiogroup" data-row=""></div>'), z0 = /* @__PURE__ */ S('<button aria-label="People"><!></button>'), O0 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!></button>'), L0 = /* @__PURE__ */ S('<button><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd"> </span></span></button>'), C0 = /* @__PURE__ */ S('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), N0 = /* @__PURE__ */ S('<div class="chips svelte-cmxzsd"></div>'), I0 = /* @__PURE__ */ S('<small class="svelte-cmxzsd"> </small>'), D0 = /* @__PURE__ */ S('<strong class="svelte-cmxzsd"> </strong> <!>', 1), j0 = /* @__PURE__ */ S('<strong class="svelte-cmxzsd">Tap photos</strong>'), F0 = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd">Stack</button>'), B0 = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd"> </button>'), H0 = /* @__PURE__ */ S('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), q0 = /* @__PURE__ */ S('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), U0 = /* @__PURE__ */ S("<!> <!> <!> <!>", 1), W0 = /* @__PURE__ */ S("<!> <!> <!> <!> <!>", 1), Y0 = /* @__PURE__ */ S('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), K0 = /* @__PURE__ */ S('<button class="clear svelte-cmxzsd">Accounts</button>'), G0 = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2>Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), V0 = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), X0 = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><!></section>'), J0 = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Z0 = /* @__PURE__ */ S('<div class="head"><h2>Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Q0 = /* @__PURE__ */ S('<div class="styles svelte-cmxzsd"><!></div>'), $0 = /* @__PURE__ */ S('<div class="stacks svelte-cmxzsd"><!></div>'), e_ = /* @__PURE__ */ S('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function t_(n, t) {
  Nt(t, !0);
  const a = (Se, Me = Jt, tt = Jt, Ye = Jt, $e) => {
    let it = /* @__PURE__ */ xo(() => ki($e?.(), 0));
    var Et = E0();
    let Ut;
    var Ot = f(Et);
    mr(Ot, {
      get name() {
        return tt();
      }
    });
    var Wt = v(Ot, 2);
    {
      var zt = (wt) => {
        var Ft = M0(), cn = f(Ft);
        I(() => L(cn, e(it))), w(wt, Ft);
      };
      W(Wt, (wt) => {
        e(it) && wt(zt);
      });
    }
    I(() => {
      Ut = Ke(Et, 1, "tool svelte-cmxzsd", null, Ut, { on: e(me) === Me() }), ve(Et, "aria-label", Ye()), ve(Et, "aria-expanded", e(me) === Me());
    }), J("click", Et, (wt) => Qe(Me(), wt)), w(Se, Et);
  }, r = (Se) => {
    var Me = A0(), tt = qe(Me);
    a(tt, () => "stacks", () => "stacks", () => "Stacks");
    var Ye = v(tt, 2);
    a(Ye, () => "zoom", () => "zoom", () => "Zoom");
    var $e = v(Ye, 2);
    xs($e, () => e(Ce) === "dark" ? "sun" : "moon", () => e(Ce) === "dark" ? "White background" : "Black background", () => () => p(Ce, Ni(e(Ce) === "dark" ? "light" : "dark"), !0)), w(Se, Me);
  };
  let s = oe(t, "facets", 3, null), o = oe(t, "filters", 19, () => ({})), l = oe(t, "sort", 3, "newest"), i = oe(t, "dates", 3, null), c = oe(t, "stacking", 19, () => ({ on: !1, level: null })), u = oe(t, "total", 3, null), d = oe(t, "tiles", 3, null), g = oe(t, "stacked", 3, null), h = oe(t, "loading", 3, !1), _ = oe(t, "day", 3, null), x = oe(t, "selecting", 3, !1), b = oe(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = oe(t, "onfilter", 3, () => {
  }), y = oe(t, "onsort", 3, () => {
  }), M = oe(t, "mixes", 3, null), T = oe(t, "mix", 19, () => ({})), O = oe(t, "onmix", 3, () => {
  }), D = oe(t, "ondates", 3, () => {
  }), E = oe(t, "onstack", 3, () => {
  }), z = oe(t, "onzoom", 3, () => {
  }), H = oe(t, "onclear", 3, () => {
  }), F = oe(t, "onday", 3, () => {
  }), N = oe(t, "onleaveday", 3, () => {
  }), R = oe(t, "onselecting", 3, () => {
  }), P = oe(t, "oncopy", 3, () => {
  }), B = oe(t, "onstackthese", 3, null), j = oe(t, "ontakeout", 3, null), ee = oe(t, "seeingOut", 3, !1), ae = oe(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), X = oe(t, "onnot", 3, () => {
  }), ne = oe(t, "fixing", 3, !1), de = oe(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), K = oe(
    t,
    "onpeople",
    3,
    null
    // the same
  ), Y = oe(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), $ = oe(t, "onkeep", 3, () => {
  }), V = oe(t, "onlookkeep", 3, () => {
  }), he = oe(
    t,
    "onupdate",
    3,
    () => {
    }
    // or to do it now
  ), me = /* @__PURE__ */ Q(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ce = /* @__PURE__ */ Q(0), ue = null, _e = /* @__PURE__ */ Q(null), Ce = /* @__PURE__ */ Q(Ht(Ci())), Z = /* @__PURE__ */ Q(
    !1
    // the corner's icon has opened into its words
  );
  const be = /* @__PURE__ */ U(() => d() ?? u()), fe = /* @__PURE__ */ U(() => c().on ? g() ?? 0 : 0), we = /* @__PURE__ */ U(() => jd(s(), o())), Ge = /* @__PURE__ */ U(() => Fd(e(we), o())), Ve = /* @__PURE__ */ U(() => x() && !_()), Le = /* @__PURE__ */ U(() => !!(Y()?.app && Y().closed)), Re = (Se, Me) => `${ft(Se)} ${Se === 1 ? Me : Me + "s"}`, et = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ee = /* @__PURE__ */ U(() => s()?.sorts ?? []), Xe = /* @__PURE__ */ U(() => e(Ee).flatMap((Se, Me) => Me % 2 ? [] : [
    {
      name: et[Se.value] ?? Se.label,
      ways: e(Ee).slice(Me, Me + 2)
    }
  ])), nt = /* @__PURE__ */ U(() => e(Xe).find(({ ways: Se }) => Se.some((Me) => Me.value === l()))), gt = /* @__PURE__ */ U(() => e(Ee).find((Se) => Se.value === l())?.label ?? "");
  function Ne(Se) {
    m()(Se.dimension, o()[Se.dimension].filter((Me) => Me !== Se.value));
  }
  function Qe(Se, Me) {
    ue = Me.currentTarget;
    const { left: tt, width: Ye } = ue.getBoundingClientRect();
    p(ce, tt + Ye / 2), p(me, e(me) === Se ? "" : Se, !0);
  }
  Tt(() => e(me) ? _s(() => p(me, "")) : void 0), Tt(() => e(Ve) && !e(me) ? _s(() => R()(!1)) : void 0);
  function pe(Se) {
    Se.key !== "Escape" || !e(me) || (p(me, ""), ue?.focus({ preventScroll: !0 }));
  }
  function ke() {
    e(Z) && de()(), p(Z, !e(Z));
  }
  Tt(() => {
    if (!e(Z)) return;
    const Se = setTimeout(() => p(Z, !1), 5e3);
    return () => clearTimeout(Se);
  });
  function Pe(Se) {
    Se.target.closest(".out") || p(Z, !1), !(!e(me) || Se.target.closest(".popover, .pill, .corner")) && (Se.preventDefault(), Se.stopPropagation(), p(me, ""));
  }
  Tt(() => {
    _()?.day, e(Ve), p(me, "");
  }), Tt(() => document.documentElement.style.setProperty("--rail", e(me) || e(Z) ? "hidden" : "visible"));
  const Fe = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  kn(() => {
    const Se = document.documentElement.style, Me = new ResizeObserver(() => Se.setProperty("--header-h", `calc(${e(_e).offsetHeight}px - var(--header-top))`));
    Me.observe(e(_e));
    for (const [tt, Ye] of Object.entries(Fe)) Se.setProperty(tt, Ye);
    return () => {
      Me.disconnect();
      for (const tt in Fe) Se.removeProperty(tt);
    };
  });
  var Ze = e_();
  Pt("keydown", pn, pe), Pt("click", pn, Pe, !0);
  var ot = qe(Ze);
  let kt;
  var le = f(ot);
  let re;
  var Ae = f(le), je = v(le, 2), ct = f(je), bt = v(je, 2);
  {
    var Ue = (Se) => {
      var Me = z0();
      let tt;
      var Ye = f(Me);
      mr(Ye, { name: "person" }), I(() => tt = Ke(Me, 1, "corner svelte-cmxzsd", null, tt, { away: e(Z), beside: Y() })), J("click", Me, () => K()()), w(Se, Me);
    };
    W(bt, (Se) => {
      K() && !_() && Se(Ue);
    });
  }
  var Ie = v(bt, 2);
  {
    var ut = (Se) => {
      var Me = O0();
      let tt;
      var Ye = f(Me);
      mr(Ye, { name: "keep" }), I(() => {
        tt = Ke(Me, 1, "corner svelte-cmxzsd", null, tt, { away: e(Z), marked: e(Le) }), ve(Me, "aria-label", e(Le) ? "Photos on this phone. The app has an update" : "Photos on this phone"), ve(Me, "aria-expanded", e(me) === "keep");
      }), J("click", Me, ($e) => Qe("keep", $e)), w(Se, Me);
    };
    W(Ie, (Se) => {
      Y() && !_() && Se(ut);
    });
  }
  var ht = v(Ie, 2);
  {
    var St = (Se) => {
      var Me = L0();
      let tt;
      var Ye = f(Me);
      mr(Ye, { name: "out" });
      var $e = v(Ye), it = f($e), Et = f(it);
      I(() => {
        tt = Ke(Me, 1, "out svelte-cmxzsd", null, tt, { open: e(Z) }), ve(Me, "aria-label", $a ? "Stop viewing" : "Sign out"), ve(Me, "aria-expanded", e(Z)), L(Et, $a ? "Stop viewing" : "Sign out");
      }), J("click", Me, ke), w(Se, Me);
    };
    W(ht, (Se) => {
      de() && !_() && Se(St);
    });
  }
  var pt = v(ht, 2);
  {
    var te = (Se) => {
      var Me = N0();
      yt(Me, 21, () => e(Ge), (tt) => tt.dimension + " " + tt.value, (tt, Ye) => {
        var $e = C0(), it = f($e), Et = f(it);
        I(() => {
          ve($e, "aria-label", `Remove ${e(Ye).title ?? ""}: ${e(Ye).label ?? ""}`), L(Et, e(Ye).label);
        }), J("click", $e, () => Ne(e(Ye))), w(tt, $e);
      }), w(Se, Me);
    };
    W(pt, (Se) => {
      e(Ge).length && !_() && Se(te);
    });
  }
  Bn(ot, (Se) => p(_e, Se), () => e(_e));
  var xe = v(ot, 2);
  let Be;
  var at = f(xe);
  {
    var mt = (Se) => {
      var Me = q0(), tt = qe(Me);
      xs(tt, () => "close", () => "Stop selecting", () => () => R()(!1));
      var Ye = v(tt, 2), $e = f(Ye);
      {
        var it = (Wt) => {
          var zt = D0(), wt = qe(zt), Ft = f(wt), cn = v(wt, 2);
          {
            var Mn = (fn) => {
              var Cn = I0(), Tn = f(Cn);
              I((Vt) => L(Tn, Vt), [() => Re(b().stacks, "stack")]), w(fn, Cn);
            };
            W(cn, (fn) => {
              b().stacks && fn(Mn);
            });
          }
          I((fn) => L(Ft, fn), [() => Re(b().photos, "photo")]), w(Wt, zt);
        }, Et = (Wt) => {
          var zt = j0();
          w(Wt, zt);
        };
        W($e, (Wt) => {
          b().photos ? Wt(it) : Wt(Et, -1);
        });
      }
      var Ut = v(Ye, 2);
      {
        var Ot = (Wt) => {
          var zt = H0(), wt = qe(zt);
          {
            var Ft = (Vt) => {
              a(Vt, () => "who", () => "person", () => "Who is not in these photos");
            };
            W(wt, (Vt) => {
              ae().all.length && Vt(Ft);
            });
          }
          var cn = v(wt, 2), Mn = v(cn, 2);
          {
            var fn = (Vt) => {
              var gn = F0();
              I(() => gn.disabled = ne()), J("click", gn, () => B()()), w(Vt, gn);
            };
            W(Mn, (Vt) => {
              B() && Vt(fn);
            });
          }
          var Cn = v(Mn, 2);
          {
            var Tn = (Vt) => {
              var gn = B0(), $t = f(gn);
              I(() => {
                gn.disabled = ne(), L($t, ee() ? "Put back" : "Take out");
              }), J("click", gn, () => j()()), w(Vt, gn);
            };
            W(Cn, (Vt) => {
              j() && Vt(Tn);
            });
          }
          J("click", cn, () => P()()), w(Wt, zt);
        };
        W(Ut, (Wt) => {
          b().photos && Wt(Ot);
        });
      }
      w(Se, Me);
    }, _t = (Se) => {
      var Me = U0(), tt = qe(Me);
      xs(tt, () => "close", () => "Back to all photos", () => () => N()());
      var Ye = v(tt, 2);
      xs(Ye, () => "back", () => "Previous day", () => () => F()(_().previous), () => !_().previous);
      var $e = v(Ye, 2);
      xs($e, () => "next", () => "Next day", () => () => F()(_().next), () => !_().next);
      var it = v($e, 2);
      r(it), w(Se, Me);
    }, lt = (Se) => {
      var Me = W0(), tt = qe(Me);
      a(tt, () => "filters", () => "filter", () => "Filters", () => e(Ge).length);
      var Ye = v(tt, 2);
      a(Ye, () => "sort", () => "sort", () => "Sort");
      var $e = v(Ye, 2);
      {
        var it = (Ot) => {
          a(Ot, () => "mix", () => "mix", () => "Style");
        };
        W($e, (Ot) => {
          M() && Ot(it);
        });
      }
      var Et = v($e, 2);
      r(Et);
      var Ut = v(Et, 2);
      xs(Ut, () => "select", () => "Select", () => () => R()(!0)), w(Se, Me);
    };
    W(at, (Se) => {
      e(Ve) ? Se(mt) : _() ? Se(_t, 1) : Se(lt, -1);
    });
  }
  On(xe, (Se) => Ln?.(Se));
  var At = v(xe, 2);
  {
    var De = (Se) => {
      $r(Se, {
        label: "Filters",
        get from() {
          return e(ce);
        },
        children: (Me, tt) => {
          var Ye = G0(), $e = qe(Ye), it = v(f($e), 2);
          {
            var Et = (zt) => {
              var wt = Y0(), Ft = qe(wt), cn = f(Ft), Mn = v(Ft, 2);
              I((fn) => L(cn, fn), [
                () => e(be) === null ? "" : Re(e(be), "photo")
              ]), J("click", Mn, () => H()()), w(zt, wt);
            }, Ut = (zt) => {
              var wt = K0();
              J("click", wt, () => location.assign("/accounts")), w(zt, wt);
            };
            W(it, (zt) => {
              e(Ge).length ? zt(Et) : us && zt(Ut, 1);
            });
          }
          var Ot = v($e, 2), Wt = f(Ot);
          Bd(Wt, {
            get dimensions() {
              return e(we);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), w(Me, Ye);
        },
        $$slots: { default: !0 }
      });
    }, vt = (Se) => {
      $r(Se, {
        label: "Sort",
        get from() {
          return e(ce);
        },
        children: (Me, tt) => {
          var Ye = Z0(), $e = v(qe(Ye), 2), it = f($e);
          yt(it, 21, () => e(Xe), (zt) => zt.name, (zt, wt) => {
            var Ft = V0();
            let cn;
            var Mn = f(Ft), fn = f(Mn);
            I(() => {
              cn = Ke(Ft, 1, "item svelte-cmxzsd", null, cn, { on: e(wt) === e(nt) }), ve(Ft, "aria-checked", e(wt) === e(nt)), L(fn, e(wt).name);
            }), J("click", Ft, () => e(wt) !== e(nt) && y()(e(wt).ways[0].value)), w(zt, Ft);
          });
          var Et = v(it, 2);
          {
            var Ut = (zt) => {
              var wt = X0(), Ft = f(wt);
              qc(Ft, () => "Order", () => e(nt).ways, l, y), w(zt, wt);
            };
            W(Et, (zt) => {
              e(nt) && zt(Ut);
            });
          }
          var Ot = v(Et, 2);
          {
            var Wt = (zt) => {
              var wt = J0(), Ft = v(f(wt), 2);
              qc(Ft, () => "Dates", () => Fi, i, D), Sa(3, wt, () => e0, () => ({ duration: 200 })), w(zt, wt);
            };
            W(Ot, (zt) => {
              i() !== null && zt(Wt);
            });
          }
          w(Me, Ye);
        },
        $$slots: { default: !0 }
      });
    }, Dt = (Se) => {
      $r(Se, {
        label: "Style",
        get from() {
          return e(ce);
        },
        children: (Me, tt) => {
          var Ye = Q0(), $e = f(Ye);
          Ud($e, {
            get groups() {
              return M();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return O();
            }
          }), w(Me, Ye);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (Se) => {
      $r(Se, {
        label: "Stacks",
        get from() {
          return e(ce);
        },
        children: (Me, tt) => {
          var Ye = $0(), $e = f(Ye);
          {
            let it = /* @__PURE__ */ U(() => s()?.stacking), Et = /* @__PURE__ */ U(() => !h() && u() !== null && u() === d());
            Wd($e, {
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
                return E();
              }
            });
          }
          w(Me, Ye);
        },
        $$slots: { default: !0 }
      });
    }, xt = (Se) => {
      $r(Se, {
        label: "Photos on this phone",
        get from() {
          return e(ce);
        },
        children: (Me, tt) => {
          y0(Me, {
            get keeping() {
              return Y();
            },
            get onkeep() {
              return $();
            },
            get onlook() {
              return V();
            },
            get onupdate() {
              return he();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Gt = (Se) => {
      $r(Se, {
        label: "Who is not in these photos",
        get from() {
          return e(ce);
        },
        children: (Me, tt) => {
          Yd(Me, {
            get people() {
              return ae().all;
            },
            get disabled() {
              return ne();
            },
            onnot: (Ye) => {
              p(me, ""), X()(Ye);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, an = (Se) => {
      $r(Se, {
        label: "Zoom",
        get from() {
          return e(ce);
        },
        slim: !0,
        children: (Me, tt) => {
          S0(Me, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    W(At, (Se) => {
      e(me) === "filters" ? Se(De) : e(me) === "sort" ? Se(vt, 1) : e(me) === "mix" && M() ? Se(Dt, 2) : e(me) === "stacks" ? Se(Rt, 3) : e(me) === "keep" && Y() ? Se(xt, 4) : e(me) === "who" && ae().all.length ? Se(Gt, 5) : e(me) === "zoom" && Se(an, 6);
    });
  }
  I(
    (Se, Me) => {
      kt = Ke(ot, 1, "title svelte-cmxzsd", null, kt, { three: K() && Y() && !_() }), ve(le, "aria-busy", h()), re = Ke(le, 1, "svelte-cmxzsd", null, re, { loading: h() }), L(Ae, Se), L(ct, Me), Be = Ke(xe, 1, "glass pill svelte-cmxzsd", null, Be, { picking: e(Ve) });
    },
    [
      () => _() ? wr(_().day, "short") : e(be) === null ? "Photos" : Re(e(be), "photo"),
      () => [
        $a && `Viewing as ${$a}`,
        _() ? e(be) !== null && Re(e(be), "photo") : e(gt),
        e(fe) > 0 && Re(e(fe), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), w(n, Ze), It();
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
      const h = new Set(d.packs.flatMap(({ ids: M }) => M)), _ = [];
      let x = performance.now();
      const b = async () => {
        for (let M = !1; ; M = !0) {
          const T = _.splice(0);
          try {
            await mi(d), await Go(c, T.map(({ pack: O }) => O.name));
          } catch (O) {
            const D = T.pop();
            if (!(O instanceof zs) || !D) throw O;
            if (_.unshift(...T), u.push(D.pack), o -= Il(D.pack.sizes), !D.sealed) continue;
            d.packs.splice(d.packs.indexOf(D.sealed), 1), await Go(d.folder, [D.sealed.name]);
            continue;
          }
          if (M && !T.length) throw new zs("no room for a pack and the index");
          return T.length;
        }
      };
      let m = Promise.resolve(0);
      const y = () => (x = performance.now(), m = m.catch(() => 0).then(b));
      for (; ; ) {
        const M = await df(t, async (O) => {
          for (let D; !O.aborted && (D = u.shift()); ) {
            try {
              const E = D.ids.every((H) => h.has(H)) ? null : await o_(c, D), z = E && await sf(d.folder, n, i, E);
              z && d.packs.push(z), _.push({ pack: D, sealed: z });
            } catch (E) {
              throw u.push(D), E;
            }
            o += Il(D.sizes), a({ done: o }), performance.now() - x > cf && await y();
          }
        }), T = await y();
        if (t.aborted) return;
        if (!M && !u.length) break;
        if (M && !(M instanceof zs)) throw M;
        if (!T) throw M ?? new zs("no room for the index");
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
    for (const { edge: g, bytes: h, photos: _ } of i) {
      if (g > l || !_.length) continue;
      const { folder: x, packs: b } = await gi(g, { create: !0 }), m = await pi(x);
      let y = b.filter(({ name: E }) => m.has(E));
      await l_(x, t, g, y) || (y = []);
      const { good: M, missing: T } = Hh(_, y);
      for (const { name: E } of M) m.delete(E);
      await Go(x, m), M.length < b.length && await of(x, M);
      const O = { folder: x, packs: M }, D = h / _.length;
      d += h, u += D * (_.length - T.length);
      for (const E of Bh(T, Fh(g))) c.push({ size: O, edge: g, list: E, each: D });
    }
    return ll(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (g) => {
      const h = new Set(c.map(({ size: x }) => x)), _ = d - u > uf ? await ff() : null;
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
        _?.release().catch(() => {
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
  const g = (R) => {
    Object.assign(r, R), n({ ...r });
  }, h = wn.follow ? () => {
  } : g, _ = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), x = () => {
    if (_()) throw new Dl();
  }, b = () => navigator.serviceWorker.controller;
  function m() {
    return new Promise((R) => {
      const { port1: P, port2: B } = new MessageChannel();
      P.onmessage = ({ data: j }) => R(j), b().postMessage({ ask: "check", key: !!(wn.needsKey && wn.level()) }, [B]);
    });
  }
  async function y() {
    if (!b()) return;
    i = Date.now();
    const R = await m();
    if (t(R), !R.signedOut) {
      if (wn.signedIn?.(R.who), R.app && (d = R.app, T()), !R.offline)
        return l = R.key ?? null, D(R.mark);
      i = 0, wn.level() && r.state !== "kept" && h({ state: "offline" });
    }
  }
  async function M(R) {
    const P = await fetch("/api/pictures", { signal: R });
    if (!P.ok) throw new Error(`/api/pictures ${P.status}`);
    const B = await P.json(), j = qh(B);
    return d = B.app?.version ?? 0, g({ offers: Uh(j), unasked: !1 }), T(), j;
  }
  function T() {
    if (!d) return;
    const R = d > wn.app();
    g({
      app: R ? d : 0,
      latest: R || !wn.update ? 0 : wn.app(),
      byItself: wn.byItself?.() ?? !1
    });
  }
  async function O() {
    T();
    const R = await fetch("/api/mark", { cache: "no-store" });
    R.ok && (d = (await R.json()).app ?? d, T());
  }
  function D(R = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: P } = s;
    u = !1;
    const B = () => navigator.locks.request("keep", { signal: P }, () => E(P, R));
    return o = o.then(B).catch((j) => {
      if (P.aborted) return;
      const ee = j instanceof zs;
      u = j instanceof Dl, h({ state: ee ? "full" : u ? "wifi" : "offline" }), !ee && !u && (c = setTimeout(() => D(R), h_));
    }), o;
  }
  async function E(R, P) {
    if (R.aborted) return;
    const B = wn.level();
    g({ level: B });
    const j = await wn.settle({ signal: R, key: l, read: M, show: h, again: () => D(), wifi: x });
    if (!B || R.aborted) return;
    if (_()) {
      if (j) throw new Dl();
      u = await H(P);
      return;
    }
    const ee = () => F(R, P);
    await (j ? j(ee) : ee());
  }
  const z = (R) => `${R} ${JSON.stringify(a().map((P) => P(null)))}`, H = async (R) => !!R && (localStorage.getItem(Io) !== z(R) || !await caches.has(Ih(R)));
  async function F(R, P) {
    if (!await H(P)) return;
    localStorage.removeItem(Io);
    const B = z(P);
    for (const j of a())
      for (let ee = null; ; ) {
        x();
        const ae = await fetch(j(ee), { signal: R, priority: "low", headers: { [Dh]: "1" } });
        if (!ae.ok) throw new Error(`the lists ${ae.status}`);
        if (ee = (await ae.json()).next, !ee) break;
      }
    localStorage.setItem(Io, B);
  }
  const N = () => {
    document.hidden || navigator.onLine && (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > g_) && y();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(R) {
      wn.follow ? wn.follow(g) : g({}), navigator.serviceWorker.addEventListener("message", ({ data: P }) => P.news ? y() : t(P)), document.addEventListener("visibilitychange", N), window.addEventListener("online", N), navigator.connection?.addEventListener?.("change", N), navigator.serviceWorker.addEventListener("controllerchange", () => i && y()), R && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, b() || await new Promise((P) => navigator.serviceWorker.addEventListener("controllerchange", P, { once: !0 })), await y();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => (r.offers ? O() : M()).catch(() => r.offers || g({ unasked: !0 })),
    /** Gets the app there is, or a later one. The browser is given a link that needs no sign-in, as it may leave the
     * download to something that has none. The app opens it outside, where it is of another address than the page. */
    async update() {
      if (g({ updating: "working" }), wn.byItself?.()) return wn.update();
      try {
        const R = await fetch("/api/app", { cache: "no-store" });
        if (!R.ok) throw new Error(`/api/app ${R.status}`);
        const { path: P, outside: B } = await R.json();
        location.assign(`${wn.goesOn ? B : ""}${P}`), g({ updating: "" });
      } catch {
        g({ updating: "failed" });
      }
    },
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(R) {
      return wn.choose(R), localStorage.removeItem(Io), g({ level: R }), h({ state: R ? "working" : "" }), b() && R ? y() : D();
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
  var { delay: s = 0, duration: o = (E) => Math.sqrt(E) * 120, easing: l = y_ } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = x_(n), h = n.clientWidth / a.width / g, _ = n.clientHeight / a.height / g, x = t.left + t.width * u, b = t.top + t.height * d, m = a.left + a.width * u, y = a.top + a.height * d, M = (x - m) * h, T = (b - y) * _, O = t.width / a.width, D = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + T * T)) : o,
    easing: l,
    css: (E, z) => {
      var H = z * M, F = z * T, N = E + z * O, R = E + z * D;
      return `transform: ${c} translate(${H}px, ${F}px) scale(${N}, ${R});`;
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
  let a = oe(t, "state", 3, null), r = oe(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = oe(t, "pixels", 3, 0), o = oe(t, "shown", 3, !1), l = oe(t, "corner", 19, () => ({ x: 0, y: 0 })), i = oe(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ U(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ U(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = C_();
  let h;
  var _ = f(g);
  let x;
  var b = f(_);
  {
    var m = (y) => {
      var M = L_(), T = qe(M);
      let O;
      var D = v(f(T));
      {
        var E = (ee) => {
          var ae = R_();
          ve(ae, "stroke-dasharray", c);
          let X;
          I(() => X = Zt(ae, "", X, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), w(ee, ae);
        };
        W(D, (ee) => {
          a() !== "failed" && ee(E);
        });
      }
      var z = v(D);
      {
        var H = (ee) => {
          var ae = P_();
          w(ee, ae);
        };
        W(z, (ee) => {
          e(u) && ee(H);
        });
      }
      var F = v(z);
      {
        var N = (ee) => {
          var ae = z_();
          w(ee, ae);
        };
        W(F, (ee) => {
          a() === "failed" && ee(N);
        });
      }
      var R = v(T, 2), P = f(R), B = v(R, 2);
      {
        var j = (ee) => {
          var ae = O_(), X = f(ae);
          I((ne) => L(X, ne), [() => T_(s())]), w(ee, ae);
        };
        W(B, (ee) => {
          a() === "full" && ee(j);
        });
      }
      I(() => {
        O = Ke(T, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), L(P, e(d));
      }), w(y, M);
    };
    W(b, (y) => {
      o() && y(m);
    });
  }
  On(_, (y) => Ln?.(y)), I(() => {
    h = Zt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ke(_, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), w(n, g), It();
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
    return d.map((_) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + g * (r + In)),
        w: Math.round(_),
        h: Math.round(r)
      };
      return h += _ + In, x;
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
    const T = d(), [O, D] = [T.x - o.x, T.y - o.y];
    if (s.size > 1) n(T.gap / o.gap, o, O, D);
    else {
      const E = Math.max(1, M - c.at);
      c = { x: c.x * 0.3 + O / E * 0.7, y: c.y * 0.3 + D / E * 0.7, at: M }, t(O, D);
    }
    o = T;
  }
  function _({ pointerId: b, clientX: m, clientY: y, timeStamp: M }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - c.at < tw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const T = u !== null && M - u.at < $_ && Math.hypot(m - u.x, y - u.y) < ew;
    u = T ? null : { x: m, y, at: M }, r({ x: m, y }, T);
  }
  function x({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: _, cancel: x, moved: () => i };
}
const jl = (n) => {
  var t = aw();
  w(n, t);
};
var aw = /* @__PURE__ */ ea('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), rw = /* @__PURE__ */ S('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), sw = /* @__PURE__ */ S('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), ow = /* @__PURE__ */ S('<button class="picture svelte-5g1i2z" type="button"><!></button>'), lw = /* @__PURE__ */ S('<div class="picture svelte-5g1i2z"><!></div>'), iw = /* @__PURE__ */ S('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), cw = /* @__PURE__ */ S('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), uw = /* @__PURE__ */ S('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), dw = /* @__PURE__ */ S("<div><!> <!></div>"), fw = /* @__PURE__ */ S('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), vw = /* @__PURE__ */ S('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), hw = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), gw = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), pw = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z"> </button>'), mw = /* @__PURE__ */ S('<button class="reset svelte-5g1i2z" type="button"> </button>'), _w = /* @__PURE__ */ S('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function ww(n, t) {
  Nt(t, !0);
  const a = (se, Oe = Jt, We = Jt, Mt = Jt) => {
    var jt = sw(), Xt = qe(jt), vn = v(Xt, 2);
    let Hn;
    var lr = v(vn, 2);
    {
      var Zr = (ha) => {
        var mn = rw();
        I(() => ve(mn, "src", e(Ge))), Pt("load", mn, (En) => {
          const qn = (
            /** @type {HTMLImageElement} */
            En.currentTarget
          );
          qn.classList.add("loaded"), p(Z, Math.max(qn.naturalWidth, qn.naturalHeight), !0), p(we, E_(qn.naturalWidth, qn.naturalHeight, Td));
        }), Pt("error", mn, Be), w(ha, mn);
      };
      W(lr, (ha) => {
        Oe().id === e(fe) && e(Ge) && e(Ve) === e(fe) && ha(Zr);
      });
    }
    I(
      (ha, mn, En) => {
        ve(Xt, "src", ha), ve(Xt, "decoding", bn && !Mt() ? "async" : "sync"), ve(vn, "src", mn), ve(vn, "decoding", e(K) >= 0 ? "sync" : "async"), Hn = Ke(vn, 1, "svelte-5g1i2z", null, Hn, En);
      },
      [
        () => Rs(Oe().s),
        () => tl(Oe().s, Math.max(We().w, We().h) * devicePixelRatio),
        () => ({ loaded: e(ee).has(Oe().id) })
      ]
    ), Pt("load", vn, () => p(ee, new Set(e(ee)).add(Oe().id), !0)), w(se, jt);
  };
  let r = oe(t, "frames", 19, () => []), s = oe(t, "cover", 3, null), o = oe(t, "origin", 3, null), l = oe(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = oe(t, "caption", 3, async () => null), c = oe(t, "onsameday", 3, null), u = oe(t, "name", 3, null), d = oe(t, "onfix", 3, () => {
  }), g = oe(t, "fixing", 3, !1), h = oe(t, "still", 3, !1), _ = oe(t, "back", 3, !1), x = oe(t, "forward", 3, !1), b = oe(t, "onstep", 3, () => {
  }), m = oe(t, "onreveal", 3, null), y = oe(t, "ontakeout", 3, null), M = oe(t, "seeingOut", 3, !1), T = oe(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ Q(Ht(document.documentElement.clientWidth)), D = /* @__PURE__ */ Q(Ht(document.documentElement.clientHeight));
  const E = 84, z = 44, H = /* @__PURE__ */ U(() => e(O) < 640), F = /* @__PURE__ */ U(() => e(H) ? 64 : 28), N = /* @__PURE__ */ U(() => e(H) ? 12 : 72), R = /* @__PURE__ */ U(() => r().length > 1), P = /* @__PURE__ */ U(() => e(R) ? `${r().length} photos in this stack` : "One photo"), B = /* @__PURE__ */ U(() => r().findIndex((se) => se.id === s()));
  let j = /* @__PURE__ */ Q(null), ee = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set()));
  const ae = /* @__PURE__ */ U(() => Math.max(0, e(O) - e(N) * 2)), X = /* @__PURE__ */ U(() => Math.max(0, e(D) - e(F) - E)), ne = /* @__PURE__ */ U(() => Kc(r(), e(ae), e(X)));
  let de = /* @__PURE__ */ Q(null);
  const K = /* @__PURE__ */ U(() => q_(r(), e(de))), Y = /* @__PURE__ */ U(() => e(ne).map((se, Oe) => Oe === e(K) ? Kc([r()[Oe]], e(ae), e(X))[0] : se)), $ = /* @__PURE__ */ U(() => e(K) >= 0 ? `${e(K) + 1} of ${r().length}` : `${r().length} photos`), V = /* @__PURE__ */ U(() => r()[e(K) >= 0 ? e(K) : Math.max(0, e(B))]), he = 200, me = 500, ce = /* @__PURE__ */ U(() => e(R) ? e(K) : 0);
  let ue = /* @__PURE__ */ Q(ns), _e = /* @__PURE__ */ Q(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ce = /* @__PURE__ */ Q(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), Z = /* @__PURE__ */ Q(
    0
    // the longer side of the photograph at its own size, once it is here
  ), be = /* @__PURE__ */ Q(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), fe = /* @__PURE__ */ Q(null), we = /* @__PURE__ */ Q(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ge = /* @__PURE__ */ Q(null), Ve = /* @__PURE__ */ Q(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Le = /* @__PURE__ */ U(() => ({ w: e(O), h: e(D) })), Re = (se) => ({
    ...e(Y)[se],
    x: e(Y)[se].x + e(N),
    y: e(Y)[se].y + e(F)
  });
  function et(se) {
    e(ce) < 0 || e(wt) || (se.preventDefault(), !e(be) && (Se(), Wt(), Ee(J_(se), { x: se.clientX, y: se.clientY })));
  }
  function Ee(se, Oe) {
    const We = Re(e(ce)), Mt = V_(We, e(Ie) === e(fe) ? e(Z) : 0, devicePixelRatio);
    p(ue, Z_(e(ue), se, Oe, We, e(Le), Mt)), e(Ie) === e(fe) && e(we).state === "failed" && performance.now() - xe > pt && Ti(te);
  }
  const Xe = 300, nt = 300;
  let gt = 1, Ne = null, Qe = !1, pe = 0, ke = 0, Pe = 0, Fe = !1, Ze = !1, ot = /* @__PURE__ */ Q(
    !1
    // a double tap's change of size is seen to happen
  );
  const kt = nw({
    onpinch(se, Oe, We, Mt) {
      if (e(wt) || e(_e) > 1.01) return;
      if (e(ce) >= 0) {
        const vn = Re(e(ce)), Hn = Ne && {
          x: vn.x + vn.w / 2 + e(ue).x + Ne.x * vn.w * e(ue).scale,
          y: vn.y + vn.h / 2 + e(ue).y + Ne.y * vn.h * e(ue).scale
        };
        Ee(se, Hn ?? Oe), p(ue, fo(e(ue), We, Mt, vn, e(Le)));
        return;
      }
      if (gt *= se, gt < 1.06) return;
      const jt = ut(Oe), Xt = Re(jt);
      Ne = {
        x: (Oe.x - Xt.x) / Xt.w - 0.5,
        y: (Oe.y - Xt.y) / Xt.h - 0.5
      }, Ye(jt, !1);
    },
    onpan(se, Oe) {
      e(ce) >= 0 && e(_e) <= 1.01 && p(ue, fo(e(ue), se, Oe, Re(e(ce)), e(Le)));
    },
    onthrow(se, Oe) {
      if (e(ce) < 0 || e(ue).scale <= 1 || Dt()) return;
      let We = performance.now();
      const Mt = (jt) => {
        const Xt = Math.min(Math.max(jt - We, 0), 32);
        if (We = jt, Pe = 0, e(ce) < 0 || e(wt)) return;
        const vn = e(ue);
        if (p(ue, fo(e(ue), se * Xt, Oe * Xt, Re(e(ce)), e(Le))), Xt && e(
          ue
          // at its edge
        ).x === vn.x && e(ue).y === vn.y) return;
        const Hn = Math.exp(-Xt / nt);
        [se, Oe] = [se * Hn, Oe * Hn], Math.hypot(se, Oe) > 0.03 && (Pe = requestAnimationFrame(Mt));
      };
      Pe = requestAnimationFrame(Mt);
    },
    ontap(se, Oe) {
      if (Qe) return Tn();
      !Oe || e(ce) < 0 || e(wt) || e(_e) > 1.01 || (pe = performance.now() + Xe, Se(), p(ot, !Dt()), e(ue).scale > 1 ? p(ue, ns) : Ee(X_, se));
    }
  });
  function le() {
    cancelAnimationFrame(Pe), Pe = 0, clearTimeout(ke);
  }
  function re(se) {
    se.target.closest(".lane, .actions, .tools") || (Fe = Pe !== 0, le(), p(ot, !1), gt = 1, Ne = null, Qe = !se.target.closest(".frame"), kt.down(se));
  }
  function Ae(se) {
    if (se.pointerType !== "touch") return Ue();
    kt.up(se), (kt.moved() || Fe) && (pe = performance.now() + Xe);
  }
  function je(se, Oe) {
    performance.now() < pe || (se !== e(K) ? Ye(se, Oe.detail === 0) : Ze && Oe.detail !== 0 ? (clearTimeout(ke), ke = setTimeout(() => e(K) >= 0 && !e(wt) && $e(), Xe)) : $e());
  }
  function ct(se) {
    e(ue).scale <= 1 || p(be, { x: se.clientX, y: se.clientY, gone: !1 }, !0);
  }
  function bt(se) {
    if (!e(be)) return;
    const [Oe, We] = [se.clientX - e(be).x, se.clientY - e(be).y];
    !e(be).gone && Math.hypot(Oe, We) < 4 || (p(ue, fo(e(ue), Oe, We, Re(e(ce)), e(Le))), p(be, { x: se.clientX, y: se.clientY, gone: !0 }, !0));
  }
  function Ue() {
    if (e(be)?.gone) {
      const se = (Oe) => Oe.stopPropagation();
      window.addEventListener("click", se, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", se, { capture: !0 }));
    }
    p(be, null);
  }
  const Ie = /* @__PURE__ */ U(() => r()[e(ce)]?.id);
  Tt(() => {
    e(Ie), p(ue, ns), p(be, null), p(ot, !1), le(), yn(() => e(we).state) === "loading" && p(fe, null);
  });
  function ut({ x: se, y: Oe }) {
    const We = (Mt) => {
      const jt = Re(Mt);
      return Math.hypot(jt.x + jt.w / 2 - se, jt.y + jt.h / 2 - Oe);
    };
    return r().reduce((Mt, jt, Xt) => We(Xt) < We(Mt) ? Xt : Mt, 0);
  }
  const ht = () => !bn || A_(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), St = /* @__PURE__ */ U(() => {
    const se = e(ue).scale * e(_e);
    if (e(wt) || se <= 1.01 && (e(ce) < 0 || !ht())) return null;
    const { x: Oe, y: We } = e(Ce), Mt = window.visualViewport, jt = e(ce) < 0 ? ut({ x: Oe + Mt.width / 2, y: We + Mt.height / 2 }) : e(ce);
    return e(Y)[jt] && Kh(Math.max(e(Y)[jt].w, e(Y)[jt].h) * devicePixelRatio * se) ? r()[jt].id : null;
  });
  Tt(() => {
    const se = e(St) ?? (e(ce) >= 0 && !e(wt) && ht() ? e(Ie) : null);
    if (!se) return;
    const Oe = setTimeout(() => p(fe, se, !0), e(St) ? he : me);
    return () => clearTimeout(Oe);
  }), Tt(() => {
    e(St) && p(Ve, e(St), !0);
  });
  const pt = 1e3;
  let te = /* @__PURE__ */ Q(0), xe = 0;
  function Be() {
    xe = performance.now(), p(we, { state: "failed" });
  }
  Tt(() => {
    e(te);
    const se = e(fe), Oe = yn(() => r().find((jt) => jt.id === se)?.s);
    if (p(Z, 0), p(we, { state: null }), !Oe) return;
    const We = new AbortController();
    let Mt = null;
    return p(we, { state: "loading", share: null }), M_(Gh(Oe), (jt) => !We.signal.aborted && p(we, { state: "loading", share: jt }), We.signal).then((jt) => {
      We.signal.aborted || (jt ? p(Ge, Mt = URL.createObjectURL(jt), !0) : p(we, { state: "most" }));
    }).catch(() => We.signal.aborted || Be()), () => {
      We.abort(), p(Ge, null), Mt && URL.revokeObjectURL(Mt);
    };
  }), kn(() => {
    const se = window.visualViewport, Oe = () => {
      e(_e) !== se.scale && Wt(), p(_e, se.scale, !0), p(Ce, { x: se.offsetLeft, y: se.offsetTop });
    };
    Oe();
    for (const We of ["resize", "scroll"]) se.addEventListener(We, Oe);
    return () => {
      for (const We of ["resize", "scroll"]) se.removeEventListener(We, Oe);
    };
  });
  function at(se, Oe, We) {
    const Mt = se.id === s() || We === e(K) ? o() : l().get(se.id);
    return Mt ? Gc(
      {
        x: Mt.left - e(N),
        y: Mt.top - e(_t) - e(F),
        w: Mt.width,
        h: Mt.height
      },
      Oe
    ) : null;
  }
  let mt = window.scrollY, _t = /* @__PURE__ */ Q(0);
  Tt(() => {
    o(), mt = window.scrollY;
  });
  let lt = /* @__PURE__ */ Q(null);
  const At = /* @__PURE__ */ U(() => e(V)?.id);
  Tt(() => {
    const se = e(At);
    let Oe = !0;
    const We = setTimeout(
      async () => {
        const Mt = await i()(se);
        Oe && p(lt, Mt, !0);
      },
      90
    );
    return () => {
      Oe = !1, clearTimeout(We);
    };
  });
  const De = 220, vt = 110, Dt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Rt = /* @__PURE__ */ Q(null), xt = null, Gt = 0;
  const an = (se) => e(j)?.querySelectorAll(".frame")[se];
  function Se() {
    xt?.cancel(), xt = null, p(Rt, null);
  }
  async function Me(se, Oe) {
    const We = e(j).querySelector(".frames").getBoundingClientRect(), Mt = an(se).getBoundingClientRect();
    if (Se(), p(de, Oe, !0), Dt() || (p(Rt, r()[se].id, !0), await Sr(), !e(
      j
      // closed meanwhile
    ))) return;
    const jt = {
      x: Mt.left - We.left,
      y: Mt.top - We.top,
      w: Mt.width,
      h: Mt.height
    }, Xt = an(se)?.animate({ transform: [Gc(jt, e(Y)[se]) ?? "none", "none"] }, {
      duration: De,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Xt) return Se();
    xt = Xt, Xt.onfinish = () => xt === Xt && Se();
  }
  let tt = !1;
  function Ye(se, Oe) {
    e(wt) || (tt = Oe, Me(se, { id: r()[se].id, at: se }), e(j).focus({ preventScroll: !0 }));
  }
  async function $e() {
    const se = e(K);
    p(ue, ns), await Me(se, null), tt && e(j) && an(se)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function it(se) {
    const Oe = e(K) + se;
    Oe < 0 || Oe >= r().length || (Se(), p(de, { id: r()[Oe].id, at: Oe }, !0));
  }
  Tt(() => {
    e(K), r().length < 2 && p(de, null), Sr().then(() => {
      document.activeElement === document.body && e(j)?.focus({ preventScroll: !0 });
    });
  });
  const Et = 1600;
  let Ut = /* @__PURE__ */ Q(!1), Ot = 0;
  function Wt() {
    p(Ut, !1), clearTimeout(Ot), Ot = setTimeout(() => p(Ut, !0), Et);
  }
  const zt = 220;
  let wt = /* @__PURE__ */ Q(!1), Ft = 0;
  const cn = 2400, Mn = /* @__PURE__ */ U(() => e(we).state !== null && e(we).state !== "loading");
  let fn = /* @__PURE__ */ Q(!1);
  Tt(() => {
    if (!e(Mn)) return;
    p(fn, !0);
    const se = setTimeout(() => p(fn, !1), cn);
    return () => {
      clearTimeout(se), p(fn, !1);
    };
  });
  const Cn = /* @__PURE__ */ U(() => e(we).state !== null && e(ue).scale * e(_e) > 1.01 && !e(wt) && (e(ce) < 0 || e(Ie) === e(fe)) && (!e(Mn) || e(fn) || !e(Ut)));
  function Tn() {
    e(wt) || (Se(), p(ue, ns), p(_t, window.scrollY - mt), p(wt, !0), Ft = setTimeout(T(), zt));
  }
  function Vt(se, Oe = !1) {
    if (e(wt)) return;
    if (e(K) < 0) {
      b()(se, Oe);
      return;
    }
    const We = performance.now();
    Oe && We - Gt < vt || (Gt = We, it(se));
  }
  function gn(se) {
    const Oe = [...e(j).querySelectorAll("button:not(:disabled)")].filter((jt) => jt.checkVisibility({ visibilityProperty: !0 })), We = Oe.indexOf(document.activeElement), Mt = We >= 0 || document.activeElement === e(j);
    (se.shiftKey ? We > 0 : Mt && We < Oe.length - 1) || (se.preventDefault(), Oe.at(se.shiftKey ? -1 : 0)?.focus());
  }
  function $t(se) {
    if (!(se.altKey || se.ctrlKey || se.metaKey)) {
      if (se.key === "Tab") {
        gn(se);
        return;
      }
      if (se.key === "Escape") {
        e(ue).scale > 1 ? p(ue, ns) : e(K) >= 0 && !e(wt) ? $e() : Tn();
        return;
      }
      if ((se.key === "Enter" || se.key === " ") && se.target === e(j)) {
        if (se.preventDefault(), se.repeat || !e(R)) return;
        e(K) >= 0 ? $e() : Ye(Math.max(0, e(B)), !1);
        return;
      }
      se.key !== "ArrowLeft" && se.key !== "ArrowRight" || (se.preventDefault(), Vt(se.key === "ArrowLeft" ? -1 : 1, se.repeat));
    }
  }
  function Qt(se) {
    if (!(se.button !== 0 || !e(j).contains(se.target))) {
      if (Ze = se.pointerType === "touch", Ze) return re(se);
      se.target.closest(".frame.near") && ct(se), se.target.closest(".frame, .lane, .actions") || Tn();
    }
  }
  kn(() => _s(Tn)), Tt(() => e(K) >= 0 ? _s(() => !e(wt) && $e()) : void 0), kn(() => (e(j)?.focus(), Wt(), () => {
    xt?.cancel(), le(), clearTimeout(Ot), clearTimeout(Ft);
  }));
  var en = _w();
  Pt("keydown", pn, $t), Pt("pointerdown", pn, Qt), Pt("pointermove", pn, (se) => (Wt(), se.pointerType === "touch" ? kt.move(se) : bt(se))), Pt("pointerup", pn, Ae), Pt("pointercancel", pn, (se) => (kt.cancel(se), Ue()));
  let ra, sa;
  var xn = f(en);
  let da, rr;
  yt(xn, 31, r, (se) => se.id, (se, Oe, We) => {
    var Mt = dw();
    let jt, Xt;
    var vn = f(Mt);
    {
      var Hn = (mn) => {
        var En = ow(), qn = f(En);
        a(qn, () => e(Oe), () => e(Y)[e(We)], () => e(We) === e(B)), I(() => ve(En, "aria-label", e(We) === e(K) ? "Back to the whole stack" : `Enlarge photo ${e(We) + 1} of ${r().length}${e(We) === e(B) ? ", the cover" : ""}`)), J("click", En, (ir) => je(e(We), ir)), w(mn, En);
      }, lr = (mn) => {
        var En = lw(), qn = f(En);
        a(qn, () => e(Oe), () => e(Y)[e(We)], () => !0), w(mn, En);
      };
      W(vn, (mn) => {
        e(R) ? mn(Hn) : mn(lr, -1);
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
            var k = iw(), A = f(k);
            jl(A), w(Ea, k);
          }, Js = (Ea) => {
            var k = cw(), A = f(k);
            jl(A), J("click", k, () => d()("cover", e(Oe))), w(Ea, k);
          };
          W(ir, (Ea) => {
            e(We) === e(B) ? Ea(Qr) : Ea(Js, -1);
          });
        }
        var Rr = v(ir, 2);
        I(() => qn = Ke(En, 1, "tools svelte-5g1i2z", null, qn, {
          small: e(Y)[e(We)].w < 264,
          tiny: e(Y)[e(We)].w < 130
        })), J("click", Rr, () => d()("remove", e(Oe))), w(mn, En);
      };
      W(Zr, (mn) => {
        e(R) && u() && mn(ha);
      });
    }
    I(
      (mn, En) => {
        jt = Ke(Mt, 1, "frame svelte-5g1i2z", null, jt, mn), Xt = Zt(Mt, "", Xt, En);
      },
      [
        () => ({
          cover: e(We) === e(B),
          large: e(We) === e(K),
          top: e(Oe).id === e(Rt),
          near: e(We) === e(ce) && e(ue).scale > 1,
          eased: e(We) === e(ce) && e(ot),
          held: e(We) === e(ce) && e(be) !== null,
          flies: e(We) === e(B) || l().has(e(Oe).id) || e(wt) && e(We) === e(K)
        }),
        () => ({
          left: `${e(Y)[e(We)].x ?? ""}px`,
          top: `${e(Y)[e(We)].y ?? ""}px`,
          width: `${e(Y)[e(We)].w ?? ""}px`,
          height: `${e(Y)[e(We)].h ?? ""}px`,
          "--flight": at(e(Oe), e(Y)[e(We)], e(We)),
          scale: e(We) === e(ce) && e(ue).scale > 1 ? e(ue).scale : null,
          translate: e(We) === e(ce) && e(ue).scale > 1 ? `${e(ue).x}px ${e(ue).y}px` : null
        })
      ]
    ), $v(Mt, () => k_, () => ({ duration: e(K) >= 0 || Dt() ? 0 : 220 })), w(se, Mt);
  });
  var Xn = v(xn, 2);
  let He;
  var wa = f(Xn);
  {
    var Hr = (se) => {
      var Oe = fw(), We = f(Oe);
      I(() => L(We, e($))), w(se, Oe);
    };
    W(wa, (se) => {
      e(R) && se(Hr);
    });
  }
  var qr = v(wa, 2), Er = f(qr), fa = v(qr, 2);
  {
    var Ur = (se) => {
      var Oe = vw(), We = qe(Oe);
      let Mt;
      var jt = f(We);
      jl(jt);
      var Xt = v(jt, 1, !0), vn = v(We, 2), Hn = f(vn);
      I(() => {
        Mt = Ke(We, 1, "crown svelte-5g1i2z", null, Mt, { on: e(K) === e(B) }), ve(We, "aria-disabled", e(K) === e(B)), L(Xt, e(K) === e(B) ? "Cover" : "Make cover"), L(Hn, e(H) ? "Take out" : "Take out of stack");
      }), J("click", We, () => e(K) !== e(B) && d()("cover", e(V))), J("click", vn, () => d()("remove", e(V))), w(se, Oe);
    }, Tr = (se) => {
      var Oe = hw(), We = v(f(Oe)), Mt = f(We);
      I(
        (jt) => {
          Oe.disabled = !e(lt)?.day, L(Mt, jt);
        },
        [() => e(lt)?.day ? ft(e(lt).count) : ""]
      ), J("click", Oe, () => c()(s())), w(se, Oe);
    };
    W(fa, (se) => {
      e(K) >= 0 && u() ? se(Ur) : c() && se(Tr, 1);
    });
  }
  var sr = v(fa, 2);
  {
    var bs = (se) => {
      var Oe = gw();
      I(() => ve(Oe, "title", e(R) && e(K) < 0 ? "Show the cover in its folder" : null)), J("click", Oe, () => m()(e(V))), w(se, Oe);
    };
    W(sr, (se) => {
      m() && !(e(H) && e(K) >= 0) && se(bs);
    });
  }
  var Wr = v(sr, 2);
  {
    var Yr = (se) => {
      var Oe = pw(), We = f(Oe);
      I(() => L(We, M() ? "Put back" : "Take out")), J("click", Oe, () => y()(e(V))), w(se, Oe);
    };
    W(Wr, (se) => {
      y() && (!e(R) || e(K) >= 0) && se(Yr);
    });
  }
  var or = v(Wr, 2);
  {
    var Kr = (se) => {
      var Oe = mw(), We = f(Oe);
      I(() => L(We, e(R) ? "Reset stack" : "Put back in stack")), J("click", Oe, () => d()("reset")), w(se, Oe);
    }, Xs = /* @__PURE__ */ U(() => e(K) < 0 && u() && (e(R) || B_(u())));
    W(or, (se) => {
      e(Xs) && se(Kr);
    });
  }
  On(Xn, (se) => Ln?.(se));
  var Gr = v(Xn, 2);
  N_(Gr, fh(() => e(we), {
    get shown() {
      return e(Cn);
    },
    get corner() {
      return e(Ce);
    },
    get pinch() {
      return e(_e);
    }
  }));
  var Ya = v(Gr, 2);
  let Ma, Vr;
  var va = f(Ya);
  On(va, (se) => Ln?.(se));
  var Ar = v(Ya, 2);
  let Xr, Jr;
  var rn = f(Ar);
  On(rn, (se) => Ln?.(se));
  var Da = v(Ar, 2);
  let ta;
  var Ka = f(Da);
  On(Ka, (se) => Ln?.(se)), Bn(en, (se) => p(j, se), () => e(j)), I(
    (se) => {
      ra = Ke(en, 1, "glass pane svelte-5g1i2z", null, ra, {
        resting: e(Ut),
        leaving: e(wt),
        still: h(),
        fixing: g()
      }), ve(en, "aria-label", e(P)), sa = Zt(en, "", sa, {
        "--leave": "220ms",
        "touch-action": e(_e) > 1.01 ? "auto" : "none"
      }), da = Ke(xn, 1, "frames svelte-5g1i2z", null, da, { one: e(K) >= 0, moving: e(Rt) !== null }), rr = Zt(xn, "", rr, { inset: `${e(F) ?? ""}px ${e(N) ?? ""}px 84px` }), He = Ke(Xn, 1, "glass actions svelte-5g1i2z", null, He, { narrow: e(H) }), L(Er, se), Ma = Ke(Ya, 1, "lane svelte-5g1i2z", null, Ma, { narrow: e(H) }), Vr = Zt(Ya, "", Vr, {
        width: "44px",
        left: `${(e(H) ? e(N) : (e(N) - z) / 2) ?? ""}px`
      }), ve(va, "title", `${e(K) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(va, "aria-label", e(K) >= 0 ? "Previous in this stack" : "Previous"), va.disabled = e(K) >= 0 ? e(K) === 0 : !_(), Xr = Ke(Ar, 1, "lane svelte-5g1i2z", null, Xr, { narrow: e(H) }), Jr = Zt(Ar, "", Jr, {
        width: "44px",
        right: `${(e(H) ? e(N) : (e(N) - z) / 2) ?? ""}px`
      }), ve(rn, "title", `${e(K) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(rn, "aria-label", e(K) >= 0 ? "Next in this stack" : "Next"), rn.disabled = e(K) >= 0 ? e(K) === r().length - 1 : !x(), ta = Zt(Da, "", ta, {
        width: "44px",
        right: `${(e(H) ? e(N) : (e(N) - z) / 2) ?? ""}px`
      }), ve(Ka, "title", e(K) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? wr(e(lt).day, e(H) ? "short" : "long") : ""
    ]
  ), Pt("wheel", en, et), J("click", va, () => Vt(-1)), J("click", rn, () => Vt(1)), J("click", Ka, Tn), jr(en, "clientWidth", (se) => p(O, se)), jr(en, "clientHeight", (se) => p(D, se)), w(n, en), It();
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
      var _ = bw(), x = f(_);
      I(() => L(x, e(s))), w(h, _);
    }, g = (h) => {
      var _ = aa(), x = qe(_);
      {
        var b = (y) => {
          var M = yw(), T = f(M);
          I(
            (O) => L(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), w(y, M);
        }, m = (y) => {
          var M = kw(), T = f(M), O = f(T), D = v(T, 2), E = f(D);
          I(
            (z) => {
              L(O, z), L(E, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), w(y, M);
        };
        W(x, (y) => {
          e(a).worklist === 0 ? y(b) : y(m, -1);
        });
      }
      w(h, _);
    };
    W(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  I(() => {
    i.disabled = e(r), L(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), w(n, l), It();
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
  var _ = Cw(), x = qe(_), b = f(x), m = f(b), y = v(b, 2);
  {
    var M = (V) => {
      var he = Mw();
      let me;
      var ce = f(he);
      I(() => {
        me = Ke(he, 1, "link svelte-1xjbga", null, me, { bad: e(r).state === "failed" }), L(ce, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", he, () => p(s, !0)), w(V, he);
    };
    W(y, (V) => {
      e(r) && e(r).state !== "idle" && V(M);
    });
  }
  var T = v(x, 2), O = f(T), D = f(O), E = f(D), z = v(D, 2);
  {
    var H = (V) => {
      var he = Ew(), me = f(he);
      I(() => L(me, e(o))), w(V, he);
    };
    W(z, (V) => {
      e(o) && V(H);
    });
  }
  var F = v(z, 2), N = f(F);
  {
    var R = (V) => {
      var he = dn();
      I(() => L(he, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), w(V, he);
    }, P = (V) => {
      var he = dn("The grid now matches your rules.");
      w(V, he);
    }, B = (V) => {
      var he = dn("This can take a few minutes. You can close this and it carries on.");
      w(V, he);
    };
    W(N, (V) => {
      e(r)?.state === "failed" ? V(R) : e(r)?.state === "done" ? V(P, 1) : e(c) && V(B, 2);
    });
  }
  var j = v(F, 2);
  {
    var ee = (V) => {
      var he = Tw(), me = f(he);
      I(() => L(me, e(r).error)), w(V, he);
    };
    W(j, (V) => {
      e(r)?.state === "failed" && V(ee);
    });
  }
  var ae = v(j, 2);
  yt(ae, 21, () => e(r)?.steps ?? [], Ba, (V, he) => {
    var me = Ow(), ce = f(me), ue = f(ce), _e = f(ue);
    {
      var Ce = (Xe) => {
        var nt = Aw();
        w(Xe, nt);
      }, Z = (Xe) => {
        var nt = Rw();
        w(Xe, nt);
      }, be = (Xe) => {
        var nt = Pw();
        I(() => ve(nt, "r", e(he).state === "running" ? 4 : 2)), w(Xe, nt);
      };
      W(_e, (Xe) => {
        e(he).state === "done" ? Xe(Ce) : e(he).state === "failed" ? Xe(Z, 1) : Xe(be, -1);
      });
    }
    var fe = v(ce, 2), we = f(fe), Ge = v(we), Ve = f(Ge), Le = v(fe, 2), Re = f(Le), et = v(Le, 2);
    {
      var Ee = (Xe) => {
        var nt = zw(), gt = v(f(nt), 2), Ne = f(gt);
        I(
          (Qe) => {
            nt.open = e(he).state === "failed", L(Ne, Qe);
          },
          [() => e(he).log.join(`
`)]
        ), w(Xe, nt);
      };
      W(et, (Xe) => {
        e(he).log.length && Xe(Ee);
      });
    }
    I(() => {
      Ke(me, 1, pl(e(he).state), "svelte-1xjbga"), L(we, a[e(he).name] ?? e(he).name), L(Ve, `, ${e(he).state ?? ""}`), L(Re, e(he).seconds === null ? "" : e(he).seconds + " s");
    }), w(V, me);
  });
  var X = v(ae, 2);
  {
    var ne = (V) => {
      var he = Lw(), me = v(f(he), 6), ce = f(me);
      I(() => L(ce, `python -m photolib.restore_state ${e(u) ?? ""}`)), w(V, he);
    };
    W(X, (V) => {
      e(u) && V(ne);
    });
  }
  var de = v(X, 2), K = f(de), Y = f(K), $ = v(K, 2);
  hl($, !0), Bn(T, (V) => p(l, V), () => e(l)), I(() => {
    b.disabled = e(c), L(m, e(c) ? "Applying…" : "Apply to grid"), L(E, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), J("click", b, h), Pt("close", T, () => p(s, !1)), J("click", T, (V) => V.target === e(l) && p(s, !1)), J("click", $, () => p(s, !1)), w(n, _), It();
}
Bt(["click"]);
var Iw = /* @__PURE__ */ S('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Xc = /* @__PURE__ */ S("<option> </option>"), Dw = /* @__PURE__ */ S('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), jw = /* @__PURE__ */ S('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Fw(n, t) {
  Nt(t, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ U(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ U(() => !!a() && a().op !== "is null"), _ = /* @__PURE__ */ U(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : e(_) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, D = Qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const E = `${ft(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${D})`;
    return O > 0 ? `Excludes ${E} more.` : `Brings back ${E}.`;
  });
  function b(O, D) {
    const E = { ...a(), [O]: D };
    if (O === "column") {
      const z = i[D] ?? ["="];
      z.includes(E.op) || (E.op = z[0]), E.value = d.has(D) ? 0 : "";
    }
    O === "op" && D === "is null" && (E.value = null), O === "value" && d.has(E.column) && (E.value = Number(D) || 0), t.onedit(E);
  }
  var m = aa(), y = qe(m);
  {
    var M = (O) => {
      var D = Iw(), E = f(D), z = f(E), H = v(E, 2);
      I((F) => L(z, `Showing ${F ?? ""}.`), [() => rl(a()).toLowerCase()]), J("click", H, function(...F) {
        t.onclear?.apply(this, F);
      }), w(O, D);
    }, T = (O) => {
      var D = jw(), E = f(D), z = f(E), H = f(z);
      H.value = H.__value = "exclude";
      var F = v(H);
      F.value = F.__value = "include";
      var N;
      Co(z);
      var R = v(z, 2);
      yt(R, 21, () => l, Ba, (Z, be) => {
        var fe = Xc(), we = f(fe), Ge = {};
        I(() => {
          L(we, c[e(be)]), Ge !== (Ge = e(be)) && (fe.value = (fe.__value = e(be)) ?? "");
        }), w(Z, fe);
      });
      var P;
      Co(R);
      var B = v(R, 2);
      yt(B, 21, () => e(g), Ba, (Z, be) => {
        var fe = Xc(), we = f(fe), Ge = {};
        I(() => {
          L(we, u[e(be)]), Ge !== (Ge = e(be)) && (fe.value = (fe.__value = e(be)) ?? "");
        }), w(Z, fe);
      });
      var j;
      Co(B);
      var ee = v(B, 2);
      {
        var ae = (Z) => {
          var be = Dw();
          I(() => gr(be, a().value ?? "")), J("input", be, (fe) => b("value", fe.currentTarget.value)), w(Z, be);
        };
        W(ee, (Z) => {
          e(h) && Z(ae);
        });
      }
      var X = v(ee, 2), ne = f(X);
      ne.value = ne.__value = "end";
      var de = v(ne);
      de.value = de.__value = "0";
      var K;
      Co(X);
      var Y = v(E, 2), $ = f(Y), V = f($), he = f(V), me = v(V, 2), ce = f(me), ue = v($, 2), _e = f(ue), Ce = v(ue, 2);
      I(
        (Z, be, fe) => {
          N !== (N = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", io(z, a().decision ?? "exclude")), P !== (P = a().column) && (R.value = (R.__value = a().column) ?? "", io(R, a().column)), j !== (j = a().op) && (B.value = (B.__value = a().op) ?? "", io(B, a().op)), K !== (K = Z) && (X.value = (X.__value = Z) ?? "", io(X, Z)), L(he, e(x)), ve(me, "title", be), L(ce, fe), ue.disabled = r(), L(_e, r() ? "Saving…" : e(_) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => f1(a()),
          () => rl(a())
        ]
      ), J("change", z, (Z) => b("decision", Z.currentTarget.value)), J("change", R, (Z) => b("column", Z.currentTarget.value)), J("change", B, (Z) => b("op", Z.currentTarget.value)), J("change", X, (Z) => b("at", Z.currentTarget.value)), J("click", ue, function(...Z) {
        t.onconfirm?.apply(this, Z);
      }), J("click", Ce, function(...Z) {
        t.onclear?.apply(this, Z);
      }), w(O, D);
    };
    W(y, (O) => {
      a() && t.screen.rule === !1 ? O(M) : a() && O(T, 1);
    });
  }
  w(n, m), It();
}
Bt(["click", "change", "input"]);
var Bw = /* @__PURE__ */ S('<span class="svelte-aof9c2"> </span>'), Hw = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), qw = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Uw = /* @__PURE__ */ S('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Ww(n, t) {
  Nt(t, !0);
  let a = oe(t, "rules", 19, () => []), r = oe(t, "unmatched", 3, null), s = oe(t, "busy", 3, !1);
  var o = Uw(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var m = Bw(), y = f(m);
      I(() => L(y, a().length)), w(b, m);
    };
    W(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  yt(h, 19, a, (b) => b.id, (b, m, y) => {
    var M = Hw(), T = f(M), O = f(T), D = v(T, 2), E = f(D), z = v(D, 2);
    let H;
    var F = f(z), N = v(z, 2), R = f(N), P = v(N, 2), B = f(P), j = v(B, 2), ee = v(j, 2);
    I(
      (ae, X, ne) => {
        L(O, e(y) + 1), ve(D, "title", e(m).predicate), L(E, ae), H = Ke(z, 1, "dec svelte-aof9c2", null, H, { exclude: e(m).decision === "exclude" }), L(F, e(m).decision === "exclude" ? "Exclude" : "Keep"), L(R, `${X ?? ""} files · ${ne ?? ""}`), B.disabled = s() || e(y) === 0, ve(B, "aria-label", `Move rule ${e(y) + 1} up`), j.disabled = s() || e(y) === a().length - 1, ve(j, "aria-label", `Move rule ${e(y) + 1} down`), ee.disabled = s(), ve(ee, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => rl(e(m).term),
        () => ft(e(m).paths),
        () => Qn(e(m).bytes)
      ]
    ), J("click", B, () => t.onmove(e(m), e(y) - 1)), J("click", j, () => t.onmove(e(m), e(y) + 1)), J("click", ee, () => t.ondelete(e(m))), w(b, M);
  });
  var _ = v(h, 2);
  {
    var x = (b) => {
      var m = qw(), y = v(f(m), 6), M = f(y);
      I((T, O) => L(M, `${T ?? ""} files · ${O ?? ""}`), [
        () => ft(r().paths),
        () => Qn(r().bytes)
      ]), w(b, m);
    };
    W(_, (b) => {
      r() && b(x);
    });
  }
  I(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), w(n, o), It();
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
    update(u, d, g, h, _ = null, x = !1, b = Vs) {
      (!(d === r && g === s && _ === o && x === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = _, l = x, i = b), n = u, !(r <= 0) && (a = Ko(t, n, a, r, h, s, o, l, i));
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
  const h = br(n[d], t, a, r)[s - n[d].from], _ = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: _ };
  const x = (y) => Math.max(y.x - _, _ - y.x - y.w, 0);
  return { at: br(n[g], t, a, r).reduce(
    (y, M) => x(M) < x(y) ? M : y
  ).index, goal: _ };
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
  let _ = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const m = { year: b.year, y: _, tall: u + (b === g ? 12 * c : 0), slots: Array(12).fill(null) }, y = b === g ? c : Math.max(0, u - c) / 12;
    for (const M of b.held) {
      const T = Number(M.day.slice(5, 7)) - 1, O = l ? 11 - T : T;
      m.slots[O] = { ...M, y: _ + c + O * y, tall: y };
    }
    return _ += m.tall, m;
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
  let a = oe(t, "months", 19, () => []), r = oe(t, "hidden", 3, !1);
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
  const g = /* @__PURE__ */ U(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ U(() => Qw(a(), e(g), e(l), e(d))), _ = /* @__PURE__ */ U(() => e(h).rungs), x = /* @__PURE__ */ U(() => e(i) === null || !e(_).length ? null : Bl(e(h), e(i))), b = /* @__PURE__ */ U(() => {
    const R = Array.from({ length: 12 }, (P, B) => zg(`2001-${String(B + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? R.reverse() : R;
  });
  Tt(() => {
    const R = e(o)?.slice(0, 4);
    if (e(c) || !R) return;
    const P = setTimeout(() => p(d, R, !0), s);
    return () => clearTimeout(P);
  });
  let m = null;
  Tt(() => {
    r() || !a().length || (m = null, yn(M));
  });
  function y({ day: R, top: P }) {
    window.scrollTo(0, P), m = { day: R, y: window.scrollY }, M();
  }
  function M() {
    m?.y !== window.scrollY && (m = null);
    const R = m ? m.day : t.dayAt(window.scrollY);
    R !== void 0 && R?.slice(0, 7) !== e(o)?.slice(0, 7) && p(o, R, !0), e(o) && p(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Tt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), kn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const T = (R) => Math.max(0, Math.min(e(l), R.clientY - R.currentTarget.getBoundingClientRect().top));
  function O(R) {
    R.button !== 0 || !e(_).length || (R.preventDefault(), R.currentTarget.setPointerCapture(R.pointerId), p(c, !0), p(i, T(R), !0), y(Bl(e(h), e(i))));
  }
  function D(R) {
    const P = e(i);
    p(i, T(R), !0), e(c) && e(i) !== P && y(Bl(e(h), e(i)));
  }
  function E(R) {
    p(c, !1), p(i, null), R.pointerType !== "mouse" && p(u, !1);
  }
  function z() {
    e(c) || (p(u, !1), p(i, null));
  }
  var H = tb();
  let F, N;
  yt(H, 21, () => a().length > 1 ? e(_) : [], (R) => R.year, (R, P) => {
    const B = /* @__PURE__ */ U(() => e(o)?.startsWith(e(P).year));
    var j = eb();
    let ee, ae;
    var X = f(j);
    let ne;
    var de = f(X), K = v(X, 2);
    yt(K, 17, () => e(P).slots, Ba, (Y, $, V) => {
      var he = $w();
      let me;
      Zt(he, "", {}, { "--slot": V + 1 });
      var ce = f(he);
      I(
        (ue) => {
          me = Ke(he, 1, "svelte-13u5rpl", null, me, ue), L(ce, e($) ? e(b)[V] : "");
        },
        [
          () => ({
            none: !e($),
            here: e(B) && e($)?.day.startsWith(e(o).slice(0, 7)),
            aim: e($) && e($).day === e(x)?.day
          })
        ]
      ), w(Y, he);
    }), I(
      (Y, $) => {
        ee = Ke(j, 1, "rung svelte-13u5rpl", null, ee, { open: e(h).named && e(P).year === e(d) }), ae = Zt(j, "", ae, { "--y": `${e(P).y ?? ""}px` }), ne = Ke(X, 1, "svelte-13u5rpl", null, ne, Y), L(de, $);
      },
      [
        () => ({
          here: e(B),
          aim: e(x)?.day.startsWith(e(P).year)
        }),
        () => e(P).year.slice(2)
      ]
    ), w(R, j);
  }), I(() => {
    F = Ke(H, 1, "edge svelte-13u5rpl", null, F, { using: e(u) }), ve(H, "hidden", r()), N = Zt(H, "", N, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Pt("pointerenter", H, () => p(u, !0)), J("pointerdown", H, O), J("pointermove", H, D), J("pointerup", H, E), Pt("pointercancel", H, E), Pt("pointerleave", H, z), jr(H, "clientHeight", (R) => p(l, R)), w(n, H), It();
}
Bt(["pointerdown", "pointermove", "pointerup"]);
const ls = 640, ab = ls * ls / 2, dr = 32, Zc = 24, Qc = 8, rb = 3, sb = 15e3, ob = 2, lb = 4, ib = 80;
function cb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), b = 0, m = 0, y = 0, M = 0, T = !1, O = !1;
  function D(P) {
    if (!O) {
      g = P.slice(0, dr * (T ? s.length : Zc)), h = new Set(g);
      for (let B = g.length - 1; B >= 0; B--) {
        const j = o.get(g[B]);
        j !== void 0 && (o.delete(g[B]), o.set(g[B], j));
      }
      E();
    }
  }
  function E() {
    const P = performance.now();
    for (; !O && y < rb && u.length < Qc * 2; ) {
      const B = [];
      for (const j of g)
        if (!(o.has(j) || i.has(j) || P - (c.get(j) ?? -1 / 0) < sb) && B.push(j) === Qc)
          break;
      if (!B.length) return;
      for (const j of B) i.add(j);
      z(B);
    }
  }
  async function z(P) {
    y++;
    try {
      const B = await fetch("/g?l=" + P.join("."));
      if (!B.ok) throw new Error(String(B.status));
      const j = new Uint8Array(await B.arrayBuffer());
      let ee = P.length;
      P.forEach((ae, X) => {
        if (j[X] !== 1) {
          c.set(ae, performance.now()), i.delete(ae);
          return;
        }
        u.push({ hash: ae, data: j.subarray(ee, ee += ab) });
      });
    } catch {
      for (const B of P)
        c.set(B, performance.now()), i.delete(B);
    }
    y--, !O && (u.length && !M && (M = requestAnimationFrame(N)), E());
  }
  function H() {
    for (; !T; ) F();
    if (l.length) return l.pop();
    for (const [P, B] of o)
      if (!(h.has(P) || _.has(P)))
        return o.delete(P), B;
    return null;
  }
  function F() {
    const P = n.createTexture();
    if (n.bindTexture(r, P), n.texStorage3D(r, 1, t, ls, ls, dr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(P), T = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const B = s.push(P) * dr - dr;
    for (let j = dr - 1; j >= 0; j--) l.push(B + j);
    T = s.length === Zc;
  }
  function N() {
    if (M = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const P = performance.now() + 2;
    for (; u.length && d.length < lb && performance.now() < P; ) {
      for (let B = 0; B < ob && u.length; ) {
        const { hash: j, data: ee } = u.shift();
        if (i.delete(j), !h.has(j)) continue;
        const ae = H();
        if (ae === null) {
          c.set(j, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ae / dr)]), n.compressedTexSubImage3D(r, 0, 0, 0, ae % dr, ls, ls, 1, t, ee), o.set(j, ae), x.add(j), B++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (M = requestAnimationFrame(N)), x.size && !m && (m = setTimeout(R, Math.max(0, b + ib - performance.now()))), E();
  }
  function R() {
    m = 0, b = performance.now();
    const P = x;
    x = /* @__PURE__ */ new Set(), a(P);
  }
  return {
    SIDE: ls,
    want: D,
    /** Where a photograph's is, or null. */
    find(P) {
      const B = o.get(P);
      return B === void 0 ? null : { texture: s[Math.floor(B / dr)], layer: B % dr };
    },
    /** These stay where they are until something else is pinned. */
    pin(P) {
      _ = P;
    },
    stop() {
      O = !0, cancelAnimationFrame(M), clearTimeout(m), u.length = 0, o.clear();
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
  let _ = 0, x = !1, b = !1;
  r.useProgram(o);
  const m = (Ne) => r.getUniformLocation(o, Ne), y = m("size"), M = m("from"), T = m("to"), O = m("turn"), D = m("spread"), E = m("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ne of nu.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const H = cb(r, l, (Ne) => {
    for (const Qe of Ne) _e.has(Qe) && (Z = !0);
    Z && t.arrived();
  }), F = [];
  let N = 0, R = !1, P = 0, B = 0;
  function j() {
    for (; !b && !x && !R && N < eu && N + F.length < eu + vb; ) {
      const Ne = t.next(fb);
      if (!Ne.length) break;
      for (const Qe of Ne) d.add(Qe);
      ae(Ne);
    }
    b || N || F.length || (g.size && !x && !B && P < gb && (B = setTimeout(ee, hb * 2 ** Math.min(P++, 4))), t.idle());
  }
  function ee() {
    clearTimeout(B), B = 0, R = !1;
    for (const Ne of g) d.delete(Ne);
    g.clear(), j();
  }
  async function ae(Ne) {
    N++;
    try {
      const Qe = await fetch("/g?s=" + Ne.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const pe = new Uint8Array(await Qe.arrayBuffer()), ke = Ne.filter((Pe, Fe) => pe[Fe] === 1);
      ke.length && (F.push({ hashes: ke, data: pe.subarray(Ne.length) }), P = 0), Ne.forEach((Pe, Fe) => pe[Fe] === 1 || g.add(Pe));
    } catch {
      for (const Qe of Ne) g.add(Qe);
      R = !0;
    }
    N--, !b && (F.length && de(), j());
  }
  const X = [];
  let ne = 0;
  function de() {
    !ne && !b && (ne = requestAnimationFrame(K));
  }
  function K() {
    if (ne = 0, b) return;
    for (; X.length && r.getSyncParameter(X[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(X.shift());
    const Ne = performance.now() + 2;
    let Qe = !1;
    for (; F.length && !x && X.length < mb && performance.now() < Ne; ) {
      const pe = F[0], ke = _ % Ms;
      if (ke === 0 && !Y()) break;
      const Pe = Math.min(pb, pe.hashes.length, Ms - ke);
      r.bindTexture(i, h[Math.floor(_ / Ms)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ke,
        Or,
        Or,
        Pe,
        l,
        pe.data.subarray(0, Pe * $c)
      );
      for (const Fe of pe.hashes.splice(0, Pe))
        u.set(Fe, _++), ue.has(Fe) && (Z = !0);
      pe.data = pe.data.subarray(Pe * $c), pe.hashes.length || F.shift(), X.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    x && (F.length = 0), Qe && t.arrived(), F.length && de(), j();
  }
  function Y() {
    if (h.length >= db)
      return x = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, Or, Or, Ms), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ne), !0);
  }
  let $ = 0, V = 0, he = 0, me = 0, ce = !0;
  const ue = /* @__PURE__ */ new Set(), _e = /* @__PURE__ */ new Set();
  let Ce = /* @__PURE__ */ new Set(), Z = !1, be = "";
  function fe() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === be && !ce) return !1;
    be = Ne;
    const { rim: Qe, ink: pe, drops: ke, shine: Pe, dim: Fe } = Qi[be];
    return r.uniform1f(m("px"), me), r.uniform4fv(m("rim"), Qe), r.uniform3fv(m("shadow"), pe), r.uniform3fv(m("drops"), ke), r.uniform1f(m("shine"), Pe), r.uniform1f(m("dim"), Fe), !0;
  }
  function we(Ne, Qe, pe) {
    Qe === V && Ne === he && pe === me || (V = Qe, he = Ne, me = pe, a.width = Math.round(Ne * pe), a.height = Math.round(Qe * pe), a.style.width = Ne + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), ce = !0);
  }
  function Ge({ rows: Ne, items: Qe, width: pe, look: ke, top: Pe, upward: Fe, vh: Ze, whole: ot, between: kt }) {
    if (b || pe <= 0) return;
    const le = window.devicePixelRatio || 1, re = Math.min(Ze * _b, Math.ceil(ot), Math.floor(c / le));
    if (a.hidden = re <= 0, a.hidden) return;
    we(pe, re, le), fe() && (ce = !0);
    const Ae = kb(Pe, Ze, V, ot, Fe), je = Pe - $ < Ze * (Fe ? 2 : 0.25) && $ > 0 || $ + V - Pe - Ze < Ze * (Fe ? 0.25 : 2) && $ + V < ot;
    if (!ce && (!je || Ae === $)) return;
    ce = !1, $ = Ae, a.style.transform = "translateY(" + $ + "px)";
    const ct = [], bt = kt($, $ + V);
    for (let Ie = bt ? bt[0] : 0; bt && Ie <= bt[1]; Ie++) {
      const { top: ut, height: ht } = Ne[Ie];
      for (const { index: St, x: pt, w: te, dy: xe } of br(Ne[Ie], Qe, pe, ke)) {
        const Be = { x: pt, y: ut + xe, w: te, h: ht - xe };
        ct.push({ index: St, a: Be, b: Be, fade: 0 });
      }
    }
    const Ue = Ve(ct, Qe, ke, $, $);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, Ue.data, r.STREAM_DRAW), Le(Ue);
  }
  function Ve(Ne, Qe, pe, ke, Pe) {
    const Fe = me;
    ue.clear(), _e.clear(), Ce = /* @__PURE__ */ new Set(), Z = !1;
    const Ze = [[], []];
    let ot = 0;
    const kt = (je, ct, bt, Ue, Ie, ut, ht) => {
      let St = u.get(je.s);
      St === void 0 && (ue.add(je.s), St = u.get(ct.s), je = ct);
      let pt = St === void 0 ? null : h[Math.floor(St / Ms)], te = St === void 0 ? -1 : St % Ms;
      const xe = wi(Math.max(Ue.w, Ue.h, Ie.w, Ie.h) * Fe);
      if (ut <= 0 && (xe || St === void 0)) {
        const De = H.find(je.s);
        De && ({ texture: pt, layer: te } = De), xe && (De ? Ce : _e).add(je.s);
      }
      const [Be, at] = _i(je, Ue.w, Ue.h), [mt, _t] = Ue === Ie ? [Be, at] : _i(je, Ie.w, Ie.h), lt = Ze[ht ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let At = lt.get(pt);
      At || lt.set(pt, At = []), At.push(
        Ue.x * Fe,
        (Ue.y - ke) * Fe,
        Ue.w * Fe,
        Ue.h * Fe,
        Ie.x * Fe,
        (Ie.y - Pe) * Fe,
        Ie.w * Fe,
        Ie.h * Fe,
        Be,
        at,
        mt,
        _t,
        te,
        (ut < 0 ? 3 : 5) * Fe,
        ut,
        ht,
        bt[0],
        bt[1],
        bt[2],
        Math.min(Ue.shown ?? Ue.h, Ue.h) * Fe,
        Math.min(Ie.shown ?? Ie.h, Ie.h) * Fe
      ), ot++;
    };
    for (const { index: je, a: ct, b: bt, fade: Ue } of Ne) {
      const Ie = Qe[je], ut = u.has(Ie.s) ? [0, 0, 0] : t.colour(Ie);
      if (!ut) {
        ue.add(Ie.s);
        continue;
      }
      const ht = uo(pe, Ie);
      if (kt(Ie, Ie, ut, ct, bt, ht.length ? 0 : -1, Ue), !ht.length) continue;
      const St = au(pe, ht.length, ct), pt = ct === bt ? St : au(pe, ht.length, bt);
      ht.forEach((te, xe) => kt(te, Ie, ut, St[xe], pt[xe], xe + 1, Ue));
    }
    for (const je of Ze) je.reverse();
    const le = new Float32Array(ot * Hl);
    let re = 0;
    for (const je of Ze.flat())
      for (const ct of je?.values() ?? [])
        le.set(ct, re), re += ct.length;
    const Ae = Ze.map(
      (je) => je.filter(Boolean).map(
        (ct) => [...ct].map(([bt, Ue]) => ({ texture: bt, floats: Ue.length }))
      )
    );
    return { data: le, passes: Ae };
  }
  function Le({ passes: Ne }) {
    let Qe = 0;
    for (const pe of Ne)
      for (const ke of pe) {
        pe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, wb * me), Re(Qe, ke.reduce((Pe, { floats: Fe }) => Pe + Fe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, 0);
        for (const { texture: Pe, floats: Fe } of ke)
          r.bindTexture(i, Pe), r.uniform1f(E, h.includes(Pe) ? Or : H.SIDE), Re(Qe, Fe), Qe += Fe;
      }
  }
  function Re(Ne, Qe) {
    let pe = Ne * 4;
    nu.forEach((ke, Pe) => {
      r.vertexAttribPointer(Pe, ke, r.FLOAT, !1, Hl * 4, pe), pe += ke * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Hl);
  }
  const et = r.createBuffer();
  let Ee = null;
  function Xe(Ne, Qe, pe, { width: ke, top: Pe, vh: Fe }) {
    if (b) return;
    const Ze = window.devicePixelRatio || 1;
    a.hidden = !1, we(ke, Math.max(V, Fe), Ze), (Pe < $ || Pe + Fe > $ + V) && ($ = Pe < $ ? Pe : Pe + Fe - V, a.style.transform = "translateY(" + $ + "px)"), fe(), ce = !0, r.bindBuffer(r.ARRAY_BUFFER, et), (Ee?.near !== Ne.near || Z) && (Ee = { near: Ne.near, set: Ve(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), H.pin(Ce)), r.uniform1f(M, (Qe[0] + Pe - $) * Ze), r.uniform1f(T, (Qe[1] + Pe - $) * Ze), r.uniform1f(O, pe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor(($ + V - Pe - Fe) * Ze), a.width, Math.ceil(Fe * Ze) + 1), Le(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function nt() {
    Ee = null, H.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(O, 0), ce = !0;
  }
  function gt() {
    b = !0, clearTimeout(B), cancelAnimationFrame(ne), F.length = 0, u.clear(), H.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (gt(), t.lost());
  }), n.prepend(a), {
    paint: Ge,
    glide: Xe,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: nt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: H.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Ce.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      P = 0, R ? ee() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ce = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Z && (ce = !0), Z;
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
  function _(E) {
    E && u.add(E), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const N of d) N.draw(z);
      const H = performance.now() + Mb, F = [...u].map((N) => ({ one: N, near: a(N.el) }));
      F.sort((N, R) => Number(R.near) - Number(N.near));
      for (const { one: N, near: R } of F) {
        if (!R && performance.now() > H) break;
        u.delete(N), N.draw(z);
      }
      (u.size || d.size) && _();
    });
  }
  function x(E, z) {
    s.set(E, z), s.size > r && s.delete(s.keys().next().value);
  }
  function b(E) {
    const z = o.get(E);
    o.delete(E);
    for (const H of z ?? []) H.came(E);
  }
  function m() {
    if (i || c || !t) return i;
    try {
      i = new Worker(`${Fr}/cards.js`, { name: Fr });
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: E }) => {
      for (const [z, H] of E)
        H ? x(z, H) : o.has(z) && y(z), s.has(z) && b(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const E of [...o.keys()])
        y(E), s.has(E) && b(E);
    }, i;
  }
  function y(E) {
    if (l.has(E)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(E), z.complete && z.naturalWidth) {
      x(E, z);
      return;
    }
    l.set(E, z);
    const H = (F) => {
      l.get(E) === z && (l.delete(E), F && x(E, z), b(E));
    };
    z.decode().then(() => H(!0), () => H(!1));
  }
  function M(E) {
    const z = s.get(E);
    return z ? (s.delete(E), s.set(E, z), !0) : !1;
  }
  function T(E, z, H = null) {
    let F = E.filter((R) => !M(R));
    const N = F.length && H ? m() : null;
    N || F.forEach(y), F = F.filter((R) => !s.has(R));
    for (const R of F)
      o.has(R) || o.set(R, /* @__PURE__ */ new Set()), o.get(R).add(z);
    return N && N.postMessage({ need: F, list: H() }), F;
  }
  function O(E, z) {
    const H = o.get(E);
    H?.delete(z), !(!H || H.size) && (o.delete(E), l.get(E)?.removeAttribute("src"), l.delete(E));
  }
  function D() {
    const E = document.createElement("canvas");
    E.className = "deck", E.setAttribute("aria-hidden", "true"), E.hidden = !0;
    const z = E.getContext("2d", { willReadFrequently: !0 }), H = /* @__PURE__ */ new Set();
    let F = null, N = !1, R = 0, P = 0, B = [], j = [];
    const ee = { el: E, came: ae, draw: X };
    function ae(K) {
      H.delete(K), H.size || _(ee);
    }
    function X(K, Y = !1) {
      if (!F) return;
      const { frames: $, w: V, h: he, look: me, tint: ce } = F;
      let ue = !1;
      j = $.map((Re, et) => {
        const Ee = Math.min(1, Math.max(0, (K - P - ru - (et + 1) * Tb) / Eb));
        return ue ||= Ee < 1 && B[et] !== R, gf(B[et] ?? 0, R, 1 - (1 - Ee) ** 3);
      }), ue ? d.add(ee) : d.delete(ee);
      const _e = window.devicePixelRatio || 1, Ce = ql(me, $.length, V, he, () => 1), Z = Math.ceil(Nn - Ce[Ce.length - 1].y), be = Math.round((V + Nn * 2) * _e), fe = Math.round((Z + as) * _e);
      (E.width !== be || E.height !== fe) && (E.width = be, E.height = fe, E.style.width = V + Nn * 2 + "px", E.style.height = Z + as + "px", E.style.top = -Z + "px", E.style.left = -Nn + "px");
      const we = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ge = N ? getComputedStyle(E).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, be, fe), z.setTransform(_e, 0, 0, _e, Nn * _e, Z * _e);
      const Ve = ql(me, $.length, V, he, (Re) => j[Re]);
      for (let Re = Ve.length - 1; Re >= 0; Re--)
        ne(Ve[Re], $[Re], ce, Re + 1, we, _e, Ge, Y);
      if (Y) return;
      const Le = z.createLinearGradient(0, zr - 1, 0, as);
      Le.addColorStop(0, "rgb(0 0 0 / 0)"), Le.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Le, z.fillRect(-Nn, zr - 1, V + Nn * 2, as), z.globalCompositeOperation = "source-over";
    }
    function ne({ x: K, y: Y, w: $, h: V }, he, me, ce, ue, _e, Ce, Z) {
      const { shine: be, dim: fe, rim: we } = Qi[ue];
      if (Z) {
        const Xe = (nt, gt) => {
          z.beginPath(), z.roundRect(K - nt, Y - nt, $ + nt * 2, as - Y + zr * 2, zr + nt), z.fillStyle = gt, z.fill();
        };
        Xe(1, Is(we, we[3])), Xe(0, Is(me.map((nt) => nt * (1 - fe * ce))));
        return;
      }
      const Ge = Ab(ue, _e), Ve = Math.min(cl, $ / 2 + Nn) * _e, Le = Math.min(V, as - Y), Re = (Xe, nt, gt, Ne, Qe) => z.drawImage(Ge, Xe, 0, nt, Qe * _e, gt, Y - Nn, Ne, Qe);
      Re(0, Ve, K - Nn, Ve / _e, Nn + Le), Re(cl * _e, _e, K - Nn + Ve / _e, $ + Nn * 2 - Ve * 2 / _e, Nn + 1), Re(Ge.width - Ve, Ve, K + $ + Nn - Ve / _e, Ve / _e, Nn + Le);
      const et = (Xe = 0) => z.roundRect(K, Y + Xe, $, Le + zr, [zr, zr, 0, 0]);
      z.save(), z.beginPath(), et(), z.fillStyle = Is(me), z.fill(), z.clip();
      const Ee = s.get(he.s);
      if (Ee) {
        const [Xe, nt] = _i({ w: Ee.width, h: Ee.height }, $, V), [gt, Ne] = [Ee.width * Xe, Ee.height * nt], [Qe, pe] = [(Ee.width - gt) / 2, (Ee.height - Ne) / 2];
        z.drawImage(Ee, Qe, pe, gt, Ne * Le / V, K, Y, $, Le);
      }
      z.globalAlpha = Ce ? 0.5 : fe * ce, z.fillStyle = Ce || "#000", z.fillRect(K, Y, $, Le), be && (z.beginPath(), et(), et(1), z.globalAlpha = be, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function de() {
      for (const K of H) O(K, ee);
      H.clear();
    }
    return {
      el: E,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(K, Y, $, V, he, me = null) {
        de(), F = { frames: K, w: Y, h: $, look: V, tint: he ?? [0.12, 0.12, 0.14] }, E.hidden = !1, g.add(ee), [R, P, B] = [0, 0, K.map(() => 0)];
        for (const ce of T(K.map(({ s: ue }) => ue), ee, me)) H.add(ce);
        X(performance.now(), H.size > 0);
      },
      /** The cover is another size. */
      resize(K, Y) {
        F && (Object.assign(F, { w: K, h: Y }), X(performance.now()));
      },
      hide() {
        F && (de(), F = null, N = !1, E.hidden = !0, g.delete(ee), u.delete(ee), d.delete(ee));
      },
      /** Pointed at, or not any more. */
      open(K) {
        !F || R === Number(K) || ([B, R, P] = [j, Number(K), performance.now()], K || (P -= ru), d.add(ee), _(ee));
      },
      /** Selected, or not any more. */
      wash(K) {
        N !== K && (N = K, F && _(ee));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!F) return /* @__PURE__ */ new Map();
        const K = ql(F.look, F.frames.length, F.w, F.h, (Y) => j[Y]);
        return new Map(F.frames.map(({ id: Y }, $) => [Y, K[$]]));
      }
    };
  }
  return {
    create: D,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(E, z = !1) {
      if (!E.length && !i) return;
      const F = E.flatMap((N) => N.close ? N.list : []).slice(0, r / 2).reverse().filter((N) => !M(N)).reverse();
      m()?.postMessage({ lists: E.map(({ list: N }) => N), needs: F, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(E) {
      return new Promise((z) => {
        const H = /* @__PURE__ */ new Set(), F = {
          came(N) {
            H.delete(N), H.size || z();
          }
        };
        for (const N of T(E, F)) H.add(N);
        H.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const E of g) _(E);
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
    return br(y, b.items, b.width, b.look).map(({ index: M, x: T, w: O, dy: D }) => ({
      index: M,
      x: T,
      y: y.top + D,
      w: O,
      h: y.height - D,
      top: y.top
    }));
  }, o = Zn(n.rows, ...a), l = Zn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Bb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: m }) => b + m <= 0 || b >= n.width, _ = (b, [m, y]) => b.top + b.height >= m && b.top <= y;
  for (const [b, m] of u) {
    if (!_(n.rows[b], a) && !_(t.rows[m], r)) continue;
    const y = s(n, b), M = s(t, m), T = Math.max(y[0].index, M[0].index), O = Math.min(y[y.length - 1].index, M[M.length - 1].index), D = (E, z) => E[z - E[0].index];
    for (const E of y) {
      const { index: z } = E, H = z >= T && z <= O, F = z < T ? T : O, N = H ? D(M, z) : iu(E, D(y, F), D(M, F));
      g.push({ index: z, a: E, b: N, only: H ? 0 : -1, fade: H || h(N) ? 0 : -1 });
    }
    for (const E of M) {
      const { index: z } = E;
      if (z >= T && z <= O) continue;
      const H = z < T ? T : O, F = iu(E, D(M, H), D(y, H));
      g.push({ index: z, a: F, b: E, only: 1, fade: h(F) ? 0 : 1 });
    }
  }
  const x = (b, m, y, M, T) => {
    const [O, D] = ul(b.rows, i, c);
    for (let E = O; E <= D; E++) {
      if (M.has(E) || !_(b.rows[E], y)) continue;
      const z = Hb(b, m, M, E);
      for (const H of s(b, E)) {
        const F = z(H);
        g.push({ index: H.index, a: T < 0 ? H : F, b: T < 0 ? F : H, only: T, fade: T });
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
  for (let _ = l, x = c; _ <= i && x <= u; ) {
    const b = Math.min(n[_].to, t[x].to) - Math.max(n[_].from, t[x].from), m = Math.abs(n[_].top + n[_].height / 2 - s);
    b > 0 && d.push({ i: _, j: x, worth: b / (1 + 2 * m / o) }), n[_].to < t[x].to ? _++ : x++;
  }
  d.sort((_, x) => x.worth - _.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: _, j: x } of d)
    g.has(_) || h.has(x) || (g.set(_, x), h.set(x, _));
  return { ofA: g, ofB: h };
}
function iu(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Hb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let _ = r + h; n.rows[_] && Math.abs(_ - r) < 12; _ += h)
      if (a.has(_)) return { here: o(n.rows[_]), there: o(t.rows[a.get(_)]) };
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
  const _ = [];
  let x = 0, b = null, m = a.look ?? "plain", y = m, M = a.order ?? null, T = a.beside ?? !1, O = a.tall ?? Vs, D = Ns(O), E = 0, z = null, H = null, F = null, N = null, R = !1, P = !1, B = 0, j = 0, ee = 0, ae = a.onState || (() => {
  }), X = !0, ne = 0, de = !1, K = !1, Y = null, $ = !1;
  const V = () => R || _.length > 0;
  function he(k) {
    k.length && !r.length && (x = Math.max(x, Gn(k[0])));
    for (const A of k) (Gn(A) <= x ? r : _).push(A);
    a.folded?.(_.length ? Gn(_[0]) : null, b);
  }
  function me(k) {
    if (B <= 0) return;
    const A = s.length, q = He ? He.began : D;
    if (h = Ko(s, r, h, B, k, m, M, T, q), s.length > A) {
      const G = s[s.length - 1];
      E = G.top + G.height + In;
      for (const ie of s.slice(A)) o.push(...Ll(ie, r, B, m));
    }
    ue();
  }
  function ce() {
    const k = b ? b.reduce((ie, ye) => ie + (ye.t <= x ? ye.tiles : 0), 0) : H;
    if (k === null || V() || B <= 0 || h >= k) return 0;
    const A = s.length ? h / s.length : Math.max(1, B / D), q = s.length ? E / s.length : D + In, G = Math.round((k - h) / A * q);
    return Math.max(0, Math.min(G, Xb - E));
  }
  function ue() {
    n.style.height = E + ce() + "px", t.style.top = Math.max(0, E - 1) + "px";
  }
  function _e() {
    return window.scrollY - n.offsetTop;
  }
  function Ce(k) {
    for (const ie of [c, i])
      for (let ye = ie.length - 1; ye >= 0; ye--)
        if (ie[ye].classList.contains("stacked") === k) return ie.splice(ye, 1)[0];
    const A = document.createElement("div");
    A.className = k ? "tile stacked" : "tile", A.tabIndex = -1;
    const q = document.createElement("div");
    q.className = "tile-photo";
    const G = document.createElement("img");
    return G.decoding = "async", G.draggable = !1, G.addEventListener("load", () => {
      Rn.get(A).thumbed = !0, Qe(A);
    }), G.addEventListener("error", () => A.classList.add("missing")), q.appendChild(G), A.appendChild(q), Rn.set(A, { img: G, photo: q, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function Z(k, A, q = !1) {
    const G = Rn.get(A);
    for (const ie of [G.img, ...G.cards.map((ye) => ye.firstChild)])
      ie.complete || ie.removeAttribute("src");
    if (Ne(G), G.deck?.hide(), G.asked = G.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), G.photo.style.backgroundImage = "", l.delete(k), _t.delete(k), G.kept = q && !A.contains(document.activeElement), G.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function be(k) {
    const A = Rn.get(k);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((G) => G.firstChild.complete) && k.classList.add("dealt");
  }
  function fe(k, A) {
    const q = Rn.get(k);
    for (!d && !q.deck && (q.deck = g.create(), k.insertBefore(q.deck.el, q.photo)); d && q.cards.length < A; ) {
      const G = document.createElement("div");
      G.className = "print", G.hidden = !0;
      const ie = document.createElement("img");
      ie.decoding = "async", ie.draggable = !1, ie.fetchPriority = "low", ie.addEventListener("load", () => {
        G.classList.add("in"), be(k);
      }), ie.addEventListener("error", () => be(k)), G.appendChild(ie), k.insertBefore(G, k.firstChild), G.style.setProperty("--deep", String(q.cards.length + 1)), q.cards.push(G);
    }
    q.tally || (q.tally = document.createElement("span"), q.tally.className = "tally-chip", q.tally.textContent = "0", q.photo.appendChild(q.tally));
  }
  function we(k, A, q, G, ie, ye) {
    const Te = Rn.get(k);
    q.length && fe(k, q.length), k.classList.remove("dealt"), Te.frames = d ? q : [], Te.w = G, Te.h = ie, !d && q.length && Te.deck.show(q, G, ie, m, Ue(A), ye && !re ? null : () => Se(Number(k.dataset.index)));
    for (const Je of Te.cards)
      Je.hidden || (Je.hidden = !0, Je.className = "print");
    Te.tally && (Te.tally.firstChild.data = String(A.n));
  }
  function Ge(k, A) {
    const q = Ki(m, k.frames.length, k.w, k.h);
    k.frames.forEach((G, ie) => {
      const ye = k.cards[ie];
      ye.dataset.id = String(G.id), ye.className = A ? "print" : "print prompt", ye.style.setProperty("--rest", Fe(q[ie].rest)), ye.style.setProperty("--open", Fe(q[ie].open)), ye.hidden = !1, ye.firstChild.src = pc(G.s);
    });
  }
  const Ve = /* @__PURE__ */ new Set(), Le = /* @__PURE__ */ new Map();
  let Re = 0;
  const et = (k, A) => a.sharp && !Ve.has(k.s) && Q1(k, A.w, A.h, devicePixelRatio);
  function Ee(k = _e(), A = window.innerHeight) {
    if (!a.sharp || !X || He || d && re >= Do) return;
    const q = d ? 0 : Math.min(A, re * gu) * (de ? -1 : 1), G = [];
    for (const [ie, ye] of l) {
      const Te = Rn.get(ye), Je = r[ie];
      if (!Te.edge && !et(Je, Te)) continue;
      const st = Te.y + Te.h / 2 - k - A / 2, rt = Math.abs(st - q) - Te.h / 2, Lt = Math.max(Te.w, Te.h) * devicePixelRatio;
      Te.edge && rt > A * 2 ? (Ne(Te), Qe(ye)) : ss(Lt) > Te.edge && rt < A && G.push({ el: ye, item: Je, away: rt, long: Lt });
    }
    G.sort((ie, ye) => ie.away - ye.away);
    for (const { el: ie, item: ye, long: Te } of G.slice(0, $b - Re)) Xe(ie, ye.s, Te);
  }
  async function Xe(k, A, q) {
    const G = Rn.get(k), ie = new Image();
    gt(G), G.coming = ie;
    const ye = new Promise((Te, Je) => G.halt = Je);
    G.edge = ss(q), ie.alt = "", ie.draggable = !1, ie.src = tl(A, q), Re++;
    try {
      const Te = ie.decode().catch((Je) => {
        if (G.coming !== ie || bn || G.edge === ss(1 / 0)) throw Je;
        return G.edge = ss(1 / 0), ie.src = tl(A), ie.decode();
      });
      await Promise.race([Te, ye]), G.coming === ie && nt(G, A, ie);
    } catch {
      G.coming === ie && (G.coming = null, G.sharp || (G.edge = 0, Ve.add(A)));
    }
    Qe(k), Re--, Ee(Ae.top, Ae.vh);
  }
  function nt(k, A, q) {
    k.sharp?.remove(), k.sharp = q, k.coming = null, k.img.after(q), Le.delete(A), Le.set(A, { img: q, edge: k.edge }), Le.size > ey && Le.delete(Le.keys().next().value);
  }
  function gt(k) {
    k.coming?.removeAttribute("src"), k.coming = null, k.halt?.();
  }
  function Ne(k) {
    k.sharp?.remove(), gt(k), k.sharp = null, k.edge = 0;
  }
  function Qe(k) {
    const A = Rn.get(k), q = r[Number(k.dataset.index)];
    if (!q || !A.thumbed) return;
    const G = !A.sharp && k.classList.contains("backed") && d?.clear(q.s) && et(q, A);
    k.classList.toggle("loaded", !G);
  }
  let pe = null, ke = 0;
  function Pe(k, A) {
    if (!d) return;
    const q = re === 0;
    if (clearTimeout(ke), q || (ke = setTimeout(() => {
      !X || He || (re = 0, Pe(_e(), window.innerHeight));
    }, jo)), pe && pe.tall === D && pe.still === q && pe.count === s.length && Math.abs(pe.top - k) < A / 4) return;
    pe = { top: k, tall: D, still: q, count: s.length };
    const ie = de ? -1 : 1, ye = k + A / 2 + re * gu * ie, [Te, Je] = de ? [pu, mu] : [mu, pu], st = Zn(s, ye - A * (0.5 + Te), ye + A * (0.5 + Je));
    if (!st) return d.want([]);
    const rt = [];
    for (let on = st[0]; on <= st[1]; on++) {
      const ba = s[on], ya = (ba.top + ba.height / 2 - ye) * ie;
      rt.push({ row: ba, away: ya < 0 ? -ya * 2 : ya });
    }
    rt.sort((on, ba) => on.away - ba.away);
    const Lt = [];
    for (const { row: on } of rt)
      for (const { index: ba, w: ya } of br(on, r, B, m))
        (wi(Math.max(ya, on.height) * devicePixelRatio) || q && Lt.length < ly) && Lt.push(r[ba].s);
    d.want(Lt);
  }
  const Fe = ({ y: k, s: A }) => `translateY(${k.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let Ze = 0;
  function ot(k = _e()) {
    if (clearTimeout(Ze), Ze = 0, m === "plain" || !X || !d) return;
    const A = window.innerHeight, q = k - A / 2, G = Zn(s, q, q + A * 2);
    if (G)
      for (let ie = s[G[0]].from; ie < s[G[1]].to; ie++) {
        const ye = Rn.get(l.get(ie));
        if (!ye || ye.asked || (ye.asked = !0, !ye.frames.length)) continue;
        const Te = l.get(ie).classList.contains("backed");
        Ge(ye, re === 0 && !ye.kept && !Te && lt.has(ie));
      }
  }
  let kt = 0, le = 0, re = 0, Ae = { top: 0, vh: window.innerHeight };
  function je({ top: k, vh: A }) {
    re < Do ? (ot(k), Ee(k, A)) : (d || Ee(k, A), clearTimeout(Ze), Ze = setTimeout(() => {
      re = 0, ot(), Ee();
    }, jo));
  }
  function ct(k, A, q, G, ie, ye) {
    let Te = l.get(k);
    const Je = r[k];
    if (_t.delete(k)) {
      const st = Rn.get(Te);
      st.w = G, st.h = ie, st.deck?.resize(G, ie), Te.classList.contains("loaded") || u.push(k);
    }
    if (!Te) {
      const st = uo(m, Je);
      Te = Ce(st.length > 0), Te.dataset.index = String(k);
      const rt = Rn.get(Te).img;
      we(Te, Je, st, G, ie, ye), rt.fetchPriority = ye ? "high" : "low", Te.classList.remove("loaded", "missing"), rt.src = Rs(Je.s), rt.complete && rt.naturalWidth && (Rn.get(Te).thumbed = !0, Te.classList.add("loaded"));
      const Lt = d?.has(Je.s) ?? !1;
      Te.classList.toggle("backed", Lt);
      const on = et(Je, Rn.get(Te)) ? Le.get(Je.s) : null;
      on && !on.img.isConnected && on.edge >= ss(Math.max(G, ie) * devicePixelRatio) && (Rn.get(Te).edge = on.edge, nt(Rn.get(Te), Je.s, on.img)), Lt || u.push(k), a.fill && a.fill(Te, Je), bt(Te), Te.isConnected || n.appendChild(Te), l.set(k, Te);
    }
    Rn.get(Te).y = q, Te.style.width = G + "px", Te.style.height = ie + "px", Te.style.transform = "translate(" + A + "px," + q + "px)";
  }
  function bt(k) {
    Rn.get(k).deck?.wash(k.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function Ue(k) {
    return k.tint === void 0 && (k.tint = k.th ? a.average(k.th) : null), k.tint;
  }
  function Ie(k, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (Rn.get(k).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function ut() {
    ee = 0;
    const k = performance.now() + Vb, A = [];
    for (const G of u) {
      const ie = l.get(G);
      ie && !ie.classList.contains("loaded") && A.push(G);
    }
    A.sort((G, ie) => Number(lt.has(ie)) - Number(lt.has(G)));
    let q = 0;
    for (; q < A.length && performance.now() < k; ) {
      const G = A[q++];
      Ie(l.get(G), r[G]);
    }
    u.length = 0;
    for (const G of A.slice(q)) u.push(G);
    u.length && (ee = requestAnimationFrame(ut));
  }
  const ht = /* @__PURE__ */ new Map(), St = [];
  let pt = "";
  function te(k, A) {
    const q = o.length ? Zn(o, k - A, k + A * 2) : null, G = q ? q.join() : "";
    if (G !== pt) {
      pt = G;
      for (const [ie, ye] of ht)
        q && ie >= q[0] && ie <= q[1] || (ht.delete(ie), ye.remove(), St.push(ye));
      for (let ie = q?.[0] ?? 0; q && ie <= q[1]; ie++) {
        if (ht.has(ie)) continue;
        const ye = o[ie], Te = St.pop() ?? a.makeHead();
        Te.dataset.head = String(ie), xe(Te, ye), n.appendChild(Te), ht.set(ie, Te);
      }
    }
  }
  function xe(k, A) {
    k.style.width = A.w + "px", k.style.height = A.height + "px", k.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(k, A, A.part ? [] : at(A.at));
  }
  function Be() {
    for (const k of ht.values())
      k.remove(), St.push(k);
    ht.clear(), o.length = 0, pt = "";
  }
  function at(k) {
    let A = k + 1;
    for (; A < r.length && !hi(r, A, M); ) A++;
    return r.slice(k, A);
  }
  let mt = 0;
  const _t = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let At = 0, De = 0;
  function vt(k, A, q) {
    cancelAnimationFrame(At), At = 0;
    const G = q ? 1 / 0 : performance.now() + Kb, ie = s[k[0]].from, ye = s[k[1]].to, Te = [];
    for (const ln of l.keys()) (ln < ie || ln >= ye) && Te.push(ln);
    const Je = [];
    for (let ln = k[0]; ln <= k[1]; ln++) Je.push(ln);
    const st = window.innerHeight, rt = (ln) => ln.top < A + st && ln.top + ln.height > A, Lt = (ln) => rt(ln) ? 0 : ln.top < A === de ? 1 : 2;
    Je.sort((ln, Un) => Lt(s[ln]) - Lt(s[Un]) || (de ? Un - ln : ln - Un)), lt.clear();
    for (const ln of Je) {
      if (!rt(s[ln])) break;
      for (let Un = s[ln].from; Un < s[ln].to; Un++) lt.add(Un);
    }
    let on = !1, ba = 0;
    const ya = !tt(A, st);
    for (const ln of Je) {
      const Un = s[ln];
      if (!(!_t.size && l.has(Un.from) && l.has(Un.to - 1))) {
        if (!(ya && rt(Un)) && G < 1 / 0 && (on = ba++ >= Yb || performance.now() > G))
          break;
        for (let Zs = Un.from; Zs < Un.to && Te.length; Zs++) {
          const Qs = Te.pop();
          Z(Qs, l.get(Qs), !0);
        }
        Dt(Un, rt(Un));
      }
    }
    for (const ln of c) ln.remove();
    for (i.push(...c.splice(0)); Te.length && !(on ||= performance.now() > G); ) {
      const ln = Te.pop();
      Z(ln, l.get(ln));
    }
    on && (At = requestAnimationFrame(() => Rt())), u.length && !ee && (ee = requestAnimationFrame(ut));
  }
  function Dt(k, A) {
    for (const q of br(k, r, B, m))
      ct(q.index, q.x, k.top + q.dy, q.w, k.height - q.dy, A);
  }
  function Rt(k = !1) {
    if (!X || He) return;
    const A = window.innerHeight, q = window.scrollY, G = q - n.offsetTop, ie = performance.now();
    if (Ae = { top: G, vh: A }, q !== kt) {
      de = q > 0 && q < kt;
      const rt = Math.max(1, ie - le);
      re += (Math.abs(q - kt) / rt - re) * (1 - Math.exp(-rt / Jb)), kt = ne = q, le = ie;
    } else ie - le >= jo && (re = 0);
    d?.paint({
      rows: s,
      items: r,
      width: B,
      look: m,
      top: G,
      upward: de,
      vh: A,
      whole: E,
      between: (rt, Lt) => Zn(s, rt, Lt)
    }), Pe(G, A), te(G, A);
    const ye = tt(G, A), Te = ye ? du : de ? Ul : fu, Je = ye ? du : de ? fu : Ul, st = Zn(s, G - A * Te, G + A * (1 + Je));
    if (st) {
      if (q !== mt && (mt = q, Vt = de ? Math.max(0, s[st[0]].from - Wb) : s[st[0]].from), clearTimeout(De), !k && re >= Do && ye) {
        clearTimeout(Ze), De = setTimeout(Rt, jo);
        return;
      }
      re && Me(st, A), vt(st, G, k), Gt(st, A), re || Me(st, A), je(Ae);
    }
  }
  const xt = /* @__PURE__ */ new Map();
  function Gt(k, A) {
    if (d || !a.readAhead || re < Do) return;
    const q = de ? -1 : 1, G = Math.min(re * ty, A * ny), ie = s[de ? k[0] : k[1]];
    for (let ye = (de ? k[0] : k[1]) + q; s[ye] && !(Math.abs(s[ye].top - ie.top) > G); ye += q)
      for (let Te = s[ye].from; Te < s[ye].to; Te++) {
        const { s: Je } = r[Te];
        if (xt.has(Je)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Rs(Je), xt.set(Je, st);
      }
    for (const [ye, Te] of xt) {
      if (xt.size <= ay) break;
      Te.complete || Te.removeAttribute("src"), xt.delete(ye);
    }
  }
  let an = -1;
  function Se(k) {
    const A = k - k % Es;
    return r.slice(A, A + Es).flatMap((q) => uo(m, q).map(({ s: G }) => G));
  }
  function Me(k, A) {
    if (d || !a.readAhead || m === "plain") return;
    const q = de ? k[0] : k[1];
    if (q === an) return;
    an = q;
    const G = (rt) => {
      const [Lt, on] = Zn(s, Ae.top - A * rt, Ae.top + A * (1 + rt)) ?? k;
      return [Math.floor(s[Lt].from / Es), Math.ceil(s[on].to / Es)];
    }, [ie, ye] = G(ry), Te = G(sy), Je = Math.floor(s[q].from / Es), st = [];
    for (let rt = ie; rt < ye; rt++) {
      const Lt = (rt - Je) * (de ? -1 : 1);
      st.push({ k: rt, away: Lt < 0 ? -Lt * 2 : Lt, close: rt >= Te[0] && rt < Te[1] });
    }
    st.sort((rt, Lt) => rt.away - Lt.away), st.length = Math.min(st.length, oy), g.ahead(st.map(({ k: rt, close: Lt }) => ({ list: Se(rt * Es), close: Lt })), re > 0);
  }
  function tt(k, A) {
    const q = d && Zn(s, k, k + A);
    if (!q) return !1;
    const G = s[q[0]].from, ie = s[q[1]].to;
    let ye = 0;
    for (let Te = G; Te < ie; Te++) d.has(r[Te].s) || ye++;
    return ye <= (ie - G) * 0.1;
  }
  function Ye(k = _e()) {
    return B <= 0 || !X ? !1 : E - (k + window.innerHeight) < cu;
  }
  function $e() {
    return a.readAhead && X && B > 0 && !V() && r.length < qb;
  }
  function it() {
    $e() ? Ot(!0) : d ? d.load() : Et();
  }
  function Et() {
    for (let k = 0; k < uu; k++) en();
  }
  let Ut = Promise.resolve();
  function Ot(k = !1) {
    return P || V() || $ || (P = !0, Ut = Mn(k)), Ut;
  }
  function Wt(k) {
    typeof k.stacks == "number" ? (H = k.stacks, F = typeof k.total == "number" ? k.total : null, N = k.stacked ?? null) : typeof k.total == "number" && (H = k.total);
  }
  function zt(k, A) {
    z === null && (b = k.parts ?? null), he(k.photos), z = k.next, R = z === null, Wt(k), me(V()), d?.spoil(), Rt(), d?.load(), ae({ loading: !A, count: r.length, exhausted: V(), total: H, tiles: F, stacked: N });
  }
  async function wt() {
    const k = j, A = Y;
    let q = !1;
    ae({ loading: !0, exhausted: !1 });
    try {
      const G = await a.fetchPage(null);
      if (k !== j) return;
      const ie = [];
      Ko(ie, G.photos, 0, B, G.next === null, m, A.order, A.beside, D);
      const ye = ie.findIndex((Je) => Je.top > window.innerHeight - n.offsetTop), Te = G.photos.slice(0, ie[ye < 0 ? ie.length - 1 : ye]?.to ?? 0);
      if (await Ft(Te, A.pictures), k !== j) return;
      cn(A.order, A.beside), zt(G, !1);
    } catch (G) {
      if (q = !0, k !== j) return;
      cn(A.order, A.beside), ae({ error: String(G) });
    } finally {
      k === j && (P = !1, ae({ loading: !1, count: r.length, exhausted: V(), total: H, tiles: F, stacked: N }), !q && !V() && Ye() ? Ot() : q || it());
    }
  }
  function Ft(k, A) {
    const q = k.filter(({ s: G }) => !d?.has(G)).map(({ s: G }) => {
      const ie = new Image();
      return A.push(ie), ie.fetchPriority = "high", ie.src = Rs(G), ie.decode().catch(() => {
      });
    });
    return d || q.push(g.ready(k.flatMap((G) => uo(m, G).map(({ s: ie }) => ie)))), Promise.race([Promise.all(q), new Promise((G) => setTimeout(G, Ub))]);
  }
  function cn(k, A) {
    Y = null, Ma(), M = k, T = A;
    for (const [q, G] of Array.from(l)) Z(q, G);
    g.ahead([]), an = -1, r.length = 0, _.length = 0, x = 0, b = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, h = 0, E = 0, xn = wa = null, z = null, H = null, F = null, N = null, R = !1, n.style.height = "0px", d?.spoil(), ne = 0, X && window.scrollTo(0, 0);
  }
  async function Mn(k) {
    const A = j;
    let q = !1;
    ae({ loading: !k, count: r.length, exhausted: V(), total: H, tiles: F, stacked: N });
    try {
      do {
        const G = await a.fetchPage(z);
        if (A !== j) return;
        zt(G, k);
      } while (!V() && Ye());
    } catch (G) {
      q = !0, A === j && ae({ error: String(G) });
    } finally {
      A === j && (P = !1, ae({ loading: !1, count: r.length, exhausted: V(), total: H, tiles: F, stacked: N }), q || it());
    }
  }
  function fn() {
    _.length && (va(), x = Gn(_[0]), he(_.splice(0)), me(V()), d?.spoil(), Rt(), ae({ count: r.length, exhausted: V() }), Ye() ? Ot() : it());
  }
  const Cn = /* @__PURE__ */ new Set();
  let Tn = 0, Vt = 0;
  function gn(k) {
    for (let A = 0; A < r.length; A++) {
      Vt >= r.length && (Vt = 0);
      const q = k(r[Vt]);
      if (q) return q;
      Vt++;
    }
    return null;
  }
  const $t = () => gn(({ s: k }) => Cn.has(k) || d?.has(k) ? null : k);
  function Qt(k) {
    const A = /* @__PURE__ */ new Set(), q = ({ s: ye }) => !A.has(ye) && !d.asked(ye), G = (ye) => q(ye) ? ye.s : null, ie = (ye) => uo(m, ye).find(q)?.s;
    for (const ye of [G, ie])
      for (let Te; A.size < k && (Te = gn(ye)); ) A.add(Te);
    return [...A];
  }
  async function en() {
    if (!a.readAhead || a.sparing || Tn >= uu) return;
    Tn++;
    let k = 0;
    for (let A; X && !P && k < 3 && (A = $t()) !== null; ) {
      Cn.add(A);
      try {
        await (await fetch(Rs(A), { priority: "low" })).arrayBuffer(), k = 0;
      } catch {
        k++, Cn.delete(A), await new Promise((q) => setTimeout(q, 1e3));
      }
    }
    Tn--;
  }
  let ra = 0;
  function sa() {
    X && (ne = window.scrollY, !ra && (ra = requestAnimationFrame(() => {
      ra = 0;
      const k = _e();
      Rt(), rn && We(), Ye(k) && Ot();
    })));
  }
  let xn = null;
  function da() {
    const k = Zn(s, _e(), _e() + window.innerHeight), A = [];
    if (k)
      for (const q of s.slice(k[0], k[1] + 1))
        for (let G = q.from; G < q.to; G++)
          A.push({ id: r[G].id, at: G, offset: q.top - _e() });
    return A;
  }
  function rr() {
    if (xn?.y === window.scrollY) return [xn.anchor];
    const k = da(), A = k.filter((q) => q.offset >= n.offsetTop);
    return A.length ? A : k;
  }
  function Xn(k, A = null) {
    Ma(), wa = pe = null;
    const q = A ?? da(), G = !d && !k && m === y;
    y = m;
    for (const [Je, st] of Array.from(l))
      G && !st.classList.contains("backed") ? _t.add(Je) : Z(Je, st);
    s.length = 0, Be(), u.length = 0, h = 0, E = 0, d?.spoil();
    const ie = q.find((Je) => Je.offset >= n.offsetTop) ?? q[0];
    let ye = xn && xn.y === window.scrollY ? xn.anchor : ie;
    if (k) {
      k();
      const Je = new Map(r.flatMap((rt, Lt) => (rt.m ?? [rt]).map((on) => [on.id, Lt]))), st = q.filter((rt) => Je.has(rt.id)).map((rt) => ({ ...rt, at: Je.get(rt.id), by: Math.abs(Je.get(rt.id) - rt.at) }));
      ye = st.reduce((rt, Lt) => Lt.by < rt.by ? Lt : rt, st[0]);
    }
    me(V());
    const Te = ye && s.find((Je) => Je.to > ye.at);
    Te && window.scrollY > 0 ? (window.scrollTo(0, Te.top + n.offsetTop - ye.offset), xn = { anchor: ye, y: window.scrollY }) : xn = null, Rt(!0);
    for (const Je of _t) Z(Je, l.get(Je));
    a.laid?.(), Ye() && Ot();
  }
  let He = null, wa = null;
  const Hr = () => X && d !== null && tt(_e(), window.innerHeight);
  function qr(k, A) {
    const q = k.rows.find((G) => G.to > A.at) ?? k.rows[k.rows.length - 1];
    return k.middle = A.at < 0 ? 0 : q.top + q.height / 2, k;
  }
  function Er(k) {
    const A = -sr(k), q = Zn(k.rows, A, A + window.innerHeight) ?? [0, 0], { from: G } = k.rows[q[0]], { to: ie } = k.rows[q[1]];
    return (ye) => Fb(fa(ye).rows, G, ie);
  }
  function fa(k) {
    let A = He.views.get(k);
    if (A) return A;
    A = k === He.began ? { rows: s, packed: h } : { rows: [] }, A.packed ??= Ko(A.rows, r, 0, B, V(), m, M, T, k);
    const q = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: k, items: r, width: B, look: m, whole: q.top + q.height + In }), He.views.set(k, qr(A, He.anchor)), A;
  }
  function Ur() {
    const k = window.scrollY;
    if (!He && wa?.y === k) return wa.anchor;
    if (k <= 0) return { at: -1, y: n.offsetTop };
    const A = (n.offsetTop + window.innerHeight) / 2, [q] = Zn(s, _e() + A, _e() + A), G = (ye) => Math.abs(ye.x + ye.w / 2 - B / 2), { index: ie } = br(s[q], r, B, m).reduce((ye, Te) => G(Te) < G(ye) ? Te : ye);
    return { at: ie, y: s[q].top + s[q].height / 2 - _e() };
  }
  function Tr(k) {
    const A = performance.now();
    if (!He) {
      const q = Ur(), G = n.offsetTop;
      He = {
        began: D,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: q,
        size: D,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: G,
        foot: document.documentElement.scrollHeight - G - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Wr)
      }, He.a = fa(D), clearTimeout(De), clearTimeout(Ze), cancelAnimationFrame(At);
    }
    He.dragged = A - He.since < hu, He.since = A, O = k, D = Ns(k);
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
    const A = He.dragged && k - He.since < hu;
    let q = A ? O : D;
    if (He.b && !A) {
      const { a: { size: G }, b: { size: ie } } = He;
      if (q > Math.min(G, ie) && q < Math.max(G, ie)) {
        const ye = Er(He.a);
        q = lu(ye(D), ye(G), ye(ie)) < 0.5 ? G : ie;
      }
    }
    for (Object.assign(He, Nb(He, q, Math.min(40, k - He.then), A), { then: k }); ; ) {
      if (!He.b) {
        const { size: ie, a: ye } = He;
        if (ie === ye.size) return 0;
        const Te = ie > ye.size ? Math.max(ie, q) : Math.min(ie, q), Je = ou(ye.size, Te, A ? Er(ye) : null);
        if (Je === null) return 0;
        He.b = fa(Je);
      }
      const G = lu(He.size, He.a.size, He.b.size);
      if (G > 0 && G < 1) return G;
      G >= 1 && (He.a = He.b), He.b = null;
    }
  }
  function Wr() {
    const k = performance.now(), A = window.innerHeight, q = window.scrollY;
    if (Math.abs(q - He.y) > A) {
      He.anchor = Ur();
      for (const Lt of He.views.values()) qr(Lt, He.anchor);
      He.near = He.ahead = null;
    } else q !== He.y && (He.anchor = { ...He.anchor, y: He.anchor.y - (q - He.y) });
    He.y = q;
    const G = bs(k), { a: ie } = He, ye = He.b ?? ie, Te = [ie, ye].map(sr), Je = (Lt) => Lt?.a === ie && Lt.b === ye && Lt.spans.every(([on, ba], ya) => -Te[ya] >= on && A - Te[ya] <= ba);
    Je(He.near) ? He.b && Kr(A) : (He.near = Je(He.ahead) ? He.ahead : Yr(ie, ye, A), He.ahead = null, or(He.near, A), Xs());
    const { near: st } = He, rt = q - He.head;
    n.classList.add("zooming"), d.glide(st, Te.map((Lt, on) => Lt + st.down[on]), G, { width: B, top: rt, vh: A }), Ya(Te, G, rt), !He.b && He.size === D && k - He.since > Qb ? Vr() : He.frame = requestAnimationFrame(Wr);
  }
  function Yr(k, A, q) {
    const G = q * 0.4, ie = [k, A].map(sr).map((Je) => [-Je - G, q - Je + G]), ye = jb(k, A, ie[0], ie[1]), Te = Gr(A, 1, ye);
    return k !== A && Te.push(...Gr(k, 0, ye)), { a: k, b: A, near: ye, items: r, look: m, down: ie.map(([Je]) => Je), spans: ie, signs: Te };
  }
  function or(k, A) {
    const [{ down: q }, G] = [k, A / 2 + A * 0.4], ie = [];
    for (const { index: ye, a: Te, b: Je } of k.near)
      wi(Math.max(Te.w, Te.h, Je.w, Je.h) * devicePixelRatio) && ie.push({ s: r[ye].s, away: Math.abs(Je.y + Je.h / 2 - q[1] - G) });
    pe = null, d.want(ie.sort((ye, Te) => ye.away - Te.away).map(({ s: ye }) => ye));
  }
  function Kr(k) {
    if (He.ahead) return;
    const { a: A, b: q } = He, G = q.size > A.size ? 1 / 0 : 0;
    let ie = !1;
    const ye = Er(q), Te = ou(q.size, G, (Je) => He.views.has(Je) ? ye(Je) : ie ? G : (ie = !0, ye(Je)));
    Te !== null && !ie && (He.ahead = Yr(q, fa(Te), k));
  }
  function Xs() {
    for (const { el: k } of He.signs) k.remove();
    He.signs = He.near.signs, n.append(...He.signs.map(({ el: k }) => k));
  }
  function Gr(k, A, q) {
    const G = /* @__PURE__ */ new Map();
    for (const st of q)
      (A ? st.only >= 0 : st.only < 0) && G.set(st.index, st);
    const ie = [];
    if (!G.size) return ie;
    const ye = Math.max(...G.keys()), Te = Math.min(...G.keys()), Je = k.rows.filter((st) => st.to > Te && st.from <= ye);
    for (const st of Je.flatMap((rt) => Ll(rt, r, B, m))) {
      const rt = G.get(st.at);
      if (!rt) continue;
      const Lt = a.makeHead();
      Lt.classList.add("adrift"), xe(Lt, st);
      const on = A ? rt.b : rt.a;
      st.part && (Lt.style.width = st.w + "px"), ie.push({ el: Lt, box: rt, right: st.x - on.x, down: st.top - on.top });
    }
    return ie;
  }
  function Ya(k, A, q) {
    for (const { el: G, box: ie, right: ye, down: Te } of He.signs) {
      const Je = ie.a.top + k[0], st = ie.a.x + (ie.b.x - ie.a.x) * A + ye, rt = Je + (ie.b.top + k[1] - Je) * A + Te + q;
      G.style.transform = "translate(" + st.toFixed(2) + "px," + rt.toFixed(2) + "px)", ie.only && (G.style.opacity = Ib(ie.only, A).toFixed(3));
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
    const { a: k, anchor: A } = He, q = Math.round(He.head - sr(k));
    if (Ma(), k.rows !== s) {
      for (const [G, ie] of Array.from(l)) Z(G, ie);
      Be(), u.length = 0, s.length = 0;
      for (const G of k.rows) {
        s.push(G);
        for (const ie of Ll(G, r, B, m)) o.push(ie);
      }
      h = k.packed, E = k.whole, me(V());
    }
    if (xn = null, !X) {
      ne = q;
      return;
    }
    window.scrollY !== q && window.scrollTo(0, q), kt = ne = window.scrollY, le = performance.now(), re = 0, wa = { anchor: A, y: window.scrollY }, Rt(), a.laid?.(), Ye() && Ot();
  }
  function va() {
    He && (He.a = fa(D), Vr());
  }
  async function Ar() {
    const k = ++j;
    P = !0, ae({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const Je = Zn(s, _e(), _e() + window.innerHeight * (1 + Ul));
      return Je ? s[Je[1]].to : 0;
    }, q = [], G = /* @__PURE__ */ new Map(), ie = () => {
      if (!$ || window.scrollY <= 0) return q.length >= A();
      const Je = rr(), st = Je.filter((rt) => G.has(rt.id)).map((rt) => G.get(rt.id));
      return st.length * 2 > Je.length && q.length >= Math.max(...st) + 2 * da().length;
    };
    let ye = null, Te = !1;
    try {
      do {
        const st = await a.fetchPage(ye);
        if (k !== j) return;
        ye === null && (b = st.parts ?? null);
        for (const rt of st.photos) {
          if ($) for (const Lt of rt.m ?? [rt]) G.set(Lt.id, q.length);
          q.push(rt);
        }
        ye = st.next, Wt(st);
      } while (ye !== null && !ie());
      const Je = $ ? rr() : null;
      $ = !1, P = !1, z = ye, R = ye === null, Xn(() => {
        r.length = 0, _.length = 0, he(q);
      }, Je);
    } catch (Je) {
      Te = !0, k === j && ae({ error: String(Je) });
    } finally {
      k === j && (Te && (P = !1), ae({ loading: !1, count: r.length, exhausted: V(), total: H, tiles: F, stacked: N }), Te || it());
    }
  }
  function Xr() {
    if (!X) return;
    const k = n.clientWidth;
    k === B || k <= 0 || (B = k, Xn());
  }
  let Jr = !1, rn = null, Da = 0, ta = null, Ka = !1;
  function se(k, A) {
    const q = n.getBoundingClientRect();
    return { x: k - q.left, y: A - q.top };
  }
  function Oe(k) {
    ta || (ta = document.createElement("div"), ta.className = "marquee", n.appendChild(ta)), ta.hidden = !1, ta.style.width = k.right - k.left + "px", ta.style.height = k.bottom - k.top + "px", ta.style.transform = "translate(" + k.left + "px," + k.top + "px)";
  }
  function We() {
    if (!rn) return;
    const { x: k, y: A } = se(rn.cx, rn.cy);
    if (!rn.live) {
      if (Math.abs(k - rn.ax) < vu && Math.abs(A - rn.ay) < vu) return;
      rn.live = !0, a.sweepStart(rn.index === null ? null : r[rn.index], rn.index);
    }
    const q = {
      left: Math.min(rn.ax, k),
      right: Math.max(rn.ax, k),
      top: Math.min(rn.ay, A),
      bottom: Math.max(rn.ay, A)
    };
    Oe(q), a.sweepMove(Cl(s, r, B, q, m).map((G) => r[G]));
  }
  function Mt(k) {
    if (va(), Ka = !1, !Jr || k.button !== 0 || k.shiftKey) return;
    const { x: A, y: q } = se(k.clientX, k.clientY), ie = Cl(s, r, B, { left: A, top: q, right: A, bottom: q }, m);
    rn = {
      ax: A,
      ay: q,
      cx: k.clientX,
      cy: k.clientY,
      index: ie.length ? ie[0] : null,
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
    const A = rn.live;
    rn = null, ta && (ta.hidden = !0), A && (Ka = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Mt);
  function vn(k) {
    const A = k.target.closest(".tile");
    if (A || !d) return A;
    const { x: q, y: G } = se(k.clientX, k.clientY), [ie] = Cl(s, r, B, { left: q, top: G, right: q, bottom: G }, m);
    return ie === void 0 ? null : (Rt(!0), l.get(ie) ?? null);
  }
  function Hn(k) {
    if (Ka) {
      Ka = !1;
      return;
    }
    const A = k.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], k);
      return;
    }
    const q = vn(k);
    if (!q || !n.contains(q)) return;
    const G = Number(q.dataset.index), ie = r[G];
    ie && a.activate && a.activate(ie, k, q, G);
  }
  n.addEventListener("click", Hn);
  let lr = null;
  const Zr = matchMedia("(prefers-reduced-motion: reduce)");
  function ha(k) {
    const A = Rn.get(k.target.closest(".tile"));
    for (const G of A?.cards ?? []) G.classList.remove("prompt");
    const q = k.type === "pointerover" && k.pointerType === "mouse" && !Zr.matches ? A?.deck : null;
    q !== lr && (lr?.open(!1), q?.open(!0), lr = q);
  }
  n.addEventListener("pointerover", ha), n.addEventListener("pointerleave", ha);
  const mn = new MutationObserver(g.redraw);
  mn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function En(k) {
    const A = a.menu && vn(k);
    if (!A) return;
    const q = Number(A.dataset.index);
    r[q] && a.menu(r[q], k, A, q);
  }
  n.addEventListener("contextmenu", En), window.addEventListener("scroll", sa, { passive: !0 });
  let qn = 0;
  const ir = new ResizeObserver(() => {
    clearTimeout(qn), qn = setTimeout(Xr, 100);
  });
  ir.observe(n);
  const Qr = new IntersectionObserver(
    (k) => {
      X && k.some((A) => A.isIntersecting) && Ot();
    },
    { rootMargin: "0px 0px " + cu + "px 0px" }
  );
  Qr.observe(t);
  let Js = 3, Rr = 0;
  function Ea() {
    !a.readAhead || a.sparing || Js-- <= 0 || (pe = null, d = Sb(n, {
      next: (k) => X ? Qt(k) : [],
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
    reset(k = null, A = !1) {
      j++, $ = !1;
      for (const q of Y?.pictures ?? []) q.complete || q.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: k, beside: A, pictures: [] }, P = !0, Ut = wt();
        return;
      }
      P = !1, cn(k, A), Rt(), Ot();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(k) {
      const A = typeof k == "number" ? k : null;
      A !== H && (H = A, ue(), ae({ total: H }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [k, A] of ht) a.fillHead(A, o[k], at(o[k].at));
      if (a.fill)
        for (const [k, A] of l)
          a.fill(A, r[k]), bt(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(k, A = O, q = M, G = T) {
      Y && (Object.assign(Y, { order: q, beside: G }), [q, G] = [M, T]);
      const ie = k === m && q === M && G === T;
      if (!(ie && A === O)) {
        if (ie && (He || Hr())) {
          Tr(A);
          return;
        }
        m = k, O = A, D = Ns(A), M = q, T = G, B = n.clientWidth, Xn(), it();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(k) {
      k !== X && (X = k, va(), clearTimeout(Ze), k && (window.scrollTo(0, ne), Xr(), Rt(!0), K ? this.refresh() : Ye() ? Ot() : it()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return K = !X, K ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Ut = Ar(), Ut);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return $ = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(k) {
      return { item: r[k], tile: l.get(k) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(k) {
      const A = (G) => G.id === k || G.m?.some((ie) => ie.id === k);
      let q = 0;
      for (; ; ) {
        for (; q < r.length; q++) if (A(r[q])) return q;
        if (_.length) {
          fn();
          continue;
        }
        if (R) return -1;
        const G = r.length;
        if (await Ot(), r.length === G) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(k) {
      He && (va(), Rt(!0));
      const A = l.get(k);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), Zb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(k) {
      for (va(); k >= h && !V(); ) {
        const ie = h;
        if (await Ot(), h === ie) break;
      }
      const A = s.find((ie) => ie.to > k);
      if (!A) return null;
      const q = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + A.top - q)), Rt(!0);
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
      const A = j, q = Br(r, k, M);
      let G = k;
      for (; !hi(r, G, M); ) G--;
      for (; ; ) {
        const ie = at(G), ye = r.length;
        if (V() || G + ie.length < ye - Yi) return { from: G, day: q, items: ie };
        if (await Ot(), A !== j || r.length === ye) return { from: k, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(k, A) {
      return r.slice(Math.min(k, A), Math.max(k, A) + 1);
    },
    destroy() {
      j++, X = !1, n.removeEventListener("click", Hn), n.removeEventListener("pointerover", ha), n.removeEventListener("pointerleave", ha), mn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", En), clearTimeout(Ze), n.removeEventListener("pointerdown", Mt), window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), window.removeEventListener("scroll", sa), ir.disconnect(), Qr.disconnect(), clearTimeout(qn), clearTimeout(De), clearTimeout(Rr), cancelAnimationFrame(At), cancelAnimationFrame(ee), Ma(), d?.destroy(), cancelAnimationFrame(Da), ta?.remove();
    }
  };
}
var dy = /* @__PURE__ */ S("<small> </small>"), fy = /* @__PURE__ */ S('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), vy = /* @__PURE__ */ S('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function _u(n, t) {
  Nt(t, !0);
  let a = oe(t, "key", 3, ""), r = oe(t, "grouped", 3, ""), s = oe(t, "total", 3, null), o = oe(t, "triage", 3, !1), l = oe(t, "look", 3, "plain"), i = oe(t, "tall", 3, Vs), c = oe(t, "active", 3, !0), u = oe(t, "dated", 3, null), d = oe(t, "dates", 3, "above"), g = oe(t, "excludedDirs", 19, () => []), h = oe(t, "selecting", 3, !1), _ = oe(t, "selectedKeys", 19, () => []), x = oe(t, "onActivate", 3, () => {
  }), b = oe(t, "onMenu", 3, null), m = oe(t, "onDay", 3, () => {
  }), y = oe(t, "onOverride", 3, async () => null), M = oe(t, "onExcludeFolder", 3, () => {
  }), T = oe(t, "onState", 3, () => {
  }), O = oe(t, "onSweepStart", 3, () => {
  }), D = oe(t, "onSweepMove", 3, () => {
  }), E = oe(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ Q(null), H = /* @__PURE__ */ Q(null), F = /* @__PURE__ */ Q(null), N = null, R = "", P = "";
  const B = /* @__PURE__ */ U(() => new Set(_())), j = { null: "exclude", exclude: "include", include: "clear" };
  function ee(te) {
    const xe = te.toLowerCase().startsWith(Us.toLowerCase()) ? te.slice(Us.length + 1) : te;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function ae(te) {
    const xe = document.createElement("div");
    xe.className = "tile-path", te.appendChild(xe);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", te.appendChild(Be);
    const at = document.createElement("button");
    at.className = "dirchip", at.type = "button", at.textContent = "Exclude folder", te.appendChild(at);
  }
  function X(te, xe) {
    const Be = te.querySelector(".tile-path");
    Be && (Be.textContent = xe.p ? ee(xe.p) : "");
    const at = te.querySelector(".dirchip");
    if (at) {
      const _t = Id(xe.p ?? ""), lt = _t !== "" && Ui(g(), _t);
      at.hidden = _t === "", at.disabled = lt, at.dataset.state = lt ? "exclude" : "none", at.title = lt ? `Already excluded: ${_t}` : `Exclude everything in ${_t}, subfolders too`;
    }
    const mt = te.querySelector(".chip");
    mt && (mt.dataset.state = xe.o || "none", mt.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", mt.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ne = /* @__PURE__ */ U(() => d() === "off" ? null : u()), de = /* @__PURE__ */ U(() => d() === "beside"), K = Jw();
  let Y = !0, $ = !1;
  function V() {
    if (Y && e(z).clientWidth > 0) {
      const te = Ns(i());
      K.update(N.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), $, e(ne), e(de), te), Y = !1;
    }
    return K;
  }
  const he = (te) => c() ? V().dayAt(te) : void 0;
  let me = /* @__PURE__ */ Q(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ce() {
    Y = !0, e(ne) && requestIdleCallback(() => {
      e(z) && e(ne) && p(me, V() && $ ? K.months() : []);
    });
  }
  let ue = null;
  function _e(te) {
    const xe = te.target.closest(".tile");
    if (!xe || te.ctrlKey || te.altKey || te.metaKey) return;
    const Be = Number(xe.dataset.index);
    if (te.key === "Tab" && te.shiftKey) {
      e(F).tabIndex = -1, setTimeout(() => e(F).tabIndex = 0);
      return;
    }
    if (te.key === "Enter" || te.key === " " && h()) {
      te.preventDefault(), te.repeat || x()(N.at(Be).item, xe, Be, te.shiftKey);
      return;
    }
    const at = V().step(Be, te.key, window.innerHeight - e(z).offsetTop, ue);
    at && (te.preventDefault(), ue = at.goal, at.at !== Be && Ce(at.at));
  }
  async function Ce(te) {
    Z(te), N.at(te).tile || await N.walkTo(te), N.focus(te);
  }
  function Z(te) {
    const { top: xe, height: Be, lead: at } = K.rowOf(te), mt = xe - at, _t = Be + at, lt = h() ? 78 : 14, At = mt + _t + e(z).offsetTop + lt - window.innerHeight;
    window.scrollY > mt ? window.scrollTo(0, mt) : window.scrollY < At && window.scrollTo(0, At);
  }
  function be() {
    N.finishZoom();
    const te = V().firstBelow(window.scrollY);
    te >= 0 && Ce(te);
  }
  function fe(te) {
    const xe = te.target.closest(".tile"), Be = xe && N.at(Number(xe.dataset.index)).item;
    if (!Be) return;
    const at = Be.d ? wr(Be.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", Be.n > 1 ? `${at}, stack of ${Be.n}` : at);
  }
  function we() {
    e(F).tabIndex = 0, e(F).addEventListener("focus", be), e(z).addEventListener("keydown", _e), e(z).addEventListener("pointerdown", () => ue = null), e(z).addEventListener("focusin", fe);
  }
  function Ge(te) {
    const xe = document.createElement("span");
    xe.className = "tick", te.appendChild(xe);
  }
  function Ve(te, xe) {
    te.dataset.selected = e(B).has(il(xe)) ? "on" : "off";
  }
  function Le() {
    const te = document.createElement("div");
    te.className = "day", te.setAttribute("role", "heading"), te.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, te.append(xe, Be), te;
  }
  function Re(te, xe, Be, at) {
    const mt = Og(xe, Be);
    te.replaceChildren(...["date", "weekday", "month", "year"].map((_t) => {
      const lt = document.createElement("span");
      return lt.className = _t, lt.textContent = mt[_t], lt;
    })), te.classList.toggle("first", Be), te.classList.toggle("leads", at);
  }
  let et = /* @__PURE__ */ Q(
    null
    // the next part that is folded away
  ), Ee = /* @__PURE__ */ Q(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Xe(te, xe) {
    const Be = e(Ee).find((_t) => _t.t === xe), at = document.createElement("strong");
    at.textContent = Be?.title ?? "";
    const mt = document.createElement("span");
    mt.textContent = Be?.about ?? "", te.replaceChildren(at, ` ${Be?.photos.toLocaleString() ?? ""}`, mt), te.title = "";
  }
  function nt(te, { day: xe, month: Be, w: at, beside: mt, leads: _t, part: lt = 0 }, At) {
    te.classList.toggle("beside", mt === !0), te.classList.toggle("part", lt > 0);
    const [De, vt] = te.children;
    if (De.disabled = lt > 0, lt) return Xe(De, lt);
    mt ? Re(De, xe, Be, _t) : De.replaceChildren(...Lg(xe, Be, at).flatMap(([Gt, an], Se) => {
      const Me = document.createElement("strong");
      return Me.textContent = Gt, [Se ? " · " : "", Me, an && " " + an];
    }));
    const Dt = xe ? wr(xe) : "No date";
    De.title = h() || !xe ? "" : `See only ${Dt}`;
    const Rt = h() ? At.filter((Gt) => e(B).has(il(Gt))).length : 0, xt = Rt ? Rt === At.length ? "all" : "some" : "none";
    vt.dataset.state = xt, vt.title = xt === "all" ? "Deselect the whole day" : "Select the whole day", vt.setAttribute("aria-label", `Select the whole day, ${Dt}`), vt.setAttribute("aria-pressed", xt === "some" ? "mixed" : String(xt === "all"));
  }
  kn(() => (N = uy(e(z), e(H), {
    fetchPage: (te) => t.fetchPage(te),
    thumbHash: qi,
    average: up,
    readAhead: !o(),
    sparing: bn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ae : Ge,
    fill: o() ? X : Ve,
    look: yn(() => l()),
    tall: yn(() => i()),
    order: yn(() => e(ne)),
    beside: yn(() => e(de)),
    folded: (te, xe) => {
      p(et, te, !0), p(Ee, xe ?? []);
    },
    makeHead: Le,
    fillHead: nt,
    head: ({ day: te, at: xe, part: Be }, at) => {
      !Be && at.target.closest(".day-all, .day-name") && m()(te, xe);
    },
    laid: ce,
    menu: b() ? (te, xe, Be, at) => {
      xe.preventDefault(), b()(te, Be, at, xe.clientX, xe.clientY);
    } : null,
    onState: (te) => {
      $ = te.exhausted ?? $, ce(), T()(te);
    },
    sweepStart: (te, xe) => O()(te, xe),
    sweepMove: (te) => D()(te),
    sweepEnd: () => E()(),
    activate: async (te, xe, Be, at) => {
      if (xe.target.closest(".dirchip")) {
        M()(te);
        return;
      }
      if (!xe.target.closest(".chip")) {
        x()(te, Be, at, xe.shiftKey);
        return;
      }
      const mt = j[te.o ?? "null"];
      te.o = await y()(te, mt), X(Be, te);
    }
  }), R = a(), P = r(), N.setSweeping(h()), N.setActive(c()), o() || we(), () => N?.destroy())), Tt(() => {
    N?.setSweeping(h());
  }), Tt(() => {
    const te = a(), xe = r(), Be = s(), at = c(), mt = l(), _t = i(), lt = e(ne), At = e(de);
    N && (N.setActive(at), at && (Y = !0, te !== R ? (R = te, p(me, []), N.setLook(mt, _t), N.reset(lt, At)) : (N.setLook(mt, _t, lt, At), xe !== P && N.regroup()), P = xe, Be !== null && N.setTotal(Be)));
  });
  function gt() {
    N?.finishZoom();
  }
  function Ne(te) {
    return N?.walkTo(te);
  }
  function Qe() {
    return N?.refresh();
  }
  function pe(te) {
    return N?.at(te);
  }
  function ke(te) {
    N?.focus(te);
  }
  async function Pe(te) {
    return await N?.indexOf(te) ?? -1;
  }
  function Fe(te) {
    N?.flash(te);
  }
  function Ze(te, xe) {
    return N?.itemsBetween(te, xe) ?? [];
  }
  async function ot(te) {
    return await N?.dayAround(te) ?? { from: te, day: null, items: [] };
  }
  let kt = "";
  Tt(() => {
    const te = g().join(`
`);
    !N || te === kt || (kt = te, N.refill());
  });
  let le = null, re = !1;
  Tt(() => {
    const te = _(), xe = h();
    !N || te === le && xe === re || (le = te, re = xe, N.refill());
  });
  var Ae = {
    finishZoom: gt,
    walkTo: Ne,
    refresh: Qe,
    tileAt: pe,
    focusTile: ke,
    indexOf: Pe,
    flash: Fe,
    itemsBetween: Ze,
    dayAround: ot
  }, je = vy();
  Pt("resize", pn, () => Y = !0);
  var ct = qe(je);
  {
    var bt = (te) => {
      {
        let xe = /* @__PURE__ */ U(() => !c());
        nb(te, {
          dayAt: he,
          get months() {
            return e(me);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    W(ct, (te) => {
      e(ne) && te(bt);
    });
  }
  var Ue = v(ct, 2);
  Bn(Ue, (te) => p(F, te), () => e(F));
  var Ie = v(Ue, 2);
  let ut;
  var ht = f(Ie);
  Bn(ht, (te) => p(H, te), () => e(H)), Bn(Ie, (te) => p(z, te), () => e(z));
  var St = v(Ie, 2);
  {
    var pt = (te) => {
      const xe = /* @__PURE__ */ U(() => e(Ee).find((xt) => xt.t === e(et))), Be = /* @__PURE__ */ U(() => e(Ee).filter((xt) => xt.t > e(et)));
      var at = fy(), mt = f(at), _t = f(mt), lt = v(_t), At = f(lt), De = v(mt, 2), vt = f(De), Dt = v(De, 2);
      {
        var Rt = (xt) => {
          var Gt = dy(), an = f(Gt);
          I((Se) => L(an, `Then ${Se ?? ""}`), [
            () => e(Be).map((Se) => `${Se.photos.toLocaleString()} ${Se.title.toLowerCase()}`).join(", ")
          ]), w(xt, Gt);
        };
        W(Dt, (xt) => {
          e(Be).length && xt(Rt);
        });
      }
      I(
        (xt, Gt) => {
          L(_t, `Show ${xt ?? ""} more: `), L(At, Gt), L(vt, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), J("click", mt, () => N.unfold()), w(te, at);
    };
    W(St, (te) => {
      e(et) !== null && c() && te(pt);
    });
  }
  return I(() => {
    ve(Ue, "hidden", !c()), ut = Ke(Ie, 1, "canvas", null, ut, { selecting: h() }), ve(Ie, "hidden", !c());
  }), w(n, je), It(Ae);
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
  let a = oe(t, "rows", 19, () => []), r = oe(t, "rules", 19, () => []), s = oe(t, "root", 3, null), o = oe(t, "picked", 3, null), l = oe(t, "checked", 19, () => /* @__PURE__ */ new Set());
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
    var _ = (x) => {
      var b = My(), m = f(b), y = f(m), M = f(y);
      {
        var T = (F) => {
          var N = my();
          w(F, N);
        };
        W(M, (F) => {
          e(i) && F(T);
        });
      }
      var O = v(M), D = f(O), E = v(O, 3);
      {
        var z = (F) => {
          var N = _y(), R = f(N);
          I(() => L(R, t.screen.heading[1])), w(F, N);
        };
        W(E, (F) => {
          t.screen.heading[1] && F(z);
        });
      }
      var H = v(m);
      yt(H, 21, a, Ba, (F, N, R) => {
        const P = /* @__PURE__ */ U(() => e(u).get(e(N).key));
        var B = Sy();
        let j;
        var ee = f(B);
        {
          var ae = (Z) => {
            const be = /* @__PURE__ */ U(() => l().has(e(N).key));
            var fe = by(), we = f(fe);
            let Ge;
            var Ve = f(we);
            {
              var Le = (Re) => {
                var et = wy();
                w(Re, et);
              };
              W(Ve, (Re) => {
                e(be) && Re(Le);
              });
            }
            I(
              (Re) => {
                Ge = Ke(we, 1, "check svelte-1v3p82v", null, Ge, { on: e(be) }), ve(we, "aria-checked", e(be)), ve(we, "aria-label", `Tick ${Re ?? ""}`);
              },
              [() => c(e(N))]
            ), J("click", we, (Re) => {
              Re.stopPropagation(), t.oncheck(e(N), R, Re.shiftKey);
            }), w(Z, fe);
          };
          W(ee, (Z) => {
            e(i) && Z(ae);
          });
        }
        var X = v(ee), ne = f(X), de = f(ne);
        {
          var K = (Z) => {
            var be = yy(), fe = f(be);
            I(() => {
              ve(be, "aria-label", d[e(P)]), ve(fe, "d", e(P) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), w(Z, be);
          };
          W(de, (Z) => {
            e(P) && Z(K);
          });
        }
        var Y = v(ne, 2);
        {
          var $ = (Z) => {
            var be = ky(), fe = f(be);
            I(
              (we) => {
                ve(be, "aria-pressed", o() === e(N).key), L(fe, we);
              },
              [() => c(e(N))]
            ), w(Z, be);
          }, V = (Z) => {
            var be = dn();
            I((fe) => L(be, fe), [() => c(e(N))]), w(Z, be);
          };
          W(Y, (Z) => {
            t.screen.sheet !== !1 ? Z($) : Z(V, -1);
          });
        }
        var he = v(X), me = f(he), ce = v(he), ue = f(ce), _e = v(ce);
        {
          var Ce = (Z) => {
            var be = xy(), fe = f(be);
            I(() => L(fe, e(N).detail ?? "")), w(Z, be);
          };
          W(_e, (Z) => {
            t.screen.heading[1] && Z(Ce);
          });
        }
        I(
          (Z, be) => {
            j = Ke(B, 1, "svelte-1v3p82v", null, j, {
              picked: o() === e(N).key,
              clickable: t.screen.sheet !== !1
            }), Ke(ne, 1, `mark ${e(P) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(ne, "title", d[e(P)] ?? ""), L(me, Z), L(ue, be);
          },
          [() => ft(e(N).paths), () => Qn(e(N).bytes)]
        ), J("click", B, () => t.onpick(e(N))), w(F, B);
      }), I(() => L(D, t.screen.heading[0] ?? "")), w(x, b);
    };
    W(h, (x) => {
      a().length && x(_);
    });
  }
  w(n, g), It();
}
Bt(["click"]);
var Ty = /* @__PURE__ */ ea('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Ay = /* @__PURE__ */ S('<button class="menu svelte-1q6vvua"> </button>'), Ry = /* @__PURE__ */ S('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Py = /* @__PURE__ */ S('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function yu(n, t) {
  Nt(t, !0);
  let a = oe(t, "error", 3, !1), r = oe(t, "action", 3, null), s = oe(t, "onclose", 3, () => {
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
    var h = (T) => {
      var O = Ty();
      w(T, O);
    };
    W(g, (T) => {
      a() && T(h);
    });
  }
  var _ = v(g, 2), x = f(_), b = v(_, 2);
  {
    var m = (T) => {
      var O = Ay(), D = f(O);
      I(() => L(D, r().label)), J("click", O, () => {
        r().run(), s()();
      }), w(T, O);
    };
    W(b, (T) => {
      r() && T(m);
    });
  }
  var y = v(b, 2);
  {
    var M = (T) => {
      var O = Ry();
      J("click", O, () => s()()), w(T, O);
    };
    W(y, (T) => {
      a() && T(M);
    });
  }
  On(u, (T) => Ln?.(T)), I(() => {
    d = Ke(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(x, t.text);
  }), Pt("pointerenter", u, i), Pt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), Sa(1, u, () => qs, () => ({ duration: 180 })), Sa(2, u, () => qs, () => ({ duration: 120 })), w(n, u), It();
}
Bt(["focusin", "focusout", "click"]);
var zy = /* @__PURE__ */ ea('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Oy = /* @__PURE__ */ S('<button class="twisty svelte-pucy57"><!></button>'), Ly = /* @__PURE__ */ S('<span class="twisty svelte-pucy57"></span>'), Cy = /* @__PURE__ */ S('<span class="name root svelte-pucy57"> </span>'), Ny = /* @__PURE__ */ S('<button class="name svelte-pucy57"> </button>'), Iy = /* @__PURE__ */ S('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Dy = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), jy = /* @__PURE__ */ S('<div class="note svelte-pucy57"> </div>'), Fy = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), By = /* @__PURE__ */ S('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Hy = /* @__PURE__ */ S('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function qy(n, t) {
  Nt(t, !0);
  let a = oe(t, "version", 3, 0), r = oe(t, "excludedDirs", 19, () => []), s = oe(t, "picked", 3, null), o = oe(t, "busy", 3, !1), l = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set()));
  async function d(y) {
    p(c, new Set(e(c)).add(y), !0);
    const M = await t.onload(y), T = new Map(e(l)), O = new Set(e(u));
    M ? (T.set(y, M), O.delete(y)) : O.add(y), p(l, T, !0), p(u, O, !0), p(c, new Set([...e(c)].filter((D) => D !== y)), !0);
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
  const _ = /* @__PURE__ */ U(() => {
    const y = [], M = (E, z, H, F, N, R) => {
      const P = e(l).get(E), B = e(i).has(E);
      if (y.push({
        key: E,
        name: z,
        depth: H,
        paths: F,
        bytes: N,
        deeper: R,
        expanded: B,
        here: P?.here ?? null,
        truncated: !!P?.truncated,
        loading: e(c).has(E),
        failed: e(u).has(E),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ui(r(), E)
      }), !(!B || !P))
        for (const j of P.children)
          M(j.path, j.name, H + 1, j.paths, j.bytes, j.deeper);
    }, T = e(l).get(t.root), O = T ? T.children.reduce((E, z) => E + z.paths, 0) + T.here.paths : 0, D = T ? T.children.reduce((E, z) => E + z.bytes, 0) + T.here.bytes : 0;
    return M(t.root, t.root, 0, O, D, !0), y;
  }), x = 8;
  var b = Hy(), m = v(f(b), 2);
  yt(m, 17, () => e(_), (y) => y.key, (y, M) => {
    var T = By(), O = qe(T);
    let D;
    var E = f(O);
    let z;
    var H = v(E, 2);
    {
      var F = (ce) => {
        var ue = Oy(), _e = f(ue);
        {
          var Ce = (be) => {
            var fe = dn("…");
            w(be, fe);
          }, Z = (be) => {
            var fe = zy(), we = f(fe);
            I(() => ve(we, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), w(be, fe);
          };
          W(_e, (be) => {
            e(M).loading ? be(Ce) : be(Z, -1);
          });
        }
        I(() => {
          ve(ue, "aria-expanded", e(M).expanded), ve(ue, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ve(ue, "title", e(M).expanded ? "Close" : "Open");
        }), J("click", ue, () => g(e(M).key)), w(ce, ue);
      }, N = (ce) => {
        var ue = Ly();
        w(ce, ue);
      };
      W(H, (ce) => {
        e(M).deeper ? ce(F) : ce(N, -1);
      });
    }
    var R = v(H, 2);
    {
      var P = (ce) => {
        var ue = Cy(), _e = f(ue);
        I(() => L(_e, e(M).key)), w(ce, ue);
      }, B = (ce) => {
        var ue = Ny(), _e = f(ue);
        I(() => {
          ve(ue, "title", `Show the kept files in ${e(M).key ?? ""}`), L(_e, e(M).name);
        }), J("click", ue, () => t.onpick(e(M))), w(ce, ue);
      };
      W(R, (ce) => {
        e(M).depth === 0 ? ce(P) : ce(B, -1);
      });
    }
    var j = v(R, 2), ee = f(j), ae = v(j, 2), X = f(ae), ne = v(ae, 2), de = f(ne);
    {
      var K = (ce) => {
        var ue = Iy();
        I(() => {
          ue.disabled = o() || e(M).excluded, ve(ue, "aria-label", `Exclude ${e(M).name ?? ""}`), ve(ue, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), J("click", ue, () => t.onexclude(e(M))), w(ce, ue);
      };
      W(de, (ce) => {
        e(M).depth > 0 && ce(K);
      });
    }
    var Y = v(O, 2);
    {
      var $ = (ce) => {
        var ue = Dy();
        let _e;
        I((Ce) => _e = Zt(ue, "", _e, Ce), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), w(ce, ue);
      }, V = (ce) => {
        var ue = jy();
        let _e;
        var Ce = f(ue);
        I(
          (Z, be, fe) => {
            _e = Zt(ue, "", _e, Z), L(Ce, `${be ?? ""} files directly inside · ${fe ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
            }),
            () => ft(e(M).here.paths),
            () => Qn(e(M).here.bytes)
          ]
        ), w(ce, ue);
      };
      W(Y, (ce) => {
        e(M).expanded && e(M).failed ? ce($) : e(M).expanded && e(M).here && e(M).here.paths > 0 && ce(V, 1);
      });
    }
    var he = v(Y, 2);
    {
      var me = (ce) => {
        var ue = Fy();
        let _e;
        I((Ce) => _e = Zt(ue, "", _e, Ce), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), w(ce, ue);
      };
      W(he, (ce) => {
        e(M).truncated && ce(me);
      });
    }
    I(
      (ce, ue, _e) => {
        D = Ke(O, 1, "row svelte-pucy57", null, D, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), z = Zt(E, "", z, ce), L(ee, ue), L(X, _e);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, x) * 11}px` }),
        () => ft(e(M).paths),
        () => Qn(e(M).bytes)
      ]
    ), w(y, T);
  }), w(n, b), It();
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
        ["headerSide", "Sides", 0, (P) => Math.floor(P / 2), 1],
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
  const h = (P) => e(d) === "light" ? P.light : P.dark, _ = (P) => P in rs ? rs : pr, x = (P) => `rgba(${P.r}, ${P.g}, ${P.b}, ${P.a})`, b = /* @__PURE__ */ U(() => JSON.stringify(e(i), null, 2));
  kn(() => {
    const P = localStorage.getItem(a);
    if (P)
      try {
        p(i, Al(JSON.parse(P)), !0);
        return;
      } catch {
      }
    Li();
  });
  function m(P) {
    p(i, Al({ ...e(i), ...P }), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function y(P) {
    p(i, Al(P), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function M(P) {
    m({ [P]: _(P)[P] });
  }
  function T() {
    p(d, Ni(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(b)), p(u, !0);
  }
  var D = Jy();
  let E;
  var z = f(D), H = v(f(z), 4), F = f(H), N = v(z, 2);
  {
    var R = (P) => {
      var B = Xy();
      {
        const Ge = (Le, Re = Jt, et = Jt, Ee = Jt) => {
          var Xe = Uy();
          let nt;
          I(() => {
            nt = Ke(Xe, 1, "undo svelte-1hh0fwb", null, nt, { idle: !et() }), ve(Xe, "aria-label", `Reset ${Re() ?? ""}`);
          }), J("click", Xe, function(...gt) {
            Ee()?.apply(this, gt);
          }), w(Le, Xe);
        };
        var j = v(f(B), 2);
        yt(j, 17, () => r, Ba, (Le, Re) => {
          var et = Yy(), Ee = f(et), Xe = f(Ee), nt = v(Ee, 2), gt = f(nt), Ne = v(nt, 2);
          yt(Ne, 17, () => e(Re).rows, Ba, (Qe, pe) => {
            var ke = /* @__PURE__ */ U(() => ds(e(pe), 5));
            let Pe = () => e(ke)[0], Fe = () => e(ke)[1], Ze = () => e(ke)[2], ot = () => e(ke)[3], kt = () => e(ke)[4];
            const le = /* @__PURE__ */ U(() => e(i)[Pe()] !== _(Pe())[Pe()]), re = /* @__PURE__ */ U(() => typeof ot() == "function" ? ot()(e(g)) : ot());
            var Ae = Wy();
            let je;
            var ct = f(Ae), bt = f(ct), Ue = v(ct, 2), Ie = v(Ue, 2), ut = v(Ie, 2);
            Ge(ut, Fe, () => e(le), () => () => M(Pe())), I(() => {
              je = Ke(Ae, 1, "row svelte-1hh0fwb", null, je, { moved: e(le) }), L(bt, Fe()), ve(Ue, "min", Ze()), ve(Ue, "max", e(re)), ve(Ue, "step", kt()), ve(Ue, "aria-label", Fe()), gr(Ue, e(i)[Pe()]), ve(Ie, "min", Ze()), ve(Ie, "max", e(re)), ve(Ie, "step", kt()), ve(Ie, "aria-label", `${Fe() ?? ""} value`), gr(Ie, e(i)[Pe()]);
            }), J("input", Ue, (ht) => m({ [Pe()]: Number(ht.currentTarget.value) })), J("input", Ie, (ht) => m({ [Pe()]: Number(ht.currentTarget.value) })), w(Qe, Ae);
          }), I(() => {
            L(Xe, e(Re).title), L(gt, e(Re).note);
          }), w(Le, et);
        });
        var ee = v(j, 2), ae = f(ee), X = v(ee, 2), ne = f(X), de = v(X, 2);
        yt(de, 17, () => gh, Ba, (Le, Re) => {
          const et = /* @__PURE__ */ U(() => h(e(Re))), Ee = /* @__PURE__ */ U(() => e(i)[e(et)]), Xe = /* @__PURE__ */ U(() => e(Re).base[e(et)]);
          var nt = Gy(), gt = f(nt), Ne = f(gt), Qe = v(Ne), pe = f(Qe), ke = v(gt, 2), Pe = f(ke), Fe = v(ke, 2);
          yt(Fe, 17, () => o, Ba, (le, re) => {
            var Ae = /* @__PURE__ */ U(() => ds(e(re), 3));
            let je = () => e(Ae)[0], ct = () => e(Ae)[1], bt = () => e(Ae)[2];
            const Ue = /* @__PURE__ */ U(() => e(Ee)[je()] !== e(Xe)[je()]);
            var Ie = Ky();
            let ut;
            var ht = f(Ie), St = f(ht), pt = v(ht, 2), te = v(pt, 2), xe = v(te, 2);
            Ge(xe, ct, () => e(Ue), () => () => m({
              [e(et)]: { ...e(Ee), [je()]: e(Xe)[je()] }
            })), I(() => {
              ut = Ke(Ie, 1, "row svelte-1hh0fwb", null, ut, { moved: e(Ue) }), L(St, ct()), ve(pt, "max", bt()), ve(pt, "step", bt() === 1 ? 0.01 : 1), ve(pt, "aria-label", `${e(d) ?? ""} ${s[e(Re).dark].title ?? ""} ${ct() ?? ""}`), gr(pt, e(Ee)[je()]), ve(te, "max", bt()), ve(te, "step", bt() === 1 ? 0.01 : 1), ve(te, "aria-label", `${e(d) ?? ""} ${s[e(Re).dark].title ?? ""} ${ct() ?? ""} value`), gr(te, e(Ee)[je()]);
            }), J("input", pt, (Be) => m({
              [e(et)]: {
                ...e(Ee),
                [je()]: Number(Be.currentTarget.value)
              }
            })), J("input", te, (Be) => m({
              [e(et)]: {
                ...e(Ee),
                [je()]: Number(Be.currentTarget.value)
              }
            })), w(le, Ie);
          });
          var Ze = v(Fe, 2);
          let ot;
          var kt = f(Ze);
          I(
            (le, re) => {
              L(Ne, `${s[e(Re).dark].title ?? ""} `), L(pe, e(d)), L(Pe, s[e(Re).dark].note), ot = Zt(Ze, "", ot, le), L(kt, re);
            },
            [
              () => ({ background: x(e(Ee)) }),
              () => x(e(Ee))
            ]
          ), w(Le, nt);
        });
        var K = v(de, 2), Y = v(f(K), 4);
        let Ve;
        var $ = f(Y), V = f($), he = v($, 2);
        Ge(he, () => "Blur at the edge", () => e(i).blurEdge !== rs.blurEdge, () => () => M("blurEdge"));
        var me = v(K, 2), ce = v(f(me), 4);
        yt(ce, 21, () => l, Ba, (Le, Re) => {
          var et = /* @__PURE__ */ U(() => ds(e(Re), 2));
          let Ee = () => e(et)[0], Xe = () => e(et)[1];
          var nt = Vy(), gt = f(nt), Ne = f(gt), Qe = v(gt);
          I(() => {
            L(Ne, Ee()), L(Qe, ` — ${Xe() ?? ""}`);
          }), w(Le, nt);
        });
        var ue = v(me, 2), _e = v(f(ue), 4), Ce = f(_e), Z = v(Ce, 2), be = v(Z, 2), fe = f(be), we = v(_e, 2);
        I(() => {
          L(ae, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ne, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Ve = Ke(Y, 1, "row toggle svelte-1hh0fwb", null, Ve, { moved: e(i).blurEdge !== rs.blurEdge }), oh(V, e(i).blurEdge), L(fe, e(u) ? "Copied" : "Copy"), gr(we, e(b));
        }), J("click", X, T), J("change", V, (Le) => m({ blurEdge: Le.currentTarget.checked })), J("click", Ce, () => y(pr)), J("click", Z, () => y(rs)), J("click", be, O);
      }
      w(P, B);
    };
    W(N, (P) => {
      e(c) && P(R);
    });
  }
  I(() => {
    E = Ke(D, 1, "tuner svelte-1hh0fwb", null, E, { folded: !e(c) }), ve(H, "title", e(c) ? "Fold away" : "Open"), L(F, e(c) ? "–" : "+");
  }), yd("innerWidth", (P) => p(g, P, !0)), J("click", H, () => p(c, !e(c))), w(n, D), It();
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
  ), c = /* @__PURE__ */ Q(Ht([])), u = /* @__PURE__ */ Q(null), d = /* @__PURE__ */ Q(null), g = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Q(null), _ = /* @__PURE__ */ Q(null), x = /* @__PURE__ */ Q(null), b = /* @__PURE__ */ Q(null), m = /* @__PURE__ */ Q(null), y = /* @__PURE__ */ Q(!1), M = /* @__PURE__ */ Q(!1), T = /* @__PURE__ */ Q(!1), O = /* @__PURE__ */ Q(!1), D = /* @__PURE__ */ Q(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), E = /* @__PURE__ */ Q(null), z = /* @__PURE__ */ Q(null), H = /* @__PURE__ */ Q(null), F = /* @__PURE__ */ Q(0);
  function N() {
    const C = new URLSearchParams(location.search).get("person");
    return !C || !/^[1-9][0-9]*$/.test(C) ? {} : (history.replaceState(null, "", location.pathname), { person: [C] });
  }
  let R = /* @__PURE__ */ Q(null), P = /* @__PURE__ */ Q(Ht(N())), B = /* @__PURE__ */ Q("newest");
  const j = /* @__PURE__ */ U(() => e(B) === "newest" || e(B) === "oldest");
  let ee = /* @__PURE__ */ Q(Ht(
    L1()
    // how much each style counts in Best photos, remembered too
  ));
  const ae = /* @__PURE__ */ U(() => e(R)?.mix?.sorts.includes(e(B)) ? e(R).mix.groups : null);
  let X = /* @__PURE__ */ Q(Ht(
    Cg()
    // "above" their days, "beside" them, or "off"
  )), ne = /* @__PURE__ */ Q(Ht(gy())), de = /* @__PURE__ */ Q(Ht(
    bm()
    // how large the photographs are drawn, remembered too
  )), K = /* @__PURE__ */ Q(null), Y = /* @__PURE__ */ Q(null), $ = /* @__PURE__ */ Q(null), V = /* @__PURE__ */ Q(null), he = /* @__PURE__ */ Q(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const me = /* @__PURE__ */ U(() => e($) ? e(V) : e(Y)), ce = /* @__PURE__ */ U(() => e($) ? e(he) : e(D)), ue = /* @__PURE__ */ U(() => e(o) === "grid" && !e($) && e(D).total === null ? e(z) : null);
  let _e = /* @__PURE__ */ Q(null), Ce = /* @__PURE__ */ Q(!1), Z = /* @__PURE__ */ Q(Ht([])), be = /* @__PURE__ */ Q(null), fe = null;
  const we = /* @__PURE__ */ U(() => Oc[e(l)]), Ge = /* @__PURE__ */ U(() => e(we).table !== !1), Ve = /* @__PURE__ */ U(() => e(Ge) || e(we).tree === !0), Le = /* @__PURE__ */ U(() => e(we).sheet !== !1 && (e(d) !== null || !e(Ve))), Re = /* @__PURE__ */ U(() => ({
    sort: e(B),
    ...e(ae) && { mix: Ic(Nc(e(ee), e(ae))) },
    ...Object.fromEntries(Object.entries(e(P)).filter(([, C]) => C.length > 0))
  })), et = /* @__PURE__ */ U(() => ({ ...e(Re), ...Wl(e(ne)) })), Ee = /* @__PURE__ */ U(() => e(P).kind?.length ? { kind: e(P).kind } : {}), Xe = /* @__PURE__ */ U(() => ({ sort: "oldest", day: e($)?.day, ...e(Ee) })), nt = /* @__PURE__ */ U(() => ({ ...e(Xe), ...Wl(e(ne)) })), gt = /* @__PURE__ */ U(() => e(ne).on ? "deck" : "plain"), Ne = /* @__PURE__ */ U(() => e(Z).map((C) => C.key)), Qe = /* @__PURE__ */ U(() => Gw(e(Z))), pe = /* @__PURE__ */ U(() => vf(e(ne)));
  Tt(() => {
    e(pe), yn(() => {
      p(Z, [], !0), e(
        H
        // it would bring back stacks that are gone
      )?.undo && p(H, null);
    });
  }), Tt(() => {
    e(et), yn(() => {
      p(be, null);
    });
  });
  const ke = (C) => e(o) === "grid" ? `grid:${JSON.stringify(C)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Pe = /* @__PURE__ */ U(() => ke(e(Re))), Fe = /* @__PURE__ */ U(() => ke(e(et))), Ze = /* @__PURE__ */ U(() => e(we).rule === !1 || e(g).size === 0 ? [] : e(c).filter((C) => e(g).has(C.key)).map((C) => e(we).toRule(C, e(i))).filter((C) => C && Dd(e(_)?.rules ?? [], C) !== "exclude")), ot = /* @__PURE__ */ U(() => (e(_)?.rules ?? []).filter((C) => C.decision === "exclude" && C.term?.column === "dir_under").map((C) => String(C.term.value).replace(/[\\/]+$/, "").toLowerCase())), kt = Xh();
  function le(C, ge = null) {
    const { text: ze, again: dt, soon: Ct } = b_(C, bn);
    if (bn && ge && dt && e(o) === "grid" && !e($) && e(D).total === null) {
      const hn = String(C).includes("/api/") ? "Your photos did not load" : ze;
      p(
        z,
        {
          text: hn,
          soon: Ct,
          retries: new Set(e(z)?.retries).add(ge)
        },
        !0
      );
      return;
    }
    const un = new Set(e(E)?.retries);
    ge && dt && un.add(ge), p(E, { text: ze, retries: un }, !0);
  }
  function re() {
    const { retries: C } = e(E);
    p(E, null);
    for (const ge of C) ge();
  }
  function Ae() {
    for (const C of e(z).retries) C();
  }
  Tt(() => {
    if (!e(ue)?.soon) return;
    const C = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(C);
  });
  async function je(C, ge = null) {
    try {
      return e(E)?.retries.size || p(E, null), await C();
    } catch (ze) {
      return le(ze, ge), null;
    }
  }
  function ct(C, { undo: ge = null } = {}) {
    p(H, { text: C, undo: ge }, !0);
  }
  const bt = () => e(me)?.refresh();
  async function Ue(C) {
    const ge = await C;
    return e(E)?.retries.has(bt) && p(E, null), ge;
  }
  function Ie({ error: C, ...ge }) {
    return C && le(C, bt), ge;
  }
  const ut = Ad(
    () => {
      p(M, !0), je(async () => {
        const C = e(d), ge = C?.at === "end" || C?.at === void 0 ? void 0 : 0, { stale: ze, value: dt } = await kt(() => qt.counts(C, ge));
        ze || (p(_, dt, !0), p(x, C, !0));
      }).finally(() => {
        p(M, !1);
      });
    },
    220
  );
  async function ht() {
    p(b, "loading");
    const C = await je(() => qt.files());
    p(b, C, !0), p(y, !1), p(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function St(C = !1) {
    if (e(o) !== "triage" || !e(Ge)) {
      p(c, [], !0);
      return;
    }
    p(O, !0);
    const ge = e(we).name === "source_folder" && e(i) ? { root: e(i) } : {};
    C && (ge.live = "1");
    const ze = await je(() => qt.screen(e(we).name, ge));
    p(c, ze?.rows ?? [], !0), p(O, !1);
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
  async function te() {
    await je(
      async () => {
        p(R, await qt.facets(), !0);
      },
      te
    );
  }
  kn(te), Tt(() => {
    if (!e(R)) return;
    const C = e(R).stacking?.levels ?? [];
    yn(() => {
      const ge = py(e(ne), C);
      ge !== e(ne) && p(ne, bu(ge), !0);
    });
  });
  function xe(C, ge) {
    p(P, { ...e(P), [C]: ge }, !0);
  }
  function Be(C) {
    if (e(we).sheet !== !1) {
      if (e(we).drill && !e(i)) {
        p(u, C.key, !0), p(
          d,
          {
            ...e(we).toRule(C, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), p(i, C.key, !0), ut();
        return;
      }
      p(u, C.key, !0), p(
        d,
        {
          ...e(we).toRule(C, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function at(C, ge, ze) {
    const dt = new Set(e(g)), Ct = !dt.has(C.key), un = ze && e(h) !== null ? e(c).findIndex((sn) => sn.key === e(h)) : -1, [hn, tn] = un < 0 ? [ge, ge] : un < ge ? [un, ge] : [ge, un];
    for (let sn = hn; sn <= tn; sn++)
      Ct ? dt.add(e(c)[sn].key) : dt.delete(e(c)[sn].key);
    p(g, dt, !0), p(h, C.key, !0);
  }
  function mt() {
    p(g, /* @__PURE__ */ new Set(), !0), p(h, null);
  }
  function _t(C) {
    p(d, C, !0), p(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(C = !1) {
    p(d, null), p(u, null), C && p(i, null), ut.now();
  }
  async function At() {
    p(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Ti(F), await St(), ut.now();
  }
  async function De() {
    if (!e(d)) return;
    p(T, !0);
    const C = e(d).at === "end" ? void 0 : 0, ge = await je(() => qt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      },
      C
    ));
    p(T, !1), ge && (p(d, null), p(u, null), await At());
  }
  async function vt() {
    const C = e(Ze);
    if (!C.length) {
      mt();
      return;
    }
    p(T, !0);
    for (const ge of C)
      if (!await je(() => qt.addRule({
        column: ge.column,
        op: ge.op,
        value: ge.value,
        decision: "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      }))) break;
    p(T, !1), mt(), p(d, null), p(u, null), await At();
  }
  async function Dt(C) {
    if (!C || Ui(e(ot), C)) return;
    p(T, !0);
    const ge = await je(() => qt.addRule({
      column: "dir_under",
      op: "=",
      value: C,
      decision: "exclude",
      note: `screen ${e(we).id} ${e(we).title}`
    }));
    p(T, !1), ge && await At();
  }
  const Rt = (C) => Dt(Id(C.p ?? "")), xt = (C) => Dt(C.key);
  async function Gt(C) {
    p(T, !0), await je(() => qt.deleteRule(C.id)), p(T, !1), await At();
  }
  async function an(C, ge) {
    p(T, !0), await je(() => qt.moveRule(C.id, ge)), p(T, !1), await At();
  }
  async function Se() {
    await je(async () => {
      p(R, await qt.facets(), !0);
    });
  }
  async function Me(C, ge) {
    const ze = await je(() => qt.override(C.s, ge));
    return ze ? (p(y, !0), ut(), ze.decision) : C.o ?? null;
  }
  let tt = /* @__PURE__ */ Q(null);
  const Ye = 15e3;
  let $e = !1;
  const it = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Et = bn && !$a && p_() && (it || navigator.serviceWorker.controller) ? m_({
    onState: (C) => p(tt, C, !0),
    onSaid: Ot,
    views: Ut
  }) : null;
  function Ut() {
    const C = Wl(e(ne)), ge = (ze) => ({
      sort: ze,
      ...e(R)?.mix?.sorts.includes(ze) && { mix: Ic(Nc(e(ee), e(R).mix.groups)) }
    });
    return [
      () => oi("/api/facets"),
      ...[
        { ...ge("newest"), ...C },
        { ...ge("oldest"), ...C },
        { ...ge("best"), ...C },
        ...e(ne).on ? [ge("newest")] : []
      ].map((ze) => (dt) => oi("/api/photos", Ft(ze, dt)))
    ];
  }
  function Ot({ signedOut: C, released: ge, changed: ze }) {
    C ? location.replace("/login") : ge && performance.now() < Ye && !e(K) && !e(_e) && !e(Ce) && !e($) && !window.scrollY ? location.reload() : ze && ($e = !0, Wt());
  }
  async function Wt() {
    !$e || e(K) || ($e = !1, e($) && e(Y)?.refresh(), e(me)?.refresh(), p(R, await qt.facets().catch(() => null) ?? e(R), !0));
  }
  Tt(() => {
    e(K) || yn(Wt);
  });
  let zt = !1;
  Tt(() => {
    zt || !Et || !e(R) || e(D).total === null || (zt = !0, Et.start(it).catch(() => {
    }));
  });
  async function wt() {
    if ($a) return location.assign("/accounts");
    const C = !!Et?.halt();
    await je(() => qt.signOut(C)) === null && Et?.resume();
  }
  const Ft = (C, ge) => ({ limit: ge ? 1e3 : 200, ...C, ...ge || {} });
  async function cn(C) {
    if (e(o) !== "grid") return qt.page(e(d), C);
    const ge = e(Fe), ze = await Ue(qt.photos(Ft(e(et), C)));
    return e(Z).length && ge === e(Fe) && p(Z, Yw(e(Z), ze.photos.map(Ss)), !0), ze;
  }
  const Mn = (C) => C.m ?? [{ id: C.id, s: C.s, w: C.w, h: C.h }];
  function fn(C, ge, ze, dt = !1) {
    if (e(o) === "grid") {
      if (e(Ce) && !e($)) {
        if (dt && e(be) !== null) {
          const Ct = e(Y)?.itemsBetween(e(be), ze) ?? [];
          p(Z, Fl(e(Z), Ct.map(Ss), !Tn(C)), !0);
        } else
          p(Z, Jc(e(Z), Ss(C)), !0);
        p(be, ze, !0);
        return;
      }
      Cn(C, ge, ze);
      return;
    }
    je(() => qt.revealOrigin(C.id));
  }
  function Cn(C, ge, ze) {
    p(
      K,
      {
        name: C.k ?? null,
        frames: Mn(C),
        cover: C.id,
        origin: ge && iy(ge),
        prints: ge ? cy(ge) : /* @__PURE__ */ new Map(),
        at: ze,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Tn = (C) => e(Z).some((ge) => ge.key === il(C));
  function Vt(C, ge) {
    fe = {
      from: e(Z),
      adding: C === null || !Tn(C)
    }, ge !== null && p(be, ge, !0);
  }
  function gn(C) {
    p(Z, Fl(fe.from, C.map(Ss), fe.adding), !0);
  }
  function $t() {
    fe = null;
  }
  function Qt() {
    p(Z, [], !0), p(be, null);
  }
  function en() {
    const C = e(Z);
    Qt(), !(C.length < 2) && ct("Selection cleared", {
      undo: () => {
        p(Ce, !0), p(Z, C, !0);
      }
    });
  }
  function ra(C, ge) {
    p(Ce, !0), p(Z, Jc(e(Z), Ss(C)), !0), p(be, ge, !0);
  }
  async function sa(C, ge = !1) {
    const ze = e(Fe), { from: dt, items: Ct } = await e(Y)?.dayAround(C) ?? { from: C, items: [] };
    !Ct.length || ze !== e(Fe) || (p(Ce, !0), p(Z, Fl(e(Z), Ct.map(Ss), ge || !Ct.every(Tn)), !0), p(be, dt, !0));
  }
  function xn(C, ge) {
    e(Ce) ? sa(ge) : C && Mt({ day: C }, ge);
  }
  const da = /* @__PURE__ */ U(() => e(K) !== null && Yl(e(K).at, -1, e(ce).count, e(ce).exhausted) !== null), rr = /* @__PURE__ */ U(() => e(K) !== null && Yl(e(K).at, 1, e(ce).count, e(ce).exhausted) !== null), Xn = 120;
  let He = !1, wa = 0;
  async function Hr(C, ge = !1) {
    const ze = performance.now();
    if (!e(K) || He || ge && ze - wa < Xn) return;
    const dt = Yl(e(K).at, C, e(ce).count, e(ce).exhausted);
    if (dt !== null) {
      wa = ze, He = !0;
      try {
        const Ct = await e(me)?.walkTo(dt);
        if (!Ct || !e(K)) return;
        Cn(Ct.item, Ct.tile, dt), e(K).still = !0;
      } finally {
        He = !1;
      }
    }
  }
  Tt(() => {
    const C = e(K)?.at;
    if (C === void 0 || bn && !e(K).still) return;
    const ge = setTimeout(
      () => {
        for (const ze of [C + 1, C - 1]) {
          const dt = ze >= 0 && ze < e(ce).count ? e(me)?.tileAt(ze)?.item : null;
          dt && !(bn && dt.m) && (new Image().src = tl(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(ge);
  });
  async function qr() {
    const C = e(K)?.at ?? null;
    p(K, null), await Sr(), C !== null && e(me)?.focusTile(C);
  }
  function Er(C) {
    je(() => qt.revealPhoto(C.id));
  }
  let fa = /* @__PURE__ */ Q(!1);
  const Ur = (C) => Tr(() => qt.fixStack(C));
  async function Tr(C) {
    if (e(fa)) return !1;
    p(fa, !0);
    try {
      return await je(async () => (await C(), !0)) ? (e(
        $
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(me)?.refresh(), !0) : !1;
    } finally {
      p(fa, !1);
    }
  }
  async function sr(C, ge) {
    const { frames: ze, cover: dt, taken: Ct } = e(K), un = C === "cover" ? D_(ze, ge) : C === "remove" ? j_(ge) : F_(ze, Ct);
    if (!await Ur(un)) return;
    ct(C === "reset" && ze.length === 1 ? "Put back in its stack" : Wr[C]);
    const hn = C === "remove" ? ze.filter((sn) => sn.id !== ge.id) : ze, tn = C === "cover" ? ge : hn.find((sn) => sn.id === dt) ?? hn[0];
    await bs(tn) && (e(K).taken = C === "remove" ? [...Ct, ge.s] : C === "reset" ? [] : Ct);
  }
  async function bs(C) {
    if (!e(K)) return !1;
    const ge = C ? await e(me)?.indexOf(C.id) ?? -1 : -1;
    if (!e(K)) return !1;
    if (ge < 0)
      return p(K, null), !1;
    const { item: ze, tile: dt } = e(me).tileAt(ge);
    return Cn(ze, dt, ge), e(K).still = !0, !0;
  }
  const Wr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Yr = "out", or = /* @__PURE__ */ U(() => e(P).kind?.includes(Yr) ?? !1);
  async function Kr(C, ge) {
    if (!await Tr(() => qt.takeOut(C, ge))) return !1;
    ct(`${ft(C.length)} ${C.length === 1 ? "photo" : "photos"} ${ge ? "taken out" : "put back"}`, { undo: () => Kr(C, !ge) }), await te();
    const ze = e(R)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(or) && !ze.some((dt) => dt.value === Yr) && xe("kind", []), !0;
  }
  async function Xs() {
    await Kr(e(Z).flatMap((C) => C.shas), !e(or)) && Qt();
  }
  async function Gr(C) {
    const { frames: ge, cover: ze } = e(K);
    if (!await Kr([C.s], !e(or))) return;
    const dt = ge.filter((Ct) => Ct.id !== C.id);
    await bs(dt.find((Ct) => Ct.id === ze) ?? dt[0]);
  }
  let Ya = /* @__PURE__ */ Q([]), Ma = !1;
  const Vr = /* @__PURE__ */ U(() => Qy(e(Z).length ? e(Ya) : [], e(P)));
  Tt(() => {
    e(Z), (!bn || us) && yn(va);
  });
  async function va() {
    if (Ma) return;
    Ma = !0;
    let C = null;
    try {
      for (; C !== e(Z); )
        C = e(Z), p(Ya, C.length ? (await qt.whoIn(C.flatMap((ge) => ge.shas))).people : []);
    } catch {
      p(Ya, []);
    } finally {
      Ma = !1;
    }
  }
  async function Ar({ id: C, name: ge }) {
    const ze = e(Z).flatMap((hn) => hn.shas);
    let dt;
    if (!await Tr(async () => dt = await qt.notIn(C, ze))) return;
    Qt(), ct(`${ge} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Xr(C, ge, ze, dt) }), await te();
    const Ct = e(R)?.dimensions.find((hn) => hn.name === "person")?.options ?? [], un = $y(e(P), Ct.map((hn) => hn.value));
    un && xe("person", un);
  }
  async function Xr(C, ge, ze, dt) {
    await Tr(() => qt.undoNotIn(dt.undo)) && (ct(`${ge} put back`), await je(async () => {
      let Ct = !1;
      for (; ; ) {
        const { people: un, matching: hn } = await qt.whoIn(ze);
        if (!hn || un.find((tn) => tn.id === C)?.photos >= dt.photos) break;
        Ct = !0, await new Promise((tn) => setTimeout(tn, 1e3));
      }
      Ct && await e(me)?.refresh();
    }), await te());
  }
  async function Jr() {
    const [C] = e(Z)[0].ids, { photos: ge } = e(Qe);
    if (!await Ur(I_(e(Z)))) return;
    Qt(), ct(`Stacked ${ft(ge)} photos`);
    const ze = await e(Y)?.indexOf(C) ?? -1;
    ze >= 0 && e(Y).flash(ze);
  }
  function rn(C, ge, ze, dt, Ct) {
    p(_e, { item: C, tile: ge, at: ze, x: dt, y: Ct }, !0);
  }
  function Da() {
    const C = e(_e)?.at ?? null;
    p(_e, null), C !== null && e(me)?.focusTile(C);
  }
  function ta({ item: C, tile: ge, at: ze }) {
    return [
      {
        label: C.m?.length > 1 ? "Open stack" : "Open",
        run: () => Cn(C, ge, ze)
      },
      ...e($) ? [] : [
        {
          label: "Same day",
          run: () => Mt({ photo: C.id }, ze)
        }
      ],
      ...bn ? [] : [{ label: "Show in folder", run: () => Er(C) }],
      ...e($) ? [] : [
        {
          label: Tn(C) ? "Deselect" : "Select",
          run: () => ra(C, ze)
        }
      ],
      ...e(Ce) && !e($) && e(j) && e(X) !== "off" ? [{ label: "Select whole day", run: () => sa(ze, !0) }] : []
    ];
  }
  const Ka = (C) => qt.day({ photo: C, ...e(Ee) }).catch(() => null), se = (C) => location.pathname + (C ? `?day=${C}` : "");
  async function Oe(C, ge) {
    const ze = await je(() => qt.day({ ...C, ...e(Ee) }), ge);
    return ze && !ze.day && ct("That photo has no date, so it is not in any day"), ze?.day ? ze : null;
  }
  let We = null;
  async function Mt(C, ge) {
    const ze = await Oe(C, () => Mt(C, ge));
    if (!ze || e($)) return;
    const dt = C.photo ?? null;
    p(K, null), We = ge, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", se(ze.day)), p($, { ...ze, photo: dt }, !0);
  }
  async function jt(C) {
    const ge = await Oe({ day: C }, () => jt(C));
    !ge || !e($) || (history.replaceState({ ...history.state, photo: null }, "", se(ge.day)), p($, { ...ge, photo: null }, !0));
  }
  function Xt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", se(null)), vn();
  }
  async function vn() {
    p(K, null), p(_e, null), e($) && (p($, null), await Sr(), We !== null && e(Y)?.flash(We), We = null);
  }
  async function Hn() {
    const C = new URLSearchParams(location.search).get("day"), ge = C ? await Oe({ day: C }, Hn) : null;
    if (!ge) {
      vn();
      return;
    }
    p(K, null), p(_e, null), p($, { ...ge, photo: history.state?.photo ?? null }, !0);
  }
  kn(Hn), Tt(() => {
    const C = e($)?.photo, ge = e(V);
    !C || !ge || yn(async () => {
      const ze = await ge.indexOf(C);
      ze < 0 || e($)?.photo !== C || (await ge.walkTo(ze), ge.flash(ze));
    });
  });
  const lr = (C) => Ue(qt.photos({ limit: 500, ...e(nt), ...C || {} }));
  async function Zr() {
    const { photos: C } = e(Qe);
    try {
      await navigator.clipboard.writeText(Xw(
        {
          stacking: e(ne),
          sort: e(B),
          filters: e(P)
        },
        e(Z)
      )), ct(`Copied the ${C === 1 ? "id" : "ids"} of ${ft(C)} ${C === 1 ? "photo" : "photos"}`);
    } catch {
      p(
        E,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ha(C) {
    C.key !== "Escape" || e(o) !== "grid" || e(K) || e(_e) || document.querySelector(".popover") || (e($) ? Xt() : e(Z).length ? en() : p(Ce, !1));
  }
  Tt(() => {
    document.title = e($) ? `${wr(e($).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var mn = x2();
  Pt("popstate", pn, Hn), Pt("keydown", pn, ha, !0);
  var En = qe(mn);
  {
    var qn = (C) => {
      var ge = n2(), ze = f(ge);
      {
        var dt = (tn) => {
          var sn = e2();
          w(tn, sn);
        }, Ct = (tn) => {
          var sn = t2(), Jn = qe(sn), _n = f(Jn), Ta = v(Jn, 2);
          I(() => L(_n, e(ue).text)), J("click", Ta, Ae), w(tn, sn);
        };
        W(ze, (tn) => {
          e(ue).soon ? tn(dt) : tn(Ct, -1);
        });
      }
      var un = v(ze, 2), hn = f(un);
      I(() => L(hn, $a ? "Stop viewing" : "Sign out")), J("click", un, wt), w(C, ge);
    }, ir = (C) => {
      var ge = aa(), ze = qe(ge);
      {
        let dt = /* @__PURE__ */ U(() => e(j) ? e(X) : null), Ct = /* @__PURE__ */ U(() => !bn && e(ne).on && e(Z).length > 1 ? Jr : null), un = /* @__PURE__ */ U(() => us ? Xs : null), hn = /* @__PURE__ */ U(() => bn ? wt : null), tn = /* @__PURE__ */ U(() => us ? () => location.assign("/people") : null);
        Vv(ze, () => e(s), (sn, Jn) => {
          Jn(sn, {
            get facets() {
              return e(R);
            },
            get filters() {
              return e(P);
            },
            get sort() {
              return e(B);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(ne);
            },
            get total() {
              return e(ce).total;
            },
            get tiles() {
              return e(ce).tiles;
            },
            get stacked() {
              return e(ce).stacked;
            },
            get loading() {
              return e(ce).loading;
            },
            get day() {
              return e($);
            },
            onday: jt,
            onleaveday: Xt,
            get selecting() {
              return e(Ce);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: xe,
            onsort: (_n) => p(B, _n, !0),
            get mixes() {
              return e(ae);
            },
            get mix() {
              return e(ee);
            },
            onmix: (_n) => p(ee, C1(_n), !0),
            ondates: (_n) => p(X, Ng(_n), !0),
            onstack: (_n) => p(ne, bu(_n), !0),
            get size() {
              return e(de);
            },
            onzoom: (_n) => p(de, ym(_n), !0),
            onclear: () => p(P, {}, !0),
            onselecting: (_n) => {
              p(Ce, _n, !0), _n || en();
            },
            oncopy: Zr,
            get onstackthese() {
              return e(Ct);
            },
            get ontakeout() {
              return e(un);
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
              return e(tt);
            },
            onkeep: (_n) => Et.keep(_n),
            onlookkeep: () => Et.look(),
            onupdate: () => Et.update()
          });
        });
      }
      w(C, ge);
    };
    W(En, (C) => {
      e(ue) ? C(qn) : e(o) === "grid" && C(ir, 1);
    });
  }
  var Qr = v(En, 2);
  {
    var Js = (C) => {
      Zy(C, {});
    };
    W(Qr, (C) => {
      a && C(Js);
    });
  }
  var Rr = v(Qr, 2);
  let Ea;
  var k = f(Rr);
  {
    var A = (C) => {
      var ge = d2(), ze = f(ge), dt = v(ze, 4);
      yt(dt, 21, () => Oc, Ba, (An, Wn, Ga) => {
        var Sn = a2();
        let ga;
        var ja = f(Sn), cr = f(ja), Yn = v(ja, 1, !0);
        I(() => {
          ga = Ke(Sn, 1, "nav svelte-1n46o8q", null, ga, { on: Ga === e(l) }), ve(Sn, "aria-current", Ga === e(l) ? "page" : void 0), L(cr, e(Wn).id), L(Yn, e(Wn).title);
        }), J("click", Sn, () => p(l, Ga, !0)), w(An, Sn);
      });
      var Ct = v(dt, 2);
      {
        var un = (An) => {
          var Wn = r2(), Ga = f(Wn);
          I(() => L(Ga, e(we).picker)), w(An, Wn);
        };
        W(Ct, (An) => {
          e(we).picker && An(un);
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
                  I(() => L(eo, `in ${e(i) ?? ""}`)), J("click", ia, function(...to) {
                    e(Za)?.apply(this, to);
                  }), w(Xa, Ja);
                }, Va = (Xa) => {
                  var Ja = l2(), ia = qe(Ja), Za = f(ia), $s = v(ia, 2);
                  {
                    var eo = (to) => {
                      var bf = o2();
                      w(to, bf);
                    };
                    W($s, (to) => {
                      e(c)[0]?.scope === "whole inventory" && to(eo);
                    });
                  }
                  I(() => L(Za, e(we).relive)), J("click", ia, () => St(!0)), w(Xa, Ja);
                };
                W(la, (Xa) => {
                  e(we).drill && e(i) ? Xa(Fa) : Xa(Va, -1);
                });
              }
              w(Yn, oa);
            };
            W(Ga, (Yn) => {
              (e(we).drill && e(i) || e(we).relive) && Yn(Sn);
            });
          }
          var ga = v(Ga, 2);
          {
            var ja = (Yn) => {
              var oa = c2();
              w(Yn, oa);
            };
            W(ga, (Yn) => {
              e(O) && Yn(ja);
            });
          }
          var cr = v(ga, 2);
          {
            let Yn = /* @__PURE__ */ U(() => e(_)?.rules ?? []);
            Ey(cr, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(we);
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
          w(An, Wn);
        };
        W(hn, (An) => {
          e(Ge) && An(tn);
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
              return e(ot);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(T);
            },
            onload: (Wn) => je(() => qt.tree(Wn)),
            onpick: Be,
            onexclude: xt
          });
        };
        W(sn, (An) => {
          e(we).tree && An(Jn);
        });
      }
      var _n = v(sn, 2);
      {
        let An = /* @__PURE__ */ U(() => e(_)?.rules ?? []), Wn = /* @__PURE__ */ U(() => e(_)?.unmatched ?? null);
        Ww(_n, {
          get rules() {
            return e(An);
          },
          get unmatched() {
            return e(Wn);
          },
          get busy() {
            return e(T);
          },
          ondelete: Gt,
          onmove: an
        });
      }
      var Ta = v(_n, 2);
      Nw(Ta, { oncomplete: Se }), J("click", ze, () => p(o, "grid")), w(C, ge);
    };
    W(k, (C) => {
      e(o) === "triage" && C(A);
    });
  }
  var q = v(k, 2), G = f(q);
  {
    var ie = (C) => {
      var ge = m2(), ze = qe(ge), dt = f(ze), Ct = v(ze, 2), un = f(Ct), hn = v(Ct, 2);
      p1(hn, {
        get counts() {
          return e(_);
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
          e(we).name === "dimensions" && Sn(sn);
        });
      }
      var Jn = v(tn, 2);
      {
        var _n = (Sn) => {
          var ga = f2(), ja = f(ga), cr = f(ja), Yn = v(ja, 2), oa = f(Yn);
          {
            var la = (ia) => {
              var Za = dn("Already excluded.");
              w(ia, Za);
            }, Fa = (ia) => {
              var Za = dn();
              I(
                ($s, eo) => L(Za, `Saves ${$s ?? ""} exclude ${e(Ze).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${eo ?? ""}`),
                [
                  () => ft(e(Ze).length),
                  () => e(Ze).length < e(g).size ? ` ${ft(e(g).size - e(Ze).length)} already excluded.` : ""
                ]
              ), w(ia, Za);
            };
            W(oa, (ia) => {
              e(Ze).length ? ia(Fa, -1) : ia(la);
            });
          }
          var Va = v(Yn, 2), Xa = f(Va), Ja = v(Va, 2);
          I(
            (ia, Za) => {
              L(cr, `${ia ?? ""} ticked`), Va.disabled = e(T) || !e(Ze).length, L(Xa, Za), Ja.disabled = e(T);
            },
            [
              () => ft(e(g).size),
              () => e(T) ? "Saving…" : `Exclude ${ft(e(Ze).length)}`
            ]
          ), J("click", Va, vt), J("click", Ja, mt), w(Sn, ga);
        };
        W(Jn, (Sn) => {
          e(g).size && Sn(_n);
        });
      }
      var Ta = v(Jn, 2);
      {
        let Sn = /* @__PURE__ */ U(() => e(x) === e(d) ? e(_) : null);
        Fw(Ta, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(we);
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
          onedit: _t,
          onconfirm: De,
          onclear: lt
        });
      }
      var An = v(Ta, 2);
      {
        var Wn = (Sn) => {
          var ga = v2(), ja = f(ga), cr = f(ja);
          {
            var Yn = (la) => {
              var Fa = dn("No kept files match.");
              w(la, Fa);
            }, oa = (la) => {
              var Fa = dn();
              I((Va) => L(Fa, `${Va ?? ""} files${e(D).loading ? " · loading…" : ""}`), [() => ft(e(D).total ?? e(D).count)]), w(la, Fa);
            };
            W(cr, (la) => {
              e(D).exhausted && !e(D).count ? la(Yn) : la(oa, -1);
            });
          }
          w(Sn, ga);
        }, Ga = (Sn) => {
          var ga = p2(), ja = f(ga);
          {
            var cr = (oa) => {
              var la = h2();
              w(oa, la);
            }, Yn = (oa) => {
              var la = g2(), Fa = qe(la), Va = f(Fa), Xa = v(Fa, 2), Ja = f(Xa);
              I(() => {
                L(Va, `${e(we).prompt ?? ""} on the left`), L(Ja, `Its files appear here${e(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), w(oa, la);
            };
            W(ja, (oa) => {
              e(we).sheet === !1 ? oa(cr) : oa(Yn, -1);
            });
          }
          w(Sn, ga);
        };
        W(An, (Sn) => {
          e(Le) ? Sn(Wn) : Sn(Ga, -1);
        });
      }
      I(() => {
        L(dt, e(we).title), L(un, e(we).blurb);
      }), w(C, ge);
    };
    W(G, (C) => {
      e(o) === "triage" && C(ie);
    });
  }
  var ye = v(G, 2);
  {
    var Te = (C) => {
      var ge = aa(), ze = qe(ge);
      wo(ze, () => e(o), (dt) => {
        {
          let Ct = /* @__PURE__ */ U(() => e(o) === "grid" ? e(pe) : ""), un = /* @__PURE__ */ U(() => e(o) === "grid" ? null : e(_)?.page_paths ?? null), hn = /* @__PURE__ */ U(() => e(o) === "triage"), tn = /* @__PURE__ */ U(() => e(o) === "grid" && e(Ce)), sn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(gt) : "plain"), Jn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(de) : void 0), _n = /* @__PURE__ */ U(() => !e($)), Ta = /* @__PURE__ */ U(() => e(o) === "grid" && e(j) ? e(B) : null), An = /* @__PURE__ */ U(() => e(o) === "grid" ? rn : null);
          Bn(
            _u(dt, {
              get key() {
                return e(Pe);
              },
              get grouped() {
                return e(Ct);
              },
              fetchPage: cn,
              get total() {
                return e(un);
              },
              get triage() {
                return e(hn);
              },
              get excludedDirs() {
                return e(ot);
              },
              get selecting() {
                return e(tn);
              },
              get selectedKeys() {
                return e(Ne);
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
                return e(X);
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
              onState: (Wn) => p(D, { ...e(D), ...Ie(Wn) }, !0)
            }),
            (Wn) => p(Y, Wn, !0),
            () => e(Y)
          );
        }
      }), w(C, ge);
    };
    W(ye, (C) => {
      (e(Le) || e(o) === "grid") && C(Te);
    });
  }
  var Je = v(ye, 2);
  {
    var st = (C) => {
      var ge = k2(), ze = f(ge);
      {
        var dt = (tn) => {
          var sn = _2(), Jn = v(qe(sn), 2);
          J("click", Jn, Xt), w(tn, sn);
        }, Ct = (tn) => {
          var sn = w2(), Jn = v(qe(sn), 2);
          J("click", Jn, () => p(P, {}, !0)), w(tn, sn);
        }, un = /* @__PURE__ */ U(() => Object.values(e(P)).some((tn) => tn.length)), hn = (tn) => {
          var sn = y2(), Jn = v(qe(sn), 2);
          {
            var _n = (Ta) => {
              var An = b2();
              J("click", An, () => location.assign("/add")), w(Ta, An);
            };
            W(Jn, (Ta) => {
              bn || Ta(_n);
            });
          }
          w(tn, sn);
        };
        W(ze, (tn) => {
          e($) ? tn(dt) : e(un) ? tn(Ct, 1) : tn(hn, -1);
        });
      }
      w(C, ge);
    };
    W(Je, (C) => {
      e(o) === "grid" && e(ce).total === 0 && !e(ce).loading && C(st);
    });
  }
  var rt = v(Je, 2);
  {
    var Lt = (C) => {
      {
        let ge = /* @__PURE__ */ U(() => JSON.stringify(e(Xe)));
        Bn(
          _u(C, {
            get key() {
              return e(ge);
            },
            get grouped() {
              return e(pe);
            },
            fetchPage: lr,
            get look() {
              return e(gt);
            },
            get tall() {
              return e(de);
            },
            onMenu: rn,
            onActivate: fn,
            onState: (ze) => p(he, { ...e(he), ...Ie(ze) }, !0)
          }),
          (ze) => p(V, ze, !0),
          () => e(V)
        );
      }
    };
    W(rt, (C) => {
      e($) && C(Lt);
    });
  }
  var on = v(Rr, 2);
  {
    var ba = (C) => {
      {
        let ge = /* @__PURE__ */ U(() => bn ? null : e(K).name), ze = /* @__PURE__ */ U(() => e($) ? null : (un) => Mt({ photo: un }, e(K).at)), dt = /* @__PURE__ */ U(() => bn ? null : Er), Ct = /* @__PURE__ */ U(() => us ? Gr : null);
        ww(C, {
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
            return e(ge);
          },
          get still() {
            return e(K).still;
          },
          get fixing() {
            return e(fa);
          },
          onfix: sr,
          caption: Ka,
          get onsameday() {
            return e(ze);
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
    W(on, (C) => {
      e(K) && C(ba);
    });
  }
  var ya = v(on, 2);
  {
    var ln = (C) => {
      {
        let ge = /* @__PURE__ */ U(() => ta(e(_e)));
        Hi(C, {
          get x() {
            return e(_e).x;
          },
          get y() {
            return e(_e).y;
          },
          get items() {
            return e(ge);
          },
          onclose: Da
        });
      }
    };
    W(ya, (C) => {
      e(_e) && C(ln);
    });
  }
  var Un = v(ya, 2);
  let Zs;
  var Qs = f(Un);
  {
    var mf = (C) => {
      {
        let ge = /* @__PURE__ */ U(() => e(E)?.text), ze = /* @__PURE__ */ U(() => e(E)?.retries.size ? { label: "Try again", run: re } : null);
        yu(C, {
          error: !0,
          get text() {
            return e(ge);
          },
          get action() {
            return e(ze);
          },
          onclose: () => p(E, null)
        });
      }
    };
    W(Qs, (C) => {
      e(E) && C(mf);
    });
  }
  var _f = v(Qs, 2);
  {
    var wf = (C) => {
      var ge = aa(), ze = qe(ge);
      wo(ze, () => e(H), (dt) => {
        {
          let Ct = /* @__PURE__ */ U(() => e(H)?.text), un = /* @__PURE__ */ U(() => e(H)?.undo ? { label: "Undo", run: e(H).undo } : null);
          yu(dt, {
            get text() {
              return e(Ct);
            },
            get action() {
              return e(un);
            },
            onclose: () => p(H, null)
          });
        }
      }), w(C, ge);
    };
    W(_f, (C) => {
      e(H) && C(wf);
    });
  }
  I(() => {
    Ea = Ke(Rr, 1, "shell", null, Ea, { bare: e(o) === "grid" }), Zs = Ke(Un, 1, "status", null, Zs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(K) || e(Ce) && !e($))
    });
  }), w(n, mn), It();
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
    const pe = new URLSearchParams(location.search).get("list");
    return Fo.find((ke) => ke.list === pe) ?? Fo[0];
  })()), o = /* @__PURE__ */ Q([]), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(""), d = null, g = /* @__PURE__ */ Q(null), h = 0, _ = /* @__PURE__ */ Q(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, b = /* @__PURE__ */ Q(!1), m = /* @__PURE__ */ Q(!1), y = /* @__PURE__ */ Q([]), M = /* @__PURE__ */ Q(""), T = /* @__PURE__ */ Q(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ U(() => e(m) || e(s).list === "rules");
  async function D(pe = !1) {
    if (pe && (e(c) || !e(l))) return;
    const ke = pe ? h : ++h;
    p(c, !0), p(u, "");
    try {
      const Pe = await qt.out({ list: e(s).list, ...pe ? e(l) : {} });
      if (ke !== h) return;
      p(o, pe ? [...e(o), ...Pe.photos] : Pe.photos), p(l, Pe.next), Pe.counts && p(i, Pe.counts);
    } catch (Pe) {
      ke === h && p(u, Pe.message, !0);
    } finally {
      ke === h && p(c, !1);
    }
  }
  function E(pe) {
    history.replaceState(null, "", pe === Fo[0] ? "/out" : `/out?list=${pe.list}`), p(s, pe), p(o, []), p(l, null), d = null, p(y, []), P(), scrollTo(0, 0), D();
  }
  async function z(pe, ke) {
    P();
    const Pe = pe.shiftKey ? d : null;
    if (e(O)) {
      p(y, M2(e(y), ku(e(o), ke, Pe))), d = ke;
      return;
    }
    const Fe = Pe === null ? !e(o)[ke].hidden : e(o)[Pe].hidden, Ze = ku(e(o), ke, Pe);
    d = ke;
    try {
      const ot = await qt.hide(Ze, Fe);
      p(o, E2(e(o), ot.photos, ot.hidden)), p(i, { ...e(i), marked: ot.marked }), p(u, "");
    } catch (ot) {
      p(u, ot.message, !0);
    }
  }
  async function H(pe) {
    try {
      await navigator.clipboard.writeText(pe.join(`
`)), p(M, pe.length === 1 ? "ID copied" : `${ft(pe.length)} IDs copied`, !0), setTimeout(() => p(M, ""), 2e3);
    } catch (ke) {
      p(u, ke.message, !0);
    }
  }
  function F(pe) {
    p(m, pe, !0), p(y, []), d = null;
  }
  function N() {
    p(b, !1), P();
  }
  function R(pe, ke) {
    if (pe.pointerType !== "mouse" || ke.hidden && !e(b) || !ke.th) return;
    const Pe = pe.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Fe = Pe.right + 540 < document.documentElement.clientWidth;
        p(_, {
          src: xu(ke, { large: !0, show: e(b) }),
          x: Fe ? Pe.right + 10 : Math.max(10, Pe.left - 530),
          y: Math.max(10, Math.min(Pe.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function P() {
    clearTimeout(x), p(_, null);
  }
  kn(() => (document.title = "Triaged out", D(), P)), Tt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const pe = new IntersectionObserver(([ke]) => ke.isIntersecting && D(!0), { rootMargin: "1200px" });
    return pe.observe(e(g)), () => pe.disconnect();
  });
  var B = G2();
  Pt("scroll", pn, P), Pt("blur", pn, N), Pt("visibilitychange", $u, () => document.hidden && N());
  var j = qe(B);
  Ro(j, { title: "Triaged out" });
  var ee = v(j, 2), ae = f(ee), X = f(ae);
  yt(X, 17, () => Fo, (pe) => pe.list, (pe, ke) => {
    var Pe = R2(), Fe = f(Pe), Ze = v(Fe);
    {
      var ot = (kt) => {
        var le = A2(), re = f(le);
        I((Ae) => L(re, Ae), [() => ft(e(i)[e(ke).list])]), w(kt, le);
      };
      W(Ze, (kt) => {
        e(i) && kt(ot);
      });
    }
    I(() => {
      ve(Pe, "aria-pressed", e(ke) === e(s)), L(Fe, e(ke).title);
    }), J("click", Pe, () => E(e(ke))), w(pe, Pe);
  });
  var ne = v(X, 2), de = f(ne);
  {
    var K = (pe) => {
      var ke = P2();
      I(() => ve(ke, "aria-pressed", e(m))), J("click", ke, () => F(!e(m))), w(pe, ke);
    };
    W(de, (pe) => {
      e(s).list !== "rules" && pe(K);
    });
  }
  var Y = v(de, 2), $ = f(Y), V = v(ae, 2), he = f(V), me = v(he);
  {
    var ce = (pe) => {
      var ke = dn();
      I((Pe) => L(ke, `Another ${Pe ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), w(pe, ke);
    };
    W(me, (pe) => {
      e(s).list === "rules" && e(i)?.no_preview && pe(ce);
    });
  }
  var ue = v(V, 2);
  {
    var _e = (pe) => {
      var ke = z2();
      w(pe, ke);
    }, Ce = (pe) => {
      var ke = O2();
      w(pe, ke);
    };
    W(ue, (pe) => {
      e(O) ? pe(_e) : e(s).list === "picked" && pe(Ce, 1);
    });
  }
  var Z = v(ue, 2);
  {
    var be = (pe) => {
      var ke = L2();
      w(pe, ke);
    };
    W(Z, (pe) => {
      e(b) && pe(be);
    });
  }
  var fe = v(Z, 2);
  {
    var we = (pe) => {
      var ke = C2(), Pe = f(ke);
      I(() => L(Pe, `That did not work: ${e(u) ?? ""}`)), w(pe, ke);
    };
    W(fe, (pe) => {
      e(u) && pe(we);
    });
  }
  var Ge = v(fe, 2);
  yt(Ge, 23, () => e(o), (pe) => pe.s, (pe, ke, Pe) => {
    var Fe = B2();
    let Ze, ot;
    var kt = f(Fe);
    {
      var le = (Ue) => {
        var Ie = N2(), ut = v(f(Ie), 2);
        {
          var ht = (St) => {
            var pt = dn("Hidden from Claude");
            w(St, pt);
          };
          W(ut, (St) => {
            e(s).list !== "rules" && St(ht);
          });
        }
        w(Ue, Ie);
      }, re = (Ue) => {
        var Ie = D2(), ut = qe(Ie), ht = v(ut, 2);
        {
          var St = (pt) => {
            var te = I2();
            w(pt, te);
          };
          W(ht, (pt) => {
            e(ke).hidden && e(s).list !== "rules" && pt(St);
          });
        }
        I((pt) => ve(ut, "src", pt), [() => xu(e(ke), { show: e(b) })]), w(Ue, Ie);
      }, Ae = (Ue) => {
        var Ie = j2(), ut = f(Ie);
        I(() => L(ut, e(ke).name ?? "No preview")), w(Ue, Ie);
      };
      W(kt, (Ue) => {
        e(ke).hidden && !e(b) ? Ue(le) : e(ke).th ? Ue(re, 1) : Ue(Ae, -1);
      });
    }
    var je = v(kt, 2);
    {
      var ct = (Ue) => {
        var Ie = F2(), ut = f(Ie);
        I((ht) => L(ut, ht), [() => Su(e(ke))]), w(Ue, Ie);
      }, bt = /* @__PURE__ */ U(() => Su(e(ke)));
      W(je, (Ue) => {
        e(bt) && Ue(ct);
      });
    }
    I(
      (Ue, Ie, ut) => {
        Ze = Ke(Fe, 1, "photo svelte-g686va", null, Ze, Ue), ve(Fe, "aria-pressed", Ie), ve(Fe, "aria-label", `${e(ke).name ?? "Unnamed" ?? ""}${e(ke).hidden ? ", hidden from Claude" : ""}`), ve(Fe, "title", e(ke).name), ot = Zt(Fe, "", ot, ut);
      },
      [
        () => ({
          hidden: e(ke).hidden,
          selected: e(y).includes(e(ke).s)
        }),
        () => e(O) ? e(y).includes(e(ke).s) : e(ke).hidden,
        () => ({
          "--shape": T2(e(ke)),
          "background-image": e(ke).hidden && !e(b) && e(ke).th ? `url(${qi(e(ke).th)})` : null
        })
      ]
    ), J("click", Fe, (Ue) => z(Ue, e(Pe))), Pt("pointerenter", Fe, (Ue) => R(Ue, e(ke))), Pt("pointerleave", Fe, P), J("contextmenu", Fe, (Ue) => {
      Ue.preventDefault(), P(), p(T, { x: Ue.clientX, y: Ue.clientY, s: e(ke).s });
    }), w(pe, Fe);
  });
  var Ve = v(Ge, 2);
  {
    var Le = (pe) => {
      var ke = H2();
      w(pe, ke);
    }, Re = (pe) => {
      var ke = q2(), Pe = f(ke);
      I(() => L(Pe, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), w(pe, ke);
    };
    W(Ve, (pe) => {
      e(c) ? pe(Le) : !e(o).length && !e(u) && pe(Re, 1);
    });
  }
  var et = v(Ve, 2);
  Bn(et, (pe) => p(g, pe), () => e(g));
  var Ee = v(ee, 2);
  {
    var Xe = (pe) => {
      var ke = aa(), Pe = qe(ke);
      wo(Pe, () => e(T), (Fe) => {
        {
          let Ze = /* @__PURE__ */ U(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ot) => () => H([ot]))(e(T).s)
            }
          ]);
          Hi(Fe, {
            get x() {
              return e(T).x;
            },
            get y() {
              return e(T).y;
            },
            get items() {
              return e(Ze);
            },
            onclose: () => p(T, null)
          });
        }
      }), w(pe, ke);
    };
    W(Ee, (pe) => {
      e(T) && pe(Xe);
    });
  }
  var nt = v(Ee, 2);
  {
    var gt = (pe) => {
      var ke = Y2(), Pe = f(ke);
      {
        var Fe = (ot) => {
          var kt = U2(), le = f(kt);
          I(() => L(le, e(M))), w(ot, kt);
        }, Ze = (ot) => {
          var kt = W2(), le = qe(kt), re = f(le), Ae = v(le, 2), je = f(Ae), ct = v(Ae, 2);
          I(
            (bt) => {
              L(re, `${bt ?? ""} selected`), L(je, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(y).length)]
          ), J("click", Ae, () => H(e(y))), J("click", ct, () => p(y, [])), w(ot, kt);
        };
        W(Pe, (ot) => {
          e(M) ? ot(Fe) : ot(Ze, -1);
        });
      }
      w(pe, ke);
    };
    W(nt, (pe) => {
      (e(y).length || e(M)) && pe(gt);
    });
  }
  var Ne = v(nt, 2);
  {
    var Qe = (pe) => {
      var ke = K2();
      let Pe;
      I(() => {
        ve(ke, "src", e(_).src), Pe = Zt(ke, "", Pe, {
          left: `${e(_).x ?? ""}px`,
          top: `${e(_).y ?? ""}px`
        });
      }), w(pe, ke);
    };
    W(Ne, (pe) => {
      e(_) && pe(Qe);
    });
  }
  I(() => {
    ve(Y, "aria-pressed", e(b)), L($, e(b) ? "Blur hidden photos" : "Show hidden photos"), L(he, `${e(s).about ?? ""} `);
  }), J("click", Y, () => e(b) ? N() : p(b, !0)), w(n, B), It();
}
Bt(["click", "contextmenu"]);
var X2 = /* @__PURE__ */ S('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), J2 = /* @__PURE__ */ S('<img class="whole svelte-1v0n1ex" alt=""/>'), Z2 = /* @__PURE__ */ S("<div></div> <!>", 1);
function bi(n, t) {
  Nt(t, !0);
  let a = oe(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = oe(t, "onpress", 3, () => {
  }), s = oe(t, "word", 3, "marked"), o = oe(t, "good", 3, !1);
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
        const T = M.right + 340 < document.documentElement.clientWidth;
        p(
          i,
          {
            s: y.s,
            x: T ? M.right + 10 : M.left - 330,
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
  let _;
  yt(h, 23, () => t.faces, (m) => m.id, (m, y, M) => {
    var T = X2();
    let O;
    var D = f(T);
    I(
      (E, z, H) => {
        ve(T, "aria-pressed", E), ve(T, "aria-label", `Face ${e(M) + 1}${z ?? ""}`), O = Ke(T, 1, "svelte-1v0n1ex", null, O, H), ve(D, "src", `/f/${e(y).id ?? ""}`);
      },
      [
        () => a().has(e(y).id),
        () => a().has(e(y).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(y).id) })
      ]
    ), J("click", T, () => r()(e(y))), Pt("pointerenter", T, (E) => u(E, e(y))), Pt("pointerleave", T, d), w(m, T);
  });
  var x = v(h, 2);
  {
    var b = (m) => {
      var y = J2();
      let M;
      I(
        (T) => {
          ve(y, "src", T), M = Zt(y, "", M, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Rs(e(i).s)]
      ), w(m, y);
    };
    W(x, (m) => {
      e(i) && m(b);
    });
  }
  I(() => _ = Ke(h, 1, "faces svelte-1v0n1ex", null, _, { good: o() })), w(n, g), It();
}
Bt(["click"]);
var Q2 = /* @__PURE__ */ S('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), $2 = /* @__PURE__ */ S('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), ek = /* @__PURE__ */ S('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function Mu(n, t) {
  Nt(t, !0);
  let a = oe(t, "busy", 3, !1), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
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
    } catch (E) {
      t.onfail(E);
    }
  }
  function i(E) {
    E.preventDefault(), er(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(lg(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = ek(), u = f(c);
  yt(u, 20, () => t.group.faces.slice(0, 8), (E) => E, (E, z) => {
    var H = Q2();
    I(() => ve(H, "src", `/f/${z ?? ""}`)), w(E, H);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), _ = v(d, 2), x = f(_), b = f(x), m = v(x, 2), y = f(m), M = v(m, 2), T = f(M), O = v(_, 2);
  {
    var D = (E) => {
      var z = $2(), H = f(z), F = f(H), N = v(H, 2);
      bi(N, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (R) => p(o, li(e(o), R.id), !0)
      }), I((R) => L(F, R), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), w(E, z);
    };
    W(O, (E) => {
      e(s) && E(D);
    });
  }
  I(
    (E, z) => {
      ve(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = E, L(b, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(m, "aria-expanded", e(s) !== null), L(y, e(s) ? "Hide them" : "See them all"), M.disabled = a(), L(T, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !er(e(r)),
      () => ft(t.group.photos)
    ]
  ), Pt("submit", d, i), ms(g, () => e(r), (E) => p(r, E)), J("click", m, l), J("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), w(n, c), It();
}
Bt(["click"]);
var tk = /* @__PURE__ */ S('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), nk = /* @__PURE__ */ S('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), ak = /* @__PURE__ */ S('<p class="svelte-16n09hc">Loading…</p>'), rk = /* @__PURE__ */ S('<p class="svelte-16n09hc"> </p>'), Eu = /* @__PURE__ */ S('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), sk = /* @__PURE__ */ S('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), Tu = /* @__PURE__ */ S("<button> </button>"), ok = /* @__PURE__ */ S('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), lk = /* @__PURE__ */ S('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), ik = /* @__PURE__ */ S('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), ck = /* @__PURE__ */ S('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function uk(n, t) {
  Nt(t, !0);
  let a = oe(t, "busy", 3, !1), r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Q(Ht(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Q(Ht(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(""), u = /* @__PURE__ */ Q(!1);
  Tt(() => {
    t.version;
    const j = t.person.id;
    let ee = !0;
    return qt.faces({ person: j }).then(
      (ae) => {
        ee && (p(r, ae.faces), p(s, ae.wrong), p(o, Mc(e(o), e(r)), !0), p(l, Mc(e(l), e(s)), !0));
      },
      (ae) => ee && t.onfail(ae)
    ), () => ee = !1;
  });
  const d = /* @__PURE__ */ U(() => cg(e(r) ?? [])), g = (j) => p(o, li(e(o), j.id), !0);
  async function h(j) {
    await t.onanswer(j) && (p(o, /* @__PURE__ */ new Set(), !0), p(i, ""));
  }
  async function _(j) {
    j.preventDefault();
    const ee = er(e(c));
    if (!ee || ee === t.person.name) return p(u, !1);
    const ae = t.people.find((X) => X.id !== t.person.id && X.name.toLowerCase() === ee.toLowerCase());
    ae && !confirm(`${ae.name} is already here. Make ${t.person.name} and ${ae.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ee }) && p(u, !1);
  }
  function x() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (j) => t.onanswer({ action: "yes", person: t.person.id, faces: j });
  var m = ck(), y = qe(m), M = f(y);
  {
    var T = (j) => {
      var ee = tk(), ae = f(ee);
      hl(ae, !0);
      var X = v(ae, 2), ne = v(X, 2);
      I(() => X.disabled = a()), Pt("submit", ee, _), ms(ae, () => e(c), (de) => p(c, de)), J("click", ne, () => p(u, !1)), w(j, ee);
    }, O = (j) => {
      var ee = nk(), ae = qe(ee), X = f(ae), ne = v(ae, 2), de = f(ne), K = v(ne, 2), Y = v(K, 2);
      I(
        ($) => {
          L(X, t.person.name), L(de, `See ${$ ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), J("click", ne, () => location.assign(`/?person=${t.person.id}`)), J("click", K, () => (p(c, t.person.name, !0), p(u, !0))), J("click", Y, x), w(j, ee);
    };
    W(M, (j) => {
      e(u) ? j(T) : j(O, -1);
    });
  }
  var D = v(y, 2);
  {
    var E = (j) => {
      var ee = ak();
      w(j, ee);
    }, z = (j) => {
      var ee = rk(), ae = f(ee);
      I(() => L(ae, `No faces are ${t.person.name ?? ""}’s any more.`)), w(j, ee);
    }, H = (j) => {
      var ee = sk(), ae = qe(ee), X = f(ae);
      yt(X, 17, () => e(d), ($) => $.level, ($, V) => {
        var he = Eu(), me = f(he), ce = v(me), ue = f(ce);
        I(
          (_e) => {
            L(me, `${e(V).title ?? ""} `), L(ue, _e);
          },
          [() => ft(e(V).faces.length)]
        ), J("click", he, () => document.getElementById(e(V).level)?.scrollIntoView({ behavior: "smooth" })), w($, he);
      });
      var ne = v(X, 2);
      {
        var de = ($) => {
          var V = Eu(), he = f(V), me = v(he), ce = f(me);
          I(
            (ue) => {
              L(he, `Not ${t.person.name ?? ""} `), L(ce, ue);
            },
            [() => ft(e(s).length)]
          ), J("click", V, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), w($, V);
        };
        W(ne, ($) => {
          e(s).length && $(de);
        });
      }
      var K = v(ae, 2), Y = f(K);
      I(() => L(Y, `Press the ones that are not ${t.person.name ?? ""}.`)), w(j, ee);
    };
    W(D, (j) => {
      e(r) === null ? j(E) : e(d).length ? j(H, -1) : j(z, 1);
    });
  }
  var F = v(D, 2);
  yt(F, 17, () => e(d), (j) => j.level, (j, ee) => {
    const ae = /* @__PURE__ */ U(() => e(ee).faces.filter((ce) => !e(o).has(ce.id)).map((ce) => ce.id));
    var X = ok(), ne = f(X), de = f(ne), K = f(de), Y = v(de, 2);
    {
      var $ = (ce) => {
        var ue = Tu(), _e = f(ue);
        I(() => {
          ue.disabled = a() || !e(ae).length, L(_e, e(ae).length < e(ee).faces.length ? "The unmarked ones are right" : "These are all right");
        }), J("click", ue, () => b(e(ae))), w(ce, ue);
      };
      W(Y, (ce) => {
        e(ee).level !== "said" && ce($);
      });
    }
    var V = v(ne, 2), he = f(V), me = v(V, 2);
    bi(me, {
      get faces() {
        return e(ee).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: g
    }), I(() => {
      ve(X, "id", e(ee).level), L(K, e(ee).title), L(he, e(ee).about);
    }), w(j, X);
  });
  var N = v(F, 2);
  {
    var R = (j) => {
      var ee = lk(), ae = f(ee), X = f(ae), ne = f(X), de = v(X, 2);
      {
        var K = (he) => {
          var me = Tu(), ce = f(me);
          I(
            (ue) => {
              me.disabled = a(), L(ce, `${ue ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), J("click", me, () => b([...e(l)])), w(he, me);
        };
        W(de, (he) => {
          e(l).size && he(K);
        });
      }
      var Y = v(ae, 2), $ = f(Y), V = v(Y, 2);
      bi(V, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (he) => p(l, li(e(l), he.id), !0)
      }), I(() => {
        L(ne, `Not ${t.person.name ?? ""}`), L($, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), w(j, ee);
    };
    W(N, (j) => {
      e(s).length && j(R);
    });
  }
  var P = v(N, 2);
  {
    var B = (j) => {
      var ee = ik(), ae = f(ee), X = f(ae), ne = v(ae, 2), de = f(ne), K = v(ne, 2), Y = v(K, 2), $ = v(Y, 2);
      I(
        (V, he) => {
          L(X, V), ne.disabled = a(), L(de, `Not ${t.person.name ?? ""}`), Y.disabled = he;
        },
        [
          () => ft(e(o).size),
          () => a() || !er(e(i))
        ]
      ), Pt("submit", ee, (V) => {
        V.preventDefault(), er(e(i)) && h({
          action: "name",
          name: er(e(i)),
          faces: [...e(o)]
        });
      }), J("click", ne, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ms(K, () => e(i), (V) => p(i, V)), J("click", $, () => p(o, /* @__PURE__ */ new Set(), !0)), w(j, ee);
    };
    W(P, (j) => {
      e(o).size && j(B);
    });
  }
  w(n, m), It();
}
Bt(["click"]);
var dk = /* @__PURE__ */ S("<option></option>"), fk = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert"> </p>'), vk = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), hk = /* @__PURE__ */ S('<p class="svelte-1rro77u">Loading…</p>'), gk = /* @__PURE__ */ S('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), pk = /* @__PURE__ */ S('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), mk = /* @__PURE__ */ S('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), _k = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-1rro77u"/>'), wk = /* @__PURE__ */ S('<span class="blank svelte-1rro77u"></span>'), bk = /* @__PURE__ */ S('<span class="unsure svelte-1rro77u"> </span>'), yk = /* @__PURE__ */ S('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), kk = /* @__PURE__ */ S('<section class="named svelte-1rro77u" aria-label="Named"></section>'), xk = /* @__PURE__ */ S('<div class="end svelte-1rro77u"><button> </button></div>'), Sk = /* @__PURE__ */ S('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Mk = /* @__PURE__ */ S("<button>Show more</button>"), Ek = /* @__PURE__ */ S("<button> </button>"), Tk = /* @__PURE__ */ S('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Ak = /* @__PURE__ */ S('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Rk(n, t) {
  Nt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(""), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(Ht(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Q(Ht(Sc)), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(!1);
  const g = /* @__PURE__ */ U(() => e(r)?.people.find((X) => X.id === e(i)) ?? null), h = /* @__PURE__ */ U(() => og(e(r)?.groups ?? [])), _ = /* @__PURE__ */ U(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (X) => p(s, X.message, !0);
  let b = 0;
  async function m() {
    clearTimeout(b);
    try {
      p(r, await qt.people()), Ti(l);
    } catch (X) {
      x(X);
    }
    e(r)?.matching && (b = setTimeout(m, 1200));
  }
  async function y(X) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      const { person: ne } = await qt.name(X);
      return await m(), X.action === "rename" && M(ne, !0), !0;
    } catch (ne) {
      return x(ne), !1;
    } finally {
      p(o, !1);
    }
  }
  function M(X, ne = !1) {
    const de = X ? `/people?who=${X}` : "/people";
    ne ? history.replaceState(null, "", de) : history.pushState(null, "", de), p(i, X, !0), scrollTo(0, 0);
  }
  kn(() => {
    m();
    const X = ({ data: ne }) => ne.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", X), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", X);
    };
  }), Tt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var T = Ak();
  Pt("popstate", pn, () => p(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = qe(T);
  Ro(O, { title: "People" });
  var D = v(O, 2);
  yt(D, 21, () => e(r)?.people ?? [], (X) => X.id, (X, ne) => {
    var de = dk(), K = {};
    I(() => {
      K !== (K = e(ne).name) && (de.value = (de.__value = e(ne).name) ?? "");
    }), w(X, de);
  });
  var E = v(D, 2), z = f(E);
  {
    var H = (X) => {
      var ne = fk(), de = f(ne);
      I(() => L(de, `That did not work: ${e(s) ?? ""}`)), w(X, ne);
    };
    W(z, (X) => {
      e(s) && X(H);
    });
  }
  var F = v(z, 2);
  {
    var N = (X) => {
      var ne = vk();
      w(X, ne);
    };
    W(F, (X) => {
      e(r)?.failed && X(N);
    });
  }
  var R = v(F, 2);
  {
    var P = (X) => {
      var ne = aa(), de = qe(ne);
      {
        var K = (Y) => {
          var $ = hk();
          w(Y, $);
        };
        W(de, (Y) => {
          e(s) || Y(K);
        });
      }
      w(X, ne);
    }, B = (X) => {
      var ne = gk();
      w(X, ne);
    }, j = (X) => {
      var ne = pk();
      w(X, ne);
    }, ee = (X) => {
      var ne = mk(), de = qe(ne), K = v(de, 2);
      wo(K, () => e(g).id, (Y) => {
        uk(Y, {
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
      }), J("click", de, () => M(null)), w(X, ne);
    }, ae = (X) => {
      var ne = Tk(), de = qe(ne);
      {
        var K = (Ee) => {
          var Xe = kk();
          yt(Xe, 21, () => e(r).people, (nt) => nt.id, (nt, gt) => {
            var Ne = yk(), Qe = f(Ne);
            {
              var pe = (re) => {
                var Ae = _k();
                I(() => ve(Ae, "src", `/f/${e(gt).face ?? ""}`)), w(re, Ae);
              }, ke = (re) => {
                var Ae = wk();
                w(re, Ae);
              };
              W(Qe, (re) => {
                e(gt).face ? re(pe) : re(ke, -1);
              });
            }
            var Pe = v(Qe, 2), Fe = f(Pe), Ze = v(Pe, 2), ot = f(Ze), kt = v(Ze, 2);
            {
              var le = (re) => {
                var Ae = bk(), je = f(Ae);
                I((ct) => L(je, `${ct ?? ""} to check`), [() => ft(e(gt).unsure)]), w(re, Ae);
              };
              W(kt, (re) => {
                e(gt).unsure && re(le);
              });
            }
            I(
              (re) => {
                L(Fe, e(gt).name), L(ot, `${re ?? ""} ${e(gt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(gt).photos)]
            ), J("click", Ne, () => M(e(gt).id)), w(nt, Ne);
          }), w(Ee, Xe);
        };
        W(de, (Ee) => {
          e(r).people.length && Ee(K);
        });
      }
      var Y = v(de, 2);
      {
        var $ = (Ee) => {
          var Xe = Sk(), nt = v(f(Xe), 4);
          yt(nt, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Qe) => Qe.grp, (Qe, pe) => {
            Mu(Qe, {
              get group() {
                return e(pe);
              },
              get busy() {
                return e(o);
              },
              onanswer: y,
              onfail: x
            });
          });
          var gt = v(nt, 2);
          {
            var Ne = (Qe) => {
              var pe = xk(), ke = f(pe), Pe = f(ke);
              I((Fe) => L(Pe, `Show all ${Fe ?? ""}`), [() => ft(e(h).pets.length)]), J("click", ke, () => p(d, !0)), w(Qe, pe);
            };
            W(gt, (Qe) => {
              e(h).pets.length > a && !e(d) && Qe(Ne);
            });
          }
          w(Ee, Xe);
        };
        W(Y, (Ee) => {
          e(h).pets.length && Ee($);
        });
      }
      var V = v(Y, 2), he = f(V), me = f(he), ce = v(he, 2), ue = f(ce);
      {
        var _e = (Ee) => {
          var Xe = dn("Finding more photos of the people you named…");
          w(Ee, Xe);
        }, Ce = (Ee) => {
          var Xe = dn();
          I((nt) => L(Xe, `${nt ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), w(Ee, Xe);
        }, Z = (Ee) => {
          var Xe = dn("Everybody you seem to know has a name.");
          w(Ee, Xe);
        };
        W(ue, (Ee) => {
          e(r).matching ? Ee(_e) : e(h).likely.length ? Ee(Ce, 1) : Ee(Z, -1);
        });
      }
      var be = v(ue, 2);
      {
        var fe = (Ee) => {
          var Xe = dn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          w(Ee, Xe);
        };
        W(be, (Ee) => {
          bn && Ee(fe);
        });
      }
      var we = v(ce, 2);
      yt(we, 17, () => e(_).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Xe) => {
        Mu(Ee, {
          get group() {
            return e(Xe);
          },
          get busy() {
            return e(o);
          },
          onanswer: y,
          onfail: x
        });
      });
      var Ge = v(we, 2), Ve = f(Ge);
      {
        var Le = (Ee) => {
          var Xe = Mk();
          J("click", Xe, () => p(c, e(c) + Sc)), w(Ee, Xe);
        };
        W(Ve, (Ee) => {
          e(_).length > e(c) && Ee(Le);
        });
      }
      var Re = v(Ve, 2);
      {
        var et = (Ee) => {
          var Xe = Ek(), nt = f(Xe);
          I((gt) => L(nt, `Include ${gt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), J("click", Xe, () => p(u, !0)), w(Ee, Xe);
        };
        W(Re, (Ee) => {
          e(h).others.length && !e(u) && Ee(et);
        });
      }
      I(() => L(me, e(r).people.length ? "Who else is here" : "Who is here")), w(X, ne);
    };
    W(R, (X) => {
      e(r) === null ? X(P) : !e(r).ready && bn ? X(B, 1) : e(r).ready ? e(g) ? X(ee, 3) : X(ae, -1) : X(j, 2);
    });
  }
  w(n, T), It();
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
