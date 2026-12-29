var Vo = Array.isArray, Nd = Array.prototype.indexOf, Oo = Array.prototype.includes, Jo = Array.from, Id = Object.defineProperty, Sr = Object.getOwnPropertyDescriptor, Dd = Object.getOwnPropertyDescriptors, nu = Object.prototype, Fd = Array.prototype, $l = Object.getPrototypeOf, Li = Object.isExtensible;
function ps(t) {
  return typeof t == "function";
}
const Wt = () => {
};
function jd(t) {
  for (var n = 0; n < t.length; n++)
    t[n]();
}
function au() {
  var t, n, a = new Promise((r, s) => {
    t = r, n = s;
  });
  return { promise: a, resolve: t, reject: n };
}
function ei(t, n, a = !1) {
  return t === void 0 ? a ? (
    /** @type {() => V} */
    n()
  ) : (
    /** @type {V} */
    n
  ) : t;
}
function Jr(t, n) {
  if (Array.isArray(t))
    return t;
  if (n === void 0 || !(Symbol.iterator in t))
    return Array.from(t);
  const a = [];
  for (const r of t)
    if (a.push(r), a.length === n) break;
  return a;
}
const Nn = 2, Es = 4, Zo = 8, ru = 1 << 24, pa = 16, _a = 32, ur = 64, Al = 128, ma = 512, En = 1024, Tn = 2048, Ra = 4096, Vn = 8192, ia = 16384, ns = 32768, Rl = 1 << 25, dr = 65536, Lo = 1 << 17, Bd = 1 << 18, Ls = 1 << 19, Hd = 1 << 20, qa = 1 << 25, es = 65536, Co = 1 << 21, ws = 1 << 22, Mr = 1 << 23, Er = Symbol("$state"), su = Symbol("legacy props"), qd = Symbol(""), ou = Symbol("attributes"), Pl = Symbol("class"), zl = Symbol("style"), Ol = Symbol("text"), Mo = Symbol("form reset"), io = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Yd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function lu(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ud() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Wd(t, n, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Kd(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Gd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Xd(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Vd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Jd(t) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Zd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Qd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function $d() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function ef() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const tf = 1, nf = 2, iu = 4, af = 8, rf = 16, sf = 1, of = 4, lf = 8, cf = 16, uf = 1, df = 2, ff = 4, cu = 1, hf = 2, Mn = Symbol("uninitialized"), vf = "http://www.w3.org/1999/xhtml";
function gf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function pf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function mf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function uu(t) {
  return t === this.v;
}
function _f(t, n) {
  return t != t ? n == n : t !== n || t !== null && typeof t == "object" || typeof t == "function";
}
function du(t) {
  return !_f(t, this.v);
}
const bf = [];
function Ci(t, n = !1, a = !1) {
  return Eo(t, /* @__PURE__ */ new Map(), "", bf, null, a);
}
function Eo(t, n, a, r, s = null, o = !1) {
  if (typeof t == "object" && t !== null) {
    var l = n.get(t);
    if (l !== void 0) return l;
    if (t instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(t)
    );
    if (t instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(t)
    );
    if (Vo(t)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(t.length)
      );
      n.set(t, i), s !== null && n.set(s, i);
      for (var c = 0; c < t.length; c += 1) {
        var u = t[c];
        c in t && (i[c] = Eo(u, n, a, r, null, o));
      }
      return i;
    }
    if ($l(t) === nu) {
      i = {}, n.set(t, i), s !== null && n.set(s, i);
      for (var d of Object.keys(t))
        i[d] = Eo(
          // @ts-expect-error
          t[d],
          n,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (t instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(t)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    t.toJSON == "function" && !o)
      return Eo(
        /** @type {T & { toJSON(): any } } */
        t.toJSON(),
        n,
        a,
        r,
        // Associate the instance with the toJSON clone
        t
      );
  }
  if (t instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      t
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(t)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      t
    );
  }
}
let jn = null;
function Ts(t) {
  jn = t;
}
function Lt(t, n = !1, a) {
  jn = {
    p: jn,
    i: !1,
    c: null,
    e: null,
    s: t,
    x: null,
    r: (
      /** @type {Effect} */
      Dt
    ),
    l: null
  };
}
function Ct(t) {
  var n = (
    /** @type {ComponentContext} */
    jn
  ), a = n.e;
  if (a !== null) {
    n.e = null;
    for (var r of a)
      zu(r);
  }
  return t !== void 0 && (n.x = t), n.i = !0, jn = n.p, t ?? /** @type {T} */
  {};
}
function fu() {
  return !0;
}
let Xr = [];
function hu() {
  var t = Xr;
  Xr = [], jd(t);
}
function Ea(t) {
  if (Xr.length === 0 && !$s) {
    var n = Xr;
    queueMicrotask(() => {
      n === Xr && hu();
    });
  }
  Xr.push(t);
}
function wf() {
  for (; Xr.length > 0; )
    hu();
}
function vu(t) {
  var n = Dt;
  if (n === null)
    return Ut.f |= Mr, t;
  if ((n.f & ns) === 0 && (n.f & Es) === 0)
    throw t;
  xr(t, n);
}
function xr(t, n) {
  if (!(n !== null && (n.f & ia) !== 0)) {
    for (; n !== null; ) {
      if ((n.f & Al) !== 0) {
        if ((n.f & ns) === 0)
          throw t;
        try {
          n.b.error(t);
          return;
        } catch (a) {
          t = a;
        }
      }
      n = n.parent;
    }
    throw t;
  }
}
const yf = -7169;
function bn(t, n) {
  t.f = t.f & yf | n;
}
function ti(t) {
  (t.f & ma) !== 0 || t.deps === null ? bn(t, En) : bn(t, Ra);
}
function gu(t) {
  if (t !== null)
    for (const n of t)
      (n.f & Nn) === 0 || (n.f & es) === 0 || (n.f ^= es, gu(
        /** @type {Derived} */
        n.deps
      ));
}
function pu(t, n, a) {
  (t.f & Tn) !== 0 ? n.add(t) : (t.f & Ra) !== 0 && a.add(t), gu(t.deps), bn(t, En);
}
let mo = !1;
function xf(t) {
  var n = mo;
  try {
    return mo = !1, [t(), mo];
  } finally {
    mo = n;
  }
}
function ni(t, n) {
  {
    const a = document.body;
    t.autofocus = !0, Ea(() => {
      document.activeElement === a && t.focus();
    });
  }
}
let Ni = !1;
function kf() {
  Ni || (Ni = !0, document.addEventListener(
    "reset",
    (t) => {
      Promise.resolve().then(() => {
        if (!t.defaultPrevented)
          for (
            const n of
            /**@type {HTMLFormElement} */
            t.target.elements
          )
            n[Mo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Sf(t, n, a, r = !0) {
  r && a();
  for (var s of n)
    t.addEventListener(s, a);
  fo(() => {
    for (var o of n)
      t.removeEventListener(o, a);
  });
}
function Wa(t) {
  var n = Ut, a = Dt;
  ba(null), Ua(null);
  try {
    return t();
  } finally {
    ba(n), Ua(a);
  }
}
function Mf(t, n, a, r = a) {
  t.addEventListener(n, () => Wa(a));
  const s = (
    /** @type {any} */
    t[Mo]
  );
  s ? t[Mo] = () => {
    s(), r(!0);
  } : t[Mo] = () => r(!0), kf();
}
function mu(t) {
  let n = 0, a = ts(0), r;
  return () => {
    li() && (e(a), Qo(() => (n === 0 && (r = hn(() => t(() => eo(a)))), n += 1, () => {
      Ea(() => {
        n -= 1, n === 0 && (r?.(), r = void 0, eo(a));
      });
    })));
  };
}
var Ef = dr | Ls;
function Tf(t, n, a, r) {
  new Af(t, n, a, r);
}
class Af {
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
  #_ = mu(() => (this.#d = ts(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(n, a, r, s) {
    this.#e = n, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Dt
      );
      l.b = this, l.f |= Al, r(o);
    }, this.parent = /** @type {Effect} */
    Dt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ns(() => {
      this.#h();
    }, Ef);
  }
  #m() {
    try {
      this.#o = va(() => this.#l(this.#e));
    } catch (n) {
      this.error(n);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(n) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(n);
    Ea(s), a && (this.#i = va(() => {
      a(
        this.#e,
        () => n,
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
  #b(n) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        mf();
        return;
      }
      a = !0, r && ef(), this.#i !== null && Qr(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(n, s), r = !1;
      } catch (l) {
        xr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const n = this.#t.pending;
    n && (this.is_pending = !0, this.#a = va(() => n(this.#e)), Ea(() => {
      var a = this.#s = document.createDocumentFragment(), r = lr();
      a.append(r), this.#o = this.#v(() => va(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, Qr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        It
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = va(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var n = this.#s = document.createDocumentFragment();
        ci(this.#o, n);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = va(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          It
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(n) {
    this.is_pending = !1, n.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(n) {
    pu(n, this.#f, this.#p);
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
  #v(n) {
    var a = Dt, r = Ut, s = jn;
    Ua(this.#r), ba(this.#r), Ts(this.#r.ctx);
    try {
      return Tr.ensure(), n();
    } catch (o) {
      return vu(o), null;
    } finally {
      Ua(a), ba(r), Ts(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(n, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(n, a);
      return;
    }
    this.#c += n, this.#c === 0 && (this.#w(a), this.#a && Qr(this.#a, () => {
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
  update_pending_count(n, a) {
    this.#k(n, a), this.#g += n, !(!this.#d || this.#u) && (this.#u = !0, Ea(() => {
      this.#u = !1, this.#d && As(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#_(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(n) {
    if (!this.#t.onerror && !this.#t.failed)
      throw n;
    It?.is_fork ? (this.#o && It.skip_effect(this.#o), this.#a && It.skip_effect(this.#a), this.#i && It.skip_effect(this.#i), It.oncommit(() => {
      this.#S(n);
    })) : this.#S(n);
  }
  /**
   * @param {unknown} error
   */
  #S(n) {
    this.#o && ($n(this.#o), this.#o = null), this.#a && ($n(this.#a), this.#a = null), this.#i && ($n(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return va(() => {
            var i = (
              /** @type {Effect} */
              Dt
            );
            i.b = this, i.f |= Al, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return xr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Ea(() => {
      var s;
      try {
        s = this.transform_error(n);
      } catch (o) {
        xr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => xr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Rf(t, n, a, r) {
  const s = no;
  var o = t.filter((m) => !m.settled), l = n.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Dt
  ), c = Pf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & ia) === 0) {
      c();
      try {
        r([...l, ...m]);
      } catch (x) {
        xr(x, i);
      }
      No();
    }
  }
  var p = _u();
  if (a.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function h() {
    Promise.all(a.map((m) => /* @__PURE__ */ zf(m))).then(d).catch((m) => xr(m, i)).finally(p);
  }
  u ? u.then(() => {
    c(), h(), No();
  }) : h();
}
function Pf() {
  var t = (
    /** @type {Effect} */
    Dt
  ), n = Ut, a = jn, r = (
    /** @type {Batch} */
    It
  );
  return function(o = !0) {
    Ua(t), ba(n), Ts(a), o && (t.f & ia) === 0 && (r?.activate(), r?.apply());
  };
}
function No(t = !0) {
  Ua(null), ba(null), Ts(null), t && It?.deactivate();
}
function _u() {
  var t = (
    /** @type {Effect} */
    Dt
  ), n = t.b, a = (
    /** @type {Batch} */
    It
  ), r = !!n?.is_rendered();
  return n?.update_pending_count(1, a), a.increment(r, t), () => {
    n?.update_pending_count(-1, a), a.decrement(r, t);
  };
}
// @__NO_SIDE_EFFECTS__
function no(t) {
  var n = Nn | Tn;
  return Dt !== null && (Dt.f |= Ls), {
    ctx: jn,
    deps: null,
    effects: null,
    equals: uu,
    f: n,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Mn
    ),
    wv: 0,
    parent: Dt,
    ac: null
  };
}
const Ks = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function zf(t, n, a) {
  let r = (
    /** @type {Effect | null} */
    Dt
  );
  r === null && Ud();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ts(
    /** @type {V} */
    Mn
  ), l = !Ut, i = /* @__PURE__ */ new Set();
  return Kf(() => {
    var c = (
      /** @type {Effect} */
      Dt
    ), u = au();
    s = u.promise;
    try {
      Promise.resolve(t()).then(u.resolve, (m) => {
        m !== io && u.reject(m);
      }).finally(No);
    } catch (m) {
      u.reject(m), No();
    }
    var d = (
      /** @type {Batch} */
      It
    );
    if (l) {
      if ((c.f & ns) !== 0)
        var p = _u();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Ks);
      else
        for (const m of i.values())
          m.reject(Ks);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (m, x = void 0) => {
      p?.(), i.delete(u), x !== Ks && (d.activate(), x ? (o.f |= Mr, As(o, x)) : ((o.f & Mr) !== 0 && (o.f ^= Mr), As(o, m)), d.deactivate());
    };
    u.promise.then(h, (m) => h(null, m || "unknown"));
  }), fo(() => {
    for (const c of i)
      c.reject(Ks);
  }), new Promise((c) => {
    function u(d) {
      function p() {
        d === s ? c(o) : u(s);
      }
      d.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(t) {
  const n = /* @__PURE__ */ no(t);
  return Iu(n), n;
}
// @__NO_SIDE_EFFECTS__
function co(t) {
  const n = /* @__PURE__ */ no(t);
  return n.equals = du, n;
}
function Of(t) {
  var n = t.effects;
  if (n !== null) {
    t.effects = null;
    for (var a = 0; a < n.length; a += 1)
      $n(
        /** @type {Effect} */
        n[a]
      );
  }
}
function ai(t) {
  var n, a = Dt, r = t.parent;
  if (!fr && r !== null && t.v !== Mn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ia | Vn)) !== 0)
    return gf(), t.v;
  Ua(r);
  try {
    t.f &= ~es, Of(t), n = Bu(t);
  } finally {
    Ua(a);
  }
  return n;
}
function bu(t) {
  var n = ai(t);
  if (!t.equals(n) && (t.wv = Fu(), (!It?.is_fork || t.deps === null) && (It !== null ? (It.capture(t, n, !0), Ll?.capture(t, n, !0)) : t.v = n, t.deps === null))) {
    bn(t, En);
    return;
  }
  fr || (Ta !== null ? (li() || It?.is_fork) && Ta.set(t, n) : ti(t));
}
function Lf(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      (n.teardown || n.ac) && (n.teardown?.(), n.ac !== null && Wa(() => {
        n.ac.abort(io), n.ac = null;
      }), n.fn !== null && (n.teardown = Wt), ao(n, 0), ii(n));
}
function wu(t) {
  if (t.effects !== null)
    for (const n of t.effects)
      n.teardown && n.fn !== null && Rs(n);
}
let ol = null, cs = null, It = null, Ll = null, Ta = null, Cl = null, $s = !1, ll = !1, ms = null, To = null;
var Ii = 0;
let Cf = 1;
class Tr {
  id = Cf++;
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
    cs === null ? ol = cs = this : (cs.#t = this, this.#n = cs), cs = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var n = r, a = !1; n.parent !== null; ) {
        if (this.#f.has(n)) {
          a = !0;
          break;
        }
        n = n.parent;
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
  skip_effect(n) {
    this.#f.has(n) || this.#f.set(n, { d: [], m: [] }), this.#p.delete(n);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(n, a = (r) => this.schedule(r)) {
    var r = this.#f.get(n);
    if (r) {
      this.#f.delete(n);
      for (var s of r.d)
        bn(s, Tn), a(s);
      for (s of r.m)
        bn(s, Ra), a(s);
    }
    this.#p.add(n);
  }
  #m() {
    this.#e = !0, Ii++ > 1e3 && (this.#v(), If());
    for (const c of this.#c)
      this.#u.delete(c), bn(c, Tn), this.schedule(c);
    for (const c of this.#u)
      bn(c, Ra), this.schedule(c);
    const n = this.#s;
    this.#s = [], this.apply();
    var a = ms = [], r = [], s = To = [];
    for (const c of n)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw ku(c), this.#_() || this.discard(), u;
      }
    if (It = null, s.length > 0) {
      var o = Tr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ms = null, To = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        xu(c, u);
      s.length > 0 && /** @type {unknown} */
      It.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Ll = this, Di(r), Di(a), Ll = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      It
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
  #y(n, a, r) {
    n.f ^= En;
    for (var s = n.first; s !== null; ) {
      var o = s.f, l = (o & (_a | ur)) !== 0, i = l && (o & En) !== 0, c = i || (o & Vn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= En : (o & Es) !== 0 ? a.push(s) : ho(s) && ((o & pa) !== 0 && this.#u.add(s), Rs(s));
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
    for (var n = this.#n; n !== null; ) {
      if (!n.is_fork) {
        for (const [a, [, r]] of this.current)
          if (n.current.has(a) && !r)
            return n;
      }
      n = n.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(n) {
    for (const [r, s] of n.current)
      !this.previous.has(r) && n.previous.has(r) && this.previous.set(r, n.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of n.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    n.async_deriveds.clear(), this.transfer_effects(n.#c, n.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & Nn) !== 0 && (r.f & (Tn | Ra)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Nn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ws | pa) && !this.async_deriveds.has(l) && (this.#u.delete(l), bn(l, Tn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => n.discard()), n.#v(), It = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(n) {
    for (var a = 0; a < n.length; a += 1)
      pu(n[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(n, a, r = !1) {
    n.v !== Mn && !this.previous.has(n) && this.previous.set(n, n.v), (n.f & Mr) === 0 && (this.current.set(n, [a, r]), Ta?.set(n, a)), this.is_fork || (n.v = a);
  }
  activate() {
    It = this;
  }
  deactivate() {
    It = null, Ta = null;
  }
  flush() {
    try {
      ll = !0, It = this, this.#m();
    } finally {
      Ii = 0, Cl = null, ms = null, To = null, ll = !1, It = null, Ta = null, Zr.clear();
    }
  }
  discard() {
    for (const n of this.#r) n(this);
    this.#r.clear();
    for (const n of this.async_deriveds.values())
      n.reject(Ks);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(n) {
    this.#g.push(n);
  }
  #w() {
    for (let p = ol; p !== null; p = p.#t) {
      var n = p.id < this.id, a = [];
      for (const [h, [m, x]] of this.current) {
        if (p.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(h)[0]
          );
          if (n && m !== r)
            p.current.set(h, [m, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (n)
        for (const [h, m] of this.async_deriveds) {
          const x = p.async_deriveds.get(h);
          x && m.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...p.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        p.current.get(h)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          n && p.discard();
        else if (a.length > 0) {
          if (n)
            for (const h of this.#p)
              p.unskip_effect(h, (m) => {
                (m.f & (pa | ws)) !== 0 ? p.schedule(m) : p.#h([m]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            yu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([h, m]) => {
            const x = this.current.get(h);
            return x ? x[0] !== m[0] || x[1] !== m[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (ia | Vn | Lo)) === 0 && ri(h, u, i) && ((h.f & (ws | pa)) !== 0 ? (bn(h, Tn), p.schedule(h)) : p.#c.add(h));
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
  increment(n, a) {
    if (this.#o += 1, n) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(n, a) {
    if (this.#o -= 1, n) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, Ea(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(n, a) {
    for (const r of n)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    n.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(n) {
    this.#l.add(n);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(n) {
    this.#r.add(n);
  }
  settled() {
    return (this.#i ??= au()).promise;
  }
  static ensure() {
    if (It === null) {
      const n = It = new Tr();
      !ll && !$s && Ea(() => {
        n.#e || n.flush();
      });
    }
    return It;
  }
  apply() {
    {
      Ta = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(n) {
    if (Cl = n, n.b?.is_pending && (n.f & (Es | Zo | ru)) !== 0 && (n.f & ns) === 0) {
      n.b.defer_effect(n);
      return;
    }
    for (var a = n; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ms !== null && a === Dt && (Ut === null || (Ut.f & Nn) === 0))
        return;
      if ((r & (ur | _a)) !== 0) {
        if ((r & En) === 0)
          return;
        a.f ^= En;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var n = this.#n, a = this.#t;
      n === null ? ol = a : n.#t = a, a === null ? cs = n : a.#n = n, this.linked = !1;
    }
  }
}
function Nf(t) {
  var n = $s;
  $s = !0;
  try {
    for (var a; ; ) {
      if (wf(), It === null)
        return (
          /** @type {T} */
          a
        );
      It.flush();
    }
  } finally {
    $s = n;
  }
}
function If() {
  try {
    Vd();
  } catch (t) {
    xr(t, Cl);
  }
}
let nr = null;
function Di(t) {
  var n = t.length;
  if (n !== 0) {
    for (var a = 0; a < n; ) {
      var r = t[a++];
      if ((r.f & (ia | Vn)) === 0 && ho(r) && (nr = /* @__PURE__ */ new Set(), Rs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Lu(r), nr?.size > 0)) {
        Zr.clear();
        for (const s of nr) {
          if ((s.f & (ia | Vn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            nr.has(l) && (nr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (ia | Vn)) === 0 && Rs(c);
          }
        }
        nr.clear();
      }
    }
    nr = null;
  }
}
function yu(t, n, a, r) {
  if (!a.has(t) && (a.add(t), t.reactions !== null))
    for (const s of t.reactions) {
      const o = s.f;
      (o & Nn) !== 0 ? yu(
        /** @type {Derived} */
        s,
        n,
        a,
        r
      ) : (o & (ws | pa)) !== 0 && (o & Tn) === 0 && ri(s, n, r) && (bn(s, Tn), si(
        /** @type {Effect} */
        s
      ));
    }
}
function ri(t, n, a) {
  const r = a.get(t);
  if (r !== void 0) return r;
  if (t.deps !== null)
    for (const s of t.deps) {
      if (Oo.call(n, s))
        return !0;
      if ((s.f & Nn) !== 0 && ri(
        /** @type {Derived} */
        s,
        n,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(t, !1), !1;
}
function si(t) {
  It.schedule(t);
}
function xu(t, n) {
  if (!((t.f & _a) !== 0 && (t.f & En) !== 0)) {
    (t.f & Tn) !== 0 ? n.d.push(t) : (t.f & Ra) !== 0 && n.m.push(t), bn(t, En);
    for (var a = t.first; a !== null; )
      xu(a, n), a = a.next;
  }
}
function ku(t) {
  bn(t, En);
  for (var n = t.first; n !== null; )
    ku(n), n = n.next;
}
let Io = /* @__PURE__ */ new Set();
const Zr = /* @__PURE__ */ new Map();
let Su = !1;
function ts(t, n) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: uu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function V(t, n) {
  const a = ts(t);
  return Iu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Df(t, n = !1, a = !0) {
  const r = ts(t);
  return n || (r.equals = du), r;
}
function _(t, n, a = !1) {
  Ut !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Aa || (Ut.f & Lo) !== 0) && fu() && (Ut.f & (Nn | pa | ws | Lo)) !== 0 && (Ya === null || !Ya.has(t)) && $d();
  let r = a ? qt(n) : n;
  return As(t, r, To);
}
function As(t, n, a = null) {
  if (!t.equals(n)) {
    Zr.set(t, fr ? n : t.v);
    var r = Tr.ensure();
    if (r.capture(t, n), (t.f & Nn) !== 0) {
      const s = (
        /** @type {Derived} */
        t
      );
      (t.f & Tn) !== 0 && ai(s), Ta === null && ti(s);
    }
    t.wv = Fu(), Mu(t, Tn, a), Dt !== null && (Dt.f & En) !== 0 && (Dt.f & (_a | ur)) === 0 && (fa === null ? Vf([t]) : fa.push(t)), !r.is_fork && Io.size > 0 && !Su && Ff();
  }
  return n;
}
function Ff() {
  Su = !1;
  for (const t of Io) {
    (t.f & En) !== 0 && bn(t, Ra);
    let n;
    try {
      n = ho(t);
    } catch {
      n = !0;
    }
    n && Rs(t);
  }
  Io.clear();
}
function oi(t, n = 1) {
  var a = e(t), r = n === 1 ? a++ : a--;
  return _(t, a), r;
}
function eo(t) {
  _(t, t.v + 1);
}
function Mu(t, n, a) {
  var r = t.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Tn) === 0;
      if (c && bn(l, n), (i & Lo) !== 0)
        Io.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Nn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ta?.delete(u), (i & es) === 0 && (i & ma && (Dt === null || (Dt.f & Co) === 0) && (l.f |= es), Mu(u, Ra, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & pa) !== 0 && nr !== null && nr.add(d), a !== null ? a.push(d) : si(d);
      }
    }
}
function qt(t) {
  if (typeof t != "object" || t === null || Er in t)
    return t;
  const n = $l(t);
  if (n !== nu && n !== Fd)
    return t;
  var a = /* @__PURE__ */ new Map(), r = Vo(t), s = /* @__PURE__ */ V(0), o = $r, l = (i) => {
    if ($r === o)
      return i();
    var c = Ut, u = $r;
    ba(null), Bi(o);
    var d = i();
    return ba(c), Bi(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    t.length
  )), new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Zd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var p = /* @__PURE__ */ V(u.value);
          return a.set(c, p), p;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(Mn));
            a.set(c, d), eo(s);
          }
        } else
          _(u, Mn), eo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Er)
          return t;
        var d = a.get(c), p = c in i;
        if (d === void 0 && (!p || Sr(i, c)?.writable) && (d = l(() => {
          var m = qt(p ? i[c] : Mn), x = /* @__PURE__ */ V(m);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Mn ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var p = a.get(c), h = p?.v;
          if (p !== void 0 && h !== Mn)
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
        if (c === Er)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Mn || Reflect.has(i, c);
        if (u !== void 0 || Dt !== null && (!d || Sr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? qt(i[c]) : Mn, m = /* @__PURE__ */ V(h);
            return m;
          }), a.set(c, u));
          var p = e(u);
          if (p === Mn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var p = a.get(c), h = c in i;
        if (r && c === "length")
          for (var m = u; m < /** @type {Source<number>} */
          p.v; m += 1) {
            var x = a.get(m + "");
            x !== void 0 ? _(x, Mn) : m in i && (x = l(() => /* @__PURE__ */ V(Mn)), a.set(m + "", x));
          }
        if (p === void 0)
          (!h || Sr(i, c)?.writable) && (p = l(() => /* @__PURE__ */ V(void 0)), _(p, qt(u)), a.set(c, p));
        else {
          h = p.v !== Mn;
          var b = l(() => qt(u));
          _(p, b);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= k.v && _(k, M + 1);
          }
          eo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var h = a.get(p);
          return h === void 0 || h.v !== Mn;
        });
        for (var [u, d] of a)
          d.v !== Mn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Qd();
      }
    }
  );
}
function Fi(t) {
  try {
    if (t !== null && typeof t == "object" && Er in t)
      return t[Er];
  } catch {
  }
  return t;
}
function jf(t, n) {
  return Object.is(Fi(t), Fi(n));
}
var ln, Eu, Tu, Au, Ru;
function Bf() {
  if (ln === void 0) {
    ln = window, Eu = document, Tu = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, n = Node.prototype, a = Text.prototype;
    Au = Sr(n, "firstChild").get, Ru = Sr(n, "nextSibling").get, Li(t) && (t[Pl] = void 0, t[ou] = null, t[zl] = void 0, t.__e = void 0), Li(a) && (a[Ol] = void 0);
  }
}
function lr(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function ar(t) {
  return (
    /** @type {TemplateNode | null} */
    Au.call(t)
  );
}
// @__NO_SIDE_EFFECTS__
function uo(t) {
  return (
    /** @type {TemplateNode | null} */
    Ru.call(t)
  );
}
function f(t, n) {
  return /* @__PURE__ */ ar(t);
}
function Qe(t, n = !1) {
  {
    var a = /* @__PURE__ */ ar(t);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ uo(a) : a;
  }
}
function v(t, n = 1, a = !1) {
  let r = t;
  for (; n--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ uo(r);
  return r;
}
function Hf(t) {
  t.textContent = "";
}
function Pu() {
  return !1;
}
function qf(t, n, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(t, { is: a }) : document.createElement(t)
  );
}
function Yf(t) {
  Dt === null && (Ut === null && Xd(), Gd()), fr && Kd();
}
function Uf(t, n) {
  var a = n.last;
  a === null ? n.last = n.first = t : (a.next = t, t.prev = a, n.last = t);
}
function hr(t, n) {
  var a = Dt;
  a !== null && (a.f & Vn) !== 0 && (t |= Vn);
  var r = {
    ctx: jn,
    deps: null,
    nodes: null,
    f: t | Tn | ma,
    first: null,
    fn: n,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  It?.register_created_effect(r);
  var s = r;
  if ((t & Es) !== 0)
    ms !== null ? ms.push(r) : Tr.ensure().schedule(r);
  else if (n !== null) {
    try {
      Rs(r);
    } catch (l) {
      throw $n(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ls) === 0 && (s = s.first, (t & pa) !== 0 && (t & dr) !== 0 && s !== null && (s.f |= dr));
  }
  if (s !== null && (s.parent = a, a !== null && Uf(s, a), Ut !== null && (Ut.f & Nn) !== 0 && (t & ur) === 0)) {
    var o = (
      /** @type {Derived} */
      Ut
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function li() {
  return Ut !== null && !Aa;
}
function fo(t) {
  const n = hr(Zo, null);
  return bn(n, En), n.teardown = t, n;
}
function Rt(t) {
  Yf();
  var n = (
    /** @type {Effect} */
    Dt.f
  ), a = !Ut && (n & _a) !== 0 && jn !== null && !jn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      jn
    );
    (r.e ??= []).push(t);
  } else
    return zu(t);
}
function zu(t) {
  return hr(Es | Hd, t);
}
function Wf(t) {
  Tr.ensure();
  const n = hr(ur | Ls, t);
  return (a = {}) => new Promise((r) => {
    a.outro ? Qr(n, () => {
      $n(n), r(void 0);
    }) : ($n(n), r(void 0));
  });
}
function Cs(t) {
  return hr(Es, t);
}
function Kf(t) {
  return hr(ws | Ls, t);
}
function Qo(t, n = 0) {
  return hr(Zo | n, t);
}
function F(t, n = [], a = [], r = []) {
  Rf(r, n, a, (s) => {
    hr(Zo, () => {
      t(...s.map(e));
    });
  });
}
function Ns(t, n = 0) {
  var a = hr(pa | n, t);
  return a;
}
function va(t) {
  return hr(_a | Ls, t);
}
function Ou(t) {
  var n = t.teardown;
  if (n !== null) {
    const a = fr, r = Ut;
    ji(!0), ba(null);
    try {
      n.call(null);
    } finally {
      ji(a), ba(r);
    }
  }
}
function ii(t, n = !1) {
  var a = t.first;
  for (t.first = t.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && Wa(() => {
      s.abort(io);
    });
    var r = a.next;
    (a.f & ur) !== 0 ? a.parent = null : $n(a, n), a = r;
  }
}
function Gf(t) {
  for (var n = t.first; n !== null; ) {
    var a = n.next;
    (n.f & _a) === 0 && $n(n), n = a;
  }
}
function $n(t, n = !0) {
  var a = !1;
  (n || (t.f & Bd) !== 0) && t.nodes !== null && t.nodes.end !== null && (Xf(
    t.nodes.start,
    /** @type {TemplateNode} */
    t.nodes.end
  ), a = !0), t.f |= Rl, ii(t, n && !a), ao(t, 0);
  var r = t.nodes && t.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Ou(t), t.f ^= Rl, t.f |= ia;
  var s = t.parent;
  s !== null && s.first !== null && Lu(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes = t.ac = t.b = null;
}
function Xf(t, n) {
  for (; t !== null; ) {
    var a = t === n ? null : /* @__PURE__ */ uo(t);
    t.remove(), t = a;
  }
}
function Lu(t) {
  var n = t.parent, a = t.prev, r = t.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), n !== null && (n.first === t && (n.first = r), n.last === t && (n.last = a));
}
function Qr(t, n, a = !0) {
  var r = [];
  Cu(t, r, !0);
  var s = () => {
    a && $n(t), n && n();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Cu(t, n, a) {
  if ((t.f & Vn) === 0) {
    t.f ^= Vn;
    var r = t.nodes && t.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && n.push(i);
    for (var s = t.first; s !== null; ) {
      var o = s.next;
      if ((s.f & ur) === 0) {
        var l = (s.f & dr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & _a) !== 0 && (t.f & pa) !== 0;
        Cu(s, n, l ? a : !1);
      }
      s = o;
    }
  }
}
function Do(t) {
  Nu(t, !0);
}
function Nu(t, n) {
  if ((t.f & Vn) !== 0) {
    t.f ^= Vn, (t.f & En) === 0 && (bn(t, Tn), Tr.ensure().schedule(t));
    for (var a = t.first; a !== null; ) {
      var r = a.next, s = (a.f & dr) !== 0 || (a.f & _a) !== 0;
      Nu(a, s ? n : !1), a = r;
    }
    var o = t.nodes && t.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || n) && l.in();
  }
}
function ci(t, n) {
  if (t.nodes)
    for (var a = t.nodes.start, r = t.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ uo(a);
      n.append(a), a = s;
    }
}
let Ao = !1, fr = !1;
function ji(t) {
  fr = t;
}
let Ut = null, Aa = !1;
function ba(t) {
  Ut = t;
}
let Dt = null;
function Ua(t) {
  Dt = t;
}
let Ya = null;
function Iu(t) {
  Ut !== null && (Ya ??= /* @__PURE__ */ new Set()).add(t);
}
let Zn = null, la = 0, fa = null;
function Vf(t) {
  fa = t;
}
let Du = 1, Vr = 0, $r = Vr;
function Bi(t) {
  $r = t;
}
function Fu() {
  return ++Du;
}
function ho(t) {
  var n = t.f;
  if ((n & Tn) !== 0)
    return !0;
  if (n & Nn && (t.f &= ~es), (n & Ra) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      t.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (ho(
        /** @type {Derived} */
        o
      ) && bu(
        /** @type {Derived} */
        o
      ), o.wv > t.wv)
        return !0;
    }
    (n & ma) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ta === null && bn(t, En);
  }
  return !1;
}
function ju(t, n, a = !0) {
  var r = t.reactions;
  if (r !== null && !(Ya !== null && Ya.has(t)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Nn) !== 0 ? ju(
        /** @type {Derived} */
        o,
        n,
        !1
      ) : n === o && (a ? bn(o, Tn) : (o.f & En) !== 0 && bn(o, Ra), si(
        /** @type {Effect} */
        o
      ));
    }
}
function Bu(t) {
  var n = Zn, a = la, r = fa, s = Ut, o = Ya, l = jn, i = Aa, c = $r, u = t.f;
  Zn = /** @type {null | Value[]} */
  null, la = 0, fa = null, Ut = (u & (_a | ur)) === 0 ? t : null, Ya = null, Ts(t.ctx), Aa = !1, $r = ++Vr, t.ac !== null && (Wa(() => {
    t.ac.abort(io);
  }), t.ac = null);
  try {
    t.f |= Co;
    var d = (
      /** @type {Function} */
      t.fn
    ), p = d();
    t.f |= ns;
    var h = t.deps, m = It?.is_fork;
    if (Zn !== null) {
      var x;
      if (m || ao(t, la), h !== null && la > 0)
        for (h.length = la + Zn.length, x = 0; x < Zn.length; x++)
          h[la + x] = Zn[x];
      else
        t.deps = h = Zn;
      if (li() && (t.f & ma) !== 0)
        for (x = la; x < h.length; x++)
          (h[x].reactions ??= []).push(t);
    } else !m && h !== null && la < h.length && (ao(t, la), h.length = la);
    if (fu() && fa !== null && !Aa && h !== null && (t.f & (Nn | Ra | Tn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      fa.length; x++)
        ju(
          fa[x],
          /** @type {Effect} */
          t
        );
    if (s !== null && s !== t) {
      if (Vr++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = Vr;
      if (n !== null)
        for (const b of n)
          b.rv = Vr;
      fa !== null && (r === null ? r = fa : r.push(.../** @type {Source[]} */
      fa));
    }
    return (t.f & Mr) !== 0 && (t.f ^= Mr), p;
  } catch (b) {
    return vu(b);
  } finally {
    t.f ^= Co, Zn = n, la = a, fa = r, Ut = s, Ya = o, Ts(l), Aa = i, $r = c;
  }
}
function Jf(t, n) {
  let a = n.reactions;
  if (a !== null) {
    var r = Nd.call(a, t);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = n.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (n.f & Nn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Zn === null || !Oo.call(Zn, n))) {
    var o = (
      /** @type {Derived} */
      n
    );
    (o.f & ma) !== 0 && (o.f ^= ma, o.f &= ~es), o.v !== Mn && ti(o), o.ac !== null && Wa(() => {
      o.ac.abort(io), o.ac = null, bn(o, Tn);
    }), Lf(o), ao(o, 0);
  }
}
function ao(t, n) {
  var a = t.deps;
  if (a !== null)
    for (var r = n; r < a.length; r++)
      Jf(t, a[r]);
}
function Rs(t) {
  var n = t.f;
  if ((n & ia) === 0) {
    bn(t, En);
    var a = Dt, r = Ao;
    Dt = t, Ao = (n & (_a | ur)) === 0;
    try {
      (n & (pa | ru)) !== 0 ? Gf(t) : ii(t), Ou(t);
      var s = Bu(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Du;
      var o;
    } finally {
      Ao = r, Dt = a;
    }
  }
}
async function Ar() {
  await Promise.resolve(), Nf();
}
function e(t) {
  var n = t.f, a = (n & Nn) !== 0;
  if (Ut !== null && !Aa) {
    var r = Dt !== null && (Dt.f & ia) !== 0;
    if (!r && (Ya === null || !Ya.has(t))) {
      var s = Ut.deps;
      if ((Ut.f & Co) !== 0)
        t.rv < Vr && (t.rv = Vr, Zn === null && s !== null && s[la] === t ? la++ : Zn === null ? Zn = [t] : Zn.push(t));
      else {
        Ut.deps ??= [], Oo.call(Ut.deps, t) || Ut.deps.push(t);
        var o = t.reactions;
        o === null ? t.reactions = [Ut] : Oo.call(o, Ut) || o.push(Ut);
      }
    }
  }
  if (fr && Zr.has(t))
    return Zr.get(t);
  if (a) {
    var l = (
      /** @type {Derived} */
      t
    );
    if (fr) {
      var i = l.v;
      return ((l.f & En) === 0 && l.reactions !== null || qu(l)) && (i = ai(l)), Zr.set(l, i), i;
    }
    var c = (l.f & ma) === 0 && !Aa && Ut !== null && (Ao || (Ut.f & ma) !== 0), u = (l.f & ns) === 0;
    ho(l) && (c && (l.f |= ma), bu(l)), c && !u && (wu(l), Hu(l));
  }
  if (Ta?.has(t))
    return Ta.get(t);
  if ((t.f & Mr) !== 0)
    throw t.v;
  return t.v;
}
function Hu(t) {
  if (t.f |= ma, t.deps !== null)
    for (const n of t.deps)
      (n.reactions ??= []).push(t), (n.f & Nn) !== 0 && (n.f & ma) === 0 && (wu(
        /** @type {Derived} */
        n
      ), Hu(
        /** @type {Derived} */
        n
      ));
}
function qu(t) {
  if (t.v === Mn) return !0;
  if (t.deps === null) return !1;
  for (const n of t.deps)
    if (Zr.has(n) || (n.f & Nn) !== 0 && qu(
      /** @type {Derived} */
      n
    ))
      return !0;
  return !1;
}
function hn(t) {
  var n = Aa;
  try {
    return Aa = !0, t();
  } finally {
    Aa = n;
  }
}
const Zf = ["touchstart", "touchmove"];
function Qf(t) {
  return Zf.includes(t);
}
const Gs = Symbol("events"), Yu = /* @__PURE__ */ new Set(), Nl = /* @__PURE__ */ new Set();
function Uu(t, n, a, r = {}) {
  function s(o) {
    if (r.capture || Il.call(n, o), !o.cancelBubble)
      return Wa(() => a?.call(this, o));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Ea(() => {
    n.addEventListener(t, s, r);
  }) : n.addEventListener(t, s, r), s;
}
function $f(t, n, a, r = {}) {
  var s = Uu(n, t, a, r);
  return () => {
    t.removeEventListener(n, s, r);
  };
}
function Pt(t, n, a, r, s) {
  var o = { capture: r, passive: s }, l = Uu(t, n, a, o);
  (n === document.body || // @ts-ignore
  n === window || // @ts-ignore
  n === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  n instanceof HTMLMediaElement) && fo(() => {
    n.removeEventListener(t, l, o);
  });
}
function J(t, n, a) {
  (n[Gs] ??= {})[t] = a;
}
function Ft(t) {
  for (var n = 0; n < t.length; n++)
    Yu.add(t[n]);
  for (var a of Nl)
    a(t);
}
let Hi = null;
function Il(t) {
  var n = this, a = (
    /** @type {Node} */
    n.ownerDocument
  ), r = t.type, s = t.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || t.target
  );
  Hi = t;
  var l = 0, i = Hi === t && t[Gs];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (n === document || n === /** @type {any} */
    window)) {
      t[Gs] = n;
      return;
    }
    var u = s.indexOf(n);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || t.target, o !== n) {
    Id(t, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Ut, p = Dt;
    ba(null), Ua(null);
    try {
      for (var h, m = []; o !== null && o !== n; ) {
        try {
          var x = o[Gs]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === o) && x.call(o, t);
        } catch (b) {
          h ? m.push(b) : h = b;
        }
        if (t.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of m)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      t[Gs] = n, delete t.currentTarget, ba(d), Ua(p);
    }
  }
}
const eh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (t) => t
  })
);
function th(t) {
  return (
    /** @type {string} */
    eh?.createHTML(t) ?? t
  );
}
function Wu(t) {
  var n = qf("template");
  return n.innerHTML = th(t.replaceAll("<!>", "<!---->")), n.content;
}
function Ps(t, n) {
  var a = (
    /** @type {Effect} */
    Dt
  );
  a.nodes === null && (a.nodes = { start: t, end: n, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function E(t, n) {
  var a = (n & cu) !== 0, r = (n & hf) !== 0, s, o = !t.startsWith("<!>");
  return () => {
    s === void 0 && (s = Wu(o ? t : "<!>" + t), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ar(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Tu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ar(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ps(i, c);
    } else
      Ps(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function nh(t, n, a = "svg") {
  var r = !t.startsWith("<!>"), s = (n & cu) !== 0, o = `<${a}>${r ? t : "<!>" + t}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Wu(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ ar(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ ar(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ ar(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ ar(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ar(u)
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ps(d, p);
    } else
      Ps(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Hn(t, n) {
  return /* @__PURE__ */ nh(t, n, "svg");
}
function un(t = "") {
  {
    var n = lr(t + "");
    return Ps(n, n), n;
  }
}
function Qn() {
  var t = document.createDocumentFragment(), n = document.createComment(""), a = lr();
  return t.append(n, a), Ps(n, a), t;
}
function y(t, n) {
  t !== null && t.before(
    /** @type {Node} */
    n
  );
}
let Dl = !0;
function j(t, n) {
  var a = n == null ? "" : typeof n == "object" ? `${n}` : n;
  a !== /** @type {any} */
  (t[Ol] ??= t.nodeValue) && (t[Ol] = a, t.nodeValue = `${a}`);
}
function ah(t, n) {
  return rh(t, n);
}
const _o = /* @__PURE__ */ new Map();
function rh(t, { target: n, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Bf();
  var c = void 0, u = Wf(() => {
    var d = a ?? n.appendChild(lr());
    Tf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        Lt({});
        var x = (
          /** @type {ComponentContext} */
          jn
        );
        o && (x.c = o), s && (r.$$events = s), Dl = l, c = t(m, r) || {}, Dl = !0, Ct();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), h = (m) => {
      for (var x = 0; x < m.length; x++) {
        var b = m[x];
        if (!p.has(b)) {
          p.add(b);
          var g = Qf(b);
          for (const P of [n, document]) {
            var k = _o.get(P);
            k === void 0 && (k = /* @__PURE__ */ new Map(), _o.set(P, k));
            var M = k.get(b);
            M === void 0 ? (P.addEventListener(b, Il, { passive: g }), k.set(b, 1)) : k.set(b, M + 1);
          }
        }
      }
    };
    return h(Jo(Yu)), Nl.add(h), () => {
      for (var m of p)
        for (const g of [n, document]) {
          var x = (
            /** @type {Map<string, number>} */
            _o.get(g)
          ), b = (
            /** @type {number} */
            x.get(m)
          );
          --b == 0 ? (g.removeEventListener(m, Il), x.delete(m), x.size === 0 && _o.delete(g)) : x.set(m, b);
        }
      Nl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return sh.set(c, u), c;
}
let sh = /* @__PURE__ */ new WeakMap();
class $o {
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
  constructor(n, a = !0) {
    this.anchor = n, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (n) => {
    if (this.#e.has(n)) {
      var a = (
        /** @type {Key} */
        this.#e.get(n)
      ), r = this.#n.get(a);
      if (r)
        Do(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Do(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === n)
          break;
        const i = this.#t.get(l);
        i && ($n(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            ci(l, u), u.append(lr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            $n(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), Qr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (n) => {
    this.#e.delete(n);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || ($n(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(n, a) {
    var r = (
      /** @type {Batch} */
      It
    ), s = Pu();
    if (a && !this.#n.has(n) && !this.#t.has(n))
      if (s) {
        var o = document.createDocumentFragment(), l = lr();
        o.append(l), this.#t.set(n, {
          effect: va(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          n,
          va(() => a(this.anchor))
        );
    if (this.#e.set(r, n), s) {
      for (const [i, c] of this.#n)
        i === n ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === n ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function G(t, n, a = !1) {
  var r = new $o(t), s = a ? dr : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ns(() => {
    var l = !1;
    n((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const oh = Symbol("NaN");
function ro(t, n, a) {
  var r = new $o(t);
  Ns(() => {
    var s = n();
    s !== s && (s = /** @type {any} */
    oh), r.ensure(s, a);
  });
}
function Ma(t, n) {
  return n;
}
function lh(t, n, a) {
  for (var r = [], s = n.length, o, l = n.length, i = 0; i < s; i++) {
    let p = n[i];
    Qr(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              t.outrogroups
            );
            Fl(t, Jo(o.done)), h.delete(o), h.size === 0 && (t.outrogroups = null);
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
      Hf(d), d.append(u), t.items.clear();
    }
    Fl(t, n, !c);
  } else
    o = {
      pending: new Set(n),
      done: /* @__PURE__ */ new Set()
    }, (t.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Fl(t, n, a = !0) {
  var r;
  if (t.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of t.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          t.items.get(i).e
        );
  }
  for (var s = 0; s < n.length; s++) {
    var o = n[s];
    if (r?.has(o)) {
      o.f |= qa;
      const l = document.createDocumentFragment();
      ci(o, l);
    } else
      $n(n[s], a);
  }
}
var qi;
function St(t, n, a, r, s, o = null) {
  var l = t, i = /* @__PURE__ */ new Map(), c = (n & iu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      t
    );
    l = u.appendChild(lr());
  }
  var d = null, p = /* @__PURE__ */ co(() => {
    var P = a();
    return (
      /** @type {V[]} */
      Vo(P) ? P : P == null ? [] : Jo(P)
    );
  }), h, m = /* @__PURE__ */ new Map(), x = !0;
  function b(P) {
    (M.effect.f & ia) === 0 && (M.pending.delete(P), M.fallback = d, ih(M, h, l, n, r), d !== null && (h.length === 0 ? (d.f & qa) === 0 ? Do(d) : (d.f ^= qa, Xs(d, null, l)) : Qr(d, () => {
      d = null;
    })));
  }
  function g(P) {
    M.pending.delete(P);
  }
  var k = Ns(() => {
    h = /** @type {V[]} */
    e(p);
    for (var P = h.length, L = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      It
    ), A = Pu(), O = 0; O < P; O += 1) {
      var B = h[O], D = r(B, O), S = x ? null : i.get(D);
      S ? (S.v && As(S.v, B), S.i && As(S.i, O), A && I.unskip_effect(S.e)) : (S = ch(
        i,
        x ? l : qi ??= lr(),
        B,
        D,
        O,
        s,
        n,
        a
      ), x || (S.e.f |= qa), i.set(D, S)), L.add(D);
    }
    if (P === 0 && o && !d && (x ? d = va(() => o(l)) : (d = va(() => o(qi ??= lr())), d.f |= qa)), P > L.size && Wd(), !x)
      if (m.set(I, L), A) {
        for (const [R, N] of i)
          L.has(R) || I.skip_effect(N.e);
        I.oncommit(b), I.ondiscard(g);
      } else
        b(I);
    e(p);
  }), M = { effect: k, items: i, pending: m, outrogroups: null, fallback: d };
  x = !1;
}
function Hs(t) {
  for (; t !== null && (t.f & _a) === 0; )
    t = t.next;
  return t;
}
function ih(t, n, a, r, s) {
  var o = (r & af) !== 0, l = n.length, i = t.items, c = Hs(t.effect.first), u, d = null, p, h = [], m = [], x, b, g, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = n[k], b = s(x, k), g = /** @type {EachItem} */
      i.get(b).e, (g.f & qa) === 0 && (g.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(g));
  for (k = 0; k < l; k += 1) {
    if (x = n[k], b = s(x, k), g = /** @type {EachItem} */
    i.get(b).e, t.outrogroups !== null)
      for (const S of t.outrogroups)
        S.pending.delete(g), S.done.delete(g);
    if ((g.f & Vn) !== 0 && (Do(g), o && (g.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & qa) !== 0)
      if (g.f ^= qa, g === c)
        Xs(g, null, a);
      else {
        var M = d ? d.next : c;
        g === t.effect.last && (t.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), br(t, d, g), br(t, g, M), Xs(g, M, a), d = g, h = [], m = [], c = Hs(d.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (h.length < m.length) {
          var P = m[0], L;
          d = P.prev;
          var I = h[0], A = h[h.length - 1];
          for (L = 0; L < h.length; L += 1)
            Xs(h[L], P, a);
          for (L = 0; L < m.length; L += 1)
            u.delete(m[L]);
          br(t, I.prev, A.next), br(t, d, I), br(t, A, P), c = P, d = A, k -= 1, h = [], m = [];
        } else
          u.delete(g), Xs(g, c, a), br(t, g.prev, g.next), br(t, g, d === null ? t.effect.first : d.next), br(t, d, g), d = g;
        continue;
      }
      for (h = [], m = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), m.push(c), c = Hs(c.next);
      if (c === null)
        continue;
    }
    (g.f & qa) === 0 && h.push(g), d = g, c = Hs(g.next);
  }
  if (t.outrogroups !== null) {
    for (const S of t.outrogroups)
      S.pending.size === 0 && (Fl(t, Jo(S.done)), t.outrogroups?.delete(S));
    t.outrogroups.size === 0 && (t.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var O = [];
    if (u !== void 0)
      for (g of u)
        (g.f & Vn) === 0 && O.push(g);
    for (; c !== null; )
      (c.f & Vn) === 0 && c !== t.fallback && O.push(c), c = Hs(c.next);
    var B = O.length;
    if (B > 0) {
      var D = (r & iu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < B; k += 1)
          O[k].nodes?.a?.measure();
        for (k = 0; k < B; k += 1)
          O[k].nodes?.a?.fix();
      }
      lh(t, O, D);
    }
  }
  o && Ea(() => {
    if (p !== void 0)
      for (g of p)
        g.nodes?.a?.apply();
  });
}
function ch(t, n, a, r, s, o, l, i) {
  var c = (l & tf) !== 0 ? (l & rf) === 0 ? /* @__PURE__ */ Df(a, !1, !1) : ts(a) : null, u = (l & nf) !== 0 ? ts(s) : null;
  return {
    v: c,
    i: u,
    e: va(() => (o(n, c ?? a, u ?? s, i), () => {
      t.delete(r);
    }))
  };
}
function Xs(t, n, a) {
  if (t.nodes)
    for (var r = t.nodes.start, s = t.nodes.end, o = n && (n.f & qa) === 0 ? (
      /** @type {EffectNodes} */
      n.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ uo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function br(t, n, a) {
  n === null ? t.effect.first = a : n.next = a, a === null ? t.effect.last = n : a.prev = n;
}
function vo(t, n, ...a) {
  var r = new $o(t);
  Ns(() => {
    const s = n() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, dr);
}
function uh(t, n, a) {
  var r = new $o(t);
  Ns(() => {
    var s = n() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, dr);
}
const dh = () => performance.now(), rr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (t) => requestAnimationFrame(t)
  ),
  now: () => dh(),
  tasks: /* @__PURE__ */ new Set()
};
function Ku() {
  const t = rr.now();
  rr.tasks.forEach((n) => {
    n.c(t) || (rr.tasks.delete(n), n.f());
  }), rr.tasks.size !== 0 && rr.tick(Ku);
}
function fh(t) {
  let n;
  return rr.tasks.size === 0 && rr.tick(Ku), {
    promise: new Promise((a) => {
      rr.tasks.add(n = { c: t, f: a });
    }),
    abort() {
      rr.tasks.delete(n);
    }
  };
}
function bo(t, n) {
  Wa(() => {
    t.dispatchEvent(new CustomEvent(n));
  });
}
function hh(t) {
  if (t === "float") return "cssFloat";
  if (t === "offset") return "cssOffset";
  if (t.startsWith("--")) return t;
  const n = t.split("-");
  return n.length === 1 ? n[0] : n[0] + n.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Yi(t) {
  const n = {}, a = t.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = hh(s.trim());
    n[l] = o.trim();
  }
  return n;
}
const vh = (t) => t;
function gh(t, n, a) {
  var r = (
    /** @type {Effect} */
    Dt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: t,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = n()(this.element, { from: o, to: l }, a?.());
        i = Fo(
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
      if (!t.getAnimations().length) {
        var { position: u, width: d, height: p } = getComputedStyle(t);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            t.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = p;
          var m = t.getBoundingClientRect();
          if (o.left !== m.left || o.top !== m.top) {
            var x = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            h.transform = h.transform ? `${h.transform} ${x}` : x;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          t.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = t;
}
function Pa(t, n, a, r) {
  var s = (t & uf) !== 0, o = (t & df) !== 0, l = s && o, i = (t & ff) !== 0, c = l ? "both" : s ? "in" : "out", u, d = n.inert, p = n.style.overflow, h, m;
  function x() {
    return Wa(() => u ??= a()(n, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (n.inert = d, !s) {
        m?.abort(), m?.reset?.();
        return;
      }
      o || h?.abort(), h = Fo(
        n,
        x(),
        m,
        1,
        () => {
          bo(n, "introstart");
        },
        () => {
          bo(n, "introend"), h?.abort(), h = u = void 0, n.style.overflow = p;
        }
      );
    },
    out(P) {
      if (!o) {
        P?.(), u = void 0;
        return;
      }
      n.inert = !0, m = Fo(
        n,
        x(),
        h,
        0,
        () => {
          bo(n, "outrostart");
        },
        () => {
          bo(n, "outroend"), P?.();
        }
      );
    },
    stop: () => {
      h?.abort(), m?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Dt
  );
  if ((g.nodes.t ??= []).push(b), s && Dl) {
    var k = i;
    if (!k) {
      for (var M = (
        /** @type {Effect | null} */
        g.parent
      ); M && (M.f & dr) !== 0; )
        for (; (M = M.parent) && (M.f & pa) === 0; )
          ;
      k = !M || (M.f & ns) !== 0;
    }
    k && Cs(() => {
      hn(() => b.in());
    });
  }
}
function Fo(t, n, a, r, s, o) {
  var l = r === 1;
  if (ps(n)) {
    var i, c = !1;
    return Ea(() => {
      if (!c) {
        var k = n({ direction: l ? "in" : "out" });
        i = Fo(t, k, a, r, s, o);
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
  if (a?.deactivate(), !n?.duration && !n?.delay)
    return s(), o(), {
      abort: Wt,
      deactivate: Wt,
      reset: Wt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: p, easing: h = vh } = n;
  var m = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var x = Yi(d(0, 1));
    m.push(x, x);
  }
  var b = () => 1 - r, g = t.animate(m, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - k, P = (
      /** @type {number} */
      n.duration * Math.abs(M)
    ), L = [];
    if (P > 0) {
      var I = !1;
      if (d)
        for (var A = Math.ceil(P / 16.666666666666668), O = 0; O <= A; O += 1) {
          var B = k + M * h(O / A), D = Yi(d(B, 1 - B));
          L.push(D), I ||= D.overflow === "hidden";
        }
      I && (t.style.overflow = "hidden"), b = () => {
        var S = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return k + M * h(S / P);
      }, p && fh(() => {
        if (g.playState !== "running") return !1;
        var S = b();
        return p(S, 1 - S), !0;
      });
    }
    g = t.animate(L, { duration: P, fill: "forwards" }), g.onfinish = () => {
      b = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = Wt);
    },
    deactivate: () => {
      o = Wt;
    },
    reset: () => {
      r === 0 && p?.(1, 0);
    },
    t: () => b()
  };
}
function wn(t, n, a) {
  Cs(() => {
    var r = hn(() => n(t, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Gu(t) {
  var n, a, r = "";
  if (typeof t == "string" || typeof t == "number") r += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var s = t.length;
    for (n = 0; n < s; n++) t[n] && (a = Gu(t[n])) && (r && (r += " "), r += a);
  } else for (a in t) t[a] && (r && (r += " "), r += a);
  return r;
}
function ph() {
  for (var t, n, a = 0, r = "", s = arguments.length; a < s; a++) (t = arguments[a]) && (n = Gu(t)) && (r && (r += " "), r += n);
  return r;
}
function el(t) {
  return typeof t == "object" ? ph(t) : t ?? "";
}
const Ui = [...` 	
\r\f \v\uFEFF`];
function mh(t, n, a) {
  var r = t == null ? "" : "" + t;
  if (n && (r = r ? r + " " + n : n), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Ui.includes(r[l - 1])) && (i === r.length || Ui.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Wi(t, n = !1) {
  var a = n ? " !important;" : ";", r = "";
  for (var s of Object.keys(t)) {
    var o = t[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function _h(t, n) {
  if (n) {
    var a = "", r, s;
    return Array.isArray(n) ? (r = n[0], s = n[1]) : r = n, r && (a += Wi(r)), s && (a += Wi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(t);
}
function Ve(t, n, a, r, s, o) {
  var l = (
    /** @type {any} */
    t[Pl]
  );
  if (l !== a || l === void 0) {
    var i = mh(a, r, o);
    i == null ? t.removeAttribute("class") : n ? t.className = i : t.setAttribute("class", i), t[Pl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && t.classList.toggle(c, u);
    }
  return o;
}
function il(t, n = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    n[s] !== o && (a[s] == null ? t.style.removeProperty(s) : t.style.setProperty(s, o, r));
  }
}
function Yt(t, n, a, r) {
  var s = (
    /** @type {any} */
    t[zl]
  );
  if (s !== n) {
    var o = _h(n, r);
    o == null ? t.removeAttribute("style") : t.style.cssText = o, t[zl] = n;
  } else r && (Array.isArray(r) ? (il(t, a?.[0], r[0]), il(t, a?.[1], r[1], "important")) : il(t, a, r));
  return r;
}
function Vs(t, n, a = !1) {
  if (t.multiple) {
    if (n == null)
      return;
    if (!Vo(n))
      return pf();
    for (var r of t.options)
      r.selected = n.includes(Ki(r));
    return;
  }
  for (r of t.options) {
    var s = Ki(r);
    if (jf(s, n)) {
      r.selected = !0;
      return;
    }
  }
  (!a || n !== void 0) && (t.selectedIndex = -1);
}
function wo(t) {
  var n = new MutationObserver(() => {
    "__value" in t && Vs(t, t.__value);
  });
  n.observe(t, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), fo(() => {
    n.disconnect();
  });
}
function Ki(t) {
  return "__value" in t ? t.__value : t.value;
}
const bh = Symbol("is custom element"), wh = Symbol("is html"), yh = Yd ? "progress" : "PROGRESS";
function sr(t, n) {
  var a = ui(t);
  a.value === (a.value = // treat null and undefined the same for the initial value
  n ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  t.value === n && (n !== 0 || t.nodeName !== yh) || (t.value = n ?? "");
}
function xh(t, n) {
  var a = ui(t);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  n ?? void 0) && (t.checked = n);
}
function fe(t, n, a, r) {
  var s = ui(t);
  s[n] !== (s[n] = a) && (n === "loading" && (t[qd] = a), a == null ? t.removeAttribute(n) : typeof a != "string" && kh(t).includes(n) ? t[n] = a : t.setAttribute(n, a));
}
function ui(t) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    t[ou] ??= {
      [bh]: t.nodeName.includes("-"),
      [wh]: t.namespaceURI === vf
    }
  );
}
var Gi = /* @__PURE__ */ new Map();
function kh(t) {
  var n = t.getAttribute("is") || t.nodeName, a = Gi.get(n);
  if (a) return a;
  Gi.set(n, a = []);
  for (var r, s = t, o = Element.prototype; o !== s; ) {
    r = Dd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = $l(s);
  }
  return a;
}
function so(t, n, a = n) {
  var r = /* @__PURE__ */ new WeakSet();
  Mf(t, "input", async (s) => {
    var o = s ? t.defaultValue : t.value;
    if (o = cl(t) ? ul(o) : o, a(o), It !== null && r.add(It), await Ar(), o !== (o = n())) {
      var l = t.selectionStart, i = t.selectionEnd, c = t.value.length;
      if (t.value = o ?? "", i !== null) {
        var u = t.value.length;
        l === i && i === c && u > c ? (t.selectionStart = u, t.selectionEnd = u) : (t.selectionStart = l, t.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  hn(n) == null && t.value && (a(cl(t) ? ul(t.value) : t.value), It !== null && r.add(It)), Qo(() => {
    var s = n();
    if (t === document.activeElement) {
      var o = (
        /** @type {Batch} */
        It
      );
      if (r.has(o))
        return;
    }
    cl(t) && s === ul(t.value) || t.type === "date" && !s && !t.value || s !== t.value && (t.value = s ?? "");
  });
}
function cl(t) {
  var n = t.type;
  return n === "number" || n === "range";
}
function ul(t) {
  return t === "" ? null : +t;
}
class di {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(n) {
    this.#t = n;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(n, a) {
    var r = this.#e.get(n) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(n, r), this.#l().observe(n, this.#t), () => {
      var s = this.#e.get(n);
      s.delete(a), s.size === 0 && (this.#e.delete(n), this.#n.unobserve(n));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (n) => {
        for (var a of n) {
          di.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Sh = /* @__PURE__ */ new di({
  box: "border-box"
});
function Rr(t, n, a) {
  var r = Sh.observe(t, () => a(t[n]));
  Cs(() => (hn(() => a(t[n])), r));
}
function dl(t, n) {
  return t === n || t?.[Er] === n;
}
function Bn(t = {}, n, a, r) {
  var s = (
    /** @type {ComponentContext} */
    jn.r
  ), o = (
    /** @type {Effect} */
    Dt
  );
  return Cs(() => {
    var l, i;
    return Qo(() => {
      l = i, i = [], hn(() => {
        dl(a(...i), t) || (n(t, ...i), l && dl(a(...l), t) && n(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Rl; )
        c = c.parent;
      const u = () => {
        i && dl(a(...i), t) && n(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), t;
}
function Mh(t, n, a = n) {
  var r = t === "x", s = () => Wa(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Qo(() => {
    var u = n();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Cs(s), fo(() => {
    removeEventListener("scroll", s);
  });
}
function Xu(t, n) {
  Sf(window, ["resize"], () => Wa(() => n(window[t])));
}
const Eh = {
  get(t, n) {
    let a = t.props.length;
    for (; a--; ) {
      let r = t.props[a];
      if (ps(r) && (r = r()), typeof r == "object" && r !== null && n in r) return r[n];
    }
  },
  set(t, n, a) {
    let r = t.props.length;
    for (; r--; ) {
      let s = t.props[r];
      ps(s) && (s = s());
      const o = Sr(s, n);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(t, n) {
    let a = t.props.length;
    for (; a--; ) {
      let r = t.props[a];
      if (ps(r) && (r = r()), typeof r == "object" && r !== null && n in r) {
        const s = Sr(r, n);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(t, n) {
    if (n === Er || n === su) return !1;
    for (let a of t.props)
      if (ps(a) && (a = a()), a != null && n in a) return !0;
    return !1;
  },
  ownKeys(t) {
    const n = [];
    for (let a of t.props)
      if (ps(a) && (a = a()), !!a) {
        for (const r in a)
          n.includes(r) || n.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          n.includes(r) || n.push(r);
      }
    return n;
  }
};
function Th(...t) {
  return new Proxy({ props: t }, Eh);
}
function re(t, n, a, r) {
  var s = !0, o = (a & lf) !== 0, l = (a & cf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ no(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? hn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let p;
  if (o) {
    var h = Er in t || su in t;
    p = Sr(t, n)?.set ?? (h && n in t ? (L) => t[n] = L : void 0);
  }
  var m, x = !1;
  o ? [m, x] = xf(() => (
    /** @type {V} */
    t[n]
  )) : m = /** @type {V} */
  t[n], m === void 0 && r !== void 0 && (m = d(), p && (Jd(), p(m)));
  var b;
  if (b = () => {
    var L = (
      /** @type {V} */
      t[n]
    );
    return L === void 0 ? d() : (c = !0, L);
  }, (a & of) === 0)
    return b;
  if (p) {
    var g = t.$$legacy;
    return (
      /** @type {() => V} */
      (function(L, I) {
        return arguments.length > 0 ? ((!I || g || x) && p(I ? b() : L), L) : b();
      })
    );
  }
  var k = !1, M = ((a & sf) !== 0 ? no : co)(() => (k = !1, b()));
  o && e(M);
  var P = (
    /** @type {Effect} */
    Dt
  );
  return (
    /** @type {() => V} */
    (function(L, I) {
      if (arguments.length > 0) {
        const A = I ? e(M) : o ? qt(L) : L;
        return _(M, A), k = !0, i !== void 0 && (i = A), L;
      }
      return fr && k || (P.f & ia) !== 0 ? M.v : e(M);
    })
  );
}
function vn(t) {
  jn === null && lu(), Rt(() => {
    const n = hn(t);
    if (typeof n == "function") return (
      /** @type {() => void} */
      n
    );
  });
}
function Ah(t) {
  jn === null && lu(), vn(() => () => hn(t));
}
const Rh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Rh);
const Ph = "X-Keep", zh = "X-Stay", tl = 1 / 0, fi = (t) => t === tl ? "full" : String(t), Oh = (t) => t === "full" ? tl : Number(t), Lh = (t) => t <= 384 ? 64 : t <= 768 ? 32 : t <= 1536 ? 12 : 4;
function Ch(t, n) {
  const a = [];
  for (let r = 0; r < t.length; r += n) a.push(t.slice(r, r + n));
  return a;
}
function Nh(t, n) {
  const a = new Set(t), r = n.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: t.filter((o) => !s.has(o)) };
}
function Ih({ photos: t, bytes: n, full: a }) {
  const r = Object.keys(n).map((o) => ({ edge: Number(o), bytes: n[o], photos: t })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: tl, bytes: a.bytes, photos: t.filter((o) => !s.has(o)) }];
}
function Dh(t) {
  let n = 0;
  return t.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: n += r })).slice(1);
}
const ys = [768, 1536], Vu = 0.9, _n = globalThis.document?.documentElement.dataset.hosted !== void 0, Xi = globalThis.document?.documentElement.dataset.hosted === "out", hi = /* @__PURE__ */ new Set();
function Fh(t = []) {
  for (const n of t) hi.add(n);
}
const vi = (t, n) => `/${t}/${n}.webp${hi.has(n) ? "?hidden" : ""}`, _s = (t, n = _n) => n ? `/p/384/${t}` : vi("t", t), Vi = (t, n = _n) => n ? `/p/160/${t}` : vi("t", t), Wr = (t) => ys.find((n) => t * Vu <= n) ?? ys[ys.length - 1], jo = (t, n = 1 / 0, a = _n) => a ? `/p/${Wr(n)}/${t}` : vi(Wr(n) === ys[0] ? "m" : "d", t), Ju = ys[ys.length - 1], jh = (t) => t * Vu > Ju, Bh = (t, n = _n) => n ? `/p/full/${t}` : `/x/${t}.avif${hi.has(t) ? "?hidden" : ""}`;
function Hh(t) {
  const n = new URLSearchParams();
  for (const [r, s] of Object.entries(t))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) n.append(r, String(o));
      else
        n.set(r, String(s));
  const a = n.toString();
  return a ? "?" + a : "";
}
const jl = (t, n = {}) => t + Hh(n);
async function oa(t, n = {}) {
  const a = await fetch(jl(t, n));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${t} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Fh(r.hidden), r;
}
async function Ha(t, n) {
  const a = await fetch(t, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(n)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${t} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function Ji(t) {
  return t ? {
    column: t.column,
    op: t.op,
    value: Array.isArray(t.value) ? t.value.join(",") : t.value,
    decision: t.decision
  } : {};
}
const Vt = {
  // --- reads
  photos: (t) => oa("/api/photos", t),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => oa("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (t) => oa("/api/day", t),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (t, n) => oa("/api/triage/counts", { ...Ji(t), at: n }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => oa("/api/triage/files"),
  screen: (t, n = {}) => oa("/api/triage/screen", { name: t, ...n }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (t) => oa("/api/triage/tree", { path: t }),
  page: (t, n, a = 500) => oa("/api/triage/page", { ...Ji(t), limit: a, ...n || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => oa("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (t, n) => Ha("/api/triage/rules/add", { ...t, at: n }),
  deleteRule: (t) => Ha("/api/triage/rules/delete", { id: t }),
  moveRule: (t, n) => Ha("/api/triage/rules/move", { id: t, at: n }),
  override: (t, n) => Ha("/api/triage/override", { sha256: t, decision: n }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => oa("/api/people"),
  faces: (t) => oa("/api/people/faces", t),
  name: (t) => Ha("/api/people", t),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (t) => oa("/api/out", t),
  hide: (t, n) => Ha("/api/out", { photos: t, hidden: n }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (t) => Ha("/api/stack", t),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (t, n) => Ha("/api/take-out", { photos: t, out: n }),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (t) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const n = document.documentElement;
    n.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: t ? { [zh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw n.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (t) => Ha("/api/reveal", { id: t }),
  revealOrigin: (t) => Ha("/api/reveal", { origin: t }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const t = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), n = await t.json().catch(() => ({}));
    if (t.status !== 202 && t.status !== 409)
      throw new Error(`/api/triage/rebuild ${t.status}`);
    return n;
  },
  rebuildStatus: () => oa("/api/triage/rebuild")
};
function qh() {
  let t = 0, n = 0;
  return async function(r) {
    const s = ++t, o = await r();
    return s <= n ? { stale: !0, value: void 0 } : (n = s, { stale: !1, value: o });
  };
}
function Zu(t, n) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => t(...s), n);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), t(...s);
  }, r;
}
const Zi = ["B", "KB", "MB", "GB", "TB"];
function qn(t) {
  let n = Number(t) || 0, a = 0;
  for (; n >= 1e3 && a < Zi.length - 1; )
    n /= 1e3, a++;
  return `${n < 10 && a > 0 ? n.toFixed(2) : Math.round(n).toLocaleString()} ${Zi[a]}`;
}
function wt(t) {
  return (Number(t) || 0).toLocaleString();
}
const [Yh, Uh] = (
  /** @type {const} */
  ["long", "short"].map(
    (t) => new Intl.DateTimeFormat(void 0, { weekday: t, day: "numeric", month: t, year: "numeric" })
  )
);
function ir(t, n = "long") {
  return (n === "long" ? Yh : Uh).format(nl(t));
}
const Wh = new Intl.DateTimeFormat(void 0, { month: "long" }), gi = new Intl.DateTimeFormat(void 0, { month: "short" }), Kh = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Qu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function nl(t) {
  const [n, a, r] = t.split("-").map(Number);
  return new Date(n, a - 1, r);
}
function Gh(t) {
  return t ? { name: gi.format(nl(t)), year: t.slice(0, 4) } : { name: "No date", year: "" };
}
function Xh(t, n) {
  if (!t) return { month: "No date", year: "", date: "", weekday: "" };
  const a = nl(t);
  return {
    month: gi.format(a),
    year: n ? t.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Qu.format(a)
  };
}
function Vh(t, n, a) {
  if (!t) return [["No date", ""]];
  const r = nl(t), s = t.slice(0, 4), o = Kh.format(r), l = Qu.format(r);
  return n && a >= 164 ? [[(a >= 202 ? Wh : gi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, n ? s : l]];
}
const pi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], $u = "photos.days";
function Jh() {
  const t = localStorage.getItem($u);
  return pi.some(({ value: n }) => n === t) ? t : "above";
}
function Zh(t) {
  return localStorage.setItem($u, t), t;
}
async function er(t, n) {
  let a;
  try {
    a = await fetch(`/api/import${t}`, n === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(n)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const Qi = 2e3, ha = {
  status: () => er(""),
  drives: () => er("/drives"),
  shots: () => er("/shots"),
  pick: () => er("/pick", {}),
  scan: (t) => er("/scan", t === void 0 ? {} : { source: t }),
  add: () => er("/add", {}),
  stop: () => er("/stop", {}),
  drop: () => er("/drop", {}),
  choose: async (t, n) => {
    for (let a = 0; a < n.length; a += Qi)
      await er("/choose", { [t]: n.slice(a, a + Qi) });
  }
}, Bl = (t) => `/api/import/t/${t.s}.webp`, Qh = (t) => `/api/import/p/${t.s}.webp`, $h = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Bo = (t) => $h[t.hint], ed = (t) => t.t && t.sure ? t.t.slice(0, 10) : "", Hl = (t) => t ? ir(t) : "No reliable date";
function ev(t) {
  if (t == null) return "";
  if (t < 60) return "less than a minute left";
  const n = Math.round(t / 60);
  return n < 60 ? `about ${n} min left` : `about ${Math.floor(n / 60)} h ${n % 60} min left`;
}
function al(t, n = 46) {
  if (t.length <= n) return t;
  const a = t.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= n; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ql = (t, n, a = n + "s") => `${wt(t)} ${t === 1 ? n : a}`, Yl = (t, n) => [t && ql(t, "photo"), n && ql(n, "video")].filter(Boolean).join(" and "), Ul = "http://www.w3.org/2000/svg", Kr = {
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
}, or = {
  ...Kr,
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
}, tv = [
  { dark: "tint", light: "tintLight", base: Kr },
  { dark: "sheet", light: "sheetLight", base: or },
  { dark: "control", light: "controlLight", base: or },
  { dark: "ink", light: "inkLight", base: or },
  { dark: "tally", light: "tallyLight", base: or },
  { dark: "tallyInk", light: "tallyInkLight", base: or }
], Wl = /* @__PURE__ */ new Set();
let ga = { ...or };
function nv() {
  return ga;
}
function fl(t) {
  ga = sv(t), mi();
  for (const n of Wl) n(ga);
  return ga;
}
function av(t) {
  return Wl.add(t), () => Wl.delete(t);
}
function Js(t, n) {
  const a = typeof t == "number" ? t : Number.parseFloat(t);
  return Number.isFinite(a) ? a : n;
}
function rv(t, n) {
  return !t || typeof t != "object" ? { ...n } : {
    r: Ln(Js(t.r, n.r), 0, 255),
    g: Ln(Js(t.g, n.g), 0, 255),
    b: Ln(Js(t.b, n.b), 0, 255),
    a: Ln(Js(t.a, n.a), 0, 1)
  };
}
function sv(t) {
  const n = t && typeof t == "object" ? t : {}, a = {};
  for (const [r, s] of Object.entries(or))
    typeof s == "boolean" ? a[r] = n[r] === void 0 ? s : !!n[r] : typeof s == "object" ? a[r] = rv(n[r], s) : a[r] = Js(n[r], s);
  return a;
}
function da({ r: t, g: n, b: a, a: r }) {
  return `rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(a)}, ${mn(r, 3)})`;
}
function mn(t, n = 2) {
  const a = 10 ** n;
  return Math.round(t * a) / a;
}
function $i(t, n) {
  const a = 0.4 + Ln(t, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Ln(n, 0, 100) / 100) };
}
function ec(t, n) {
  const a = (t - Math.PI / 4 + n.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Ln(n.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(n.glareFactor, 0) / 100;
  return Ln(o ** (0.1 + Ln(n.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const ov = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function lv(t, n, a) {
  const r = Ln(a.shapeRoundness, 2, 7), s = t / 2, o = n / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let m = 0; m <= u; m++) {
    const x = m / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const p = [], h = (m, x, b, g) => {
    let k = Math.atan2(m, -x);
    k < 0 && (k += Math.PI * 2);
    let M = Math.atan2(g, b);
    M < 0 && (M += Math.PI * 2);
    const P = mn(ec(M, a), 3);
    p.push(`rgba(255, 255, 255, ${P}) ${mn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [m, x, b] of ov)
    for (let g = 0; g <= u; g++) {
      const [k, M] = d[b ? u - g : g];
      h(m * (i + k), x * (c + M), m * k ** (r - 1), -x * M ** (r - 1));
    }
  return p.push(`rgba(255, 255, 255, ${mn(ec(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function mi() {
  const t = ga, n = document.documentElement.style, a = $i(t.refFresnelRange, t.refFresnelHardness), r = $i(t.glareRange, t.glareHardness);
  n.setProperty("--glass-blur", `${mn(t.blurRadius)}px`), n.setProperty("--glass-saturate", `${mn(Math.max(t.saturation, 0))}%`), n.setProperty("--glass-tint-dark", da(t.tint)), n.setProperty("--glass-tint-light", da(t.tintLight)), n.setProperty("--glass-tint-sheet-dark", da(t.sheet)), n.setProperty("--glass-tint-sheet-light", da(t.sheetLight)), n.setProperty("--glass-ctl-dark", da(t.control)), n.setProperty("--glass-ctl-light", da(t.controlLight)), n.setProperty("--glass-text-dark", da(t.ink)), n.setProperty("--glass-text-light", da(t.inkLight)), n.setProperty("--glass-tint-tally-dark", da(t.tally)), n.setProperty("--glass-tint-tally-light", da(t.tallyLight)), n.setProperty("--glass-text-tally-dark", da(t.tallyInk)), n.setProperty("--glass-text-tally-light", da(t.tallyInkLight)), n.setProperty("--glass-tally-h", `${mn(Math.max(t.tallyHeight, 0))}px`), n.setProperty("--header-top", `${mn(Math.max(t.headerTop, 0))}px`), n.setProperty("--header-side", `${mn(Math.max(t.headerSide, 0))}px`), n.setProperty("--page-top", `${mn(Math.max(t.pageTop, 0))}px`), n.setProperty(
    "--glass-shadow-geometry",
    `${mn(t.shadowX)}px ${mn(-t.shadowY)}px ${mn(t.shadowExpand)}px`
  ), n.setProperty(
    "--glass-shadow-alpha",
    String(mn(Ln(t.shadowFactor, 0, 100) / 100, 3))
  ), n.setProperty("--glass-radius", `${mn(t.shapeRadius, 1)}px`), n.setProperty("--glass-roundness", String(mn(Math.log2(Ln(t.shapeRoundness, 2, 7)), 3))), n.setProperty("--glass-fresnel-w", `${mn(a.width)}px`), n.setProperty("--glass-fresnel-blur", `${mn(a.blur)}px`), n.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${mn(Ln(t.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), n.setProperty("--glass-glare-w", `${mn(r.width)}px`), n.setProperty("--glass-glare-blur", `${mn(r.blur)}px`);
}
function Ln(t, n, a) {
  return t < n ? n : t > a ? a : t;
}
function iv(t, n, a, r, s, o) {
  const l = Math.abs(t) - a + s, i = Math.abs(n) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const cv = 0.75;
function uv(t, n, a) {
  const r = t / 2, s = n / 2, o = Ln(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(t, n) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(t, n) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, m) => iv(h - r, m - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const m = 1 - h / d, x = Math.asin(Ln(m * m, 0, 1)), b = Math.asin(Ln(Math.sin(x) / c, 0, 1));
    p[h] = Math.tan(x - b) * i;
  }
  return (h, m) => {
    const x = Math.max(-u(h, m), cv);
    if (x >= i) return null;
    const b = p[Math.round(x / i * d)];
    if (b === 0) return null;
    const g = 0.75, k = u(h + g, m) - u(h - g, m), M = u(h, m + g) - u(h, m - g), P = Math.hypot(k, M);
    if (P === 0) return null;
    const L = -b / P;
    return { dx: k * L, dy: M * L };
  };
}
function dv(t, n, a, r) {
  const s = Math.round(t * a), o = Math.round(n * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, p = new Float32Array(d), h = new Float32Array(d);
  let m = 0;
  for (let b = 0; b < o; b++)
    for (let g = 0; g < s; g++) {
      const k = r((g + 0.5) / a, (b + 0.5) / a);
      if (!k) continue;
      const M = b * s + g;
      p[M] = k.dx, h[M] = k.dy;
      const P = Math.hypot(k.dx, k.dy);
      P > m && (m = P);
    }
  const x = m > 0 ? 127 / m : 0;
  for (let b = 0; b < d; b++) {
    const g = b * 4;
    u[g] = 128 + Ln(Math.round(p[b] * x), -127, 127), u[g + 1] = 128 + Ln(Math.round(h[b] * x), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const hl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function vl(t, n, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${mn(t, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${n}" result="${a}"/>`;
}
const fv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let us = null, hv = 0;
function vv() {
  if (us) return us;
  const t = document.createElementNS(Ul, "svg");
  return t.setAttribute("aria-hidden", "true"), t.setAttribute("width", "0"), t.setAttribute("height", "0"), t.classList.add("glass-defs"), us = document.createElementNS(Ul, "defs"), t.appendChild(us), document.body.appendChild(t), us.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${fv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, us;
}
function yn(t) {
  const n = `glass-refract-${++hv}`, a = document.createElementNS(Ul, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), vv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const p = matchMedia("(pointer: coarse)").matches;
  function h() {
    t.style.setProperty("--glass-pre", ga.blurEdge ? "" : d), t.style.setProperty("--glass-post", ga.blurEdge ? d : "");
  }
  function m() {
    const I = getComputedStyle(t), A = I.borderTopLeftRadius, O = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...ga,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : ga.shapeRadius,
      shapeRoundness: O ? 2 ** O : ga.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || t.style.setProperty("--glass-glare", lv(r, s, m()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = m(), A = dv(r, s, o, uv(r, s, I)), O = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + vl(A.scale * (1 + O), hl[0], "r") + vl(A.scale, hl[1], "g") + vl(A.scale * (1 - O), hl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${n}-${++l}`, d = `url(#${a.id})`, h();
    const B = getComputedStyle(t).backdropFilter.includes("url(");
    B || (d = "", h()), t.classList.toggle("bends", B), u = c.map((D) => ga[D]).join(" ");
  }
  function g() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const k = new ResizeObserver(([I]) => {
    const A = I.borderBoxSize?.[0], O = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    O.w === r && O.h === s || (r = O.w, s = O.h, x(), g());
  });
  k.observe(t);
  let M = null;
  function P() {
    M?.removeEventListener("change", P), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", P), g();
  }
  P();
  const L = av(() => {
    x(), c.map((I) => ga[I]).join(" ") !== u ? g() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), L(), k.disconnect(), M.removeEventListener("change", P), a.remove(), t.classList.remove("bends"), t.style.removeProperty("--glass-pre"), t.style.removeProperty("--glass-post"), t.style.removeProperty("--glass-glare");
    }
  };
}
var gv = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), pv = /* @__PURE__ */ E("<section><!> <!></section>");
function _i(t, n) {
  let a = re(n, "title", 3, ""), r = re(n, "middle", 3, !1);
  var s = pv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = gv(), p = f(d);
      F(() => j(p, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  vo(c, () => n.children), wn(s, (u) => yn?.(u)), F(() => o = Ve(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(t, s);
}
var mv = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), _v = /* @__PURE__ */ Hn('<path d="m15 25 6.5 6.5L34 18"></path>'), bv = /* @__PURE__ */ Hn('<path d="M24 14v13M24 33.5v.1"></path>'), wv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), yv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), xv = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), kv = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), Sv = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Mv = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Ev = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Tv(t, n) {
  Lt(n, !0);
  const a = (i) => {
    var c = mv(), u = f(c);
    F(
      (d) => {
        fe(c, "title", n.batch.source), j(u, d);
      },
      [() => al(n.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ Y(() => n.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
    [
      "Added",
      Yl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && qn(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && wt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && wt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && wt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && wt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && wt(e(s))
    ]
  ].filter((i) => i[1]));
  _i(t, {
    middle: !0,
    children: (i, c) => {
      var u = Ev(), d = Qe(u);
      let p;
      var h = v(f(d));
      {
        var m = (B) => {
          var D = _v();
          y(B, D);
        }, x = (B) => {
          var D = bv();
          y(B, D);
        };
        G(h, (B) => {
          e(r).complete ? B(m) : B(x, -1);
        });
      }
      var b = v(d, 2);
      {
        var g = (B) => {
          var D = wv(), S = v(Qe(D), 2), R = v(f(S));
          a(R), y(B, D);
        }, k = (B) => {
          var D = yv(), S = v(Qe(D), 2), R = f(S);
          a(R), y(B, D);
        }, M = (B) => {
          var D = Sv(), S = v(Qe(D), 2), R = f(S), N = v(R);
          a(N);
          var q = v(N), W = v(S, 2), ce = f(W);
          St(ce, 17, () => e(r).problems, (ue) => ue.name + ue.why, (ue, ge) => {
            var U = xv(), X = f(U), ae = f(X), ne = v(X, 2), Ee = f(ne);
            F(() => {
              j(ae, e(ge).name), j(Ee, e(ge).why);
            }), y(ue, U);
          });
          var te = v(ce, 2);
          {
            var $ = (ue) => {
              var ge = kv(), U = f(ge);
              F((X) => j(U, `and ${X ?? ""} more`), [
                () => wt(e(r).problem_count - e(r).problems.length)
              ]), y(ue, ge);
            };
            G(te, (ue) => {
              e(r).problem_count > e(r).problems.length && ue($);
            });
          }
          F(
            (ue) => {
              j(R, `${ue ?? ""} in `), j(q, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ql(e(r).problem_count, "file")]
          ), y(B, D);
        };
        G(b, (B) => {
          e(r).complete ? B(g) : e(r).checked ? B(M, -1) : B(k, 1);
        });
      }
      var P = v(b, 2);
      St(P, 21, () => e(l), ([B, D]) => B, (B, D) => {
        var S = /* @__PURE__ */ Y(() => Jr(e(D), 2));
        let R = () => e(S)[0], N = () => e(S)[1];
        var q = Mv(), W = f(q), ce = f(W), te = v(W), $ = f(te);
        F(() => {
          j(ce, R()), j($, N());
        }), y(B, q);
      });
      var L = v(P, 2), I = f(L), A = v(I, 2), O = f(A);
      F(() => {
        p = Ve(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), j(O, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), J("click", I, function(...B) {
        n.onread?.apply(this, B);
      }), J("click", A, () => {
        n.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Ct();
}
Ft(["click"]);
function oo(t) {
  const { CloseWatcher: n } = (
    /** @type {any} */
    globalThis
  );
  if (!n || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new n();
  return a.onclose = t, () => a.destroy();
}
const Av = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function bi(t) {
  const n = (
    /** @type {HTMLElement} */
    t.target
  ), a = (
    /** @type {HTMLElement} */
    t.currentTarget
  );
  if (n instanceof HTMLInputElement && t.key !== "ArrowDown") return;
  const s = n.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = qs(s), l = o.indexOf(n);
  let i;
  if (t.key === "Home") i = o[0];
  else if (t.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Av[t.key] ?? [];
    if (!c) return;
    const d = n.closest("[data-row]");
    if (d && c === "x") i = qs(d)[qs(d).indexOf(n) + u];
    else if (d) {
      const p = qs(d);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...a.querySelectorAll("[data-col]")], h = p[p.indexOf(s) + u], m = h ? qs(h) : [];
      i = m.find((x) => x.dataset.current === "true") ?? m[0];
    }
  }
  t.preventDefault(), i?.focus();
}
function qs(t) {
  return [...t.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ho(t, { duration: n = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function qo(t, { duration: n = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : n,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Rv = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Pv = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function wi(t, n) {
  Lt(n, !0);
  let a = re(n, "items", 19, () => []), r = re(n, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  Rt(() => {
    _(o, Math.max(8, Math.min(n.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(n.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), vn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), vn(() => oo(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Pv();
  Pt("pointerdown", ln, (d) => e(s) && !e(s).contains(d.target) && r()()), Pt("scroll", ln, () => r()()), Pt("blur", ln, () => r()()), Pt("keydown", ln, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  St(c, 21, a, (d) => d.label, (d, p) => {
    var h = Rv(), m = f(h), x = f(m);
    F(() => j(x, e(p).label)), J("click", h, () => i(e(p))), y(d, h);
  }), Bn(c, (d) => _(s, d), () => e(s)), wn(c, (d) => yn?.(d)), F(() => u = Yt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", c, function(...d) {
    bi?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), Pa(1, c, () => Ho, () => ({ duration: 140 })), Pa(2, c, () => Ho, () => ({ duration: 90 })), y(t, c), Ct();
}
Ft(["keydown", "contextmenu", "click"]);
var zv = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), Ov = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function gl(t, n) {
  Lt(n, !0);
  let a = re(n, "no", 3, "Keep reviewing"), r = re(n, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  Rt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Ov(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  vo(u, () => n.children);
  var d = v(u, 2), p = f(d);
  {
    var h = (g) => {
      var k = zv(), M = f(k);
      F(() => j(M, a())), J("click", k, function(...P) {
        n.onno?.apply(this, P);
      }), y(g, k);
    };
    G(p, (g) => {
      a() && g(h);
    });
  }
  var m = v(p, 2);
  let x;
  var b = f(m);
  wn(o, (g) => yn?.(g)), Bn(o, (g) => _(s, g), () => e(s)), F(() => {
    fe(o, "aria-label", n.title), j(c, n.title), x = Ve(m, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), j(b, n.yes);
  }), Pt("cancel", o, (g) => {
    g.preventDefault(), n.onno();
  }), J("click", o, (g) => g.target === e(s) && n.onno()), J("keydown", o, (g) => g.stopPropagation()), J("click", m, function(...g) {
    n.onyes?.apply(this, g);
  }), y(t, o), Ct();
}
Ft(["click", "keydown"]);
const Hr = 236, Lv = 300, bs = 6, Ro = 8, Kl = 12, Cv = 42, tc = 58, td = (t) => t.w && t.h ? Math.min(Math.max(t.w / t.h, 0.5), 2.4) : 1;
function nd(t) {
  const n = /* @__PURE__ */ new Map();
  return t.forEach((a, r) => {
    n.has(a.g) || n.set(a.g, { g: a.g, day: ed(a), items: [], twins: [] });
    const s = n.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...n.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Nv(t, n) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = nc(a, s, r, n)), s = [];
  }, l = nd(t);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    a.push({ day: i, top: r, height: tc, indices: u }), r += tc;
    for (const d of c) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (qr([p], n) < Hr * 0.8) {
        o();
        const x = [[]];
        for (const g of d.items)
          qr([{ unit: d, items: x.at(-1) }], n) <= Hr && x.push([]), x.at(-1).push(g);
        const b = qr([{ unit: d, items: x[0] }], n);
        x.forEach((g, k) => {
          const M = k === x.length - 1;
          r = nc(a, [{ unit: d, items: g, first: !k, last: M }], r, n, b);
        });
        continue;
      }
      const h = qr(s, n), m = qr([...s, p], n);
      s.length && m < Hr && Hr / m > h / Hr && o(), s.push(p), qr(s, n) <= Hr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const xs = (t) => t.unit.items.length > 1;
function ad(t, n) {
  return xs(t) || xs(n) ? Kl : bs;
}
function qr(t, n) {
  let a = n, r = 0;
  return t.forEach((s, o) => {
    a -= bs * (s.items.length - 1) + (xs(s) ? Ro * 2 : 0), o && (a -= ad(t[o - 1], s));
    for (const l of s.items) r += td(l);
  }), r ? a / r : 1 / 0;
}
function nc(t, n, a, r, s = 0) {
  const o = qr(n, r), l = s ? Math.min(o, s) : o <= Lv ? o : Hr, i = Math.round(l), c = n.some(xs), { first: u, last: d } = n[0], p = c && u ? Cv : 0, h = d ? Ro : bs;
  c && t.at(-1)?.panels?.length === 0 && (a += Kl - bs);
  const m = [], x = [];
  let b = 0;
  n.forEach((k, M) => {
    M && (b += ad(n[M - 1], k));
    const P = Math.round(b);
    if (xs(k) && (b += Ro), k.items.forEach((L, I) => {
      I && (b += bs);
      const A = Math.round(b);
      b += td(L) * l, m.push({ index: L.index, twin: L.twin, x: A, y: p, w: Math.round(b) - A, h: i });
    }), xs(k)) {
      b += Ro;
      const { g: L, size: I } = k.unit, A = s ? r : Math.round(b) - P;
      x.push({ g: L, size: I, x: P, w: A, h: p + i + h, label: u, last: d });
    }
  });
  const g = p + i + (c ? h : 0);
  return t.push({ top: a, height: g, tiles: m, panels: x }), a + g + (c ? d ? Kl : 0 : bs);
}
function Iv(t, n, a) {
  const r = t.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === n));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === n) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? n;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return n;
  const l = r[s].find((c) => c.index === n), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Dv(t, n, a) {
  let r = n;
  for (; t[r]?.g === t[n].g; ) r += a;
  if (!t[r]) return n;
  for (; a < 0 && t[r - 1]?.g === t[r].g; ) r -= 1;
  return r;
}
function pl(t) {
  return t.reduce((n, a) => (a.score ?? -1e9) > (n.score ?? -1e9) ? a : n);
}
const Po = {
  all: { label: "All", has: (t) => !t.old },
  alike: { label: "Look-alikes", has: (t, n) => !t.old && (n.get(t.g).length > 1 || t.twin) },
  check: { label: "Worth a check", has: (t) => !t.old && t.hint },
  discarded: { label: "Discarded", has: (t, n, a) => !t.old && !a[t.s] },
  old: { label: "Turned down before", has: (t) => t.old }
};
function rd(t) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t)
    n.has(a.g) ? n.get(a.g).push(a) : n.set(a.g, [a]);
  return n;
}
const Fv = (t) => t.map((n) => n.old ? { ...n, g: `old ${n.g}` } : n);
function ac(t, n, a, r = rd(n)) {
  const s = n.filter((l) => Po[t].has(l, r, a)), o = nd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function jv(t) {
  try {
    const n = atob(t), a = n.charCodeAt(0) | n.charCodeAt(1) << 8 | n.charCodeAt(2) << 16;
    if (n.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function yi(t) {
  try {
    const n = Uint8Array.from(atob(t), (N) => N.charCodeAt(0)), a = n[0] | n[1] << 8 | n[2] << 16, r = n[3] | n[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, h = Math.max(3, p ? c ? 5 : 7 : r & 7), m = Math.max(3, p ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, b = 0;
    const g = (N, q, W) => {
      const ce = [];
      for (let te = 0; te < q; te++)
        for (let $ = te ? 0 : 1; $ * q < N * (q - te); $++) {
          const ue = n[x + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ce.push((ue / 7.5 - 1) * W);
        }
      return ce;
    }, k = g(h, m, i), M = g(3, 3, u * 1.25), P = g(3, 3, d * 1.25), L = h / m, I = Math.max(1, Math.round(L > 1 ? 32 : 32 * L)), A = Math.max(1, Math.round(L > 1 ? 32 / L : 32)), O = document.createElement("canvas");
    O.width = I, O.height = A;
    const B = O.getContext("2d", { willReadFrequently: !0 }), D = B.createImageData(I, A), S = [], R = [];
    for (let N = 0, q = 0; N < A; N++)
      for (let W = 0; W < I; W++, q += 4) {
        let ce = s, te = o, $ = l;
        for (let X = 0; X < h; X++) S[X] = Math.cos(Math.PI / I * (W + 0.5) * X);
        for (let X = 0; X < m; X++) R[X] = Math.cos(Math.PI / A * (N + 0.5) * X);
        for (let X = 0, ae = 0; X < m; X++)
          for (let ne = X ? 0 : 1; ne * m < h * (m - X); ne++, ae++)
            ce += k[ae] * S[ne] * R[X] * 2;
        for (let X = 0, ae = 0; X < 3; X++)
          for (let ne = X ? 0 : 1; ne < 3 - X; ne++, ae++) {
            const Ee = S[ne] * R[X] * 2;
            te += M[ae] * Ee, $ += P[ae] * Ee;
          }
        const ue = ce - 2 / 3 * te, ge = (3 * ce - ue + $) / 2, U = ge - $;
        D.data[q] = Math.max(0, Math.min(255, Math.round(255 * ge))), D.data[q + 1] = Math.max(0, Math.min(255, Math.round(255 * U))), D.data[q + 2] = Math.max(0, Math.min(255, Math.round(255 * ue))), D.data[q + 3] = 255;
      }
    return B.putImageData(D, 0, 0), O.toDataURL();
  } catch {
    return null;
  }
}
var Bv = /* @__PURE__ */ E("<span> </span>"), Hv = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), qv = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Yv(t, n) {
  Lt(n, !0);
  const a = /* @__PURE__ */ Y(() => [
    n.best && "Best",
    Bo(n.shot),
    n.shot.k === "video" && "Video",
    n.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = qv();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  St(c, 20, () => e(a), (m) => m, (m, x) => {
    var b = Bv();
    let g;
    var k = f(b);
    F(
      (M) => {
        g = Ve(b, 1, "svelte-1q5l86f", null, g, M), j(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Bo(n.shot) })
      ]
    ), y(m, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var p = (m) => {
      var x = un("Discard");
      y(m, x);
    }, h = (m) => {
      var x = Hv(), b = Qe(x), g = f(b);
      F(() => j(g, n.shot.old ? "Turned down before" : "Discarded")), y(m, x);
    };
    G(d, (m) => {
      n.kept ? m(p) : m(h, -1);
    });
  }
  F(
    (m, x) => {
      s = Ve(r, 1, "shot svelte-1q5l86f", null, s, { out: !n.kept, focused: n.focused }), fe(r, "data-shot", n.shot.s), fe(r, "data-at", n.box.index), o = Yt(r, "", o, m), fe(l, "aria-label", n.shot.files[0]), fe(i, "src", x), fe(u, "title", n.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${n.box.x ?? ""}px`,
        top: `${n.box.y ?? ""}px`,
        width: `${n.box.w ?? ""}px`,
        height: `${n.box.h ?? ""}px`,
        "background-image": n.shot.th ? `url(${yi(n.shot.th)})` : null
      }),
      () => Bl(n.shot)
    ]
  ), J("contextmenu", r, function(...m) {
    n.onmenu?.apply(this, m);
  }), J("click", l, function(...m) {
    n.onopen?.apply(this, m);
  }), J("click", u, function(...m) {
    n.onflip?.apply(this, m);
  }), y(t, r), Ct();
}
Ft(["contextmenu", "click"]);
const sd = "photos.theme", od = "dark", Uv = { dark: "#000000", light: "#ffffff" };
function ld(t) {
  return document.documentElement.dataset.theme = t, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Uv[t]), t;
}
function xi() {
  return document.documentElement.dataset.theme === "light" ? "light" : od;
}
function Wv() {
  const t = localStorage.getItem(sd);
  return ld(t === "dark" || t === "light" ? t : od);
}
function ki(t) {
  return localStorage.setItem(sd, t), ld(t);
}
var Kv = /* @__PURE__ */ Hn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Gv = /* @__PURE__ */ Hn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Xv = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Gl(t, n) {
  Lt(n, !0);
  let a = /* @__PURE__ */ V(qt(xi()));
  const r = /* @__PURE__ */ Y(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Xv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Kv();
      y(u, d);
    }, c = (u) => {
      var d = Gv();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  F(() => {
    fe(s, "title", e(r)), fe(s, "aria-label", e(r));
  }), J("click", s, () => _(a, ki(e(a) === "dark" ? "light" : "dark"), !0)), y(t, s), Ct();
}
Ft(["click"]);
var Vv = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), Jv = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function rl(t, n) {
  Lt(n, !0);
  let a = re(n, "title", 3, "Add photos"), r = re(n, "children", 3, void 0), s = re(n, "wide", 3, !1), o = re(n, "height", 15, 0);
  var l = Jv();
  let i;
  var c = f(l), u = f(c), d = f(u), p = v(u, 2), h = f(p);
  {
    var m = (k) => {
      var M = Qn(), P = Qe(M);
      vo(P, r), y(k, M);
    }, x = (k) => {
      var M = Vv(), P = f(M);
      F(() => j(P, a())), y(k, M);
    };
    G(h, (k) => {
      r() ? k(m) : k(x, -1);
    });
  }
  var b = v(p, 2), g = f(b);
  Gl(g, {}), wn(c, (k) => yn?.(k)), Cs(() => Rr(c, "clientHeight", o)), F(() => i = Ve(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), J("click", d, () => location.assign("/")), y(t, l), Ct();
}
Ft(["click"]);
var Zv = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), Qv = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), $v = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), eg = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), tg = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), ng = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), ag = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), rg = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), sg = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function og(t, n) {
  Lt(n, !0);
  const a = 15, r = /* @__PURE__ */ Y(() => n.members[n.index]), s = /* @__PURE__ */ Y(() => e(r).twin ?? n.group.find((le) => le.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const le = n.members.findIndex((Te) => Te.g === e(r).g), _e = n.members.filter((Te) => Te.g === e(r).g).length, Xe = _e > a ? n.index : le + Math.floor((_e - 1) / 2), tt = Math.max(0, Math.min(Xe - Math.floor(a / 2), n.members.length - a));
    return n.members.slice(tt, tt + a).map((Te, Me) => ({ item: Te, at: tt + Me }));
  }), l = /* @__PURE__ */ Y(() => n.members.map((le, _e) => ({ item: le, at: _e })).filter(({ item: le, at: _e }) => Math.abs(_e - n.index) < 2 || le.g === e(r).g && Math.abs(_e - n.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(le) {
    if (!le.w || !le.h) return { w: e(i), h: e(c) };
    const _e = Math.min(e(i) / le.w, e(c) / le.h);
    return { w: Math.round(le.w * _e), h: Math.round(le.h * _e) };
  }
  let d = /* @__PURE__ */ V(null);
  Rt(() => {
    e(d).showModal(), e(d).focus();
  });
  let p = /* @__PURE__ */ V(null);
  Rt(() => {
    n.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = sg(), m = f(h), x = f(m), b = f(x), g = v(x, 2), k = f(g), M = v(g, 2);
  {
    var P = (le) => {
      var _e = Zv(), Xe = f(_e);
      F((tt) => j(Xe, tt), [() => Bo(e(r))]), y(le, _e);
    }, L = /* @__PURE__ */ Y(() => Bo(e(r)));
    G(M, (le) => {
      e(L) && le(P);
    });
  }
  var I = v(M, 4), A = f(I), O = v(I, 2);
  wn(O, (le) => yn?.(le));
  var B = v(m, 2), D = f(B);
  wn(D, (le) => yn?.(le));
  var S = v(D, 2);
  let R;
  var N = f(S);
  St(N, 21, () => e(l), ({ item: le, at: _e }) => le.s, (le, _e) => {
    let Xe = () => e(_e).item, tt = () => e(_e).at;
    const Te = /* @__PURE__ */ Y(() => u(Xe()));
    var Me = Qv();
    let Je, Ge;
    F(
      (it, lt) => {
        fe(Me, "src", it), Je = Ve(Me, 1, "svelte-nogjv9", null, Je, { now: tt() === n.index }), Ge = Yt(Me, "", Ge, lt);
      },
      [
        () => Qh(Xe()),
        () => ({
          width: `${e(Te).w ?? ""}px`,
          height: `${e(Te).h ?? ""}px`,
          "background-image": `url(${Bl(Xe()) ?? ""})`
        })
      ]
    ), y(le, Me);
  });
  var q = v(N, 2);
  {
    var W = (le) => {
      var _e = $v();
      y(le, _e);
    };
    G(q, (le) => {
      e(s) && le(W);
    });
  }
  var ce = v(S, 2);
  {
    var te = (le) => {
      const _e = /* @__PURE__ */ Y(() => u(e(s)));
      var Xe = eg(), tt = f(Xe), Te = f(tt);
      let Me;
      var Je = v(tt, 2), Ge = f(Je);
      F(
        (it) => {
          fe(Te, "src", `/d/${e(s).s ?? ""}.webp?now`), Me = Yt(Te, "", Me, {
            width: `${e(_e).w ?? ""}px`,
            height: `${e(_e).h ?? ""}px`
          }), j(Ge, `Already in your library${it ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Hl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(le, Xe);
    };
    G(ce, (le) => {
      e(s) && le(te);
    });
  }
  var $ = v(ce, 2);
  wn($, (le) => yn?.(le));
  var ue = v(B, 2), ge = f(ue);
  St(ge, 21, () => e(o), ({ item: le, at: _e }) => le.s, (le, _e) => {
    let Xe = () => e(_e).item, tt = () => e(_e).at;
    var Te = tg();
    let Me;
    var Je = f(Te);
    F(
      (Ge) => {
        Me = Ve(Te, 1, "small svelte-nogjv9", null, Me, {
          now: tt() === n.index,
          out: !n.kept[Xe().s],
          linked: tt() > 0 && n.members[tt() - 1].g === Xe().g
        }), fe(Te, "aria-label", Xe().files[0]), fe(Je, "src", Ge);
      },
      [() => Bl(Xe())]
    ), J("click", Te, () => n.ongo(tt() - n.index)), y(le, Te);
  }), Bn(ge, (le) => _(p, le), () => e(p));
  var U = v(ge, 2), X = f(U);
  {
    var ae = (le) => {
      var _e = ag(), Xe = f(_e);
      {
        var tt = (Me) => {
          var Je = ng(), Ge = v(Qe(Je));
          F(() => j(Ge, ` of ${n.group.length ?? ""}`)), y(Me, Je);
        }, Te = (Me) => {
          var Je = un();
          F((Ge) => j(Je, `${Ge ?? ""} of ${n.group.length ?? ""}`), [() => n.group.indexOf(e(r)) + 1]), y(Me, Je);
        };
        G(Xe, (Me) => {
          n.best ? Me(tt) : Me(Te, -1);
        });
      }
      y(le, _e);
    };
    G(X, (le) => {
      n.group.length > 1 && le(ae);
    });
  }
  var ne = v(X, 2);
  let Ee;
  var Ce = f(ne), se = v(ne, 2), ve = f(se), xe = v(ve), Ke = f(xe), me = v(se, 2);
  {
    var Pe = (le) => {
      var _e = rg();
      J("click", _e, function(...Xe) {
        n.onbest?.apply(this, Xe);
      }), y(le, _e);
    };
    G(me, (le) => {
      n.group.length > 1 && le(Pe);
    });
  }
  wn(U, (le) => yn?.(le)), Bn(h, (le) => _(d, le), () => e(d)), F(
    (le, _e, Xe, tt) => {
      fe(h, "aria-label", e(r).files[0]), j(b, le), j(k, `${_e ?? ""}${Xe ?? ""} · ${tt ?? ""}`), j(A, `${n.index + 1} of ${n.members.length ?? ""}`), D.disabled = n.index === 0, R = Ve(S, 1, "svelte-nogjv9", null, R, { out: !n.kept[e(r).s] }), $.disabled = n.index === n.members.length - 1, Ee = Ve(ne, 1, "state svelte-nogjv9", null, Ee, { gone: !n.kept[e(r).s] }), j(Ce, n.kept[e(r).s] ? "Keeping" : "Discarded"), j(ve, `${n.kept[e(r).s] ? "Discard" : "Keep"} `), j(Ke, n.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Hl(ed(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => qn(e(r).bytes)
    ]
  ), Pt("cancel", h, (le) => {
    le.preventDefault(), n.onclose();
  }), Pt("wheel", h, (le) => le.preventDefault()), J("click", O, function(...le) {
    n.onclose?.apply(this, le);
  }), J("click", D, () => n.ongo(-1)), Rr(N, "clientWidth", (le) => _(i, le)), Rr(N, "clientHeight", (le) => _(c, le)), J("click", $, () => n.ongo(1)), J("click", se, function(...le) {
    n.onflip?.apply(this, le);
  }), y(t, h), Ct();
}
Ft(["click"]);
var lg = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), ig = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), cg = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ug = /* @__PURE__ */ E("<div><!></div>"), dg = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), fg = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), hg = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), vg = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), gg = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), pg = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), rc = /* @__PURE__ */ E("<li> </li>"), mg = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), _g = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), bg = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), wg = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), yg = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), xg = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function kg(t, n) {
  Lt(n, !0);
  let a = re(n, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(qt({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ V(!1), x = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ V([]), g = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ V(0), M = /* @__PURE__ */ V(0), P = /* @__PURE__ */ V(800), L = /* @__PURE__ */ V(56);
  const I = /* @__PURE__ */ Y(() => rd(e(s))), A = /* @__PURE__ */ Y(() => new Set([...e(I).values()].filter((ee) => ee.length > 1).map((ee) => pl(ee).s))), O = /* @__PURE__ */ Y(() => Nv(e(u), e(k))), B = /* @__PURE__ */ Y(() => e(O).rows.filter((ee) => ee.top + ee.height > e(M) - r && ee.top < e(M) + e(P) + r)), D = /* @__PURE__ */ Y(() => {
    const ee = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ie of e(s))
      e(o)[ie.s] ? (ee.keeping += 1, ee.bytes += ie.bytes, ie.k === "video" && (ee.videos += 1)) : ie.old || (ee.discarding += 1);
    return ee;
  }), S = /* @__PURE__ */ Y(() => Yl(e(D).keeping - e(D).videos, e(D).videos)), R = /* @__PURE__ */ Y(() => Object.keys(Po).map((ee) => [
    ee,
    e(s).reduce((ie, Ie) => ie + (Po[ee].has(Ie, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      _(s, Fv((await ha.shots()).shots)), _(o, Object.fromEntries(e(s).map((ee) => [ee.s, ee.keep])), !0), e(l) ? _(u, ac(e(c), e(s), e(o))) : await te(W.view ?? e(c)), _(l, !0);
    } catch (ee) {
      _(i, ee.message, !0);
    }
  }
  const q = "photos.import.places";
  let W = {};
  const ce = () => {
    e(l) && (W = {
      ...W,
      of: n.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(q, JSON.stringify(W)));
  };
  vn(() => {
    const ee = JSON.parse(sessionStorage.getItem(q) ?? "{}");
    ee.of === n.batch.created_at && (W = ee), N();
  });
  async function te(ee) {
    ce();
    const ie = ee === e(c) && e(l) ? 0 : W[ee] ?? 0;
    _(c, ee, !0), _(u, ac(ee, e(s), e(o), e(I))), _(d, 0), _(p, h = !1, !0), await Ar(), scrollTo(0, ie);
  }
  let $ = Promise.resolve();
  function ue(ee) {
    for (const [ie, Ie] of ee) e(o)[ie] = Ie;
    $ = $.then(async () => {
      try {
        for (const ie of [!0, !1]) {
          const Ie = ee.filter((Fe) => Fe[1] === ie).map((Fe) => Fe[0]);
          Ie.length && await ha.choose(ie ? "keep" : "discard", Ie);
        }
        _(i, "");
      } catch (ie) {
        await N(), _(i, `That was not saved. ${ie.message}`);
      }
    });
  }
  function ge(ee) {
    const ie = ee.filter(([Ie, Fe]) => e(o)[Ie.s] !== Fe).map(([Ie, Fe]) => [Ie.s, Fe]);
    return ie.length ? (_(b, [
      ...e(b),
      ie.map(([Ie, Fe]) => [Ie, !Fe])
    ]), ue(ie), !0) : !1;
  }
  function U() {
    const ee = e(b).at(-1);
    if (!ee) return;
    _(b, e(b).slice(0, -1)), ue(ee);
    const ie = e(u).findIndex((Ie) => Ie.s === ee[0][0]);
    ie >= 0 && Ce(ie);
  }
  const X = (ee, ie) => ge(e(I).get(ee).map((Ie) => [Ie, ie]));
  function ae(ee) {
    const ie = pl(e(I).get(ee));
    ge(e(I).get(ee).map((Ie) => [Ie, Ie === ie])), e(m) && e(u).includes(ie) && Ce(e(u).indexOf(ie));
  }
  function ne(ee) {
    _(d, ee, !0), h = _(m, !0);
  }
  function Ee(ee) {
    const ie = [
      { label: "Open", run: () => ne(e(u).indexOf(ee)) },
      {
        label: e(o)[ee.s] ? "Discard" : "Keep",
        run: () => ge([[ee, !e(o)[ee.s]]])
      }
    ];
    return e(I).get(ee.g).length < 2 ? ie : [
      ...ie,
      {
        label: "Keep only the best alike",
        run: () => ae(ee.g)
      },
      { label: "Keep all alike", run: () => X(ee.g, !0) },
      { label: "Discard all alike", run: () => X(ee.g, !1) }
    ];
  }
  async function Ce(ee) {
    _(d, Math.min(Math.max(ee, 0), e(u).length - 1), !0), _(p, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ar();
    const ie = se(e(d));
    if (!ie) return;
    const Ie = e(L) + 30;
    ie.top < scrollY ? scrollTo({ top: ie.top - 12 }) : ie.top + ie.height + Ie > scrollY + innerHeight - 90 && scrollTo({ top: ie.top + ie.height + Ie - innerHeight + 90 });
  }
  const se = (ee) => e(O).rows.find((ie) => ie.tiles?.some((Ie) => Ie.index === ee));
  function ve() {
    const ee = se(e(d)), ie = ee && ee.top + e(L) + 30 - scrollY;
    return h && ee && ie + ee.height > e(L) && ie < innerHeight;
  }
  function xe(ee) {
    if (!ee.movementX && !ee.movementY) return;
    const ie = ee.target.closest("[data-shot]");
    ie && (_(d, Number(ie.dataset.at), !0), h = !0, _(p, !1));
  }
  function Ke(ee) {
    if (e(x) || e(g) || !e(u).length || ee.altKey || ee.metaKey) return;
    const ie = ee.key.length === 1 ? ee.key.toLowerCase() : ee.key, Ie = e(u)[e(d)];
    if (ee.ctrlKey) {
      if (ie !== "z") return;
      U();
    } else if (ie === "Escape") _(m, !1);
    else if (ie === "?") _(x, "keys");
    else if (ie === "u") U();
    else {
      if ((ie === "Enter" || ie === " ") && ee.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (me.has(ie)) {
        if (!e(m) && !ve()) Ce(le());
        else if (e(m) && (ie === "ArrowUp" || ie === "ArrowDown"))
          Ce(Dv(e(u), e(d), ie === "ArrowDown" ? 1 : -1));
        else if (ie.startsWith("Arrow")) Ce(Iv(e(O).rows, e(d), ie));
        else if (ie === "Enter" || ie === " ")
          _(m, !e(m)), _(p, !0);
        else if (ie === "a") X(Ie.g, !0);
        else if (ie === "b") ae(Ie.g);
        else if (ie === "k") ge([[Ie, !0]]);
        else if ((ie === "x" || ie === "Delete") && ee.shiftKey) X(Ie.g, !1);
        else if (ie === "x" || ie === "Delete") {
          const Fe = e(o)[Ie.s];
          ge([[Ie, !Fe]]), Fe && e(m) && Ce(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !ee.ctrlKey && ie.length === 1 && _(p, h, !0), ee.preventDefault();
  }
  const me = /* @__PURE__ */ new Set([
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
  function Pe(ee) {
    const ie = ee.filter((Ie) => e(u)[Ie].k === "video").length;
    return Yl(ee.length - ie, ie);
  }
  function le() {
    return e(O).rows.find((ie) => ie.tiles?.some((Ie) => Ie.index !== void 0) && ie.top >= scrollY)?.tiles.find((ie) => ie.index !== void 0).index ?? 0;
  }
  function _e(ee) {
    const ie = e(I).get(ee.g), Ie = ie.filter((vt) => e(o)[vt.s]), Fe = ee.size < ie.length ? `${ee.size} of ${ie.length} alike` : `${ie.length} alike`;
    return {
      several: ie.length > 1,
      says: ie.length > 1 ? Fe : "Like one you have",
      twin: ie.length > 1 && ie.some((vt) => vt.twin) ? "and like one you have" : "",
      keeping: Ie.length < ie.length ? `keeping ${Ie.length ? wt(Ie.length) : "none"}` : "",
      best: Ie.length === 1 && Ie[0] === pl(ie),
      all: Ie.length === ie.length,
      none: !Ie.length
    };
  }
  var Xe = xg();
  Pt("keydown", ln, Ke), Pt("pagehide", ln, ce);
  var tt = Qe(Xe);
  rl(tt, {
    wide: !0,
    get height() {
      return e(L);
    },
    set height(ee) {
      _(L, ee, !0);
    },
    children: (ee, ie) => {
      var Ie = Qn(), Fe = Qe(Ie);
      St(Fe, 17, () => e(R), ([vt, mt]) => vt, (vt, mt) => {
        var je = /* @__PURE__ */ Y(() => Jr(e(mt), 2));
        let Oe = () => e(je)[0], dt = () => e(je)[1];
        var bt = Qn(), At = Qe(bt);
        {
          var ft = (K) => {
            var we = lg();
            let Be;
            var pe = f(we), Le = v(pe), et = f(Le);
            F(
              (oe) => {
                Be = Ve(we, 1, "menu", null, Be, { on: e(c) === Oe() }), fe(we, "aria-pressed", e(c) === Oe()), j(pe, `${Po[Oe()].label ?? ""} `), j(et, oe);
              },
              [() => wt(dt())]
            ), J("click", we, () => te(Oe())), y(K, we);
          };
          G(At, (K) => {
            (dt() || Oe() === "all" || Oe() === e(c)) && K(ft);
          });
        }
        y(vt, bt);
      }), y(ee, Ie);
    },
    $$slots: { default: !0 }
  });
  var Te = v(tt, 2);
  let Me;
  var Je = f(Te);
  let Ge;
  St(Je, 21, () => e(B), (ee) => ee.top, (ee, ie) => {
    var Ie = Qn(), Fe = Qe(Ie);
    {
      var vt = (je) => {
        var Oe = fg();
        let dt;
        var bt = f(Oe);
        St(bt, 17, () => e(ie).panels, (ft) => ft.x, (ft, K) => {
          var we = ug();
          let Be, pe;
          var Le = f(we);
          {
            var et = (oe) => {
              const ke = /* @__PURE__ */ Y(() => _e(e(K)));
              var Ue = cg(), De = Qe(Ue), Ze = f(De), ht = f(Ze), ut = v(Ze, 2);
              {
                var yt = (pt) => {
                  var xt = un();
                  F((Mt) => j(xt, Mt), [
                    () => [e(ke).twin, e(ke).keeping].filter(Boolean).join(", ")
                  ]), y(pt, xt);
                };
                G(ut, (pt) => {
                  e(K).w > 480 && pt(yt);
                });
              }
              var gt = v(De, 2);
              {
                var ot = (pt) => {
                  var xt = ig(), Mt = Qe(xt), jt = v(Mt, 2), Bt = v(jt, 2);
                  F(() => {
                    Mt.disabled = e(ke).best, jt.disabled = e(ke).all, Bt.disabled = e(ke).none;
                  }), J("click", Mt, () => ae(e(K).g)), J("click", jt, () => X(e(K).g, !0)), J("click", Bt, () => X(e(K).g, !1)), y(pt, xt);
                };
                G(gt, (pt) => {
                  e(ke).several && pt(ot);
                });
              }
              F(() => j(ht, e(ke).says)), y(oe, Ue);
            };
            G(Le, (oe) => {
              e(K).label && oe(et);
            });
          }
          F(() => {
            Be = Ve(we, 1, "panel svelte-1bn1j5r", null, Be, { first: e(K).label, last: e(K).last }), pe = Yt(we, "", pe, {
              left: `${e(K).x ?? ""}px`,
              width: `${e(K).w ?? ""}px`,
              height: `${e(K).h ?? ""}px`
            });
          }), y(ft, we);
        });
        var At = v(bt, 2);
        St(At, 17, () => e(ie).tiles, (ft) => ft.twin ? `twin ${ft.x}` : e(u)[ft.index].s, (ft, K) => {
          var we = Qn(), Be = Qe(we);
          {
            var pe = (et) => {
              var oe = dg();
              let ke;
              var Ue = f(oe);
              F(() => {
                ke = Yt(oe, "", ke, {
                  left: `${e(K).x ?? ""}px`,
                  top: `${e(K).y ?? ""}px`,
                  width: `${e(K).w ?? ""}px`,
                  height: `${e(K).h ?? ""}px`
                }), fe(Ue, "src", `/t/${e(K).twin.s ?? ""}.webp?now`);
              }), y(et, oe);
            }, Le = (et) => {
              const oe = /* @__PURE__ */ Y(() => e(u)[e(K).index]);
              {
                let ke = /* @__PURE__ */ Y(() => e(A).has(e(oe).s)), Ue = /* @__PURE__ */ Y(() => e(p) && e(d) === e(K).index);
                Yv(et, {
                  get shot() {
                    return e(oe);
                  },
                  get box() {
                    return e(K);
                  },
                  get kept() {
                    return e(o)[e(oe).s];
                  },
                  get best() {
                    return e(ke);
                  },
                  get focused() {
                    return e(Ue);
                  },
                  onopen: () => ne(e(K).index),
                  onflip: () => ge([[e(oe), !e(o)[e(oe).s]]]),
                  onmenu: (De) => {
                    De.preventDefault(), _(d, e(K).index, !0), _(g, { x: De.clientX, y: De.clientY, shot: e(oe) });
                  }
                });
              }
            };
            G(Be, (et) => {
              e(K).twin ? et(pe) : et(Le, -1);
            });
          }
          y(ft, we);
        }), F(() => dt = Yt(Oe, "", dt, {
          top: `${e(ie).top ?? ""}px`,
          height: `${e(ie).height ?? ""}px`
        })), y(je, Oe);
      }, mt = (je) => {
        var Oe = hg();
        let dt;
        var bt = f(Oe), At = v(bt), ft = f(At);
        F(
          (K, we) => {
            dt = Yt(Oe, "", dt, { top: `${e(ie).top ?? ""}px` }), j(bt, `${K ?? ""} `), j(ft, we);
          },
          [
            () => Hl(e(ie).day),
            () => Pe(e(ie).indices)
          ]
        ), y(je, Oe);
      };
      G(Fe, (je) => {
        e(ie).tiles ? je(vt) : je(mt, -1);
      });
    }
    y(ee, Ie);
  });
  var it = v(Je, 2);
  {
    var lt = (ee) => {
      var ie = vg(), Ie = f(ie);
      F(() => j(Ie, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(ee, ie);
    };
    G(it, (ee) => {
      e(l) && !e(u).length && ee(lt);
    });
  }
  var kt = v(Te, 2);
  {
    var ze = (ee) => {
      var ie = pg(), Ie = f(ie);
      {
        var Fe = (et) => {
          var oe = gg(), ke = f(oe);
          F(() => j(ke, e(i) || a())), y(et, oe);
        };
        G(Ie, (et) => {
          (e(i) || a()) && et(Fe);
        });
      }
      var vt = v(Ie, 2), mt = f(vt);
      let je;
      var Oe = v(f(mt)), dt = f(Oe), bt = v(Oe, 4);
      let At;
      var ft = f(bt), K = v(mt, 2), we = v(K, 2), Be = v(we, 2), pe = v(Be, 2), Le = f(pe);
      wn(vt, (et) => yn?.(et)), F(
        (et, oe, ke) => {
          je = Yt(mt, "", je, et), j(dt, oe), At = Ve(bt, 1, "svelte-1bn1j5r", null, At, { some: e(D).discarding }), j(ft, ke), Be.disabled = !e(b).length, pe.disabled = !e(l), j(Le, e(S) ? `Add ${e(S)}` : "Finish");
        },
        [
          () => ({ "--digits": `${wt(e(s).length).length ?? ""}ch` }),
          () => wt(e(D).keeping),
          () => wt(e(D).discarding)
        ]
      ), J("click", K, () => _(x, "cancel")), J("click", we, () => _(x, "keys")), J("click", Be, U), J("click", pe, () => _(x, "add")), y(ee, ie);
    };
    G(kt, (ee) => {
      (e(l) || e(i)) && ee(ze);
    });
  }
  var $e = v(kt, 2);
  {
    var he = (ee) => {
      {
        let ie = /* @__PURE__ */ Y(() => Ee(e(g).shot));
        wi(ee, {
          get x() {
            return e(g).x;
          },
          get y() {
            return e(g).y;
          },
          get items() {
            return e(ie);
          },
          onclose: () => _(g, null)
        });
      }
    };
    G($e, (ee) => {
      e(g) && ee(he);
    });
  }
  var be = v($e, 2);
  {
    var Ae = (ee) => {
      const ie = /* @__PURE__ */ Y(() => e(I).get(e(u)[e(d)].g));
      {
        let Ie = /* @__PURE__ */ Y(() => e(A).has(e(u)[e(d)].s));
        og(ee, {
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
            return e(Ie);
          },
          get group() {
            return e(ie);
          },
          ongo: (Fe) => Ce(e(d) + Fe),
          onflip: () => ge([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ae(e(u)[e(d)].g),
          onclose: () => _(m, !1)
        });
      }
    };
    G(be, (ee) => {
      e(m) && e(u)[e(d)] && ee(Ae);
    });
  }
  var qe = v(be, 2);
  {
    var ct = (ee) => {
      {
        let ie = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}?` : "Finish without adding any?"), Ie = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}` : "Finish");
        gl(ee, {
          get title() {
            return e(ie);
          },
          get yes() {
            return e(Ie);
          },
          onno: () => _(x, ""),
          onyes: async () => {
            _(x, ""), await $, n.onadd();
          },
          children: (Fe, vt) => {
            var mt = mg(), je = f(mt);
            {
              var Oe = (we) => {
                var Be = rc(), pe = f(Be);
                F((Le) => j(pe, `${Le ?? ""} will be copied into the library.`), [() => qn(e(D).bytes)]), y(we, Be);
              };
              G(je, (we) => {
                e(S) && we(Oe);
              });
            }
            var dt = v(je, 2);
            {
              var bt = (we) => {
                var Be = rc(), pe = f(Be);
                F((Le) => j(pe, `The ${Le ?? ""} discarded will be remembered as turned down.`), [() => wt(e(D).discarding)]), y(we, Be);
              };
              G(dt, (we) => {
                e(D).discarding && we(bt);
              });
            }
            var At = v(dt, 2), ft = v(f(At)), K = f(ft);
            F(
              (we) => {
                fe(ft, "title", n.batch.source), j(K, we);
              },
              [() => al(n.batch.source)]
            ), y(Fe, mt);
          },
          $$slots: { default: !0 }
        });
      }
    }, rt = (ee) => {
      gl(ee, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(x, ""),
        get onyes() {
          return n.oncancel;
        },
        children: (ie, Ie) => {
          var Fe = _g();
          y(ie, Fe);
        },
        $$slots: { default: !0 }
      });
    }, st = (ee) => {
      gl(ee, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(x, ""),
        onyes: () => _(x, ""),
        children: (ie, Ie) => {
          var Fe = yg(), vt = Qe(Fe);
          St(
            vt,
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
            ([mt, je]) => mt,
            (mt, je) => {
              var Oe = /* @__PURE__ */ Y(() => Jr(je, 2));
              let dt = () => e(Oe)[0], bt = () => e(Oe)[1];
              var At = wg(), ft = Qe(At);
              St(ft, 20, () => dt().split(" "), (Be) => Be, (Be, pe) => {
                var Le = bg(), et = f(Le);
                F(() => j(et, pe)), y(Be, Le);
              });
              var K = v(ft, 2), we = f(K);
              F(() => j(we, bt())), y(mt, At);
            }
          ), y(ie, Fe);
        },
        $$slots: { default: !0 }
      });
    };
    G(qe, (ee) => {
      e(x) === "add" ? ee(ct) : e(x) === "cancel" ? ee(rt, 1) : e(x) === "keys" && ee(st, 2);
    });
  }
  F(() => {
    Me = Yt(Te, "", Me, { "padding-top": `${e(L) + 30}px` }), Ge = Yt(Je, "", Ge, { height: `${e(O).height ?? ""}px` });
  }), Mh("y", () => e(M), (ee) => _(M, ee, !0)), Xu("innerHeight", (ee) => _(P, ee, !0)), J("pointermove", Je, xe), Rr(Je, "clientWidth", (ee) => _(k, ee)), y(t, Xe), Ct();
}
Ft(["click", "pointermove"]);
var Sg = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Mg = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), Eg = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), Tg = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Ag(t, n) {
  Lt(n, !0);
  let a = re(n, "error", 3, ""), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    _(s, (await ha.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  vn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const h = (await ha.pick()).path;
      h && (_(r, h, !0), await Ar(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      _(i, h.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function p(h) {
    _(l, h, !0), _(i, ""), await n.onscan(h), _(l, "");
  }
  _i(t, {
    title: "Where are the new photos?",
    children: (h, m) => {
      var x = Tg(), b = v(Qe(x), 2);
      St(
        b,
        17,
        () => e(s) ?? [],
        (S) => S.path,
        (S, R) => {
          var N = Sg(), q = v(f(N), 2), W = f(q), ce = f(W), te = v(W, 2), $ = f(te), ue = v(q, 2), ge = f(ue);
          F(
            (U, X) => {
              N.disabled = !!e(l), fe(N, "title", e(R).path), j(ce, e(R).label || "Card"), j($, `${U ?? ""} · ${X ?? ""} on it`), j(ge, e(l) === e(R).path ? "Starting…" : "Find new photos");
            },
            [
              () => al(e(R).path, 40),
              () => qn(e(R).used)
            ]
          ), J("click", N, () => p(e(R).path)), y(S, N);
        },
        (S) => {
          var R = Mg(), N = f(R);
          F(() => j(N, e(s) ? "Put a card in and it will show up here." : "")), y(S, R);
        }
      );
      var g = v(b, 2), k = v(f(g), 2), M = f(k);
      ni(M);
      var P = v(M, 2), L = f(P), I = v(P, 2);
      let A;
      var O = f(I);
      Bn(I, (S) => _(c, S), () => e(c));
      var B = v(g, 2);
      {
        var D = (S) => {
          var R = Eg(), N = f(R);
          F(() => j(N, e(i) || a())), y(S, R);
        };
        G(B, (S) => {
          (e(i) || a()) && S(D);
        });
      }
      F(
        (S, R) => {
          fe(M, "title", e(r)), P.disabled = e(o), j(L, e(o) ? "Choosing…" : "Choose…"), A = Ve(I, 1, "menu", null, A, S), I.disabled = R, j(O, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Pt("submit", g, (S) => {
        S.preventDefault(), p(e(r));
      }), so(M, () => e(r), (S) => _(r, S)), J("click", P, d), y(h, x);
    },
    $$slots: { default: !0 }
  }), Ct();
}
Ft(["click"]);
var Rg = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Pg = /* @__PURE__ */ Hn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), zg = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Og = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Lg = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Cg = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Ng = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), Ig = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Dg = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Fg = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function jg(t, n) {
  Lt(n, !0);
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
  ], s = /* @__PURE__ */ Y(() => n.running === "add" || n.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => e(o).includes(n.batch?.progress?.step) ? n.batch.progress : null), i = /* @__PURE__ */ Y(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ Y(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? qn(x) : wt(x), d = /* @__PURE__ */ Y(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ Y(() => e(d) > 0.05 ? ev(e(l).left) : ""), h = /* @__PURE__ */ Y(() => r.filter(([x]) => x === "new" || n.batch?.counts[x])), m = /* @__PURE__ */ Y(() => n.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ Y(() => n.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    _i(t, {
      get title() {
        return e(x);
      },
      children: (b, g) => {
        var k = Fg(), M = Qe(k), P = f(M), L = v(M, 2);
        {
          var I = (A) => {
            var O = Dg(), B = Qe(O);
            ro(B, () => e(i), (U) => {
              var X = Rg();
              let ae;
              var ne = f(X);
              let Ee;
              F(
                (Ce) => {
                  ae = Ve(X, 1, "track svelte-1p70u5a", null, ae, { unknown: n.running && !e(d) }), fe(X, "aria-label", a[e(o)[e(i)]]), fe(X, "aria-valuenow", Ce), Ee = Yt(ne, "", Ee, {
                    width: `${(e(d) || (n.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(U, X);
            });
            var D = v(B, 2), S = f(D), R = f(S), N = v(S, 2), q = f(N), W = v(D, 2);
            St(W, 22, () => e(o), (U) => U, (U, X, ae) => {
              var ne = zg();
              let Ee;
              var Ce = f(ne), se = f(Ce);
              {
                var ve = (Ke) => {
                  var me = Pg();
                  y(Ke, me);
                };
                G(se, (Ke) => {
                  e(ae) < e(i) && Ke(ve);
                });
              }
              var xe = v(Ce);
              F(() => {
                fe(ne, "aria-current", e(ae) === e(i) ? "step" : void 0), Ee = Ve(ne, 1, "svelte-1p70u5a", null, Ee, {
                  done: e(ae) < e(i),
                  now: e(ae) === e(i),
                  still: !n.running
                }), j(xe, ` ${a[X] ?? ""}`);
              }), y(U, ne);
            });
            var ce = v(W, 2);
            {
              var te = (U) => {
                var X = Lg(), ae = f(X), ne = f(ae), Ee = f(ne), Ce = v(ne), se = f(Ce), ve = v(ae, 2);
                St(ve, 17, () => e(h), ([xe, Ke]) => xe, (xe, Ke) => {
                  var me = /* @__PURE__ */ Y(() => Jr(e(Ke), 2));
                  let Pe = () => e(me)[0], le = () => e(me)[1];
                  var _e = Og(), Xe = f(_e), tt = f(Xe), Te = v(Xe), Me = f(Te);
                  F(
                    (Je) => {
                      Ve(_e, 1, el(Pe()), "svelte-1p70u5a"), j(tt, Je), j(Me, le());
                    },
                    [
                      () => n.batch?.files ? wt(n.batch.counts[Pe()] ?? 0) : "–"
                    ]
                  ), y(xe, _e);
                }), F(
                  (xe, Ke) => {
                    j(Ee, xe), j(se, `found${Ke ?? ""}`);
                  },
                  [
                    () => n.batch?.files ? wt(n.batch.files) : "–",
                    () => n.batch?.files ? `, ${qn(n.batch.bytes)}` : ""
                  ]
                ), y(U, X);
              };
              G(ce, (U) => {
                e(s) || U(te);
              });
            }
            var $ = v(ce, 2);
            {
              var ue = (U) => {
                var X = Cg(), ae = v(f(X), 2);
                J("click", ae, function(...ne) {
                  n.onstop?.apply(this, ne);
                }), y(U, X);
              }, ge = (U) => {
                var X = Ig(), ae = f(X);
                let ne;
                var Ee = f(ae), Ce = v(ae, 2);
                {
                  var se = (xe) => {
                    var Ke = Ng();
                    J("click", Ke, function(...me) {
                      n.oncancel?.apply(this, me);
                    }), y(xe, Ke);
                  };
                  G(Ce, (xe) => {
                    e(s) || xe(se);
                  });
                }
                var ve = v(Ce, 2);
                F(
                  (xe) => {
                    ne = Ve(ae, 1, "svelte-1p70u5a", null, ne, xe), j(Ee, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), J("click", ve, function(...xe) {
                  n.oncontinue?.apply(this, xe);
                }), y(U, X);
              };
              G($, (U) => {
                n.running ? U(ue) : U(ge, -1);
              });
            }
            F(
              (U) => {
                j(R, `${U ?? ""} `), j(q, n.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(A, O);
          };
          G(L, (A) => {
            n.running !== "drop" && A(I);
          });
        }
        F(
          (A) => {
            fe(M, "title", n.batch?.source), j(P, `${A ?? ""} `);
          },
          [
            () => n.batch ? al(n.batch.source, 72) : ""
          ]
        ), y(b, k);
      },
      $$slots: { default: !0 }
    });
  }
  Ct();
}
Ft(["click"]);
var Bg = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), Hg = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), qg = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Yg(t, n) {
  Lt(n, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(qt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => e(a)?.batch ?? null), i = /* @__PURE__ */ Y(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(a, await ha.status(), !0), _(r, "");
    } catch (b) {
      _(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (g) {
      await c(), _(r, g.message, !0);
    }
  }
  Rt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], g = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : g ?? "Add photos";
  }), vn(() => {
    let b = 0;
    const g = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(g, e(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(b);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var p = Qn(), h = Qe(p);
  {
    var m = (b) => {
      {
        let g = /* @__PURE__ */ Y(() => e(a).error || e(r));
        kg(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(ha.add),
          oncancel: () => u(ha.drop),
          get error() {
            return e(g);
          }
        });
      }
    }, x = (b) => {
      var g = qg(), k = Qe(g);
      rl(k, {});
      var M = v(k, 2), P = f(M);
      {
        var L = (D) => {
          var S = Bg(), R = f(S);
          F(() => j(R, e(r) || "Loading…")), y(D, S);
        }, I = (D) => {
          var S = Hg();
          y(D, S);
        }, A = (D) => {
          {
            let S = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            Ag(D, {
              onscan: (R) => u(() => ha.scan(R)),
              get error() {
                return e(S);
              }
            });
          }
        }, O = (D) => {
          Tv(D, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, B = (D) => {
          {
            let S = /* @__PURE__ */ Y(() => e(i) === "start" ? null : e(l)), R = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            jg(D, {
              get batch() {
                return e(S);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(R);
              },
              onstop: () => u(ha.stop),
              oncontinue: () => u(() => e(i) === "adding" ? ha.add() : ha.scan()),
              oncancel: () => u(ha.drop)
            });
          }
        };
        G(P, (D) => {
          e(a) === null ? D(L) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? D(A, 2) : e(i) === "done" && !e(a).running ? D(O, 3) : D(B, -1) : D(I, 1);
        });
      }
      y(b, g);
    };
    G(h, (b) => {
      e(i) === "review" && !e(a).running ? b(m) : b(x, -1);
    });
  }
  y(t, p), Ct();
}
class Ug {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(n, a) {
    this.#e = n, this.#n = mu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Wg = /\(.+\)/, Kg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Gg extends Ug {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(n, a) {
    let r = Wg.test(n) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    n.split(/[\s,]+/).some((o) => Kg.has(o.trim())) ? n : `(${n})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => $f(s, "change", o)
    );
  }
}
const zs = "G:\\photos", sc = [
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
    toRule: (t) => ({ column: "dir_segment", op: "=", value: t.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (t) => t.key === "" ? "(no extension)" : t.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (t) => ({ column: "ext", op: "=", value: t.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (t) => t.key === "unknown" ? "unknown" : t.key.startsWith(">") ? `over ${t.key.slice(1)} px` : `${t.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (t) => t.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : t.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(t.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (t) => ({ column: "dims", op: "=", value: t.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (t) => t.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (t) => ({
      column: "camera",
      op: "=",
      value: t.key === "exif camera" ? 1 : 0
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
    toRule: (t, n) => ({
      column: "dir_under",
      op: "=",
      value: n ? `${zs}\\${n}\\${t.key}` : `${zs}\\${t.key}`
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
    toRule: (t) => ({ column: "dir_under", op: "=", value: t.key })
  }
];
function id(t) {
  const n = Math.max(t.lastIndexOf("\\"), t.lastIndexOf("/"));
  if (n <= 0) return "";
  const a = t.slice(0, n), r = zs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Si(t, n) {
  const a = n.toLowerCase();
  return t.some((r) => a === r || a.startsWith(r + "\\"));
}
function Xg(t) {
  return t ? t.op === "is null" ? `${t.column} is null` : `${t.column} ${t.op} ${JSON.stringify(t.value)}` : "everything still kept";
}
const oc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Yo(t) {
  const { column: n, op: a, value: r } = t;
  if (n in oc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${oc[n]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return n === "dir_segment" ? `Every folder named “${r}”` : n === "dir_under" ? `Everything in ${r}` : n === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : n === "root" ? `Everything in the top folder ${s}` : n === "kind" ? `Files of kind ${s}` : n === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Vg(t, n) {
  return typeof t == "string" && typeof n == "string" ? t.toLowerCase() === n.toLowerCase() : t === n;
}
function cd(t, n) {
  if (!n) return null;
  const a = t.find(
    (r) => r.term && r.term.column === n.column && r.term.op === n.op && Vg(r.term.value, n.value)
  );
  return a ? a.decision : null;
}
const yo = (t, n = Wt, a = Wt, r = Wt, s = Wt) => {
  var o = Jg(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), p = v(u, 2), h = f(p);
  F(
    (m, x) => {
      Ve(l, 1, el(n()), "svelte-1vgp6n7"), j(i, a()), j(d, m), j(h, x);
    },
    [
      () => r() === void 0 ? "…" : wt(r()),
      () => r() === void 0 ? "" : qn(s())
    ]
  ), y(t, o);
};
var Jg = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Zg = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Qg(t, n) {
  Lt(n, !0);
  let a = re(n, "counts", 3, null), r = re(n, "files", 3, null), s = re(n, "filesAt", 3, null), o = re(n, "stale", 3, !1), l = re(n, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => r() === "loading");
  var c = Zg(), u = f(c);
  let d;
  var p = v(f(u), 2), h = f(p);
  yo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = v(h, 2);
  yo(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), b = v(f(x), 2), g = f(b);
  let k;
  var M = f(g);
  yo(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var P = v(M, 2);
  yo(P, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var L = v(g, 2), I = f(L), A = v(b, 2);
  let O;
  var B = f(A);
  {
    var D = (q) => {
      var W = un("This can take half a minute.");
      y(q, W);
    }, S = (q) => {
      var W = un("Rules changed since this count. Recounting can take half a minute.");
      y(q, W);
    }, R = (q) => {
      var W = un();
      F(() => j(W, `Saved rules only, counted at ${s() ?? ""}.`)), y(q, W);
    }, N = (q) => {
      var W = un("Not counted yet.");
      y(q, W);
    };
    G(B, (q) => {
      e(i) ? q(D) : o() ? q(S, 1) : r() ? q(R, 2) : q(N, -1);
    });
  }
  F(() => {
    d = Ve(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ve(g, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), L.disabled = e(i), j(I, e(i) ? "Counting…" : "Recount"), O = Ve(A, 1, "svelte-1vgp6n7", null, O, { stale: o() });
  }), J("click", L, function(...q) {
    n.onfiles?.apply(this, q);
  }), y(t, c), Ct();
}
Ft(["click"]);
function ud(t, n) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < t.total;
  return (t?.dimensions ?? []).filter(
    (r) => a(r) || n[r.name]?.length
  );
}
function $g(t, n, a) {
  const r = n[t.name] ?? [];
  return t.one && !r.length ? a === t.options[0]?.value : r.includes(a);
}
function ep(t, n, a) {
  if (t.one) return a === t.options[0].value ? [] : [a];
  const r = n[t.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function dd(t, n) {
  return t.flatMap(
    (a) => (n[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let lc = "";
var tp = /* @__PURE__ */ E('<span class="badge"> </span>'), np = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), ap = /* @__PURE__ */ E('<button class="link">Name people</button>'), rp = /* @__PURE__ */ E('<button class="link">Clear</button>'), sp = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), op = /* @__PURE__ */ E('<span class="n"> </span>'), lp = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), ip = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), cp = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), up = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function fd(t, n) {
  Lt(n, !0);
  let a = re(n, "dimensions", 19, () => []), r = re(n, "filters", 19, () => ({})), s = re(n, "onfilter", 3, () => {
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
  }, i = (L) => {
    const [I, A] = [
      l[a()[L - 1]?.name],
      l[a()[L].name]
    ];
    return I !== void 0 && A !== void 0 && I !== A;
  };
  let c = /* @__PURE__ */ V(qt(lc)), u = /* @__PURE__ */ V("");
  const d = (L) => r()[L] ?? [], p = /* @__PURE__ */ Y(() => a().find((L) => L.name === e(c)) ?? a().find((L) => d(L.name).length > 0) ?? a().find(({ one: L, options: I }) => !L && I.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ Y(() => e(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ Y(() => (e(p)?.options ?? []).filter((L) => e(h).every((I) => L.label.toLowerCase().includes(I))));
  function x(L) {
    _(c, lc = L, !0), _(u, "");
  }
  function b(L) {
    L.key !== "Escape" || !e(u) || (L.preventDefault(), L.stopPropagation(), _(u, ""));
  }
  var g = up(), k = f(g);
  St(k, 23, a, (L) => L.name, (L, I, A, O) => {
    const B = /* @__PURE__ */ Y(() => d(e(I).name).length);
    var D = np();
    let S;
    var R = f(D), N = f(R), q = v(R, 2);
    {
      var W = (ce) => {
        var te = tp(), $ = f(te);
        F(() => j($, e(B))), y(ce, te);
      };
      G(q, (ce) => {
        e(B) && ce(W);
      });
    }
    F(
      (ce) => {
        S = Ve(D, 1, "item kind svelte-19tg5h7", null, S, ce), fe(D, "aria-selected", e(I) === e(p)), fe(D, "data-current", e(I) === e(p)), j(N, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(p),
          starts: i(e(A))
        })
      ]
    ), J("click", D, () => x(e(I).name)), y(L, D);
  });
  var M = v(k, 2);
  {
    var P = (L) => {
      var I = cp(), A = f(I), O = f(A), B = f(O), D = v(O, 2);
      {
        var S = ($) => {
          var ue = ap();
          J("click", ue, () => location.assign("/people")), y($, ue);
        };
        G(D, ($) => {
          e(p).name === "person" && !_n && $(S);
        });
      }
      var R = v(D, 2);
      {
        var N = ($) => {
          var ue = rp();
          J("click", ue, () => s()(e(p).name, [])), y($, ue);
        }, q = /* @__PURE__ */ Y(() => d(e(p).name).length);
        G(R, ($) => {
          e(q) && $(N);
        });
      }
      var W = v(A, 2);
      {
        var ce = ($) => {
          var ue = sp();
          F(() => fe(ue, "aria-label", `Search ${e(p).title ?? ""}`)), J("keydown", ue, b), so(ue, () => e(u), (ge) => _(u, ge)), y($, ue);
        };
        G(W, ($) => {
          e(p).options.length > o && $(ce);
        });
      }
      var te = v(W, 2);
      St(
        te,
        21,
        () => e(m),
        ($) => $.value,
        ($, ue) => {
          const ge = /* @__PURE__ */ Y(() => $g(e(p), r(), e(ue).value));
          var U = lp();
          let X;
          var ae = f(U), ne = v(ae, 2), Ee = f(ne), Ce = v(ne, 2);
          {
            var se = (ve) => {
              var xe = op(), Ke = f(xe);
              F((me) => j(Ke, me), [() => wt(e(ue).count)]), y(ve, xe);
            };
            G(Ce, (ve) => {
              e(ue).count !== null && ve(se);
            });
          }
          F(() => {
            X = Ve(U, 1, "item", null, X, { on: e(ge) }), fe(U, "role", e(p).one ? "radio" : "checkbox"), fe(U, "aria-checked", e(ge)), fe(U, "title", e(ue).label), Ve(ae, 1, el(e(p).one ? "tickmark" : "box")), j(Ee, e(ue).label);
          }), J("click", U, () => s()(e(p).name, ep(e(p), r(), e(ue).value))), y($, U);
        },
        ($) => {
          var ue = ip(), ge = f(ue);
          F((U) => j(ge, U), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y($, ue);
        }
      ), F(() => {
        fe(I, "aria-label", e(p).title), j(B, e(p).title), fe(te, "role", e(p).one ? "radiogroup" : null), fe(te, "aria-label", e(p).one ? e(p).title : null);
      }), y(L, I);
    };
    G(M, (L) => {
      e(p) && L(P);
    });
  }
  y(t, g), Ct();
}
Ft(["click", "keydown"]);
const hd = "photolib.mix";
function dp(t, n) {
  return t[n.name] ?? n.start;
}
function fp(t, n, a) {
  const { [n.name]: r, ...s } = t;
  return a === n.start ? s : { ...s, [n.name]: a };
}
function vd(t) {
  return Object.keys(t).length > 0;
}
function ic(t, n) {
  const a = new Set(n.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(t).filter(([r]) => a.has(r)));
}
function cc(t) {
  const n = Object.keys(t).sort().map((a) => `${a}:${t[a]}`);
  return n.length ? n.join(",") : void 0;
}
function hp(t, n = Math.random) {
  const a = t.filter((s) => s.style), r = {};
  for (const s of t)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = n() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(n() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(n() * 13);
  }
  return r;
}
function vp() {
  try {
    const t = JSON.parse(localStorage.getItem(hd) ?? "{}"), n = Object.entries(t ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(n);
  } catch {
    return {};
  }
}
function gp(t) {
  try {
    localStorage.setItem(hd, JSON.stringify(t));
  } catch {
  }
  return t;
}
var pp = /* @__PURE__ */ E('<button class="link">Reset</button>'), mp = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), _p = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), bp = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function gd(t, n) {
  Lt(n, !0);
  let a = re(n, "groups", 19, () => []), r = re(n, "mix", 19, () => ({})), s = re(n, "onmix", 3, () => {
  }), o = /* @__PURE__ */ V(qt({ ...r() }));
  const l = Zu((k) => s()(k), 220);
  Ah(() => l.now(Ci(e(o))));
  const i = /* @__PURE__ */ Y(() => a().flatMap((k) => k.sliders));
  function c(k, M) {
    _(o, fp(e(o), k, M), !0), l(Ci(e(o)));
  }
  function u(k) {
    _(o, k, !0), l.now(k);
  }
  var d = bp(), p = f(d), h = v(f(p), 2), m = v(h, 2);
  {
    var x = (k) => {
      var M = pp();
      J("click", M, () => u({})), y(k, M);
    }, b = /* @__PURE__ */ Y(() => vd(e(o)));
    G(m, (k) => {
      e(b) && k(x);
    });
  }
  var g = v(p, 2);
  St(g, 21, a, (k) => k.title, (k, M) => {
    var P = _p(), L = f(P), I = f(L), A = v(L, 2);
    St(A, 17, () => e(M).sliders, (O) => O.name, (O, B) => {
      const D = /* @__PURE__ */ Y(() => dp(e(o), e(B)));
      var S = mp();
      let R;
      var N = f(S), q = f(N), W = v(N, 2);
      let ce;
      var te = f(W);
      F(
        ($) => {
          fe(S, "title", e(B).about), R = Ve(S, 1, "svelte-1t49skv", null, R, { moved: e(B).name in e(o) }), j(q, e(B).label), ce = Yt(W, "", ce, { "--at": (e(D) + 100) / 200 }), sr(te, e(D)), fe(te, "aria-label", e(B).label), fe(te, "aria-valuetext", $);
        },
        [
          () => e(D) === 0 ? "Not counted" : `${Math.abs(e(D))}% ${e(D) < 0 ? "less" : "more"}`
        ]
      ), J("input", te, ($) => c(e(B), $.currentTarget.valueAsNumber)), J("dblclick", te, () => c(e(B), e(B).start)), y(O, S);
    }), F(() => j(I, e(M).title)), y(k, P);
  }), J("click", h, () => u(hp(e(i)))), y(t, d), Ct();
}
Ft(["click", "input", "dblclick"]);
var wp = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ys(t, n) {
  Lt(n, !0);
  let a = re(n, "left", 3, 0), r = /* @__PURE__ */ V(null);
  vn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = wp();
  let o;
  var l = f(s);
  vo(l, () => n.children), Bn(s, (i) => _(r, i), () => e(r)), wn(s, (i) => yn?.(i)), F(() => {
    fe(s, "aria-label", n.label), o = Yt(s, "", o, { left: `${a() ?? ""}px`, width: `${n.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    bi?.apply(this, i);
  }), Pa(1, s, () => Ho, () => ({ duration: 180 })), Pa(2, s, () => Ho, () => ({ duration: 110 })), y(t, s), Ct();
}
Ft(["keydown"]);
var yp = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), xp = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), kp = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Sp = /* @__PURE__ */ E("<!> <!>", 1), Mp = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Ep = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function pd(t, n) {
  Lt(n, !0);
  let a = re(n, "offered", 3, null), r = re(n, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(n, "none", 3, !1), o = re(n, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => a()?.levels ?? []), i = /* @__PURE__ */ Y(() => n.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(P) {
    const L = { ...n.stacking, ...P };
    r().photos > 0 ? _(c, L, !0) : o()(L);
  }
  function d(P) {
    P !== e(i) && u({ level: P === a().default ? null : P });
  }
  var p = Ep(), h = f(p), m = v(f(h), 2);
  let x;
  var b = v(h, 2);
  {
    var g = (P) => {
      var L = Sp(), I = Qe(L);
      {
        var A = (D) => {
          var S = xp(), R = v(f(S), 2);
          St(R, 21, () => e(l), (W) => W.value, (W, ce) => {
            var te = yp();
            let $;
            var ue = f(te);
            F(() => {
              $ = Ve(te, 1, "segment", null, $, { on: e(ce).value === e(i) }), fe(te, "aria-checked", e(ce).value === e(i)), j(ue, e(ce).label);
            }), J("click", te, () => d(e(ce).value)), y(W, te);
          });
          var N = v(R, 2), q = f(N);
          F((W) => j(q, W), [
            () => e(l).find((W) => W.value === e(i))?.hint ?? ""
          ]), y(D, S);
        };
        G(I, (D) => {
          e(l).length && D(A);
        });
      }
      var O = v(I, 2);
      {
        var B = (D) => {
          var S = kp();
          y(D, S);
        };
        G(O, (D) => {
          s() && D(B);
        });
      }
      y(P, L);
    };
    G(b, (P) => {
      n.stacking.on && P(g);
    });
  }
  var k = v(b, 2);
  {
    var M = (P) => {
      var L = Mp(), I = f(L), A = f(I), O = v(I, 2), B = f(O), D = v(B, 2);
      F(
        (S) => j(A, `This clears your selection of ${S ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => wt(r().photos)]
      ), J("click", B, () => _(c, null)), J("click", D, () => {
        const S = e(c);
        _(c, null), o()(S);
      }), y(P, L);
    };
    G(k, (P) => {
      e(c) && P(M);
    });
  }
  F(() => {
    fe(h, "aria-checked", n.stacking.on), x = Ve(m, 1, "switch", null, x, { on: n.stacking.on });
  }), J("click", h, () => u({ on: !n.stacking.on })), y(t, p), Ct();
}
Ft(["click"]);
const kn = 4, Is = 220, md = 380, Uo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, uc = 384, Tp = 0.9;
function Ap(t, n, a, r) {
  return t.w && t.h && Math.max(t.w, t.h) <= uc ? !1 : Math.max(n, a) * r >= uc * Tp;
}
const Rp = 3;
function _d(t, n) {
  const a = (n.m?.length ?? 1) - 1;
  return (Uo[t]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function sl(t) {
  return !t.w || !t.h || t.w <= 0 || t.h <= 0 ? 1 : Math.min(Math.max(t.w / t.h, 0.2), 5);
}
const Mi = 28, Xl = 34, Pp = 24, Wo = 28, bd = 14, dc = 6, zp = 2, Op = 0.375, Lp = 0.95, Cp = 2e-3, Np = 0.01, Ip = 0.12, Dp = 960, Fp = 0.02, jp = 800, Bp = 640, Hp = 1.5, qp = 3, fc = globalThis.location && new URLSearchParams(location.search).get("parts");
fc && sessionStorage.setItem("parts", fc);
const wd = globalThis.sessionStorage && sessionStorage.getItem("parts") || "fade", yd = {
  fade: [{ size: 1, light: 1 }, { size: 0.8, light: 0.88 }, { size: 0.66, light: 0.7 }, { size: 0.55, light: 0.5 }],
  small: [{ size: 1, light: 1 }, { size: 0.7, light: 1 }, { size: 0.5, light: 1 }, { size: 0.36, light: 1 }],
  folded: [{ size: 1, light: 1 }, { size: 0.9, light: 1 }, { size: 0.8, light: 1 }, { size: 0.7, light: 1 }]
}[wd], xd = 76, hc = 48, Cn = (t) => t.t ?? 0, Vl = (t) => yd[Cn(t)].light;
function Jl(t, n, a) {
  return n === 0 || Cn(t[n]) !== Cn(t[n - 1]) ? !0 : Pr(t, n, a) !== Pr(t, n - 1, a);
}
const Ei = 8;
function Pr(t, n, a) {
  let r = t[n].d ?? "";
  for (let s = n + 1; a && s <= n + Ei && s < t.length && Cn(t[s]) === Cn(t[n]); s++) {
    const o = t[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const vc = 2 ** 20;
function Yp(t, n, a, r, s, o) {
  const l = new Float64Array(t.length - n + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = n > 0 && Cn(t[n]) !== Cn(t[n - 1]);
  let d = s && n > 0 && !u ? Pr(t, n - 1, s) : void 0;
  for (let h = n; h < t.length; h++) {
    const m = Math.round(sl(t[h]) * vc) / vc, x = s ? Pr(t, h, s) : d;
    l[h - n + 1] = l[h - n] + m, i[h - n + 1] = i[h - n] + m * _d(r, t[h]), c[h - n + 1] = c[h - n] + (x === d ? 0 : 1), d = x;
  }
  const p = (h, m) => c[m - n] - c[h - n];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, m) => l[m - n] - l[h - n],
    /** How many days start from `a` up to `b`. */
    started: p,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => p(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, m) {
      const x = p(h + 1, m), b = o ? (Wo + kn) * p(h, m) + bd * x : (Mi - kn) * x;
      return (a - kn * (m - h - 1) - b + i[m - n] - i[h - n]) / (l[m - n] - l[h - n]);
    }
  };
}
function Up(t, n, a, r, s, { fill: o, starts: l, started: i }) {
  const c = n - t, u = new Uint8Array(c);
  for (let b = t, g; b < n; b = g) {
    for (g = b + 1; g < n && !l(g); ) g++;
    (s || !l(b) || o(b, g) < a * Lp) && u.fill(1, b - t, g - t);
  }
  const d = (b) => b === t || b === n || l(b) || u[b - t] === 1, p = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), m = new Uint8Array(c + 1);
  p[0] = 0;
  for (let b = t + 1; b <= n; b++) {
    if (!d(b)) continue;
    const g = b === n ? r : l(b), k = u[b - 1 - t];
    for (let M = b - 1; M >= t && !(u[M - t] !== k || k && !s && i(M + 1, b)); M--) {
      if (!d(M)) continue;
      const P = o(M, b);
      let L = Math.log(P / a) ** 2;
      if (P < a && L >= p[b - t]) break;
      let I = 0;
      if (P > a) {
        const O = Cp + (g ? Np : Ip) * (1 - a / P);
        b === n && !r ? L = 0 : !s && O < L && ([L, I] = [O, 1]);
      }
      s && !l(M) && i(M + 1, b) && (L += Fp);
      const A = p[M - t] + L;
      A < p[b - t] && (p[b - t] = A, h[b - t] = M, m[b - t] = I);
    }
  }
  const x = [];
  for (let b = n; b > t; b = x[0].from) {
    const g = h[b - t];
    x.unshift({ from: g, to: b, height: o(g, b), short: m[b - t] === 1 });
  }
  return x;
}
function Wp(t, n, a, r, s, o, l, i, c) {
  const u = r || !l ? t.length : t.length - Ei, d = Yp(t, n, a, o, l, i), p = a <= Bp && c >= md, h = p ? a * Hp : c / (1 + Op * c / a), m = p ? a * qp : jp, x = a <= Dp;
  let b = n, g = n;
  for (; b < u; ) {
    for (; g < u && d.wide(b, g) * h < a * dc; ) g++;
    const k = d.wide(b, g) * h < a * dc;
    if (k && !r) break;
    const M = Up(b, g, h, k, x, d);
    k || (M.length = Math.max(1, M.length - zp));
    for (const P of M) {
      const L = P.short || P.height > m;
      s(P.from, P.to, Math.round(L ? h : P.height), L), b = P.to;
    }
  }
  return b;
}
function zo(t, n, a, r, s, o, l = null, i = !1, c = Is) {
  for (; ; ) {
    const u = a < n.length ? Cn(n[a]) : 0;
    let d = a;
    for (; d < n.length && Cn(n[d]) === u; ) d++;
    const p = d < n.length, h = p ? n.slice(0, d) : n;
    if (a = Kp(t, h, a, r, p || s, o, l, i, c * yd[u].size), !p) return a;
  }
}
function Kp(t, n, a, r, s, o, l, i, c) {
  const u = t[t.length - 1];
  let d = u ? u.top + u.height + kn : 0;
  return Wp(n, a, r, s, (h, m, x, b = !1) => {
    const g = [];
    for (let L = h; l && L < m; L++) {
      if (!Jl(n, L, l)) continue;
      const I = Pr(n, L, l), O = L === 0 || Cn(n[L]) !== Cn(n[L - 1]) ? void 0 : Pr(n, L - 1, l);
      g.push({ at: L, day: I, month: O === void 0 || I?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = Cn(n[h]), M = k > 0 && (h === 0 || Cn(n[h - 1]) !== k), P = (g.length && !i ? Xl + (h > 0 && !M ? Pp : 0) : 0) + (M ? xd : 0);
    t.push({ top: d + P, height: x, from: h, to: m, lead: P, loose: b, days: g, beside: i, part: M ? k : 0 }), d += P + x + kn;
  }, o, l, i, c);
}
function cr(t, n, a, r) {
  const s = [];
  let o = 0;
  for (let l = t.from; l < t.to; l++) {
    t.days?.some((d) => d.at === l) && (t.beside ? o += Wo + kn + (l > t.from ? bd : 0) : l > t.from && (o += Mi - kn));
    const i = _d(r, n[l]), c = Math.round(sl(n[l]) * (t.height - i)), u = l === t.to - 1 && !t.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + kn;
  }
  return s;
}
function ml(t, n, a, r) {
  const s = Gp(t, n, a, r);
  if (!t.part) return s;
  const o = t.top - t.lead + xd - hc;
  return [{ at: t.from, part: t.part, x: 0, w: a, top: o, height: hc }, ...s];
}
function Gp(t, n, a, r) {
  if (!t.days.length) return [];
  const s = cr(t, n, a, r);
  return t.beside ? t.days.map((o, l) => {
    const i = s[o.at - t.from].x - kn - Wo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Wo, top: t.top, height: t.height };
  }) : t.days.map((o, l) => {
    const i = s[o.at - t.from], c = t.days[l + 1], u = c ? s[c.at - t.from].x - Mi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: t.top - Xl, height: Xl };
  });
}
function Xp(t, n) {
  const a = (t.m ?? []).filter((r) => r.id !== t.id);
  return a.length <= n ? a : Array.from({ length: n }, (r, s) => a[Math.floor((s + 0.5) * a.length / n)]);
}
function Zs(t, n) {
  return Uo[t] ? Xp(n, Uo[t].steps.length) : [];
}
function Ti(t, n, a, r) {
  const { steps: s, lean: o } = Uo[t], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, n).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, p = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + Rp * (u + 1) / n) };
  });
}
function _l(t, n, a, r, s) {
  const o = Fn(t, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = t[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of cr(c, n, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Fn(t, n, a) {
  if (!t.length) return null;
  let r = 0, s = t.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    t[l].top + t[l].height < n ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = t.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    t[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Os = [95, 125, 165, Is, 290, md], Ai = Os.flatMap((t, n) => n ? [Math.round(Math.sqrt(Os[n - 1] * t)), t] : [t]);
function ks(t) {
  const n = (a) => Math.abs(Math.log(a / t));
  return Ai.reduce((a, r) => n(r) < n(a) ? r : a);
}
const lo = Os[0], Ri = Os[Os.length - 1], kd = "photos.zoom";
function to(t, n, a = Os) {
  const r = ks(t);
  return (n > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Sd(t) {
  return 100 * Math.log(t / lo) / Math.log(Ri / lo);
}
function Md(t) {
  return Math.round(lo * (Ri / lo) ** (t / 100));
}
function Vp() {
  const t = Number(localStorage.getItem(kd));
  return t >= lo && t <= Ri ? t : Is;
}
function Jp(t) {
  return localStorage.setItem(kd, String(t)), t;
}
var Zp = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Qp = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function gc(t, n) {
  Lt(n, !0);
  const a = (p, h = Wt, m = Wt, x = Wt, b = Wt, g = Wt, k = Wt, M = Wt, P = Wt) => {
    const L = /* @__PURE__ */ Y(() => to(n.size, h()));
    var I = Zp(), A = f(I), O = f(A);
    F(() => {
      fe(I, "title", x()), fe(I, "aria-label", m()), fe(I, "aria-disabled", e(L) === null), fe(O, "x", b()), fe(O, "y", g()), fe(O, "width", k()), fe(O, "height", M()), fe(O, "rx", P());
    }), J("click", I, () => e(L) !== null && n.onzoom(e(L))), y(p, I);
  }, r = /* @__PURE__ */ Y(() => Sd(n.size));
  function s(p) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!h) return;
    p.preventDefault();
    const m = to(n.size, h, Ai);
    m !== null && n.onzoom(m);
  }
  var o = Qp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), F(
    (p) => {
      c = Yt(i, "", c, { "--at": e(r) / 100 }), fe(u, "aria-valuetext", `${p ?? ""} pixels tall`), sr(u, e(r));
    },
    [() => ks(n.size)]
  ), J("keydown", u, s), J("input", u, (p) => n.onzoom(Md(p.currentTarget.valueAsNumber))), y(t, o), Ct();
}
Ft(["click", "keydown", "input"]);
var $p = /* @__PURE__ */ E('<span class="badge"> </span>'), e1 = /* @__PURE__ */ E("Filters<!>", 1), t1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), n1 = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), a1 = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), r1 = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), s1 = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), o1 = /* @__PURE__ */ E("<div><!> <!></div>"), l1 = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), i1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), c1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), u1 = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), d1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), f1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Sign out</span></button>'), h1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), v1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), g1 = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), p1 = /* @__PURE__ */ E('<button class="menu go">Stack these</button>'), m1 = /* @__PURE__ */ E('<button class="menu go"> </button>'), _1 = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), b1 = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), w1 = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), y1 = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function x1(t, n) {
  Lt(n, !0);
  const a = (pe, Le = Wt, et) => {
    let oe = /* @__PURE__ */ co(() => ei(et?.(), !1));
    var ke = t1();
    let Ue;
    var De = f(ke);
    {
      var Ze = (gt) => {
        var ot = un();
        F(() => j(ot, e(ve))), y(gt, ot);
      }, ht = (gt) => {
        var ot = un("Style");
        y(gt, ot);
      }, ut = (gt) => {
        var ot = e1(), pt = v(Qe(ot));
        {
          var xt = (Mt) => {
            var jt = $p(), Bt = f(jt);
            F(() => j(Bt, e(xe))), y(Mt, jt);
          };
          G(pt, (Mt) => {
            e(xe) && Mt(xt);
          });
        }
        y(gt, ot);
      }, yt = (gt) => {
        var ot = un();
        F(() => j(ot, i().on ? "Stacks" : "Stacks off")), y(gt, ot);
      };
      G(De, (gt) => {
        Le() === "sort" ? gt(Ze) : Le() === "mix" ? gt(ht, 1) : Le() === "filters" ? gt(ut, 2) : gt(yt, -1);
      });
    }
    F(() => {
      Ue = Ve(ke, 1, "menu svelte-zne36e", null, Ue, { open: e(ge) === Le(), on: e(oe) }), fe(ke, "aria-expanded", e(ge) === Le());
    }), J("click", ke, (gt) => Te(Le(), gt)), y(pe, ke);
  };
  let r = re(n, "facets", 3, null), s = re(n, "filters", 19, () => ({})), o = re(n, "sort", 3, "newest"), l = re(n, "dates", 3, null), i = re(n, "stacking", 19, () => ({ on: !1, level: null })), c = re(n, "total", 3, null), u = re(n, "tiles", 3, null), d = re(n, "stacked", 3, null), p = re(n, "loading", 3, !1), h = re(n, "day", 3, null), m = re(n, "selecting", 3, !1), x = re(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = re(n, "onfilter", 3, () => {
  }), g = re(n, "onsort", 3, () => {
  }), k = re(n, "mixes", 3, null), M = re(n, "mix", 19, () => ({})), P = re(n, "onmix", 3, () => {
  }), L = re(n, "ondates", 3, () => {
  }), I = re(n, "onstack", 3, () => {
  }), A = re(n, "onzoom", 3, () => {
  }), O = re(n, "onclear", 3, () => {
  }), B = re(n, "onday", 3, () => {
  }), D = re(n, "onleaveday", 3, () => {
  }), S = re(n, "onselecting", 3, () => {
  }), R = re(n, "oncopy", 3, () => {
  }), N = re(n, "ondeselect", 3, () => {
  }), q = re(n, "onstackthese", 3, null), W = re(n, "ontakeout", 3, null), ce = re(n, "seeingOut", 3, !1), te = re(n, "fixing", 3, !1), $ = re(n, "ontriage", 3, () => {
  }), ue = re(n, "onsignout", 3, null), ge = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ V(null), X = /* @__PURE__ */ V(0), ae = /* @__PURE__ */ V(null);
  const ne = /* @__PURE__ */ Y(() => u() ?? c()), Ee = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), Ce = /* @__PURE__ */ Y(() => ud(r(), s())), se = /* @__PURE__ */ Y(() => r()?.sorts ?? []), ve = /* @__PURE__ */ Y(() => e(se).find((pe) => pe.value === o())?.label ?? o()), xe = /* @__PURE__ */ Y(() => Object.values(s()).reduce((pe, Le) => pe + Le.length, 0)), Ke = /* @__PURE__ */ Y(() => dd(e(Ce), s()));
  function me(pe) {
    b()(pe.dimension, s()[pe.dimension].filter((Le) => Le !== pe.value));
  }
  let Pe = /* @__PURE__ */ V(!1);
  const le = /* @__PURE__ */ Y(() => e(ge) === "filters" ? e(Pe) : e(Ke).length > 0), _e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Xe = /* @__PURE__ */ Y(() => Math.min(_e[e(ge)] ?? 0, e(X))), tt = /* @__PURE__ */ Y(() => Math.max(0, Math.min((e(ae)?.offsetLeft ?? 0) - 13, e(X) - e(Xe))));
  function Te(pe, Le) {
    _(ae, Le.currentTarget, !0), _(Pe, e(Ke).length > 0), _(ge, e(ge) === pe ? "" : pe, !0);
  }
  function Me() {
    _(ge, ""), e(ae)?.focus({ preventScroll: !0 });
  }
  function Je(pe) {
    pe.key === "Escape" && e(ge) && Me();
  }
  function Ge(pe) {
    e(ge) && !pe.target.closest(".popover, [aria-haspopup]") && _(ge, "");
  }
  function it(pe) {
    e(ge) && !pe.target.closest(".popover, [aria-haspopup]") && _(ge, "");
  }
  Rt(() => {
    h()?.day, _(ge, "");
  }), vn(() => {
    const pe = new ResizeObserver(([Le]) => {
      const et = Math.round(Le.borderBoxSize?.[0]?.blockSize ?? Le.contentRect.height);
      document.documentElement.style.setProperty("--header-h", et + "px");
    });
    return pe.observe(e(U)), () => {
      pe.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var lt = y1();
  Pt("keydown", ln, Je), Pt("pointerdown", ln, Ge), Pt("focusin", ln, it);
  var kt = Qe(lt), ze = f(kt), $e = f(ze);
  let he;
  var be = f($e), Ae = f(be), qe = f(Ae), ct = v(Ae, 2), rt = f(ct), st = v(ct, 2);
  {
    var ee = (pe) => {
      var Le = n1(), et = v(Qe(Le), 2), oe = f(et), ke = v(et, 2), Ue = f(ke);
      F(
        (De) => {
          j(oe, De), j(Ue, e(Ee) === 1 ? "stack" : "stacks");
        },
        [() => wt(e(Ee))]
      ), y(pe, Le);
    };
    G(st, (pe) => {
      e(Ee) && pe(ee);
    });
  }
  wn($e, (pe) => yn?.(pe));
  var ie = v(ze, 2), Ie = f(ie);
  let Fe;
  var vt = f(Ie);
  {
    var mt = (pe) => {
      var Le = a1(), et = Qe(Le), oe = f(et), ke = v(et, 2), Ue = f(ke), De = v(Ue, 2), Ze = f(De), ht = v(De, 2), ut = v(ke, 2), yt = f(ut);
      a(yt, () => "stacks", () => !i().on);
      var gt = v(yt, 2);
      gc(gt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return A();
        }
      });
      var ot = v(gt, 2);
      Gl(ot, {}), F(
        (pt, xt, Mt) => {
          fe(Ue, "title", pt), Ue.disabled = !h().previous, j(Ze, xt), fe(ht, "title", Mt), ht.disabled = !h().next;
        },
        [
          () => h().previous ? ir(h().previous) : "No earlier photos",
          () => ir(h().day),
          () => h().next ? ir(h().next) : "No later photos"
        ]
      ), J("click", oe, () => D()()), J("click", Ue, () => B()(h().previous)), J("click", ht, () => B()(h().next)), y(pe, Le);
    }, je = (pe) => {
      var Le = l1(), et = Qe(Le), oe = f(et);
      a(oe, () => "sort");
      var ke = v(oe, 2);
      {
        var Ue = (Bt) => {
          {
            let Nt = /* @__PURE__ */ Y(() => vd(M()));
            a(Bt, () => "mix", () => e(Nt));
          }
        };
        G(ke, (Bt) => {
          k() && Bt(Ue);
        });
      }
      var De = v(ke, 2);
      a(De, () => "filters", () => e(xe) > 0);
      var Ze = v(De, 2);
      a(Ze, () => "stacks", () => !i().on);
      var ht = v(Ze, 2);
      let ut;
      var yt = v(ht, 2);
      {
        var gt = (Bt) => {
          var Nt = o1();
          let rn;
          var Ht = f(Nt);
          St(Ht, 17, () => e(Ke), (Kt) => Kt.dimension + " " + Kt.value, (Kt, Sn) => {
            var Yn = r1(), ca = f(Yn), Un = f(ca);
            F(() => {
              fe(Yn, "title", `${e(Sn).title ?? ""}: ${e(Sn).label ?? ""}`), fe(Yn, "aria-label", `Remove ${e(Sn).title ?? ""}: ${e(Sn).label ?? ""}`), j(Un, e(Sn).label);
            }), J("click", Yn, () => me(e(Sn))), y(Kt, Yn);
          });
          var tn = v(Ht, 2);
          {
            var ea = (Kt) => {
              var Sn = s1();
              J("click", Sn, () => O()()), y(Kt, Sn);
            };
            G(tn, (Kt) => {
              e(Ke).length > 1 && Kt(ea);
            });
          }
          F(() => rn = Ve(Nt, 1, "chips svelte-zne36e", null, rn, { waiting: !e(le) })), y(Bt, Nt);
        };
        G(yt, (Bt) => {
          (e(Ke).length || e(le)) && Bt(gt);
        });
      }
      var ot = v(et, 2), pt = f(ot);
      gc(pt, {
        get size() {
          return n.size;
        },
        get onzoom() {
          return A();
        }
      });
      var xt = v(pt, 2);
      Gl(xt, {});
      var Mt = v(xt, 2);
      let jt;
      F(() => {
        ut = Ve(ht, 1, "menu svelte-zne36e", null, ut, { on: m() }), fe(ht, "aria-checked", m()), jt = Ve(Mt, 1, "menu round svelte-zne36e", null, jt, { open: e(ge) === "more" }), fe(Mt, "aria-expanded", e(ge) === "more");
      }), J("click", ht, () => S()(!m())), J("click", Mt, (Bt) => Te("more", Bt)), y(pe, Le);
    };
    G(vt, (pe) => {
      h() ? pe(mt) : pe(je, -1);
    });
  }
  wn(Ie, (pe) => yn?.(pe));
  var Oe = v(Ie, 2);
  {
    var dt = (pe) => {
      Ys(pe, {
        label: "Sort",
        get left() {
          return e(tt);
        },
        get width() {
          return e(Xe);
        },
        children: (Le, et) => {
          var oe = d1(), ke = Qe(oe);
          St(ke, 23, () => e(se), (Ze) => Ze.value, (Ze, ht, ut) => {
            var yt = i1();
            let gt;
            var ot = f(yt), pt = f(ot);
            F(() => {
              gt = Ve(yt, 1, "item svelte-zne36e", null, gt, {
                pair: e(ut) > 0 && e(ut) % 2 === 0,
                on: e(ht).value === o()
              }), fe(yt, "aria-checked", e(ht).value === o()), fe(yt, "data-current", e(ht).value === o()), j(pt, e(ht).label);
            }), J("click", yt, () => {
              g()(e(ht).value), Me();
            }), y(Ze, yt);
          });
          var Ue = v(ke, 2);
          {
            var De = (Ze) => {
              var ht = u1(), ut = v(f(ht), 2);
              St(ut, 21, () => pi, (yt) => yt.value, (yt, gt) => {
                var ot = c1();
                let pt;
                var xt = f(ot);
                F(() => {
                  pt = Ve(ot, 1, "segment", null, pt, { on: e(gt).value === l() }), fe(ot, "aria-checked", e(gt).value === l()), j(xt, e(gt).label);
                }), J("click", ot, () => L()(e(gt).value)), y(yt, ot);
              }), y(Ze, ht);
            };
            G(Ue, (Ze) => {
              l() !== null && Ze(De);
            });
          }
          y(Le, oe);
        },
        $$slots: { default: !0 }
      });
    }, bt = (pe) => {
      Ys(pe, {
        label: "Style",
        get left() {
          return e(tt);
        },
        get width() {
          return e(Xe);
        },
        children: (Le, et) => {
          gd(Le, {
            get groups() {
              return k();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, At = (pe) => {
      Ys(pe, {
        label: "Filters",
        get left() {
          return e(tt);
        },
        get width() {
          return e(Xe);
        },
        children: (Le, et) => {
          fd(Le, {
            get dimensions() {
              return e(Ce);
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
    }, ft = (pe) => {
      Ys(pe, {
        label: "Stacks",
        get left() {
          return e(tt);
        },
        get width() {
          return e(Xe);
        },
        children: (Le, et) => {
          {
            let oe = /* @__PURE__ */ Y(() => r()?.stacking), ke = /* @__PURE__ */ Y(() => !p() && c() !== null && c() === u());
            pd(Le, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(oe);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(ke);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, K = (pe) => {
      Ys(pe, {
        label: "More",
        get left() {
          return e(tt);
        },
        get width() {
          return e(Xe);
        },
        children: (Le, et) => {
          var oe = v1(), ke = f(oe);
          {
            var Ue = (Ze) => {
              var ht = f1();
              J("click", ht, () => ue()()), y(Ze, ht);
            }, De = (Ze) => {
              var ht = h1(), ut = Qe(ht), yt = v(ut, 2), gt = v(yt, 2), ot = v(gt, 2);
              J("click", ut, () => location.assign("/add")), J("click", yt, () => location.assign("/people")), J("click", gt, () => $()()), J("click", ot, () => location.assign("/out")), y(Ze, ht);
            };
            G(ke, (Ze) => {
              ue() ? Ze(Ue) : Ze(De, -1);
            });
          }
          y(Le, oe);
        },
        $$slots: { default: !0 }
      });
    };
    G(Oe, (pe) => {
      e(ge) === "sort" ? pe(dt) : e(ge) === "mix" && k() ? pe(bt, 1) : e(ge) === "filters" ? pe(At, 2) : e(ge) === "stacks" ? pe(ft, 3) : e(ge) === "more" && pe(K, 4);
    });
  }
  Bn(kt, (pe) => _(U, pe), () => e(U));
  var we = v(kt, 2);
  {
    var Be = (pe) => {
      var Le = w1(), et = f(Le);
      {
        var oe = (Ue) => {
          var De = _1(), Ze = Qe(De), ht = f(Ze), ut = f(ht), yt = v(ht, 2), gt = f(yt), ot = v(yt, 2);
          {
            var pt = (Ht) => {
              var tn = g1(), ea = v(Qe(tn), 2), Kt = f(ea), Sn = v(ea, 2), Yn = f(Sn);
              F(
                (ca) => {
                  j(Kt, ca), j(Yn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => wt(x().stacks)]
              ), y(Ht, tn);
            };
            G(ot, (Ht) => {
              x().stacks && Ht(pt);
            });
          }
          var xt = v(Ze, 2);
          {
            var Mt = (Ht) => {
              var tn = p1();
              F(() => tn.disabled = te()), J("click", tn, () => q()()), y(Ht, tn);
            };
            G(xt, (Ht) => {
              q() && Ht(Mt);
            });
          }
          var jt = v(xt, 2);
          {
            var Bt = (Ht) => {
              var tn = m1(), ea = f(tn);
              F(() => {
                tn.disabled = te(), j(ea, ce() ? "Put back" : "Take out");
              }), J("click", tn, () => W()()), y(Ht, tn);
            };
            G(jt, (Ht) => {
              W() && Ht(Bt);
            });
          }
          var Nt = v(jt, 2), rn = v(Nt, 2);
          F(
            (Ht) => {
              j(ut, Ht), j(gt, x().photos === 1 ? "photo" : "photos");
            },
            [() => wt(x().photos)]
          ), J("click", Nt, () => R()()), J("click", rn, () => N()()), y(Ue, De);
        }, ke = (Ue) => {
          var De = b1(), Ze = v(Qe(De), 2);
          J("click", Ze, () => S()(!1)), y(Ue, De);
        };
        G(et, (Ue) => {
          x().photos ? Ue(oe) : Ue(ke, -1);
        });
      }
      wn(Le, (Ue) => yn?.(Ue)), Pa(1, Le, () => qo, () => ({ duration: 180 })), Pa(2, Le, () => qo, () => ({ duration: 120 })), y(pe, Le);
    };
    G(we, (pe) => {
      m() && !h() && pe(Be);
    });
  }
  F(
    (pe) => {
      he = Ve($e, 1, "glass lifts tally svelte-zne36e", null, he, { paired: i().on, loading: p() }), fe($e, "aria-busy", p()), j(qe, pe), j(rt, e(ne) === 1 ? "photo" : "photos"), Fe = Ve(Ie, 1, "glass lifts bar svelte-zne36e", null, Fe, { chipped: e(le) });
    },
    [() => e(ne) === null ? "…" : wt(e(ne))]
  ), Rr(ie, "clientWidth", (pe) => _(X, pe)), y(t, lt), Ct();
}
Ft(["click"]);
function k1(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function S1(t, { delay: n = 0, duration: a = 400, easing: r = k1, axis: s = "y" } = {}) {
  const o = getComputedStyle(t), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: n,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * p}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * m}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * b}px;border-${u[1]}-width: ${k * g}px;min-${i}: 0`
  };
}
var M1 = /* @__PURE__ */ Hn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Ss(t, n) {
  const a = {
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
    keep: "M8.5 3.5h7a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM12 8v6.4M12 14.4l-2.4-2.4M12 14.4l2.4-2.4",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = M1(), s = f(r);
  F(() => fe(s, "d", a[n.name])), y(t, r);
}
var E1 = /* @__PURE__ */ E('<span class="n"> </span>'), T1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), A1 = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), R1 = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), P1 = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function z1(t, n) {
  Lt(n, !0), vn(() => n.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [tl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ Y(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(n.keeping.offers ?? []).map((p) => {
      const [h, m] = a[p.edge] ?? [`Up to ${p.edge} pixels`, "To zoom in further"];
      return { ...p, name: h, hint: m };
    })
  ]), s = /* @__PURE__ */ Y(() => n.keeping.total ? Math.min(1, n.keeping.done / n.keeping.total) : 0), o = /* @__PURE__ */ Y(() => `${qn(n.keeping.done)} of ${qn(n.keeping.total)}`), l = /* @__PURE__ */ Y(() => ({
    working: n.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: "There is not enough free space on this phone.",
    kept: "All here. New photos are added when you open the app."
  })[n.keeping.state] ?? "");
  var i = P1(), c = f(i);
  St(c, 21, () => e(r), (p) => p.edge, (p, h) => {
    var m = T1();
    let x;
    var b = f(m), g = f(b), k = v(g), M = f(k), P = v(b, 2);
    {
      var L = (I) => {
        var A = E1(), O = f(A);
        F((B) => j(O, B), [() => qn(e(h).bytes)]), y(I, A);
      };
      G(P, (I) => {
        e(h).bytes && I(L);
      });
    }
    F(() => {
      x = Ve(m, 1, "item svelte-1rx2grp", null, x, { on: e(h).edge === n.keeping.level }), fe(m, "aria-checked", e(h).edge === n.keeping.level), j(g, e(h).name), j(M, e(h).hint);
    }), J("click", m, () => e(h).edge !== n.keeping.level && n.onkeep(e(h).edge)), y(p, m);
  });
  var u = v(c, 2);
  {
    var d = (p) => {
      var h = R1(), m = f(h);
      {
        var x = (k) => {
          var M = A1(), P = f(M);
          let L;
          F(() => L = Yt(P, "", L, { width: `${e(s) * 100}%` })), y(k, M);
        };
        G(m, (k) => {
          n.keeping.state !== "kept" && n.keeping.state !== "full" && k(x);
        });
      }
      var b = v(m, 2), g = f(b);
      F(() => j(g, e(l))), y(p, h);
    };
    G(u, (p) => {
      n.keeping.level && e(l) && p(d);
    });
  }
  y(t, i), Ct();
}
Ft(["click"]);
var O1 = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function ds(t, n) {
  Lt(n, !0);
  let a = re(n, "slim", 3, !1), r = /* @__PURE__ */ V(null);
  vn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${n.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (p) => {
        const h = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = O1();
  let l;
  var i = f(o);
  vo(i, () => n.children), Bn(o, (c) => _(r, c), () => e(r)), wn(o, (c) => yn?.(c)), F(() => {
    l = Ve(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), fe(o, "aria-label", n.label);
  }), J("keydown", o, function(...c) {
    bi?.apply(this, c);
  }), Pa(1, o, () => s, () => ({ duration: 240 })), Pa(2, o, () => s, () => ({ duration: 120 })), y(t, o), Ct();
}
Ft(["keydown"]);
var L1 = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function C1(t, n) {
  Lt(n, !0);
  let a = /* @__PURE__ */ V(!1);
  const r = /* @__PURE__ */ Y(() => Sd(n.size) / 100);
  function s(b) {
    const g = to(n.size, b);
    g !== null && n.onzoom(g);
  }
  function o(b) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    g && (b.preventDefault(), b.stopPropagation(), s(g));
  }
  var l = L1();
  let i, c;
  var u = f(l), d = f(u);
  Ss(d, { name: "smaller" });
  var p = v(u, 2), h = v(f(p), 4), m = v(p, 2), x = f(m);
  Ss(x, { name: "larger" }), F(
    (b, g) => {
      i = Ve(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Yt(l, "", c, { "--at": e(r) }), u.disabled = b, fe(h, "aria-valuetext", `${n.size ?? ""} pixels tall`), sr(h, e(r) * 100), m.disabled = g;
    },
    [
      () => to(n.size, -1) === null,
      () => to(n.size, 1) === null
    ]
  ), J("click", u, () => s(-1)), J("input", h, (b) => n.onzoom(Md(b.currentTarget.valueAsNumber))), J("keydown", h, o), J("pointerdown", h, () => _(a, !0)), J("pointerup", h, () => _(a, !1)), Pt("pointercancel", h, () => _(a, !1)), J("change", h, () => _(a, !1)), J("click", m, () => s(1)), y(t, l), Ct();
}
Ft([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const fs = (t, n = Wt, a = Wt, r = Wt, s) => {
  let o = /* @__PURE__ */ co(() => ei(s?.(), !1));
  var l = D1(), i = f(l);
  Ss(i, {
    get name() {
      return n();
    }
  }), F(() => {
    fe(l, "aria-label", a()), l.disabled = e(o);
  }), J("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(t, l);
}, pc = (t, n = Wt, a = Wt, r = Wt, s = Wt) => {
  var o = B1();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var c = j1();
    let u;
    var d = f(c);
    F(() => {
      u = Ve(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), fe(c, "aria-checked", e(i).value === r()), j(d, e(i).label);
    }), J("click", c, () => s()(e(i).value)), y(l, c);
  }), F(() => fe(o, "aria-label", n())), y(t, o);
};
var N1 = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), I1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), D1 = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), F1 = /* @__PURE__ */ E("<!> <!> <!>", 1), j1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), B1 = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), H1 = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), q1 = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Y1 = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), U1 = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), W1 = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), K1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), G1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), X1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), V1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), J1 = /* @__PURE__ */ E('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), Z1 = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Q1 = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), $1 = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), em = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), tm = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), nm = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), am = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), rm = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), sm = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), om = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), lm = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), im = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), cm = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function um(t, n) {
  Lt(n, !0);
  const a = (oe, ke = Wt, Ue = Wt, De = Wt, Ze) => {
    let ht = /* @__PURE__ */ co(() => ei(Ze?.(), 0));
    var ut = I1();
    let yt;
    var gt = f(ut);
    Ss(gt, {
      get name() {
        return Ue();
      }
    });
    var ot = v(gt, 2);
    {
      var pt = (xt) => {
        var Mt = N1(), jt = f(Mt);
        F(() => j(jt, e(ht))), y(xt, Mt);
      };
      G(ot, (xt) => {
        e(ht) && xt(pt);
      });
    }
    F(() => {
      yt = Ve(ut, 1, "tool svelte-cmxzsd", null, yt, { on: e(X) === ke() }), fe(ut, "aria-label", De()), fe(ut, "aria-expanded", e(X) === ke());
    }), J("click", ut, (xt) => Ge(ke(), xt)), y(oe, ut);
  }, r = (oe) => {
    var ke = F1(), Ue = Qe(ke);
    a(Ue, () => "stacks", () => "stacks", () => "Stacks");
    var De = v(Ue, 2);
    a(De, () => "zoom", () => "zoom", () => "Zoom");
    var Ze = v(De, 2);
    fs(Ze, () => e(Ce) === "dark" ? "sun" : "moon", () => e(Ce) === "dark" ? "White background" : "Black background", () => () => _(Ce, ki(e(Ce) === "dark" ? "light" : "dark"), !0)), y(oe, ke);
  };
  let s = re(n, "facets", 3, null), o = re(n, "filters", 19, () => ({})), l = re(n, "sort", 3, "newest"), i = re(n, "dates", 3, null), c = re(n, "stacking", 19, () => ({ on: !1, level: null })), u = re(n, "total", 3, null), d = re(n, "tiles", 3, null), p = re(n, "stacked", 3, null), h = re(n, "loading", 3, !1), m = re(n, "day", 3, null), x = re(n, "selecting", 3, !1), b = re(n, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = re(n, "onfilter", 3, () => {
  }), k = re(n, "onsort", 3, () => {
  }), M = re(n, "mixes", 3, null), P = re(n, "mix", 19, () => ({})), L = re(n, "onmix", 3, () => {
  }), I = re(n, "ondates", 3, () => {
  }), A = re(n, "onstack", 3, () => {
  }), O = re(n, "onzoom", 3, () => {
  }), B = re(n, "onclear", 3, () => {
  }), D = re(n, "onday", 3, () => {
  }), S = re(n, "onleaveday", 3, () => {
  }), R = re(n, "onselecting", 3, () => {
  }), N = re(n, "oncopy", 3, () => {
  }), q = re(n, "onstackthese", 3, null), W = re(n, "ontakeout", 3, null), ce = re(n, "seeingOut", 3, !1), te = re(n, "fixing", 3, !1), $ = re(
    n,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), ue = re(
    n,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ge = re(n, "onkeep", 3, () => {
  }), U = re(n, "onlookkeep", 3, () => {
  }), X = /* @__PURE__ */ V(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), ae = /* @__PURE__ */ V(0), ne = null, Ee = /* @__PURE__ */ V(null), Ce = /* @__PURE__ */ V(qt(xi())), se = /* @__PURE__ */ V(
    !1
    // the corner's icon has opened into its words
  );
  const ve = /* @__PURE__ */ Y(() => d() ?? u()), xe = /* @__PURE__ */ Y(() => c().on ? p() ?? 0 : 0), Ke = /* @__PURE__ */ Y(() => ud(s(), o())), me = /* @__PURE__ */ Y(() => dd(e(Ke), o())), Pe = /* @__PURE__ */ Y(() => x() && !m()), le = (oe, ke) => `${wt(oe)} ${oe === 1 ? ke : ke + "s"}`, _e = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Xe = /* @__PURE__ */ Y(() => s()?.sorts ?? []), tt = /* @__PURE__ */ Y(() => e(Xe).flatMap((oe, ke) => ke % 2 ? [] : [
    {
      name: _e[oe.value] ?? oe.label,
      ways: e(Xe).slice(ke, ke + 2)
    }
  ])), Te = /* @__PURE__ */ Y(() => e(tt).find(({ ways: oe }) => oe.some((ke) => ke.value === l()))), Me = /* @__PURE__ */ Y(() => e(Xe).find((oe) => oe.value === l())?.label ?? "");
  function Je(oe) {
    g()(oe.dimension, o()[oe.dimension].filter((ke) => ke !== oe.value));
  }
  function Ge(oe, ke) {
    ne = ke.currentTarget;
    const { left: Ue, width: De } = ne.getBoundingClientRect();
    _(ae, Ue + De / 2), _(X, e(X) === oe ? "" : oe, !0);
  }
  Rt(() => e(X) ? oo(() => _(X, "")) : void 0), Rt(() => e(Pe) && !e(X) ? oo(() => R()(!1)) : void 0);
  function it(oe) {
    oe.key !== "Escape" || !e(X) || (_(X, ""), ne?.focus({ preventScroll: !0 }));
  }
  function lt() {
    e(se) && $()(), _(se, !e(se));
  }
  Rt(() => {
    if (!e(se)) return;
    const oe = setTimeout(() => _(se, !1), 5e3);
    return () => clearTimeout(oe);
  });
  function kt(oe) {
    oe.target.closest(".out") || _(se, !1), !(!e(X) || oe.target.closest(".popover, .pill, .corner")) && (oe.preventDefault(), oe.stopPropagation(), _(X, ""));
  }
  Rt(() => {
    m()?.day, e(Pe), _(X, "");
  }), Rt(() => document.documentElement.style.setProperty("--rail", e(X) ? "hidden" : "visible"));
  const ze = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  vn(() => {
    const oe = document.documentElement.style, ke = new ResizeObserver(() => oe.setProperty("--header-h", `calc(${e(Ee).offsetHeight}px - var(--header-top))`));
    ke.observe(e(Ee));
    for (const [Ue, De] of Object.entries(ze)) oe.setProperty(Ue, De);
    return () => {
      ke.disconnect();
      for (const Ue in ze) oe.removeProperty(Ue);
    };
  });
  var $e = cm();
  Pt("keydown", ln, it), Pt("click", ln, kt, !0);
  var he = Qe($e), be = f(he);
  let Ae;
  var qe = f(be), ct = v(be, 2), rt = f(ct), st = v(ct, 2);
  {
    var ee = (oe) => {
      var ke = H1();
      let Ue;
      var De = f(ke);
      Ss(De, { name: "keep" }), F(() => {
        Ue = Ve(ke, 1, "corner svelte-cmxzsd", null, Ue, { away: e(se) }), fe(ke, "aria-expanded", e(X) === "keep");
      }), J("click", ke, (Ze) => Ge("keep", Ze)), y(oe, ke);
    };
    G(st, (oe) => {
      ue() && !m() && oe(ee);
    });
  }
  var ie = v(st, 2);
  {
    var Ie = (oe) => {
      var ke = q1();
      let Ue;
      var De = f(ke);
      Ss(De, { name: "out" }), F(() => {
        Ue = Ve(ke, 1, "out svelte-cmxzsd", null, Ue, { open: e(se) }), fe(ke, "aria-expanded", e(se));
      }), J("click", ke, lt), y(oe, ke);
    };
    G(ie, (oe) => {
      $() && !m() && oe(Ie);
    });
  }
  var Fe = v(ie, 2);
  {
    var vt = (oe) => {
      var ke = U1();
      St(ke, 21, () => e(me), (Ue) => Ue.dimension + " " + Ue.value, (Ue, De) => {
        var Ze = Y1(), ht = f(Ze), ut = f(ht);
        F(() => {
          fe(Ze, "aria-label", `Remove ${e(De).title ?? ""}: ${e(De).label ?? ""}`), j(ut, e(De).label);
        }), J("click", Ze, () => Je(e(De))), y(Ue, Ze);
      }), y(oe, ke);
    };
    G(Fe, (oe) => {
      e(me).length && !m() && oe(vt);
    });
  }
  Bn(he, (oe) => _(Ee, oe), () => e(Ee));
  var mt = v(he, 2);
  let je;
  var Oe = f(mt);
  {
    var dt = (oe) => {
      var ke = Z1(), Ue = Qe(ke);
      fs(Ue, () => "close", () => "Stop selecting", () => () => R()(!1));
      var De = v(Ue, 2), Ze = f(De);
      {
        var ht = (ot) => {
          var pt = K1(), xt = Qe(pt), Mt = f(xt), jt = v(xt, 2);
          {
            var Bt = (Nt) => {
              var rn = W1(), Ht = f(rn);
              F((tn) => j(Ht, tn), [() => le(b().stacks, "stack")]), y(Nt, rn);
            };
            G(jt, (Nt) => {
              b().stacks && Nt(Bt);
            });
          }
          F((Nt) => j(Mt, Nt), [() => le(b().photos, "photo")]), y(ot, pt);
        }, ut = (ot) => {
          var pt = G1();
          y(ot, pt);
        };
        G(Ze, (ot) => {
          b().photos ? ot(ht) : ot(ut, -1);
        });
      }
      var yt = v(De, 2);
      {
        var gt = (ot) => {
          var pt = J1(), xt = Qe(pt), Mt = v(xt, 2);
          {
            var jt = (rn) => {
              var Ht = X1();
              F(() => Ht.disabled = te()), J("click", Ht, () => q()()), y(rn, Ht);
            };
            G(Mt, (rn) => {
              q() && rn(jt);
            });
          }
          var Bt = v(Mt, 2);
          {
            var Nt = (rn) => {
              var Ht = V1(), tn = f(Ht);
              F(() => {
                Ht.disabled = te(), j(tn, ce() ? "Put back" : "Take out");
              }), J("click", Ht, () => W()()), y(rn, Ht);
            };
            G(Bt, (rn) => {
              W() && rn(Nt);
            });
          }
          J("click", xt, () => N()()), y(ot, pt);
        };
        G(yt, (ot) => {
          b().photos && ot(gt);
        });
      }
      y(oe, ke);
    }, bt = (oe) => {
      var ke = Q1(), Ue = Qe(ke);
      fs(Ue, () => "close", () => "Back to all photos", () => () => S()());
      var De = v(Ue, 2);
      fs(De, () => "back", () => "Previous day", () => () => D()(m().previous), () => !m().previous);
      var Ze = v(De, 2);
      fs(Ze, () => "next", () => "Next day", () => () => D()(m().next), () => !m().next);
      var ht = v(Ze, 2);
      r(ht), y(oe, ke);
    }, At = (oe) => {
      var ke = $1(), Ue = Qe(ke);
      a(Ue, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var De = v(Ue, 2);
      a(De, () => "sort", () => "sort", () => "Sort");
      var Ze = v(De, 2);
      {
        var ht = (gt) => {
          a(gt, () => "mix", () => "mix", () => "Style");
        };
        G(Ze, (gt) => {
          M() && gt(ht);
        });
      }
      var ut = v(Ze, 2);
      r(ut);
      var yt = v(ut, 2);
      fs(yt, () => "select", () => "Select", () => () => R()(!0)), y(oe, ke);
    };
    G(Oe, (oe) => {
      e(Pe) ? oe(dt) : m() ? oe(bt, 1) : oe(At, -1);
    });
  }
  wn(mt, (oe) => yn?.(oe));
  var ft = v(mt, 2);
  {
    var K = (oe) => {
      ds(oe, {
        label: "Filters",
        get from() {
          return e(ae);
        },
        children: (ke, Ue) => {
          var De = tm(), Ze = Qe(De), ht = v(f(Ze), 2);
          {
            var ut = (ot) => {
              var pt = em(), xt = Qe(pt), Mt = f(xt), jt = v(xt, 2);
              F((Bt) => j(Mt, Bt), [
                () => e(ve) === null ? "" : le(e(ve), "photo")
              ]), J("click", jt, () => B()()), y(ot, pt);
            };
            G(ht, (ot) => {
              e(me).length && ot(ut);
            });
          }
          var yt = v(Ze, 2), gt = f(yt);
          fd(gt, {
            get dimensions() {
              return e(Ke);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), y(ke, De);
        },
        $$slots: { default: !0 }
      });
    }, we = (oe) => {
      ds(oe, {
        label: "Sort",
        get from() {
          return e(ae);
        },
        children: (ke, Ue) => {
          var De = sm(), Ze = v(Qe(De), 2), ht = f(Ze);
          St(ht, 21, () => e(tt), (pt) => pt.name, (pt, xt) => {
            var Mt = nm();
            let jt;
            var Bt = f(Mt), Nt = f(Bt);
            F(() => {
              jt = Ve(Mt, 1, "item svelte-cmxzsd", null, jt, { on: e(xt) === e(Te) }), fe(Mt, "aria-checked", e(xt) === e(Te)), j(Nt, e(xt).name);
            }), J("click", Mt, () => e(xt) !== e(Te) && k()(e(xt).ways[0].value)), y(pt, Mt);
          });
          var ut = v(ht, 2);
          {
            var yt = (pt) => {
              var xt = am(), Mt = f(xt);
              pc(Mt, () => "Order", () => e(Te).ways, l, k), y(pt, xt);
            };
            G(ut, (pt) => {
              e(Te) && pt(yt);
            });
          }
          var gt = v(ut, 2);
          {
            var ot = (pt) => {
              var xt = rm(), Mt = v(f(xt), 2);
              pc(Mt, () => "Dates", () => pi, i, I), Pa(3, xt, () => S1, () => ({ duration: 200 })), y(pt, xt);
            };
            G(gt, (pt) => {
              i() !== null && pt(ot);
            });
          }
          y(ke, De);
        },
        $$slots: { default: !0 }
      });
    }, Be = (oe) => {
      ds(oe, {
        label: "Style",
        get from() {
          return e(ae);
        },
        children: (ke, Ue) => {
          var De = om(), Ze = f(De);
          gd(Ze, {
            get groups() {
              return M();
            },
            get mix() {
              return P();
            },
            get onmix() {
              return L();
            }
          }), y(ke, De);
        },
        $$slots: { default: !0 }
      });
    }, pe = (oe) => {
      ds(oe, {
        label: "Stacks",
        get from() {
          return e(ae);
        },
        children: (ke, Ue) => {
          var De = lm(), Ze = f(De);
          {
            let ht = /* @__PURE__ */ Y(() => s()?.stacking), ut = /* @__PURE__ */ Y(() => !h() && u() !== null && u() === d());
            pd(Ze, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(ht);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(ut);
              },
              get onstack() {
                return A();
              }
            });
          }
          y(ke, De);
        },
        $$slots: { default: !0 }
      });
    }, Le = (oe) => {
      ds(oe, {
        label: "Keep on this phone",
        get from() {
          return e(ae);
        },
        children: (ke, Ue) => {
          var De = im(), Ze = v(Qe(De), 2);
          z1(Ze, {
            get keeping() {
              return ue();
            },
            get onkeep() {
              return ge();
            },
            get onlook() {
              return U();
            }
          }), y(ke, De);
        },
        $$slots: { default: !0 }
      });
    }, et = (oe) => {
      ds(oe, {
        label: "Zoom",
        get from() {
          return e(ae);
        },
        slim: !0,
        children: (ke, Ue) => {
          C1(ke, {
            get size() {
              return n.size;
            },
            get onzoom() {
              return O();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    G(ft, (oe) => {
      e(X) === "filters" ? oe(K) : e(X) === "sort" ? oe(we, 1) : e(X) === "mix" && M() ? oe(Be, 2) : e(X) === "stacks" ? oe(pe, 3) : e(X) === "keep" && ue() ? oe(Le, 4) : e(X) === "zoom" && oe(et, 5);
    });
  }
  F(
    (oe, ke) => {
      fe(be, "aria-busy", h()), Ae = Ve(be, 1, "svelte-cmxzsd", null, Ae, { loading: h() }), j(qe, oe), j(rt, ke), je = Ve(mt, 1, "glass pill svelte-cmxzsd", null, je, { picking: e(Pe) });
    },
    [
      () => m() ? ir(m().day, "short") : e(ve) === null ? "Photos" : le(e(ve), "photo"),
      () => [
        m() ? e(ve) !== null && le(e(ve), "photo") : e(Me),
        e(xe) > 0 && le(e(xe), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(t, $e), Ct();
}
Ft(["click"]);
function dm(t) {
  const n = [];
  for (let a = 0; a + 4 <= t.length; ) {
    const r = t[a] * 16777216 + t[a + 1] * 65536 + t[a + 2] * 256 + t[a + 3];
    a += 4, n.push(r && a + r <= t.length ? [a, a + r] : null), a += r;
  }
  return n;
}
const Pi = "index.json", fm = /^pictures-(\d+|full)$/, zi = () => navigator.storage.getDirectory();
async function hm() {
  const t = [];
  for await (
    const n of
    /** @type {any} */
    (await zi()).keys()
  ) {
    const a = fm.exec(n)?.[1];
    a && t.push(Oh(a));
  }
  return t;
}
async function vm(t, { create: n = !1 } = {}) {
  const a = await (await zi()).getDirectoryHandle(`pictures-${fi(t)}`, { create: n });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Pi)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const gm = async (t) => (await zi()).removeEntry(`pictures-${fi(t)}`, { recursive: !0 });
async function Ed(t, n, a) {
  const r = await (await t.getFileHandle(n, { create: !0 })).createWritable();
  await r.write(a), await r.close();
}
const pm = Ed, mc = (t, n) => Ed(t, Pi, JSON.stringify(n));
async function mm(t) {
  const n = /* @__PURE__ */ new Set();
  for await (const a of t.keys()) a !== Pi && n.add(a);
  return n;
}
async function _m(t, n) {
  for (const a of n) await t.removeEntry(a);
}
const Td = "photos.keep", bl = "photos.keep.views", bm = 4, wm = 3e4, ym = 5 * 6e4, xm = 3e3, km = 3e7, Us = () => Math.max(0, Number(localStorage.getItem(Td)) || 0), Sm = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Ws extends Error {
}
function Mm({ onState: t, onSaid: n, views: a }) {
  const r = { level: Us(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (S) => {
    Object.assign(r, S), t({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), p = () => navigator.serviceWorker.controller, h = () => p()?.postMessage({ kept: !0 });
  function m() {
    return new Promise((S) => {
      const { port1: R, port2: N } = new MessageChannel();
      R.onmessage = ({ data: q }) => S(q), p().postMessage({ ask: "check" }, [N]);
    });
  }
  async function x() {
    if (!p()) return;
    l = Date.now();
    const S = await m();
    if (n(S), !S.signedOut) {
      if (!S.offline) return g(S.mark);
      l = 0, Us() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function b(S) {
    const R = await fetch("/api/pictures", { signal: S });
    if (!R.ok) throw new Error(`/api/pictures ${R.status}`);
    const N = Ih(await R.json());
    return u({ offers: Dh(N) }), N;
  }
  function g(S = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: R } = s;
    c = !1;
    const N = () => navigator.locks.request("keep", { signal: R }, () => k(R, S));
    return o = o.then(N).catch((q) => {
      if (R.aborted) return;
      const W = q?.name === "QuotaExceededError";
      u({ state: W ? "full" : q instanceof Ws ? "wifi" : "offline" }), !W && !(q instanceof Ws) && (i = setTimeout(() => g(S), wm));
    }), o;
  }
  async function k(S, R) {
    if (S.aborted) return;
    const N = Us();
    u({ level: N });
    for (const ne of await hm()) ne > N && await gm(ne);
    if (h(), !N) return u({ state: "", done: 0, total: 0 });
    const q = await b(S), W = [];
    let ce = 0, te = 0;
    for (const { edge: ne, bytes: Ee, photos: Ce } of q) {
      if (ne > N || !Ce.length) continue;
      const { folder: se, packs: ve } = await vm(ne, { create: !0 }), xe = await mm(se), { good: Ke, missing: me } = Nh(Ce, ve.filter(({ name: _e }) => xe.has(_e)));
      Ke.length < ve.length && await mc(se, Ke);
      for (const { name: _e } of Ke) xe.delete(_e);
      await _m(se, xe);
      const Pe = { folder: se, packs: Ke }, le = Ee / Ce.length;
      te += Ee, ce += le * (Ce.length - me.length);
      for (const _e of Ch(me, Lh(ne))) W.push({ size: Pe, edge: ne, list: _e, each: le });
    }
    if (h(), S.aborted) return;
    const $ = te - ce, ue = new Set(W.map(({ size: ne }) => ne));
    let ge = performance.now();
    if (u({ done: ce, total: te, state: W.length ? "working" : "kept" }), d()) {
      if (W.length) throw new Ws();
      c = A(R);
      return;
    }
    const { quota: U = 1 / 0, usage: X = 0 } = await navigator.storage?.estimate?.() ?? {};
    if ($ > U - X) return u({ state: "full" });
    const ae = $ > km ? await B() : null;
    try {
      await O(S, R);
      const ne = new AbortController(), Ee = AbortSignal.any([S, ne.signal]), Ce = async () => {
        for (let xe; !Ee.aborted && (xe = W.shift()); ) {
          if (d()) throw new Ws();
          if (Us() !== N) return void g();
          await L(xe, Ee), ce += xe.each * xe.list.length, Ee.aborted || u({ done: ce }), !(performance.now() - ge < xm) && (ge = performance.now(), await M(xe.size));
        }
      };
      let se = null;
      const ve = (xe) => {
        se ??= xe, ne.abort();
      };
      await Promise.all(Array.from({ length: bm }, () => Ce().catch(ve)));
      for (const xe of ue) await M(xe).catch(() => {
      });
      if (se) throw se;
    } finally {
      ae?.release().catch(() => {
      });
    }
    S.aborted || u({ state: "kept", done: te });
  }
  async function M({ folder: S, packs: R }) {
    await mc(S, R), h();
  }
  let P = 0;
  async function L({ edge: S, size: R, list: N }, q) {
    const W = await fetch(`/many/${fi(S)}/${N.join(",")}`, { signal: q });
    if (!W.ok) throw new Error(`/many ${W.status}`);
    const ce = new Uint8Array(await W.arrayBuffer()), te = dm(ce);
    if (te.length !== N.length) throw new Error("/many was cut short");
    const $ = te.flatMap((ge, U) => ge ? [{ s: N[U], bytes: ce.subarray(...ge) }] : []);
    if (!$.length || q.aborted) return;
    const ue = `${Date.now().toString(36)}-${P++}`;
    await pm(R.folder, ue, new Blob($.map(({ bytes: ge }) => ge))), R.packs.push({ name: ue, ids: $.map(({ s: ge }) => ge), sizes: $.map(({ bytes: ge }) => ge.length) });
  }
  const I = (S) => `${S} ${JSON.stringify(a().map((R) => R(null)))}`, A = (S) => !!S && localStorage.getItem(bl) !== I(S);
  async function O(S, R) {
    if (!A(R)) return;
    const N = I(R);
    for (const q of a())
      for (let W = null; ; ) {
        if (d()) throw new Ws();
        const ce = await fetch(q(W), { signal: S, priority: "low", headers: { [Ph]: "1" } });
        if (!ce.ok) throw new Error(`the lists ${ce.status}`);
        if (W = (await ce.json()).next, !W) break;
      }
    localStorage.setItem(bl, N);
  }
  async function B() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const D = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > ym) && x();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(S) {
      u({}), navigator.serviceWorker.addEventListener("message", ({ data: R }) => R.news ? x() : n(R)), document.addEventListener("visibilitychange", D), window.addEventListener("online", D), navigator.connection?.addEventListener?.("change", D), S && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, p() || await new Promise((R) => navigator.serviceWorker.addEventListener("controllerchange", R, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : b().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(S) {
      return localStorage.setItem(Td, String(S)), localStorage.removeItem(bl), S && navigator.storage?.persist?.(), u({ level: S, state: S ? "working" : "" }), p() && S ? x() : g();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), Us() > 0 && !!p();
    }
  };
}
const Em = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], _c = "That photo is no longer in the library.", bc = "The file for that photo is not where it should be.", Tm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": _c,
  "/api/reveal 404": _c,
  "/api/reveal 403": bc,
  "/api/reveal 409": bc
};
function Am(t, n = !1) {
  const a = String(t), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Em.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Tm[`${r} ${s}`] ?? o, again: !1 };
    const l = n && a.includes("503 (library)");
    return { text: n ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: n ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Rm(t) {
  const n = t - 1;
  return n * n * n + 1;
}
function Pm(t, { from: n, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Rm } = r, i = getComputedStyle(t), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= t.clientWidth, d /= t.clientHeight;
  var p = zm(t), h = t.clientWidth / a.width / p, m = t.clientHeight / a.height / p, x = n.left + n.width * u, b = n.top + n.height * d, g = a.left + a.width * u, k = a.top + a.height * d, M = (x - g) * h, P = (b - k) * m, L = n.width / a.width, I = n.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + P * P)) : o,
    easing: l,
    css: (A, O) => {
      var B = O * M, D = O * P, S = A + O * L, R = A + O * I;
      return `transform: ${c} translate(${B}px, ${D}px) scale(${S}, ${R});`;
    }
  };
}
function zm(t) {
  if ("currentCSSZoom" in t)
    return (
      /** @type {number} */
      t.currentCSSZoom
    );
  for (var n = t, a = 1; n !== null; )
    a *= +getComputedStyle(n).zoom, n = /** @type {Element | null} */
    n.parentElement;
  return a;
}
const Om = 0.92;
async function Lm(t, n, a) {
  const r = await fetch(t, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, n(s ? Math.min(1, l / s) * Om : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Cm = (t, n, a) => Math.max(t, n) > a ? { state: "full", pixels: t * n } : { state: "failed" }, Nm = (t) => {
  const n = t / 1e6;
  return `${n < 9.95 ? Number(n.toFixed(1)) : Math.round(n)} MP`;
}, Im = (t, n) => !t?.saveData && (t?.type ? ["wifi", "ethernet"].includes(t.type) : n);
var Dm = /* @__PURE__ */ Hn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), Fm = /* @__PURE__ */ Hn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), jm = /* @__PURE__ */ Hn('<path d="M9 5.6v4M9 12.1v.1"></path>'), Bm = /* @__PURE__ */ E('<span class="n svelte-90l7ri"> </span>'), Hm = /* @__PURE__ */ E('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), qm = /* @__PURE__ */ E('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Ym(t, n) {
  Lt(n, !0);
  let a = re(n, "state", 3, null), r = re(
    n,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = re(n, "pixels", 3, 0), o = re(n, "shown", 3, !1), l = re(n, "corner", 19, () => ({ x: 0, y: 0 })), i = re(n, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ Y(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ Y(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var p = qm();
  let h;
  var m = f(p);
  let x;
  var b = f(m);
  {
    var g = (k) => {
      var M = Hm(), P = Qe(M);
      let L;
      var I = v(f(P));
      {
        var A = (ce) => {
          var te = Dm();
          fe(te, "stroke-dasharray", c);
          let $;
          F(() => $ = Yt(te, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(ce, te);
        };
        G(I, (ce) => {
          a() !== "failed" && ce(A);
        });
      }
      var O = v(I);
      {
        var B = (ce) => {
          var te = Fm();
          y(ce, te);
        };
        G(O, (ce) => {
          e(u) && ce(B);
        });
      }
      var D = v(O);
      {
        var S = (ce) => {
          var te = jm();
          y(ce, te);
        };
        G(D, (ce) => {
          a() === "failed" && ce(S);
        });
      }
      var R = v(P, 2), N = f(R), q = v(R, 2);
      {
        var W = (ce) => {
          var te = Bm(), $ = f(te);
          F((ue) => j($, ue), [() => Nm(s())]), y(ce, te);
        };
        G(q, (ce) => {
          a() === "full" && ce(W);
        });
      }
      F(() => {
        L = Ve(P, 0, "svelte-90l7ri", null, L, { spins: a() === "loading" && r() === null }), j(N, e(d));
      }), y(k, M);
    };
    G(b, (k) => {
      o() && k(g);
    });
  }
  wn(m, (k) => yn?.(k)), F(() => {
    h = Yt(p, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ve(m, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), y(t, p), Ct();
}
function Um(t) {
  const n = t.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: t.flatMap((a) => a.shas), stack: n.key };
}
function Wm(t, n) {
  const a = t.filter((r) => r.id !== n.id).map((r) => r.s);
  return { action: "cover", photos: [n.s], over: a };
}
function Km(t) {
  return { action: "remove", photos: [t.s] };
}
function Gm(t, n = []) {
  return { action: "reset", photos: [...t.map((a) => a.s), ...n] };
}
function Xm(t) {
  return t?.endsWith("-alone") ?? !1;
}
const Vm = 25;
function wc(t, n, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of t) {
    const l = sl(o) * a;
    s + kn + l > n && (r.push([]), s = -kn), r.at(-1).push(l), s += kn + l;
  }
  return r;
}
function yc(t, n, a) {
  if (!t.length || n <= 0 || a <= 0)
    return t.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, n / Math.max(...t.map(sl)));
  const o = (d) => {
    const p = wc(t, n, d).length;
    return p * d + kn * (p - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < Vm && r < s; d++) {
    const p = (r + s) / 2;
    o(p) ? r = p : s = p;
  }
  const l = wc(t, n, r), i = (d) => d.reduce((p, h) => p + h, 0) + kn * (d.length - 1), c = (n - Math.max(...l.map(i))) / 2, u = (a - l.length * r - kn * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let h = c;
    return d.map((m) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + p * (r + kn)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return h += m + kn, x;
    });
  });
}
function xc(t, n) {
  if (!t || !n.w || !n.h) return null;
  const a = t.x + t.w / 2 - (n.x + n.w / 2), r = t.y + t.h / 2 - (n.y + n.h / 2);
  return `translate(${a}px, ${r}px) scale(${t.w / n.w}, ${t.h / n.h})`;
}
function Jm(t, n) {
  if (!n || t.length < 2) return -1;
  const a = t.findIndex((r) => r.id === n.id);
  return a >= 0 ? a : Math.min(n.at, t.length - 1);
}
const Yr = { scale: 1, x: 0, y: 0 }, Zm = 8, Qm = 2, $m = 2e-3, e0 = 0.01, t0 = 33, n0 = (t, n, a) => Math.max(Zm, Qm * n / (Math.max(t.w, t.h, 1) * a)), a0 = 2.5, r0 = ({ deltaY: t, deltaMode: n, ctrlKey: a }) => Math.exp(-t * (n === 1 ? t0 : 1) * (a && Math.abs(t) < 50 ? e0 : $m));
function kc(t, n, a, r) {
  const s = Math.max(0, (n - a) / 2);
  return Math.min(Math.max(t, Math.min(0, -s - r)), Math.max(0, s - r));
}
function Qs(t, n, a, r, s) {
  return t.scale <= 1 ? Yr : {
    scale: t.scale,
    x: kc(t.x + n, r.w * t.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: kc(t.y + a, r.h * t.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function s0(t, n, a, r, s, o) {
  const l = Math.min(Math.max(t.scale * n, 1), o), i = l / t.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return Qs({ ...t, scale: l }, (c - t.x) * (1 - i), (u - t.y) * (1 - i), r, s);
}
const o0 = 8, l0 = 300, i0 = 40, c0 = 60;
function u0({ onpinch: t, onpan: n, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, g] = [...s.values()];
    return g ? { x: (b.x + g.x) / 2, y: (b.y + g.y) / 2, gap: Math.max(1, Math.hypot(b.x - g.x, b.y - g.y)) } : b && { ...b, gap: 0 };
  }
  function p({ pointerId: b, clientX: g, clientY: k, timeStamp: M }) {
    s.set(b, { x: g, y: k }), i = s.size > 1, l = { x: g, y: k }, c = { x: 0, y: 0, at: M }, o = d();
  }
  function h({ pointerId: b, clientX: g, clientY: k, timeStamp: M }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: g, y: k }), !i) {
      if (Math.hypot(g - l.x, k - l.y) < o0) return;
      i = !0, o = d(), c.at = M;
      return;
    }
    const P = d(), [L, I] = [P.x - o.x, P.y - o.y];
    if (s.size > 1) t(P.gap / o.gap, o, L, I);
    else {
      const A = Math.max(1, M - c.at);
      c = { x: c.x * 0.3 + L / A * 0.7, y: c.y * 0.3 + I / A * 0.7, at: M }, n(L, I);
    }
    o = P;
  }
  function m({ pointerId: b, clientX: g, clientY: k, timeStamp: M }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - c.at < c0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const P = u !== null && M - u.at < l0 && Math.hypot(g - u.x, k - u.y) < i0;
    u = P ? null : { x: g, y: k, at: M }, r({ x: g, y: k }, P);
  }
  function x({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: p, move: h, up: m, cancel: x, moved: () => i };
}
const wl = (t) => {
  var n = d0();
  y(t, n);
};
var d0 = /* @__PURE__ */ Hn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), f0 = /* @__PURE__ */ E('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), h0 = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), v0 = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), g0 = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), p0 = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), m0 = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), _0 = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), b0 = /* @__PURE__ */ E("<div><!> <!></div>"), w0 = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), y0 = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), x0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), k0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), S0 = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), M0 = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), E0 = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function T0(t, n) {
  Lt(n, !0);
  const a = (Q, Re = Wt, He = Wt, Et = Wt) => {
    var zt = h0(), Gt = Qe(zt), nn = v(Gt, 2);
    let Rn;
    var _r = v(nn, 2);
    {
      var Za = (ra) => {
        var an = f0();
        F(() => fe(an, "src", e(Xe))), Pt("load", an, (fn) => {
          const In = (
            /** @type {HTMLImageElement} */
            fn.currentTarget
          );
          In.classList.add("loaded"), _(me, Math.max(In.naturalWidth, In.naturalHeight), !0), _(_e, Cm(In.naturalWidth, In.naturalHeight, Ju));
        }), Pt("error", an, Be), y(ra, an);
      };
      G(_r, (ra) => {
        Re().id === e(le) && e(Xe) && e(tt) === e(le) && ra(Za);
      });
    }
    F(
      (ra, an, fn) => {
        fe(Gt, "src", ra), fe(Gt, "decoding", _n && !Et() ? "async" : "sync"), fe(nn, "src", an), fe(nn, "decoding", e(U) >= 0 ? "sync" : "async"), Rn = Ve(nn, 1, "svelte-5g1i2z", null, Rn, fn);
      },
      [
        () => _s(Re().s),
        () => jo(Re().s, Math.max(He().w, He().h) * devicePixelRatio),
        () => ({ loaded: e(ce).has(Re().id) })
      ]
    ), Pt("load", nn, () => _(ce, new Set(e(ce)).add(Re().id), !0)), y(Q, zt);
  };
  let r = re(n, "frames", 19, () => []), s = re(n, "cover", 3, null), o = re(n, "origin", 3, null), l = re(n, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(n, "caption", 3, async () => null), c = re(n, "onsameday", 3, null), u = re(n, "name", 3, null), d = re(n, "onfix", 3, () => {
  }), p = re(n, "fixing", 3, !1), h = re(n, "still", 3, !1), m = re(n, "back", 3, !1), x = re(n, "forward", 3, !1), b = re(n, "onstep", 3, () => {
  }), g = re(n, "onreveal", 3, null), k = re(n, "ontakeout", 3, null), M = re(n, "seeingOut", 3, !1), P = re(n, "onclose", 3, () => {
  }), L = /* @__PURE__ */ V(qt(document.documentElement.clientWidth)), I = /* @__PURE__ */ V(qt(document.documentElement.clientHeight));
  const A = 84, O = 44, B = /* @__PURE__ */ Y(() => e(L) < 640), D = /* @__PURE__ */ Y(() => e(B) ? 64 : 28), S = /* @__PURE__ */ Y(() => e(B) ? 12 : 72), R = /* @__PURE__ */ Y(() => r().length > 1), N = /* @__PURE__ */ Y(() => e(R) ? `${r().length} photos in this stack` : "One photo"), q = /* @__PURE__ */ Y(() => r().findIndex((Q) => Q.id === s()));
  let W = /* @__PURE__ */ V(null), ce = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set()));
  const te = /* @__PURE__ */ Y(() => Math.max(0, e(L) - e(S) * 2)), $ = /* @__PURE__ */ Y(() => Math.max(0, e(I) - e(D) - A)), ue = /* @__PURE__ */ Y(() => yc(r(), e(te), e($)));
  let ge = /* @__PURE__ */ V(null);
  const U = /* @__PURE__ */ Y(() => Jm(r(), e(ge))), X = /* @__PURE__ */ Y(() => e(ue).map((Q, Re) => Re === e(U) ? yc([r()[Re]], e(te), e($))[0] : Q)), ae = /* @__PURE__ */ Y(() => e(U) >= 0 ? `${e(U) + 1} of ${r().length}` : `${r().length} photos`), ne = /* @__PURE__ */ Y(() => r()[e(U) >= 0 ? e(U) : Math.max(0, e(q))]), Ee = 200, Ce = 500, se = /* @__PURE__ */ Y(() => e(R) ? e(U) : 0);
  let ve = /* @__PURE__ */ V(Yr), xe = /* @__PURE__ */ V(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ke = /* @__PURE__ */ V(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), me = /* @__PURE__ */ V(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Pe = /* @__PURE__ */ V(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), le = /* @__PURE__ */ V(null), _e = /* @__PURE__ */ V(
    { state: null }
    // what has become of that one, for `Detail`
  ), Xe = /* @__PURE__ */ V(null), tt = /* @__PURE__ */ V(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Te = /* @__PURE__ */ Y(() => ({ w: e(L), h: e(I) })), Me = (Q) => ({
    ...e(X)[Q],
    x: e(X)[Q].x + e(S),
    y: e(X)[Q].y + e(D)
  });
  function Je(Q) {
    e(se) < 0 || e(Kt) || (Q.preventDefault(), !e(Pe) && (ot(), tn(), Ge(r0(Q), { x: Q.clientX, y: Q.clientY })));
  }
  function Ge(Q, Re) {
    const He = Me(e(se)), Et = n0(He, e(Oe) === e(le) ? e(me) : 0, devicePixelRatio);
    _(ve, s0(e(ve), Q, Re, He, e(Te), Et)), e(Oe) === e(le) && e(_e).state === "failed" && performance.now() - we > ft && oi(K);
  }
  const it = 300, lt = 300;
  let kt = 1, ze = null, $e = !1, he = 0, be = 0, Ae = 0, qe = !1, ct = !1, rt = /* @__PURE__ */ V(
    !1
    // a double tap's change of size is seen to happen
  );
  const st = u0({
    onpinch(Q, Re, He, Et) {
      if (e(Kt) || e(xe) > 1.01) return;
      if (e(se) >= 0) {
        const nn = Me(e(se)), Rn = ze && {
          x: nn.x + nn.w / 2 + e(ve).x + ze.x * nn.w * e(ve).scale,
          y: nn.y + nn.h / 2 + e(ve).y + ze.y * nn.h * e(ve).scale
        };
        Ge(Q, Rn ?? Re), _(ve, Qs(e(ve), He, Et, nn, e(Te)));
        return;
      }
      if (kt *= Q, kt < 1.06) return;
      const zt = dt(Re), Gt = Me(zt);
      ze = {
        x: (Re.x - Gt.x) / Gt.w - 0.5,
        y: (Re.y - Gt.y) / Gt.h - 0.5
      }, Mt(zt, !1);
    },
    onpan(Q, Re) {
      e(se) >= 0 && e(xe) <= 1.01 && _(ve, Qs(e(ve), Q, Re, Me(e(se)), e(Te)));
    },
    onthrow(Q, Re) {
      if (e(se) < 0 || e(ve).scale <= 1 || Ze()) return;
      let He = performance.now();
      const Et = (zt) => {
        const Gt = Math.min(Math.max(zt - He, 0), 32);
        if (He = zt, Ae = 0, e(se) < 0 || e(Kt)) return;
        const nn = e(ve);
        if (_(ve, Qs(e(ve), Q * Gt, Re * Gt, Me(e(se)), e(Te))), Gt && e(
          ve
          // at its edge
        ).x === nn.x && e(ve).y === nn.y) return;
        const Rn = Math.exp(-Gt / lt);
        [Q, Re] = [Q * Rn, Re * Rn], Math.hypot(Q, Re) > 0.03 && (Ae = requestAnimationFrame(Et));
      };
      Ae = requestAnimationFrame(Et);
    },
    ontap(Q, Re) {
      if ($e) return ua();
      !Re || e(se) < 0 || e(Kt) || e(xe) > 1.01 || (he = performance.now() + it, ot(), _(rt, !Ze()), e(ve).scale > 1 ? _(ve, Yr) : Ge(a0, Q));
    }
  });
  function ee() {
    cancelAnimationFrame(Ae), Ae = 0, clearTimeout(be);
  }
  function ie(Q) {
    Q.target.closest(".lane, .actions, .tools") || (qe = Ae !== 0, ee(), _(rt, !1), kt = 1, ze = null, $e = !Q.target.closest(".frame"), st.down(Q));
  }
  function Ie(Q) {
    if (Q.pointerType !== "touch") return je();
    st.up(Q), (st.moved() || qe) && (he = performance.now() + it);
  }
  function Fe(Q, Re) {
    performance.now() < he || (Q !== e(U) ? Mt(Q, Re.detail === 0) : ct && Re.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(U) >= 0 && !e(Kt) && jt(), it)) : jt());
  }
  function vt(Q) {
    e(ve).scale <= 1 || _(Pe, { x: Q.clientX, y: Q.clientY, gone: !1 }, !0);
  }
  function mt(Q) {
    if (!e(Pe)) return;
    const [Re, He] = [Q.clientX - e(Pe).x, Q.clientY - e(Pe).y];
    !e(Pe).gone && Math.hypot(Re, He) < 4 || (_(ve, Qs(e(ve), Re, He, Me(e(se)), e(Te))), _(Pe, { x: Q.clientX, y: Q.clientY, gone: !0 }, !0));
  }
  function je() {
    if (e(Pe)?.gone) {
      const Q = (Re) => Re.stopPropagation();
      window.addEventListener("click", Q, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Q, { capture: !0 }));
    }
    _(Pe, null);
  }
  const Oe = /* @__PURE__ */ Y(() => r()[e(se)]?.id);
  Rt(() => {
    e(Oe), _(ve, Yr), _(Pe, null), _(rt, !1), ee(), hn(() => e(_e).state) === "loading" && _(le, null);
  });
  function dt({ x: Q, y: Re }) {
    const He = (Et) => {
      const zt = Me(Et);
      return Math.hypot(zt.x + zt.w / 2 - Q, zt.y + zt.h / 2 - Re);
    };
    return r().reduce((Et, zt, Gt) => He(Gt) < He(Et) ? Gt : Et, 0);
  }
  const bt = () => !_n || Im(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), At = /* @__PURE__ */ Y(() => {
    const Q = e(ve).scale * e(xe);
    if (e(Kt) || Q <= 1.01 && (e(se) < 0 || !bt())) return null;
    const { x: Re, y: He } = e(Ke), Et = window.visualViewport, zt = e(se) < 0 ? dt({ x: Re + Et.width / 2, y: He + Et.height / 2 }) : e(se);
    return e(X)[zt] && jh(Math.max(e(X)[zt].w, e(X)[zt].h) * devicePixelRatio * Q) ? r()[zt].id : null;
  });
  Rt(() => {
    const Q = e(At) ?? (e(se) >= 0 && !e(Kt) && bt() ? e(Oe) : null);
    if (!Q) return;
    const Re = setTimeout(() => _(le, Q, !0), e(At) ? Ee : Ce);
    return () => clearTimeout(Re);
  }), Rt(() => {
    e(At) && _(tt, e(At), !0);
  });
  const ft = 1e3;
  let K = /* @__PURE__ */ V(0), we = 0;
  function Be() {
    we = performance.now(), _(_e, { state: "failed" });
  }
  Rt(() => {
    e(K);
    const Q = e(le), Re = hn(() => r().find((zt) => zt.id === Q)?.s);
    if (_(me, 0), _(_e, { state: null }), !Re) return;
    const He = new AbortController();
    let Et = null;
    return _(_e, { state: "loading", share: null }), Lm(Bh(Re), (zt) => !He.signal.aborted && _(_e, { state: "loading", share: zt }), He.signal).then((zt) => {
      He.signal.aborted || (zt ? _(Xe, Et = URL.createObjectURL(zt), !0) : _(_e, { state: "most" }));
    }).catch(() => He.signal.aborted || Be()), () => {
      He.abort(), _(Xe, null), Et && URL.revokeObjectURL(Et);
    };
  }), vn(() => {
    const Q = window.visualViewport, Re = () => {
      e(xe) !== Q.scale && tn(), _(xe, Q.scale, !0), _(Ke, { x: Q.offsetLeft, y: Q.offsetTop });
    };
    Re();
    for (const He of ["resize", "scroll"]) Q.addEventListener(He, Re);
    return () => {
      for (const He of ["resize", "scroll"]) Q.removeEventListener(He, Re);
    };
  });
  function pe(Q, Re, He) {
    const Et = Q.id === s() || He === e(U) ? o() : l().get(Q.id);
    return Et ? xc(
      {
        x: Et.left - e(S),
        y: Et.top - e(et) - e(D),
        w: Et.width,
        h: Et.height
      },
      Re
    ) : null;
  }
  let Le = window.scrollY, et = /* @__PURE__ */ V(0);
  Rt(() => {
    o(), Le = window.scrollY;
  });
  let oe = /* @__PURE__ */ V(null);
  const ke = /* @__PURE__ */ Y(() => e(ne)?.id);
  Rt(() => {
    const Q = e(ke);
    let Re = !0;
    const He = setTimeout(
      async () => {
        const Et = await i()(Q);
        Re && _(oe, Et, !0);
      },
      90
    );
    return () => {
      Re = !1, clearTimeout(He);
    };
  });
  const Ue = 220, De = 110, Ze = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ht = /* @__PURE__ */ V(null), ut = null, yt = 0;
  const gt = (Q) => e(W)?.querySelectorAll(".frame")[Q];
  function ot() {
    ut?.cancel(), ut = null, _(ht, null);
  }
  async function pt(Q, Re) {
    const He = e(W).querySelector(".frames").getBoundingClientRect(), Et = gt(Q).getBoundingClientRect();
    if (ot(), _(ge, Re, !0), Ze() || (_(ht, r()[Q].id, !0), await Ar(), !e(
      W
      // closed meanwhile
    ))) return;
    const zt = {
      x: Et.left - He.left,
      y: Et.top - He.top,
      w: Et.width,
      h: Et.height
    }, Gt = gt(Q)?.animate({ transform: [xc(zt, e(X)[Q]) ?? "none", "none"] }, {
      duration: Ue,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Gt) return ot();
    ut = Gt, Gt.onfinish = () => ut === Gt && ot();
  }
  let xt = !1;
  function Mt(Q, Re) {
    e(Kt) || (xt = Re, pt(Q, { id: r()[Q].id, at: Q }), e(W).focus({ preventScroll: !0 }));
  }
  async function jt() {
    const Q = e(U);
    _(ve, Yr), await pt(Q, null), xt && e(W) && gt(Q)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Bt(Q) {
    const Re = e(U) + Q;
    Re < 0 || Re >= r().length || (ot(), _(ge, { id: r()[Re].id, at: Re }, !0));
  }
  Rt(() => {
    e(U), r().length < 2 && _(ge, null), Ar().then(() => {
      document.activeElement === document.body && e(W)?.focus({ preventScroll: !0 });
    });
  });
  const Nt = 1600;
  let rn = /* @__PURE__ */ V(!1), Ht = 0;
  function tn() {
    _(rn, !1), clearTimeout(Ht), Ht = setTimeout(() => _(rn, !0), Nt);
  }
  const ea = 220;
  let Kt = /* @__PURE__ */ V(!1), Sn = 0;
  const Yn = 2400, ca = /* @__PURE__ */ Y(() => e(_e).state !== null && e(_e).state !== "loading");
  let Un = /* @__PURE__ */ V(!1);
  Rt(() => {
    if (!e(ca)) return;
    _(Un, !0);
    const Q = setTimeout(() => _(Un, !1), Yn);
    return () => {
      clearTimeout(Q), _(Un, !1);
    };
  });
  const Ka = /* @__PURE__ */ Y(() => e(_e).state !== null && e(ve).scale * e(xe) > 1.01 && !e(Kt) && (e(se) < 0 || e(Oe) === e(le)) && (!e(ca) || e(Un) || !e(rn)));
  function ua() {
    e(Kt) || (ot(), _(ve, Yr), _(et, window.scrollY - Le), _(Kt, !0), Sn = setTimeout(P(), ea));
  }
  function zr(Q, Re = !1) {
    if (e(Kt)) return;
    if (e(U) < 0) {
      b()(Q, Re);
      return;
    }
    const He = performance.now();
    Re && He - yt < De || (yt = He, Bt(Q));
  }
  function Ds(Q) {
    const Re = [...e(W).querySelectorAll("button:not(:disabled)")].filter((zt) => zt.checkVisibility({ visibilityProperty: !0 })), He = Re.indexOf(document.activeElement), Et = He >= 0 || document.activeElement === e(W);
    (Q.shiftKey ? He > 0 : Et && He < Re.length - 1) || (Q.preventDefault(), Re.at(Q.shiftKey ? -1 : 0)?.focus());
  }
  function Or(Q) {
    if (!(Q.altKey || Q.ctrlKey || Q.metaKey)) {
      if (Q.key === "Tab") {
        Ds(Q);
        return;
      }
      if (Q.key === "Escape") {
        e(ve).scale > 1 ? _(ve, Yr) : e(U) >= 0 && !e(Kt) ? jt() : ua();
        return;
      }
      if ((Q.key === "Enter" || Q.key === " ") && Q.target === e(W)) {
        if (Q.preventDefault(), Q.repeat || !e(R)) return;
        e(U) >= 0 ? jt() : Mt(Math.max(0, e(q)), !1);
        return;
      }
      Q.key !== "ArrowLeft" && Q.key !== "ArrowRight" || (Q.preventDefault(), zr(Q.key === "ArrowLeft" ? -1 : 1, Q.repeat));
    }
  }
  function vr(Q) {
    if (!(Q.button !== 0 || !e(W).contains(Q.target))) {
      if (ct = Q.pointerType === "touch", ct) return ie(Q);
      Q.target.closest(".frame.near") && vt(Q), Q.target.closest(".frame, .lane, .actions") || ua();
    }
  }
  vn(() => oo(ua)), Rt(() => e(U) >= 0 ? oo(() => !e(Kt) && jt()) : void 0), vn(() => (e(W)?.focus(), tn(), () => {
    ut?.cancel(), ee(), clearTimeout(Ht), clearTimeout(Sn);
  }));
  var dn = E0();
  Pt("keydown", ln, Or), Pt("pointerdown", ln, vr), Pt("pointermove", ln, (Q) => (tn(), Q.pointerType === "touch" ? st.move(Q) : mt(Q))), Pt("pointerup", ln, Ie), Pt("pointercancel", ln, (Q) => (st.cancel(Q), je()));
  let gr, pr;
  var wa = f(dn);
  let We, za;
  St(wa, 31, r, (Q) => Q.id, (Q, Re, He) => {
    var Et = b0();
    let zt, Gt;
    var nn = f(Et);
    {
      var Rn = (an) => {
        var fn = v0(), In = f(fn);
        a(In, () => e(Re), () => e(X)[e(He)], () => e(He) === e(q)), F(() => fe(fn, "aria-label", e(He) === e(U) ? "Back to the whole stack" : `Enlarge photo ${e(He) + 1} of ${r().length}${e(He) === e(q) ? ", the cover" : ""}`)), J("click", fn, (Qa) => Fe(e(He), Qa)), y(an, fn);
      }, _r = (an) => {
        var fn = g0(), In = f(fn);
        a(In, () => e(Re), () => e(X)[e(He)], () => !0), y(an, fn);
      };
      G(nn, (an) => {
        e(R) ? an(Rn) : an(_r, -1);
      });
    }
    var Za = v(nn, 2);
    {
      var ra = (an) => {
        var fn = _0();
        let In;
        var Qa = f(fn);
        {
          var is = (C) => {
            var H = p0(), Z = f(H);
            wl(Z), y(C, H);
          }, w = (C) => {
            var H = m0(), Z = f(H);
            wl(Z), J("click", H, () => d()("cover", e(Re))), y(C, H);
          };
          G(Qa, (C) => {
            e(He) === e(q) ? C(is) : C(w, -1);
          });
        }
        var T = v(Qa, 2);
        F(() => In = Ve(fn, 1, "tools svelte-5g1i2z", null, In, {
          small: e(X)[e(He)].w < 264,
          tiny: e(X)[e(He)].w < 130
        })), J("click", T, () => d()("remove", e(Re))), y(an, fn);
      };
      G(Za, (an) => {
        e(R) && u() && an(ra);
      });
    }
    F(
      (an, fn) => {
        zt = Ve(Et, 1, "frame svelte-5g1i2z", null, zt, an), Gt = Yt(Et, "", Gt, fn);
      },
      [
        () => ({
          cover: e(He) === e(q),
          large: e(He) === e(U),
          top: e(Re).id === e(ht),
          near: e(He) === e(se) && e(ve).scale > 1,
          eased: e(He) === e(se) && e(rt),
          held: e(He) === e(se) && e(Pe) !== null,
          flies: e(He) === e(q) || l().has(e(Re).id) || e(Kt) && e(He) === e(U)
        }),
        () => ({
          left: `${e(X)[e(He)].x ?? ""}px`,
          top: `${e(X)[e(He)].y ?? ""}px`,
          width: `${e(X)[e(He)].w ?? ""}px`,
          height: `${e(X)[e(He)].h ?? ""}px`,
          "--flight": pe(e(Re), e(X)[e(He)], e(He)),
          scale: e(He) === e(se) && e(ve).scale > 1 ? e(ve).scale : null,
          translate: e(He) === e(se) && e(ve).scale > 1 ? `${e(ve).x}px ${e(ve).y}px` : null
        })
      ]
    ), gh(Et, () => Pm, () => ({ duration: e(U) >= 0 || Ze() ? 0 : 220 })), y(Q, Et);
  });
  var mr = v(wa, 2);
  let Ga;
  var Xa = f(mr);
  {
    var Va = (Q) => {
      var Re = w0(), He = f(Re);
      F(() => j(He, e(ae))), y(Q, Re);
    };
    G(Xa, (Q) => {
      e(R) && Q(Va);
    });
  }
  var Lr = v(Xa, 2), as = f(Lr), ta = v(Lr, 2);
  {
    var rs = (Q) => {
      var Re = y0(), He = Qe(Re);
      let Et;
      var zt = f(He);
      wl(zt);
      var Gt = v(zt, 1, !0), nn = v(He, 2), Rn = f(nn);
      F(() => {
        Et = Ve(He, 1, "crown svelte-5g1i2z", null, Et, { on: e(U) === e(q) }), fe(He, "aria-disabled", e(U) === e(q)), j(Gt, e(U) === e(q) ? "Cover" : "Make cover"), j(Rn, e(B) ? "Take out" : "Take out of stack");
      }), J("click", He, () => e(U) !== e(q) && d()("cover", e(ne))), J("click", nn, () => d()("remove", e(ne))), y(Q, Re);
    }, Cr = (Q) => {
      var Re = x0(), He = v(f(Re)), Et = f(He);
      F(
        (zt) => {
          Re.disabled = !e(oe)?.day, j(Et, zt);
        },
        [() => e(oe)?.day ? wt(e(oe).count) : ""]
      ), J("click", Re, () => c()(s())), y(Q, Re);
    };
    G(ta, (Q) => {
      e(U) >= 0 && u() ? Q(rs) : c() && Q(Cr, 1);
    });
  }
  var Nr = v(ta, 2);
  {
    var ss = (Q) => {
      var Re = k0();
      F(() => fe(Re, "title", e(R) && e(U) < 0 ? "Show the cover in its folder" : null)), J("click", Re, () => g()(e(ne))), y(Q, Re);
    };
    G(Nr, (Q) => {
      g() && !(e(B) && e(U) >= 0) && Q(ss);
    });
  }
  var os = v(Nr, 2);
  {
    var ls = (Q) => {
      var Re = S0(), He = f(Re);
      F(() => j(He, M() ? "Put back" : "Take out")), J("click", Re, () => k()(e(ne))), y(Q, Re);
    };
    G(os, (Q) => {
      k() && (!e(R) || e(U) >= 0) && Q(ls);
    });
  }
  var Oa = v(os, 2);
  {
    var Ir = (Q) => {
      var Re = M0(), He = f(Re);
      F(() => j(He, e(R) ? "Reset stack" : "Put back in stack")), J("click", Re, () => d()("reset")), y(Q, Re);
    }, Ja = /* @__PURE__ */ Y(() => e(U) < 0 && u() && (e(R) || Xm(u())));
    G(Oa, (Q) => {
      e(Ja) && Q(Ir);
    });
  }
  wn(mr, (Q) => yn?.(Q));
  var Dr = v(mr, 2);
  Ym(Dr, Th(() => e(_e), {
    get shown() {
      return e(Ka);
    },
    get corner() {
      return e(Ke);
    },
    get pinch() {
      return e(xe);
    }
  }));
  var na = v(Dr, 2);
  let Fr, jr;
  var La = f(na);
  wn(La, (Q) => yn?.(Q));
  var Jt = v(na, 2);
  let aa, An;
  var Wn = f(Jt);
  wn(Wn, (Q) => yn?.(Q));
  var ya = v(Jt, 2);
  let Br;
  var xa = f(ya);
  wn(xa, (Q) => yn?.(Q)), Bn(dn, (Q) => _(W, Q), () => e(W)), F(
    (Q) => {
      gr = Ve(dn, 1, "glass pane svelte-5g1i2z", null, gr, {
        resting: e(rn),
        leaving: e(Kt),
        still: h(),
        fixing: p()
      }), fe(dn, "aria-label", e(N)), pr = Yt(dn, "", pr, {
        "--leave": "220ms",
        "touch-action": e(xe) > 1.01 ? "auto" : "none"
      }), We = Ve(wa, 1, "frames svelte-5g1i2z", null, We, { one: e(U) >= 0, moving: e(ht) !== null }), za = Yt(wa, "", za, { inset: `${e(D) ?? ""}px ${e(S) ?? ""}px 84px` }), Ga = Ve(mr, 1, "glass actions svelte-5g1i2z", null, Ga, { narrow: e(B) }), j(as, Q), Fr = Ve(na, 1, "lane svelte-5g1i2z", null, Fr, { narrow: e(B) }), jr = Yt(na, "", jr, {
        width: "44px",
        left: `${(e(B) ? e(S) : (e(S) - O) / 2) ?? ""}px`
      }), fe(La, "title", `${e(U) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), fe(La, "aria-label", e(U) >= 0 ? "Previous in this stack" : "Previous"), La.disabled = e(U) >= 0 ? e(U) === 0 : !m(), aa = Ve(Jt, 1, "lane svelte-5g1i2z", null, aa, { narrow: e(B) }), An = Yt(Jt, "", An, {
        width: "44px",
        right: `${(e(B) ? e(S) : (e(S) - O) / 2) ?? ""}px`
      }), fe(Wn, "title", `${e(U) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), fe(Wn, "aria-label", e(U) >= 0 ? "Next in this stack" : "Next"), Wn.disabled = e(U) >= 0 ? e(U) === r().length - 1 : !x(), Br = Yt(ya, "", Br, {
        width: "44px",
        right: `${(e(B) ? e(S) : (e(S) - O) / 2) ?? ""}px`
      }), fe(xa, "title", e(U) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(oe)?.day ? ir(e(oe).day, e(B) ? "short" : "long") : ""
    ]
  ), Pt("wheel", dn, Je), J("click", La, () => zr(-1)), J("click", Wn, () => zr(1)), J("click", xa, ua), Rr(dn, "clientWidth", (Q) => _(L, Q)), Rr(dn, "clientHeight", (Q) => _(I, Q)), y(t, dn), Ct();
}
Ft(["click"]);
var A0 = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), R0 = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), P0 = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), z0 = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function O0(t, n) {
  Lt(n, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Vt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = z0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var m = A0(), x = f(m);
      F(() => j(x, e(s))), y(h, m);
    }, p = (h) => {
      var m = Qn(), x = Qe(m);
      {
        var b = (k) => {
          var M = R0(), P = f(M);
          F(
            (L) => j(P, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${L ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, M);
        }, g = (k) => {
          var M = P0(), P = f(M), L = f(P), I = v(P, 2), A = f(I);
          F(
            (O) => {
              j(L, O), j(A, e(a).command);
            },
            [() => wt(e(a).worklist)]
          ), y(k, M);
        };
        G(x, (k) => {
          e(a).worklist === 0 ? k(b) : k(g, -1);
        });
      }
      y(h, m);
    };
    G(u, (h) => {
      e(s) ? h(d) : e(a) && h(p, 1);
    });
  }
  F(() => {
    i.disabled = e(r), j(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), y(t, l), Ct();
}
Ft(["click"]);
var L0 = /* @__PURE__ */ E("<button> </button>"), C0 = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), N0 = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), I0 = /* @__PURE__ */ Hn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), D0 = /* @__PURE__ */ Hn('<path d="m4 4 8 8M12 4l-8 8"></path>'), F0 = /* @__PURE__ */ Hn('<circle cx="8" cy="8"></circle>'), j0 = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), B0 = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), H0 = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), q0 = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Y0(t, n) {
  Lt(n, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ Y(() => e(r)?.state === "running"), u = /* @__PURE__ */ Y(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => e(r)?.steps.find((ne) => ne.state === "failed"));
  Rt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const ne = await Vt.rebuildStatus();
      _(r, ne, !0), _(o, null), ne.state === "done" && ne.started_at !== e(i) && (_(i, ne.started_at, !0), n.oncomplete?.());
    } catch (ne) {
      _(o, String(ne), !0);
    }
  }
  vn(() => {
    p();
  }), Rt(() => {
    if (!e(c)) return;
    const ne = setInterval(p, 700);
    return () => clearInterval(ne);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Vt.rebuild(), !0);
    } catch (ne) {
      _(o, String(ne), !0);
    }
  }
  var m = q0(), x = Qe(m), b = f(x), g = f(b), k = v(b, 2);
  {
    var M = (ne) => {
      var Ee = L0();
      let Ce;
      var se = f(Ee);
      F(() => {
        Ce = Ve(Ee, 1, "link svelte-1xjbga", null, Ce, { bad: e(r).state === "failed" }), j(se, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", Ee, () => _(s, !0)), y(ne, Ee);
    };
    G(k, (ne) => {
      e(r) && e(r).state !== "idle" && ne(M);
    });
  }
  var P = v(x, 2), L = f(P), I = f(L), A = f(I), O = v(I, 2);
  {
    var B = (ne) => {
      var Ee = C0(), Ce = f(Ee);
      F(() => j(Ce, e(o))), y(ne, Ee);
    };
    G(O, (ne) => {
      e(o) && ne(B);
    });
  }
  var D = v(O, 2), S = f(D);
  {
    var R = (ne) => {
      var Ee = un();
      F(() => j(Ee, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(ne, Ee);
    }, N = (ne) => {
      var Ee = un("The grid now matches your rules.");
      y(ne, Ee);
    }, q = (ne) => {
      var Ee = un("This can take a few minutes. You can close this and it carries on.");
      y(ne, Ee);
    };
    G(S, (ne) => {
      e(r)?.state === "failed" ? ne(R) : e(r)?.state === "done" ? ne(N, 1) : e(c) && ne(q, 2);
    });
  }
  var W = v(D, 2);
  {
    var ce = (ne) => {
      var Ee = N0(), Ce = f(Ee);
      F(() => j(Ce, e(r).error)), y(ne, Ee);
    };
    G(W, (ne) => {
      e(r)?.state === "failed" && ne(ce);
    });
  }
  var te = v(W, 2);
  St(te, 21, () => e(r)?.steps ?? [], Ma, (ne, Ee) => {
    var Ce = B0(), se = f(Ce), ve = f(se), xe = f(ve);
    {
      var Ke = (it) => {
        var lt = I0();
        y(it, lt);
      }, me = (it) => {
        var lt = D0();
        y(it, lt);
      }, Pe = (it) => {
        var lt = F0();
        F(() => fe(lt, "r", e(Ee).state === "running" ? 4 : 2)), y(it, lt);
      };
      G(xe, (it) => {
        e(Ee).state === "done" ? it(Ke) : e(Ee).state === "failed" ? it(me, 1) : it(Pe, -1);
      });
    }
    var le = v(se, 2), _e = f(le), Xe = v(_e), tt = f(Xe), Te = v(le, 2), Me = f(Te), Je = v(Te, 2);
    {
      var Ge = (it) => {
        var lt = j0(), kt = v(f(lt), 2), ze = f(kt);
        F(
          ($e) => {
            lt.open = e(Ee).state === "failed", j(ze, $e);
          },
          [() => e(Ee).log.join(`
`)]
        ), y(it, lt);
      };
      G(Je, (it) => {
        e(Ee).log.length && it(Ge);
      });
    }
    F(() => {
      Ve(Ce, 1, el(e(Ee).state), "svelte-1xjbga"), j(_e, a[e(Ee).name] ?? e(Ee).name), j(tt, `, ${e(Ee).state ?? ""}`), j(Me, e(Ee).seconds === null ? "" : e(Ee).seconds + " s");
    }), y(ne, Ce);
  });
  var $ = v(te, 2);
  {
    var ue = (ne) => {
      var Ee = H0(), Ce = v(f(Ee), 6), se = f(Ce);
      F(() => j(se, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(ne, Ee);
    };
    G($, (ne) => {
      e(u) && ne(ue);
    });
  }
  var ge = v($, 2), U = f(ge), X = f(U), ae = v(U, 2);
  ni(ae), Bn(P, (ne) => _(l, ne), () => e(l)), F(() => {
    b.disabled = e(c), j(g, e(c) ? "Applying…" : "Apply to grid"), j(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(X, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), J("click", b, h), Pt("close", P, () => _(s, !1)), J("click", P, (ne) => ne.target === e(l) && _(s, !1)), J("click", ae, () => _(s, !1)), y(t, m), Ct();
}
Ft(["click"]);
var U0 = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Sc = /* @__PURE__ */ E("<option> </option>"), W0 = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), K0 = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function G0(t, n) {
  Lt(n, !0);
  let a = re(n, "candidate", 3, null), r = re(n, "saving", 3, !1), s = re(n, "counts", 3, null), o = re(n, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ Y(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ Y(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ Y(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const L = s().candidate_excluded_paths - s().excluded_paths, I = qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!L) return "Changes nothing with your current rules.";
    const A = `${wt(Math.abs(L))} ${Math.abs(L) === 1 ? "file" : "files"} (${I})`;
    return L > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function b(L, I) {
    const A = { ...a(), [L]: I };
    if (L === "column") {
      const O = i[I] ?? ["="];
      O.includes(A.op) || (A.op = O[0]), A.value = d.has(I) ? 0 : "";
    }
    L === "op" && I === "is null" && (A.value = null), L === "value" && d.has(A.column) && (A.value = Number(I) || 0), n.onedit(A);
  }
  var g = Qn(), k = Qe(g);
  {
    var M = (L) => {
      var I = U0(), A = f(I), O = f(A), B = v(A, 2);
      F((D) => j(O, `Showing ${D ?? ""}.`), [() => Yo(a()).toLowerCase()]), J("click", B, function(...D) {
        n.onclear?.apply(this, D);
      }), y(L, I);
    }, P = (L) => {
      var I = K0(), A = f(I), O = f(A), B = f(O);
      B.value = B.__value = "exclude";
      var D = v(B);
      D.value = D.__value = "include";
      var S;
      wo(O);
      var R = v(O, 2);
      St(R, 21, () => l, Ma, (me, Pe) => {
        var le = Sc(), _e = f(le), Xe = {};
        F(() => {
          j(_e, c[e(Pe)]), Xe !== (Xe = e(Pe)) && (le.value = (le.__value = e(Pe)) ?? "");
        }), y(me, le);
      });
      var N;
      wo(R);
      var q = v(R, 2);
      St(q, 21, () => e(p), Ma, (me, Pe) => {
        var le = Sc(), _e = f(le), Xe = {};
        F(() => {
          j(_e, u[e(Pe)]), Xe !== (Xe = e(Pe)) && (le.value = (le.__value = e(Pe)) ?? "");
        }), y(me, le);
      });
      var W;
      wo(q);
      var ce = v(q, 2);
      {
        var te = (me) => {
          var Pe = W0();
          F(() => sr(Pe, a().value ?? "")), J("input", Pe, (le) => b("value", le.currentTarget.value)), y(me, Pe);
        };
        G(ce, (me) => {
          e(h) && me(te);
        });
      }
      var $ = v(ce, 2), ue = f($);
      ue.value = ue.__value = "end";
      var ge = v(ue);
      ge.value = ge.__value = "0";
      var U;
      wo($);
      var X = v(A, 2), ae = f(X), ne = f(ae), Ee = f(ne), Ce = v(ne, 2), se = f(Ce), ve = v(ae, 2), xe = f(ve), Ke = v(ve, 2);
      F(
        (me, Pe, le) => {
          S !== (S = a().decision ?? "exclude") && (O.value = (O.__value = a().decision ?? "exclude") ?? "", Vs(O, a().decision ?? "exclude")), N !== (N = a().column) && (R.value = (R.__value = a().column) ?? "", Vs(R, a().column)), W !== (W = a().op) && (q.value = (q.__value = a().op) ?? "", Vs(q, a().op)), U !== (U = me) && ($.value = ($.__value = me) ?? "", Vs($, me)), j(Ee, e(x)), fe(Ce, "title", Pe), j(se, le), ve.disabled = r(), j(xe, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Xg(a()),
          () => Yo(a())
        ]
      ), J("change", O, (me) => b("decision", me.currentTarget.value)), J("change", R, (me) => b("column", me.currentTarget.value)), J("change", q, (me) => b("op", me.currentTarget.value)), J("change", $, (me) => b("at", me.currentTarget.value)), J("click", ve, function(...me) {
        n.onconfirm?.apply(this, me);
      }), J("click", Ke, function(...me) {
        n.onclear?.apply(this, me);
      }), y(L, I);
    };
    G(k, (L) => {
      a() && n.screen.rule === !1 ? L(M) : a() && L(P, 1);
    });
  }
  y(t, g), Ct();
}
Ft(["click", "change", "input"]);
var X0 = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), V0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), J0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Z0 = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function Q0(t, n) {
  Lt(n, !0);
  let a = re(n, "rules", 19, () => []), r = re(n, "unmatched", 3, null), s = re(n, "busy", 3, !1);
  var o = Z0(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var g = X0(), k = f(g);
      F(() => j(k, a().length)), y(b, g);
    };
    G(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), p = v(u, 2), h = f(p);
  St(h, 19, a, (b) => b.id, (b, g, k) => {
    var M = V0(), P = f(M), L = f(P), I = v(P, 2), A = f(I), O = v(I, 2);
    let B;
    var D = f(O), S = v(O, 2), R = f(S), N = v(S, 2), q = f(N), W = v(q, 2), ce = v(W, 2);
    F(
      (te, $, ue) => {
        j(L, e(k) + 1), fe(I, "title", e(g).predicate), j(A, te), B = Ve(O, 1, "dec svelte-aof9c2", null, B, { exclude: e(g).decision === "exclude" }), j(D, e(g).decision === "exclude" ? "Exclude" : "Keep"), j(R, `${$ ?? ""} files · ${ue ?? ""}`), q.disabled = s() || e(k) === 0, fe(q, "aria-label", `Move rule ${e(k) + 1} up`), W.disabled = s() || e(k) === a().length - 1, fe(W, "aria-label", `Move rule ${e(k) + 1} down`), ce.disabled = s(), fe(ce, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => Yo(e(g).term),
        () => wt(e(g).paths),
        () => qn(e(g).bytes)
      ]
    ), J("click", q, () => n.onmove(e(g), e(k) - 1)), J("click", W, () => n.onmove(e(g), e(k) + 1)), J("click", ce, () => n.ondelete(e(g))), y(b, M);
  });
  var m = v(h, 2);
  {
    var x = (b) => {
      var g = J0(), k = v(f(g), 6), M = f(k);
      F((P, L) => j(M, `${P ?? ""} files · ${L ?? ""}`), [
        () => wt(r().paths),
        () => qn(r().bytes)
      ]), y(b, g);
    };
    G(m, (b) => {
      r() && b(x);
    });
  }
  F(() => j(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(t, o), Ct();
}
Ft(["click"]);
function Ko(t) {
  return t.k ?? t.s;
}
function hs(t) {
  const n = t.m ?? [t];
  return {
    key: Ko(t),
    ids: n.map((a) => a.id),
    shas: n.map((a) => a.s)
  };
}
function $0(t, n) {
  const a = new Map(n.map((o) => [o.key, o]));
  let r = !1;
  const s = t.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || e_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : t;
}
function e_(t, n) {
  return t.length === n.length && t.every((a, r) => a === n[r]);
}
function Mc(t, n) {
  const a = t.filter((r) => r.key !== n.key);
  return a.length === t.length ? [...t, n] : a;
}
function yl(t, n, a) {
  if (!a) {
    const s = new Set(n.map((o) => o.key));
    return t.filter((o) => !s.has(o.key));
  }
  const r = new Set(t.map((s) => s.key));
  return [...t, ...n.filter((s) => !r.has(s.key))];
}
function t_(t) {
  return {
    stacks: t.filter((n) => n.ids.length > 1).length,
    photos: t.reduce((n, a) => n + a.ids.length, 0)
  };
}
function n_(t) {
  const n = Object.entries(t.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Ad(t.stacking)} sort=${t.sort} filters=${n.length ? n.join(",") : "none"}`;
}
function Ad(t) {
  return t.on ? t.level === null ? "on" : `on level=${t.level}` : "off";
}
function a_(t, n) {
  const a = n.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return n_(t) + `
` + a;
}
function r_() {
  let t = [], n = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, p, h = null, m = !1, x = Is) {
      (!(u === r && d === s && h === o && m === l && x === i) || c[0] !== t[0] || c.length < a) && (n = [], a = 0, r = u, s = d, o = h, l = m, i = x), t = c, !(r <= 0) && (a = zo(n, t, a, r, p, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(c) {
      const u = Fn(n, c, c);
      if (!u) return;
      const { from: d } = n[u[0]];
      return Cn(t[d]) ? null : Pr(t, d, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => n.filter((c) => !Cn(t[c.from])).flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => n[Rd(n, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = Fn(n, c, c);
      if (!u) return -1;
      const d = n[u[0]];
      return (d.top < c ? n[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, p) => s_({ rows: n, items: t, width: r, look: s }, c, u, d, p)
  };
}
function Rd(t, n) {
  let a = 0, r = t.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    t[s].to <= n ? a = s + 1 : r = s;
  }
  return a;
}
function s_({ rows: t, items: n, width: a, look: r }, s, o, l, i = null) {
  const c = t[t.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Rd(t, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, g(t[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, g(t[d].top + l));
  else return null;
  const h = cr(t[d], n, a, r)[s - t[d].from], m = i ?? h.x + h.w / 2;
  if (p < 0 || p >= t.length) return { at: s, goal: m };
  const x = (k) => Math.max(k.x - m, m - k.x - k.w, 0);
  return { at: cr(t[p], n, a, r).reduce(
    (k, M) => x(M) < x(k) ? M : k
  ).index, goal: m };
  function g(k) {
    return Fn(t, k, k)[0];
  }
}
function o_(t, n, a, r = null) {
  const s = [];
  if (t.forEach(({ day: b, top: g }, k) => {
    if (!b) return;
    const M = b.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: b, top: g, end: Math.max(g, Math.min(n, t[k + 1]?.top ?? n)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const p = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let m = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const g = { year: b.year, y: m, tall: u + (b === p ? 12 * c : 0), slots: Array(12).fill(null) }, k = b === p ? c : Math.max(0, u - c) / 12;
    for (const M of b.held) {
      const P = Number(M.day.slice(5, 7)) - 1, L = l ? 11 - P : P;
      g.slots[L] = { ...M, y: m + c + L * k, tall: k };
    }
    return m += g.tall, g;
  }), pitch: c, named: d, newest: l };
}
function xl({ rungs: t }, n) {
  const r = (t.filter((l) => l.y <= n).at(-1) ?? t[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= n).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (n - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var l_ = /* @__PURE__ */ E("<b> </b>"), i_ = /* @__PURE__ */ E("<div><span> </span> <!></div>"), c_ = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function u_(t, n) {
  Lt(n, !0);
  let a = re(n, "months", 19, () => []), r = re(n, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ V(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ V(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ V(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ V(
    null
    // the year that is open
  );
  const p = /* @__PURE__ */ Y(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ Y(() => o_(a(), e(p), e(l), e(d))), m = /* @__PURE__ */ Y(() => e(h).rungs), x = /* @__PURE__ */ Y(() => e(i) === null || !e(m).length ? null : xl(e(h), e(i))), b = /* @__PURE__ */ Y(() => {
    const R = Array.from({ length: 12 }, (N, q) => Gh(`2001-${String(q + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? R.reverse() : R;
  });
  Rt(() => {
    const R = e(o)?.slice(0, 4);
    if (e(c) || !R) return;
    const N = setTimeout(() => _(d, R, !0), s);
    return () => clearTimeout(N);
  });
  let g = null;
  Rt(() => {
    r() || !a().length || (g = null, hn(M));
  });
  function k({ day: R, top: N }) {
    window.scrollTo(0, N), g = { day: R, y: window.scrollY }, M();
  }
  function M() {
    g?.y !== window.scrollY && (g = null);
    const R = g ? g.day : n.dayAt(window.scrollY);
    R !== void 0 && R?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, R, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Rt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), vn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const P = (R) => Math.max(0, Math.min(e(l), R.clientY - R.currentTarget.getBoundingClientRect().top));
  function L(R) {
    R.button !== 0 || !e(m).length || (R.preventDefault(), R.currentTarget.setPointerCapture(R.pointerId), _(c, !0), _(i, P(R), !0), k(xl(e(h), e(i))));
  }
  function I(R) {
    const N = e(i);
    _(i, P(R), !0), e(c) && e(i) !== N && k(xl(e(h), e(i)));
  }
  function A(R) {
    _(c, !1), _(i, null), R.pointerType !== "mouse" && _(u, !1);
  }
  function O() {
    e(c) || (_(u, !1), _(i, null));
  }
  var B = c_();
  let D, S;
  St(B, 21, () => a().length > 1 ? e(m) : [], (R) => R.year, (R, N) => {
    const q = /* @__PURE__ */ Y(() => e(o)?.startsWith(e(N).year));
    var W = i_();
    let ce, te;
    var $ = f(W);
    let ue;
    var ge = f($), U = v($, 2);
    St(U, 17, () => e(N).slots, Ma, (X, ae, ne) => {
      var Ee = l_();
      let Ce;
      Yt(Ee, "", {}, { "--slot": ne + 1 });
      var se = f(Ee);
      F(
        (ve) => {
          Ce = Ve(Ee, 1, "svelte-13u5rpl", null, Ce, ve), j(se, e(ae) ? e(b)[ne] : "");
        },
        [
          () => ({
            none: !e(ae),
            here: e(q) && e(ae)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ae) && e(ae).day === e(x)?.day
          })
        ]
      ), y(X, Ee);
    }), F(
      (X, ae) => {
        ce = Ve(W, 1, "rung svelte-13u5rpl", null, ce, { open: e(h).named && e(N).year === e(d) }), te = Yt(W, "", te, { "--y": `${e(N).y ?? ""}px` }), ue = Ve($, 1, "svelte-13u5rpl", null, ue, X), j(ge, ae);
      },
      [
        () => ({
          here: e(q),
          aim: e(x)?.day.startsWith(e(N).year)
        }),
        () => e(N).year.slice(2)
      ]
    ), y(R, W);
  }), F(() => {
    D = Ve(B, 1, "edge svelte-13u5rpl", null, D, { using: e(u) }), fe(B, "hidden", r()), S = Yt(B, "", S, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Pt("pointerenter", B, () => _(u, !0)), J("pointerdown", B, L), J("pointermove", B, I), J("pointerup", B, A), Pt("pointercancel", B, A), Pt("pointerleave", B, O), Rr(B, "clientHeight", (R) => _(l, R)), y(t, B), Ct();
}
Ft(["pointerdown", "pointermove", "pointerup"]);
const Gr = 640, d_ = Gr * Gr / 2, tr = 32, Ec = 24, Tc = 8, f_ = 3, h_ = 15e3, v_ = 2, g_ = 4, p_ = 80;
function m_(t, n, a) {
  const r = t.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let p = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), b = 0, g = 0, k = 0, M = 0, P = !1, L = !1;
  function I(N) {
    if (!L) {
      p = N.slice(0, tr * (P ? s.length : Ec)), h = new Set(p);
      for (let q = p.length - 1; q >= 0; q--) {
        const W = o.get(p[q]);
        W !== void 0 && (o.delete(p[q]), o.set(p[q], W));
      }
      A();
    }
  }
  function A() {
    const N = performance.now();
    for (; !L && k < f_ && u.length < Tc * 2; ) {
      const q = [];
      for (const W of p)
        if (!(o.has(W) || i.has(W) || N - (c.get(W) ?? -1 / 0) < h_) && q.push(W) === Tc)
          break;
      if (!q.length) return;
      for (const W of q) i.add(W);
      O(q);
    }
  }
  async function O(N) {
    k++;
    try {
      const q = await fetch("/g?l=" + N.join("."));
      if (!q.ok) throw new Error(String(q.status));
      const W = new Uint8Array(await q.arrayBuffer());
      let ce = N.length;
      N.forEach((te, $) => {
        if (W[$] !== 1) {
          c.set(te, performance.now()), i.delete(te);
          return;
        }
        u.push({ hash: te, data: W.subarray(ce, ce += d_) });
      });
    } catch {
      for (const q of N)
        c.set(q, performance.now()), i.delete(q);
    }
    k--, !L && (u.length && !M && (M = requestAnimationFrame(S)), A());
  }
  function B() {
    for (; !P; ) D();
    if (l.length) return l.pop();
    for (const [N, q] of o)
      if (!(h.has(N) || m.has(N)))
        return o.delete(N), q;
    return null;
  }
  function D() {
    const N = t.createTexture();
    if (t.bindTexture(r, N), t.texStorage3D(r, 1, n, Gr, Gr, tr), t.getError() !== t.NO_ERROR) {
      t.deleteTexture(N), P = !0;
      return;
    }
    t.texParameteri(r, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(r, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(r, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE);
    const q = s.push(N) * tr - tr;
    for (let W = tr - 1; W >= 0; W--) l.push(q + W);
    P = s.length === Ec;
  }
  function S() {
    if (M = 0, L) return;
    for (; d.length && t.getSyncParameter(d[0], t.SYNC_STATUS) === t.SIGNALED; )
      t.deleteSync(d.shift());
    const N = performance.now() + 2;
    for (; u.length && d.length < g_ && performance.now() < N; ) {
      for (let q = 0; q < v_ && u.length; ) {
        const { hash: W, data: ce } = u.shift();
        if (i.delete(W), !h.has(W)) continue;
        const te = B();
        if (te === null) {
          c.set(W, performance.now());
          continue;
        }
        t.bindTexture(r, s[Math.floor(te / tr)]), t.compressedTexSubImage3D(r, 0, 0, 0, te % tr, Gr, Gr, 1, n, ce), o.set(W, te), x.add(W), q++;
      }
      d.push(t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0)), t.flush();
    }
    u.length && (M = requestAnimationFrame(S)), x.size && !g && (g = setTimeout(R, Math.max(0, b + p_ - performance.now()))), A();
  }
  function R() {
    g = 0, b = performance.now();
    const N = x;
    x = /* @__PURE__ */ new Set(), a(N);
  }
  return {
    SIDE: Gr,
    want: I,
    /** Where a photograph's is, or null. */
    find(N) {
      const q = o.get(N);
      return q === void 0 ? null : { texture: s[Math.floor(q / tr)], layer: q % tr };
    },
    /** These stay where they are until something else is pinned. */
    pin(N) {
      m = N;
    },
    stop() {
      L = !0, cancelAnimationFrame(M), clearTimeout(g), u.length = 0, o.clear();
    }
  };
}
const yr = 256, Ac = yr * yr / 2, __ = 0.9, vs = 256, b_ = 128, w_ = 64, Rc = 2, y_ = 2, x_ = 5e3, k_ = 8, S_ = 16, M_ = 4, E_ = 5, Pc = 1, zc = [4, 4, 4, 4, 3, 3], kl = 22, Oi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1, page: [0, 0, 0] },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07,
    page: [1, 1, 1]
  }
}, T_ = 12, A_ = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec3 parts; // how much of its height is drawn, here and there, and its light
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
flat out float light;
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
  light = parts.z;
}`, R_ = `#version 300 es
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
flat in float light;
uniform vec3 page; // what is behind it all, which a faint one is nearer to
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
  c = mix(page, c, light);
  ink = vec4(c * cover, cover) * seen;
}`;
function Zl(t, n, a) {
  if (!t.w || !t.h || t.w <= 0 || t.h <= 0) return [1, 1];
  const r = t.w / t.h, s = n / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Oc(t, n, { x: a, y: r, w: s, h: o }) {
  return Ti(t, n, s, o).map(({ rest: l }) => {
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
const Ql = (t) => t > yr * __;
function P_(t, n, a, r, s) {
  const o = s ? a - n * (1 + Pc) : n * Pc;
  return Math.round(Math.max(0, Math.min(t - o, r - a)));
}
function z_(t) {
  const n = t.createProgram();
  for (const [a, r] of [[t.VERTEX_SHADER, A_], [t.FRAGMENT_SHADER, R_]]) {
    const s = t.createShader(a);
    t.shaderSource(s, r), t.compileShader(s), t.attachShader(n, s);
  }
  return t.linkProgram(n), t.getProgramParameter(n, t.LINK_STATUS) ? n : null;
}
function O_(t, n) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? z_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), h = [];
  let m = 0, x = !1, b = !1;
  r.useProgram(o);
  const g = (ze) => r.getUniformLocation(o, ze), k = g("size"), M = g("from"), P = g("to"), L = g("turn"), I = g("spread"), A = g("side"), O = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, O);
  for (const ze of zc.keys())
    r.enableVertexAttribArray(ze), r.vertexAttribDivisor(ze, 1);
  r.enable(r.BLEND);
  const B = m_(r, l, (ze) => {
    for (const $e of ze) xe.has($e) && (me = !0);
    me && n.arrived();
  }), D = [];
  let S = 0, R = !1, N = 0, q = 0;
  function W() {
    for (; !b && !x && !R && S < Rc && S + D.length < Rc + y_; ) {
      const ze = n.next(w_);
      if (!ze.length) break;
      for (const $e of ze) d.add($e);
      te(ze);
    }
    b || S || D.length || (p.size && !x && !q && N < k_ && (q = setTimeout(ce, x_ * 2 ** Math.min(N++, 4))), n.idle());
  }
  function ce() {
    clearTimeout(q), q = 0, R = !1;
    for (const ze of p) d.delete(ze);
    p.clear(), W();
  }
  async function te(ze) {
    S++;
    try {
      const $e = await fetch("/g?s=" + ze.join("."));
      if (!$e.ok) throw new Error(String($e.status));
      const he = new Uint8Array(await $e.arrayBuffer()), be = ze.filter((Ae, qe) => he[qe] === 1);
      be.length && (D.push({ hashes: be, data: he.subarray(ze.length) }), N = 0), ze.forEach((Ae, qe) => he[qe] === 1 || p.add(Ae));
    } catch {
      for (const $e of ze) p.add($e);
      R = !0;
    }
    S--, !b && (D.length && ge(), W());
  }
  const $ = [];
  let ue = 0;
  function ge() {
    !ue && !b && (ue = requestAnimationFrame(U));
  }
  function U() {
    if (ue = 0, b) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const ze = performance.now() + 2;
    let $e = !1;
    for (; D.length && !x && $.length < M_ && performance.now() < ze; ) {
      const he = D[0], be = m % vs;
      if (be === 0 && !X()) break;
      const Ae = Math.min(S_, he.hashes.length, vs - be);
      r.bindTexture(i, h[Math.floor(m / vs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        be,
        yr,
        yr,
        Ae,
        l,
        he.data.subarray(0, Ae * Ac)
      );
      for (const qe of he.hashes.splice(0, Ae))
        u.set(qe, m++), ve.has(qe) && (me = !0);
      he.data = he.data.subarray(Ae * Ac), he.hashes.length || D.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), $e = !0;
    }
    x && (D.length = 0), $e && n.arrived(), D.length && ge(), W();
  }
  function X() {
    if (h.length >= b_)
      return x = !0, !1;
    const ze = r.createTexture();
    return r.bindTexture(i, ze), r.texStorage3D(i, 1, l, yr, yr, vs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(ze), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(ze), !0);
  }
  let ae = 0, ne = 0, Ee = 0, Ce = 0, se = !0;
  const ve = /* @__PURE__ */ new Set(), xe = /* @__PURE__ */ new Set();
  let Ke = /* @__PURE__ */ new Set(), me = !1, Pe = "";
  function le() {
    const ze = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (ze === Pe && !se) return !1;
    Pe = ze;
    const { rim: $e, ink: he, drops: be, shine: Ae, dim: qe, page: ct } = Oi[Pe];
    return r.uniform1f(g("px"), Ce), r.uniform4fv(g("rim"), $e), r.uniform3fv(g("shadow"), he), r.uniform3fv(g("drops"), be), r.uniform1f(g("shine"), Ae), r.uniform1f(g("dim"), qe), r.uniform3fv(g("page"), ct), !0;
  }
  function _e(ze, $e, he) {
    $e === ne && ze === Ee && he === Ce || (ne = $e, Ee = ze, Ce = he, a.width = Math.round(ze * he), a.height = Math.round($e * he), a.style.width = ze + "px", a.style.height = $e + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), se = !0);
  }
  function Xe({ rows: ze, items: $e, width: he, look: be, top: Ae, upward: qe, vh: ct, whole: rt, between: st }) {
    if (b || he <= 0) return;
    const ee = window.devicePixelRatio || 1, ie = Math.min(ct * E_, Math.ceil(rt), Math.floor(c / ee));
    if (a.hidden = ie <= 0, a.hidden) return;
    _e(he, ie, ee), le() && (se = !0);
    const Ie = P_(Ae, ct, ne, rt, qe), Fe = Ae - ae < ct * (qe ? 2 : 0.25) && ae > 0 || ae + ne - Ae - ct < ct * (qe ? 0.25 : 2) && ae + ne < rt;
    if (!se && (!Fe || Ie === ae)) return;
    se = !1, ae = Ie, a.style.transform = "translateY(" + ae + "px)";
    const vt = [], mt = st(ae, ae + ne);
    for (let Oe = mt ? mt[0] : 0; mt && Oe <= mt[1]; Oe++) {
      const { top: dt, height: bt } = ze[Oe];
      for (const { index: At, x: ft, w: K, dy: we } of cr(ze[Oe], $e, he, be)) {
        const Be = { x: ft, y: dt + we, w: K, h: bt - we };
        vt.push({ index: At, a: Be, b: Be, fade: 0 });
      }
    }
    const je = tt(vt, $e, be, ae, ae);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, O), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Te(je);
  }
  function tt(ze, $e, he, be, Ae) {
    const qe = Ce;
    ve.clear(), xe.clear(), Ke = /* @__PURE__ */ new Set(), me = !1;
    const ct = [[], []];
    let rt = 0;
    const st = (Fe, vt, mt, je, Oe, dt, bt, At) => {
      let ft = u.get(Fe.s);
      ft === void 0 && (ve.add(Fe.s), ft = u.get(vt.s), Fe = vt);
      let K = ft === void 0 ? null : h[Math.floor(ft / vs)], we = ft === void 0 ? -1 : ft % vs;
      const Be = Ql(Math.max(je.w, je.h, Oe.w, Oe.h) * qe);
      if (dt <= 0 && (Be || ft === void 0)) {
        const De = B.find(Fe.s);
        De && ({ texture: K, layer: we } = De), Be && (De ? Ke : xe).add(Fe.s);
      }
      const [pe, Le] = Zl(Fe, je.w, je.h), [et, oe] = je === Oe ? [pe, Le] : Zl(Fe, Oe.w, Oe.h), ke = ct[bt ? 0 : 1][Math.max(0, dt)] ??= /* @__PURE__ */ new Map();
      let Ue = ke.get(K);
      Ue || ke.set(K, Ue = []), Ue.push(
        je.x * qe,
        (je.y - be) * qe,
        je.w * qe,
        je.h * qe,
        Oe.x * qe,
        (Oe.y - Ae) * qe,
        Oe.w * qe,
        Oe.h * qe,
        pe,
        Le,
        et,
        oe,
        we,
        (dt < 0 ? 3 : 5) * qe,
        dt,
        bt,
        mt[0],
        mt[1],
        mt[2],
        Math.min(je.shown ?? je.h, je.h) * qe,
        Math.min(Oe.shown ?? Oe.h, Oe.h) * qe,
        At
      ), rt++;
    };
    for (const { index: Fe, a: vt, b: mt, fade: je } of ze) {
      const Oe = $e[Fe], dt = u.has(Oe.s) ? [0, 0, 0] : n.colour(Oe);
      if (!dt) {
        ve.add(Oe.s);
        continue;
      }
      const bt = Zs(he, Oe);
      if (st(Oe, Oe, dt, vt, mt, bt.length ? 0 : -1, je, Vl(Oe)), !bt.length) continue;
      const At = Oc(he, bt.length, vt), ft = vt === mt ? At : Oc(he, bt.length, mt);
      bt.forEach((K, we) => st(K, Oe, dt, At[we], ft[we], we + 1, je, Vl(Oe)));
    }
    for (const Fe of ct) Fe.reverse();
    const ee = new Float32Array(rt * kl);
    let ie = 0;
    for (const Fe of ct.flat())
      for (const vt of Fe?.values() ?? [])
        ee.set(vt, ie), ie += vt.length;
    const Ie = ct.map(
      (Fe) => Fe.filter(Boolean).map(
        (vt) => [...vt].map(([mt, je]) => ({ texture: mt, floats: je.length }))
      )
    );
    return { data: ee, passes: Ie };
  }
  function Te({ passes: ze }) {
    let $e = 0;
    for (const he of ze)
      for (const be of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, T_ * Ce), Me($e, be.reduce((Ae, { floats: qe }) => Ae + qe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Ae, floats: qe } of be)
          r.bindTexture(i, Ae), r.uniform1f(A, h.includes(Ae) ? yr : B.SIDE), Me($e, qe), $e += qe;
      }
  }
  function Me(ze, $e) {
    let he = ze * 4;
    zc.forEach((be, Ae) => {
      r.vertexAttribPointer(Ae, be, r.FLOAT, !1, kl * 4, he), he += be * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, $e / kl);
  }
  const Je = r.createBuffer();
  let Ge = null;
  function it(ze, $e, he, { width: be, top: Ae, vh: qe }) {
    if (b) return;
    const ct = window.devicePixelRatio || 1;
    a.hidden = !1, _e(be, Math.max(ne, qe), ct), (Ae < ae || Ae + qe > ae + ne) && (ae = Ae < ae ? Ae : Ae + qe - ne, a.style.transform = "translateY(" + ae + "px)"), le(), se = !0, r.bindBuffer(r.ARRAY_BUFFER, Je), (Ge?.near !== ze.near || me) && (Ge = { near: ze.near, set: tt(ze.near, ze.items, ze.look, ...ze.down) }, r.bufferData(r.ARRAY_BUFFER, Ge.set.data, r.STATIC_DRAW), B.pin(Ke)), r.uniform1f(M, ($e[0] + Ae - ae) * ct), r.uniform1f(P, ($e[1] + Ae - ae) * ct), r.uniform1f(L, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ae + ne - Ae - qe) * ct), a.width, Math.ceil(qe * ct) + 1), Te(Ge.set), r.disable(r.SCISSOR_TEST);
  }
  function lt() {
    Ge = null, B.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(L, 0), se = !0;
  }
  function kt() {
    b = !0, clearTimeout(q), cancelAnimationFrame(ue), D.length = 0, u.clear(), B.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (kt(), n.lost());
  }), t.prepend(a), {
    paint: Xe,
    glide: it,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: lt,
    /** Whether a photograph's picture is here to draw. */
    has: (ze) => u.has(ze),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: B.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (ze) => Ke.has(ze),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (ze) => d.has(ze),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      N = 0, R ? ce() : W();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      se = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return me && (se = !0), me;
    },
    destroy() {
      kt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const xn = 8, Ur = 18, wr = 5, Go = 24, L_ = 3, C_ = 380, Lc = 50, N_ = 16, Pd = (t, n, a) => t + (n - t) * a;
function Sl(t, n, a, r, s = () => 0) {
  return Ti(t, n, a, r).map(({ rest: o, open: l }, i) => {
    const c = Pd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ms = ([t, n, a], r = 1) => `rgb(${t * 255} ${n * 255} ${a * 255} / ${r})`, Cc = /* @__PURE__ */ new Map();
function I_(t, n) {
  const a = `${t} ${n}`;
  let r = Cc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Oi[t];
  r = document.createElement("canvas"), r.width = Math.round((Go * 2 + 1) * n), r.height = Math.round((xn * 2 + Ur + 24) * n);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(n, n);
  const c = (u) => {
    i.beginPath(), i.roundRect(xn - u, xn - u, Go * 2 + 1 - (xn - u) * 2, 200, wr + u);
  };
  c(0), i.fillStyle = Ms(o);
  for (const [u, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = Ms(o, p), i.shadowOffsetY = u * n, i.shadowBlur = d * 2 * n, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ms(s, s[3]), i.fill(), Cc.set(a, r), r;
}
function D_({ address: t, online: n, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let h = 0;
  function m(A) {
    A && u.add(A), h ||= requestAnimationFrame((O) => {
      h = 0;
      for (const S of d) S.draw(O);
      const B = performance.now() + L_, D = [...u].map((S) => ({ one: S, near: a(S.el) }));
      D.sort((S, R) => Number(R.near) - Number(S.near));
      for (const { one: S, near: R } of D) {
        if (!R && performance.now() > B) break;
        u.delete(S), S.draw(O);
      }
      (u.size || d.size) && m();
    });
  }
  function x(A, O) {
    s.set(A, O), s.size > r && s.delete(s.keys().next().value);
  }
  function b(A) {
    const O = o.get(A);
    o.delete(A);
    for (const B of O ?? []) B.came(A);
  }
  function g() {
    if (i || c || !n) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [O, B] of A)
        B ? x(O, B) : o.has(O) && k(O), s.has(O) && b(O);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        k(A), s.has(A) && b(A);
    }, i;
  }
  function k(A) {
    if (l.has(A)) return;
    const O = new Image();
    if (O.fetchPriority = "low", O.src = t(A), O.complete && O.naturalWidth) {
      x(A, O);
      return;
    }
    l.set(A, O);
    const B = (D) => {
      l.get(A) === O && (l.delete(A), D && x(A, O), b(A));
    };
    O.decode().then(() => B(!0), () => B(!1));
  }
  function M(A) {
    const O = s.get(A);
    return O ? (s.delete(A), s.set(A, O), !0) : !1;
  }
  function P(A, O, B = null) {
    let D = A.filter((R) => !M(R));
    const S = D.length && B ? g() : null;
    S || D.forEach(k), D = D.filter((R) => !s.has(R));
    for (const R of D)
      o.has(R) || o.set(R, /* @__PURE__ */ new Set()), o.get(R).add(O);
    return S && S.postMessage({ need: D, list: B() }), D;
  }
  function L(A, O) {
    const B = o.get(A);
    B?.delete(O), !(!B || B.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function I() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const O = A.getContext("2d", { willReadFrequently: !0 }), B = /* @__PURE__ */ new Set();
    let D = null, S = !1, R = 0, N = 0, q = [], W = [];
    const ce = { el: A, came: te, draw: $ };
    function te(U) {
      B.delete(U), B.size || m(ce);
    }
    function $(U, X = !1) {
      if (!D) return;
      const { frames: ae, w: ne, h: Ee, look: Ce, tint: se } = D;
      let ve = !1;
      W = ae.map((Me, Je) => {
        const Ge = Math.min(1, Math.max(0, (U - N - Lc - (Je + 1) * N_) / C_));
        return ve ||= Ge < 1 && q[Je] !== R, Pd(q[Je] ?? 0, R, 1 - (1 - Ge) ** 3);
      }), ve ? d.add(ce) : d.delete(ce);
      const xe = window.devicePixelRatio || 1, Ke = Sl(Ce, ae.length, ne, Ee, () => 1), me = Math.ceil(xn - Ke[Ke.length - 1].y), Pe = Math.round((ne + xn * 2) * xe), le = Math.round((me + Ur) * xe);
      (A.width !== Pe || A.height !== le) && (A.width = Pe, A.height = le, A.style.width = ne + xn * 2 + "px", A.style.height = me + Ur + "px", A.style.top = -me + "px", A.style.left = -xn + "px");
      const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark", Xe = S ? getComputedStyle(A).getPropertyValue("--accent") : "";
      O.setTransform(1, 0, 0, 1, 0, 0), O.clearRect(0, 0, Pe, le), O.setTransform(xe, 0, 0, xe, xn * xe, me * xe);
      const tt = Sl(Ce, ae.length, ne, Ee, (Me) => W[Me]);
      for (let Me = tt.length - 1; Me >= 0; Me--)
        ue(tt[Me], ae[Me], se, Me + 1, _e, xe, Xe, X);
      if (X) return;
      const Te = O.createLinearGradient(0, wr - 1, 0, Ur);
      Te.addColorStop(0, "rgb(0 0 0 / 0)"), Te.addColorStop(1, "rgb(0 0 0 / 1)"), O.globalCompositeOperation = "destination-out", O.fillStyle = Te, O.fillRect(-xn, wr - 1, ne + xn * 2, Ur), O.globalCompositeOperation = "source-over";
    }
    function ue({ x: U, y: X, w: ae, h: ne }, Ee, Ce, se, ve, xe, Ke, me) {
      const { shine: Pe, dim: le, rim: _e } = Oi[ve];
      if (me) {
        const it = (lt, kt) => {
          O.beginPath(), O.roundRect(U - lt, X - lt, ae + lt * 2, Ur - X + wr * 2, wr + lt), O.fillStyle = kt, O.fill();
        };
        it(1, Ms(_e, _e[3])), it(0, Ms(Ce.map((lt) => lt * (1 - le * se))));
        return;
      }
      const Xe = I_(ve, xe), tt = Math.min(Go, ae / 2 + xn) * xe, Te = Math.min(ne, Ur - X), Me = (it, lt, kt, ze, $e) => O.drawImage(Xe, it, 0, lt, $e * xe, kt, X - xn, ze, $e);
      Me(0, tt, U - xn, tt / xe, xn + Te), Me(Go * xe, xe, U - xn + tt / xe, ae + xn * 2 - tt * 2 / xe, xn + 1), Me(Xe.width - tt, tt, U + ae + xn - tt / xe, tt / xe, xn + Te);
      const Je = (it = 0) => O.roundRect(U, X + it, ae, Te + wr, [wr, wr, 0, 0]);
      O.save(), O.beginPath(), Je(), O.fillStyle = Ms(Ce), O.fill(), O.clip();
      const Ge = s.get(Ee.s);
      if (Ge) {
        const [it, lt] = Zl({ w: Ge.width, h: Ge.height }, ae, ne), [kt, ze] = [Ge.width * it, Ge.height * lt], [$e, he] = [(Ge.width - kt) / 2, (Ge.height - ze) / 2];
        O.drawImage(Ge, $e, he, kt, ze * Te / ne, U, X, ae, Te);
      }
      O.globalAlpha = Ke ? 0.5 : le * se, O.fillStyle = Ke || "#000", O.fillRect(U, X, ae, Te), Pe && (O.beginPath(), Je(), Je(1), O.globalAlpha = Pe, O.fillStyle = "#fff", O.fill("evenodd")), O.restore();
    }
    function ge() {
      for (const U of B) L(U, ce);
      B.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(U, X, ae, ne, Ee, Ce = null) {
        ge(), D = { frames: U, w: X, h: ae, look: ne, tint: Ee ?? [0.12, 0.12, 0.14] }, A.hidden = !1, p.add(ce), [R, N, q] = [0, 0, U.map(() => 0)];
        for (const se of P(U.map(({ s: ve }) => ve), ce, Ce)) B.add(se);
        $(performance.now(), B.size > 0);
      },
      /** The cover is another size. */
      resize(U, X) {
        D && (Object.assign(D, { w: U, h: X }), $(performance.now()));
      },
      hide() {
        D && (ge(), D = null, S = !1, A.hidden = !0, p.delete(ce), u.delete(ce), d.delete(ce));
      },
      /** Pointed at, or not any more. */
      open(U) {
        !D || R === Number(U) || ([q, R, N] = [W, Number(U), performance.now()], U || (N -= Lc), d.add(ce), m(ce));
      },
      /** Selected, or not any more. */
      wash(U) {
        S !== U && (S = U, D && m(ce));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!D) return /* @__PURE__ */ new Map();
        const U = Sl(D.look, D.frames.length, D.w, D.h, (X) => W[X]);
        return new Map(D.frames.map(({ id: X }, ae) => [X, U[ae]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, O = !1) {
      if (!A.length && !i) return;
      const D = A.flatMap((S) => S.close ? S.list : []).slice(0, r / 2).reverse().filter((S) => !M(S)).reverse();
      g()?.postMessage({ lists: A.map(({ list: S }) => S), needs: D, waiting: [...o.keys()], first: O });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((O) => {
        const B = /* @__PURE__ */ new Set(), D = {
          came(S) {
            B.delete(S), B.size || O();
          }
        };
        for (const S of P(A, D)) B.add(S);
        B.size || O();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of p) m(A);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const F_ = 1.35, j_ = 1.55, B_ = 1.1, H_ = 25, q_ = 15;
function Y_({ size: t, speed: n }, a, r, s = !1) {
  const o = s ? H_ : q_, l = r / 1e3, i = Math.log(t / a), c = (n + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, p = (n - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: p };
}
function Nc(t, n, a = null) {
  const r = n > t, s = (i, c) => r ? i / c : c / i, o = Ai.filter((i) => s(i, t) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, t) <= (a ? j_ : F_));
  return a ? l.find((i) => s(a(i), a(t)) >= B_) ?? l.at(-1) ?? null : l.filter((i) => s(n, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Ic = (t, n, a) => Math.log(t / n) / Math.log(a / n);
function U_(t, n) {
  if (!t) return 1;
  const a = Math.min(1, Math.max(0, (t < 0 ? 1 - n : n) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function W_({ middle: t, y: n, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, n - t));
}
function K_(t, n, a, r) {
  const s = (b, g) => {
    const k = b.rows[g];
    return cr(k, b.items, b.width, b.look).map(({ index: M, x: P, w: L, dy: I }) => ({
      index: M,
      x: P,
      y: k.top + I,
      w: L,
      h: k.height - I,
      top: k.top
    }));
  }, o = Fn(t.rows, ...a), l = Fn(n.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(t.rows[o[0]].from, n.rows[l[0]].from), c = Math.max(t.rows[o[1]].to, n.rows[l[1]].to), { ofA: u, ofB: d } = X_(t.rows, n.rows, i, c, t.middle, a[1] - a[0]), p = [], h = ({ x: b, w: g }) => b + g <= 0 || b >= t.width, m = (b, [g, k]) => b.top + b.height >= g && b.top <= k;
  for (const [b, g] of u) {
    if (!m(t.rows[b], a) && !m(n.rows[g], r)) continue;
    const k = s(t, b), M = s(n, g), P = Math.max(k[0].index, M[0].index), L = Math.min(k[k.length - 1].index, M[M.length - 1].index), I = (A, O) => A[O - A[0].index];
    for (const A of k) {
      const { index: O } = A, B = O >= P && O <= L, D = O < P ? P : L, S = B ? I(M, O) : Dc(A, I(k, D), I(M, D));
      p.push({ index: O, a: A, b: S, only: B ? 0 : -1, fade: B || h(S) ? 0 : -1 });
    }
    for (const A of M) {
      const { index: O } = A;
      if (O >= P && O <= L) continue;
      const B = O < P ? P : L, D = Dc(A, I(M, B), I(k, B));
      p.push({ index: O, a: D, b: A, only: 1, fade: h(D) ? 0 : 1 });
    }
  }
  const x = (b, g, k, M, P) => {
    const [L, I] = Xo(b.rows, i, c);
    for (let A = L; A <= I; A++) {
      if (M.has(A) || !m(b.rows[A], k)) continue;
      const O = V_(b, g, M, A);
      for (const B of s(b, A)) {
        const D = O(B);
        p.push({ index: B.index, a: P < 0 ? B : D, b: P < 0 ? D : B, only: P, fade: P });
      }
    }
  };
  return x(t, n, a, u, -1), x(n, t, r, d, 1), p;
}
function Xo(t, n, a) {
  const r = (s) => {
    let o = 0, l = t.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      t[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(n), r(a - 1)];
}
function G_(t, n, a) {
  let [r] = Xo(t, n, a), s = 0;
  for (; t[r] && t[r].from < a; r++)
    s += (Math.min(a, t[r].to) - Math.max(n, t[r].from)) * Math.log(t[r].height);
  return Math.exp(s / (a - n));
}
function X_(t, n, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Xo(t, a, r), [c, u] = Xo(n, a, r), d = [];
  for (let m = l, x = c; m <= i && x <= u; ) {
    const b = Math.min(t[m].to, n[x].to) - Math.max(t[m].from, n[x].from), g = Math.abs(t[m].top + t[m].height / 2 - s);
    b > 0 && d.push({ i: m, j: x, worth: b / (1 + 2 * g / o) }), t[m].to < n[x].to ? m++ : x++;
  }
  d.sort((m, x) => x.worth - m.worth);
  const p = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: m, j: x } of d)
    p.has(m) || h.has(x) || (p.set(m, x), h.set(x, m));
  return { ofA: p, ofB: h };
}
function Dc(t, n, a) {
  const r = a.h / n.h, o = t.x > n.x ? a.x + a.w + (t.x - n.x - n.w) * r : a.x + (t.x - n.x) * r, l = a.top;
  return { x: o, y: l + (t.y - t.top) * r, w: t.w * r, h: t.h * r, top: l };
}
function V_(t, n, a, r) {
  const s = n.size / t.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; t.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(t.rows[m]), there: o(n.rows[a.get(m)]) };
    return null;
  }, i = o(t.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: t.middle, there: n.middle }, p = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + p - i, top: h.top + p - i });
}
const Fc = 2500, J_ = 6e4, Z_ = 1500, jc = 2, Q_ = 200, Bc = 0.5, $_ = 2, eb = 2, tb = 3e3, nb = 4, Hc = 1, Ml = 2, qc = 4, ab = 3e7, xo = 1.2, ko = 110, rb = 40, sb = 2200, Yc = 120, ob = 450, lb = 4, ib = 80, Uc = 150, cb = 900, ub = 4, db = 400, gs = 8, fb = 12, hb = 4, vb = 48, Wc = 4, Kc = 1, gb = 200, pn = /* @__PURE__ */ new WeakMap();
function pb(t) {
  return pn.get(t).photo.getBoundingClientRect();
}
function mb(t) {
  const { cards: n, photo: a, deck: r } = pn.get(t), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of n)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function _b(t, n, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const p = D_({
    address: Vi,
    online: _n,
    seen: (w) => Le.has(Number(w.parentElement?.dataset.index)),
    most: _n ? 1200 : 400
  });
  let h = 0;
  const m = [];
  let x = wd === "folded" ? 0 : 1 / 0;
  const b = (w, T) => {
    for (const C of w) (Cn(C) <= x ? T : m).push(C);
    a.folded?.(m.length ? Cn(m[0]) : null);
  };
  let g = a.look ?? "plain", k = g, M = a.order ?? null, P = a.beside ?? !1, L = a.tall ?? Is, I = ks(L), A = 0, O = null, B = null, D = null, S = null, R = !1, N = !1, q = 0, W = 0, ce = 0, te = a.onState || (() => {
  }), $ = !0, ue = 0, ge = !1, U = !1, X = null, ae = !1;
  function ne(w) {
    if (q <= 0) return;
    const T = s.length, C = We ? We.began : I;
    if (h = zo(s, r, h, q, w, g, M, P, C), s.length > T) {
      const H = s[s.length - 1];
      A = H.top + H.height + kn;
      for (const Z of s.slice(T)) o.push(...ml(Z, r, q, g));
    }
    Ce();
  }
  function Ee() {
    if (B === null || R || q <= 0 || h >= B) return 0;
    const w = s.length ? h / s.length : Math.max(1, q / I), T = s.length ? A / s.length : I + kn, C = Math.round((B - h) / w * T);
    return Math.max(0, Math.min(C, ab - A));
  }
  function Ce() {
    t.style.height = A + Ee() + "px", n.style.top = Math.max(0, A - 1) + "px";
  }
  function se() {
    return window.scrollY - t.offsetTop;
  }
  function ve(w) {
    for (const Z of [c, i])
      for (let ye = Z.length - 1; ye >= 0; ye--)
        if (Z[ye].classList.contains("stacked") === w) return Z.splice(ye, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const C = document.createElement("div");
    C.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      pn.get(T).thumbed = !0, kt(T);
    }), H.addEventListener("error", () => T.classList.add("missing")), C.appendChild(H), T.appendChild(C), pn.set(T, { img: H, photo: C, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function xe(w, T, C = !1) {
    const H = pn.get(T);
    for (const Z of [H.img, ...H.cards.map((ye) => ye.firstChild)])
      Z.complete || Z.removeAttribute("src");
    if (lt(H), H.deck?.hide(), H.asked = H.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(w), pe.delete(w), H.kept = C && !T.contains(document.activeElement), H.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function Ke(w) {
    const T = pn.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((H) => H.firstChild.complete) && w.classList.add("dealt");
  }
  function me(w, T) {
    const C = pn.get(w);
    for (!d && !C.deck && (C.deck = p.create(), w.insertBefore(C.deck.el, C.photo)); d && C.cards.length < T; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const Z = document.createElement("img");
      Z.decoding = "async", Z.draggable = !1, Z.fetchPriority = "low", Z.addEventListener("load", () => {
        H.classList.add("in"), Ke(w);
      }), Z.addEventListener("error", () => Ke(w)), H.appendChild(Z), w.insertBefore(H, w.firstChild), H.style.setProperty("--deep", String(C.cards.length + 1)), C.cards.push(H);
    }
    C.tally || (C.tally = document.createElement("span"), C.tally.className = "tally-chip", C.tally.textContent = "0", C.photo.appendChild(C.tally));
  }
  function Pe(w, T, C, H, Z, ye) {
    const Se = pn.get(w);
    C.length && me(w, C.length), w.classList.remove("dealt"), Se.frames = d ? C : [], Se.w = H, Se.h = Z, !d && C.length && Se.deck.show(C, H, Z, g, vt(T), ye && !st ? null : () => yt(Number(w.dataset.index)));
    for (const Ye of Se.cards)
      Ye.hidden || (Ye.hidden = !0, Ye.className = "print");
    Se.tally && (Se.tally.firstChild.data = String(T.n));
  }
  function le(w, T) {
    const C = Ti(g, w.frames.length, w.w, w.h);
    w.frames.forEach((H, Z) => {
      const ye = w.cards[Z];
      ye.dataset.id = String(H.id), ye.className = T ? "print" : "print prompt", ye.style.setProperty("--rest", be(C[Z].rest)), ye.style.setProperty("--open", be(C[Z].open)), ye.hidden = !1, ye.firstChild.src = Vi(H.s);
    });
  }
  const _e = /* @__PURE__ */ new Set(), Xe = /* @__PURE__ */ new Map();
  let tt = 0;
  const Te = (w, T) => a.sharp && !_e.has(w.s) && Ap(w, T.w, T.h, devicePixelRatio);
  function Me(w = se(), T = window.innerHeight) {
    if (!a.sharp || !$ || We || d && st >= xo) return;
    const C = d ? 0 : Math.min(T, st * Uc) * (ge ? -1 : 1), H = [];
    for (const [Z, ye] of l) {
      const Se = pn.get(ye), Ye = r[Z];
      if (!Se.edge && !Te(Ye, Se)) continue;
      const at = Se.y + Se.h / 2 - w - T / 2, nt = Math.abs(at - C) - Se.h / 2, Tt = Math.max(Se.w, Se.h) * devicePixelRatio;
      Se.edge && nt > T * 2 ? (lt(Se), kt(ye)) : Wr(Tt) > Se.edge && nt < T && H.push({ el: ye, item: Ye, away: nt, long: Tt });
    }
    H.sort((Z, ye) => Z.away - ye.away);
    for (const { el: Z, item: ye, long: Se } of H.slice(0, lb - tt)) Je(Z, ye.s, Se);
  }
  async function Je(w, T, C) {
    const H = pn.get(w), Z = new Image();
    it(H), H.coming = Z;
    const ye = new Promise((Se, Ye) => H.halt = Ye);
    H.edge = Wr(C), Z.alt = "", Z.draggable = !1, Z.src = jo(T, C), tt++;
    try {
      const Se = Z.decode().catch((Ye) => {
        if (H.coming !== Z || _n || H.edge === Wr(1 / 0)) throw Ye;
        return H.edge = Wr(1 / 0), Z.src = jo(T), Z.decode();
      });
      await Promise.race([Se, ye]), H.coming === Z && Ge(H, T, Z);
    } catch {
      H.coming === Z && (H.coming = null, H.sharp || (H.edge = 0, _e.add(T)));
    }
    kt(w), tt--, Me(ee.top, ee.vh);
  }
  function Ge(w, T, C) {
    w.sharp?.remove(), w.sharp = C, w.coming = null, w.img.after(C), Xe.delete(T), Xe.set(T, { img: C, edge: w.edge }), Xe.size > ib && Xe.delete(Xe.keys().next().value);
  }
  function it(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function lt(w) {
    w.sharp?.remove(), it(w), w.sharp = null, w.edge = 0;
  }
  function kt(w) {
    const T = pn.get(w), C = r[Number(w.dataset.index)];
    if (!C || !T.thumbed) return;
    const H = !T.sharp && w.classList.contains("backed") && d?.clear(C.s) && Te(C, T);
    w.classList.toggle("loaded", !H);
  }
  let ze = null, $e = 0;
  function he(w, T) {
    if (!d) return;
    const C = st === 0;
    if (clearTimeout($e), C || ($e = setTimeout(() => {
      !$ || We || (st = 0, he(se(), window.innerHeight));
    }, ko)), ze && ze.tall === I && ze.still === C && ze.count === s.length && Math.abs(ze.top - w) < T / 4) return;
    ze = { top: w, tall: I, still: C, count: s.length };
    const Z = ge ? -1 : 1, ye = w + T / 2 + st * Uc * Z, [Se, Ye] = ge ? [Wc, Kc] : [Kc, Wc], at = Fn(s, ye - T * (0.5 + Se), ye + T * (0.5 + Ye));
    if (!at) return d.want([]);
    const nt = [];
    for (let Zt = at[0]; Zt <= at[1]; Zt++) {
      const Pn = s[Zt], sa = (Pn.top + Pn.height / 2 - ye) * Z;
      nt.push({ row: Pn, away: sa < 0 ? -sa * 2 : sa });
    }
    nt.sort((Zt, Pn) => Zt.away - Pn.away);
    const Tt = [];
    for (const { row: Zt } of nt)
      for (const { index: Pn, w: sa } of cr(Zt, r, q, g))
        (Ql(Math.max(sa, Zt.height) * devicePixelRatio) || C && Tt.length < gb) && Tt.push(r[Pn].s);
    d.want(Tt);
  }
  const be = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Ae = 0;
  function qe(w = se()) {
    if (clearTimeout(Ae), Ae = 0, g === "plain" || !$ || !d) return;
    const T = window.innerHeight, C = w - T / 2, H = Fn(s, C, C + T * 2);
    if (H)
      for (let Z = s[H[0]].from; Z < s[H[1]].to; Z++) {
        const ye = pn.get(l.get(Z));
        if (!ye || ye.asked || (ye.asked = !0, !ye.frames.length)) continue;
        const Se = l.get(Z).classList.contains("backed");
        le(ye, st === 0 && !ye.kept && !Se && Le.has(Z));
      }
  }
  let ct = 0, rt = 0, st = 0, ee = { top: 0, vh: window.innerHeight };
  function ie({ top: w, vh: T }) {
    st < xo ? (qe(w), Me(w, T)) : (d || Me(w, T), clearTimeout(Ae), Ae = setTimeout(() => {
      st = 0, qe(), Me();
    }, ko));
  }
  function Ie(w, T, C, H, Z, ye) {
    let Se = l.get(w);
    const Ye = r[w];
    if (pe.delete(w)) {
      const at = pn.get(Se);
      at.w = H, at.h = Z, at.deck?.resize(H, Z), Se.classList.contains("loaded") || u.push(w);
    }
    if (!Se) {
      const at = Zs(g, Ye);
      Se = ve(at.length > 0), Se.dataset.index = String(w);
      const nt = pn.get(Se).img;
      Pe(Se, Ye, at, H, Z, ye), nt.fetchPriority = ye ? "high" : "low", Se.classList.remove("loaded", "missing"), nt.src = _s(Ye.s), nt.complete && nt.naturalWidth && (pn.get(Se).thumbed = !0, Se.classList.add("loaded"));
      const Tt = d?.has(Ye.s) ?? !1;
      Se.classList.toggle("backed", Tt);
      const Zt = Te(Ye, pn.get(Se)) ? Xe.get(Ye.s) : null;
      Zt && !Zt.img.isConnected && Zt.edge >= Wr(Math.max(H, Z) * devicePixelRatio) && (pn.get(Se).edge = Zt.edge, Ge(pn.get(Se), Ye.s, Zt.img));
      const Pn = Vl(Ye);
      Se.classList.toggle("faint", Pn < 1), Pn < 1 && Se.style.setProperty("--light", String(Pn)), Tt || u.push(w), a.fill && a.fill(Se, Ye), Fe(Se), Se.isConnected || t.appendChild(Se), l.set(w, Se);
    }
    pn.get(Se).y = C, Se.style.width = H + "px", Se.style.height = Z + "px", Se.style.transform = "translate(" + T + "px," + C + "px)";
  }
  function Fe(w) {
    pn.get(w).deck?.wash(w.dataset.selected === "on" && t.classList.contains("selecting"));
  }
  function vt(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function mt(w, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (pn.get(w).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function je() {
    ce = 0;
    const w = performance.now() + nb, T = [];
    for (const H of u) {
      const Z = l.get(H);
      Z && !Z.classList.contains("loaded") && T.push(H);
    }
    T.sort((H, Z) => Number(Le.has(Z)) - Number(Le.has(H)));
    let C = 0;
    for (; C < T.length && performance.now() < w; ) {
      const H = T[C++];
      mt(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of T.slice(C)) u.push(H);
    u.length && (ce = requestAnimationFrame(je));
  }
  const Oe = /* @__PURE__ */ new Map(), dt = [];
  let bt = "";
  function At(w, T) {
    const C = o.length ? Fn(o, w - T, w + T * 2) : null, H = C ? C.join() : "";
    if (H !== bt) {
      bt = H;
      for (const [Z, ye] of Oe)
        C && Z >= C[0] && Z <= C[1] || (Oe.delete(Z), ye.remove(), dt.push(ye));
      for (let Z = C?.[0] ?? 0; C && Z <= C[1]; Z++) {
        if (Oe.has(Z)) continue;
        const ye = o[Z], Se = dt.pop() ?? a.makeHead();
        Se.dataset.head = String(Z), ft(Se, ye), t.appendChild(Se), Oe.set(Z, Se);
      }
    }
  }
  function ft(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, T.part ? [] : we(T.at));
  }
  function K() {
    for (const w of Oe.values())
      w.remove(), dt.push(w);
    Oe.clear(), o.length = 0, bt = "";
  }
  function we(w) {
    let T = w + 1;
    for (; T < r.length && !Jl(r, T, M); ) T++;
    return r.slice(w, T);
  }
  let Be = 0;
  const pe = /* @__PURE__ */ new Set(), Le = /* @__PURE__ */ new Set();
  let et = 0, oe = 0;
  function ke(w, T, C) {
    cancelAnimationFrame(et), et = 0;
    const H = C ? 1 / 0 : performance.now() + eb, Z = s[w[0]].from, ye = s[w[1]].to, Se = [];
    for (const Xt of l.keys()) (Xt < Z || Xt >= ye) && Se.push(Xt);
    const Ye = [];
    for (let Xt = w[0]; Xt <= w[1]; Xt++) Ye.push(Xt);
    const at = window.innerHeight, nt = (Xt) => Xt.top < T + at && Xt.top + Xt.height > T, Tt = (Xt) => nt(Xt) ? 0 : Xt.top < T === ge ? 1 : 2;
    Ye.sort((Xt, Dn) => Tt(s[Xt]) - Tt(s[Dn]) || (ge ? Dn - Xt : Xt - Dn)), Le.clear();
    for (const Xt of Ye) {
      if (!nt(s[Xt])) break;
      for (let Dn = s[Xt].from; Dn < s[Xt].to; Dn++) Le.add(Dn);
    }
    let Zt = !1, Pn = 0;
    const sa = !ot(T, at);
    for (const Xt of Ye) {
      const Dn = s[Xt];
      if (!(!pe.size && l.has(Dn.from) && l.has(Dn.to - 1))) {
        if (!(sa && nt(Dn)) && H < 1 / 0 && (Zt = Pn++ >= $_ || performance.now() > H))
          break;
        for (let go = Dn.from; go < Dn.to && Se.length; go++) {
          const po = Se.pop();
          xe(po, l.get(po), !0);
        }
        Ue(Dn, nt(Dn));
      }
    }
    for (const Xt of c) Xt.remove();
    for (i.push(...c.splice(0)); Se.length && !(Zt ||= performance.now() > H); ) {
      const Xt = Se.pop();
      xe(Xt, l.get(Xt));
    }
    Zt && (et = requestAnimationFrame(() => De())), u.length && !ce && (ce = requestAnimationFrame(je));
  }
  function Ue(w, T) {
    for (const C of cr(w, r, q, g))
      Ie(C.index, C.x, w.top + C.dy, C.w, w.height - C.dy, T);
  }
  function De(w = !1) {
    if (!$ || We) return;
    const T = window.innerHeight, C = window.scrollY, H = C - t.offsetTop, Z = performance.now();
    if (ee = { top: H, vh: T }, C !== ct) {
      ge = C > 0 && C < ct;
      const nt = Math.max(1, Z - rt);
      st += (Math.abs(C - ct) / nt - st) * (1 - Math.exp(-nt / rb)), ct = ue = C, rt = Z;
    } else Z - rt >= ko && (st = 0);
    d?.paint({
      rows: s,
      items: r,
      width: q,
      look: g,
      top: H,
      upward: ge,
      vh: T,
      whole: A,
      between: (nt, Tt) => Fn(s, nt, Tt)
    }), he(H, T), At(H, T);
    const ye = ot(H, T), Se = ye ? Bc : ge ? Ml : Hc, Ye = ye ? Bc : ge ? Hc : Ml, at = Fn(s, H - T * Se, H + T * (1 + Ye));
    if (at) {
      if (C !== Be && (Be = C, Un = ge ? Math.max(0, s[at[0]].from - Q_) : s[at[0]].from), clearTimeout(oe), !w && st >= xo && ye) {
        clearTimeout(Ae), oe = setTimeout(De, ko);
        return;
      }
      st && gt(at, T), ke(at, H, w), ht(at, T), st || gt(at, T), ie(ee);
    }
  }
  const Ze = /* @__PURE__ */ new Map();
  function ht(w, T) {
    if (d || !a.readAhead || st < xo) return;
    const C = ge ? -1 : 1, H = Math.min(st * cb, T * ub), Z = s[ge ? w[0] : w[1]];
    for (let ye = (ge ? w[0] : w[1]) + C; s[ye] && !(Math.abs(s[ye].top - Z.top) > H); ye += C)
      for (let Se = s[ye].from; Se < s[ye].to; Se++) {
        const { s: Ye } = r[Se];
        if (Ze.has(Ye)) continue;
        const at = new Image();
        at.fetchPriority = "low", at.src = _s(Ye), Ze.set(Ye, at);
      }
    for (const [ye, Se] of Ze) {
      if (Ze.size <= db) break;
      Se.complete || Se.removeAttribute("src"), Ze.delete(ye);
    }
  }
  let ut = -1;
  function yt(w) {
    const T = w - w % gs;
    return r.slice(T, T + gs).flatMap((C) => Zs(g, C).map(({ s: H }) => H));
  }
  function gt(w, T) {
    if (d || !a.readAhead || g === "plain") return;
    const C = ge ? w[0] : w[1];
    if (C === ut) return;
    ut = C;
    const H = (nt) => {
      const [Tt, Zt] = Fn(s, ee.top - T * nt, ee.top + T * (1 + nt)) ?? w;
      return [Math.floor(s[Tt].from / gs), Math.ceil(s[Zt].to / gs)];
    }, [Z, ye] = H(fb), Se = H(hb), Ye = Math.floor(s[C].from / gs), at = [];
    for (let nt = Z; nt < ye; nt++) {
      const Tt = (nt - Ye) * (ge ? -1 : 1);
      at.push({ k: nt, away: Tt < 0 ? -Tt * 2 : Tt, close: nt >= Se[0] && nt < Se[1] });
    }
    at.sort((nt, Tt) => nt.away - Tt.away), at.length = Math.min(at.length, vb), p.ahead(at.map(({ k: nt, close: Tt }) => ({ list: yt(nt * gs), close: Tt })), st > 0);
  }
  function ot(w, T) {
    const C = d && Fn(s, w, w + T);
    if (!C) return !1;
    const H = s[C[0]].from, Z = s[C[1]].to;
    let ye = 0;
    for (let Se = H; Se < Z; Se++) d.has(r[Se].s) || ye++;
    return ye <= (Z - H) * 0.1;
  }
  function pt(w = se()) {
    return q <= 0 || !$ ? !1 : A - (w + window.innerHeight) < Fc;
  }
  function xt() {
    return a.readAhead && $ && q > 0 && !R && r.length < J_;
  }
  function Mt() {
    xt() ? Nt(!0) : d ? d.load() : jt();
  }
  function jt() {
    for (let w = 0; w < jc; w++) Ds();
  }
  let Bt = Promise.resolve();
  function Nt(w = !1) {
    return N || R || ae || (N = !0, Bt = Sn(w)), Bt;
  }
  function rn(w) {
    typeof w.stacks == "number" ? (B = w.stacks, D = typeof w.total == "number" ? w.total : null, S = w.stacked ?? null) : typeof w.total == "number" && (B = w.total);
  }
  function Ht(w, T) {
    b(w.photos, r), O = w.next, R = O === null, rn(w), ne(R), d?.spoil(), De(), d?.load(), te({ loading: !T, count: r.length, exhausted: R, total: B, tiles: D, stacked: S });
  }
  async function tn() {
    const w = W, T = X;
    let C = !1;
    te({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (w !== W) return;
      const Z = [];
      zo(Z, H.photos, 0, q, H.next === null, g, T.order, T.beside, I);
      const ye = Z.findIndex((Ye) => Ye.top > window.innerHeight - t.offsetTop), Se = H.photos.slice(0, Z[ye < 0 ? Z.length - 1 : ye]?.to ?? 0);
      if (await ea(Se, T.pictures), w !== W) return;
      Kt(T.order, T.beside), Ht(H, !1);
    } catch (H) {
      if (C = !0, w !== W) return;
      Kt(T.order, T.beside), te({ error: String(H) });
    } finally {
      w === W && (N = !1, te({ loading: !1, count: r.length, exhausted: R, total: B, tiles: D, stacked: S }), !C && !R && pt() ? Nt() : C || Mt());
    }
  }
  function ea(w, T) {
    const C = w.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const Z = new Image();
      return T.push(Z), Z.fetchPriority = "high", Z.src = _s(H), Z.decode().catch(() => {
      });
    });
    return d || C.push(p.ready(w.flatMap((H) => Zs(g, H).map(({ s: Z }) => Z)))), Promise.race([Promise.all(C), new Promise((H) => setTimeout(H, Z_))]);
  }
  function Kt(w, T) {
    X = null, Ja(), M = w, P = T;
    for (const [C, H] of Array.from(l)) xe(C, H);
    p.ahead([]), ut = -1, r.length = 0, m.length = 0, x < 1 / 0 && (x = 0), a.folded?.(null), s.length = 0, K(), u.length = 0, h = 0, A = 0, dn = za = null, O = null, B = null, D = null, S = null, R = !1, t.style.height = "0px", d?.spoil(), ue = 0, $ && window.scrollTo(0, 0);
  }
  async function Sn(w) {
    const T = W;
    let C = !1;
    te({ loading: !w, count: r.length, exhausted: R, total: B, tiles: D, stacked: S });
    try {
      do {
        const H = await a.fetchPage(O);
        if (T !== W) return;
        Ht(H, w);
      } while (!R && pt());
    } catch (H) {
      C = !0, T === W && te({ error: String(H) });
    } finally {
      T === W && (N = !1, te({ loading: !1, count: r.length, exhausted: R, total: B, tiles: D, stacked: S }), C || Mt());
    }
  }
  const Yn = /* @__PURE__ */ new Set();
  let ca = 0, Un = 0;
  function Ka(w) {
    for (let T = 0; T < r.length; T++) {
      Un >= r.length && (Un = 0);
      const C = w(r[Un]);
      if (C) return C;
      Un++;
    }
    return null;
  }
  const ua = () => Ka(({ s: w }) => Yn.has(w) || d?.has(w) ? null : w);
  function zr(w) {
    const T = /* @__PURE__ */ new Set(), C = ({ s: ye }) => !T.has(ye) && !d.asked(ye), H = (ye) => C(ye) ? ye.s : null, Z = (ye) => Zs(g, ye).find(C)?.s;
    for (const ye of [H, Z])
      for (let Se; T.size < w && (Se = Ka(ye)); ) T.add(Se);
    return [...T];
  }
  async function Ds() {
    if (!a.readAhead || a.sparing || ca >= jc) return;
    ca++;
    let w = 0;
    for (let T; $ && !N && w < 3 && (T = ua()) !== null; ) {
      Yn.add(T);
      try {
        await (await fetch(_s(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, Yn.delete(T), await new Promise((C) => setTimeout(C, 1e3));
      }
    }
    ca--;
  }
  let Or = 0;
  function vr() {
    $ && (ue = window.scrollY, !Or && (Or = requestAnimationFrame(() => {
      Or = 0;
      const w = se();
      De(), Jt && xa(), pt(w) && Nt();
    })));
  }
  let dn = null;
  function gr() {
    const w = Fn(s, se(), se() + window.innerHeight), T = [];
    if (w)
      for (const C of s.slice(w[0], w[1] + 1))
        for (let H = C.from; H < C.to; H++)
          T.push({ id: r[H].id, at: H, offset: C.top - se() });
    return T;
  }
  function pr() {
    if (dn?.y === window.scrollY) return [dn.anchor];
    const w = gr(), T = w.filter((C) => C.offset >= t.offsetTop);
    return T.length ? T : w;
  }
  function wa(w, T = null) {
    Ja(), za = ze = null;
    const C = T ?? gr(), H = !d && !w && g === k;
    k = g;
    for (const [Ye, at] of Array.from(l))
      H && !at.classList.contains("backed") ? pe.add(Ye) : xe(Ye, at);
    s.length = 0, K(), u.length = 0, h = 0, A = 0, d?.spoil();
    const Z = C.find((Ye) => Ye.offset >= t.offsetTop) ?? C[0];
    let ye = dn && dn.y === window.scrollY ? dn.anchor : Z;
    if (w) {
      w();
      const Ye = new Map(r.flatMap((nt, Tt) => (nt.m ?? [nt]).map((Zt) => [Zt.id, Tt]))), at = C.filter((nt) => Ye.has(nt.id)).map((nt) => ({ ...nt, at: Ye.get(nt.id), by: Math.abs(Ye.get(nt.id) - nt.at) }));
      ye = at.reduce((nt, Tt) => Tt.by < nt.by ? Tt : nt, at[0]);
    }
    ne(R);
    const Se = ye && s.find((Ye) => Ye.to > ye.at);
    Se && window.scrollY > 0 ? (window.scrollTo(0, Se.top + t.offsetTop - ye.offset), dn = { anchor: ye, y: window.scrollY }) : dn = null, De(!0);
    for (const Ye of pe) xe(Ye, l.get(Ye));
    a.laid?.(), pt() && Nt();
  }
  let We = null, za = null;
  const mr = () => $ && d !== null && ot(se(), window.innerHeight);
  function Ga(w, T) {
    const C = w.rows.find((H) => H.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : C.top + C.height / 2, w;
  }
  function Xa(w) {
    const T = -ta(w), C = Fn(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: H } = w.rows[C[0]], { to: Z } = w.rows[C[1]];
    return (ye) => G_(Va(ye).rows, H, Z);
  }
  function Va(w) {
    let T = We.views.get(w);
    if (T) return T;
    T = w === We.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= zo(T.rows, r, 0, q, R, g, M, P, w);
    const C = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: q, look: g, whole: C.top + C.height + kn }), We.views.set(w, Ga(T, We.anchor)), T;
  }
  function Lr() {
    const w = window.scrollY;
    if (!We && za?.y === w) return za.anchor;
    if (w <= 0) return { at: -1, y: t.offsetTop };
    const T = (t.offsetTop + window.innerHeight) / 2, [C] = Fn(s, se() + T, se() + T), H = (ye) => Math.abs(ye.x + ye.w / 2 - q / 2), { index: Z } = cr(s[C], r, q, g).reduce((ye, Se) => H(Se) < H(ye) ? Se : ye);
    return { at: Z, y: s[C].top + s[C].height / 2 - se() };
  }
  function as(w) {
    const T = performance.now();
    if (!We) {
      const C = Lr(), H = t.offsetTop;
      We = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: C,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: H,
        foot: document.documentElement.scrollHeight - H - t.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Cr)
      }, We.a = Va(I), clearTimeout(oe), clearTimeout(Ae), cancelAnimationFrame(et);
    }
    We.dragged = T - We.since < Yc, We.since = T, L = w, I = ks(w);
  }
  const ta = (w) => W_({
    middle: w.middle,
    y: We.anchor.y,
    whole: w.whole,
    head: We.head,
    foot: R ? We.foot : 1 / 0,
    vh: window.innerHeight
  });
  function rs(w) {
    const T = We.dragged && w - We.since < Yc;
    let C = T ? L : I;
    if (We.b && !T) {
      const { a: { size: H }, b: { size: Z } } = We;
      if (C > Math.min(H, Z) && C < Math.max(H, Z)) {
        const ye = Xa(We.a);
        C = Ic(ye(I), ye(H), ye(Z)) < 0.5 ? H : Z;
      }
    }
    for (Object.assign(We, Y_(We, C, Math.min(40, w - We.then), T), { then: w }); ; ) {
      if (!We.b) {
        const { size: Z, a: ye } = We;
        if (Z === ye.size) return 0;
        const Se = Z > ye.size ? Math.max(Z, C) : Math.min(Z, C), Ye = Nc(ye.size, Se, T ? Xa(ye) : null);
        if (Ye === null) return 0;
        We.b = Va(Ye);
      }
      const H = Ic(We.size, We.a.size, We.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (We.a = We.b), We.b = null;
    }
  }
  function Cr() {
    const w = performance.now(), T = window.innerHeight, C = window.scrollY;
    if (Math.abs(C - We.y) > T) {
      We.anchor = Lr();
      for (const Tt of We.views.values()) Ga(Tt, We.anchor);
      We.near = We.ahead = null;
    } else C !== We.y && (We.anchor = { ...We.anchor, y: We.anchor.y - (C - We.y) });
    We.y = C;
    const H = rs(w), { a: Z } = We, ye = We.b ?? Z, Se = [Z, ye].map(ta), Ye = (Tt) => Tt?.a === Z && Tt.b === ye && Tt.spans.every(([Zt, Pn], sa) => -Se[sa] >= Zt && T - Se[sa] <= Pn);
    Ye(We.near) ? We.b && os(T) : (We.near = Ye(We.ahead) ? We.ahead : Nr(Z, ye, T), We.ahead = null, ss(We.near, T), ls());
    const { near: at } = We, nt = C - We.head;
    t.classList.add("zooming"), d.glide(at, Se.map((Tt, Zt) => Tt + at.down[Zt]), H, { width: q, top: nt, vh: T }), Ir(Se, H, nt), !We.b && We.size === I && w - We.since > ob ? Dr() : We.frame = requestAnimationFrame(Cr);
  }
  function Nr(w, T, C) {
    const H = C * 0.4, Z = [w, T].map(ta).map((Ye) => [-Ye - H, C - Ye + H]), ye = K_(w, T, Z[0], Z[1]), Se = Oa(T, 1, ye);
    return w !== T && Se.push(...Oa(w, 0, ye)), { a: w, b: T, near: ye, items: r, look: g, down: Z.map(([Ye]) => Ye), spans: Z, signs: Se };
  }
  function ss(w, T) {
    const [{ down: C }, H] = [w, T / 2 + T * 0.4], Z = [];
    for (const { index: ye, a: Se, b: Ye } of w.near)
      Ql(Math.max(Se.w, Se.h, Ye.w, Ye.h) * devicePixelRatio) && Z.push({ s: r[ye].s, away: Math.abs(Ye.y + Ye.h / 2 - C[1] - H) });
    ze = null, d.want(Z.sort((ye, Se) => ye.away - Se.away).map(({ s: ye }) => ye));
  }
  function os(w) {
    if (We.ahead) return;
    const { a: T, b: C } = We, H = C.size > T.size ? 1 / 0 : 0;
    let Z = !1;
    const ye = Xa(C), Se = Nc(C.size, H, (Ye) => We.views.has(Ye) ? ye(Ye) : Z ? H : (Z = !0, ye(Ye)));
    Se !== null && !Z && (We.ahead = Nr(C, Va(Se), w));
  }
  function ls() {
    for (const { el: w } of We.signs) w.remove();
    We.signs = We.near.signs, t.append(...We.signs.map(({ el: w }) => w));
  }
  function Oa(w, T, C) {
    const H = /* @__PURE__ */ new Map();
    for (const at of C)
      (T ? at.only >= 0 : at.only < 0) && H.set(at.index, at);
    const Z = [];
    if (!H.size) return Z;
    const ye = Math.max(...H.keys()), Se = Math.min(...H.keys()), Ye = w.rows.filter((at) => at.to > Se && at.from <= ye);
    for (const at of Ye.flatMap((nt) => ml(nt, r, q, g))) {
      const nt = H.get(at.at);
      if (!nt) continue;
      const Tt = a.makeHead();
      Tt.classList.add("adrift"), ft(Tt, at);
      const Zt = T ? nt.b : nt.a;
      at.part && (Tt.style.width = at.w + "px"), Z.push({ el: Tt, box: nt, right: at.x - Zt.x, down: at.top - Zt.top });
    }
    return Z;
  }
  function Ir(w, T, C) {
    for (const { el: H, box: Z, right: ye, down: Se } of We.signs) {
      const Ye = Z.a.top + w[0], at = Z.a.x + (Z.b.x - Z.a.x) * T + ye, nt = Ye + (Z.b.top + w[1] - Ye) * T + Se + C;
      H.style.transform = "translate(" + at.toFixed(2) + "px," + nt.toFixed(2) + "px)", Z.only && (H.style.opacity = U_(Z.only, T).toFixed(3));
    }
  }
  function Ja() {
    if (We) {
      cancelAnimationFrame(We.frame);
      for (const { el: w } of We.signs) w.remove();
      We = null, t.classList.remove("zooming"), d?.rest();
    }
  }
  function Dr() {
    const { a: w, anchor: T } = We, C = Math.round(We.head - ta(w));
    if (Ja(), w.rows !== s) {
      for (const [H, Z] of Array.from(l)) xe(H, Z);
      K(), u.length = 0, s.length = 0;
      for (const H of w.rows) {
        s.push(H);
        for (const Z of ml(H, r, q, g)) o.push(Z);
      }
      h = w.packed, A = w.whole, ne(R);
    }
    if (dn = null, !$) {
      ue = C;
      return;
    }
    window.scrollY !== C && window.scrollTo(0, C), ct = ue = window.scrollY, rt = performance.now(), st = 0, za = { anchor: T, y: window.scrollY }, De(), a.laid?.(), pt() && Nt();
  }
  function na() {
    We && (We.a = Va(I), Dr());
  }
  async function Fr() {
    const w = ++W;
    N = !0, te({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const Ye = Fn(s, se(), se() + window.innerHeight * (1 + Ml));
      return Ye ? s[Ye[1]].to : 0;
    }, C = [], H = /* @__PURE__ */ new Map(), Z = () => {
      if (!ae || window.scrollY <= 0) return C.length >= T();
      const Ye = pr(), at = Ye.filter((nt) => H.has(nt.id)).map((nt) => H.get(nt.id));
      return at.length * 2 > Ye.length && C.length >= Math.max(...at) + 2 * gr().length;
    };
    let ye = null, Se = !1;
    try {
      do {
        const at = await a.fetchPage(ye);
        if (w !== W) return;
        for (const nt of at.photos) {
          if (ae) for (const Tt of nt.m ?? [nt]) H.set(Tt.id, C.length);
          C.push(nt);
        }
        ye = at.next, rn(at);
      } while (ye !== null && !Z());
      const Ye = ae ? pr() : null;
      ae = !1, N = !1, O = ye, R = ye === null, wa(() => {
        r.length = 0, m.length = 0, b(C, r);
      }, Ye);
    } catch (Ye) {
      Se = !0, w === W && te({ error: String(Ye) });
    } finally {
      w === W && (Se && (N = !1), te({ loading: !1, count: r.length, exhausted: R, total: B, tiles: D, stacked: S }), Se || Mt());
    }
  }
  function jr() {
    if (!$) return;
    const w = t.clientWidth;
    w === q || w <= 0 || (q = w, wa());
  }
  let La = !1, Jt = null, aa = 0, An = null, Wn = !1;
  function ya(w, T) {
    const C = t.getBoundingClientRect();
    return { x: w - C.left, y: T - C.top };
  }
  function Br(w) {
    An || (An = document.createElement("div"), An.className = "marquee", t.appendChild(An)), An.hidden = !1, An.style.width = w.right - w.left + "px", An.style.height = w.bottom - w.top + "px", An.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function xa() {
    if (!Jt) return;
    const { x: w, y: T } = ya(Jt.cx, Jt.cy);
    if (!Jt.live) {
      if (Math.abs(w - Jt.ax) < qc && Math.abs(T - Jt.ay) < qc) return;
      Jt.live = !0, a.sweepStart(Jt.index === null ? null : r[Jt.index], Jt.index);
    }
    const C = {
      left: Math.min(Jt.ax, w),
      right: Math.max(Jt.ax, w),
      top: Math.min(Jt.ay, T),
      bottom: Math.max(Jt.ay, T)
    };
    Br(C), a.sweepMove(_l(s, r, q, C, g).map((H) => r[H]));
  }
  function Q(w) {
    if (na(), Wn = !1, !La || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: C } = ya(w.clientX, w.clientY), Z = _l(s, r, q, { left: T, top: C, right: T, bottom: C }, g);
    Jt = {
      ax: T,
      ay: C,
      cx: w.clientX,
      cy: w.clientY,
      index: Z.length ? Z[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Re), window.addEventListener("pointerup", He), window.addEventListener("pointercancel", He);
  }
  function Re(w) {
    Jt && (Jt.cx = w.clientX, Jt.cy = w.clientY, !aa && (aa = requestAnimationFrame(() => {
      aa = 0, xa();
    })));
  }
  function He(w) {
    if (!Jt) return;
    window.removeEventListener("pointermove", Re), window.removeEventListener("pointerup", He), window.removeEventListener("pointercancel", He), cancelAnimationFrame(aa), aa = 0, Jt.cx = w.clientX, Jt.cy = w.clientY, xa();
    const T = Jt.live;
    Jt = null, An && (An.hidden = !0), T && (Wn = !0, a.sweepEnd());
  }
  t.addEventListener("pointerdown", Q);
  function Et(w) {
    const T = w.target.closest(".tile");
    if (T || !d) return T;
    const { x: C, y: H } = ya(w.clientX, w.clientY), [Z] = _l(s, r, q, { left: C, top: H, right: C, bottom: H }, g);
    return Z === void 0 ? null : (De(!0), l.get(Z) ?? null);
  }
  function zt(w) {
    if (Wn) {
      Wn = !1;
      return;
    }
    const T = w.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], w);
      return;
    }
    const C = Et(w);
    if (!C || !t.contains(C)) return;
    const H = Number(C.dataset.index), Z = r[H];
    Z && a.activate && a.activate(Z, w, C, H);
  }
  t.addEventListener("click", zt);
  let Gt = null;
  const nn = matchMedia("(prefers-reduced-motion: reduce)");
  function Rn(w) {
    const T = pn.get(w.target.closest(".tile"));
    for (const H of T?.cards ?? []) H.classList.remove("prompt");
    const C = w.type === "pointerover" && w.pointerType === "mouse" && !nn.matches ? T?.deck : null;
    C !== Gt && (Gt?.open(!1), C?.open(!0), Gt = C);
  }
  t.addEventListener("pointerover", Rn), t.addEventListener("pointerleave", Rn);
  const _r = new MutationObserver(p.redraw);
  _r.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Za(w) {
    const T = a.menu && Et(w);
    if (!T) return;
    const C = Number(T.dataset.index);
    r[C] && a.menu(r[C], w, T, C);
  }
  t.addEventListener("contextmenu", Za), window.addEventListener("scroll", vr, { passive: !0 });
  let ra = 0;
  const an = new ResizeObserver(() => {
    clearTimeout(ra), ra = setTimeout(jr, 100);
  });
  an.observe(t);
  const fn = new IntersectionObserver(
    (w) => {
      $ && w.some((T) => T.isIntersecting) && Nt();
    },
    { rootMargin: "0px 0px " + Fc + "px 0px" }
  );
  fn.observe(n);
  let In = 3, Qa = 0;
  function is() {
    !a.readAhead || a.sparing || In-- <= 0 || (ze = null, d = O_(t, {
      next: (w) => $ ? zr(w) : [],
      colour: vt,
      arrived: () => {
        d.freshen() && De();
      },
      idle: jt,
      lost: () => {
        d = null, Ja(), wa(), Mt(), Qa = setTimeout(() => {
          is(), Mt();
        }, tb);
      }
    }));
  }
  return q = t.clientWidth, Nt(), is(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      W++, ae = !1;
      for (const C of X?.pictures ?? []) C.complete || C.removeAttribute("src");
      if (a.readAhead && r.length) {
        X = { order: w, beside: T, pictures: [] }, N = !0, Bt = tn();
        return;
      }
      N = !1, Kt(w, T), De(), Nt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== B && (B = T, Ce(), te({ total: B }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of Oe) a.fillHead(T, o[w], we(o[w].at));
      if (a.fill)
        for (const [w, T] of l)
          a.fill(T, r[w]), Fe(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = L, C = M, H = P) {
      X && (Object.assign(X, { order: C, beside: H }), [C, H] = [M, P]);
      const Z = w === g && C === M && H === P;
      if (!(Z && T === L)) {
        if (Z && (We || mr())) {
          as(T);
          return;
        }
        g = w, L = T, I = ks(T), M = C, P = H, q = t.clientWidth, wa(), Mt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== $ && ($ = w, na(), clearTimeout(Ae), w && (window.scrollTo(0, ue), jr(), De(!0), U ? this.refresh() : pt() ? Nt() : Mt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return U = !$, U ? Promise.resolve() : (X ? this.reset(X.order, X.beside) : Bt = Fr(), Bt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ae = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const T = (H) => H.id === w || H.m?.some((Z) => Z.id === w);
      let C = 0;
      for (; ; ) {
        for (; C < r.length; C++) if (T(r[C])) return C;
        if (R) return -1;
        const H = r.length;
        if (await Nt(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      We && (na(), De(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), sb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (na(); w >= h && !R; ) {
        const Z = h;
        if (await Nt(), h === Z) break;
      }
      const T = s.find((Z) => Z.to > w);
      if (!T) return null;
      const C = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, t.offsetTop + T.top - C)), De(!0);
      const H = l.get(w);
      return H ? { item: r[w], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: na,
    /** Bring out the next part that is folded away. */
    unfold() {
      na(), x = Cn(m[0]), b(m.splice(0), r), ne(R), d?.spoil(), De(), d?.load(), te({ loading: !1, count: r.length, exhausted: R, total: B, tiles: D, stacked: S });
    },
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      La = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const T = W, C = Pr(r, w, M);
      let H = w;
      for (; !Jl(r, H, M); ) H--;
      for (; ; ) {
        const Z = we(H), ye = r.length;
        if (R || H + Z.length < ye - Ei) return { from: H, day: C, items: Z };
        if (await Nt(), T !== W || r.length === ye) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return r.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      W++, $ = !1, t.removeEventListener("click", zt), t.removeEventListener("pointerover", Rn), t.removeEventListener("pointerleave", Rn), _r.disconnect(), p.destroy(), t.removeEventListener("contextmenu", Za), clearTimeout(Ae), t.removeEventListener("pointerdown", Q), window.removeEventListener("pointermove", Re), window.removeEventListener("pointerup", He), window.removeEventListener("pointercancel", He), window.removeEventListener("scroll", vr), an.disconnect(), fn.disconnect(), clearTimeout(ra), clearTimeout(oe), clearTimeout(Qa), cancelAnimationFrame(et), cancelAnimationFrame(ce), Ja(), d?.destroy(), cancelAnimationFrame(aa), An?.remove();
    }
  };
}
var bb = /* @__PURE__ */ E("<small> </small>"), wb = /* @__PURE__ */ E('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), yb = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function Gc(t, n) {
  Lt(n, !0);
  let a = re(n, "key", 3, ""), r = re(n, "grouped", 3, ""), s = re(n, "total", 3, null), o = re(n, "triage", 3, !1), l = re(n, "look", 3, "plain"), i = re(n, "tall", 3, Is), c = re(n, "active", 3, !0), u = re(n, "dated", 3, null), d = re(n, "dates", 3, "above"), p = re(n, "excludedDirs", 19, () => []), h = re(n, "selecting", 3, !1), m = re(n, "selectedKeys", 19, () => []), x = re(n, "onActivate", 3, () => {
  }), b = re(n, "onMenu", 3, null), g = re(n, "onDay", 3, () => {
  }), k = re(n, "onOverride", 3, async () => null), M = re(n, "onExcludeFolder", 3, () => {
  }), P = re(n, "onState", 3, () => {
  }), L = re(n, "onSweepStart", 3, () => {
  }), I = re(n, "onSweepMove", 3, () => {
  }), A = re(n, "onSweepEnd", 3, () => {
  }), O = /* @__PURE__ */ V(null), B = /* @__PURE__ */ V(null), D = /* @__PURE__ */ V(null), S = null, R = "", N = "";
  const q = /* @__PURE__ */ Y(() => new Set(m())), W = { null: "exclude", exclude: "include", include: "clear" };
  function ce(K) {
    const we = K.toLowerCase().startsWith(zs.toLowerCase()) ? K.slice(zs.length + 1) : K;
    return we.length > 64 ? "…" + we.slice(-64) : we;
  }
  function te(K) {
    const we = document.createElement("div");
    we.className = "tile-path", K.appendChild(we);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", K.appendChild(Be);
    const pe = document.createElement("button");
    pe.className = "dirchip", pe.type = "button", pe.textContent = "Exclude folder", K.appendChild(pe);
  }
  function $(K, we) {
    const Be = K.querySelector(".tile-path");
    Be && (Be.textContent = we.p ? ce(we.p) : "");
    const pe = K.querySelector(".dirchip");
    if (pe) {
      const et = id(we.p ?? ""), oe = et !== "" && Si(p(), et);
      pe.hidden = et === "", pe.disabled = oe, pe.dataset.state = oe ? "exclude" : "none", pe.title = oe ? `Already excluded: ${et}` : `Exclude everything in ${et}, subfolders too`;
    }
    const Le = K.querySelector(".chip");
    Le && (Le.dataset.state = we.o || "none", Le.textContent = we.o === "exclude" ? "Excluded" : we.o === "include" ? "Kept" : "Exclude this file", Le.title = we.o === "exclude" ? "You excluded this file. Click to keep it" : we.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ue = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), ge = /* @__PURE__ */ Y(() => d() === "beside"), U = r_();
  let X = !0, ae = !1;
  function ne() {
    if (X && e(O).clientWidth > 0) {
      const K = ks(i());
      U.update(S.itemsBetween(0, 1 / 0), e(O).clientWidth, l(), ae, e(ue), e(ge), K), X = !1;
    }
    return U;
  }
  const Ee = (K) => c() ? ne().dayAt(K) : void 0;
  let Ce = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function se() {
    X = !0, e(ue) && requestIdleCallback(() => {
      e(O) && e(ue) && _(Ce, ne() && ae ? U.months() : []);
    });
  }
  let ve = null;
  function xe(K) {
    const we = K.target.closest(".tile");
    if (!we || K.ctrlKey || K.altKey || K.metaKey) return;
    const Be = Number(we.dataset.index);
    if (K.key === "Tab" && K.shiftKey) {
      e(D).tabIndex = -1, setTimeout(() => e(D).tabIndex = 0);
      return;
    }
    if (K.key === "Enter" || K.key === " " && h()) {
      K.preventDefault(), K.repeat || x()(S.at(Be).item, we, Be, K.shiftKey);
      return;
    }
    const pe = ne().step(Be, K.key, window.innerHeight - e(O).offsetTop, ve);
    pe && (K.preventDefault(), ve = pe.goal, pe.at !== Be && Ke(pe.at));
  }
  async function Ke(K) {
    me(K), S.at(K).tile || await S.walkTo(K), S.focus(K);
  }
  function me(K) {
    const { top: we, height: Be, lead: pe } = U.rowOf(K), Le = we - pe, et = Be + pe, oe = h() ? 78 : 14, ke = Le + et + e(O).offsetTop + oe - window.innerHeight;
    window.scrollY > Le ? window.scrollTo(0, Le) : window.scrollY < ke && window.scrollTo(0, ke);
  }
  function Pe() {
    S.finishZoom();
    const K = ne().firstBelow(window.scrollY);
    K >= 0 && Ke(K);
  }
  function le(K) {
    const we = K.target.closest(".tile"), Be = we && S.at(Number(we.dataset.index)).item;
    if (!Be) return;
    const pe = Be.d ? ir(Be.d) : "No date";
    we.setAttribute("role", "button"), we.setAttribute("aria-label", Be.n > 1 ? `${pe}, stack of ${Be.n}` : pe);
  }
  function _e() {
    e(D).tabIndex = 0, e(D).addEventListener("focus", Pe), e(O).addEventListener("keydown", xe), e(O).addEventListener("pointerdown", () => ve = null), e(O).addEventListener("focusin", le);
  }
  function Xe(K) {
    const we = document.createElement("span");
    we.className = "tick", K.appendChild(we);
  }
  function tt(K, we) {
    K.dataset.selected = e(q).has(Ko(we)) ? "on" : "off";
  }
  function Te() {
    const K = document.createElement("div");
    K.className = "day", K.setAttribute("role", "heading"), K.setAttribute("aria-level", "2");
    const we = document.createElement("button");
    we.type = "button", we.className = "day-name", we.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, K.append(we, Be), K;
  }
  function Me(K, we, Be, pe) {
    const Le = Xh(we, Be);
    K.replaceChildren(...["date", "weekday", "month", "year"].map((et) => {
      const oe = document.createElement("span");
      return oe.className = et, oe.textContent = Le[et], oe;
    })), K.classList.toggle("first", Be), K.classList.toggle("leads", pe);
  }
  let Je = /* @__PURE__ */ V(
    null
    // the next part that is folded away
  ), Ge = /* @__PURE__ */ V(
    []
    // of somebody's photographs, as the first page says: `{t, title, about, photos}`
  );
  function it(K, we) {
    const Be = e(Ge).find((et) => et.t === we), pe = document.createElement("strong");
    pe.textContent = Be?.title ?? "";
    const Le = document.createElement("span");
    Le.textContent = Be?.about ?? "", K.replaceChildren(pe, ` ${Be?.photos.toLocaleString() ?? ""}`, Le), K.title = "";
  }
  function lt(K, { day: we, month: Be, w: pe, beside: Le, leads: et, part: oe = 0 }, ke) {
    K.classList.toggle("beside", Le === !0), K.classList.toggle("part", oe > 0);
    const [Ue, De] = K.children;
    if (Ue.disabled = oe > 0, oe) return it(Ue, oe);
    Le ? Me(Ue, we, Be, et) : Ue.replaceChildren(...Vh(we, Be, pe).flatMap(([yt, gt], ot) => {
      const pt = document.createElement("strong");
      return pt.textContent = yt, [ot ? " · " : "", pt, gt && " " + gt];
    }));
    const Ze = we ? ir(we) : "No date";
    Ue.title = h() || !we ? "" : `See only ${Ze}`;
    const ht = h() ? ke.filter((yt) => e(q).has(Ko(yt))).length : 0, ut = ht ? ht === ke.length ? "all" : "some" : "none";
    De.dataset.state = ut, De.title = ut === "all" ? "Deselect the whole day" : "Select the whole day", De.setAttribute("aria-label", `Select the whole day, ${Ze}`), De.setAttribute("aria-pressed", ut === "some" ? "mixed" : String(ut === "all"));
  }
  vn(() => (S = _b(e(O), e(B), {
    fetchPage: async (K) => {
      const we = await n.fetchPage(K);
      return K || _(Ge, we.parts ?? []), we;
    },
    thumbHash: yi,
    average: jv,
    readAhead: !o(),
    sparing: _n,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? te : Xe,
    fill: o() ? $ : tt,
    look: hn(() => l()),
    tall: hn(() => i()),
    order: hn(() => e(ue)),
    beside: hn(() => e(ge)),
    folded: (K) => _(Je, K, !0),
    makeHead: Te,
    fillHead: lt,
    head: ({ day: K, at: we, part: Be }, pe) => {
      !Be && pe.target.closest(".day-all, .day-name") && g()(K, we);
    },
    laid: se,
    menu: b() ? (K, we, Be, pe) => {
      we.preventDefault(), b()(K, Be, pe, we.clientX, we.clientY);
    } : null,
    onState: (K) => {
      ae = K.exhausted ?? ae, se(), P()(K);
    },
    sweepStart: (K, we) => L()(K, we),
    sweepMove: (K) => I()(K),
    sweepEnd: () => A()(),
    activate: async (K, we, Be, pe) => {
      if (we.target.closest(".dirchip")) {
        M()(K);
        return;
      }
      if (!we.target.closest(".chip")) {
        x()(K, Be, pe, we.shiftKey);
        return;
      }
      const Le = W[K.o ?? "null"];
      K.o = await k()(K, Le), $(Be, K);
    }
  }), R = a(), N = r(), S.setSweeping(h()), S.setActive(c()), o() || _e(), () => S?.destroy())), Rt(() => {
    S?.setSweeping(h());
  }), Rt(() => {
    const K = a(), we = r(), Be = s(), pe = c(), Le = l(), et = i(), oe = e(ue), ke = e(ge);
    S && (S.setActive(pe), pe && (X = !0, K !== R ? (R = K, _(Ce, []), S.setLook(Le, et), S.reset(oe, ke)) : (S.setLook(Le, et, oe, ke), we !== N && S.regroup()), N = we, Be !== null && S.setTotal(Be)));
  });
  function kt() {
    S?.finishZoom();
  }
  function ze(K) {
    return S?.walkTo(K);
  }
  function $e() {
    return S?.refresh();
  }
  function he(K) {
    return S?.at(K);
  }
  function be(K) {
    S?.focus(K);
  }
  async function Ae(K) {
    return await S?.indexOf(K) ?? -1;
  }
  function qe(K) {
    S?.flash(K);
  }
  function ct(K, we) {
    return S?.itemsBetween(K, we) ?? [];
  }
  async function rt(K) {
    return await S?.dayAround(K) ?? { from: K, day: null, items: [] };
  }
  let st = "";
  Rt(() => {
    const K = p().join(`
`);
    !S || K === st || (st = K, S.refill());
  });
  let ee = null, ie = !1;
  Rt(() => {
    const K = m(), we = h();
    !S || K === ee && we === ie || (ee = K, ie = we, S.refill());
  });
  var Ie = {
    finishZoom: kt,
    walkTo: ze,
    refresh: $e,
    tileAt: he,
    focusTile: be,
    indexOf: Ae,
    flash: qe,
    itemsBetween: ct,
    dayAround: rt
  }, Fe = yb();
  Pt("resize", ln, () => X = !0);
  var vt = Qe(Fe);
  {
    var mt = (K) => {
      {
        let we = /* @__PURE__ */ Y(() => !c());
        u_(K, {
          dayAt: Ee,
          get months() {
            return e(Ce);
          },
          get hidden() {
            return e(we);
          }
        });
      }
    };
    G(vt, (K) => {
      e(ue) && K(mt);
    });
  }
  var je = v(vt, 2);
  Bn(je, (K) => _(D, K), () => e(D));
  var Oe = v(je, 2);
  let dt;
  var bt = f(Oe);
  Bn(bt, (K) => _(B, K), () => e(B)), Bn(Oe, (K) => _(O, K), () => e(O));
  var At = v(Oe, 2);
  {
    var ft = (K) => {
      const we = /* @__PURE__ */ Y(() => e(Ge).find((ut) => ut.t === e(Je))), Be = /* @__PURE__ */ Y(() => e(Ge).filter((ut) => ut.t > e(Je)));
      var pe = wb(), Le = f(pe), et = f(Le), oe = v(et), ke = f(oe), Ue = v(Le, 2), De = f(Ue), Ze = v(Ue, 2);
      {
        var ht = (ut) => {
          var yt = bb(), gt = f(yt);
          F((ot) => j(gt, `Then ${ot ?? ""}`), [
            () => e(Be).map((ot) => `${ot.photos.toLocaleString()} ${ot.title.toLowerCase()}`).join(", ")
          ]), y(ut, yt);
        };
        G(Ze, (ut) => {
          e(Be).length && ut(ht);
        });
      }
      F(
        (ut, yt) => {
          j(et, `Show ${ut ?? ""} more: `), j(ke, yt), j(De, e(we)?.about);
        },
        [
          () => e(we)?.photos.toLocaleString(),
          () => e(we)?.title.toLowerCase()
        ]
      ), J("click", Le, () => S.unfold()), y(K, pe);
    };
    G(At, (K) => {
      e(Je) !== null && c() && K(ft);
    });
  }
  return F(() => {
    fe(je, "hidden", !c()), dt = Ve(Oe, 1, "canvas", null, dt, { selecting: h() }), fe(Oe, "hidden", !c());
  }), y(t, Fe), Ct(Ie);
}
Ft(["click"]);
const zd = "photos.stack", Xc = { on: !0, level: null };
function xb(t) {
  let n = null;
  try {
    n = JSON.parse(t ?? "");
  } catch {
    return { ...Xc };
  }
  return n === null || typeof n != "object" ? { ...Xc } : {
    on: n.on !== !1,
    level: typeof n.level == "string" && n.level ? n.level : null
  };
}
function kb() {
  return xb(localStorage.getItem(zd));
}
function Vc({ on: t, level: n }) {
  const a = { on: t, level: n };
  return localStorage.setItem(zd, JSON.stringify(a)), a;
}
function Sb(t, n) {
  return t.level === null || n.some((a) => a.value === t.level) ? t : { ...t, level: null };
}
function El(t) {
  return t.on ? { stack: "on", ...t.level === null ? {} : { level: t.level } } : {};
}
var Mb = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Eb = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), Tb = /* @__PURE__ */ Hn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Ab = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Rb = /* @__PURE__ */ Hn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Pb = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), zb = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), Ob = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Lb = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Cb(t, n) {
  Lt(n, !0);
  let a = re(n, "rows", 19, () => []), r = re(n, "rules", 19, () => []), s = re(n, "root", 3, null), o = re(n, "picked", 3, null), l = re(n, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => n.screen.rule !== !1);
  function c(x) {
    const b = n.screen.id === 0 && r().find((g) => g.predicate === x.key)?.term;
    return b ? Yo(b) : n.screen.label ? n.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(a().map((x) => [
    x.key,
    n.screen.rule === !1 ? null : cd(r(), n.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = Qn(), h = Qe(p);
  {
    var m = (x) => {
      var b = Lb(), g = f(b), k = f(g), M = f(k);
      {
        var P = (D) => {
          var S = Mb();
          y(D, S);
        };
        G(M, (D) => {
          e(i) && D(P);
        });
      }
      var L = v(M), I = f(L), A = v(L, 3);
      {
        var O = (D) => {
          var S = Eb(), R = f(S);
          F(() => j(R, n.screen.heading[1])), y(D, S);
        };
        G(A, (D) => {
          n.screen.heading[1] && D(O);
        });
      }
      var B = v(g);
      St(B, 21, a, Ma, (D, S, R) => {
        const N = /* @__PURE__ */ Y(() => e(u).get(e(S).key));
        var q = Ob();
        let W;
        var ce = f(q);
        {
          var te = (me) => {
            const Pe = /* @__PURE__ */ Y(() => l().has(e(S).key));
            var le = Ab(), _e = f(le);
            let Xe;
            var tt = f(_e);
            {
              var Te = (Me) => {
                var Je = Tb();
                y(Me, Je);
              };
              G(tt, (Me) => {
                e(Pe) && Me(Te);
              });
            }
            F(
              (Me) => {
                Xe = Ve(_e, 1, "check svelte-1v3p82v", null, Xe, { on: e(Pe) }), fe(_e, "aria-checked", e(Pe)), fe(_e, "aria-label", `Tick ${Me ?? ""}`);
              },
              [() => c(e(S))]
            ), J("click", _e, (Me) => {
              Me.stopPropagation(), n.oncheck(e(S), R, Me.shiftKey);
            }), y(me, le);
          };
          G(ce, (me) => {
            e(i) && me(te);
          });
        }
        var $ = v(ce), ue = f($), ge = f(ue);
        {
          var U = (me) => {
            var Pe = Rb(), le = f(Pe);
            F(() => {
              fe(Pe, "aria-label", d[e(N)]), fe(le, "d", e(N) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(me, Pe);
          };
          G(ge, (me) => {
            e(N) && me(U);
          });
        }
        var X = v(ue, 2);
        {
          var ae = (me) => {
            var Pe = Pb(), le = f(Pe);
            F(
              (_e) => {
                fe(Pe, "aria-pressed", o() === e(S).key), j(le, _e);
              },
              [() => c(e(S))]
            ), y(me, Pe);
          }, ne = (me) => {
            var Pe = un();
            F((le) => j(Pe, le), [() => c(e(S))]), y(me, Pe);
          };
          G(X, (me) => {
            n.screen.sheet !== !1 ? me(ae) : me(ne, -1);
          });
        }
        var Ee = v($), Ce = f(Ee), se = v(Ee), ve = f(se), xe = v(se);
        {
          var Ke = (me) => {
            var Pe = zb(), le = f(Pe);
            F(() => j(le, e(S).detail ?? "")), y(me, Pe);
          };
          G(xe, (me) => {
            n.screen.heading[1] && me(Ke);
          });
        }
        F(
          (me, Pe) => {
            W = Ve(q, 1, "svelte-1v3p82v", null, W, {
              picked: o() === e(S).key,
              clickable: n.screen.sheet !== !1
            }), Ve(ue, 1, `mark ${e(N) ?? "" ?? ""}`, "svelte-1v3p82v"), fe(ue, "title", d[e(N)] ?? ""), j(Ce, me), j(ve, Pe);
          },
          [() => wt(e(S).paths), () => qn(e(S).bytes)]
        ), J("click", q, () => n.onpick(e(S))), y(D, q);
      }), F(() => j(I, n.screen.heading[0] ?? "")), y(x, b);
    };
    G(h, (x) => {
      a().length && x(m);
    });
  }
  y(t, p), Ct();
}
Ft(["click"]);
var Nb = /* @__PURE__ */ Hn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Ib = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), Db = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Fb = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Jc(t, n) {
  Lt(n, !0);
  let a = re(n, "error", 3, !1), r = re(n, "action", 3, null), s = re(n, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  vn(() => (c(), i));
  var u = Fb();
  let d;
  var p = f(u);
  {
    var h = (P) => {
      var L = Nb();
      y(P, L);
    };
    G(p, (P) => {
      a() && P(h);
    });
  }
  var m = v(p, 2), x = f(m), b = v(m, 2);
  {
    var g = (P) => {
      var L = Ib(), I = f(L);
      F(() => j(I, r().label)), J("click", L, () => {
        r().run(), s()();
      }), y(P, L);
    };
    G(b, (P) => {
      r() && P(g);
    });
  }
  var k = v(b, 2);
  {
    var M = (P) => {
      var L = Db();
      J("click", L, () => s()()), y(P, L);
    };
    G(k, (P) => {
      a() && P(M);
    });
  }
  wn(u, (P) => yn?.(P)), F(() => {
    d = Ve(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), j(x, n.text);
  }), Pt("pointerenter", u, i), Pt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), Pa(1, u, () => qo, () => ({ duration: 180 })), Pa(2, u, () => qo, () => ({ duration: 120 })), y(t, u), Ct();
}
Ft(["focusin", "focusout", "click"]);
var jb = /* @__PURE__ */ Hn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Bb = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), Hb = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), qb = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), Yb = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), Ub = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Wb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Kb = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), Gb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Xb = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Vb = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Jb(t, n) {
  Lt(n, !0);
  let a = re(n, "version", 3, 0), r = re(n, "excludedDirs", 19, () => []), s = re(n, "picked", 3, null), o = re(n, "busy", 3, !1), l = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set()));
  async function d(k) {
    _(c, new Set(e(c)).add(k), !0);
    const M = await n.onload(k), P = new Map(e(l)), L = new Set(e(u));
    M ? (P.set(k, M), L.delete(k)) : L.add(k), _(l, P, !0), _(u, L, !0), _(c, new Set([...e(c)].filter((I) => I !== k)), !0);
  }
  function p(k) {
    if (e(i).has(k)) {
      _(i, new Set([...e(i)].filter((M) => M !== k)), !0);
      return;
    }
    _(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let h = -1;
  Rt(() => {
    const k = a();
    if (k !== h) {
      h = k, e(i).has(n.root) || _(i, new Set(e(i)).add(n.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const m = /* @__PURE__ */ Y(() => {
    const k = [], M = (A, O, B, D, S, R) => {
      const N = e(l).get(A), q = e(i).has(A);
      if (k.push({
        key: A,
        name: O,
        depth: B,
        paths: D,
        bytes: S,
        deeper: R,
        expanded: q,
        here: N?.here ?? null,
        truncated: !!N?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Si(r(), A)
      }), !(!q || !N))
        for (const W of N.children)
          M(W.path, W.name, B + 1, W.paths, W.bytes, W.deeper);
    }, P = e(l).get(n.root), L = P ? P.children.reduce((A, O) => A + O.paths, 0) + P.here.paths : 0, I = P ? P.children.reduce((A, O) => A + O.bytes, 0) + P.here.bytes : 0;
    return M(n.root, n.root, 0, L, I, !0), k;
  }), x = 8;
  var b = Vb(), g = v(f(b), 2);
  St(g, 17, () => e(m), (k) => k.key, (k, M) => {
    var P = Xb(), L = Qe(P);
    let I;
    var A = f(L);
    let O;
    var B = v(A, 2);
    {
      var D = (se) => {
        var ve = Bb(), xe = f(ve);
        {
          var Ke = (Pe) => {
            var le = un("…");
            y(Pe, le);
          }, me = (Pe) => {
            var le = jb(), _e = f(le);
            F(() => fe(_e, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Pe, le);
          };
          G(xe, (Pe) => {
            e(M).loading ? Pe(Ke) : Pe(me, -1);
          });
        }
        F(() => {
          fe(ve, "aria-expanded", e(M).expanded), fe(ve, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), fe(ve, "title", e(M).expanded ? "Close" : "Open");
        }), J("click", ve, () => p(e(M).key)), y(se, ve);
      }, S = (se) => {
        var ve = Hb();
        y(se, ve);
      };
      G(B, (se) => {
        e(M).deeper ? se(D) : se(S, -1);
      });
    }
    var R = v(B, 2);
    {
      var N = (se) => {
        var ve = qb(), xe = f(ve);
        F(() => j(xe, e(M).key)), y(se, ve);
      }, q = (se) => {
        var ve = Yb(), xe = f(ve);
        F(() => {
          fe(ve, "title", `Show the kept files in ${e(M).key ?? ""}`), j(xe, e(M).name);
        }), J("click", ve, () => n.onpick(e(M))), y(se, ve);
      };
      G(R, (se) => {
        e(M).depth === 0 ? se(N) : se(q, -1);
      });
    }
    var W = v(R, 2), ce = f(W), te = v(W, 2), $ = f(te), ue = v(te, 2), ge = f(ue);
    {
      var U = (se) => {
        var ve = Ub();
        F(() => {
          ve.disabled = o() || e(M).excluded, fe(ve, "aria-label", `Exclude ${e(M).name ?? ""}`), fe(ve, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), J("click", ve, () => n.onexclude(e(M))), y(se, ve);
      };
      G(ge, (se) => {
        e(M).depth > 0 && se(U);
      });
    }
    var X = v(L, 2);
    {
      var ae = (se) => {
        var ve = Wb();
        let xe;
        F((Ke) => xe = Yt(ve, "", xe, Ke), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(se, ve);
      }, ne = (se) => {
        var ve = Kb();
        let xe;
        var Ke = f(ve);
        F(
          (me, Pe, le) => {
            xe = Yt(ve, "", xe, me), j(Ke, `${Pe ?? ""} files directly inside · ${le ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
            }),
            () => wt(e(M).here.paths),
            () => qn(e(M).here.bytes)
          ]
        ), y(se, ve);
      };
      G(X, (se) => {
        e(M).expanded && e(M).failed ? se(ae) : e(M).expanded && e(M).here && e(M).here.paths > 0 && se(ne, 1);
      });
    }
    var Ee = v(X, 2);
    {
      var Ce = (se) => {
        var ve = Gb();
        let xe;
        F((Ke) => xe = Yt(ve, "", xe, Ke), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(se, ve);
      };
      G(Ee, (se) => {
        e(M).truncated && se(Ce);
      });
    }
    F(
      (se, ve, xe) => {
        I = Ve(L, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), O = Yt(A, "", O, se), j(ce, ve), j($, xe);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, x) * 11}px` }),
        () => wt(e(M).paths),
        () => qn(e(M).bytes)
      ]
    ), y(k, P);
  }), y(t, b), Ct();
}
Ft(["click"]);
var Zb = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), Qb = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), $b = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), ew = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), tw = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), nw = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), aw = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), rw = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function sw(t, n) {
  Lt(n, !0);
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
  let i = /* @__PURE__ */ V(qt(nv())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(qt(xi())), p = /* @__PURE__ */ V(qt(window.innerWidth));
  const h = (N) => e(d) === "light" ? N.light : N.dark, m = (N) => N in Kr ? Kr : or, x = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, b = /* @__PURE__ */ Y(() => JSON.stringify(e(i), null, 2));
  vn(() => {
    const N = localStorage.getItem(a);
    if (N)
      try {
        _(i, fl(JSON.parse(N)), !0);
        return;
      } catch {
      }
    mi();
  });
  function g(N) {
    _(i, fl({ ...e(i), ...N }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function k(N) {
    _(i, fl(N), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function M(N) {
    g({ [N]: m(N)[N] });
  }
  function P() {
    _(d, ki(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function L() {
    await navigator.clipboard.writeText(e(b)), _(u, !0);
  }
  var I = rw();
  let A;
  var O = f(I), B = v(f(O), 4), D = f(B), S = v(O, 2);
  {
    var R = (N) => {
      var q = aw();
      {
        const Xe = (Te, Me = Wt, Je = Wt, Ge = Wt) => {
          var it = Zb();
          let lt;
          F(() => {
            lt = Ve(it, 1, "undo svelte-1hh0fwb", null, lt, { idle: !Je() }), fe(it, "aria-label", `Reset ${Me() ?? ""}`);
          }), J("click", it, function(...kt) {
            Ge()?.apply(this, kt);
          }), y(Te, it);
        };
        var W = v(f(q), 2);
        St(W, 17, () => r, Ma, (Te, Me) => {
          var Je = $b(), Ge = f(Je), it = f(Ge), lt = v(Ge, 2), kt = f(lt), ze = v(lt, 2);
          St(ze, 17, () => e(Me).rows, Ma, ($e, he) => {
            var be = /* @__PURE__ */ Y(() => Jr(e(he), 5));
            let Ae = () => e(be)[0], qe = () => e(be)[1], ct = () => e(be)[2], rt = () => e(be)[3], st = () => e(be)[4];
            const ee = /* @__PURE__ */ Y(() => e(i)[Ae()] !== m(Ae())[Ae()]), ie = /* @__PURE__ */ Y(() => typeof rt() == "function" ? rt()(e(p)) : rt());
            var Ie = Qb();
            let Fe;
            var vt = f(Ie), mt = f(vt), je = v(vt, 2), Oe = v(je, 2), dt = v(Oe, 2);
            Xe(dt, qe, () => e(ee), () => () => M(Ae())), F(() => {
              Fe = Ve(Ie, 1, "row svelte-1hh0fwb", null, Fe, { moved: e(ee) }), j(mt, qe()), fe(je, "min", ct()), fe(je, "max", e(ie)), fe(je, "step", st()), fe(je, "aria-label", qe()), sr(je, e(i)[Ae()]), fe(Oe, "min", ct()), fe(Oe, "max", e(ie)), fe(Oe, "step", st()), fe(Oe, "aria-label", `${qe() ?? ""} value`), sr(Oe, e(i)[Ae()]);
            }), J("input", je, (bt) => g({ [Ae()]: Number(bt.currentTarget.value) })), J("input", Oe, (bt) => g({ [Ae()]: Number(bt.currentTarget.value) })), y($e, Ie);
          }), F(() => {
            j(it, e(Me).title), j(kt, e(Me).note);
          }), y(Te, Je);
        });
        var ce = v(W, 2), te = f(ce), $ = v(ce, 2), ue = f($), ge = v($, 2);
        St(ge, 17, () => tv, Ma, (Te, Me) => {
          const Je = /* @__PURE__ */ Y(() => h(e(Me))), Ge = /* @__PURE__ */ Y(() => e(i)[e(Je)]), it = /* @__PURE__ */ Y(() => e(Me).base[e(Je)]);
          var lt = tw(), kt = f(lt), ze = f(kt), $e = v(ze), he = f($e), be = v(kt, 2), Ae = f(be), qe = v(be, 2);
          St(qe, 17, () => o, Ma, (ee, ie) => {
            var Ie = /* @__PURE__ */ Y(() => Jr(e(ie), 3));
            let Fe = () => e(Ie)[0], vt = () => e(Ie)[1], mt = () => e(Ie)[2];
            const je = /* @__PURE__ */ Y(() => e(Ge)[Fe()] !== e(it)[Fe()]);
            var Oe = ew();
            let dt;
            var bt = f(Oe), At = f(bt), ft = v(bt, 2), K = v(ft, 2), we = v(K, 2);
            Xe(we, vt, () => e(je), () => () => g({
              [e(Je)]: { ...e(Ge), [Fe()]: e(it)[Fe()] }
            })), F(() => {
              dt = Ve(Oe, 1, "row svelte-1hh0fwb", null, dt, { moved: e(je) }), j(At, vt()), fe(ft, "max", mt()), fe(ft, "step", mt() === 1 ? 0.01 : 1), fe(ft, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${vt() ?? ""}`), sr(ft, e(Ge)[Fe()]), fe(K, "max", mt()), fe(K, "step", mt() === 1 ? 0.01 : 1), fe(K, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${vt() ?? ""} value`), sr(K, e(Ge)[Fe()]);
            }), J("input", ft, (Be) => g({
              [e(Je)]: {
                ...e(Ge),
                [Fe()]: Number(Be.currentTarget.value)
              }
            })), J("input", K, (Be) => g({
              [e(Je)]: {
                ...e(Ge),
                [Fe()]: Number(Be.currentTarget.value)
              }
            })), y(ee, Oe);
          });
          var ct = v(qe, 2);
          let rt;
          var st = f(ct);
          F(
            (ee, ie) => {
              j(ze, `${s[e(Me).dark].title ?? ""} `), j(he, e(d)), j(Ae, s[e(Me).dark].note), rt = Yt(ct, "", rt, ee), j(st, ie);
            },
            [
              () => ({ background: x(e(Ge)) }),
              () => x(e(Ge))
            ]
          ), y(Te, lt);
        });
        var U = v(ge, 2), X = v(f(U), 4);
        let tt;
        var ae = f(X), ne = f(ae), Ee = v(ae, 2);
        Xe(Ee, () => "Blur at the edge", () => e(i).blurEdge !== Kr.blurEdge, () => () => M("blurEdge"));
        var Ce = v(U, 2), se = v(f(Ce), 4);
        St(se, 21, () => l, Ma, (Te, Me) => {
          var Je = /* @__PURE__ */ Y(() => Jr(e(Me), 2));
          let Ge = () => e(Je)[0], it = () => e(Je)[1];
          var lt = nw(), kt = f(lt), ze = f(kt), $e = v(kt);
          F(() => {
            j(ze, Ge()), j($e, ` — ${it() ?? ""}`);
          }), y(Te, lt);
        });
        var ve = v(Ce, 2), xe = v(f(ve), 4), Ke = f(xe), me = v(Ke, 2), Pe = v(me, 2), le = f(Pe), _e = v(xe, 2);
        F(() => {
          j(te, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(ue, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), tt = Ve(X, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: e(i).blurEdge !== Kr.blurEdge }), xh(ne, e(i).blurEdge), j(le, e(u) ? "Copied" : "Copy"), sr(_e, e(b));
        }), J("click", $, P), J("change", ne, (Te) => g({ blurEdge: Te.currentTarget.checked })), J("click", Ke, () => k(or)), J("click", me, () => k(Kr)), J("click", Pe, L);
      }
      y(N, q);
    };
    G(S, (N) => {
      e(c) && N(R);
    });
  }
  F(() => {
    A = Ve(I, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), fe(B, "title", e(c) ? "Fold away" : "Open"), j(D, e(c) ? "–" : "+");
  }), Xu("innerWidth", (N) => _(p, N, !0)), J("click", B, () => _(c, !e(c))), y(t, I), Ct();
}
Ft(["click", "input", "change"]);
function Tl(t, n, a, r) {
  const s = t + n;
  return s < 0 || s >= a && r ? null : s;
}
var ow = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), lw = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), iw = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), cw = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), uw = /* @__PURE__ */ E("<h2> </h2>"), dw = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), fw = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), hw = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), vw = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), gw = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), pw = /* @__PURE__ */ E("<!> <!> <!>", 1), mw = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), _w = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), bw = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), ww = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), yw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), xw = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), kw = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Sw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Mw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Ew = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), Tw = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Aw = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), Rw = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Pw(t, n) {
  Lt(n, !0);
  const a = location.pathname === "/tune", r = new Gg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => r.current ? um : x1);
  let o = /* @__PURE__ */ V("grid"), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ V(qt([])), u = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(null), p = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(null), x = /* @__PURE__ */ V(null), b = /* @__PURE__ */ V(null), g = /* @__PURE__ */ V(null), k = /* @__PURE__ */ V(!1), M = /* @__PURE__ */ V(!1), P = /* @__PURE__ */ V(!1), L = /* @__PURE__ */ V(!1), I = /* @__PURE__ */ V(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ V(null), O = /* @__PURE__ */ V(null), B = /* @__PURE__ */ V(null), D = /* @__PURE__ */ V(0);
  function S() {
    const z = new URLSearchParams(location.search).get("person");
    return !z || !/^[1-9][0-9]*$/.test(z) ? {} : (history.replaceState(null, "", location.pathname), { person: [z] });
  }
  let R = /* @__PURE__ */ V(null), N = /* @__PURE__ */ V(qt(S())), q = /* @__PURE__ */ V("newest");
  const W = /* @__PURE__ */ Y(() => e(q) === "newest" || e(q) === "oldest");
  let ce = /* @__PURE__ */ V(qt(
    vp()
    // how much each style counts in Best photos, remembered too
  ));
  const te = /* @__PURE__ */ Y(() => e(R)?.mix?.sorts.includes(e(q)) ? e(R).mix.groups : null);
  let $ = /* @__PURE__ */ V(qt(
    Jh()
    // "above" their days, "beside" them, or "off"
  )), ue = /* @__PURE__ */ V(qt(kb())), ge = /* @__PURE__ */ V(qt(
    Vp()
    // how large the photographs are drawn, remembered too
  )), U = /* @__PURE__ */ V(null), X = /* @__PURE__ */ V(null), ae = /* @__PURE__ */ V(null), ne = /* @__PURE__ */ V(null), Ee = /* @__PURE__ */ V(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ce = /* @__PURE__ */ Y(() => e(ae) ? e(ne) : e(X)), se = /* @__PURE__ */ Y(() => e(ae) ? e(Ee) : e(I)), ve = /* @__PURE__ */ Y(() => e(o) === "grid" && !e(ae) && e(I).total === null ? e(O) : null);
  let xe = /* @__PURE__ */ V(null), Ke = /* @__PURE__ */ V(!1), me = /* @__PURE__ */ V(qt([])), Pe = /* @__PURE__ */ V(null), le = null;
  const _e = /* @__PURE__ */ Y(() => sc[e(l)]), Xe = /* @__PURE__ */ Y(() => e(_e).table !== !1), tt = /* @__PURE__ */ Y(() => e(Xe) || e(_e).tree === !0), Te = /* @__PURE__ */ Y(() => e(_e).sheet !== !1 && (e(d) !== null || !e(tt))), Me = /* @__PURE__ */ Y(() => ({
    sort: e(q),
    ...e(te) && { mix: cc(ic(e(ce), e(te))) },
    ...Object.fromEntries(Object.entries(e(N)).filter(([, z]) => z.length > 0))
  })), Je = /* @__PURE__ */ Y(() => ({ ...e(Me), ...El(e(ue)) })), Ge = /* @__PURE__ */ Y(() => e(N).kind?.length ? { kind: e(N).kind } : {}), it = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: e(ae)?.day, ...e(Ge) })), lt = /* @__PURE__ */ Y(() => ({ ...e(it), ...El(e(ue)) })), kt = /* @__PURE__ */ Y(() => e(ue).on ? "deck" : "plain"), ze = /* @__PURE__ */ Y(() => e(me).map((z) => z.key)), $e = /* @__PURE__ */ Y(() => t_(e(me))), he = /* @__PURE__ */ Y(() => Ad(e(ue)));
  Rt(() => {
    e(he), hn(() => {
      _(me, [], !0), e(
        B
        // it would bring back stacks that are gone
      )?.undo && _(B, null);
    });
  }), Rt(() => {
    e(Je), hn(() => {
      _(Pe, null);
    });
  });
  const be = (z) => e(o) === "grid" ? `grid:${JSON.stringify(z)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ae = /* @__PURE__ */ Y(() => be(e(Me))), qe = /* @__PURE__ */ Y(() => be(e(Je))), ct = /* @__PURE__ */ Y(() => e(_e).rule === !1 || e(p).size === 0 ? [] : e(c).filter((z) => e(p).has(z.key)).map((z) => e(_e).toRule(z, e(i))).filter((z) => z && cd(e(m)?.rules ?? [], z) !== "exclude")), rt = /* @__PURE__ */ Y(() => (e(m)?.rules ?? []).filter((z) => z.decision === "exclude" && z.term?.column === "dir_under").map((z) => String(z.term.value).replace(/[\\/]+$/, "").toLowerCase())), st = qh();
  function ee(z, de = null) {
    const { text: Ne, again: _t, soon: Ot } = Am(z, _n);
    if (_n && de && _t && e(o) === "grid" && !e(ae) && e(I).total === null) {
      const on = String(z).includes("/api/") ? "Your photos did not load" : Ne;
      _(
        O,
        {
          text: on,
          soon: Ot,
          retries: new Set(e(O)?.retries).add(de)
        },
        !0
      );
      return;
    }
    const sn = new Set(e(A)?.retries);
    de && _t && sn.add(de), _(A, { text: Ne, retries: sn }, !0);
  }
  function ie() {
    const { retries: z } = e(A);
    _(A, null);
    for (const de of z) de();
  }
  function Ie() {
    for (const z of e(O).retries) z();
  }
  Rt(() => {
    if (!e(ve)?.soon) return;
    const z = setInterval(() => document.hidden || Ie(), 2e4);
    return () => clearInterval(z);
  });
  async function Fe(z, de = null) {
    try {
      return e(A)?.retries.size || _(A, null), await z();
    } catch (Ne) {
      return ee(Ne, de), null;
    }
  }
  function vt(z, { undo: de = null } = {}) {
    _(B, { text: z, undo: de }, !0);
  }
  const mt = () => e(Ce)?.refresh();
  async function je(z) {
    const de = await z;
    return e(A)?.retries.has(mt) && _(A, null), de;
  }
  function Oe({ error: z, ...de }) {
    return z && ee(z, mt), de;
  }
  const dt = Zu(
    () => {
      _(M, !0), Fe(async () => {
        const z = e(d), de = z?.at === "end" || z?.at === void 0 ? void 0 : 0, { stale: Ne, value: _t } = await st(() => Vt.counts(z, de));
        Ne || (_(m, _t, !0), _(x, z, !0));
      }).finally(() => {
        _(M, !1);
      });
    },
    220
  );
  async function bt() {
    _(b, "loading");
    const z = await Fe(() => Vt.files());
    _(b, z, !0), _(k, !1), _(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function At(z = !1) {
    if (e(o) !== "triage" || !e(Xe)) {
      _(c, [], !0);
      return;
    }
    _(L, !0);
    const de = e(_e).name === "source_folder" && e(i) ? { root: e(i) } : {};
    z && (de.live = "1");
    const Ne = await Fe(() => Vt.screen(e(_e).name, de));
    _(c, Ne?.rows ?? [], !0), _(L, !1);
  }
  let ft = !1;
  Rt(() => {
    e(l), e(o), hn(() => {
      _(u, null), _(d, null), _(i, null), Le(), e(o) === "triage" && (At(), dt.now(), ft || (ft = !0, bt()));
    });
  }), Rt(() => {
    e(i), hn(() => {
      e(o) === "triage" && (Le(), At());
    });
  });
  async function K() {
    await Fe(
      async () => {
        _(R, await Vt.facets(), !0);
      },
      K
    );
  }
  vn(K), Rt(() => {
    if (!e(R)) return;
    const z = e(R).stacking?.levels ?? [];
    hn(() => {
      const de = Sb(e(ue), z);
      de !== e(ue) && _(ue, Vc(de), !0);
    });
  });
  function we(z, de) {
    _(N, { ...e(N), [z]: de }, !0);
  }
  function Be(z) {
    if (e(_e).sheet !== !1) {
      if (e(_e).drill && !e(i)) {
        _(u, z.key, !0), _(
          d,
          {
            ...e(_e).toRule(z, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(i, z.key, !0), dt();
        return;
      }
      _(u, z.key, !0), _(
        d,
        {
          ...e(_e).toRule(z, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), dt();
    }
  }
  function pe(z, de, Ne) {
    const _t = new Set(e(p)), Ot = !_t.has(z.key), sn = Ne && e(h) !== null ? e(c).findIndex((Qt) => Qt.key === e(h)) : -1, [on, $t] = sn < 0 ? [de, de] : sn < de ? [sn, de] : [de, sn];
    for (let Qt = on; Qt <= $t; Qt++)
      Ot ? _t.add(e(c)[Qt].key) : _t.delete(e(c)[Qt].key);
    _(p, _t, !0), _(h, z.key, !0);
  }
  function Le() {
    _(p, /* @__PURE__ */ new Set(), !0), _(h, null);
  }
  function et(z) {
    _(d, z, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), dt();
  }
  function oe(z = !1) {
    _(d, null), _(u, null), z && _(i, null), dt.now();
  }
  async function ke() {
    _(
      k,
      !0
      // the distinct-content number now says so on its face
    ), oi(D), await At(), dt.now();
  }
  async function Ue() {
    if (!e(d)) return;
    _(P, !0);
    const z = e(d).at === "end" ? void 0 : 0, de = await Fe(() => Vt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      },
      z
    ));
    _(P, !1), de && (_(d, null), _(u, null), await ke());
  }
  async function De() {
    const z = e(ct);
    if (!z.length) {
      Le();
      return;
    }
    _(P, !0);
    for (const de of z)
      if (!await Fe(() => Vt.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      }))) break;
    _(P, !1), Le(), _(d, null), _(u, null), await ke();
  }
  async function Ze(z) {
    if (!z || Si(e(rt), z)) return;
    _(P, !0);
    const de = await Fe(() => Vt.addRule({
      column: "dir_under",
      op: "=",
      value: z,
      decision: "exclude",
      note: `screen ${e(_e).id} ${e(_e).title}`
    }));
    _(P, !1), de && await ke();
  }
  const ht = (z) => Ze(id(z.p ?? "")), ut = (z) => Ze(z.key);
  async function yt(z) {
    _(P, !0), await Fe(() => Vt.deleteRule(z.id)), _(P, !1), await ke();
  }
  async function gt(z, de) {
    _(P, !0), await Fe(() => Vt.moveRule(z.id, de)), _(P, !1), await ke();
  }
  async function ot() {
    await Fe(async () => {
      _(R, await Vt.facets(), !0);
    });
  }
  async function pt(z, de) {
    const Ne = await Fe(() => Vt.override(z.s, de));
    return Ne ? (_(k, !0), dt(), Ne.decision) : z.o ?? null;
  }
  let xt = /* @__PURE__ */ V(null);
  const Mt = 15e3;
  let jt = !1;
  const Bt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Nt = _n && Sm() && (Bt || navigator.serviceWorker.controller) ? Mm({
    onState: (z) => _(xt, z, !0),
    onSaid: Ht,
    views: rn
  }) : null;
  function rn() {
    const z = El(e(ue)), de = (Ne) => ({
      sort: Ne,
      ...e(R)?.mix?.sorts.includes(Ne) && { mix: cc(ic(e(ce), e(R).mix.groups)) }
    });
    return [
      () => jl("/api/facets"),
      ...[
        { ...de("newest"), ...z },
        { ...de("oldest"), ...z },
        { ...de("best"), ...z },
        ...e(ue).on ? [de("newest")] : []
      ].map((Ne) => (_t) => jl("/api/photos", Sn(Ne, _t)))
    ];
  }
  function Ht({ signedOut: z, released: de, changed: Ne }) {
    z ? location.replace("/login") : de && performance.now() < Mt && !e(U) && !e(xe) && !e(Ke) && !e(ae) && !window.scrollY ? location.reload() : Ne && (jt = !0, tn());
  }
  async function tn() {
    !jt || e(U) || (jt = !1, e(ae) && e(X)?.refresh(), e(Ce)?.refresh(), _(R, await Vt.facets().catch(() => null) ?? e(R), !0));
  }
  Rt(() => {
    e(U) || hn(tn);
  });
  let ea = !1;
  Rt(() => {
    ea || !Nt || !e(R) || e(I).total === null || (ea = !0, Nt.start(Bt).catch(() => {
    }));
  });
  async function Kt() {
    const z = !!Nt?.halt();
    await Fe(() => Vt.signOut(z)) === null && Nt?.resume();
  }
  const Sn = (z, de) => ({ limit: de ? 1e3 : 200, ...z, ...de || {} });
  async function Yn(z) {
    if (e(o) !== "grid") return Vt.page(e(d), z);
    const de = e(qe), Ne = await je(Vt.photos(Sn(e(Je), z)));
    return e(me).length && de === e(qe) && _(me, $0(e(me), Ne.photos.map(hs)), !0), Ne;
  }
  const ca = (z) => z.m ?? [{ id: z.id, s: z.s, w: z.w, h: z.h }];
  function Un(z, de, Ne, _t = !1) {
    if (e(o) === "grid") {
      if (e(Ke) && !e(ae)) {
        if (_t && e(Pe) !== null) {
          const Ot = e(X)?.itemsBetween(e(Pe), Ne) ?? [];
          _(me, yl(e(me), Ot.map(hs), !ua(z)), !0);
        } else
          _(me, Mc(e(me), hs(z)), !0);
        _(Pe, Ne, !0);
        return;
      }
      Ka(z, de, Ne);
      return;
    }
    Fe(() => Vt.revealOrigin(z.id));
  }
  function Ka(z, de, Ne) {
    _(
      U,
      {
        name: z.k ?? null,
        frames: ca(z),
        cover: z.id,
        origin: de && pb(de),
        prints: de ? mb(de) : /* @__PURE__ */ new Map(),
        at: Ne,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ua = (z) => e(me).some((de) => de.key === Ko(z));
  function zr(z, de) {
    le = {
      from: e(me),
      adding: z === null || !ua(z)
    }, de !== null && _(Pe, de, !0);
  }
  function Ds(z) {
    _(me, yl(le.from, z.map(hs), le.adding), !0);
  }
  function Or() {
    le = null;
  }
  function vr() {
    _(me, [], !0), _(Pe, null);
  }
  function dn() {
    const z = e(me);
    vr(), !(z.length < 2) && vt("Selection cleared", {
      undo: () => {
        _(Ke, !0), _(me, z, !0);
      }
    });
  }
  function gr(z, de) {
    _(Ke, !0), _(me, Mc(e(me), hs(z)), !0), _(Pe, de, !0);
  }
  async function pr(z, de = !1) {
    const Ne = e(qe), { from: _t, items: Ot } = await e(X)?.dayAround(z) ?? { from: z, items: [] };
    !Ot.length || Ne !== e(qe) || (_(Ke, !0), _(me, yl(e(me), Ot.map(hs), de || !Ot.every(ua)), !0), _(Pe, _t, !0));
  }
  function wa(z, de) {
    e(Ke) ? pr(de) : z && ya({ day: z }, de);
  }
  const We = /* @__PURE__ */ Y(() => e(U) !== null && Tl(e(U).at, -1, e(se).count, e(se).exhausted) !== null), za = /* @__PURE__ */ Y(() => e(U) !== null && Tl(e(U).at, 1, e(se).count, e(se).exhausted) !== null), mr = 120;
  let Ga = !1, Xa = 0;
  async function Va(z, de = !1) {
    const Ne = performance.now();
    if (!e(U) || Ga || de && Ne - Xa < mr) return;
    const _t = Tl(e(U).at, z, e(se).count, e(se).exhausted);
    if (_t !== null) {
      Xa = Ne, Ga = !0;
      try {
        const Ot = await e(Ce)?.walkTo(_t);
        if (!Ot || !e(U)) return;
        Ka(Ot.item, Ot.tile, _t), e(U).still = !0;
      } finally {
        Ga = !1;
      }
    }
  }
  Rt(() => {
    const z = e(U)?.at;
    if (z === void 0 || _n && !e(U).still) return;
    const de = setTimeout(
      () => {
        for (const Ne of [z + 1, z - 1]) {
          const _t = Ne >= 0 && Ne < e(se).count ? e(Ce)?.tileAt(Ne)?.item : null;
          _t && !(_n && _t.m) && (new Image().src = jo(_t.s));
        }
      },
      200
    );
    return () => clearTimeout(de);
  });
  async function Lr() {
    const z = e(U)?.at ?? null;
    _(U, null), await Ar(), z !== null && e(Ce)?.focusTile(z);
  }
  function as(z) {
    Fe(() => Vt.revealPhoto(z.id));
  }
  let ta = /* @__PURE__ */ V(!1);
  const rs = (z) => Cr(() => Vt.fixStack(z));
  async function Cr(z) {
    if (e(ta)) return !1;
    _(ta, !0);
    try {
      return await Fe(async () => (await z(), !0)) ? (e(
        ae
        // hidden, so it waits until it is shown
      ) && e(X)?.refresh(), await e(Ce)?.refresh(), !0) : !1;
    } finally {
      _(ta, !1);
    }
  }
  async function Nr(z, de) {
    const { frames: Ne, cover: _t, taken: Ot } = e(U), sn = z === "cover" ? Wm(Ne, de) : z === "remove" ? Km(de) : Gm(Ne, Ot);
    if (!await rs(sn)) return;
    vt(z === "reset" && Ne.length === 1 ? "Put back in its stack" : os[z]);
    const on = z === "remove" ? Ne.filter((Qt) => Qt.id !== de.id) : Ne, $t = z === "cover" ? de : on.find((Qt) => Qt.id === _t) ?? on[0];
    await ss($t) && (e(U).taken = z === "remove" ? [...Ot, de.s] : z === "reset" ? [] : Ot);
  }
  async function ss(z) {
    if (!e(U)) return !1;
    const de = z ? await e(Ce)?.indexOf(z.id) ?? -1 : -1;
    if (!e(U)) return !1;
    if (de < 0)
      return _(U, null), !1;
    const { item: Ne, tile: _t } = e(Ce).tileAt(de);
    return Ka(Ne, _t, de), e(U).still = !0, !0;
  }
  const os = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, ls = "out", Oa = /* @__PURE__ */ Y(() => e(N).kind?.includes(ls) ?? !1);
  async function Ir(z, de) {
    if (!await Cr(() => Vt.takeOut(z, de))) return !1;
    vt(`${wt(z.length)} ${z.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => Ir(z, !de) }), await K();
    const Ne = e(R)?.dimensions.find((_t) => _t.name === "kind")?.options ?? [];
    return e(Oa) && !Ne.some((_t) => _t.value === ls) && we("kind", []), !0;
  }
  async function Ja() {
    await Ir(e(me).flatMap((z) => z.shas), !e(Oa)) && vr();
  }
  async function Dr(z) {
    const { frames: de, cover: Ne } = e(U);
    if (!await Ir([z.s], !e(Oa))) return;
    const _t = de.filter((Ot) => Ot.id !== z.id);
    await ss(_t.find((Ot) => Ot.id === Ne) ?? _t[0]);
  }
  async function na() {
    const [z] = e(me)[0].ids, { photos: de } = e($e);
    if (!await rs(Um(e(me)))) return;
    vr(), vt(`Stacked ${wt(de)} photos`);
    const Ne = await e(X)?.indexOf(z) ?? -1;
    Ne >= 0 && e(X).flash(Ne);
  }
  function Fr(z, de, Ne, _t, Ot) {
    _(xe, { item: z, tile: de, at: Ne, x: _t, y: Ot }, !0);
  }
  function jr() {
    const z = e(xe)?.at ?? null;
    _(xe, null), z !== null && e(Ce)?.focusTile(z);
  }
  function La({ item: z, tile: de, at: Ne }) {
    return [
      {
        label: z.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ka(z, de, Ne)
      },
      ...e(ae) ? [] : [
        {
          label: "Same day",
          run: () => ya({ photo: z.id }, Ne)
        }
      ],
      ..._n ? [] : [{ label: "Show in folder", run: () => as(z) }],
      ...e(ae) ? [] : [
        {
          label: ua(z) ? "Deselect" : "Select",
          run: () => gr(z, Ne)
        }
      ],
      ...e(Ke) && !e(ae) && e(W) && e($) !== "off" ? [{ label: "Select whole day", run: () => pr(Ne, !0) }] : []
    ];
  }
  const Jt = (z) => Vt.day({ photo: z, ...e(Ge) }).catch(() => null), aa = (z) => location.pathname + (z ? `?day=${z}` : "");
  async function An(z, de) {
    const Ne = await Fe(() => Vt.day({ ...z, ...e(Ge) }), de);
    return Ne && !Ne.day && vt("That photo has no date, so it is not in any day"), Ne?.day ? Ne : null;
  }
  let Wn = null;
  async function ya(z, de) {
    const Ne = await An(z, () => ya(z, de));
    if (!Ne || e(ae)) return;
    const _t = z.photo ?? null;
    _(U, null), Wn = de, e(
      X
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: _t, entered: !0 }, "", aa(Ne.day)), _(ae, { ...Ne, photo: _t }, !0);
  }
  async function Br(z) {
    const de = await An({ day: z }, () => Br(z));
    !de || !e(ae) || (history.replaceState({ ...history.state, photo: null }, "", aa(de.day)), _(ae, { ...de, photo: null }, !0));
  }
  function xa() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", aa(null)), Q();
  }
  async function Q() {
    _(U, null), _(xe, null), e(ae) && (_(ae, null), await Ar(), Wn !== null && e(X)?.flash(Wn), Wn = null);
  }
  async function Re() {
    const z = new URLSearchParams(location.search).get("day"), de = z ? await An({ day: z }, Re) : null;
    if (!de) {
      Q();
      return;
    }
    _(U, null), _(xe, null), _(ae, { ...de, photo: history.state?.photo ?? null }, !0);
  }
  vn(Re), Rt(() => {
    const z = e(ae)?.photo, de = e(ne);
    !z || !de || hn(async () => {
      const Ne = await de.indexOf(z);
      Ne < 0 || e(ae)?.photo !== z || (await de.walkTo(Ne), de.flash(Ne));
    });
  });
  const He = (z) => je(Vt.photos({ limit: 500, ...e(lt), ...z || {} }));
  async function Et() {
    const { photos: z } = e($e);
    try {
      await navigator.clipboard.writeText(a_(
        {
          stacking: e(ue),
          sort: e(q),
          filters: e(N)
        },
        e(me)
      )), vt(`Copied the ${z === 1 ? "id" : "ids"} of ${wt(z)} ${z === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        A,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function zt(z) {
    z.key !== "Escape" || e(o) !== "grid" || e(U) || e(xe) || document.querySelector(".popover") || (e(ae) ? xa() : e(me).length ? dn() : _(Ke, !1));
  }
  Rt(() => {
    document.title = e(ae) ? `${ir(e(ae).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Gt = Rw();
  Pt("popstate", ln, Re), Pt("keydown", ln, zt, !0);
  var nn = Qe(Gt);
  {
    var Rn = (z) => {
      var de = iw(), Ne = f(de);
      {
        var _t = (on) => {
          var $t = ow();
          y(on, $t);
        }, Ot = (on) => {
          var $t = lw(), Qt = Qe($t), en = f(Qt), Ca = v(Qt, 2);
          F(() => j(en, e(ve).text)), J("click", Ca, Ie), y(on, $t);
        };
        G(Ne, (on) => {
          e(ve).soon ? on(_t) : on(Ot, -1);
        });
      }
      var sn = v(Ne, 2);
      J("click", sn, Kt), y(z, de);
    }, _r = (z) => {
      var de = Qn(), Ne = Qe(de);
      {
        let _t = /* @__PURE__ */ Y(() => e(W) ? e($) : null), Ot = /* @__PURE__ */ Y(() => !_n && e(ue).on && e(me).length > 1 ? na : null), sn = /* @__PURE__ */ Y(() => Xi ? Ja : null), on = /* @__PURE__ */ Y(() => _n ? Kt : null);
        uh(Ne, () => e(s), ($t, Qt) => {
          Qt($t, {
            get facets() {
              return e(R);
            },
            get filters() {
              return e(N);
            },
            get sort() {
              return e(q);
            },
            get dates() {
              return e(_t);
            },
            get stacking() {
              return e(ue);
            },
            get total() {
              return e(se).total;
            },
            get tiles() {
              return e(se).tiles;
            },
            get stacked() {
              return e(se).stacked;
            },
            get loading() {
              return e(se).loading;
            },
            get day() {
              return e(ae);
            },
            onday: Br,
            onleaveday: xa,
            get selecting() {
              return e(Ke);
            },
            get selectedTally() {
              return e($e);
            },
            onfilter: we,
            onsort: (en) => _(q, en, !0),
            get mixes() {
              return e(te);
            },
            get mix() {
              return e(ce);
            },
            onmix: (en) => _(ce, gp(en), !0),
            ondates: (en) => _($, Zh(en), !0),
            onstack: (en) => _(ue, Vc(en), !0),
            get size() {
              return e(ge);
            },
            onzoom: (en) => _(ge, Jp(en), !0),
            onclear: () => _(N, {}, !0),
            onselecting: (en) => {
              _(Ke, en, !0), en || dn();
            },
            oncopy: Et,
            get onstackthese() {
              return e(Ot);
            },
            get ontakeout() {
              return e(sn);
            },
            get seeingOut() {
              return e(Oa);
            },
            get fixing() {
              return e(ta);
            },
            ondeselect: dn,
            ontriage: () => _(o, "triage"),
            get onsignout() {
              return e(on);
            },
            get keeping() {
              return e(xt);
            },
            onkeep: (en) => Nt.keep(en),
            onlookkeep: () => Nt.look()
          });
        });
      }
      y(z, de);
    };
    G(nn, (z) => {
      e(ve) ? z(Rn) : e(o) === "grid" && z(_r, 1);
    });
  }
  var Za = v(nn, 2);
  {
    var ra = (z) => {
      sw(z, {});
    };
    G(Za, (z) => {
      a && z(ra);
    });
  }
  var an = v(Za, 2);
  let fn;
  var In = f(an);
  {
    var Qa = (z) => {
      var de = mw(), Ne = f(de), _t = v(Ne, 4);
      St(_t, 21, () => sc, Ma, (gn, zn, Ia) => {
        var cn = cw();
        let Jn;
        var ka = f(cn), $a = f(ka), On = v(ka, 1, !0);
        F(() => {
          Jn = Ve(cn, 1, "nav svelte-1n46o8q", null, Jn, { on: Ia === e(l) }), fe(cn, "aria-current", Ia === e(l) ? "page" : void 0), j($a, e(zn).id), j(On, e(zn).title);
        }), J("click", cn, () => _(l, Ia, !0)), y(gn, cn);
      });
      var Ot = v(_t, 2);
      {
        var sn = (gn) => {
          var zn = uw(), Ia = f(zn);
          F(() => j(Ia, e(_e).picker)), y(gn, zn);
        };
        G(Ot, (gn) => {
          e(_e).picker && gn(sn);
        });
      }
      var on = v(Ot, 2);
      {
        var $t = (gn) => {
          var zn = pw(), Ia = Qe(zn);
          {
            var cn = (On) => {
              var Kn = vw(), Gn = f(Kn);
              {
                var Sa = (Fa) => {
                  var ja = dw(), Xn = Qe(ja), Ba = /* @__PURE__ */ Y(() => oe.bind(null, !0)), Fs = v(Xn, 2), js = f(Fs);
                  F(() => j(js, `in ${e(i) ?? ""}`)), J("click", Xn, function(...Bs) {
                    e(Ba)?.apply(this, Bs);
                  }), y(Fa, ja);
                }, Da = (Fa) => {
                  var ja = hw(), Xn = Qe(ja), Ba = f(Xn), Fs = v(Xn, 2);
                  {
                    var js = (Bs) => {
                      var Cd = fw();
                      y(Bs, Cd);
                    };
                    G(Fs, (Bs) => {
                      e(c)[0]?.scope === "whole inventory" && Bs(js);
                    });
                  }
                  F(() => j(Ba, e(_e).relive)), J("click", Xn, () => At(!0)), y(Fa, ja);
                };
                G(Gn, (Fa) => {
                  e(_e).drill && e(i) ? Fa(Sa) : Fa(Da, -1);
                });
              }
              y(On, Kn);
            };
            G(Ia, (On) => {
              (e(_e).drill && e(i) || e(_e).relive) && On(cn);
            });
          }
          var Jn = v(Ia, 2);
          {
            var ka = (On) => {
              var Kn = gw();
              y(On, Kn);
            };
            G(Jn, (On) => {
              e(L) && On(ka);
            });
          }
          var $a = v(Jn, 2);
          {
            let On = /* @__PURE__ */ Y(() => e(m)?.rules ?? []);
            Cb($a, {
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
                return e(p);
              },
              get rules() {
                return e(On);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: pe
            });
          }
          y(gn, zn);
        };
        G(on, (gn) => {
          e(Xe) && gn($t);
        });
      }
      var Qt = v(on, 2);
      {
        var en = (gn) => {
          Jb(gn, {
            get root() {
              return zs;
            },
            get version() {
              return e(D);
            },
            get excludedDirs() {
              return e(rt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(P);
            },
            onload: (zn) => Fe(() => Vt.tree(zn)),
            onpick: Be,
            onexclude: ut
          });
        };
        G(Qt, (gn) => {
          e(_e).tree && gn(en);
        });
      }
      var Ca = v(Qt, 2);
      {
        let gn = /* @__PURE__ */ Y(() => e(m)?.rules ?? []), zn = /* @__PURE__ */ Y(() => e(m)?.unmatched ?? null);
        Q0(Ca, {
          get rules() {
            return e(gn);
          },
          get unmatched() {
            return e(zn);
          },
          get busy() {
            return e(P);
          },
          ondelete: yt,
          onmove: gt
        });
      }
      var Na = v(Ca, 2);
      Y0(Na, { oncomplete: ot }), J("click", Ne, () => _(o, "grid")), y(z, de);
    };
    G(In, (z) => {
      e(o) === "triage" && z(Qa);
    });
  }
  var is = v(In, 2), w = f(is);
  {
    var T = (z) => {
      var de = kw(), Ne = Qe(de), _t = f(Ne), Ot = v(Ne, 2), sn = f(Ot), on = v(Ot, 2);
      Qg(on, {
        get counts() {
          return e(m);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(g);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(M);
        },
        onfiles: bt
      });
      var $t = v(on, 2);
      {
        var Qt = (cn) => {
          O0(cn, {});
        };
        G($t, (cn) => {
          e(_e).name === "dimensions" && cn(Qt);
        });
      }
      var en = v($t, 2);
      {
        var Ca = (cn) => {
          var Jn = _w(), ka = f(Jn), $a = f(ka), On = v(ka, 2), Kn = f(On);
          {
            var Gn = (Xn) => {
              var Ba = un("Already excluded.");
              y(Xn, Ba);
            }, Sa = (Xn) => {
              var Ba = un();
              F(
                (Fs, js) => j(Ba, `Saves ${Fs ?? ""} exclude ${e(ct).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${js ?? ""}`),
                [
                  () => wt(e(ct).length),
                  () => e(ct).length < e(p).size ? ` ${wt(e(p).size - e(ct).length)} already excluded.` : ""
                ]
              ), y(Xn, Ba);
            };
            G(Kn, (Xn) => {
              e(ct).length ? Xn(Sa, -1) : Xn(Gn);
            });
          }
          var Da = v(On, 2), Fa = f(Da), ja = v(Da, 2);
          F(
            (Xn, Ba) => {
              j($a, `${Xn ?? ""} ticked`), Da.disabled = e(P) || !e(ct).length, j(Fa, Ba), ja.disabled = e(P);
            },
            [
              () => wt(e(p).size),
              () => e(P) ? "Saving…" : `Exclude ${wt(e(ct).length)}`
            ]
          ), J("click", Da, De), J("click", ja, Le), y(cn, Jn);
        };
        G(en, (cn) => {
          e(p).size && cn(Ca);
        });
      }
      var Na = v(en, 2);
      {
        let cn = /* @__PURE__ */ Y(() => e(x) === e(d) ? e(m) : null);
        G0(Na, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(_e);
          },
          get saving() {
            return e(P);
          },
          get counts() {
            return e(cn);
          },
          get busy() {
            return e(M);
          },
          onedit: et,
          onconfirm: Ue,
          onclear: oe
        });
      }
      var gn = v(Na, 2);
      {
        var zn = (cn) => {
          var Jn = bw(), ka = f(Jn), $a = f(ka);
          {
            var On = (Gn) => {
              var Sa = un("No kept files match.");
              y(Gn, Sa);
            }, Kn = (Gn) => {
              var Sa = un();
              F((Da) => j(Sa, `${Da ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => wt(e(I).total ?? e(I).count)]), y(Gn, Sa);
            };
            G($a, (Gn) => {
              e(I).exhausted && !e(I).count ? Gn(On) : Gn(Kn, -1);
            });
          }
          y(cn, Jn);
        }, Ia = (cn) => {
          var Jn = xw(), ka = f(Jn);
          {
            var $a = (Kn) => {
              var Gn = ww();
              y(Kn, Gn);
            }, On = (Kn) => {
              var Gn = yw(), Sa = Qe(Gn), Da = f(Sa), Fa = v(Sa, 2), ja = f(Fa);
              F(() => {
                j(Da, `${e(_e).prompt ?? ""} on the left`), j(ja, `Its files appear here${e(_e).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(Kn, Gn);
            };
            G(ka, (Kn) => {
              e(_e).sheet === !1 ? Kn($a) : Kn(On, -1);
            });
          }
          y(cn, Jn);
        };
        G(gn, (cn) => {
          e(Te) ? cn(zn) : cn(Ia, -1);
        });
      }
      F(() => {
        j(_t, e(_e).title), j(sn, e(_e).blurb);
      }), y(z, de);
    };
    G(w, (z) => {
      e(o) === "triage" && z(T);
    });
  }
  var C = v(w, 2);
  {
    var H = (z) => {
      var de = Qn(), Ne = Qe(de);
      ro(Ne, () => e(o), (_t) => {
        {
          let Ot = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(he) : ""), sn = /* @__PURE__ */ Y(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), on = /* @__PURE__ */ Y(() => e(o) === "triage"), $t = /* @__PURE__ */ Y(() => e(o) === "grid" && e(Ke)), Qt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(kt) : "plain"), en = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(ge) : void 0), Ca = /* @__PURE__ */ Y(() => !e(ae)), Na = /* @__PURE__ */ Y(() => e(o) === "grid" && e(W) ? e(q) : null), gn = /* @__PURE__ */ Y(() => e(o) === "grid" ? Fr : null);
          Bn(
            Gc(_t, {
              get key() {
                return e(Ae);
              },
              get grouped() {
                return e(Ot);
              },
              fetchPage: Yn,
              get total() {
                return e(sn);
              },
              get triage() {
                return e(on);
              },
              get excludedDirs() {
                return e(rt);
              },
              get selecting() {
                return e($t);
              },
              get selectedKeys() {
                return e(ze);
              },
              get look() {
                return e(Qt);
              },
              get tall() {
                return e(en);
              },
              get active() {
                return e(Ca);
              },
              get dated() {
                return e(Na);
              },
              get dates() {
                return e($);
              },
              onDay: wa,
              get onMenu() {
                return e(gn);
              },
              onActivate: Un,
              onOverride: pt,
              onExcludeFolder: ht,
              onSweepStart: zr,
              onSweepMove: Ds,
              onSweepEnd: Or,
              onState: (zn) => _(I, { ...e(I), ...Oe(zn) }, !0)
            }),
            (zn) => _(X, zn, !0),
            () => e(X)
          );
        }
      }), y(z, de);
    };
    G(C, (z) => {
      (e(Te) || e(o) === "grid") && z(H);
    });
  }
  var Z = v(C, 2);
  {
    var ye = (z) => {
      var de = Aw(), Ne = f(de);
      {
        var _t = ($t) => {
          var Qt = Sw(), en = v(Qe(Qt), 2);
          J("click", en, xa), y($t, Qt);
        }, Ot = ($t) => {
          var Qt = Mw(), en = v(Qe(Qt), 2);
          J("click", en, () => _(N, {}, !0)), y($t, Qt);
        }, sn = /* @__PURE__ */ Y(() => Object.values(e(N)).some(($t) => $t.length)), on = ($t) => {
          var Qt = Tw(), en = v(Qe(Qt), 2);
          {
            var Ca = (Na) => {
              var gn = Ew();
              J("click", gn, () => location.assign("/add")), y(Na, gn);
            };
            G(en, (Na) => {
              _n || Na(Ca);
            });
          }
          y($t, Qt);
        };
        G(Ne, ($t) => {
          e(ae) ? $t(_t) : e(sn) ? $t(Ot, 1) : $t(on, -1);
        });
      }
      y(z, de);
    };
    G(Z, (z) => {
      e(o) === "grid" && e(se).total === 0 && !e(se).loading && z(ye);
    });
  }
  var Se = v(Z, 2);
  {
    var Ye = (z) => {
      {
        let de = /* @__PURE__ */ Y(() => JSON.stringify(e(it)));
        Bn(
          Gc(z, {
            get key() {
              return e(de);
            },
            get grouped() {
              return e(he);
            },
            fetchPage: He,
            get look() {
              return e(kt);
            },
            get tall() {
              return e(ge);
            },
            onMenu: Fr,
            onActivate: Un,
            onState: (Ne) => _(Ee, { ...e(Ee), ...Oe(Ne) }, !0)
          }),
          (Ne) => _(ne, Ne, !0),
          () => e(ne)
        );
      }
    };
    G(Se, (z) => {
      e(ae) && z(Ye);
    });
  }
  var at = v(an, 2);
  {
    var nt = (z) => {
      {
        let de = /* @__PURE__ */ Y(() => _n ? null : e(U).name), Ne = /* @__PURE__ */ Y(() => e(ae) ? null : (sn) => ya({ photo: sn }, e(U).at)), _t = /* @__PURE__ */ Y(() => _n ? null : as), Ot = /* @__PURE__ */ Y(() => Xi ? Dr : null);
        T0(z, {
          get frames() {
            return e(U).frames;
          },
          get cover() {
            return e(U).cover;
          },
          get origin() {
            return e(U).origin;
          },
          get prints() {
            return e(U).prints;
          },
          get name() {
            return e(de);
          },
          get still() {
            return e(U).still;
          },
          get fixing() {
            return e(ta);
          },
          onfix: Nr,
          caption: Jt,
          get onsameday() {
            return e(Ne);
          },
          get back() {
            return e(We);
          },
          get forward() {
            return e(za);
          },
          onstep: Va,
          get onreveal() {
            return e(_t);
          },
          get ontakeout() {
            return e(Ot);
          },
          get seeingOut() {
            return e(Oa);
          },
          onclose: Lr
        });
      }
    };
    G(at, (z) => {
      e(U) && z(nt);
    });
  }
  var Tt = v(at, 2);
  {
    var Zt = (z) => {
      {
        let de = /* @__PURE__ */ Y(() => La(e(xe)));
        wi(z, {
          get x() {
            return e(xe).x;
          },
          get y() {
            return e(xe).y;
          },
          get items() {
            return e(de);
          },
          onclose: jr
        });
      }
    };
    G(Tt, (z) => {
      e(xe) && z(Zt);
    });
  }
  var Pn = v(Tt, 2);
  let sa;
  var Xt = f(Pn);
  {
    var Dn = (z) => {
      {
        let de = /* @__PURE__ */ Y(() => e(A)?.text), Ne = /* @__PURE__ */ Y(() => e(A)?.retries.size ? { label: "Try again", run: ie } : null);
        Jc(z, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Ne);
          },
          onclose: () => _(A, null)
        });
      }
    };
    G(Xt, (z) => {
      e(A) && z(Dn);
    });
  }
  var go = v(Xt, 2);
  {
    var po = (z) => {
      var de = Qn(), Ne = Qe(de);
      ro(Ne, () => e(B), (_t) => {
        {
          let Ot = /* @__PURE__ */ Y(() => e(B)?.text), sn = /* @__PURE__ */ Y(() => e(B)?.undo ? { label: "Undo", run: e(B).undo } : null);
          Jc(_t, {
            get text() {
              return e(Ot);
            },
            get action() {
              return e(sn);
            },
            onclose: () => _(B, null)
          });
        }
      }), y(z, de);
    };
    G(go, (z) => {
      e(B) && z(po);
    });
  }
  F(() => {
    fn = Ve(an, 1, "shell", null, fn, { bare: e(o) === "grid" }), sa = Ve(Pn, 1, "status", null, sa, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(U) || e(Ke) && !e(ae))
    });
  }), y(t, Gt), Ct();
}
Ft(["click"]);
const So = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Zc(t, n, a = null) {
  return a === null ? [t[n].s] : t.slice(Math.min(n, a), Math.max(n, a) + 1).map((r) => r.s);
}
function zw(t, n) {
  return n.every((a) => t.includes(a)) ? t.filter((a) => !n.includes(a)) : [.../* @__PURE__ */ new Set([...t, ...n])];
}
function Qc({ s: t, hidden: n }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", n && r && "show"].filter(Boolean).join("&");
  return `/o/${t}.webp${s ? `?${s}` : ""}`;
}
function Ow(t, n, a) {
  const r = new Set(n);
  return t.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Lw = ({ w: t, h: n }) => t && n ? Math.min(2.2, Math.max(0.55, t / n)) : 1, $c = ({ k: t }) => t === "video" ? "Video" : t === "raw_image" ? "RAW" : "";
var Cw = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), Nw = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), Iw = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), Dw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Fw = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), jw = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Bw = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), Hw = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), qw = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), Yw = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Uw = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), Ww = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), Kw = /* @__PURE__ */ E("<button><!> <!></button>"), Gw = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), Xw = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), Vw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), Jw = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Zw = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), Qw = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), $w = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function ey(t, n) {
  Lt(n, !0);
  const a = 350;
  let s = /* @__PURE__ */ V((() => {
    const he = new URLSearchParams(location.search).get("list");
    return So.find((be) => be.list === he) ?? So[0];
  })()), o = /* @__PURE__ */ V([]), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(""), d = null, p = /* @__PURE__ */ V(null), h = 0, m = /* @__PURE__ */ V(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, b = /* @__PURE__ */ V(!1), g = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V([]), M = /* @__PURE__ */ V(""), P = /* @__PURE__ */ V(
    null
    // `{x, y, s}`
  );
  const L = /* @__PURE__ */ Y(() => e(g) || e(s).list === "rules");
  async function I(he = !1) {
    if (he && (e(c) || !e(l))) return;
    const be = he ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Ae = await Vt.out({ list: e(s).list, ...he ? e(l) : {} });
      if (be !== h) return;
      _(o, he ? [...e(o), ...Ae.photos] : Ae.photos), _(l, Ae.next), Ae.counts && _(i, Ae.counts);
    } catch (Ae) {
      be === h && _(u, Ae.message, !0);
    } finally {
      be === h && _(c, !1);
    }
  }
  function A(he) {
    history.replaceState(null, "", he === So[0] ? "/out" : `/out?list=${he.list}`), _(s, he), _(o, []), _(l, null), d = null, _(k, []), N(), scrollTo(0, 0), I();
  }
  async function O(he, be) {
    N();
    const Ae = he.shiftKey ? d : null;
    if (e(L)) {
      _(k, zw(e(k), Zc(e(o), be, Ae))), d = be;
      return;
    }
    const qe = Ae === null ? !e(o)[be].hidden : e(o)[Ae].hidden, ct = Zc(e(o), be, Ae);
    d = be;
    try {
      const rt = await Vt.hide(ct, qe);
      _(o, Ow(e(o), rt.photos, rt.hidden)), _(i, { ...e(i), marked: rt.marked }), _(u, "");
    } catch (rt) {
      _(u, rt.message, !0);
    }
  }
  async function B(he) {
    try {
      await navigator.clipboard.writeText(he.join(`
`)), _(M, he.length === 1 ? "ID copied" : `${wt(he.length)} IDs copied`, !0), setTimeout(() => _(M, ""), 2e3);
    } catch (be) {
      _(u, be.message, !0);
    }
  }
  function D(he) {
    _(g, he, !0), _(k, []), d = null;
  }
  function S() {
    _(b, !1), N();
  }
  function R(he, be) {
    if (he.pointerType !== "mouse" || be.hidden && !e(b) || !be.th) return;
    const Ae = he.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const qe = Ae.right + 540 < document.documentElement.clientWidth;
        _(m, {
          src: Qc(be, { large: !0, show: e(b) }),
          x: qe ? Ae.right + 10 : Math.max(10, Ae.left - 530),
          y: Math.max(10, Math.min(Ae.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function N() {
    clearTimeout(x), _(m, null);
  }
  vn(() => (document.title = "Triaged out", I(), N)), Rt(() => {
    if (e(o), !e(p) || !e(l)) return;
    const he = new IntersectionObserver(([be]) => be.isIntersecting && I(!0), { rootMargin: "1200px" });
    return he.observe(e(p)), () => he.disconnect();
  });
  var q = $w();
  Pt("scroll", ln, N), Pt("blur", ln, S), Pt("visibilitychange", Eu, () => document.hidden && S());
  var W = Qe(q);
  rl(W, { title: "Triaged out" });
  var ce = v(W, 2), te = f(ce), $ = f(te);
  St($, 17, () => So, (he) => he.list, (he, be) => {
    var Ae = Nw(), qe = f(Ae), ct = v(qe);
    {
      var rt = (st) => {
        var ee = Cw(), ie = f(ee);
        F((Ie) => j(ie, Ie), [() => wt(e(i)[e(be).list])]), y(st, ee);
      };
      G(ct, (st) => {
        e(i) && st(rt);
      });
    }
    F(() => {
      fe(Ae, "aria-pressed", e(be) === e(s)), j(qe, e(be).title);
    }), J("click", Ae, () => A(e(be))), y(he, Ae);
  });
  var ue = v($, 2), ge = f(ue);
  {
    var U = (he) => {
      var be = Iw();
      F(() => fe(be, "aria-pressed", e(g))), J("click", be, () => D(!e(g))), y(he, be);
    };
    G(ge, (he) => {
      e(s).list !== "rules" && he(U);
    });
  }
  var X = v(ge, 2), ae = f(X), ne = v(te, 2), Ee = f(ne), Ce = v(Ee);
  {
    var se = (he) => {
      var be = un();
      F((Ae) => j(be, `Another ${Ae ?? ""} have no preview to show.`), [() => wt(e(i).no_preview)]), y(he, be);
    };
    G(Ce, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(se);
    });
  }
  var ve = v(ne, 2);
  {
    var xe = (he) => {
      var be = Dw();
      y(he, be);
    }, Ke = (he) => {
      var be = Fw();
      y(he, be);
    };
    G(ve, (he) => {
      e(L) ? he(xe) : e(s).list === "picked" && he(Ke, 1);
    });
  }
  var me = v(ve, 2);
  {
    var Pe = (he) => {
      var be = jw();
      y(he, be);
    };
    G(me, (he) => {
      e(b) && he(Pe);
    });
  }
  var le = v(me, 2);
  {
    var _e = (he) => {
      var be = Bw(), Ae = f(be);
      F(() => j(Ae, `That did not work: ${e(u) ?? ""}`)), y(he, be);
    };
    G(le, (he) => {
      e(u) && he(_e);
    });
  }
  var Xe = v(le, 2);
  St(Xe, 23, () => e(o), (he) => he.s, (he, be, Ae) => {
    var qe = Kw();
    let ct, rt;
    var st = f(qe);
    {
      var ee = (je) => {
        var Oe = Hw(), dt = v(f(Oe), 2);
        {
          var bt = (At) => {
            var ft = un("Hidden from Claude");
            y(At, ft);
          };
          G(dt, (At) => {
            e(s).list !== "rules" && At(bt);
          });
        }
        y(je, Oe);
      }, ie = (je) => {
        var Oe = Yw(), dt = Qe(Oe), bt = v(dt, 2);
        {
          var At = (ft) => {
            var K = qw();
            y(ft, K);
          };
          G(bt, (ft) => {
            e(be).hidden && e(s).list !== "rules" && ft(At);
          });
        }
        F((ft) => fe(dt, "src", ft), [() => Qc(e(be), { show: e(b) })]), y(je, Oe);
      }, Ie = (je) => {
        var Oe = Uw(), dt = f(Oe);
        F(() => j(dt, e(be).name ?? "No preview")), y(je, Oe);
      };
      G(st, (je) => {
        e(be).hidden && !e(b) ? je(ee) : e(be).th ? je(ie, 1) : je(Ie, -1);
      });
    }
    var Fe = v(st, 2);
    {
      var vt = (je) => {
        var Oe = Ww(), dt = f(Oe);
        F((bt) => j(dt, bt), [() => $c(e(be))]), y(je, Oe);
      }, mt = /* @__PURE__ */ Y(() => $c(e(be)));
      G(Fe, (je) => {
        e(mt) && je(vt);
      });
    }
    F(
      (je, Oe, dt) => {
        ct = Ve(qe, 1, "photo svelte-g686va", null, ct, je), fe(qe, "aria-pressed", Oe), fe(qe, "aria-label", `${e(be).name ?? "Unnamed" ?? ""}${e(be).hidden ? ", hidden from Claude" : ""}`), fe(qe, "title", e(be).name), rt = Yt(qe, "", rt, dt);
      },
      [
        () => ({
          hidden: e(be).hidden,
          selected: e(k).includes(e(be).s)
        }),
        () => e(L) ? e(k).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": Lw(e(be)),
          "background-image": e(be).hidden && !e(b) && e(be).th ? `url(${yi(e(be).th)})` : null
        })
      ]
    ), J("click", qe, (je) => O(je, e(Ae))), Pt("pointerenter", qe, (je) => R(je, e(be))), Pt("pointerleave", qe, N), J("contextmenu", qe, (je) => {
      je.preventDefault(), N(), _(P, { x: je.clientX, y: je.clientY, s: e(be).s });
    }), y(he, qe);
  });
  var tt = v(Xe, 2);
  {
    var Te = (he) => {
      var be = Gw();
      y(he, be);
    }, Me = (he) => {
      var be = Xw(), Ae = f(be);
      F(() => j(Ae, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(he, be);
    };
    G(tt, (he) => {
      e(c) ? he(Te) : !e(o).length && !e(u) && he(Me, 1);
    });
  }
  var Je = v(tt, 2);
  Bn(Je, (he) => _(p, he), () => e(p));
  var Ge = v(ce, 2);
  {
    var it = (he) => {
      var be = Qn(), Ae = Qe(be);
      ro(Ae, () => e(P), (qe) => {
        {
          let ct = /* @__PURE__ */ Y(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((rt) => () => B([rt]))(e(P).s)
            }
          ]);
          wi(qe, {
            get x() {
              return e(P).x;
            },
            get y() {
              return e(P).y;
            },
            get items() {
              return e(ct);
            },
            onclose: () => _(P, null)
          });
        }
      }), y(he, be);
    };
    G(Ge, (he) => {
      e(P) && he(it);
    });
  }
  var lt = v(Ge, 2);
  {
    var kt = (he) => {
      var be = Zw(), Ae = f(be);
      {
        var qe = (rt) => {
          var st = Vw(), ee = f(st);
          F(() => j(ee, e(M))), y(rt, st);
        }, ct = (rt) => {
          var st = Jw(), ee = Qe(st), ie = f(ee), Ie = v(ee, 2), Fe = f(Ie), vt = v(Ie, 2);
          F(
            (mt) => {
              j(ie, `${mt ?? ""} selected`), j(Fe, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => wt(e(k).length)]
          ), J("click", Ie, () => B(e(k))), J("click", vt, () => _(k, [])), y(rt, st);
        };
        G(Ae, (rt) => {
          e(M) ? rt(qe) : rt(ct, -1);
        });
      }
      y(he, be);
    };
    G(lt, (he) => {
      (e(k).length || e(M)) && he(kt);
    });
  }
  var ze = v(lt, 2);
  {
    var $e = (he) => {
      var be = Qw();
      let Ae;
      F(() => {
        fe(be, "src", e(m).src), Ae = Yt(be, "", Ae, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), y(he, be);
    };
    G(ze, (he) => {
      e(m) && he($e);
    });
  }
  F(() => {
    fe(X, "aria-pressed", e(b)), j(ae, e(b) ? "Blur hidden photos" : "Show hidden photos"), j(Ee, `${e(s).about ?? ""} `);
  }), J("click", X, () => e(b) ? S() : _(b, !0)), y(t, q), Ct();
}
Ft(["click", "contextmenu"]);
var ty = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), ny = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), ay = /* @__PURE__ */ E('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Od(t, n) {
  Lt(n, !0);
  let a = re(n, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(n, "onpress", 3, () => {
  }), s = re(n, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ V(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(x, b) {
    if (x.pointerType !== "mouse") return;
    const g = x.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const k = g.right + 340 < document.documentElement.clientWidth;
        _(
          l,
          {
            s: b.s,
            x: k ? g.right + 10 : g.left - 330,
            y: Math.max(10, Math.min(g.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), _(l, null);
  }
  Rt(() => () => clearTimeout(i));
  var d = ay();
  Pt("scroll", ln, u);
  var p = Qe(d);
  St(p, 23, () => n.faces, (x) => x.id, (x, b, g) => {
    var k = ty();
    let M;
    var P = f(k);
    F(
      (L, I, A) => {
        fe(k, "aria-pressed", L), fe(k, "aria-label", `Face ${e(g) + 1}${I ?? ""}`), M = Ve(k, 1, "svelte-1v0n1ex", null, M, A), fe(P, "src", `/f/${e(b).id ?? ""}`);
      },
      [
        () => a().has(e(b).id),
        () => a().has(e(b).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(b).id) })
      ]
    ), J("click", k, () => r()(e(b))), Pt("pointerenter", k, (L) => c(L, e(b))), Pt("pointerleave", k, u), y(x, k);
  });
  var h = v(p, 2);
  {
    var m = (x) => {
      var b = ny();
      let g;
      F(
        (k) => {
          fe(b, "src", k), g = Yt(b, "", g, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => _s(e(l).s)]
      ), y(x, b);
    };
    G(h, (x) => {
      e(l) && x(m);
    });
  }
  y(t, d), Ct();
}
Ft(["click"]);
const eu = 40;
function ry(t) {
  return {
    likely: t.filter((n) => n.friend && !n.animal),
    pets: t.filter((n) => n.friend && n.animal),
    others: t.filter((n) => !n.friend)
  };
}
const kr = (t) => t.trim().split(/\s+/).join(" ");
function sy(t, n, a, r) {
  return r.size ? { action: "name", name: kr(t), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: kr(t), grp: n.grp };
}
const oy = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function ly(t) {
  return oy.map((n) => ({ ...n, faces: t.filter((a) => a.level === n.level) })).filter((n) => n.faces.length);
}
function Ld(t, n) {
  const a = new Set(t);
  return a.delete(n) || a.add(n), a;
}
var iy = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), cy = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), uy = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function tu(t, n) {
  Lt(n, !0);
  let a = re(n, "busy", 3, !1), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ V(qt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Vt.faces({ grp: n.group.grp })).faces, !0);
    } catch (A) {
      n.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), kr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && n.onanswer(sy(e(r), n.group, e(s) ?? [], e(o)));
  }
  var c = uy(), u = f(c);
  St(u, 20, () => n.group.faces.slice(0, 8), (A) => A, (A, O) => {
    var B = iy();
    F(() => fe(B, "src", `/f/${O ?? ""}`)), y(A, B);
  });
  var d = v(u, 2), p = f(d), h = v(p, 2), m = v(d, 2), x = f(m), b = f(x), g = v(x, 2), k = f(g), M = v(g, 2), P = f(M), L = v(m, 2);
  {
    var I = (A) => {
      var O = cy(), B = f(O), D = f(B), S = v(B, 2);
      Od(S, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (R) => _(o, Ld(e(o), R.id), !0)
      }), F((R) => j(D, R), [
        () => e(o).size ? `${wt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, O);
    };
    G(L, (A) => {
      e(s) && A(I);
    });
  }
  F(
    (A, O) => {
      fe(p, "placeholder", n.group.animal ? `Which ${n.group.animal} is this?` : "Who is this?"), fe(p, "aria-label", `Name of this ${n.group.animal ?? "person" ?? ""}, in ${n.group.photos ?? ""} photos`), h.disabled = A, j(b, `${O ?? ""} ${n.group.photos === 1 ? "photo" : "photos"}`), fe(g, "aria-expanded", e(s) !== null), j(k, e(s) ? "Hide them" : "See them all"), M.disabled = a(), j(P, n.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !kr(e(r)),
      () => wt(n.group.photos)
    ]
  ), Pt("submit", d, i), so(p, () => e(r), (A) => _(r, A)), J("click", g, l), J("click", M, () => n.onanswer({ action: "nobody", grp: n.group.grp })), y(t, c), Ct();
}
Ft(["click"]);
var dy = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), fy = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), hy = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), vy = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), gy = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), py = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), my = /* @__PURE__ */ E("<button> </button>"), _y = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), by = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), wy = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function yy(t, n) {
  Lt(n, !0);
  let a = re(n, "busy", 3, !1), r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(qt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ V(""), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(!1);
  Rt(() => {
    n.version;
    const S = n.person.id;
    let R = !0;
    return Vt.faces({ person: S }).then(
      (N) => {
        if (!R) return;
        _(r, N.faces);
        const q = new Set(e(r).map((W) => W.id));
        _(s, new Set([...e(s)].filter((W) => q.has(W))), !0);
      },
      (N) => R && n.onfail(N)
    ), () => R = !1;
  });
  const c = /* @__PURE__ */ Y(() => ly(e(r) ?? [])), u = (S) => _(s, Ld(e(s), S.id), !0);
  async function d(S) {
    await n.onanswer(S) && (_(s, /* @__PURE__ */ new Set(), !0), _(o, ""));
  }
  async function p(S) {
    S.preventDefault();
    const R = kr(e(l));
    if (!R || R === n.person.name) return _(i, !1);
    const N = n.people.find((q) => q.id !== n.person.id && q.name.toLowerCase() === R.toLowerCase());
    N && !confirm(`${N.name} is already here. Make ${n.person.name} and ${N.name} one person?`) || await n.onanswer({ action: "rename", person: n.person.id, name: R }) && _(i, !1);
  }
  function h() {
    confirm(`Remove the name ${n.person.name}? Their photos stay. The faces go back to being unnamed.`) && n.onanswer({ action: "forget", person: n.person.id });
  }
  const m = (S) => n.onanswer({ action: "yes", person: n.person.id, faces: S });
  var x = wy(), b = Qe(x), g = f(b);
  {
    var k = (S) => {
      var R = dy(), N = f(R);
      ni(N);
      var q = v(N, 2), W = v(q, 2);
      F(() => q.disabled = a()), Pt("submit", R, p), so(N, () => e(l), (ce) => _(l, ce)), J("click", W, () => _(i, !1)), y(S, R);
    }, M = (S) => {
      var R = fy(), N = Qe(R), q = f(N), W = v(N, 2), ce = f(W), te = v(W, 2), $ = v(te, 2);
      F(
        (ue) => {
          j(q, n.person.name), j(ce, `See ${ue ?? ""} ${n.person.photos === 1 ? "photo" : "photos"}`), $.disabled = a();
        },
        [() => wt(n.person.photos)]
      ), J("click", W, () => location.assign(`/?person=${n.person.id}`)), J("click", te, () => (_(l, n.person.name, !0), _(i, !0))), J("click", $, h), y(S, R);
    };
    G(g, (S) => {
      e(i) ? S(k) : S(M, -1);
    });
  }
  var P = v(b, 2);
  {
    var L = (S) => {
      var R = hy();
      y(S, R);
    }, I = (S) => {
      var R = vy(), N = f(R);
      F(() => j(N, `No faces are ${n.person.name ?? ""}’s any more.`)), y(S, R);
    }, A = (S) => {
      var R = py(), N = Qe(R);
      St(N, 21, () => e(c), (ce) => ce.level, (ce, te) => {
        var $ = gy(), ue = f($), ge = v(ue), U = f(ge);
        F(
          (X) => {
            j(ue, `${e(te).title ?? ""} `), j(U, X);
          },
          [() => wt(e(te).faces.length)]
        ), J("click", $, () => document.getElementById(e(te).level)?.scrollIntoView({ behavior: "smooth" })), y(ce, $);
      });
      var q = v(N, 2), W = f(q);
      F(() => j(W, `Press the ones that are not ${n.person.name ?? ""}.`)), y(S, R);
    };
    G(P, (S) => {
      e(r) === null ? S(L) : e(c).length ? S(A, -1) : S(I, 1);
    });
  }
  var O = v(P, 2);
  St(O, 17, () => e(c), (S) => S.level, (S, R) => {
    const N = /* @__PURE__ */ Y(() => e(R).faces.filter((ae) => !e(s).has(ae.id)).map((ae) => ae.id));
    var q = _y(), W = f(q), ce = f(W), te = f(ce), $ = v(ce, 2);
    {
      var ue = (ae) => {
        var ne = my(), Ee = f(ne);
        F(() => {
          ne.disabled = a() || !e(N).length, j(Ee, e(N).length < e(R).faces.length ? "The unmarked ones are right" : "These are all right");
        }), J("click", ne, () => m(e(N))), y(ae, ne);
      };
      G($, (ae) => {
        e(R).level !== "said" && ae(ue);
      });
    }
    var ge = v(W, 2), U = f(ge), X = v(ge, 2);
    Od(X, {
      get faces() {
        return e(R).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), F(() => {
      fe(q, "id", e(R).level), j(te, e(R).title), j(U, e(R).about);
    }), y(S, q);
  });
  var B = v(O, 2);
  {
    var D = (S) => {
      var R = by(), N = f(R), q = f(N), W = v(N, 2), ce = f(W), te = v(W, 2), $ = v(te, 2), ue = v($, 2);
      F(
        (ge, U) => {
          j(q, ge), W.disabled = a(), j(ce, `Not ${n.person.name ?? ""}`), $.disabled = U;
        },
        [
          () => wt(e(s).size),
          () => a() || !kr(e(o))
        ]
      ), Pt("submit", R, (ge) => {
        ge.preventDefault(), kr(e(o)) && d({
          action: "name",
          name: kr(e(o)),
          faces: [...e(s)]
        });
      }), J("click", W, () => d({
        action: "not",
        person: n.person.id,
        faces: [...e(s)]
      })), so(te, () => e(o), (ge) => _(o, ge)), J("click", ue, () => _(s, /* @__PURE__ */ new Set(), !0)), y(S, R);
    };
    G(B, (S) => {
      e(s).size && S(D);
    });
  }
  y(t, x), Ct();
}
Ft(["click"]);
var xy = /* @__PURE__ */ E("<option></option>"), ky = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), Sy = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), My = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), Ey = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Ty = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Ay = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Ry = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), Py = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), zy = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Oy = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Ly = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), Cy = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Ny = /* @__PURE__ */ E("<button>Show more</button>"), Iy = /* @__PURE__ */ E("<button> </button>"), Dy = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Fy = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function jy(t, n) {
  Lt(n, !0);
  const a = 4;
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(""), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(qt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ V(qt(eu)), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(!1);
  const p = /* @__PURE__ */ Y(() => e(r)?.people.find((te) => te.id === e(i)) ?? null), h = /* @__PURE__ */ Y(() => ry(e(r)?.groups ?? [])), m = /* @__PURE__ */ Y(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (te) => _(s, te.message, !0);
  let b = 0;
  async function g() {
    clearTimeout(b);
    try {
      _(r, await Vt.people()), oi(l);
    } catch (te) {
      x(te);
    }
    e(r)?.matching && (b = setTimeout(g, 1200));
  }
  async function k(te) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: $ } = await Vt.name(te);
      return await g(), te.action === "rename" && M($, !0), !0;
    } catch ($) {
      return x($), !1;
    } finally {
      _(o, !1);
    }
  }
  function M(te, $ = !1) {
    const ue = te ? `/people?who=${te}` : "/people";
    $ ? history.replaceState(null, "", ue) : history.pushState(null, "", ue), _(i, te, !0), scrollTo(0, 0);
  }
  vn(() => (g(), () => clearTimeout(b))), Rt(() => {
    document.title = e(p) ? `${e(p).name} · People` : "People";
  });
  var P = Fy();
  Pt("popstate", ln, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var L = Qe(P);
  rl(L, { title: "People" });
  var I = v(L, 2);
  St(I, 21, () => e(r)?.people ?? [], (te) => te.id, (te, $) => {
    var ue = xy(), ge = {};
    F(() => {
      ge !== (ge = e($).name) && (ue.value = (ue.__value = e($).name) ?? "");
    }), y(te, ue);
  });
  var A = v(I, 2), O = f(A);
  {
    var B = (te) => {
      var $ = ky(), ue = f($);
      F(() => j(ue, `That did not work: ${e(s) ?? ""}`)), y(te, $);
    };
    G(O, (te) => {
      e(s) && te(B);
    });
  }
  var D = v(O, 2);
  {
    var S = (te) => {
      var $ = Sy();
      y(te, $);
    };
    G(D, (te) => {
      e(r)?.failed && te(S);
    });
  }
  var R = v(D, 2);
  {
    var N = (te) => {
      var $ = Qn(), ue = Qe($);
      {
        var ge = (U) => {
          var X = My();
          y(U, X);
        };
        G(ue, (U) => {
          e(s) || U(ge);
        });
      }
      y(te, $);
    }, q = (te) => {
      var $ = Ey();
      y(te, $);
    }, W = (te) => {
      var $ = Ty(), ue = Qe($), ge = v(ue, 2);
      ro(ge, () => e(p).id, (U) => {
        yy(U, {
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
          onanswer: k,
          onfail: x
        });
      }), J("click", ue, () => M(null)), y(te, $);
    }, ce = (te) => {
      var $ = Dy(), ue = Qe($);
      {
        var ge = (Te) => {
          var Me = Oy();
          St(Me, 21, () => e(r).people, (Je) => Je.id, (Je, Ge) => {
            var it = zy(), lt = f(it);
            {
              var kt = (rt) => {
                var st = Ay();
                F(() => fe(st, "src", `/f/${e(Ge).face ?? ""}`)), y(rt, st);
              }, ze = (rt) => {
                var st = Ry();
                y(rt, st);
              };
              G(lt, (rt) => {
                e(Ge).face ? rt(kt) : rt(ze, -1);
              });
            }
            var $e = v(lt, 2), he = f($e), be = v($e, 2), Ae = f(be), qe = v(be, 2);
            {
              var ct = (rt) => {
                var st = Py(), ee = f(st);
                F((ie) => j(ee, `${ie ?? ""} to check`), [() => wt(e(Ge).unsure)]), y(rt, st);
              };
              G(qe, (rt) => {
                e(Ge).unsure && rt(ct);
              });
            }
            F(
              (rt) => {
                j(he, e(Ge).name), j(Ae, `${rt ?? ""} ${e(Ge).photos === 1 ? "photo" : "photos"}`);
              },
              [() => wt(e(Ge).photos)]
            ), J("click", it, () => M(e(Ge).id)), y(Je, it);
          }), y(Te, Me);
        };
        G(ue, (Te) => {
          e(r).people.length && Te(ge);
        });
      }
      var U = v(ue, 2);
      {
        var X = (Te) => {
          var Me = Cy(), Je = v(f(Me), 4);
          St(Je, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (lt) => lt.grp, (lt, kt) => {
            tu(lt, {
              get group() {
                return e(kt);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var Ge = v(Je, 2);
          {
            var it = (lt) => {
              var kt = Ly(), ze = f(kt), $e = f(ze);
              F((he) => j($e, `Show all ${he ?? ""}`), [() => wt(e(h).pets.length)]), J("click", ze, () => _(d, !0)), y(lt, kt);
            };
            G(Ge, (lt) => {
              e(h).pets.length > a && !e(d) && lt(it);
            });
          }
          y(Te, Me);
        };
        G(U, (Te) => {
          e(h).pets.length && Te(X);
        });
      }
      var ae = v(U, 2), ne = f(ae), Ee = f(ne), Ce = v(ne, 2), se = f(Ce);
      {
        var ve = (Te) => {
          var Me = un("Finding more photos of the people you named…");
          y(Te, Me);
        }, xe = (Te) => {
          var Me = un();
          F((Je) => j(Me, `${Je ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => wt(e(h).likely.length)]), y(Te, Me);
        }, Ke = (Te) => {
          var Me = un("Everybody you seem to know has a name.");
          y(Te, Me);
        };
        G(se, (Te) => {
          e(r).matching ? Te(ve) : e(h).likely.length ? Te(xe, 1) : Te(Ke, -1);
        });
      }
      var me = v(Ce, 2);
      St(me, 17, () => e(m).slice(0, e(c)), (Te) => Te.grp, (Te, Me) => {
        tu(Te, {
          get group() {
            return e(Me);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Pe = v(me, 2), le = f(Pe);
      {
        var _e = (Te) => {
          var Me = Ny();
          J("click", Me, () => _(c, e(c) + eu)), y(Te, Me);
        };
        G(le, (Te) => {
          e(m).length > e(c) && Te(_e);
        });
      }
      var Xe = v(le, 2);
      {
        var tt = (Te) => {
          var Me = Iy(), Je = f(Me);
          F((Ge) => j(Je, `Include ${Ge ?? ""} who look like strangers`), [() => wt(e(h).others.length)]), J("click", Me, () => _(u, !0)), y(Te, Me);
        };
        G(Xe, (Te) => {
          e(h).others.length && !e(u) && Te(tt);
        });
      }
      F(() => j(Ee, e(r).people.length ? "Who else is here" : "Who is here")), y(te, $);
    };
    G(R, (te) => {
      e(r) === null ? te(N) : e(r).ready ? e(p) ? te(W, 2) : te(ce, -1) : te(q, 1);
    });
  }
  y(t, P), Ct();
}
Ft(["click"]);
Wv();
mi();
const By = { "/add": Yg, "/people": jy, "/out": ey };
ah(By[location.pathname] ?? Pw, { target: document.getElementById("app") });
