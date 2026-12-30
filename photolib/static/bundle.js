var Qo = Array.isArray, qd = Array.prototype.indexOf, Io = Array.prototype.includes, $o = Array.from, Yd = Object.defineProperty, Rr = Object.getOwnPropertyDescriptor, Wd = Object.getOwnPropertyDescriptors, iu = Object.prototype, Ud = Array.prototype, ri = Object.getPrototypeOf, Di = Object.isExtensible;
function _s(n) {
  return typeof n == "function";
}
const Vt = () => {
};
function Kd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function cu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function si(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function rs(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Wn = 2, As = 4, el = 8, uu = 1 << 24, Aa = 16, Pa = 32, pr = 64, Ol = 128, Ra = 512, Nn = 1024, In = 2048, ja = 4096, na = 8192, ba = 16384, us = 32768, Cl = 1 << 25, mr = 65536, Do = 1 << 17, Gd = 1 << 18, Is = 1 << 19, Xd = 1 << 20, Za = 1 << 25, is = 65536, Fo = 1 << 21, xs = 1 << 22, Pr = 1 << 23, zr = Symbol("$state"), du = Symbol("legacy props"), Vd = Symbol(""), fu = Symbol("attributes"), Ll = Symbol("class"), Nl = Symbol("style"), Il = Symbol("text"), Ro = Symbol("form reset"), go = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Zd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function hu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Jd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Qd(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function $d(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ef() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function tf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function nf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function af(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function rf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function sf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function of() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function lf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const cf = 1, uf = 2, vu = 4, df = 8, ff = 16, hf = 1, vf = 4, gf = 8, pf = 16, mf = 1, _f = 2, bf = 4, gu = 1, wf = 2, Ln = Symbol("uninitialized"), yf = "http://www.w3.org/1999/xhtml";
function xf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function kf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Sf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function pu(n) {
  return n === this.v;
}
function Mf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function mu(n) {
  return !Mf(n, this.v);
}
const Ef = [];
function Fi(n, t = !1, a = !1) {
  return Po(n, /* @__PURE__ */ new Map(), "", Ef, null, a);
}
function Po(n, t, a, r, s = null, o = !1) {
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
    if (Qo(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Po(u, t, a, r, null, o));
      }
      return i;
    }
    if (ri(n) === iu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Po(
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
      return Po(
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
let Gn = null;
function Rs(n) {
  Gn = n;
}
function It(n, t = !1, a) {
  Gn = {
    p: Gn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Ht
    ),
    l: null
  };
}
function Dt(n) {
  var t = (
    /** @type {ComponentContext} */
    Gn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Du(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Gn = t.p, n ?? /** @type {T} */
  {};
}
function _u() {
  return !0;
}
let ns = [];
function bu() {
  var n = ns;
  ns = [], Kd(n);
}
function Ia(n) {
  if (ns.length === 0 && !so) {
    var t = ns;
    queueMicrotask(() => {
      t === ns && bu();
    });
  }
  ns.push(n);
}
function Tf() {
  for (; ns.length > 0; )
    bu();
}
function wu(n) {
  var t = Ht;
  if (t === null)
    return Xt.f |= Pr, n;
  if ((t.f & us) === 0 && (t.f & As) === 0)
    throw n;
  Tr(n, t);
}
function Tr(n, t) {
  if (!(t !== null && (t.f & ba) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Ol) !== 0) {
        if ((t.f & us) === 0)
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
const Af = -7169;
function En(n, t) {
  n.f = n.f & Af | t;
}
function oi(n) {
  (n.f & Ra) !== 0 || n.deps === null ? En(n, Nn) : En(n, ja);
}
function yu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Wn) === 0 || (t.f & is) === 0 || (t.f ^= is, yu(
        /** @type {Derived} */
        t.deps
      ));
}
function xu(n, t, a) {
  (n.f & In) !== 0 ? t.add(n) : (n.f & ja) !== 0 && a.add(n), yu(n.deps), En(n, Nn);
}
let yo = !1;
function Rf(n) {
  var t = yo;
  try {
    return yo = !1, [n(), yo];
  } finally {
    yo = t;
  }
}
function li(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Ia(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let ji = !1;
function Pf() {
  ji || (ji = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Ro]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function zf(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  _o(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function $a(n) {
  var t = Xt, a = Ht;
  za(null), Qa(null);
  try {
    return n();
  } finally {
    za(t), Qa(a);
  }
}
function Of(n, t, a, r = a) {
  n.addEventListener(t, () => $a(a));
  const s = (
    /** @type {any} */
    n[Ro]
  );
  s ? n[Ro] = () => {
    s(), r(!0);
  } : n[Ro] = () => r(!0), Pf();
}
function ku(n) {
  let t = 0, a = cs(0), r;
  return () => {
    fi() && (e(a), tl(() => (t === 0 && (r = _n(() => n(() => oo(a)))), t += 1, () => {
      Ia(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, oo(a));
      });
    })));
  };
}
var Cf = mr | Is;
function Lf(n, t, a, r) {
  new Nf(n, t, a, r);
}
class Nf {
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
  #_ = ku(() => (this.#d = cs(this.#g), () => {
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
        Ht
      );
      l.b = this, l.f |= Ol, r(o);
    }, this.parent = /** @type {Effect} */
    Ht.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Fs(() => {
      this.#h();
    }, Cf);
  }
  #m() {
    try {
      this.#o = Ea(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    Ia(s), a && (this.#i = Ea(() => {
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
  #b(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        Sf();
        return;
      }
      a = !0, r && lf(), this.#i !== null && os(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Tr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Ea(() => t(this.#e)), Ia(() => {
      var a = this.#s = document.createDocumentFragment(), r = hr();
      a.append(r), this.#o = this.#v(() => Ea(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, os(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Bt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Ea(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        vi(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ea(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Bt
        );
    } catch (a) {
      this.error(a);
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
    xu(t, this.#f, this.#p);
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
    var a = Ht, r = Xt, s = Gn;
    Qa(this.#r), za(this.#r), Rs(this.#r.ctx);
    try {
      return Or.ensure(), t();
    } catch (o) {
      return wu(o), null;
    } finally {
      Qa(a), za(r), Rs(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && os(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Ia(() => {
      this.#u = !1, this.#d && Ps(this.#d, this.#g);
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
    Bt?.is_fork ? (this.#o && Bt.skip_effect(this.#o), this.#a && Bt.skip_effect(this.#a), this.#i && Bt.skip_effect(this.#i), Bt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (da(this.#o), this.#o = null), this.#a && (da(this.#a), this.#a = null), this.#i && (da(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Ea(() => {
            var i = (
              /** @type {Effect} */
              Ht
            );
            i.b = this, i.f |= Ol, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Tr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Ia(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Tr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Tr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function If(n, t, a, r) {
  const s = io;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ht
  ), c = Df(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & ba) === 0) {
      c();
      try {
        r([...l, ...m]);
      } catch (k) {
        Tr(k, i);
      }
      jo();
    }
  }
  var g = Su();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(a.map((m) => /* @__PURE__ */ Ff(m))).then(d).catch((m) => Tr(m, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), jo();
  }) : h();
}
function Df() {
  var n = (
    /** @type {Effect} */
    Ht
  ), t = Xt, a = Gn, r = (
    /** @type {Batch} */
    Bt
  );
  return function(o = !0) {
    Qa(n), za(t), Rs(a), o && (n.f & ba) === 0 && (r?.activate(), r?.apply());
  };
}
function jo(n = !0) {
  Qa(null), za(null), Rs(null), n && Bt?.deactivate();
}
function Su() {
  var n = (
    /** @type {Effect} */
    Ht
  ), t = n.b, a = (
    /** @type {Batch} */
    Bt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function io(n) {
  var t = Wn | In;
  return Ht !== null && (Ht.f |= Is), {
    ctx: Gn,
    deps: null,
    effects: null,
    equals: pu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Ln
    ),
    wv: 0,
    parent: Ht,
    ac: null
  };
}
const Qs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ff(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ht
  );
  r === null && Jd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = cs(
    /** @type {V} */
    Ln
  ), l = !Xt, i = /* @__PURE__ */ new Set();
  return $f(() => {
    var c = (
      /** @type {Effect} */
      Ht
    ), u = cu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (m) => {
        m !== go && u.reject(m);
      }).finally(jo);
    } catch (m) {
      u.reject(m), jo();
    }
    var d = (
      /** @type {Batch} */
      Bt
    );
    if (l) {
      if ((c.f & us) !== 0)
        var g = Su();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Qs);
      else
        for (const m of i.values())
          m.reject(Qs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (m, k = void 0) => {
      g?.(), i.delete(u), k !== Qs && (d.activate(), k ? (o.f |= Pr, Ps(o, k)) : ((o.f & Pr) !== 0 && (o.f ^= Pr), Ps(o, m)), d.deactivate());
    };
    u.promise.then(h, (m) => h(null, m || "unknown"));
  }), _o(() => {
    for (const c of i)
      c.reject(Qs);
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
function q(n) {
  const t = /* @__PURE__ */ io(n);
  return qu(t), t;
}
// @__NO_SIDE_EFFECTS__
function po(n) {
  const t = /* @__PURE__ */ io(n);
  return t.equals = mu, t;
}
function jf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      da(
        /** @type {Effect} */
        t[a]
      );
  }
}
function ii(n) {
  var t, a = Ht, r = n.parent;
  if (!_r && r !== null && n.v !== Ln && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ba | na)) !== 0)
    return xf(), n.v;
  Qa(r);
  try {
    n.f &= ~is, jf(n), t = Ku(n);
  } finally {
    Qa(a);
  }
  return t;
}
function Mu(n) {
  var t = ii(n);
  if (!n.equals(t) && (n.wv = Wu(), (!Bt?.is_fork || n.deps === null) && (Bt !== null ? (Bt.capture(n, t, !0), Dl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    En(n, Nn);
    return;
  }
  _r || (Da !== null ? (fi() || Bt?.is_fork) && Da.set(n, t) : oi(n));
}
function Bf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && $a(() => {
        t.ac.abort(go), t.ac = null;
      }), t.fn !== null && (t.teardown = Vt), co(t, 0), hi(t));
}
function Eu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && zs(t);
}
let ul = null, fs = null, Bt = null, Dl = null, Da = null, Fl = null, so = !1, dl = !1, bs = null, zo = null;
var Bi = 0;
let Hf = 1;
class Or {
  id = Hf++;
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
    fs === null ? ul = fs = this : (fs.#t = this, this.#n = fs), fs = this;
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
        En(s, In), a(s);
      for (s of r.m)
        En(s, ja), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Bi++ > 1e3 && (this.#v(), Yf());
    for (const c of this.#c)
      this.#u.delete(c), En(c, In), this.schedule(c);
    for (const c of this.#u)
      En(c, ja), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = bs = [], r = [], s = zo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Ru(c), this.#_() || this.discard(), u;
      }
    if (Bt = null, s.length > 0) {
      var o = Or.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (bs = null, zo = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Au(c, u);
      s.length > 0 && /** @type {unknown} */
      Bt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Dl = this, Hi(r), Hi(a), Dl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Bt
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
  #y(t, a, r) {
    t.f ^= Nn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Pa | pr)) !== 0, i = l && (o & Nn) !== 0, c = i || (o & na) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Nn : (o & As) !== 0 ? a.push(s) : bo(s) && ((o & Aa) !== 0 && this.#u.add(s), zs(s));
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
      if (s !== null && !((r.f & Wn) !== 0 && (r.f & (In | ja)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Wn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (xs | Aa) && !this.async_deriveds.has(l) && (this.#u.delete(l), En(l, In), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#v(), Bt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var a = 0; a < t.length; a += 1)
      xu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Ln && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Pr) === 0 && (this.current.set(t, [a, r]), Da?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Bt = this;
  }
  deactivate() {
    Bt = null, Da = null;
  }
  flush() {
    try {
      dl = !0, Bt = this, this.#m();
    } finally {
      Bi = 0, Fl = null, bs = null, zo = null, dl = !1, Bt = null, Da = null, ss.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Qs);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let g = ul; g !== null; g = g.#t) {
      var t = g.id < this.id, a = [];
      for (const [h, [m, k]] of this.current) {
        if (g.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && m !== r)
            g.current.set(h, [m, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, m] of this.async_deriveds) {
          const k = g.async_deriveds.get(h);
          k && m.promise.then(k.resolve).catch(k.reject);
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
              g.unskip_effect(h, (m) => {
                (m.f & (Aa | xs)) !== 0 ? g.schedule(m) : g.#h([m]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Tu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, m]) => {
            const k = this.current.get(h);
            return k ? k[0] !== m[0] || k[1] !== m[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (ba | na | Do)) === 0 && ci(h, u, i) && ((h.f & (xs | Aa)) !== 0 ? (En(h, In), g.schedule(h)) : g.#c.add(h));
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
    this.#d || (this.#d = !0, Ia(() => {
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
    return (this.#i ??= cu()).promise;
  }
  static ensure() {
    if (Bt === null) {
      const t = Bt = new Or();
      !dl && !so && Ia(() => {
        t.#e || t.flush();
      });
    }
    return Bt;
  }
  apply() {
    {
      Da = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Fl = t, t.b?.is_pending && (t.f & (As | el | uu)) !== 0 && (t.f & us) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (bs !== null && a === Ht && (Xt === null || (Xt.f & Wn) === 0))
        return;
      if ((r & (pr | Pa)) !== 0) {
        if ((r & Nn) === 0)
          return;
        a.f ^= Nn;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? ul = a : t.#t = a, a === null ? fs = t : a.#n = t, this.linked = !1;
    }
  }
}
function qf(n) {
  var t = so;
  so = !0;
  try {
    for (var a; ; ) {
      if (Tf(), Bt === null)
        return (
          /** @type {T} */
          a
        );
      Bt.flush();
    }
  } finally {
    so = t;
  }
}
function Yf() {
  try {
    nf();
  } catch (n) {
    Tr(n, Fl);
  }
}
let ir = null;
function Hi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (ba | na)) === 0 && bo(r) && (ir = /* @__PURE__ */ new Set(), zs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && ju(r), ir?.size > 0)) {
        ss.clear();
        for (const s of ir) {
          if ((s.f & (ba | na)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ir.has(l) && (ir.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (ba | na)) === 0 && zs(c);
          }
        }
        ir.clear();
      }
    }
    ir = null;
  }
}
function Tu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Wn) !== 0 ? Tu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (xs | Aa)) !== 0 && (o & In) === 0 && ci(s, t, r) && (En(s, In), ui(
        /** @type {Effect} */
        s
      ));
    }
}
function ci(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Io.call(t, s))
        return !0;
      if ((s.f & Wn) !== 0 && ci(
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
function ui(n) {
  Bt.schedule(n);
}
function Au(n, t) {
  if (!((n.f & Pa) !== 0 && (n.f & Nn) !== 0)) {
    (n.f & In) !== 0 ? t.d.push(n) : (n.f & ja) !== 0 && t.m.push(n), En(n, Nn);
    for (var a = n.first; a !== null; )
      Au(a, t), a = a.next;
  }
}
function Ru(n) {
  En(n, Nn);
  for (var t = n.first; t !== null; )
    Ru(t), t = t.next;
}
let Bo = /* @__PURE__ */ new Set();
const ss = /* @__PURE__ */ new Map();
let Pu = !1;
function cs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: pu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(n, t) {
  const a = cs(n);
  return qu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Wf(n, t = !1, a = !0) {
  const r = cs(n);
  return t || (r.equals = mu), r;
}
function _(n, t, a = !1) {
  Xt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Fa || (Xt.f & Do) !== 0) && _u() && (Xt.f & (Wn | Aa | xs | Do)) !== 0 && (Ja === null || !Ja.has(n)) && of();
  let r = a ? Yt(t) : t;
  return Ps(n, r, zo);
}
function Ps(n, t, a = null) {
  if (!n.equals(t)) {
    ss.set(n, _r ? t : n.v);
    var r = Or.ensure();
    if (r.capture(n, t), (n.f & Wn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & In) !== 0 && ii(s), Da === null && oi(s);
    }
    n.wv = Wu(), zu(n, In, a), Ht !== null && (Ht.f & Nn) !== 0 && (Ht.f & (Pa | pr)) === 0 && (Sa === null ? nh([n]) : Sa.push(n)), !r.is_fork && Bo.size > 0 && !Pu && Uf();
  }
  return t;
}
function Uf() {
  Pu = !1;
  for (const n of Bo) {
    (n.f & Nn) !== 0 && En(n, ja);
    let t;
    try {
      t = bo(n);
    } catch {
      t = !0;
    }
    t && zs(n);
  }
  Bo.clear();
}
function di(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return _(n, a), r;
}
function oo(n) {
  _(n, n.v + 1);
}
function zu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & In) === 0;
      if (c && En(l, t), (i & Do) !== 0)
        Bo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Wn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Da?.delete(u), (i & is) === 0 && (i & Ra && (Ht === null || (Ht.f & Fo) === 0) && (l.f |= is), zu(u, ja, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Aa) !== 0 && ir !== null && ir.add(d), a !== null ? a.push(d) : ui(d);
      }
    }
}
function Yt(n) {
  if (typeof n != "object" || n === null || zr in n)
    return n;
  const t = ri(n);
  if (t !== iu && t !== Ud)
    return n;
  var a = /* @__PURE__ */ new Map(), r = Qo(n), s = /* @__PURE__ */ J(0), o = ls, l = (i) => {
    if (ls === o)
      return i();
    var c = Xt, u = ls;
    za(null), Wi(o);
    var d = i();
    return za(c), Wi(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && rf();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ J(u.value);
          return a.set(c, g), g;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ J(Ln));
            a.set(c, d), oo(s);
          }
        } else
          _(u, Ln), oo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === zr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Rr(i, c)?.writable) && (d = l(() => {
          var m = Yt(g ? i[c] : Ln), k = /* @__PURE__ */ J(m);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Ln ? void 0 : h;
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
          if (g !== void 0 && h !== Ln)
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
        if (c === zr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Ln || Reflect.has(i, c);
        if (u !== void 0 || Ht !== null && (!d || Rr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Yt(i[c]) : Ln, m = /* @__PURE__ */ J(h);
            return m;
          }), a.set(c, u));
          var g = e(u);
          if (g === Ln)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var g = a.get(c), h = c in i;
        if (r && c === "length")
          for (var m = u; m < /** @type {Source<number>} */
          g.v; m += 1) {
            var k = a.get(m + "");
            k !== void 0 ? _(k, Ln) : m in i && (k = l(() => /* @__PURE__ */ J(Ln)), a.set(m + "", k));
          }
        if (g === void 0)
          (!h || Rr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ J(void 0)), _(g, Yt(u)), a.set(c, g));
        else {
          h = g.v !== Ln;
          var b = l(() => Yt(u));
          _(g, b);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= x.v && _(x, S + 1);
          }
          oo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var h = a.get(g);
          return h === void 0 || h.v !== Ln;
        });
        for (var [u, d] of a)
          d.v !== Ln && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        sf();
      }
    }
  );
}
function qi(n) {
  try {
    if (n !== null && typeof n == "object" && zr in n)
      return n[zr];
  } catch {
  }
  return n;
}
function Kf(n, t) {
  return Object.is(qi(n), qi(t));
}
var vn, Ou, Cu, Lu, Nu;
function Gf() {
  if (vn === void 0) {
    vn = window, Ou = document, Cu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Lu = Rr(t, "firstChild").get, Nu = Rr(t, "nextSibling").get, Di(n) && (n[Ll] = void 0, n[fu] = null, n[Nl] = void 0, n.__e = void 0), Di(a) && (a[Il] = void 0);
  }
}
function hr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function cr(n) {
  return (
    /** @type {TemplateNode | null} */
    Lu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function mo(n) {
  return (
    /** @type {TemplateNode | null} */
    Nu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ cr(n);
}
function Ze(n, t = !1) {
  {
    var a = /* @__PURE__ */ cr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ mo(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ mo(r);
  return r;
}
function Xf(n) {
  n.textContent = "";
}
function Iu() {
  return !1;
}
function Vf(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Zf(n) {
  Ht === null && (Xt === null && tf(), ef()), _r && $d();
}
function Jf(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function br(n, t) {
  var a = Ht;
  a !== null && (a.f & na) !== 0 && (n |= na);
  var r = {
    ctx: Gn,
    deps: null,
    nodes: null,
    f: n | In | Ra,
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
  Bt?.register_created_effect(r);
  var s = r;
  if ((n & As) !== 0)
    bs !== null ? bs.push(r) : Or.ensure().schedule(r);
  else if (t !== null) {
    try {
      zs(r);
    } catch (l) {
      throw da(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Is) === 0 && (s = s.first, (n & Aa) !== 0 && (n & mr) !== 0 && s !== null && (s.f |= mr));
  }
  if (s !== null && (s.parent = a, a !== null && Jf(s, a), Xt !== null && (Xt.f & Wn) !== 0 && (n & pr) === 0)) {
    var o = (
      /** @type {Derived} */
      Xt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function fi() {
  return Xt !== null && !Fa;
}
function _o(n) {
  const t = br(el, null);
  return En(t, Nn), t.teardown = n, t;
}
function Pt(n) {
  Zf();
  var t = (
    /** @type {Effect} */
    Ht.f
  ), a = !Xt && (t & Pa) !== 0 && Gn !== null && !Gn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Gn
    );
    (r.e ??= []).push(n);
  } else
    return Du(n);
}
function Du(n) {
  return br(As | Xd, n);
}
function Qf(n) {
  Or.ensure();
  const t = br(pr | Is, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? os(t, () => {
      da(t), r(void 0);
    }) : (da(t), r(void 0));
  });
}
function Ds(n) {
  return br(As, n);
}
function $f(n) {
  return br(xs | Is, n);
}
function tl(n, t = 0) {
  return br(el | t, n);
}
function C(n, t = [], a = [], r = []) {
  If(r, t, a, (s) => {
    br(el, () => {
      n(...s.map(e));
    });
  });
}
function Fs(n, t = 0) {
  var a = br(Aa | t, n);
  return a;
}
function Ea(n) {
  return br(Pa | Is, n);
}
function Fu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = _r, r = Xt;
    Yi(!0), za(null);
    try {
      t.call(null);
    } finally {
      Yi(a), za(r);
    }
  }
}
function hi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && $a(() => {
      s.abort(go);
    });
    var r = a.next;
    (a.f & pr) !== 0 ? a.parent = null : da(a, t), a = r;
  }
}
function eh(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Pa) === 0 && da(t), t = a;
  }
}
function da(n, t = !0) {
  var a = !1;
  (t || (n.f & Gd) !== 0) && n.nodes !== null && n.nodes.end !== null && (th(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Cl, hi(n, t && !a), co(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Fu(n), n.f ^= Cl, n.f |= ba;
  var s = n.parent;
  s !== null && s.first !== null && ju(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function th(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ mo(n);
    n.remove(), n = a;
  }
}
function ju(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function os(n, t, a = !0) {
  var r = [];
  Bu(n, r, !0);
  var s = () => {
    a && da(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Bu(n, t, a) {
  if ((n.f & na) === 0) {
    n.f ^= na;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & pr) === 0) {
        var l = (s.f & mr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Pa) !== 0 && (n.f & Aa) !== 0;
        Bu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Ho(n) {
  Hu(n, !0);
}
function Hu(n, t) {
  if ((n.f & na) !== 0) {
    n.f ^= na, (n.f & Nn) === 0 && (En(n, In), Or.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & mr) !== 0 || (a.f & Pa) !== 0;
      Hu(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function vi(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ mo(a);
      t.append(a), a = s;
    }
}
let Oo = !1, _r = !1;
function Yi(n) {
  _r = n;
}
let Xt = null, Fa = !1;
function za(n) {
  Xt = n;
}
let Ht = null;
function Qa(n) {
  Ht = n;
}
let Ja = null;
function qu(n) {
  Xt !== null && (Ja ??= /* @__PURE__ */ new Set()).add(n);
}
let ca = null, _a = 0, Sa = null;
function nh(n) {
  Sa = n;
}
let Yu = 1, as = 0, ls = as;
function Wi(n) {
  ls = n;
}
function Wu() {
  return ++Yu;
}
function bo(n) {
  var t = n.f;
  if ((t & In) !== 0)
    return !0;
  if (t & Wn && (n.f &= ~is), (t & ja) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (bo(
        /** @type {Derived} */
        o
      ) && Mu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Ra) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Da === null && En(n, Nn);
  }
  return !1;
}
function Uu(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Ja !== null && Ja.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Wn) !== 0 ? Uu(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? En(o, In) : (o.f & Nn) !== 0 && En(o, ja), ui(
        /** @type {Effect} */
        o
      ));
    }
}
function Ku(n) {
  var t = ca, a = _a, r = Sa, s = Xt, o = Ja, l = Gn, i = Fa, c = ls, u = n.f;
  ca = /** @type {null | Value[]} */
  null, _a = 0, Sa = null, Xt = (u & (Pa | pr)) === 0 ? n : null, Ja = null, Rs(n.ctx), Fa = !1, ls = ++as, n.ac !== null && ($a(() => {
    n.ac.abort(go);
  }), n.ac = null);
  try {
    n.f |= Fo;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= us;
    var h = n.deps, m = Bt?.is_fork;
    if (ca !== null) {
      var k;
      if (m || co(n, _a), h !== null && _a > 0)
        for (h.length = _a + ca.length, k = 0; k < ca.length; k++)
          h[_a + k] = ca[k];
      else
        n.deps = h = ca;
      if (fi() && (n.f & Ra) !== 0)
        for (k = _a; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !m && h !== null && _a < h.length && (co(n, _a), h.length = _a);
    if (_u() && Sa !== null && !Fa && h !== null && (n.f & (Wn | ja | In)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Sa.length; k++)
        Uu(
          Sa[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (as++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = as;
      if (t !== null)
        for (const b of t)
          b.rv = as;
      Sa !== null && (r === null ? r = Sa : r.push(.../** @type {Source[]} */
      Sa));
    }
    return (n.f & Pr) !== 0 && (n.f ^= Pr), g;
  } catch (b) {
    return wu(b);
  } finally {
    n.f ^= Fo, ca = t, _a = a, Sa = r, Xt = s, Ja = o, Rs(l), Fa = i, ls = c;
  }
}
function ah(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = qd.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Wn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ca === null || !Io.call(ca, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Ra) !== 0 && (o.f ^= Ra, o.f &= ~is), o.v !== Ln && oi(o), o.ac !== null && $a(() => {
      o.ac.abort(go), o.ac = null, En(o, In);
    }), Bf(o), co(o, 0);
  }
}
function co(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      ah(n, a[r]);
}
function zs(n) {
  var t = n.f;
  if ((t & ba) === 0) {
    En(n, Nn);
    var a = Ht, r = Oo;
    Ht = n, Oo = (t & (Pa | pr)) === 0;
    try {
      (t & (Aa | uu)) !== 0 ? eh(n) : hi(n), Fu(n);
      var s = Ku(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Yu;
      var o;
    } finally {
      Oo = r, Ht = a;
    }
  }
}
async function Cr() {
  await Promise.resolve(), qf();
}
function e(n) {
  var t = n.f, a = (t & Wn) !== 0;
  if (Xt !== null && !Fa) {
    var r = Ht !== null && (Ht.f & ba) !== 0;
    if (!r && (Ja === null || !Ja.has(n))) {
      var s = Xt.deps;
      if ((Xt.f & Fo) !== 0)
        n.rv < as && (n.rv = as, ca === null && s !== null && s[_a] === n ? _a++ : ca === null ? ca = [n] : ca.push(n));
      else {
        Xt.deps ??= [], Io.call(Xt.deps, n) || Xt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Xt] : Io.call(o, Xt) || o.push(Xt);
      }
    }
  }
  if (_r && ss.has(n))
    return ss.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (_r) {
      var i = l.v;
      return ((l.f & Nn) === 0 && l.reactions !== null || Xu(l)) && (i = ii(l)), ss.set(l, i), i;
    }
    var c = (l.f & Ra) === 0 && !Fa && Xt !== null && (Oo || (Xt.f & Ra) !== 0), u = (l.f & us) === 0;
    bo(l) && (c && (l.f |= Ra), Mu(l)), c && !u && (Eu(l), Gu(l));
  }
  if (Da?.has(n))
    return Da.get(n);
  if ((n.f & Pr) !== 0)
    throw n.v;
  return n.v;
}
function Gu(n) {
  if (n.f |= Ra, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Wn) !== 0 && (t.f & Ra) === 0 && (Eu(
        /** @type {Derived} */
        t
      ), Gu(
        /** @type {Derived} */
        t
      ));
}
function Xu(n) {
  if (n.v === Ln) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (ss.has(t) || (t.f & Wn) !== 0 && Xu(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function _n(n) {
  var t = Fa;
  try {
    return Fa = !0, n();
  } finally {
    Fa = t;
  }
}
const rh = ["touchstart", "touchmove"];
function sh(n) {
  return rh.includes(n);
}
const $s = Symbol("events"), Vu = /* @__PURE__ */ new Set(), jl = /* @__PURE__ */ new Set();
function Zu(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Bl.call(t, o), !o.cancelBubble)
      return $a(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ia(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function oh(n, t, a, r = {}) {
  var s = Zu(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ct(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = Zu(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && _o(() => {
    t.removeEventListener(n, l, o);
  });
}
function Q(n, t, a) {
  (t[$s] ??= {})[n] = a;
}
function jt(n) {
  for (var t = 0; t < n.length; t++)
    Vu.add(n[t]);
  for (var a of jl)
    a(n);
}
let Ui = null;
function Bl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Ui = n;
  var l = 0, i = Ui === n && n[$s];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[$s] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Yd(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Xt, g = Ht;
    za(null), Qa(null);
    try {
      for (var h, m = []; o !== null && o !== t; ) {
        try {
          var k = o[$s]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (b) {
          h ? m.push(b) : h = b;
        }
        if (n.cancelBubble) break;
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
      n[$s] = t, delete n.currentTarget, za(d), Qa(g);
    }
  }
}
const lh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function ih(n) {
  return (
    /** @type {string} */
    lh?.createHTML(n) ?? n
  );
}
function Ju(n) {
  var t = Vf("template");
  return t.innerHTML = ih(n.replaceAll("<!>", "<!---->")), t.content;
}
function Os(n, t) {
  var a = (
    /** @type {Effect} */
    Ht
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & gu) !== 0, r = (t & wf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ju(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ cr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Cu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ cr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Os(i, c);
    } else
      Os(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function ch(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & gu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Ju(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ cr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ cr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ cr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ cr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ cr(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Os(d, g);
    } else
      Os(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Xn(n, t) {
  return /* @__PURE__ */ ch(n, t, "svg");
}
function gn(n = "") {
  {
    var t = hr(n + "");
    return Os(t, t), t;
  }
}
function ua() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = hr();
  return n.append(t, a), Os(t, a), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Hl = !0;
function L(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Il] ??= n.nodeValue) && (n[Il] = a, n.nodeValue = `${a}`);
}
function uh(n, t) {
  return dh(n, t);
}
const xo = /* @__PURE__ */ new Map();
function dh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Gf();
  var c = void 0, u = Qf(() => {
    var d = a ?? t.appendChild(hr());
    Lf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        It({});
        var k = (
          /** @type {ComponentContext} */
          Gn
        );
        o && (k.c = o), s && (r.$$events = s), Hl = l, c = n(m, r) || {}, Hl = !0, Dt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (m) => {
      for (var k = 0; k < m.length; k++) {
        var b = m[k];
        if (!g.has(b)) {
          g.add(b);
          var p = sh(b);
          for (const R of [t, document]) {
            var x = xo.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), xo.set(R, x));
            var S = x.get(b);
            S === void 0 ? (R.addEventListener(b, Bl, { passive: p }), x.set(b, 1)) : x.set(b, S + 1);
          }
        }
      }
    };
    return h($o(Vu)), jl.add(h), () => {
      for (var m of g)
        for (const p of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            xo.get(p)
          ), b = (
            /** @type {number} */
            k.get(m)
          );
          --b == 0 ? (p.removeEventListener(m, Bl), k.delete(m), k.size === 0 && xo.delete(p)) : k.set(m, b);
        }
      jl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return fh.set(c, u), c;
}
let fh = /* @__PURE__ */ new WeakMap();
class nl {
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
        Ho(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Ho(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (da(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            vi(l, u), u.append(hr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            da(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), os(l, i, !1)) : i();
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
      a.includes(r) || (da(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Bt
    ), s = Iu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = hr();
        o.append(l), this.#t.set(t, {
          effect: Ea(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Ea(() => a(this.anchor))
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
function V(n, t, a = !1) {
  var r = new nl(n), s = a ? mr : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Fs(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const hh = Symbol("NaN");
function uo(n, t, a) {
  var r = new nl(n);
  Fs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    hh), r.ensure(s, a);
  });
}
function Na(n, t) {
  return t;
}
function vh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    os(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ql(n, $o(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      Xf(d), d.append(u), n.items.clear();
    }
    ql(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ql(n, t, a = !0) {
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
      o.f |= Za;
      const l = document.createDocumentFragment();
      vi(o, l);
    } else
      da(t[s], a);
  }
}
var Ki;
function Mt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & vu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(hr());
  }
  var d = null, g = /* @__PURE__ */ po(() => {
    var R = a();
    return (
      /** @type {V[]} */
      Qo(R) ? R : R == null ? [] : $o(R)
    );
  }), h, m = /* @__PURE__ */ new Map(), k = !0;
  function b(R) {
    (S.effect.f & ba) === 0 && (S.pending.delete(R), S.fallback = d, gh(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Za) === 0 ? Ho(d) : (d.f ^= Za, eo(d, null, l)) : os(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var x = Fs(() => {
    h = /** @type {V[]} */
    e(g);
    for (var R = h.length, O = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      Bt
    ), A = Iu(), z = 0; z < R; z += 1) {
      var F = h[z], I = r(F, z), E = k ? null : i.get(I);
      E ? (E.v && Ps(E.v, F), E.i && Ps(E.i, z), A && N.unskip_effect(E.e)) : (E = ph(
        i,
        k ? l : Ki ??= hr(),
        F,
        I,
        z,
        s,
        t,
        a
      ), k || (E.e.f |= Za), i.set(I, E)), O.add(I);
    }
    if (R === 0 && o && !d && (k ? d = Ea(() => o(l)) : (d = Ea(() => o(Ki ??= hr())), d.f |= Za)), R > O.size && Qd(), !k)
      if (m.set(N, O), A) {
        for (const [B, Y] of i)
          O.has(B) || N.skip_effect(Y.e);
        N.oncommit(b), N.ondiscard(p);
      } else
        b(N);
    e(g);
  }), S = { effect: x, items: i, pending: m, outrogroups: null, fallback: d };
  k = !1;
}
function Gs(n) {
  for (; n !== null && (n.f & Pa) === 0; )
    n = n.next;
  return n;
}
function gh(n, t, a, r, s) {
  var o = (r & df) !== 0, l = t.length, i = n.items, c = Gs(n.effect.first), u, d = null, g, h = [], m = [], k, b, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], b = s(k, x), p = /** @type {EachItem} */
      i.get(b).e, (p.f & Za) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], b = s(k, x), p = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const E of n.outrogroups)
        E.pending.delete(p), E.done.delete(p);
    if ((p.f & na) !== 0 && (Ho(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Za) !== 0)
      if (p.f ^= Za, p === c)
        eo(p, null, a);
      else {
        var S = d ? d.next : c;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Sr(n, d, p), Sr(n, p, S), eo(p, S, a), d = p, h = [], m = [], c = Gs(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < m.length) {
          var R = m[0], O;
          d = R.prev;
          var N = h[0], A = h[h.length - 1];
          for (O = 0; O < h.length; O += 1)
            eo(h[O], R, a);
          for (O = 0; O < m.length; O += 1)
            u.delete(m[O]);
          Sr(n, N.prev, A.next), Sr(n, d, N), Sr(n, A, R), c = R, d = A, x -= 1, h = [], m = [];
        } else
          u.delete(p), eo(p, c, a), Sr(n, p.prev, p.next), Sr(n, p, d === null ? n.effect.first : d.next), Sr(n, d, p), d = p;
        continue;
      }
      for (h = [], m = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), m.push(c), c = Gs(c.next);
      if (c === null)
        continue;
    }
    (p.f & Za) === 0 && h.push(p), d = p, c = Gs(p.next);
  }
  if (n.outrogroups !== null) {
    for (const E of n.outrogroups)
      E.pending.size === 0 && (ql(n, $o(E.done)), n.outrogroups?.delete(E));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (p of u)
        (p.f & na) === 0 && z.push(p);
    for (; c !== null; )
      (c.f & na) === 0 && c !== n.fallback && z.push(c), c = Gs(c.next);
    var F = z.length;
    if (F > 0) {
      var I = (r & vu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < F; x += 1)
          z[x].nodes?.a?.measure();
        for (x = 0; x < F; x += 1)
          z[x].nodes?.a?.fix();
      }
      vh(n, z, I);
    }
  }
  o && Ia(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function ph(n, t, a, r, s, o, l, i) {
  var c = (l & cf) !== 0 ? (l & ff) === 0 ? /* @__PURE__ */ Wf(a, !1, !1) : cs(a) : null, u = (l & uf) !== 0 ? cs(s) : null;
  return {
    v: c,
    i: u,
    e: Ea(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function eo(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Za) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ mo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Sr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function wo(n, t, ...a) {
  var r = new nl(n);
  Fs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, mr);
}
function mh(n, t, a) {
  var r = new nl(n);
  Fs(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, mr);
}
const _h = () => performance.now(), ur = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => _h(),
  tasks: /* @__PURE__ */ new Set()
};
function Qu() {
  const n = ur.now();
  ur.tasks.forEach((t) => {
    t.c(n) || (ur.tasks.delete(t), t.f());
  }), ur.tasks.size !== 0 && ur.tick(Qu);
}
function bh(n) {
  let t;
  return ur.tasks.size === 0 && ur.tick(Qu), {
    promise: new Promise((a) => {
      ur.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      ur.tasks.delete(t);
    }
  };
}
function ko(n, t) {
  $a(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function wh(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Gi(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = wh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const yh = (n) => n;
function xh(n, t, a) {
  var r = (
    /** @type {Effect} */
    Ht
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
        i = qo(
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
          var m = n.getBoundingClientRect();
          if (o.left !== m.left || o.top !== m.top) {
            var k = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            h.transform = h.transform ? `${h.transform} ${k}` : k;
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
function wa(n, t, a, r) {
  var s = (n & mf) !== 0, o = (n & _f) !== 0, l = s && o, i = (n & bf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, m;
  function k() {
    return $a(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        m?.abort(), m?.reset?.();
        return;
      }
      o || h?.abort(), h = qo(
        t,
        k(),
        m,
        1,
        () => {
          ko(t, "introstart");
        },
        () => {
          ko(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, m = qo(
        t,
        k(),
        h,
        0,
        () => {
          ko(t, "outrostart");
        },
        () => {
          ko(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), m?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ht
  );
  if ((p.nodes.t ??= []).push(b), s && Hl) {
    var x = i;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & mr) !== 0; )
        for (; (S = S.parent) && (S.f & Aa) === 0; )
          ;
      x = !S || (S.f & us) !== 0;
    }
    x && Ds(() => {
      _n(() => b.in());
    });
  }
}
function qo(n, t, a, r, s, o) {
  var l = r === 1;
  if (_s(t)) {
    var i, c = !1;
    return Ia(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = qo(n, x, a, r, s, o);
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
      abort: Vt,
      deactivate: Vt,
      reset: Vt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: g, easing: h = yh } = t;
  var m = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var k = Gi(d(0, 1));
    m.push(k, k);
  }
  var b = () => 1 - r, p = n.animate(m, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - x, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), O = [];
    if (R > 0) {
      var N = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), z = 0; z <= A; z += 1) {
          var F = x + S * h(z / A), I = Gi(d(F, 1 - F));
          O.push(I), N ||= I.overflow === "hidden";
        }
      N && (n.style.overflow = "hidden"), b = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + S * h(E / R);
      }, g && bh(() => {
        if (p.playState !== "running") return !1;
        var E = b();
        return g(E, 1 - E), !0;
      });
    }
    p = n.animate(O, { duration: R, fill: "forwards" }), p.onfinish = () => {
      b = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Vt);
    },
    deactivate: () => {
      o = Vt;
    },
    reset: () => {
      r === 0 && g?.(1, 0);
    },
    t: () => b()
  };
}
function Tn(n, t, a) {
  Ds(() => {
    var r = _n(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function $u(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = $u(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function kh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = $u(n)) && (r && (r += " "), r += t);
  return r;
}
function al(n) {
  return typeof n == "object" ? kh(n) : n ?? "";
}
const Xi = [...` 	
\r\f \v\uFEFF`];
function Sh(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Xi.includes(r[l - 1])) && (i === r.length || Xi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Vi(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Mh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Vi(r)), s && (a += Vi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ge(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Ll]
  );
  if (l !== a || l === void 0) {
    var i = Sh(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Ll] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function fl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Wt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Nl]
  );
  if (s !== t) {
    var o = Mh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Nl] = t;
  } else r && (Array.isArray(r) ? (fl(n, a?.[0], r[0]), fl(n, a?.[1], r[1], "important")) : fl(n, a, r));
  return r;
}
function to(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!Qo(t))
      return kf();
    for (var r of n.options)
      r.selected = t.includes(Zi(r));
    return;
  }
  for (r of n.options) {
    var s = Zi(r);
    if (Kf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function So(n) {
  var t = new MutationObserver(() => {
    "__value" in n && to(n, n.__value);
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
  }), _o(() => {
    t.disconnect();
  });
}
function Zi(n) {
  return "__value" in n ? n.__value : n.value;
}
const Eh = Symbol("is custom element"), Th = Symbol("is html"), Ah = Zd ? "progress" : "PROGRESS";
function dr(n, t) {
  var a = gi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Ah) || (n.value = t ?? "");
}
function Rh(n, t) {
  var a = gi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function fe(n, t, a, r) {
  var s = gi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Vd] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Ph(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function gi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[fu] ??= {
      [Eh]: n.nodeName.includes("-"),
      [Th]: n.namespaceURI === yf
    }
  );
}
var Ji = /* @__PURE__ */ new Map();
function Ph(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Ji.get(t);
  if (a) return a;
  Ji.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Wd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = ri(s);
  }
  return a;
}
function fo(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Of(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = hl(n) ? vl(o) : o, a(o), Bt !== null && r.add(Bt), await Cr(), o !== (o = t())) {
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
  _n(t) == null && n.value && (a(hl(n) ? vl(n.value) : n.value), Bt !== null && r.add(Bt)), tl(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Bt
      );
      if (r.has(o))
        return;
    }
    hl(n) && s === vl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function hl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function vl(n) {
  return n === "" ? null : +n;
}
class pi {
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
          pi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var zh = /* @__PURE__ */ new pi({
  box: "border-box"
});
function Lr(n, t, a) {
  var r = zh.observe(n, () => a(n[t]));
  Ds(() => (_n(() => a(n[t])), r));
}
function gl(n, t) {
  return n === t || n?.[zr] === t;
}
function Un(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Gn.r
  ), o = (
    /** @type {Effect} */
    Ht
  );
  return Ds(() => {
    var l, i;
    return tl(() => {
      l = i, i = [], _n(() => {
        gl(a(...i), n) || (t(n, ...i), l && gl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Cl; )
        c = c.parent;
      const u = () => {
        i && gl(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function Oh(n, t, a = t) {
  var r = n === "x", s = () => $a(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  tl(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ds(s), _o(() => {
    removeEventListener("scroll", s);
  });
}
function ed(n, t) {
  zf(window, ["resize"], () => $a(() => t(window[n])));
}
const Ch = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (_s(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      _s(s) && (s = s());
      const o = Rr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (_s(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Rr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === zr || t === du) return !1;
    for (let a of n.props)
      if (_s(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (_s(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Lh(...n) {
  return new Proxy({ props: n }, Ch);
}
function se(n, t, a, r) {
  var s = !0, o = (a & gf) !== 0, l = (a & pf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ io(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? _n(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let g;
  if (o) {
    var h = zr in n || du in n;
    g = Rr(n, t)?.set ?? (h && t in n ? (O) => n[t] = O : void 0);
  }
  var m, k = !1;
  o ? [m, k] = Rf(() => (
    /** @type {V} */
    n[t]
  )) : m = /** @type {V} */
  n[t], m === void 0 && r !== void 0 && (m = d(), g && (af(), g(m)));
  var b;
  if (b = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & vf) === 0)
    return b;
  if (g) {
    var p = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, N) {
        return arguments.length > 0 ? ((!N || p || k) && g(N ? b() : O), O) : b();
      })
    );
  }
  var x = !1, S = ((a & hf) !== 0 ? io : po)(() => (x = !1, b()));
  o && e(S);
  var R = (
    /** @type {Effect} */
    Ht
  );
  return (
    /** @type {() => V} */
    (function(O, N) {
      if (arguments.length > 0) {
        const A = N ? e(S) : o ? Yt(O) : O;
        return _(S, A), x = !0, i !== void 0 && (i = A), O;
      }
      return _r && x || (R.f & ba) !== 0 ? S.v : e(S);
    })
  );
}
function bn(n) {
  Gn === null && hu(), Pt(() => {
    const t = _n(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Nh(n) {
  Gn === null && hu(), bn(() => () => _n(n));
}
const Ih = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Ih);
const Dh = "X-Keep", Fh = "X-Stay", rl = 1 / 0, mi = (n) => n === rl ? "full" : String(n), jh = (n) => n === "full" ? rl : Number(n), Bh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Hh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function qh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Yh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: rl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Wh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const ks = [768, 1536], td = 0.9, yn = globalThis.document?.documentElement.dataset.hosted !== void 0, Qi = globalThis.document?.documentElement.dataset.hosted === "out", _i = /* @__PURE__ */ new Set();
function Uh(n = []) {
  for (const t of n) _i.add(t);
}
const bi = (n, t) => `/${n}/${t}.webp${_i.has(t) ? "?hidden" : ""}`, ws = (n, t = yn) => t ? `/p/384/${n}` : bi("t", n), $i = (n, t = yn) => t ? `/p/160/${n}` : bi("t", n), $r = (n) => ks.find((t) => n * td <= t) ?? ks[ks.length - 1], Yo = (n, t = 1 / 0, a = yn) => a ? `/p/${$r(t)}/${n}` : bi($r(t) === ks[0] ? "m" : "d", n), nd = ks[ks.length - 1], Kh = (n) => n * td > nd, Gh = (n, t = yn) => t ? `/p/full/${n}` : `/x/${n}.avif${_i.has(n) ? "?hidden" : ""}`;
function Xh(n) {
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
const Yl = (n, t = {}) => n + Xh(t);
async function pa(n, t = {}) {
  const a = await fetch(Yl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Uh(r.hidden), r;
}
async function ma(n, t) {
  const a = await fetch(n, {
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
function ec(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Gt = {
  // --- reads
  photos: (n) => pa("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => pa("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => pa("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => pa("/api/triage/counts", { ...ec(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => pa("/api/triage/files"),
  screen: (n, t = {}) => pa("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => pa("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => pa("/api/triage/page", { ...ec(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => pa("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ma("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ma("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ma("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ma("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => pa("/api/people"),
  faces: (n) => pa("/api/people/faces", n),
  name: (n) => ma("/api/people", n),
  // The grid's: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => ma("/api/people/photos", { action: "who", photos: n }),
  notIn: (n, t) => ma("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => ma("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => pa("/api/out", n),
  hide: (n, t) => ma("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ma("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => ma("/api/take-out", { photos: n, out: t }),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Fh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => ma("/api/reveal", { id: n }),
  revealOrigin: (n) => ma("/api/reveal", { origin: n }),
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
  rebuildStatus: () => pa("/api/triage/rebuild")
};
function Vh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function ad(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const tc = ["B", "KB", "MB", "GB", "TB"];
function Zn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < tc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${tc[a]}`;
}
function pt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [Zh, Jh] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function vr(n, t = "long") {
  return (t === "long" ? Zh : Jh).format(sl(n));
}
const Qh = new Intl.DateTimeFormat(void 0, { month: "long" }), wi = new Intl.DateTimeFormat(void 0, { month: "short" }), $h = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), rd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function sl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function ev(n) {
  return n ? { name: wi.format(sl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function tv(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = sl(n);
  return {
    month: wi.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: rd.format(a)
  };
}
function nv(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = sl(n), s = n.slice(0, 4), o = $h.format(r), l = rd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Qh : wi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const yi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], sd = "photos.days";
function av() {
  const n = localStorage.getItem(sd);
  return yi.some(({ value: t }) => t === n) ? n : "above";
}
function rv(n) {
  return localStorage.setItem(sd, n), n;
}
async function or(n, t) {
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
const nc = 2e3, Ma = {
  status: () => or(""),
  drives: () => or("/drives"),
  shots: () => or("/shots"),
  pick: () => or("/pick", {}),
  scan: (n) => or("/scan", n === void 0 ? {} : { source: n }),
  add: () => or("/add", {}),
  stop: () => or("/stop", {}),
  drop: () => or("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += nc)
      await or("/choose", { [n]: t.slice(a, a + nc) });
  }
}, Wl = (n) => `/api/import/t/${n.s}.webp`, sv = (n) => `/api/import/p/${n.s}.webp`, ov = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Wo = (n) => ov[n.hint], od = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Ul = (n) => n ? vr(n) : "No reliable date";
function lv(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function ol(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Kl = (n, t, a = t + "s") => `${pt(n)} ${n === 1 ? t : a}`, Gl = (n, t) => [n && Kl(n, "photo"), t && Kl(t, "video")].filter(Boolean).join(" and "), Xl = "http://www.w3.org/2000/svg", es = {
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
}, fr = {
  ...es,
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
}, iv = [
  { dark: "tint", light: "tintLight", base: es },
  { dark: "sheet", light: "sheetLight", base: fr },
  { dark: "control", light: "controlLight", base: fr },
  { dark: "ink", light: "inkLight", base: fr },
  { dark: "tally", light: "tallyLight", base: fr },
  { dark: "tallyInk", light: "tallyInkLight", base: fr }
], Vl = /* @__PURE__ */ new Set();
let Ta = { ...fr };
function cv() {
  return Ta;
}
function pl(n) {
  Ta = fv(n), xi();
  for (const t of Vl) t(Ta);
  return Ta;
}
function uv(n) {
  return Vl.add(n), () => Vl.delete(n);
}
function no(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function dv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: qn(no(n.r, t.r), 0, 255),
    g: qn(no(n.g, t.g), 0, 255),
    b: qn(no(n.b, t.b), 0, 255),
    a: qn(no(n.a, t.a), 0, 1)
  };
}
function fv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(fr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = dv(t[r], s) : a[r] = no(t[r], s);
  return a;
}
function ka({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Mn(r, 3)})`;
}
function Mn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function ac(n, t) {
  const a = 0.4 + qn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - qn(t, 0, 100) / 100) };
}
function rc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? qn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return qn(o ** (0.1 + qn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const hv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function vv(n, t, a) {
  const r = qn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let m = 0; m <= u; m++) {
    const k = m / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const g = [], h = (m, k, b, p) => {
    let x = Math.atan2(m, -k);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(p, b);
    S < 0 && (S += Math.PI * 2);
    const R = Mn(rc(S, a), 3);
    g.push(`rgba(255, 255, 255, ${R}) ${Mn(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [m, k, b] of hv)
    for (let p = 0; p <= u; p++) {
      const [x, S] = d[b ? u - p : p];
      h(m * (i + x), k * (c + S), m * x ** (r - 1), -k * S ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Mn(rc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function xi() {
  const n = Ta, t = document.documentElement.style, a = ac(n.refFresnelRange, n.refFresnelHardness), r = ac(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Mn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Mn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", ka(n.tint)), t.setProperty("--glass-tint-light", ka(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", ka(n.sheet)), t.setProperty("--glass-tint-sheet-light", ka(n.sheetLight)), t.setProperty("--glass-ctl-dark", ka(n.control)), t.setProperty("--glass-ctl-light", ka(n.controlLight)), t.setProperty("--glass-text-dark", ka(n.ink)), t.setProperty("--glass-text-light", ka(n.inkLight)), t.setProperty("--glass-tint-tally-dark", ka(n.tally)), t.setProperty("--glass-tint-tally-light", ka(n.tallyLight)), t.setProperty("--glass-text-tally-dark", ka(n.tallyInk)), t.setProperty("--glass-text-tally-light", ka(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Mn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Mn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Mn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Mn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Mn(n.shadowX)}px ${Mn(-n.shadowY)}px ${Mn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Mn(qn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Mn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Mn(Math.log2(qn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Mn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Mn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Mn(qn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Mn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Mn(r.blur)}px`);
}
function qn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function gv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const pv = 0.75;
function mv(n, t, a) {
  const r = n / 2, s = t / 2, o = qn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, m) => gv(h - r, m - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const m = 1 - h / d, k = Math.asin(qn(m * m, 0, 1)), b = Math.asin(qn(Math.sin(k) / c, 0, 1));
    g[h] = Math.tan(k - b) * i;
  }
  return (h, m) => {
    const k = Math.max(-u(h, m), pv);
    if (k >= i) return null;
    const b = g[Math.round(k / i * d)];
    if (b === 0) return null;
    const p = 0.75, x = u(h + p, m) - u(h - p, m), S = u(h, m + p) - u(h, m - p), R = Math.hypot(x, S);
    if (R === 0) return null;
    const O = -b / R;
    return { dx: x * O, dy: S * O };
  };
}
function _v(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let m = 0;
  for (let b = 0; b < o; b++)
    for (let p = 0; p < s; p++) {
      const x = r((p + 0.5) / a, (b + 0.5) / a);
      if (!x) continue;
      const S = b * s + p;
      g[S] = x.dx, h[S] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > m && (m = R);
    }
  const k = m > 0 ? 127 / m : 0;
  for (let b = 0; b < d; b++) {
    const p = b * 4;
    u[p] = 128 + qn(Math.round(g[b] * k), -127, 127), u[p + 1] = 128 + qn(Math.round(h[b] * k), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const ml = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function _l(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Mn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const bv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let hs = null, wv = 0;
function yv() {
  if (hs) return hs;
  const n = document.createElementNS(Xl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), hs = document.createElementNS(Xl, "defs"), n.appendChild(hs), document.body.appendChild(n), hs.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${bv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, hs;
}
function An(n) {
  const t = `glass-refract-${++wv}`, a = document.createElementNS(Xl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), yv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Ta.blurEdge ? "" : d), n.style.setProperty("--glass-post", Ta.blurEdge ? d : "");
  }
  function m() {
    const N = getComputedStyle(n), A = N.borderTopLeftRadius, z = Number.parseFloat(N.getPropertyValue("--glass-roundness"));
    return {
      ...Ta,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : Ta.shapeRadius,
      shapeRoundness: z ? 2 ** z : Ta.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", vv(r, s, m()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const N = m(), A = _v(r, s, o, mv(r, s, N)), z = N.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + _l(A.scale * (1 + z), ml[0], "r") + _l(A.scale, ml[1], "g") + _l(A.scale * (1 - z), ml[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const F = getComputedStyle(n).backdropFilter.includes("url(");
    F || (d = "", h()), n.classList.toggle("bends", F), u = c.map((I) => Ta[I]).join(" ");
  }
  function p() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const x = new ResizeObserver(([N]) => {
    const A = N.borderBoxSize?.[0], z = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(N.contentRect.width), h: Math.round(N.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), p());
  });
  x.observe(n);
  let S = null;
  function R() {
    S?.removeEventListener("change", R), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", R), p();
  }
  R();
  const O = uv(() => {
    k(), c.map((N) => Ta[N]).join(" ") !== u ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), x.disconnect(), S.removeEventListener("change", R), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var xv = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), kv = /* @__PURE__ */ M("<section><!> <!></section>");
function ki(n, t) {
  let a = se(t, "title", 3, ""), r = se(t, "middle", 3, !1);
  var s = kv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = xv(), g = f(d);
      C(() => L(g, a())), y(u, d);
    };
    V(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  wo(c, () => t.children), Tn(s, (u) => An?.(u)), C(() => o = Ge(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var Sv = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Mv = /* @__PURE__ */ Xn('<path d="m15 25 6.5 6.5L34 18"></path>'), Ev = /* @__PURE__ */ Xn('<path d="M24 14v13M24 33.5v.1"></path>'), Tv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Av = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Rv = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Pv = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), zv = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Ov = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Cv = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Lv(n, t) {
  It(t, !0);
  const a = (i) => {
    var c = Sv(), u = f(c);
    C(
      (d) => {
        fe(c, "title", t.batch.source), L(u, d);
      },
      [() => ol(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      Gl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Zn(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && pt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && pt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && pt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && pt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && pt(e(s))
    ]
  ].filter((i) => i[1]));
  ki(n, {
    middle: !0,
    children: (i, c) => {
      var u = Cv(), d = Ze(u);
      let g;
      var h = v(f(d));
      {
        var m = (F) => {
          var I = Mv();
          y(F, I);
        }, k = (F) => {
          var I = Ev();
          y(F, I);
        };
        V(h, (F) => {
          e(r).complete ? F(m) : F(k, -1);
        });
      }
      var b = v(d, 2);
      {
        var p = (F) => {
          var I = Tv(), E = v(Ze(I), 2), B = v(f(E));
          a(B), y(F, I);
        }, x = (F) => {
          var I = Av(), E = v(Ze(I), 2), B = f(E);
          a(B), y(F, I);
        }, S = (F) => {
          var I = zv(), E = v(Ze(I), 2), B = f(E), Y = v(B);
          a(Y);
          var G = v(Y), j = v(E, 2), ne = f(j);
          Mt(ne, 17, () => e(r).problems, (ie) => ie.name + ie.why, (ie, xe) => {
            var W = Rv(), K = f(W), ae = f(K), U = v(K, 2), me = f(U);
            C(() => {
              L(ae, e(xe).name), L(me, e(xe).why);
            }), y(ie, W);
          });
          var X = v(ne, 2);
          {
            var $ = (ie) => {
              var xe = Pv(), W = f(xe);
              C((K) => L(W, `and ${K ?? ""} more`), [
                () => pt(e(r).problem_count - e(r).problems.length)
              ]), y(ie, xe);
            };
            V(X, (ie) => {
              e(r).problem_count > e(r).problems.length && ie($);
            });
          }
          C(
            (ie) => {
              L(B, `${ie ?? ""} in `), L(G, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Kl(e(r).problem_count, "file")]
          ), y(F, I);
        };
        V(b, (F) => {
          e(r).complete ? F(p) : e(r).checked ? F(S, -1) : F(x, 1);
        });
      }
      var R = v(b, 2);
      Mt(R, 21, () => e(l), ([F, I]) => F, (F, I) => {
        var E = /* @__PURE__ */ q(() => rs(e(I), 2));
        let B = () => e(E)[0], Y = () => e(E)[1];
        var G = Ov(), j = f(G), ne = f(j), X = v(j), $ = f(X);
        C(() => {
          L(ne, B()), L($, Y());
        }), y(F, G);
      });
      var O = v(R, 2), N = f(O), A = v(N, 2), z = f(A);
      C(() => {
        g = Ge(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), L(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), Q("click", N, function(...F) {
        t.onread?.apply(this, F);
      }), Q("click", A, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
function ho(n) {
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Nv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ll(n) {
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
  const o = Xs(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Nv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = Xs(d)[Xs(d).indexOf(t) + u];
    else if (d) {
      const g = Xs(d);
      i = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const g = [...a.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], m = h ? Xs(h) : [];
      i = m.find((k) => k.dataset.current === "true") ?? m[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Xs(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Uo(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Cs(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Iv = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Dv = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Si(n, t) {
  It(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
  Pt(() => {
    _(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), bn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), bn(() => ho(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Dv();
  Ct("pointerdown", vn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ct("scroll", vn, () => r()()), Ct("blur", vn, () => r()()), Ct("keydown", vn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  Mt(c, 21, a, (d) => d.label, (d, g) => {
    var h = Iv(), m = f(h), k = f(m);
    C(() => L(k, e(g).label)), Q("click", h, () => i(e(g))), y(d, h);
  }), Un(c, (d) => _(s, d), () => e(s)), Tn(c, (d) => An?.(d)), C(() => u = Wt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), Q("keydown", c, function(...d) {
    ll?.apply(this, d);
  }), Q("contextmenu", c, (d) => d.preventDefault()), wa(1, c, () => Uo, () => ({ duration: 140 })), wa(2, c, () => Uo, () => ({ duration: 90 })), y(n, c), Dt();
}
jt(["keydown", "contextmenu", "click"]);
var Fv = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), jv = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function bl(n, t) {
  It(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ J(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = jv(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  wo(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (p) => {
      var x = Fv(), S = f(x);
      C(() => L(S, a())), Q("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), y(p, x);
    };
    V(g, (p) => {
      a() && p(h);
    });
  }
  var m = v(g, 2);
  let k;
  var b = f(m);
  Tn(o, (p) => An?.(p)), Un(o, (p) => _(s, p), () => e(s)), C(() => {
    fe(o, "aria-label", t.title), L(c, t.title), k = Ge(m, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), L(b, t.yes);
  }), Ct("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), Q("click", o, (p) => p.target === e(s) && t.onno()), Q("keydown", o, (p) => p.stopPropagation()), Q("click", m, function(...p) {
    t.onyes?.apply(this, p);
  }), y(n, o), Dt();
}
jt(["click", "keydown"]);
const Vr = 236, Bv = 300, ys = 6, Co = 8, Zl = 12, Hv = 42, sc = 58, ld = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function id(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: od(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function qv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = oc(a, s, r, t)), s = [];
  }, l = id(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: sc, indices: u }), r += sc;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (Zr([g], t) < Vr * 0.8) {
        o();
        const k = [[]];
        for (const p of d.items)
          Zr([{ unit: d, items: k.at(-1) }], t) <= Vr && k.push([]), k.at(-1).push(p);
        const b = Zr([{ unit: d, items: k[0] }], t);
        k.forEach((p, x) => {
          const S = x === k.length - 1;
          r = oc(a, [{ unit: d, items: p, first: !x, last: S }], r, t, b);
        });
        continue;
      }
      const h = Zr(s, t), m = Zr([...s, g], t);
      s.length && m < Vr && Vr / m > h / Vr && o(), s.push(g), Zr(s, t) <= Vr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ss = (n) => n.unit.items.length > 1;
function cd(n, t) {
  return Ss(n) || Ss(t) ? Zl : ys;
}
function Zr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= ys * (s.items.length - 1) + (Ss(s) ? Co * 2 : 0), o && (a -= cd(n[o - 1], s));
    for (const l of s.items) r += ld(l);
  }), r ? a / r : 1 / 0;
}
function oc(n, t, a, r, s = 0) {
  const o = Zr(t, r), l = s ? Math.min(o, s) : o <= Bv ? o : Vr, i = Math.round(l), c = t.some(Ss), { first: u, last: d } = t[0], g = c && u ? Hv : 0, h = d ? Co : ys;
  c && n.at(-1)?.panels?.length === 0 && (a += Zl - ys);
  const m = [], k = [];
  let b = 0;
  t.forEach((x, S) => {
    S && (b += cd(t[S - 1], x));
    const R = Math.round(b);
    if (Ss(x) && (b += Co), x.items.forEach((O, N) => {
      N && (b += ys);
      const A = Math.round(b);
      b += ld(O) * l, m.push({ index: O.index, twin: O.twin, x: A, y: g, w: Math.round(b) - A, h: i });
    }), Ss(x)) {
      b += Co;
      const { g: O, size: N } = x.unit, A = s ? r : Math.round(b) - R;
      k.push({ g: O, size: N, x: R, w: A, h: g + i + h, label: u, last: d });
    }
  });
  const p = g + i + (c ? h : 0);
  return n.push({ top: a, height: p, tiles: m, panels: k }), a + p + (c ? d ? Zl : 0 : ys);
}
function Yv(n, t, a) {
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
function Wv(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function wl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Lo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function ud(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Uv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function lc(n, t, a, r = ud(t)) {
  const s = t.filter((l) => Lo[n].has(l, r, a)), o = id(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Kv(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Mi(n) {
  try {
    const t = Uint8Array.from(atob(n), (Y) => Y.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), m = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, b = 0;
    const p = (Y, G, j) => {
      const ne = [];
      for (let X = 0; X < G; X++)
        for (let $ = X ? 0 : 1; $ * G < Y * (G - X); $++) {
          const ie = t[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ne.push((ie / 7.5 - 1) * j);
        }
      return ne;
    }, x = p(h, m, i), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), O = h / m, N = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = N, z.height = A;
    const F = z.getContext("2d", { willReadFrequently: !0 }), I = F.createImageData(N, A), E = [], B = [];
    for (let Y = 0, G = 0; Y < A; Y++)
      for (let j = 0; j < N; j++, G += 4) {
        let ne = s, X = o, $ = l;
        for (let K = 0; K < h; K++) E[K] = Math.cos(Math.PI / N * (j + 0.5) * K);
        for (let K = 0; K < m; K++) B[K] = Math.cos(Math.PI / A * (Y + 0.5) * K);
        for (let K = 0, ae = 0; K < m; K++)
          for (let U = K ? 0 : 1; U * m < h * (m - K); U++, ae++)
            ne += x[ae] * E[U] * B[K] * 2;
        for (let K = 0, ae = 0; K < 3; K++)
          for (let U = K ? 0 : 1; U < 3 - K; U++, ae++) {
            const me = E[U] * B[K] * 2;
            X += S[ae] * me, $ += R[ae] * me;
          }
        const ie = ne - 2 / 3 * X, xe = (3 * ne - ie + $) / 2, W = xe - $;
        I.data[G] = Math.max(0, Math.min(255, Math.round(255 * xe))), I.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * W))), I.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * ie))), I.data[G + 3] = 255;
      }
    return F.putImageData(I, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Gv = /* @__PURE__ */ M("<span> </span>"), Xv = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Vv = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Zv(n, t) {
  It(t, !0);
  const a = /* @__PURE__ */ q(() => [
    t.best && "Best",
    Wo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Vv();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  Mt(c, 20, () => e(a), (m) => m, (m, k) => {
    var b = Gv();
    let p;
    var x = f(b);
    C(
      (S) => {
        p = Ge(b, 1, "svelte-1q5l86f", null, p, S), L(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Wo(t.shot) })
      ]
    ), y(m, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (m) => {
      var k = gn("Discard");
      y(m, k);
    }, h = (m) => {
      var k = Xv(), b = Ze(k), p = f(b);
      C(() => L(p, t.shot.old ? "Turned down before" : "Discarded")), y(m, k);
    };
    V(d, (m) => {
      t.kept ? m(g) : m(h, -1);
    });
  }
  C(
    (m, k) => {
      s = Ge(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), fe(r, "data-shot", t.shot.s), fe(r, "data-at", t.box.index), o = Wt(r, "", o, m), fe(l, "aria-label", t.shot.files[0]), fe(i, "src", k), fe(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Mi(t.shot.th)})` : null
      }),
      () => Wl(t.shot)
    ]
  ), Q("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), Q("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), Q("click", u, function(...m) {
    t.onflip?.apply(this, m);
  }), y(n, r), Dt();
}
jt(["contextmenu", "click"]);
const dd = "photos.theme", fd = "dark", Jv = { dark: "#000000", light: "#ffffff" };
function hd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Jv[n]), n;
}
function Ei() {
  return document.documentElement.dataset.theme === "light" ? "light" : fd;
}
function Qv() {
  const n = localStorage.getItem(dd);
  return hd(n === "dark" || n === "light" ? n : fd);
}
function Ti(n) {
  return localStorage.setItem(dd, n), hd(n);
}
var $v = /* @__PURE__ */ Xn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), eg = /* @__PURE__ */ Xn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), tg = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Jl(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(Yt(Ei()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = tg(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = $v();
      y(u, d);
    }, c = (u) => {
      var d = eg();
      y(u, d);
    };
    V(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  C(() => {
    fe(s, "title", e(r)), fe(s, "aria-label", e(r));
  }), Q("click", s, () => _(a, Ti(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Dt();
}
jt(["click"]);
var ng = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), ag = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function il(n, t) {
  It(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = ag();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var m = (x) => {
      var S = ua(), R = Ze(S);
      wo(R, r), y(x, S);
    }, k = (x) => {
      var S = ng(), R = f(S);
      C(() => L(R, a())), y(x, S);
    };
    V(h, (x) => {
      r() ? x(m) : x(k, -1);
    });
  }
  var b = v(g, 2), p = f(b);
  Jl(p, {}), Tn(c, (x) => An?.(x)), Ds(() => Lr(c, "clientHeight", o)), C(() => i = Ge(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Q("click", d, () => location.assign("/")), y(n, l), Dt();
}
jt(["click"]);
var rg = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), sg = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), og = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), lg = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), ig = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), cg = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), ug = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), dg = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), fg = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function hg(n, t) {
  It(t, !0);
  const a = 15, r = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? t.group.find((de) => de.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const de = t.members.findIndex((Me) => Me.g === e(r).g), ye = t.members.filter((Me) => Me.g === e(r).g).length, Ve = ye > a ? t.index : de + Math.floor((ye - 1) / 2), it = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(it, it + a).map((Me, Se) => ({ item: Me, at: it + Se }));
  }), l = /* @__PURE__ */ q(() => t.members.map((de, ye) => ({ item: de, at: ye })).filter(({ item: de, at: ye }) => Math.abs(ye - t.index) < 2 || de.g === e(r).g && Math.abs(ye - t.index) < 12));
  let i = /* @__PURE__ */ J(0), c = /* @__PURE__ */ J(0);
  function u(de) {
    if (!de.w || !de.h) return { w: e(i), h: e(c) };
    const ye = Math.min(e(i) / de.w, e(c) / de.h);
    return { w: Math.round(de.w * ye), h: Math.round(de.h * ye) };
  }
  let d = /* @__PURE__ */ J(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ J(null);
  Pt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = fg(), m = f(h), k = f(m), b = f(k), p = v(k, 2), x = f(p), S = v(p, 2);
  {
    var R = (de) => {
      var ye = rg(), Ve = f(ye);
      C((it) => L(Ve, it), [() => Wo(e(r))]), y(de, ye);
    }, O = /* @__PURE__ */ q(() => Wo(e(r)));
    V(S, (de) => {
      e(O) && de(R);
    });
  }
  var N = v(S, 4), A = f(N), z = v(N, 2);
  Tn(z, (de) => An?.(de));
  var F = v(m, 2), I = f(F);
  Tn(I, (de) => An?.(de));
  var E = v(I, 2);
  let B;
  var Y = f(E);
  Mt(Y, 21, () => e(l), ({ item: de, at: ye }) => de.s, (de, ye) => {
    let Ve = () => e(ye).item, it = () => e(ye).at;
    const Me = /* @__PURE__ */ q(() => u(Ve()));
    var Se = sg();
    let Ue, Ye;
    C(
      (ct, rt) => {
        fe(Se, "src", ct), Ue = Ge(Se, 1, "svelte-nogjv9", null, Ue, { now: it() === t.index }), Ye = Wt(Se, "", Ye, rt);
      },
      [
        () => sv(Ve()),
        () => ({
          width: `${e(Me).w ?? ""}px`,
          height: `${e(Me).h ?? ""}px`,
          "background-image": `url(${Wl(Ve()) ?? ""})`
        })
      ]
    ), y(de, Se);
  });
  var G = v(Y, 2);
  {
    var j = (de) => {
      var ye = og();
      y(de, ye);
    };
    V(G, (de) => {
      e(s) && de(j);
    });
  }
  var ne = v(E, 2);
  {
    var X = (de) => {
      const ye = /* @__PURE__ */ q(() => u(e(s)));
      var Ve = lg(), it = f(Ve), Me = f(it);
      let Se;
      var Ue = v(it, 2), Ye = f(Ue);
      C(
        (ct) => {
          fe(Me, "src", `/d/${e(s).s ?? ""}.webp?now`), Se = Wt(Me, "", Se, {
            width: `${e(ye).w ?? ""}px`,
            height: `${e(ye).h ?? ""}px`
          }), L(Ye, `Already in your library${ct ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Ul(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(de, Ve);
    };
    V(ne, (de) => {
      e(s) && de(X);
    });
  }
  var $ = v(ne, 2);
  Tn($, (de) => An?.(de));
  var ie = v(F, 2), xe = f(ie);
  Mt(xe, 21, () => e(o), ({ item: de, at: ye }) => de.s, (de, ye) => {
    let Ve = () => e(ye).item, it = () => e(ye).at;
    var Me = ig();
    let Se;
    var Ue = f(Me);
    C(
      (Ye) => {
        Se = Ge(Me, 1, "small svelte-nogjv9", null, Se, {
          now: it() === t.index,
          out: !t.kept[Ve().s],
          linked: it() > 0 && t.members[it() - 1].g === Ve().g
        }), fe(Me, "aria-label", Ve().files[0]), fe(Ue, "src", Ye);
      },
      [() => Wl(Ve())]
    ), Q("click", Me, () => t.ongo(it() - t.index)), y(de, Me);
  }), Un(xe, (de) => _(g, de), () => e(g));
  var W = v(xe, 2), K = f(W);
  {
    var ae = (de) => {
      var ye = ug(), Ve = f(ye);
      {
        var it = (Se) => {
          var Ue = cg(), Ye = v(Ze(Ue));
          C(() => L(Ye, ` of ${t.group.length ?? ""}`)), y(Se, Ue);
        }, Me = (Se) => {
          var Ue = gn();
          C((Ye) => L(Ue, `${Ye ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Se, Ue);
        };
        V(Ve, (Se) => {
          t.best ? Se(it) : Se(Me, -1);
        });
      }
      y(de, ye);
    };
    V(K, (de) => {
      t.group.length > 1 && de(ae);
    });
  }
  var U = v(K, 2);
  let me;
  var Ee = f(U), le = v(U, 2), ue = f(le), _e = v(ue), Xe = f(_e), ge = v(le, 2);
  {
    var Te = (de) => {
      var ye = dg();
      Q("click", ye, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), y(de, ye);
    };
    V(ge, (de) => {
      t.group.length > 1 && de(Te);
    });
  }
  Tn(W, (de) => An?.(de)), Un(h, (de) => _(d, de), () => e(d)), C(
    (de, ye, Ve, it) => {
      fe(h, "aria-label", e(r).files[0]), L(b, de), L(x, `${ye ?? ""}${Ve ?? ""} · ${it ?? ""}`), L(A, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, B = Ge(E, 1, "svelte-nogjv9", null, B, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, me = Ge(U, 1, "state svelte-nogjv9", null, me, { gone: !t.kept[e(r).s] }), L(Ee, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(ue, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Xe, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Ul(od(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Zn(e(r).bytes)
    ]
  ), Ct("cancel", h, (de) => {
    de.preventDefault(), t.onclose();
  }), Ct("wheel", h, (de) => de.preventDefault()), Q("click", z, function(...de) {
    t.onclose?.apply(this, de);
  }), Q("click", I, () => t.ongo(-1)), Lr(Y, "clientWidth", (de) => _(i, de)), Lr(Y, "clientHeight", (de) => _(c, de)), Q("click", $, () => t.ongo(1)), Q("click", le, function(...de) {
    t.onflip?.apply(this, de);
  }), y(n, h), Dt();
}
jt(["click"]);
var vg = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), gg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), pg = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), mg = /* @__PURE__ */ M("<div><!></div>"), _g = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), bg = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), wg = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), yg = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), xg = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), kg = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ic = /* @__PURE__ */ M("<li> </li>"), Sg = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Mg = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Eg = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Tg = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ag = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Rg = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Pg(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), o = /* @__PURE__ */ J(Yt({})), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J("all"), u = /* @__PURE__ */ J([]), d = /* @__PURE__ */ J(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ J(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ J(!1), k = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ J([]), p = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(0), R = /* @__PURE__ */ J(800), O = /* @__PURE__ */ J(56);
  const N = /* @__PURE__ */ q(() => ud(e(s))), A = /* @__PURE__ */ q(() => new Set([...e(N).values()].filter((re) => re.length > 1).map((re) => wl(re).s))), z = /* @__PURE__ */ q(() => qv(e(u), e(x))), F = /* @__PURE__ */ q(() => e(z).rows.filter((re) => re.top + re.height > e(S) - r && re.top < e(S) + e(R) + r)), I = /* @__PURE__ */ q(() => {
    const re = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of e(s))
      e(o)[oe.s] ? (re.keeping += 1, re.bytes += oe.bytes, oe.k === "video" && (re.videos += 1)) : oe.old || (re.discarding += 1);
    return re;
  }), E = /* @__PURE__ */ q(() => Gl(e(I).keeping - e(I).videos, e(I).videos)), B = /* @__PURE__ */ q(() => Object.keys(Lo).map((re) => [
    re,
    e(s).reduce((oe, Ce) => oe + (Lo[re].has(Ce, e(N), e(o)) ? 1 : 0), 0)
  ]));
  async function Y() {
    try {
      _(s, Uv((await Ma.shots()).shots)), _(o, Object.fromEntries(e(s).map((re) => [re.s, re.keep])), !0), e(l) ? _(u, lc(e(c), e(s), e(o))) : await X(j.view ?? e(c)), _(l, !0);
    } catch (re) {
      _(i, re.message, !0);
    }
  }
  const G = "photos.import.places";
  let j = {};
  const ne = () => {
    e(l) && (j = {
      ...j,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(j)));
  };
  bn(() => {
    const re = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    re.of === t.batch.created_at && (j = re), Y();
  });
  async function X(re) {
    ne();
    const oe = re === e(c) && e(l) ? 0 : j[re] ?? 0;
    _(c, re, !0), _(u, lc(re, e(s), e(o), e(N))), _(d, 0), _(g, h = !1, !0), await Cr(), scrollTo(0, oe);
  }
  let $ = Promise.resolve();
  function ie(re) {
    for (const [oe, Ce] of re) e(o)[oe] = Ce;
    $ = $.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const Ce = re.filter((De) => De[1] === oe).map((De) => De[0]);
          Ce.length && await Ma.choose(oe ? "keep" : "discard", Ce);
        }
        _(i, "");
      } catch (oe) {
        await Y(), _(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function xe(re) {
    const oe = re.filter(([Ce, De]) => e(o)[Ce.s] !== De).map(([Ce, De]) => [Ce.s, De]);
    return oe.length ? (_(b, [
      ...e(b),
      oe.map(([Ce, De]) => [Ce, !De])
    ]), ie(oe), !0) : !1;
  }
  function W() {
    const re = e(b).at(-1);
    if (!re) return;
    _(b, e(b).slice(0, -1)), ie(re);
    const oe = e(u).findIndex((Ce) => Ce.s === re[0][0]);
    oe >= 0 && Ee(oe);
  }
  const K = (re, oe) => xe(e(N).get(re).map((Ce) => [Ce, oe]));
  function ae(re) {
    const oe = wl(e(N).get(re));
    xe(e(N).get(re).map((Ce) => [Ce, Ce === oe])), e(m) && e(u).includes(oe) && Ee(e(u).indexOf(oe));
  }
  function U(re) {
    _(d, re, !0), h = _(m, !0);
  }
  function me(re) {
    const oe = [
      { label: "Open", run: () => U(e(u).indexOf(re)) },
      {
        label: e(o)[re.s] ? "Discard" : "Keep",
        run: () => xe([[re, !e(o)[re.s]]])
      }
    ];
    return e(N).get(re.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => ae(re.g)
      },
      { label: "Keep all alike", run: () => K(re.g, !0) },
      { label: "Discard all alike", run: () => K(re.g, !1) }
    ];
  }
  async function Ee(re) {
    _(d, Math.min(Math.max(re, 0), e(u).length - 1), !0), _(g, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Cr();
    const oe = le(e(d));
    if (!oe) return;
    const Ce = e(O) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + Ce - innerHeight + 90 });
  }
  const le = (re) => e(z).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index === re));
  function ue() {
    const re = le(e(d)), oe = re && re.top + e(O) + 30 - scrollY;
    return h && re && oe + re.height > e(O) && oe < innerHeight;
  }
  function _e(re) {
    if (!re.movementX && !re.movementY) return;
    const oe = re.target.closest("[data-shot]");
    oe && (_(d, Number(oe.dataset.at), !0), h = !0, _(g, !1));
  }
  function Xe(re) {
    if (e(k) || e(p) || !e(u).length || re.altKey || re.metaKey) return;
    const oe = re.key.length === 1 ? re.key.toLowerCase() : re.key, Ce = e(u)[e(d)];
    if (re.ctrlKey) {
      if (oe !== "z") return;
      W();
    } else if (oe === "Escape") _(m, !1);
    else if (oe === "?") _(k, "keys");
    else if (oe === "u") W();
    else {
      if ((oe === "Enter" || oe === " ") && re.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ge.has(oe)) {
        if (!e(m) && !ue()) Ee(de());
        else if (e(m) && (oe === "ArrowUp" || oe === "ArrowDown"))
          Ee(Wv(e(u), e(d), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) Ee(Yv(e(z).rows, e(d), oe));
        else if (oe === "Enter" || oe === " ")
          _(m, !e(m)), _(g, !0);
        else if (oe === "a") K(Ce.g, !0);
        else if (oe === "b") ae(Ce.g);
        else if (oe === "k") xe([[Ce, !0]]);
        else if ((oe === "x" || oe === "Delete") && re.shiftKey) K(Ce.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const De = e(o)[Ce.s];
          xe([[Ce, !De]]), De && e(m) && Ee(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !re.ctrlKey && oe.length === 1 && _(g, h, !0), re.preventDefault();
  }
  const ge = /* @__PURE__ */ new Set([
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
  function Te(re) {
    const oe = re.filter((Ce) => e(u)[Ce].k === "video").length;
    return Gl(re.length - oe, oe);
  }
  function de() {
    return e(z).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function ye(re) {
    const oe = e(N).get(re.g), Ce = oe.filter((gt) => e(o)[gt.s]), De = re.size < oe.length ? `${re.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? De : "Like one you have",
      twin: oe.length > 1 && oe.some((gt) => gt.twin) ? "and like one you have" : "",
      keeping: Ce.length < oe.length ? `keeping ${Ce.length ? pt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === wl(oe),
      all: Ce.length === oe.length,
      none: !Ce.length
    };
  }
  var Ve = Rg();
  Ct("keydown", vn, Xe), Ct("pagehide", vn, ne);
  var it = Ze(Ve);
  il(it, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(re) {
      _(O, re, !0);
    },
    children: (re, oe) => {
      var Ce = ua(), De = Ze(Ce);
      Mt(De, 17, () => e(B), ([gt, yt]) => gt, (gt, yt) => {
        var He = /* @__PURE__ */ q(() => rs(e(yt), 2));
        let Oe = () => e(He)[0], ut = () => e(He)[1];
        var mt = ua(), kt = Ze(mt);
        {
          var _t = (Z) => {
            var we = vg();
            let je;
            var $e = f(we), bt = v($e), wt = f(bt);
            C(
              (dt) => {
                je = Ge(we, 1, "menu", null, je, { on: e(c) === Oe() }), fe(we, "aria-pressed", e(c) === Oe()), L($e, `${Lo[Oe()].label ?? ""} `), L(wt, dt);
              },
              [() => pt(ut())]
            ), Q("click", we, () => X(Oe())), y(Z, we);
          };
          V(kt, (Z) => {
            (ut() || Oe() === "all" || Oe() === e(c)) && Z(_t);
          });
        }
        y(gt, mt);
      }), y(re, Ce);
    },
    $$slots: { default: !0 }
  });
  var Me = v(it, 2);
  let Se;
  var Ue = f(Me);
  let Ye;
  Mt(Ue, 21, () => e(F), (re) => re.top, (re, oe) => {
    var Ce = ua(), De = Ze(Ce);
    {
      var gt = (He) => {
        var Oe = bg();
        let ut;
        var mt = f(Oe);
        Mt(mt, 17, () => e(oe).panels, (_t) => _t.x, (_t, Z) => {
          var we = mg();
          let je, $e;
          var bt = f(we);
          {
            var wt = (dt) => {
              const At = /* @__PURE__ */ q(() => ye(e(Z)));
              var Le = pg(), ve = Ze(Le), Re = f(ve), Ke = f(Re), Ne = v(Re, 2);
              {
                var ft = (st) => {
                  var Rt = gn();
                  C((ht) => L(Rt, ht), [
                    () => [e(At).twin, e(At).keeping].filter(Boolean).join(", ")
                  ]), y(st, Rt);
                };
                V(Ne, (st) => {
                  e(Z).w > 480 && st(ft);
                });
              }
              var Et = v(ve, 2);
              {
                var lt = (st) => {
                  var Rt = gg(), ht = Ze(Rt), Je = v(ht, 2), et = v(Je, 2);
                  C(() => {
                    ht.disabled = e(At).best, Je.disabled = e(At).all, et.disabled = e(At).none;
                  }), Q("click", ht, () => ae(e(Z).g)), Q("click", Je, () => K(e(Z).g, !0)), Q("click", et, () => K(e(Z).g, !1)), y(st, Rt);
                };
                V(Et, (st) => {
                  e(At).several && st(lt);
                });
              }
              C(() => L(Ke, e(At).says)), y(dt, Le);
            };
            V(bt, (dt) => {
              e(Z).label && dt(wt);
            });
          }
          C(() => {
            je = Ge(we, 1, "panel svelte-1bn1j5r", null, je, { first: e(Z).label, last: e(Z).last }), $e = Wt(we, "", $e, {
              left: `${e(Z).x ?? ""}px`,
              width: `${e(Z).w ?? ""}px`,
              height: `${e(Z).h ?? ""}px`
            });
          }), y(_t, we);
        });
        var kt = v(mt, 2);
        Mt(kt, 17, () => e(oe).tiles, (_t) => _t.twin ? `twin ${_t.x}` : e(u)[_t.index].s, (_t, Z) => {
          var we = ua(), je = Ze(we);
          {
            var $e = (wt) => {
              var dt = _g();
              let At;
              var Le = f(dt);
              C(() => {
                At = Wt(dt, "", At, {
                  left: `${e(Z).x ?? ""}px`,
                  top: `${e(Z).y ?? ""}px`,
                  width: `${e(Z).w ?? ""}px`,
                  height: `${e(Z).h ?? ""}px`
                }), fe(Le, "src", `/t/${e(Z).twin.s ?? ""}.webp?now`);
              }), y(wt, dt);
            }, bt = (wt) => {
              const dt = /* @__PURE__ */ q(() => e(u)[e(Z).index]);
              {
                let At = /* @__PURE__ */ q(() => e(A).has(e(dt).s)), Le = /* @__PURE__ */ q(() => e(g) && e(d) === e(Z).index);
                Zv(wt, {
                  get shot() {
                    return e(dt);
                  },
                  get box() {
                    return e(Z);
                  },
                  get kept() {
                    return e(o)[e(dt).s];
                  },
                  get best() {
                    return e(At);
                  },
                  get focused() {
                    return e(Le);
                  },
                  onopen: () => U(e(Z).index),
                  onflip: () => xe([[e(dt), !e(o)[e(dt).s]]]),
                  onmenu: (ve) => {
                    ve.preventDefault(), _(d, e(Z).index, !0), _(p, { x: ve.clientX, y: ve.clientY, shot: e(dt) });
                  }
                });
              }
            };
            V(je, (wt) => {
              e(Z).twin ? wt($e) : wt(bt, -1);
            });
          }
          y(_t, we);
        }), C(() => ut = Wt(Oe, "", ut, {
          top: `${e(oe).top ?? ""}px`,
          height: `${e(oe).height ?? ""}px`
        })), y(He, Oe);
      }, yt = (He) => {
        var Oe = wg();
        let ut;
        var mt = f(Oe), kt = v(mt), _t = f(kt);
        C(
          (Z, we) => {
            ut = Wt(Oe, "", ut, { top: `${e(oe).top ?? ""}px` }), L(mt, `${Z ?? ""} `), L(_t, we);
          },
          [
            () => Ul(e(oe).day),
            () => Te(e(oe).indices)
          ]
        ), y(He, Oe);
      };
      V(De, (He) => {
        e(oe).tiles ? He(gt) : He(yt, -1);
      });
    }
    y(re, Ce);
  });
  var ct = v(Ue, 2);
  {
    var rt = (re) => {
      var oe = yg(), Ce = f(oe);
      C(() => L(Ce, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(re, oe);
    };
    V(ct, (re) => {
      e(l) && !e(u).length && re(rt);
    });
  }
  var Tt = v(Me, 2);
  {
    var Ie = (re) => {
      var oe = kg(), Ce = f(oe);
      {
        var De = (wt) => {
          var dt = xg(), At = f(dt);
          C(() => L(At, e(i) || a())), y(wt, dt);
        };
        V(Ce, (wt) => {
          (e(i) || a()) && wt(De);
        });
      }
      var gt = v(Ce, 2), yt = f(gt);
      let He;
      var Oe = v(f(yt)), ut = f(Oe), mt = v(Oe, 4);
      let kt;
      var _t = f(mt), Z = v(yt, 2), we = v(Z, 2), je = v(we, 2), $e = v(je, 2), bt = f($e);
      Tn(gt, (wt) => An?.(wt)), C(
        (wt, dt, At) => {
          He = Wt(yt, "", He, wt), L(ut, dt), kt = Ge(mt, 1, "svelte-1bn1j5r", null, kt, { some: e(I).discarding }), L(_t, At), je.disabled = !e(b).length, $e.disabled = !e(l), L(bt, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${pt(e(s).length).length ?? ""}ch` }),
          () => pt(e(I).keeping),
          () => pt(e(I).discarding)
        ]
      ), Q("click", Z, () => _(k, "cancel")), Q("click", we, () => _(k, "keys")), Q("click", je, W), Q("click", $e, () => _(k, "add")), y(re, oe);
    };
    V(Tt, (re) => {
      (e(l) || e(i)) && re(Ie);
    });
  }
  var Qe = v(Tt, 2);
  {
    var he = (re) => {
      {
        let oe = /* @__PURE__ */ q(() => me(e(p).shot));
        Si(re, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(oe);
          },
          onclose: () => _(p, null)
        });
      }
    };
    V(Qe, (re) => {
      e(p) && re(he);
    });
  }
  var be = v(Qe, 2);
  {
    var Ae = (re) => {
      const oe = /* @__PURE__ */ q(() => e(N).get(e(u)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ q(() => e(A).has(e(u)[e(d)].s));
        hg(re, {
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
            return e(Ce);
          },
          get group() {
            return e(oe);
          },
          ongo: (De) => Ee(e(d) + De),
          onflip: () => xe([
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
    V(be, (re) => {
      e(m) && e(u)[e(d)] && re(Ae);
    });
  }
  var Be = v(be, 2);
  {
    var nt = (re) => {
      {
        let oe = /* @__PURE__ */ q(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ q(() => e(E) ? `Add ${e(E)}` : "Finish");
        bl(re, {
          get title() {
            return e(oe);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => _(k, ""),
          onyes: async () => {
            _(k, ""), await $, t.onadd();
          },
          children: (De, gt) => {
            var yt = Sg(), He = f(yt);
            {
              var Oe = (we) => {
                var je = ic(), $e = f(je);
                C((bt) => L($e, `${bt ?? ""} will be copied into the library.`), [() => Zn(e(I).bytes)]), y(we, je);
              };
              V(He, (we) => {
                e(E) && we(Oe);
              });
            }
            var ut = v(He, 2);
            {
              var mt = (we) => {
                var je = ic(), $e = f(je);
                C((bt) => L($e, `The ${bt ?? ""} discarded will be remembered as turned down.`), [() => pt(e(I).discarding)]), y(we, je);
              };
              V(ut, (we) => {
                e(I).discarding && we(mt);
              });
            }
            var kt = v(ut, 2), _t = v(f(kt)), Z = f(_t);
            C(
              (we) => {
                fe(_t, "title", t.batch.source), L(Z, we);
              },
              [() => ol(t.batch.source)]
            ), y(De, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ot = (re) => {
      bl(re, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (oe, Ce) => {
          var De = Mg();
          y(oe, De);
        },
        $$slots: { default: !0 }
      });
    }, xt = (re) => {
      bl(re, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(k, ""),
        onyes: () => _(k, ""),
        children: (oe, Ce) => {
          var De = Ag(), gt = Ze(De);
          Mt(
            gt,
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
            ([yt, He]) => yt,
            (yt, He) => {
              var Oe = /* @__PURE__ */ q(() => rs(He, 2));
              let ut = () => e(Oe)[0], mt = () => e(Oe)[1];
              var kt = Tg(), _t = Ze(kt);
              Mt(_t, 20, () => ut().split(" "), (je) => je, (je, $e) => {
                var bt = Eg(), wt = f(bt);
                C(() => L(wt, $e)), y(je, bt);
              });
              var Z = v(_t, 2), we = f(Z);
              C(() => L(we, mt())), y(yt, kt);
            }
          ), y(oe, De);
        },
        $$slots: { default: !0 }
      });
    };
    V(Be, (re) => {
      e(k) === "add" ? re(nt) : e(k) === "cancel" ? re(ot, 1) : e(k) === "keys" && re(xt, 2);
    });
  }
  C(() => {
    Se = Wt(Me, "", Se, { "padding-top": `${e(O) + 30}px` }), Ye = Wt(Ue, "", Ye, { height: `${e(z).height ?? ""}px` });
  }), Oh("y", () => e(S), (re) => _(S, re, !0)), ed("innerHeight", (re) => _(R, re, !0)), Q("pointermove", Ue, _e), Lr(Ue, "clientWidth", (re) => _(x, re)), y(n, Ve), Dt();
}
jt(["click", "pointermove"]);
var zg = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Og = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Cg = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Lg = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Ng(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(void 0);
  async function u() {
    _(s, (await Ma.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const h = (await Ma.pick()).path;
      h && (_(r, h, !0), await Cr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      _(i, h.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function g(h) {
    _(l, h, !0), _(i, ""), await t.onscan(h), _(l, "");
  }
  ki(n, {
    title: "Where are the new photos?",
    children: (h, m) => {
      var k = Lg(), b = v(Ze(k), 2);
      Mt(
        b,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, B) => {
          var Y = zg(), G = v(f(Y), 2), j = f(G), ne = f(j), X = v(j, 2), $ = f(X), ie = v(G, 2), xe = f(ie);
          C(
            (W, K) => {
              Y.disabled = !!e(l), fe(Y, "title", e(B).path), L(ne, e(B).label || "Card"), L($, `${W ?? ""} · ${K ?? ""} on it`), L(xe, e(l) === e(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => ol(e(B).path, 40),
              () => Zn(e(B).used)
            ]
          ), Q("click", Y, () => g(e(B).path)), y(E, Y);
        },
        (E) => {
          var B = Og(), Y = f(B);
          C(() => L(Y, e(s) ? "Put a card in and it will show up here." : "")), y(E, B);
        }
      );
      var p = v(b, 2), x = v(f(p), 2), S = f(x);
      li(S);
      var R = v(S, 2), O = f(R), N = v(R, 2);
      let A;
      var z = f(N);
      Un(N, (E) => _(c, E), () => e(c));
      var F = v(p, 2);
      {
        var I = (E) => {
          var B = Cg(), Y = f(B);
          C(() => L(Y, e(i) || a())), y(E, B);
        };
        V(F, (E) => {
          (e(i) || a()) && E(I);
        });
      }
      C(
        (E, B) => {
          fe(S, "title", e(r)), R.disabled = e(o), L(O, e(o) ? "Choosing…" : "Choose…"), A = Ge(N, 1, "menu", null, A, E), N.disabled = B, L(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ct("submit", p, (E) => {
        E.preventDefault(), g(e(r));
      }), fo(S, () => e(r), (E) => _(r, E)), Q("click", R, d), y(h, k);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
var Ig = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Dg = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Fg = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), jg = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Bg = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Hg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), qg = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Yg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Wg = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ug = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Kg(n, t) {
  It(t, !0);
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
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? Zn(k) : pt(k), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ q(() => e(d) > 0.05 ? lv(e(l).left) : ""), h = /* @__PURE__ */ q(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), m = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    ki(n, {
      get title() {
        return e(k);
      },
      children: (b, p) => {
        var x = Ug(), S = Ze(x), R = f(S), O = v(S, 2);
        {
          var N = (A) => {
            var z = Wg(), F = Ze(z);
            uo(F, () => e(i), (W) => {
              var K = Ig();
              let ae;
              var U = f(K);
              let me;
              C(
                (Ee) => {
                  ae = Ge(K, 1, "track svelte-1p70u5a", null, ae, { unknown: t.running && !e(d) }), fe(K, "aria-label", a[e(o)[e(i)]]), fe(K, "aria-valuenow", Ee), me = Wt(U, "", me, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(W, K);
            });
            var I = v(F, 2), E = f(I), B = f(E), Y = v(E, 2), G = f(Y), j = v(I, 2);
            Mt(j, 22, () => e(o), (W) => W, (W, K, ae) => {
              var U = Fg();
              let me;
              var Ee = f(U), le = f(Ee);
              {
                var ue = (Xe) => {
                  var ge = Dg();
                  y(Xe, ge);
                };
                V(le, (Xe) => {
                  e(ae) < e(i) && Xe(ue);
                });
              }
              var _e = v(Ee);
              C(() => {
                fe(U, "aria-current", e(ae) === e(i) ? "step" : void 0), me = Ge(U, 1, "svelte-1p70u5a", null, me, {
                  done: e(ae) < e(i),
                  now: e(ae) === e(i),
                  still: !t.running
                }), L(_e, ` ${a[K] ?? ""}`);
              }), y(W, U);
            });
            var ne = v(j, 2);
            {
              var X = (W) => {
                var K = Bg(), ae = f(K), U = f(ae), me = f(U), Ee = v(U), le = f(Ee), ue = v(ae, 2);
                Mt(ue, 17, () => e(h), ([_e, Xe]) => _e, (_e, Xe) => {
                  var ge = /* @__PURE__ */ q(() => rs(e(Xe), 2));
                  let Te = () => e(ge)[0], de = () => e(ge)[1];
                  var ye = jg(), Ve = f(ye), it = f(Ve), Me = v(Ve), Se = f(Me);
                  C(
                    (Ue) => {
                      Ge(ye, 1, al(Te()), "svelte-1p70u5a"), L(it, Ue), L(Se, de());
                    },
                    [
                      () => t.batch?.files ? pt(t.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), y(_e, ye);
                }), C(
                  (_e, Xe) => {
                    L(me, _e), L(le, `found${Xe ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? pt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Zn(t.batch.bytes)}` : ""
                  ]
                ), y(W, K);
              };
              V(ne, (W) => {
                e(s) || W(X);
              });
            }
            var $ = v(ne, 2);
            {
              var ie = (W) => {
                var K = Hg(), ae = v(f(K), 2);
                Q("click", ae, function(...U) {
                  t.onstop?.apply(this, U);
                }), y(W, K);
              }, xe = (W) => {
                var K = Yg(), ae = f(K);
                let U;
                var me = f(ae), Ee = v(ae, 2);
                {
                  var le = (_e) => {
                    var Xe = qg();
                    Q("click", Xe, function(...ge) {
                      t.oncancel?.apply(this, ge);
                    }), y(_e, Xe);
                  };
                  V(Ee, (_e) => {
                    e(s) || _e(le);
                  });
                }
                var ue = v(Ee, 2);
                C(
                  (_e) => {
                    U = Ge(ae, 1, "svelte-1p70u5a", null, U, _e), L(me, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), Q("click", ue, function(..._e) {
                  t.oncontinue?.apply(this, _e);
                }), y(W, K);
              };
              V($, (W) => {
                t.running ? W(ie) : W(xe, -1);
              });
            }
            C(
              (W) => {
                L(B, `${W ?? ""} `), L(G, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(A, z);
          };
          V(O, (A) => {
            t.running !== "drop" && A(N);
          });
        }
        C(
          (A) => {
            fe(S, "title", t.batch?.source), L(R, `${A ?? ""} `);
          },
          [
            () => t.batch ? ol(t.batch.source, 72) : ""
          ]
        ), y(b, x);
      },
      $$slots: { default: !0 }
    });
  }
  Dt();
}
jt(["click"]);
var Gg = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Xg = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Vg = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Zg(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(Yt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(a, await Ma.status(), !0), _(r, "");
    } catch (b) {
      _(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (p) {
      await c(), _(r, p.message, !0);
    }
  }
  Pt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], p = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : p ?? "Add photos";
  }), bn(() => {
    let b = 0;
    const p = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(p, e(a)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(b);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = ua(), h = Ze(g);
  {
    var m = (b) => {
      {
        let p = /* @__PURE__ */ q(() => e(a).error || e(r));
        Pg(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Ma.add),
          oncancel: () => u(Ma.drop),
          get error() {
            return e(p);
          }
        });
      }
    }, k = (b) => {
      var p = Vg(), x = Ze(p);
      il(x, {});
      var S = v(x, 2), R = f(S);
      {
        var O = (I) => {
          var E = Gg(), B = f(E);
          C(() => L(B, e(r) || "Loading…")), y(I, E);
        }, N = (I) => {
          var E = Xg();
          y(I, E);
        }, A = (I) => {
          {
            let E = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Ng(I, {
              onscan: (B) => u(() => Ma.scan(B)),
              get error() {
                return e(E);
              }
            });
          }
        }, z = (I) => {
          Lv(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, F = (I) => {
          {
            let E = /* @__PURE__ */ q(() => e(i) === "start" ? null : e(l)), B = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Kg(I, {
              get batch() {
                return e(E);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(B);
              },
              onstop: () => u(Ma.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Ma.add() : Ma.scan()),
              oncancel: () => u(Ma.drop)
            });
          }
        };
        V(R, (I) => {
          e(a) === null ? I(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(A, 2) : e(i) === "done" && !e(a).running ? I(z, 3) : I(F, -1) : I(N, 1);
        });
      }
      y(b, p);
    };
    V(h, (b) => {
      e(i) === "review" && !e(a).running ? b(m) : b(k, -1);
    });
  }
  y(n, g), Dt();
}
class Jg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = ku(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Qg = /\(.+\)/, $g = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class ep extends Jg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Qg.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => $g.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => oh(s, "change", o)
    );
  }
}
const Ls = "G:\\photos", cc = [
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
      value: t ? `${Ls}\\${t}\\${n.key}` : `${Ls}\\${n.key}`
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
function vd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Ls.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ai(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function tp(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const uc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ko(n) {
  const { column: t, op: a, value: r } = n;
  if (t in uc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${uc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function np(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function gd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && np(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Mo = (n, t = Vt, a = Vt, r = Vt, s = Vt) => {
  var o = ap(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  C(
    (m, k) => {
      Ge(l, 1, al(t()), "svelte-1vgp6n7"), L(i, a()), L(d, m), L(h, k);
    },
    [
      () => r() === void 0 ? "…" : pt(r()),
      () => r() === void 0 ? "" : Zn(s())
    ]
  ), y(n, o);
};
var ap = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), rp = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function sp(n, t) {
  It(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var c = rp(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  Mo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = v(h, 2);
  Mo(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(u, 2), b = v(f(k), 2), p = f(b);
  let x;
  var S = f(p);
  Mo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = v(S, 2);
  Mo(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = v(p, 2), N = f(O), A = v(b, 2);
  let z;
  var F = f(A);
  {
    var I = (G) => {
      var j = gn("This can take half a minute.");
      y(G, j);
    }, E = (G) => {
      var j = gn("Rules changed since this count. Recounting can take half a minute.");
      y(G, j);
    }, B = (G) => {
      var j = gn();
      C(() => L(j, `Saved rules only, counted at ${s() ?? ""}.`)), y(G, j);
    }, Y = (G) => {
      var j = gn("Not counted yet.");
      y(G, j);
    };
    V(F, (G) => {
      e(i) ? G(I) : o() ? G(E, 1) : r() ? G(B, 2) : G(Y, -1);
    });
  }
  C(() => {
    d = Ge(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ge(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), O.disabled = e(i), L(N, e(i) ? "Counting…" : "Recount"), z = Ge(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), Q("click", O, function(...G) {
    t.onfiles?.apply(this, G);
  }), y(n, c), Dt();
}
jt(["click"]);
function pd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function op(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function lp(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function md(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let dc = "";
var ip = /* @__PURE__ */ M('<span class="badge"> </span>'), cp = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), up = /* @__PURE__ */ M('<button class="link">Name people</button>'), dp = /* @__PURE__ */ M('<button class="link">Clear</button>'), fp = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), hp = /* @__PURE__ */ M('<span class="n"> </span>'), vp = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), gp = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), pp = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), mp = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function _d(n, t) {
  It(t, !0);
  let a = se(t, "dimensions", 19, () => []), r = se(t, "filters", 19, () => ({})), s = se(t, "onfilter", 3, () => {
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
    const [N, A] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return N !== void 0 && A !== void 0 && N !== A;
  };
  let c = /* @__PURE__ */ J(Yt(dc)), u = /* @__PURE__ */ J("");
  const d = (O) => r()[O] ?? [], g = /* @__PURE__ */ q(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: N }) => !O && N.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ q(() => e(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ q(() => (e(g)?.options ?? []).filter((O) => e(h).every((N) => O.label.toLowerCase().includes(N))));
  function k(O) {
    _(c, dc = O, !0), _(u, "");
  }
  function b(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), _(u, ""));
  }
  var p = mp(), x = f(p);
  Mt(x, 23, a, (O) => O.name, (O, N, A, z) => {
    const F = /* @__PURE__ */ q(() => d(e(N).name).length);
    var I = cp();
    let E;
    var B = f(I), Y = f(B), G = v(B, 2);
    {
      var j = (ne) => {
        var X = ip(), $ = f(X);
        C(() => L($, e(F))), y(ne, X);
      };
      V(G, (ne) => {
        e(F) && ne(j);
      });
    }
    C(
      (ne) => {
        E = Ge(I, 1, "item kind svelte-19tg5h7", null, E, ne), fe(I, "aria-selected", e(N) === e(g)), fe(I, "data-current", e(N) === e(g)), L(Y, e(N).title);
      },
      [
        () => ({
          here: e(N) === e(g),
          starts: i(e(A))
        })
      ]
    ), Q("click", I, () => k(e(N).name)), y(O, I);
  });
  var S = v(x, 2);
  {
    var R = (O) => {
      var N = pp(), A = f(N), z = f(A), F = f(z), I = v(z, 2);
      {
        var E = ($) => {
          var ie = up();
          Q("click", ie, () => location.assign("/people")), y($, ie);
        };
        V(I, ($) => {
          e(g).name === "person" && !yn && $(E);
        });
      }
      var B = v(I, 2);
      {
        var Y = ($) => {
          var ie = dp();
          Q("click", ie, () => s()(e(g).name, [])), y($, ie);
        }, G = /* @__PURE__ */ q(() => d(e(g).name).length);
        V(B, ($) => {
          e(G) && $(Y);
        });
      }
      var j = v(A, 2);
      {
        var ne = ($) => {
          var ie = fp();
          C(() => fe(ie, "aria-label", `Search ${e(g).title ?? ""}`)), Q("keydown", ie, b), fo(ie, () => e(u), (xe) => _(u, xe)), y($, ie);
        };
        V(j, ($) => {
          e(g).options.length > o && $(ne);
        });
      }
      var X = v(j, 2);
      Mt(
        X,
        21,
        () => e(m),
        ($) => $.value,
        ($, ie) => {
          const xe = /* @__PURE__ */ q(() => op(e(g), r(), e(ie).value));
          var W = vp();
          let K;
          var ae = f(W), U = v(ae, 2), me = f(U), Ee = v(U, 2);
          {
            var le = (ue) => {
              var _e = hp(), Xe = f(_e);
              C((ge) => L(Xe, ge), [() => pt(e(ie).count)]), y(ue, _e);
            };
            V(Ee, (ue) => {
              e(ie).count !== null && ue(le);
            });
          }
          C(() => {
            K = Ge(W, 1, "item", null, K, { on: e(xe) }), fe(W, "role", e(g).one ? "radio" : "checkbox"), fe(W, "aria-checked", e(xe)), fe(W, "title", e(ie).label), Ge(ae, 1, al(e(g).one ? "tickmark" : "box")), L(me, e(ie).label);
          }), Q("click", W, () => s()(e(g).name, lp(e(g), r(), e(ie).value))), y($, W);
        },
        ($) => {
          var ie = gp(), xe = f(ie);
          C((W) => L(xe, W), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y($, ie);
        }
      ), C(() => {
        fe(N, "aria-label", e(g).title), L(F, e(g).title), fe(X, "role", e(g).one ? "radiogroup" : null), fe(X, "aria-label", e(g).one ? e(g).title : null);
      }), y(O, N);
    };
    V(S, (O) => {
      e(g) && O(R);
    });
  }
  y(n, p), Dt();
}
jt(["click", "keydown"]);
const bd = "photolib.mix";
function _p(n, t) {
  return n[t.name] ?? t.start;
}
function bp(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function wd(n) {
  return Object.keys(n).length > 0;
}
function fc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function hc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function wp(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function yp() {
  try {
    const n = JSON.parse(localStorage.getItem(bd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function xp(n) {
  try {
    localStorage.setItem(bd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var kp = /* @__PURE__ */ M('<button class="link">Reset</button>'), Sp = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Mp = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Ep = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function yd(n, t) {
  It(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ J(Yt({ ...r() }));
  const l = ad((x) => s()(x), 220);
  Nh(() => l.now(Fi(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((x) => x.sliders));
  function c(x, S) {
    _(o, bp(e(o), x, S), !0), l(Fi(e(o)));
  }
  function u(x) {
    _(o, x, !0), l.now(x);
  }
  var d = Ep(), g = f(d), h = v(f(g), 2), m = v(h, 2);
  {
    var k = (x) => {
      var S = kp();
      Q("click", S, () => u({})), y(x, S);
    }, b = /* @__PURE__ */ q(() => wd(e(o)));
    V(m, (x) => {
      e(b) && x(k);
    });
  }
  var p = v(g, 2);
  Mt(p, 21, a, (x) => x.title, (x, S) => {
    var R = Mp(), O = f(R), N = f(O), A = v(O, 2);
    Mt(A, 17, () => e(S).sliders, (z) => z.name, (z, F) => {
      const I = /* @__PURE__ */ q(() => _p(e(o), e(F)));
      var E = Sp();
      let B;
      var Y = f(E), G = f(Y), j = v(Y, 2);
      let ne;
      var X = f(j);
      C(
        ($) => {
          fe(E, "title", e(F).about), B = Ge(E, 1, "svelte-1t49skv", null, B, { moved: e(F).name in e(o) }), L(G, e(F).label), ne = Wt(j, "", ne, { "--at": (e(I) + 100) / 200 }), dr(X, e(I)), fe(X, "aria-label", e(F).label), fe(X, "aria-valuetext", $);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), Q("input", X, ($) => c(e(F), $.currentTarget.valueAsNumber)), Q("dblclick", X, () => c(e(F), e(F).start)), y(z, E);
    }), C(() => L(N, e(S).title)), y(x, R);
  }), Q("click", h, () => u(wp(e(i)))), y(n, d), Dt();
}
jt(["click", "input", "dblclick"]);
var Tp = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Vs(n, t) {
  It(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  bn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Tp();
  let o;
  var l = f(s);
  wo(l, () => t.children), Un(s, (i) => _(r, i), () => e(r)), Tn(s, (i) => An?.(i)), C(() => {
    fe(s, "aria-label", t.label), o = Wt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    ll?.apply(this, i);
  }), wa(1, s, () => Uo, () => ({ duration: 180 })), wa(2, s, () => Uo, () => ({ duration: 110 })), y(n, s), Dt();
}
jt(["keydown"]);
var Ap = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Rp = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Pp = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), zp = /* @__PURE__ */ M("<!> <!>", 1), Op = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Cp = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function xd(n, t) {
  It(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ J(null);
  function u(R) {
    const O = { ...t.stacking, ...R };
    r().photos > 0 ? _(c, O, !0) : o()(O);
  }
  function d(R) {
    R !== e(i) && u({ level: R === a().default ? null : R });
  }
  var g = Cp(), h = f(g), m = v(f(h), 2);
  let k;
  var b = v(h, 2);
  {
    var p = (R) => {
      var O = zp(), N = Ze(O);
      {
        var A = (I) => {
          var E = Rp(), B = v(f(E), 2);
          Mt(B, 21, () => e(l), (j) => j.value, (j, ne) => {
            var X = Ap();
            let $;
            var ie = f(X);
            C(() => {
              $ = Ge(X, 1, "segment", null, $, { on: e(ne).value === e(i) }), fe(X, "aria-checked", e(ne).value === e(i)), L(ie, e(ne).label);
            }), Q("click", X, () => d(e(ne).value)), y(j, X);
          });
          var Y = v(B, 2), G = f(Y);
          C((j) => L(G, j), [
            () => e(l).find((j) => j.value === e(i))?.hint ?? ""
          ]), y(I, E);
        };
        V(N, (I) => {
          e(l).length && I(A);
        });
      }
      var z = v(N, 2);
      {
        var F = (I) => {
          var E = Pp();
          y(I, E);
        };
        V(z, (I) => {
          s() && I(F);
        });
      }
      y(R, O);
    };
    V(b, (R) => {
      t.stacking.on && R(p);
    });
  }
  var x = v(b, 2);
  {
    var S = (R) => {
      var O = Op(), N = f(O), A = f(N), z = v(N, 2), F = f(z), I = v(F, 2);
      C(
        (E) => L(A, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => pt(r().photos)]
      ), Q("click", F, () => _(c, null)), Q("click", I, () => {
        const E = e(c);
        _(c, null), o()(E);
      }), y(R, O);
    };
    V(x, (R) => {
      e(c) && R(S);
    });
  }
  C(() => {
    fe(h, "aria-checked", t.stacking.on), k = Ge(m, 1, "switch", null, k, { on: t.stacking.on });
  }), Q("click", h, () => u({ on: !t.stacking.on })), y(n, g), Dt();
}
jt(["click"]);
var Lp = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><img alt="" draggable="false" class="svelte-ii3ogz"/> <span class="name"> </span> <span class="n"> </span></button>'), Np = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function kd(n, t) {
  It(t, !0);
  let a = se(t, "disabled", 3, !1);
  var r = Np(), s = v(f(r), 2);
  Mt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = Lp(), c = f(i), u = v(c, 2), d = f(u), g = v(u, 2), h = f(g);
    C(
      (m) => {
        i.disabled = a(), fe(c, "src", `/f/${e(l).face ?? ""}`), L(d, `Not ${e(l).name ?? ""}`), L(h, `${m ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => pt(e(l).photos)]
    ), Q("click", i, () => t.onnot(e(l))), y(o, i);
  }), y(n, r), Dt();
}
jt(["click"]);
var Ip = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function Dp(n, t) {
  It(t, !0);
  let a = se(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ q(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  bn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = Ip();
  let i;
  var c = f(l);
  kd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Un(l, (u) => _(s, u), () => e(s)), Tn(l, (u) => An?.(u)), C(() => i = Wt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), Q("keydown", l, function(...u) {
    ll?.apply(this, u);
  }), wa(1, l, () => Cs, () => ({ duration: 160 })), wa(2, l, () => Cs, () => ({ duration: 100 })), y(n, l), Dt();
}
jt(["keydown"]);
const On = 4, js = 220, Sd = 380, Go = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, vc = 384, Fp = 0.9;
function jp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= vc ? !1 : Math.max(t, a) * r >= vc * Fp;
}
const Bp = 3;
function Md(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Go[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function cl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Ri = 28, Ql = 34, Hp = 24, Xo = 28, Ed = 14, gc = 6, qp = 2, Yp = 0.375, Wp = 0.95, Up = 2e-3, Kp = 0.01, Gp = 0.12, Xp = 960, Vp = 0.02, Zp = 800, Jp = 640, Qp = 1.5, $p = 3, e1 = [1, 0.9, 0.8, 0.7], Td = 76, pc = 48, Yn = (n) => n.t ?? 0;
function $l(n, t, a) {
  return t === 0 || Yn(n[t]) !== Yn(n[t - 1]) ? !0 : Nr(n, t, a) !== Nr(n, t - 1, a);
}
const Pi = 8;
function Nr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Pi && s < n.length && Yn(n[s]) === Yn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const mc = 2 ** 20;
function t1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Yn(n[t]) !== Yn(n[t - 1]);
  let d = s && t > 0 && !u ? Nr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const m = Math.round(cl(n[h]) * mc) / mc, k = s ? Nr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + m, i[h - t + 1] = i[h - t] + m * Md(r, n[h]), c[h - t + 1] = c[h - t] + (k === d ? 0 : 1), d = k;
  }
  const g = (h, m) => c[m - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, m) => l[m - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: g,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => g(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, m) {
      const k = g(h + 1, m), b = o ? (Xo + On) * g(h, m) + Ed * k : (Ri - On) * k;
      return (a - On * (m - h - 1) - b + i[m - t] - i[h - t]) / (l[m - t] - l[h - t]);
    }
  };
}
function n1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, p; b < t; b = p) {
    for (p = b + 1; p < t && !l(p); ) p++;
    (s || !l(b) || o(b, p) < a * Wp) && u.fill(1, b - n, p - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), m = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const p = b === t ? r : l(b), x = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== x || x && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const R = o(S, b);
      let O = Math.log(R / a) ** 2;
      if (R < a && O >= g[b - n]) break;
      let N = 0;
      if (R > a) {
        const z = Up + (p ? Kp : Gp) * (1 - a / R);
        b === t && !r ? O = 0 : !s && z < O && ([O, N] = [z, 1]);
      }
      s && !l(S) && i(S + 1, b) && (O += Vp);
      const A = g[S - n] + O;
      A < g[b - n] && (g[b - n] = A, h[b - n] = S, m[b - n] = N);
    }
  }
  const k = [];
  for (let b = t; b > n; b = k[0].from) {
    const p = h[b - n];
    k.unshift({ from: p, to: b, height: o(p, b), short: m[b - n] === 1 });
  }
  return k;
}
function a1(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Pi, d = t1(n, t, a, o, l, i), g = a <= Jp && c >= Sd, h = g ? a * Qp : c / (1 + Yp * c / a), m = g ? a * $p : Zp, k = a <= Xp;
  let b = t, p = t;
  for (; b < u; ) {
    for (; p < u && d.wide(b, p) * h < a * gc; ) p++;
    const x = d.wide(b, p) * h < a * gc;
    if (x && !r) break;
    const S = n1(b, p, h, x, k, d);
    x || (S.length = Math.max(1, S.length - qp));
    for (const R of S) {
      const O = R.short || R.height > m;
      s(R.from, R.to, Math.round(O ? h : R.height), O), b = R.to;
    }
  }
  return b;
}
function No(n, t, a, r, s, o, l = null, i = !1, c = js) {
  for (; ; ) {
    const u = a < t.length ? Yn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Yn(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = r1(n, h, a, r, g || s, o, l, i, c * e1[u]), !g) return a;
  }
}
function r1(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + On : 0;
  return a1(t, a, r, s, (h, m, k, b = !1) => {
    const p = [];
    for (let O = h; l && O < m; O++) {
      if (!$l(t, O, l)) continue;
      const N = Nr(t, O, l), z = O === 0 || Yn(t[O]) !== Yn(t[O - 1]) ? void 0 : Nr(t, O - 1, l);
      p.push({ at: O, day: N, month: z === void 0 || N?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const x = Yn(t[h]), S = x > 0 && (h === 0 || Yn(t[h - 1]) !== x), R = (p.length && !i ? Ql + (h > 0 && !S ? Hp : 0) : 0) + (S ? Td : 0);
    n.push({ top: d + R, height: k, from: h, to: m, lead: R, loose: b, days: p, beside: i, part: S ? x : 0 }), d += R + k + On;
  }, o, l, i, c);
}
function gr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Xo + On + (l > n.from ? Ed : 0) : l > n.from && (o += Ri - On));
    const i = Md(r, t[l]), c = Math.round(cl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + On;
  }
  return s;
}
function yl(n, t, a, r) {
  const s = s1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Td - pc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: pc }, ...s];
}
function s1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = gr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - On - Xo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Xo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Ri / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - Ql, height: Ql };
  });
}
function o1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function ao(n, t) {
  return Go[n] ? o1(t, Go[n].steps.length) : [];
}
function zi(n, t, a, r) {
  const { steps: s, lean: o } = Go[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + Bp * (u + 1) / t) };
  });
}
function xl(n, t, a, r, s) {
  const o = Kn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of gr(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Kn(n, t, a) {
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
const Ns = [95, 125, 165, js, 290, Sd], Oi = Ns.flatMap((n, t) => t ? [Math.round(Math.sqrt(Ns[t - 1] * n)), n] : [n]);
function Ms(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Oi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const vo = Ns[0], Ci = Ns[Ns.length - 1], Ad = "photos.zoom";
function lo(n, t, a = Ns) {
  const r = Ms(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Rd(n) {
  return 100 * Math.log(n / vo) / Math.log(Ci / vo);
}
function Pd(n) {
  return Math.round(vo * (Ci / vo) ** (n / 100));
}
function l1() {
  const n = Number(localStorage.getItem(Ad));
  return n >= vo && n <= Ci ? n : js;
}
function i1(n) {
  return localStorage.setItem(Ad, String(n)), n;
}
var c1 = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), u1 = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function _c(n, t) {
  It(t, !0);
  const a = (g, h = Vt, m = Vt, k = Vt, b = Vt, p = Vt, x = Vt, S = Vt, R = Vt) => {
    const O = /* @__PURE__ */ q(() => lo(t.size, h()));
    var N = c1(), A = f(N), z = f(A);
    C(() => {
      fe(N, "title", k()), fe(N, "aria-label", m()), fe(N, "aria-disabled", e(O) === null), fe(z, "x", b()), fe(z, "y", p()), fe(z, "width", x()), fe(z, "height", S()), fe(z, "rx", R());
    }), Q("click", N, () => e(O) !== null && t.onzoom(e(O))), y(g, N);
  }, r = /* @__PURE__ */ q(() => Rd(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const m = lo(t.size, h, Oi);
    m !== null && t.onzoom(m);
  }
  var o = u1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), C(
    (g) => {
      c = Wt(i, "", c, { "--at": e(r) / 100 }), fe(u, "aria-valuetext", `${g ?? ""} pixels tall`), dr(u, e(r));
    },
    [() => Ms(t.size)]
  ), Q("keydown", u, s), Q("input", u, (g) => t.onzoom(Pd(g.currentTarget.valueAsNumber))), y(n, o), Dt();
}
jt(["click", "keydown", "input"]);
var d1 = /* @__PURE__ */ M('<span class="badge"> </span>'), f1 = /* @__PURE__ */ M("Filters<!>", 1), h1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), v1 = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), g1 = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), p1 = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), m1 = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), _1 = /* @__PURE__ */ M("<div><!> <!></div>"), b1 = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), w1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), y1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), x1 = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), k1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), S1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Sign out</span></button>'), M1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), E1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), T1 = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), A1 = /* @__PURE__ */ M("<button>Stack these</button>"), R1 = /* @__PURE__ */ M('<button class="menu go"> </button>'), P1 = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), z1 = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), O1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), C1 = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), L1 = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), N1 = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), I1 = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function D1(n, t) {
  It(t, !0);
  const a = (Le, ve = Vt, Re) => {
    let Ke = /* @__PURE__ */ po(() => si(Re?.(), !1));
    var Ne = h1();
    let ft;
    var Et = f(Ne);
    {
      var lt = (Je) => {
        var et = gn();
        C(() => L(et, e(Xe))), y(Je, et);
      }, st = (Je) => {
        var et = gn("Style");
        y(Je, et);
      }, Rt = (Je) => {
        var et = f1(), Lt = v(Ze(et));
        {
          var Ut = (Ft) => {
            var ln = d1(), un = f(ln);
            C(() => L(un, e(ge))), y(Ft, ln);
          };
          V(Lt, (Ft) => {
            e(ge) && Ft(Ut);
          });
        }
        y(Je, et);
      }, ht = (Je) => {
        var et = gn();
        C(() => L(et, i().on ? "Stacks" : "Stacks off")), y(Je, et);
      };
      V(Et, (Je) => {
        ve() === "sort" ? Je(lt) : ve() === "mix" ? Je(st, 1) : ve() === "filters" ? Je(Rt, 2) : Je(ht, -1);
      });
    }
    C(() => {
      ft = Ge(Ne, 1, "menu svelte-zne36e", null, ft, { open: e(K) === ve(), on: e(Ke) }), fe(Ne, "aria-expanded", e(K) === ve());
    }), Q("click", Ne, (Je) => Ue(ve(), Je)), y(Le, Ne);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), u = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), g = se(t, "loading", 3, !1), h = se(t, "day", 3, null), m = se(t, "selecting", 3, !1), k = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = se(t, "onfilter", 3, () => {
  }), p = se(t, "onsort", 3, () => {
  }), x = se(t, "mixes", 3, null), S = se(t, "mix", 19, () => ({})), R = se(t, "onmix", 3, () => {
  }), O = se(t, "ondates", 3, () => {
  }), N = se(t, "onstack", 3, () => {
  }), A = se(t, "onzoom", 3, () => {
  }), z = se(t, "onclear", 3, () => {
  }), F = se(t, "onday", 3, () => {
  }), I = se(t, "onleaveday", 3, () => {
  }), E = se(t, "onselecting", 3, () => {
  }), B = se(t, "oncopy", 3, () => {
  }), Y = se(t, "ondeselect", 3, () => {
  }), G = se(t, "onstackthese", 3, null), j = se(t, "ontakeout", 3, null), ne = se(t, "seeingOut", 3, !1), X = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = se(t, "onnot", 3, () => {
  }), ie = se(t, "fixing", 3, !1), xe = se(t, "ontriage", 3, () => {
  }), W = se(t, "onsignout", 3, null), K = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ae = /* @__PURE__ */ J(null), U = /* @__PURE__ */ J(0), me = /* @__PURE__ */ J(null);
  const Ee = /* @__PURE__ */ q(() => u() ?? c()), le = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), ue = /* @__PURE__ */ q(() => pd(r(), s())), _e = /* @__PURE__ */ q(() => r()?.sorts ?? []), Xe = /* @__PURE__ */ q(() => e(_e).find((Le) => Le.value === o())?.label ?? o()), ge = /* @__PURE__ */ q(() => Object.values(s()).reduce((Le, ve) => Le + ve.length, 0)), Te = /* @__PURE__ */ q(() => md(e(ue), s()));
  function de(Le) {
    b()(Le.dimension, s()[Le.dimension].filter((ve) => ve !== Le.value));
  }
  let ye = /* @__PURE__ */ J(!1);
  const Ve = /* @__PURE__ */ q(() => e(K) === "filters" ? e(ye) : e(Te).length > 0), it = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Me = /* @__PURE__ */ q(() => Math.min(it[e(K)] ?? 0, e(U))), Se = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(me)?.offsetLeft ?? 0) - 13, e(U) - e(Me))));
  function Ue(Le, ve) {
    _(me, ve.currentTarget, !0), _(ye, e(Te).length > 0), _(K, e(K) === Le ? "" : Le, !0);
  }
  function Ye() {
    _(K, ""), e(me)?.focus({ preventScroll: !0 });
  }
  function ct(Le) {
    Le.key === "Escape" && e(K) && Ye();
  }
  let rt = /* @__PURE__ */ J(
    0
    // of the button the list of who is selected stands over
  );
  function Tt(Le) {
    const { left: ve, width: Re } = Le.currentTarget.getBoundingClientRect();
    _(rt, ve + Re / 2), Ue("who", Le);
  }
  function Ie(Le) {
    _(K, ""), $()(Le);
  }
  function Qe(Le) {
    e(K) && !Le.target.closest(".popover, [aria-haspopup]") && _(K, "");
  }
  function he(Le) {
    e(K) && !Le.target.closest(".popover, [aria-haspopup]") && _(K, "");
  }
  Pt(() => {
    h()?.day, _(K, "");
  }), bn(() => {
    const Le = new ResizeObserver(([ve]) => {
      const Re = Math.round(ve.borderBoxSize?.[0]?.blockSize ?? ve.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Re + "px");
    });
    return Le.observe(e(ae)), () => {
      Le.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var be = I1();
  Ct("keydown", vn, ct), Ct("pointerdown", vn, Qe), Ct("focusin", vn, he);
  var Ae = Ze(be), Be = f(Ae), nt = f(Be);
  let ot;
  var xt = f(nt), re = f(xt), oe = f(re), Ce = v(re, 2), De = f(Ce), gt = v(Ce, 2);
  {
    var yt = (Le) => {
      var ve = v1(), Re = v(Ze(ve), 2), Ke = f(Re), Ne = v(Re, 2), ft = f(Ne);
      C(
        (Et) => {
          L(Ke, Et), L(ft, e(le) === 1 ? "stack" : "stacks");
        },
        [() => pt(e(le))]
      ), y(Le, ve);
    };
    V(gt, (Le) => {
      e(le) && Le(yt);
    });
  }
  Tn(nt, (Le) => An?.(Le));
  var He = v(Be, 2), Oe = f(He);
  let ut;
  var mt = f(Oe);
  {
    var kt = (Le) => {
      var ve = g1(), Re = Ze(ve), Ke = f(Re), Ne = v(Re, 2), ft = f(Ne), Et = v(ft, 2), lt = f(Et), st = v(Et, 2), Rt = v(Ne, 2), ht = f(Rt);
      a(ht, () => "stacks", () => !i().on);
      var Je = v(ht, 2);
      _c(Je, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var et = v(Je, 2);
      Jl(et, {}), C(
        (Lt, Ut, Ft) => {
          fe(ft, "title", Lt), ft.disabled = !h().previous, L(lt, Ut), fe(st, "title", Ft), st.disabled = !h().next;
        },
        [
          () => h().previous ? vr(h().previous) : "No earlier photos",
          () => vr(h().day),
          () => h().next ? vr(h().next) : "No later photos"
        ]
      ), Q("click", Ke, () => I()()), Q("click", ft, () => F()(h().previous)), Q("click", st, () => F()(h().next)), y(Le, ve);
    }, _t = (Le) => {
      var ve = b1(), Re = Ze(ve), Ke = f(Re);
      a(Ke, () => "sort");
      var Ne = v(Ke, 2);
      {
        var ft = (un) => {
          {
            let Zt = /* @__PURE__ */ q(() => wd(S()));
            a(un, () => "mix", () => e(Zt));
          }
        };
        V(Ne, (un) => {
          x() && un(ft);
        });
      }
      var Et = v(Ne, 2);
      a(Et, () => "filters", () => e(ge) > 0);
      var lt = v(Et, 2);
      a(lt, () => "stacks", () => !i().on);
      var st = v(lt, 2);
      let Rt;
      var ht = v(st, 2);
      {
        var Je = (un) => {
          var Zt = _1();
          let dn;
          var Rn = f(Zt);
          Mt(Rn, 17, () => e(Te), (xn) => xn.dimension + " " + xn.value, (xn, fn) => {
            var Pn = p1(), Ba = f(Pn), sn = f(Ba);
            C(() => {
              fe(Pn, "title", `${e(fn).title ?? ""}: ${e(fn).label ?? ""}`), fe(Pn, "aria-label", `Remove ${e(fn).title ?? ""}: ${e(fn).label ?? ""}`), L(sn, e(fn).label);
            }), Q("click", Pn, () => de(e(fn))), y(xn, Pn);
          });
          var fa = v(Rn, 2);
          {
            var aa = (xn) => {
              var fn = m1();
              Q("click", fn, () => z()()), y(xn, fn);
            };
            V(fa, (xn) => {
              e(Te).length > 1 && xn(aa);
            });
          }
          C(() => dn = Ge(Zt, 1, "chips svelte-zne36e", null, dn, { waiting: !e(Ve) })), y(un, Zt);
        };
        V(ht, (un) => {
          (e(Te).length || e(Ve)) && un(Je);
        });
      }
      var et = v(Re, 2), Lt = f(et);
      _c(Lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var Ut = v(Lt, 2);
      Jl(Ut, {});
      var Ft = v(Ut, 2);
      let ln;
      C(() => {
        Rt = Ge(st, 1, "menu svelte-zne36e", null, Rt, { on: m() }), fe(st, "aria-checked", m()), ln = Ge(Ft, 1, "menu round svelte-zne36e", null, ln, { open: e(K) === "more" }), fe(Ft, "aria-expanded", e(K) === "more");
      }), Q("click", st, () => E()(!m())), Q("click", Ft, (un) => Ue("more", un)), y(Le, ve);
    };
    V(mt, (Le) => {
      h() ? Le(kt) : Le(_t, -1);
    });
  }
  Tn(Oe, (Le) => An?.(Le));
  var Z = v(Oe, 2);
  {
    var we = (Le) => {
      Vs(Le, {
        label: "Sort",
        get left() {
          return e(Se);
        },
        get width() {
          return e(Me);
        },
        children: (ve, Re) => {
          var Ke = k1(), Ne = Ze(Ke);
          Mt(Ne, 23, () => e(_e), (lt) => lt.value, (lt, st, Rt) => {
            var ht = w1();
            let Je;
            var et = f(ht), Lt = f(et);
            C(() => {
              Je = Ge(ht, 1, "item svelte-zne36e", null, Je, {
                pair: e(Rt) > 0 && e(Rt) % 2 === 0,
                on: e(st).value === o()
              }), fe(ht, "aria-checked", e(st).value === o()), fe(ht, "data-current", e(st).value === o()), L(Lt, e(st).label);
            }), Q("click", ht, () => {
              p()(e(st).value), Ye();
            }), y(lt, ht);
          });
          var ft = v(Ne, 2);
          {
            var Et = (lt) => {
              var st = x1(), Rt = v(f(st), 2);
              Mt(Rt, 21, () => yi, (ht) => ht.value, (ht, Je) => {
                var et = y1();
                let Lt;
                var Ut = f(et);
                C(() => {
                  Lt = Ge(et, 1, "segment", null, Lt, { on: e(Je).value === l() }), fe(et, "aria-checked", e(Je).value === l()), L(Ut, e(Je).label);
                }), Q("click", et, () => O()(e(Je).value)), y(ht, et);
              }), y(lt, st);
            };
            V(ft, (lt) => {
              l() !== null && lt(Et);
            });
          }
          y(ve, Ke);
        },
        $$slots: { default: !0 }
      });
    }, je = (Le) => {
      Vs(Le, {
        label: "Style",
        get left() {
          return e(Se);
        },
        get width() {
          return e(Me);
        },
        children: (ve, Re) => {
          yd(ve, {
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
    }, $e = (Le) => {
      Vs(Le, {
        label: "Filters",
        get left() {
          return e(Se);
        },
        get width() {
          return e(Me);
        },
        children: (ve, Re) => {
          _d(ve, {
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
    }, bt = (Le) => {
      Vs(Le, {
        label: "Stacks",
        get left() {
          return e(Se);
        },
        get width() {
          return e(Me);
        },
        children: (ve, Re) => {
          {
            let Ke = /* @__PURE__ */ q(() => r()?.stacking), Ne = /* @__PURE__ */ q(() => !g() && c() !== null && c() === u());
            xd(ve, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Ke);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(Ne);
              },
              get onstack() {
                return N();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, wt = (Le) => {
      Vs(Le, {
        label: "More",
        get left() {
          return e(Se);
        },
        get width() {
          return e(Me);
        },
        children: (ve, Re) => {
          var Ke = E1(), Ne = f(Ke);
          {
            var ft = (lt) => {
              var st = S1();
              Q("click", st, () => W()()), y(lt, st);
            }, Et = (lt) => {
              var st = M1(), Rt = Ze(st), ht = v(Rt, 2), Je = v(ht, 2), et = v(Je, 2);
              Q("click", Rt, () => location.assign("/add")), Q("click", ht, () => location.assign("/people")), Q("click", Je, () => xe()()), Q("click", et, () => location.assign("/out")), y(lt, st);
            };
            V(Ne, (lt) => {
              W() ? lt(ft) : lt(Et, -1);
            });
          }
          y(ve, Ke);
        },
        $$slots: { default: !0 }
      });
    };
    V(Z, (Le) => {
      e(K) === "sort" ? Le(we) : e(K) === "mix" && x() ? Le(je, 1) : e(K) === "filters" ? Le($e, 2) : e(K) === "stacks" ? Le(bt, 3) : e(K) === "more" && Le(wt, 4);
    });
  }
  Un(Ae, (Le) => _(ae, Le), () => e(ae));
  var dt = v(Ae, 2);
  {
    var At = (Le) => {
      var ve = N1(), Re = Ze(ve), Ke = f(Re);
      {
        var Ne = (st) => {
          var Rt = C1(), ht = Ze(Rt), Je = f(ht), et = f(Je), Lt = v(Je, 2), Ut = f(Lt), Ft = v(Lt, 2);
          {
            var ln = (sn) => {
              var Kt = T1(), Jt = v(Ze(Kt), 2), Jn = f(Jt), Qn = v(Jt, 2), pn = f(Qn);
              C(
                (ra) => {
                  L(Jn, ra), L(pn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => pt(k().stacks)]
              ), y(sn, Kt);
            };
            V(Ft, (sn) => {
              k().stacks && sn(ln);
            });
          }
          var un = v(ht, 2);
          {
            var Zt = (sn) => {
              var Kt = A1();
              let Jt;
              C(() => {
                Jt = Ge(Kt, 1, "menu", null, Jt, { go: !X().theirs }), Kt.disabled = ie();
              }), Q("click", Kt, () => G()()), y(sn, Kt);
            };
            V(un, (sn) => {
              G() && sn(Zt);
            });
          }
          var dn = v(un, 2);
          {
            var Rn = (sn) => {
              var Kt = R1(), Jt = f(Kt);
              C(() => {
                Kt.disabled = ie(), L(Jt, ne() ? "Put back" : "Take out");
              }), Q("click", Kt, () => j()()), y(sn, Kt);
            };
            V(dn, (sn) => {
              j() && sn(Rn);
            });
          }
          var fa = v(dn, 2);
          {
            var aa = (sn) => {
              const Kt = /* @__PURE__ */ q(() => {
                const { name: Cn, photos: Fe } = X().one;
                return { name: Cn, photos: Fe };
              });
              var Jt = z1();
              let Jn;
              var Qn = f(Jt), pn = f(Qn), ra = v(Qn, 2);
              {
                var er = (Cn) => {
                  var Fe = P1(), ha = f(Fe);
                  C((Ir) => L(ha, `in ${Ir ?? ""}`), [() => pt(e(Kt).photos)]), y(Cn, Fe);
                };
                V(ra, (Cn) => {
                  e(Kt).photos < k().photos && Cn(er);
                });
              }
              C(
                (Cn) => {
                  Jn = Ge(Jt, 1, "menu not svelte-zne36e", null, Jn, { go: X().theirs }), Jt.disabled = ie(), fe(Jt, "title", `${e(Kt).name ?? ""} is not in ${Cn ?? ""}`), L(pn, `Not ${e(Kt).name ?? ""}`);
                },
                [
                  () => e(Kt).photos === 1 ? "this photo" : `these ${pt(e(Kt).photos)} photos`
                ]
              ), Q("click", Jt, () => Ie(X().one)), y(sn, Jt);
            };
            V(fa, (sn) => {
              X().one && sn(aa);
            });
          }
          var xn = v(fa, 2);
          {
            var fn = (sn) => {
              var Kt = O1();
              let Jt;
              var Jn = f(Kt);
              {
                var Qn = (pn) => {
                  var ra = gn("Wrong person");
                  y(pn, ra);
                };
                V(Jn, (pn) => {
                  X().one || pn(Qn);
                });
              }
              C(() => {
                Jt = Ge(Kt, 1, "menu svelte-zne36e", null, Jt, { round: X().one, open: e(K) === "who" }), Kt.disabled = ie(), fe(Kt, "aria-label", X().one ? "Somebody else who is not in these" : null), fe(Kt, "aria-expanded", e(K) === "who");
              }), Q("click", Kt, Tt), y(sn, Kt);
            };
            V(xn, (sn) => {
              X().all.length > 1 && sn(fn);
            });
          }
          var Pn = v(xn, 2), Ba = v(Pn, 2);
          C(
            (sn) => {
              L(et, sn), L(Ut, k().photos === 1 ? "photo" : "photos");
            },
            [() => pt(k().photos)]
          ), Q("click", Pn, () => B()()), Q("click", Ba, () => Y()()), y(st, Rt);
        }, ft = (st) => {
          var Rt = L1(), ht = v(Ze(Rt), 2);
          Q("click", ht, () => E()(!1)), y(st, Rt);
        };
        V(Ke, (st) => {
          k().photos ? st(Ne) : st(ft, -1);
        });
      }
      Tn(Re, (st) => An?.(st));
      var Et = v(Re, 2);
      {
        var lt = (st) => {
          Dp(st, {
            get x() {
              return e(rt);
            },
            get people() {
              return X().all;
            },
            get disabled() {
              return ie();
            },
            onnot: Ie
          });
        };
        V(Et, (st) => {
          e(K) === "who" && X().all.length && st(lt);
        });
      }
      wa(1, Re, () => Cs, () => ({ duration: 180 })), wa(2, Re, () => Cs, () => ({ duration: 120 })), y(Le, ve);
    };
    V(dt, (Le) => {
      m() && !h() && Le(At);
    });
  }
  C(
    (Le) => {
      ot = Ge(nt, 1, "glass lifts tally svelte-zne36e", null, ot, { paired: i().on, loading: g() }), fe(nt, "aria-busy", g()), L(oe, Le), L(De, e(Ee) === 1 ? "photo" : "photos"), ut = Ge(Oe, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ve) });
    },
    [() => e(Ee) === null ? "…" : pt(e(Ee))]
  ), Lr(He, "clientWidth", (Le) => _(U, Le)), y(n, be), Dt();
}
jt(["click"]);
function F1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function j1(n, { delay: t = 0, duration: a = 400, easing: r = F1, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${u[0]}: ${x * g}px;padding-${u[1]}: ${x * h}px;margin-${u[0]}: ${x * m}px;margin-${u[1]}: ${x * k}px;border-${u[0]}-width: ${x * b}px;border-${u[1]}-width: ${x * p}px;min-${i}: 0`
  };
}
var B1 = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Es(n, t) {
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
  var r = B1(), s = f(r);
  C(() => fe(s, "d", a[t.name])), y(n, r);
}
var H1 = /* @__PURE__ */ M('<span class="n"> </span>'), q1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Y1 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), W1 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), U1 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function K1(n, t) {
  It(t, !0), bn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [rl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ q(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((g) => {
      const [h, m] = a[g.edge] ?? [`Up to ${g.edge} pixels`, "To zoom in further"];
      return { ...g, name: h, hint: m };
    })
  ]), s = /* @__PURE__ */ q(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ q(() => `${Zn(t.keeping.done)} of ${Zn(t.keeping.total)}`), l = /* @__PURE__ */ q(() => ({
    working: t.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var i = U1(), c = f(i);
  Mt(c, 21, () => e(r), (g) => g.edge, (g, h) => {
    var m = q1();
    let k;
    var b = f(m), p = f(b), x = v(p), S = f(x), R = v(b, 2);
    {
      var O = (N) => {
        var A = H1(), z = f(A);
        C((F) => L(z, F), [() => Zn(e(h).bytes)]), y(N, A);
      };
      V(R, (N) => {
        e(h).bytes && N(O);
      });
    }
    C(() => {
      k = Ge(m, 1, "item svelte-1rx2grp", null, k, { on: e(h).edge === t.keeping.level }), fe(m, "aria-checked", e(h).edge === t.keeping.level), L(p, e(h).name), L(S, e(h).hint);
    }), Q("click", m, () => e(h).edge !== t.keeping.level && t.onkeep(e(h).edge)), y(g, m);
  });
  var u = v(c, 2);
  {
    var d = (g) => {
      var h = W1(), m = f(h);
      {
        var k = (x) => {
          var S = Y1(), R = f(S);
          let O;
          C(() => O = Wt(R, "", O, { width: `${e(s) * 100}%` })), y(x, S);
        };
        V(m, (x) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && x(k);
        });
      }
      var b = v(m, 2), p = f(b);
      C(() => L(p, e(l))), y(g, h);
    };
    V(u, (g) => {
      t.keeping.level && e(l) && g(d);
    });
  }
  y(n, i), Dt();
}
jt(["click"]);
var G1 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Xr(n, t) {
  It(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ J(null);
  bn(() => e(r).focus({ preventScroll: !0 }));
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
  var o = G1();
  let l;
  var i = f(o);
  wo(i, () => t.children), Un(o, (c) => _(r, c), () => e(r)), Tn(o, (c) => An?.(c)), C(() => {
    l = Ge(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), fe(o, "aria-label", t.label);
  }), Q("keydown", o, function(...c) {
    ll?.apply(this, c);
  }), wa(1, o, () => s, () => ({ duration: 240 })), wa(2, o, () => s, () => ({ duration: 120 })), y(n, o), Dt();
}
jt(["keydown"]);
var X1 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function V1(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(!1);
  const r = /* @__PURE__ */ q(() => Rd(t.size) / 100);
  function s(b) {
    const p = lo(t.size, b);
    p !== null && t.onzoom(p);
  }
  function o(b) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    p && (b.preventDefault(), b.stopPropagation(), s(p));
  }
  var l = X1();
  let i, c;
  var u = f(l), d = f(u);
  Es(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), m = v(g, 2), k = f(m);
  Es(k, { name: "larger" }), C(
    (b, p) => {
      i = Ge(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Wt(l, "", c, { "--at": e(r) }), u.disabled = b, fe(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), dr(h, e(r) * 100), m.disabled = p;
    },
    [
      () => lo(t.size, -1) === null,
      () => lo(t.size, 1) === null
    ]
  ), Q("click", u, () => s(-1)), Q("input", h, (b) => t.onzoom(Pd(b.currentTarget.valueAsNumber))), Q("keydown", h, o), Q("pointerdown", h, () => _(a, !0)), Q("pointerup", h, () => _(a, !1)), Ct("pointercancel", h, () => _(a, !1)), Q("change", h, () => _(a, !1)), Q("click", m, () => s(1)), y(n, l), Dt();
}
jt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const vs = (n, t = Vt, a = Vt, r = Vt, s) => {
  let o = /* @__PURE__ */ po(() => si(s?.(), !1));
  var l = Q1(), i = f(l);
  Es(i, {
    get name() {
      return t();
    }
  }), C(() => {
    fe(l, "aria-label", a()), l.disabled = e(o);
  }), Q("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, bc = (n, t = Vt, a = Vt, r = Vt, s = Vt) => {
  var o = tm();
  Mt(o, 21, a, (l) => l.value, (l, i) => {
    var c = em();
    let u;
    var d = f(c);
    C(() => {
      u = Ge(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), fe(c, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), Q("click", c, () => s()(e(i).value)), y(l, c);
  }), C(() => fe(o, "aria-label", t())), y(n, o);
};
var Z1 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), J1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), Q1 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), $1 = /* @__PURE__ */ M("<!> <!> <!>", 1), em = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), tm = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), nm = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), am = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), rm = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), sm = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), om = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), lm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), im = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), cm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), um = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), dm = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), fm = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), hm = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), vm = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), gm = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), pm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), mm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), _m = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), bm = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), wm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), ym = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), xm = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), km = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), Sm = /* @__PURE__ */ M('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Mm(n, t) {
  It(t, !0);
  const a = (ve, Re = Vt, Ke = Vt, Ne = Vt, ft) => {
    let Et = /* @__PURE__ */ po(() => si(ft?.(), 0));
    var lt = J1();
    let st;
    var Rt = f(lt);
    Es(Rt, {
      get name() {
        return Ke();
      }
    });
    var ht = v(Rt, 2);
    {
      var Je = (et) => {
        var Lt = Z1(), Ut = f(Lt);
        C(() => L(Ut, e(Et))), y(et, Lt);
      };
      V(ht, (et) => {
        e(Et) && et(Je);
      });
    }
    C(() => {
      st = Ge(lt, 1, "tool svelte-cmxzsd", null, st, { on: e(U) === Re() }), fe(lt, "aria-label", Ne()), fe(lt, "aria-expanded", e(U) === Re());
    }), Q("click", lt, (et) => rt(Re(), et)), y(ve, lt);
  }, r = (ve) => {
    var Re = $1(), Ke = Ze(Re);
    a(Ke, () => "stacks", () => "stacks", () => "Stacks");
    var Ne = v(Ke, 2);
    a(Ne, () => "zoom", () => "zoom", () => "Zoom");
    var ft = v(Ne, 2);
    vs(ft, () => e(ue) === "dark" ? "sun" : "moon", () => e(ue) === "dark" ? "White background" : "Black background", () => () => _(ue, Ti(e(ue) === "dark" ? "light" : "dark"), !0)), y(ve, Re);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), c = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), d = se(t, "tiles", 3, null), g = se(t, "stacked", 3, null), h = se(t, "loading", 3, !1), m = se(t, "day", 3, null), k = se(t, "selecting", 3, !1), b = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = se(t, "onfilter", 3, () => {
  }), x = se(t, "onsort", 3, () => {
  }), S = se(t, "mixes", 3, null), R = se(t, "mix", 19, () => ({})), O = se(t, "onmix", 3, () => {
  }), N = se(t, "ondates", 3, () => {
  }), A = se(t, "onstack", 3, () => {
  }), z = se(t, "onzoom", 3, () => {
  }), F = se(t, "onclear", 3, () => {
  }), I = se(t, "onday", 3, () => {
  }), E = se(t, "onleaveday", 3, () => {
  }), B = se(t, "onselecting", 3, () => {
  }), Y = se(t, "oncopy", 3, () => {
  }), G = se(t, "onstackthese", 3, null), j = se(t, "ontakeout", 3, null), ne = se(t, "seeingOut", 3, !1), X = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = se(t, "onnot", 3, () => {
  }), ie = se(t, "fixing", 3, !1), xe = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), W = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), K = se(t, "onkeep", 3, () => {
  }), ae = se(t, "onlookkeep", 3, () => {
  }), U = /* @__PURE__ */ J(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), me = /* @__PURE__ */ J(0), Ee = null, le = /* @__PURE__ */ J(null), ue = /* @__PURE__ */ J(Yt(Ei())), _e = /* @__PURE__ */ J(
    !1
    // the corner's icon has opened into its words
  );
  const Xe = /* @__PURE__ */ q(() => d() ?? u()), ge = /* @__PURE__ */ q(() => c().on ? g() ?? 0 : 0), Te = /* @__PURE__ */ q(() => pd(s(), o())), de = /* @__PURE__ */ q(() => md(e(Te), o())), ye = /* @__PURE__ */ q(() => k() && !m()), Ve = (ve, Re) => `${pt(ve)} ${ve === 1 ? Re : Re + "s"}`, it = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Me = /* @__PURE__ */ q(() => s()?.sorts ?? []), Se = /* @__PURE__ */ q(() => e(Me).flatMap((ve, Re) => Re % 2 ? [] : [
    {
      name: it[ve.value] ?? ve.label,
      ways: e(Me).slice(Re, Re + 2)
    }
  ])), Ue = /* @__PURE__ */ q(() => e(Se).find(({ ways: ve }) => ve.some((Re) => Re.value === l()))), Ye = /* @__PURE__ */ q(() => e(Me).find((ve) => ve.value === l())?.label ?? "");
  function ct(ve) {
    p()(ve.dimension, o()[ve.dimension].filter((Re) => Re !== ve.value));
  }
  function rt(ve, Re) {
    Ee = Re.currentTarget;
    const { left: Ke, width: Ne } = Ee.getBoundingClientRect();
    _(me, Ke + Ne / 2), _(U, e(U) === ve ? "" : ve, !0);
  }
  Pt(() => e(U) ? ho(() => _(U, "")) : void 0), Pt(() => e(ye) && !e(U) ? ho(() => B()(!1)) : void 0);
  function Tt(ve) {
    ve.key !== "Escape" || !e(U) || (_(U, ""), Ee?.focus({ preventScroll: !0 }));
  }
  function Ie() {
    e(_e) && xe()(), _(_e, !e(_e));
  }
  Pt(() => {
    if (!e(_e)) return;
    const ve = setTimeout(() => _(_e, !1), 5e3);
    return () => clearTimeout(ve);
  });
  function Qe(ve) {
    ve.target.closest(".out") || _(_e, !1), !(!e(U) || ve.target.closest(".popover, .pill, .corner")) && (ve.preventDefault(), ve.stopPropagation(), _(U, ""));
  }
  Pt(() => {
    m()?.day, e(ye), _(U, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(U) ? "hidden" : "visible"));
  const he = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const ve = document.documentElement.style, Re = new ResizeObserver(() => ve.setProperty("--header-h", `calc(${e(le).offsetHeight}px - var(--header-top))`));
    Re.observe(e(le));
    for (const [Ke, Ne] of Object.entries(he)) ve.setProperty(Ke, Ne);
    return () => {
      Re.disconnect();
      for (const Ke in he) ve.removeProperty(Ke);
    };
  });
  var be = Sm();
  Ct("keydown", vn, Tt), Ct("click", vn, Qe, !0);
  var Ae = Ze(be), Be = f(Ae);
  let nt;
  var ot = f(Be), xt = v(Be, 2), re = f(xt), oe = v(xt, 2);
  {
    var Ce = (ve) => {
      var Re = nm();
      let Ke;
      var Ne = f(Re);
      Es(Ne, { name: "keep" }), C(() => {
        Ke = Ge(Re, 1, "corner svelte-cmxzsd", null, Ke, { away: e(_e) }), fe(Re, "aria-expanded", e(U) === "keep");
      }), Q("click", Re, (ft) => rt("keep", ft)), y(ve, Re);
    };
    V(oe, (ve) => {
      W() && !m() && ve(Ce);
    });
  }
  var De = v(oe, 2);
  {
    var gt = (ve) => {
      var Re = am();
      let Ke;
      var Ne = f(Re);
      Es(Ne, { name: "out" }), C(() => {
        Ke = Ge(Re, 1, "out svelte-cmxzsd", null, Ke, { open: e(_e) }), fe(Re, "aria-expanded", e(_e));
      }), Q("click", Re, Ie), y(ve, Re);
    };
    V(De, (ve) => {
      xe() && !m() && ve(gt);
    });
  }
  var yt = v(De, 2);
  {
    var He = (ve) => {
      var Re = sm();
      Mt(Re, 21, () => e(de), (Ke) => Ke.dimension + " " + Ke.value, (Ke, Ne) => {
        var ft = rm(), Et = f(ft), lt = f(Et);
        C(() => {
          fe(ft, "aria-label", `Remove ${e(Ne).title ?? ""}: ${e(Ne).label ?? ""}`), L(lt, e(Ne).label);
        }), Q("click", ft, () => ct(e(Ne))), y(Ke, ft);
      }), y(ve, Re);
    };
    V(yt, (ve) => {
      e(de).length && !m() && ve(He);
    });
  }
  Un(Ae, (ve) => _(le, ve), () => e(le));
  var Oe = v(Ae, 2);
  let ut;
  var mt = f(Oe);
  {
    var kt = (ve) => {
      var Re = fm(), Ke = Ze(Re);
      vs(Ke, () => "close", () => "Stop selecting", () => () => B()(!1));
      var Ne = v(Ke, 2), ft = f(Ne);
      {
        var Et = (ht) => {
          var Je = lm(), et = Ze(Je), Lt = f(et), Ut = v(et, 2);
          {
            var Ft = (ln) => {
              var un = om(), Zt = f(un);
              C((dn) => L(Zt, dn), [() => Ve(b().stacks, "stack")]), y(ln, un);
            };
            V(Ut, (ln) => {
              b().stacks && ln(Ft);
            });
          }
          C((ln) => L(Lt, ln), [() => Ve(b().photos, "photo")]), y(ht, Je);
        }, lt = (ht) => {
          var Je = im();
          y(ht, Je);
        };
        V(ft, (ht) => {
          b().photos ? ht(Et) : ht(lt, -1);
        });
      }
      var st = v(Ne, 2);
      {
        var Rt = (ht) => {
          var Je = dm(), et = Ze(Je);
          {
            var Lt = (dn) => {
              a(dn, () => "who", () => "person", () => "Who is not in these photos");
            };
            V(et, (dn) => {
              X().all.length && dn(Lt);
            });
          }
          var Ut = v(et, 2), Ft = v(Ut, 2);
          {
            var ln = (dn) => {
              var Rn = cm();
              C(() => Rn.disabled = ie()), Q("click", Rn, () => G()()), y(dn, Rn);
            };
            V(Ft, (dn) => {
              G() && dn(ln);
            });
          }
          var un = v(Ft, 2);
          {
            var Zt = (dn) => {
              var Rn = um(), fa = f(Rn);
              C(() => {
                Rn.disabled = ie(), L(fa, ne() ? "Put back" : "Take out");
              }), Q("click", Rn, () => j()()), y(dn, Rn);
            };
            V(un, (dn) => {
              j() && dn(Zt);
            });
          }
          Q("click", Ut, () => Y()()), y(ht, Je);
        };
        V(st, (ht) => {
          b().photos && ht(Rt);
        });
      }
      y(ve, Re);
    }, _t = (ve) => {
      var Re = hm(), Ke = Ze(Re);
      vs(Ke, () => "close", () => "Back to all photos", () => () => E()());
      var Ne = v(Ke, 2);
      vs(Ne, () => "back", () => "Previous day", () => () => I()(m().previous), () => !m().previous);
      var ft = v(Ne, 2);
      vs(ft, () => "next", () => "Next day", () => () => I()(m().next), () => !m().next);
      var Et = v(ft, 2);
      r(Et), y(ve, Re);
    }, Z = (ve) => {
      var Re = vm(), Ke = Ze(Re);
      a(Ke, () => "filters", () => "filter", () => "Filters", () => e(de).length);
      var Ne = v(Ke, 2);
      a(Ne, () => "sort", () => "sort", () => "Sort");
      var ft = v(Ne, 2);
      {
        var Et = (Rt) => {
          a(Rt, () => "mix", () => "mix", () => "Style");
        };
        V(ft, (Rt) => {
          S() && Rt(Et);
        });
      }
      var lt = v(ft, 2);
      r(lt);
      var st = v(lt, 2);
      vs(st, () => "select", () => "Select", () => () => B()(!0)), y(ve, Re);
    };
    V(mt, (ve) => {
      e(ye) ? ve(kt) : m() ? ve(_t, 1) : ve(Z, -1);
    });
  }
  Tn(Oe, (ve) => An?.(ve));
  var we = v(Oe, 2);
  {
    var je = (ve) => {
      Xr(ve, {
        label: "Filters",
        get from() {
          return e(me);
        },
        children: (Re, Ke) => {
          var Ne = pm(), ft = Ze(Ne), Et = v(f(ft), 2);
          {
            var lt = (ht) => {
              var Je = gm(), et = Ze(Je), Lt = f(et), Ut = v(et, 2);
              C((Ft) => L(Lt, Ft), [
                () => e(Xe) === null ? "" : Ve(e(Xe), "photo")
              ]), Q("click", Ut, () => F()()), y(ht, Je);
            };
            V(Et, (ht) => {
              e(de).length && ht(lt);
            });
          }
          var st = v(ft, 2), Rt = f(st);
          _d(Rt, {
            get dimensions() {
              return e(Te);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, $e = (ve) => {
      Xr(ve, {
        label: "Sort",
        get from() {
          return e(me);
        },
        children: (Re, Ke) => {
          var Ne = wm(), ft = v(Ze(Ne), 2), Et = f(ft);
          Mt(Et, 21, () => e(Se), (Je) => Je.name, (Je, et) => {
            var Lt = mm();
            let Ut;
            var Ft = f(Lt), ln = f(Ft);
            C(() => {
              Ut = Ge(Lt, 1, "item svelte-cmxzsd", null, Ut, { on: e(et) === e(Ue) }), fe(Lt, "aria-checked", e(et) === e(Ue)), L(ln, e(et).name);
            }), Q("click", Lt, () => e(et) !== e(Ue) && x()(e(et).ways[0].value)), y(Je, Lt);
          });
          var lt = v(Et, 2);
          {
            var st = (Je) => {
              var et = _m(), Lt = f(et);
              bc(Lt, () => "Order", () => e(Ue).ways, l, x), y(Je, et);
            };
            V(lt, (Je) => {
              e(Ue) && Je(st);
            });
          }
          var Rt = v(lt, 2);
          {
            var ht = (Je) => {
              var et = bm(), Lt = v(f(et), 2);
              bc(Lt, () => "Dates", () => yi, i, N), wa(3, et, () => j1, () => ({ duration: 200 })), y(Je, et);
            };
            V(Rt, (Je) => {
              i() !== null && Je(ht);
            });
          }
          y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, bt = (ve) => {
      Xr(ve, {
        label: "Style",
        get from() {
          return e(me);
        },
        children: (Re, Ke) => {
          var Ne = ym(), ft = f(Ne);
          yd(ft, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return O();
            }
          }), y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, wt = (ve) => {
      Xr(ve, {
        label: "Stacks",
        get from() {
          return e(me);
        },
        children: (Re, Ke) => {
          var Ne = xm(), ft = f(Ne);
          {
            let Et = /* @__PURE__ */ q(() => s()?.stacking), lt = /* @__PURE__ */ q(() => !h() && u() !== null && u() === d());
            xd(ft, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(Et);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(lt);
              },
              get onstack() {
                return A();
              }
            });
          }
          y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, dt = (ve) => {
      Xr(ve, {
        label: "Keep on this phone",
        get from() {
          return e(me);
        },
        children: (Re, Ke) => {
          var Ne = km(), ft = v(Ze(Ne), 2);
          K1(ft, {
            get keeping() {
              return W();
            },
            get onkeep() {
              return K();
            },
            get onlook() {
              return ae();
            }
          }), y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, At = (ve) => {
      Xr(ve, {
        label: "Who is not in these photos",
        get from() {
          return e(me);
        },
        children: (Re, Ke) => {
          kd(Re, {
            get people() {
              return X().all;
            },
            get disabled() {
              return ie();
            },
            onnot: (Ne) => {
              _(U, ""), $()(Ne);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Le = (ve) => {
      Xr(ve, {
        label: "Zoom",
        get from() {
          return e(me);
        },
        slim: !0,
        children: (Re, Ke) => {
          V1(Re, {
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
    V(we, (ve) => {
      e(U) === "filters" ? ve(je) : e(U) === "sort" ? ve($e, 1) : e(U) === "mix" && S() ? ve(bt, 2) : e(U) === "stacks" ? ve(wt, 3) : e(U) === "keep" && W() ? ve(dt, 4) : e(U) === "who" && X().all.length ? ve(At, 5) : e(U) === "zoom" && ve(Le, 6);
    });
  }
  C(
    (ve, Re) => {
      fe(Be, "aria-busy", h()), nt = Ge(Be, 1, "svelte-cmxzsd", null, nt, { loading: h() }), L(ot, ve), L(re, Re), ut = Ge(Oe, 1, "glass pill svelte-cmxzsd", null, ut, { picking: e(ye) });
    },
    [
      () => m() ? vr(m().day, "short") : e(Xe) === null ? "Photos" : Ve(e(Xe), "photo"),
      () => [
        m() ? e(Xe) !== null && Ve(e(Xe), "photo") : e(Ye),
        e(ge) > 0 && Ve(e(ge), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, be), Dt();
}
jt(["click"]);
function Em(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Li = "index.json", Tm = /^pictures-(\d+|full)$/, Ni = () => navigator.storage.getDirectory();
async function Am() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Ni()).keys()
  ) {
    const a = Tm.exec(t)?.[1];
    a && n.push(jh(a));
  }
  return n;
}
async function Rm(n, { create: t = !1 } = {}) {
  const a = await (await Ni()).getDirectoryHandle(`pictures-${mi(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Li)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const Pm = async (n) => (await Ni()).removeEntry(`pictures-${mi(n)}`, { recursive: !0 });
class zd extends Error {
}
async function Od(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new zd("could not be written", { cause: r });
  }
}
const zm = Od, wc = (n, t) => Od(n, Li, JSON.stringify(t));
async function Om(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Li && t.add(a);
  return t;
}
async function Cm(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const Cd = "photos.keep", kl = "photos.keep.views", Lm = 4, Nm = 3e4, Im = 5 * 6e4, Dm = 3e3, Fm = 3e7, Zs = () => Math.max(0, Number(localStorage.getItem(Cd)) || 0), jm = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Js extends Error {
}
function Bm({ onState: n, onSaid: t, views: a }) {
  const r = { level: Zs(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (E) => {
    Object.assign(r, E), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), g = () => navigator.serviceWorker.controller, h = () => g()?.postMessage({ kept: !0 });
  function m() {
    return new Promise((E) => {
      const { port1: B, port2: Y } = new MessageChannel();
      B.onmessage = ({ data: G }) => E(G), g().postMessage({ ask: "check" }, [Y]);
    });
  }
  async function k() {
    if (!g()) return;
    l = Date.now();
    const E = await m();
    if (t(E), !E.signedOut) {
      if (!E.offline) return p(E.mark);
      l = 0, Zs() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function b(E) {
    const B = await fetch("/api/pictures", { signal: E });
    if (!B.ok) throw new Error(`/api/pictures ${B.status}`);
    const Y = Yh(await B.json());
    return u({ offers: Wh(Y) }), Y;
  }
  function p(E = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: B } = s;
    c = !1;
    const Y = () => navigator.locks.request("keep", { signal: B }, () => x(B, E));
    return o = o.then(Y).catch((G) => {
      if (B.aborted) return;
      const j = G instanceof zd;
      u({ state: j ? "full" : G instanceof Js ? "wifi" : "offline" }), !j && !(G instanceof Js) && (i = setTimeout(() => p(E), Nm));
    }), o;
  }
  async function x(E, B) {
    if (E.aborted) return;
    const Y = Zs();
    u({ level: Y });
    for (const K of await Am()) K > Y && await Pm(K);
    if (h(), !Y) return u({ state: "", done: 0, total: 0 });
    const G = await b(E), j = [];
    let ne = 0, X = 0;
    for (const { edge: K, bytes: ae, photos: U } of G) {
      if (K > Y || !U.length) continue;
      const { folder: me, packs: Ee } = await Rm(K, { create: !0 }), le = await Om(me), { good: ue, missing: _e } = qh(U, Ee.filter(({ name: Te }) => le.has(Te)));
      for (const { name: Te } of ue) le.delete(Te);
      await Cm(me, le), ue.length < Ee.length && await wc(me, ue);
      const Xe = { folder: me, packs: ue }, ge = ae / U.length;
      X += ae, ne += ge * (U.length - _e.length);
      for (const Te of Hh(_e, Bh(K))) j.push({ size: Xe, edge: K, list: Te, each: ge });
    }
    if (h(), E.aborted) return;
    const $ = X - ne, ie = new Set(j.map(({ size: K }) => K));
    let xe = performance.now();
    if (u({ done: ne, total: X, state: j.length ? "working" : "kept" }), d()) {
      if (j.length) throw new Js();
      c = A(B);
      return;
    }
    const W = $ > Fm ? await F() : null;
    try {
      await z(E, B);
      const K = new AbortController(), ae = AbortSignal.any([E, K.signal]), U = async () => {
        for (let le; !ae.aborted && (le = j.shift()); ) {
          if (d()) throw new Js();
          if (Zs() !== Y) return void p();
          await O(le, ae), ne += le.each * le.list.length, ae.aborted || u({ done: ne }), !(performance.now() - xe < Dm) && (xe = performance.now(), await S(le.size));
        }
      };
      let me = null;
      const Ee = (le) => {
        me ??= le, K.abort();
      };
      await Promise.all(Array.from({ length: Lm }, () => U().catch(Ee)));
      for (const le of ie) await S(le).catch(() => {
      });
      if (me) throw me;
    } finally {
      W?.release().catch(() => {
      });
    }
    E.aborted || u({ state: "kept", done: X });
  }
  async function S({ folder: E, packs: B }) {
    await wc(E, B), h();
  }
  let R = 0;
  async function O({ edge: E, size: B, list: Y }, G) {
    const j = await fetch(`/many/${mi(E)}/${Y.join(",")}`, { signal: G });
    if (!j.ok) throw new Error(`/many ${j.status}`);
    const ne = new Uint8Array(await j.arrayBuffer()), X = Em(ne);
    if (X.length !== Y.length) throw new Error("/many was cut short");
    const $ = X.flatMap((xe, W) => xe ? [{ s: Y[W], bytes: ne.subarray(...xe) }] : []);
    if (!$.length || G.aborted) return;
    const ie = `${Date.now().toString(36)}-${R++}`;
    await zm(B.folder, ie, new Blob($.map(({ bytes: xe }) => xe))), B.packs.push({ name: ie, ids: $.map(({ s: xe }) => xe), sizes: $.map(({ bytes: xe }) => xe.length) });
  }
  const N = (E) => `${E} ${JSON.stringify(a().map((B) => B(null)))}`, A = (E) => !!E && localStorage.getItem(kl) !== N(E);
  async function z(E, B) {
    if (!A(B)) return;
    const Y = N(B);
    for (const G of a())
      for (let j = null; ; ) {
        if (d()) throw new Js();
        const ne = await fetch(G(j), { signal: E, priority: "low", headers: { [Dh]: "1" } });
        if (!ne.ok) throw new Error(`the lists ${ne.status}`);
        if (j = (await ne.json()).next, !j) break;
      }
    localStorage.setItem(kl, Y);
  }
  async function F() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const I = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > Im) && k();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(E) {
      u({}), navigator.serviceWorker.addEventListener("message", ({ data: B }) => B.news ? k() : t(B)), document.addEventListener("visibilitychange", I), window.addEventListener("online", I), navigator.connection?.addEventListener?.("change", I), E && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, g() || await new Promise((B) => navigator.serviceWorker.addEventListener("controllerchange", B, { once: !0 })), await k();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : b().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(E) {
      return localStorage.setItem(Cd, String(E)), localStorage.removeItem(kl), E && navigator.storage?.persist?.(), u({ level: E, state: E ? "working" : "" }), g() && E ? k() : p();
    },
    /** After a sign-out that did not go through. */
    resume: k,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), Zs() > 0 && !!g();
    }
  };
}
const Hm = [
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
], yc = "That photo is no longer in the library.", xc = "The file for that photo is not where it should be.", qm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": yc,
  "/api/reveal 404": yc,
  "/api/reveal 403": xc,
  "/api/reveal 409": xc
};
function Ym(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Hm.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: qm[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Wm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Um(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Wm } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = Km(n), h = n.clientWidth / a.width / g, m = n.clientHeight / a.height / g, k = t.left + t.width * u, b = t.top + t.height * d, p = a.left + a.width * u, x = a.top + a.height * d, S = (k - p) * h, R = (b - x) * m, O = t.width / a.width, N = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (A, z) => {
      var F = z * S, I = z * R, E = A + z * O, B = A + z * N;
      return `transform: ${c} translate(${F}px, ${I}px) scale(${E}, ${B});`;
    }
  };
}
function Km(n) {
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
const Gm = 0.92;
async function Xm(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * Gm : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Vm = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, Zm = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, Jm = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var Qm = /* @__PURE__ */ Xn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), $m = /* @__PURE__ */ Xn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), e0 = /* @__PURE__ */ Xn('<path d="M9 5.6v4M9 12.1v.1"></path>'), t0 = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), n0 = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), a0 = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function r0(n, t) {
  It(t, !0);
  let a = se(t, "state", 3, null), r = se(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = se(t, "pixels", 3, 0), o = se(t, "shown", 3, !1), l = se(t, "corner", 19, () => ({ x: 0, y: 0 })), i = se(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ q(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ q(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = a0();
  let h;
  var m = f(g);
  let k;
  var b = f(m);
  {
    var p = (x) => {
      var S = n0(), R = Ze(S);
      let O;
      var N = v(f(R));
      {
        var A = (ne) => {
          var X = Qm();
          fe(X, "stroke-dasharray", c);
          let $;
          C(() => $ = Wt(X, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(ne, X);
        };
        V(N, (ne) => {
          a() !== "failed" && ne(A);
        });
      }
      var z = v(N);
      {
        var F = (ne) => {
          var X = $m();
          y(ne, X);
        };
        V(z, (ne) => {
          e(u) && ne(F);
        });
      }
      var I = v(z);
      {
        var E = (ne) => {
          var X = e0();
          y(ne, X);
        };
        V(I, (ne) => {
          a() === "failed" && ne(E);
        });
      }
      var B = v(R, 2), Y = f(B), G = v(B, 2);
      {
        var j = (ne) => {
          var X = t0(), $ = f(X);
          C((ie) => L($, ie), [() => Zm(s())]), y(ne, X);
        };
        V(G, (ne) => {
          a() === "full" && ne(j);
        });
      }
      C(() => {
        O = Ge(R, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), L(Y, e(d));
      }), y(x, S);
    };
    V(b, (x) => {
      o() && x(p);
    });
  }
  Tn(m, (x) => An?.(x)), C(() => {
    h = Wt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ge(m, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(u) });
  }), y(n, g), Dt();
}
function s0(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function o0(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function l0(n) {
  return { action: "remove", photos: [n.s] };
}
function i0(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function c0(n) {
  return n?.endsWith("-alone") ?? !1;
}
const u0 = 25;
function kc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = cl(o) * a;
    s + On + l > t && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function Sc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(cl)));
  const o = (d) => {
    const g = kc(n, t, d).length;
    return g * d + On * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < u0 && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = kc(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + On * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((m) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + g * (r + On)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return h += m + On, k;
    });
  });
}
function Mc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function d0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Jr = { scale: 1, x: 0, y: 0 }, f0 = 8, h0 = 2, v0 = 2e-3, g0 = 0.01, p0 = 33, m0 = (n, t, a) => Math.max(f0, h0 * t / (Math.max(n.w, n.h, 1) * a)), _0 = 2.5, b0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? p0 : 1) * (a && Math.abs(n) < 50 ? g0 : v0));
function Ec(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function ro(n, t, a, r, s) {
  return n.scale <= 1 ? Jr : {
    scale: n.scale,
    x: Ec(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Ec(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function w0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return ro({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const y0 = 8, x0 = 300, k0 = 40, S0 = 60;
function M0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, p] = [...s.values()];
    return p ? { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2, gap: Math.max(1, Math.hypot(b.x - p.x, b.y - p.y)) } : b && { ...b, gap: 0 };
  }
  function g({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    s.set(b, { x: p, y: x }), i = s.size > 1, l = { x: p, y: x }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: p, y: x }), !i) {
      if (Math.hypot(p - l.x, x - l.y) < y0) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const R = d(), [O, N] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) n(R.gap / o.gap, o, O, N);
    else {
      const A = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + O / A * 0.7, y: c.y * 0.3 + N / A * 0.7, at: S }, t(O, N);
    }
    o = R;
  }
  function m({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < S0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const R = u !== null && S - u.at < x0 && Math.hypot(p - u.x, x - u.y) < k0;
    u = R ? null : { x: p, y: x, at: S }, r({ x: p, y: x }, R);
  }
  function k({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: m, cancel: k, moved: () => i };
}
const Sl = (n) => {
  var t = E0();
  y(n, t);
};
var E0 = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), T0 = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), A0 = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), R0 = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), P0 = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), z0 = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), O0 = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), C0 = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), L0 = /* @__PURE__ */ M("<div><!> <!></div>"), N0 = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), I0 = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), D0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), F0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), j0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), B0 = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), H0 = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function q0(n, t) {
  It(t, !0);
  const a = (ee, ze = Vt, qe = Vt, St = Vt) => {
    var Nt = A0(), qt = Ze(Nt), cn = v(qt, 2);
    let Dn;
    var ar = v(cn, 2);
    {
      var Kr = (la) => {
        var hn = T0();
        C(() => fe(hn, "src", e(Ve))), Ct("load", hn, (wn) => {
          const Fn = (
            /** @type {HTMLImageElement} */
            wn.currentTarget
          );
          Fn.classList.add("loaded"), _(ge, Math.max(Fn.naturalWidth, Fn.naturalHeight), !0), _(ye, Vm(Fn.naturalWidth, Fn.naturalHeight, nd));
        }), Ct("error", hn, je), y(la, hn);
      };
      V(ar, (la) => {
        ze().id === e(de) && e(Ve) && e(it) === e(de) && la(Kr);
      });
    }
    C(
      (la, hn, wn) => {
        fe(qt, "src", la), fe(qt, "decoding", yn && !St() ? "async" : "sync"), fe(cn, "src", hn), fe(cn, "decoding", e(W) >= 0 ? "sync" : "async"), Dn = Ge(cn, 1, "svelte-5g1i2z", null, Dn, wn);
      },
      [
        () => ws(ze().s),
        () => Yo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(ne).has(ze().id) })
      ]
    ), Ct("load", cn, () => _(ne, new Set(e(ne)).add(ze().id), !0)), y(ee, Nt);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), u = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), g = se(t, "fixing", 3, !1), h = se(t, "still", 3, !1), m = se(t, "back", 3, !1), k = se(t, "forward", 3, !1), b = se(t, "onstep", 3, () => {
  }), p = se(t, "onreveal", 3, null), x = se(t, "ontakeout", 3, null), S = se(t, "seeingOut", 3, !1), R = se(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ J(Yt(document.documentElement.clientWidth)), N = /* @__PURE__ */ J(Yt(document.documentElement.clientHeight));
  const A = 84, z = 44, F = /* @__PURE__ */ q(() => e(O) < 640), I = /* @__PURE__ */ q(() => e(F) ? 64 : 28), E = /* @__PURE__ */ q(() => e(F) ? 12 : 72), B = /* @__PURE__ */ q(() => r().length > 1), Y = /* @__PURE__ */ q(() => e(B) ? `${r().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ q(() => r().findIndex((ee) => ee.id === s()));
  let j = /* @__PURE__ */ J(null), ne = /* @__PURE__ */ J(Yt(/* @__PURE__ */ new Set()));
  const X = /* @__PURE__ */ q(() => Math.max(0, e(O) - e(E) * 2)), $ = /* @__PURE__ */ q(() => Math.max(0, e(N) - e(I) - A)), ie = /* @__PURE__ */ q(() => Sc(r(), e(X), e($)));
  let xe = /* @__PURE__ */ J(null);
  const W = /* @__PURE__ */ q(() => d0(r(), e(xe))), K = /* @__PURE__ */ q(() => e(ie).map((ee, ze) => ze === e(W) ? Sc([r()[ze]], e(X), e($))[0] : ee)), ae = /* @__PURE__ */ q(() => e(W) >= 0 ? `${e(W) + 1} of ${r().length}` : `${r().length} photos`), U = /* @__PURE__ */ q(() => r()[e(W) >= 0 ? e(W) : Math.max(0, e(G))]), me = 200, Ee = 500, le = /* @__PURE__ */ q(() => e(B) ? e(W) : 0);
  let ue = /* @__PURE__ */ J(Jr), _e = /* @__PURE__ */ J(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Xe = /* @__PURE__ */ J(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), ge = /* @__PURE__ */ J(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Te = /* @__PURE__ */ J(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), de = /* @__PURE__ */ J(null), ye = /* @__PURE__ */ J(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ve = /* @__PURE__ */ J(null), it = /* @__PURE__ */ J(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Me = /* @__PURE__ */ q(() => ({ w: e(O), h: e(N) })), Se = (ee) => ({
    ...e(K)[ee],
    x: e(K)[ee].x + e(E),
    y: e(K)[ee].y + e(I)
  });
  function Ue(ee) {
    e(le) < 0 || e(Zt) || (ee.preventDefault(), !e(Te) && (lt(), ln(), Ye(b0(ee), { x: ee.clientX, y: ee.clientY })));
  }
  function Ye(ee, ze) {
    const qe = Se(e(le)), St = m0(qe, e(Oe) === e(de) ? e(ge) : 0, devicePixelRatio);
    _(ue, w0(e(ue), ee, ze, qe, e(Me), St)), e(Oe) === e(de) && e(ye).state === "failed" && performance.now() - we > _t && di(Z);
  }
  const ct = 300, rt = 300;
  let Tt = 1, Ie = null, Qe = !1, he = 0, be = 0, Ae = 0, Be = !1, nt = !1, ot = /* @__PURE__ */ J(
    !1
    // a double tap's change of size is seen to happen
  );
  const xt = M0({
    onpinch(ee, ze, qe, St) {
      if (e(Zt) || e(_e) > 1.01) return;
      if (e(le) >= 0) {
        const cn = Se(e(le)), Dn = Ie && {
          x: cn.x + cn.w / 2 + e(ue).x + Ie.x * cn.w * e(ue).scale,
          y: cn.y + cn.h / 2 + e(ue).y + Ie.y * cn.h * e(ue).scale
        };
        Ye(ee, Dn ?? ze), _(ue, ro(e(ue), qe, St, cn, e(Me)));
        return;
      }
      if (Tt *= ee, Tt < 1.06) return;
      const Nt = ut(ze), qt = Se(Nt);
      Ie = {
        x: (ze.x - qt.x) / qt.w - 0.5,
        y: (ze.y - qt.y) / qt.h - 0.5
      }, ht(Nt, !1);
    },
    onpan(ee, ze) {
      e(le) >= 0 && e(_e) <= 1.01 && _(ue, ro(e(ue), ee, ze, Se(e(le)), e(Me)));
    },
    onthrow(ee, ze) {
      if (e(le) < 0 || e(ue).scale <= 1 || Re()) return;
      let qe = performance.now();
      const St = (Nt) => {
        const qt = Math.min(Math.max(Nt - qe, 0), 32);
        if (qe = Nt, Ae = 0, e(le) < 0 || e(Zt)) return;
        const cn = e(ue);
        if (_(ue, ro(e(ue), ee * qt, ze * qt, Se(e(le)), e(Me))), qt && e(
          ue
          // at its edge
        ).x === cn.x && e(ue).y === cn.y) return;
        const Dn = Math.exp(-qt / rt);
        [ee, ze] = [ee * Dn, ze * Dn], Math.hypot(ee, ze) > 0.03 && (Ae = requestAnimationFrame(St));
      };
      Ae = requestAnimationFrame(St);
    },
    ontap(ee, ze) {
      if (Qe) return fn();
      !ze || e(le) < 0 || e(Zt) || e(_e) > 1.01 || (he = performance.now() + ct, lt(), _(ot, !Re()), e(ue).scale > 1 ? _(ue, Jr) : Ye(_0, ee));
    }
  });
  function re() {
    cancelAnimationFrame(Ae), Ae = 0, clearTimeout(be);
  }
  function oe(ee) {
    ee.target.closest(".lane, .actions, .tools") || (Be = Ae !== 0, re(), _(ot, !1), Tt = 1, Ie = null, Qe = !ee.target.closest(".frame"), xt.down(ee));
  }
  function Ce(ee) {
    if (ee.pointerType !== "touch") return He();
    xt.up(ee), (xt.moved() || Be) && (he = performance.now() + ct);
  }
  function De(ee, ze) {
    performance.now() < he || (ee !== e(W) ? ht(ee, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(W) >= 0 && !e(Zt) && Je(), ct)) : Je());
  }
  function gt(ee) {
    e(ue).scale <= 1 || _(Te, { x: ee.clientX, y: ee.clientY, gone: !1 }, !0);
  }
  function yt(ee) {
    if (!e(Te)) return;
    const [ze, qe] = [ee.clientX - e(Te).x, ee.clientY - e(Te).y];
    !e(Te).gone && Math.hypot(ze, qe) < 4 || (_(ue, ro(e(ue), ze, qe, Se(e(le)), e(Me))), _(Te, { x: ee.clientX, y: ee.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(Te)?.gone) {
      const ee = (ze) => ze.stopPropagation();
      window.addEventListener("click", ee, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ee, { capture: !0 }));
    }
    _(Te, null);
  }
  const Oe = /* @__PURE__ */ q(() => r()[e(le)]?.id);
  Pt(() => {
    e(Oe), _(ue, Jr), _(Te, null), _(ot, !1), re(), _n(() => e(ye).state) === "loading" && _(de, null);
  });
  function ut({ x: ee, y: ze }) {
    const qe = (St) => {
      const Nt = Se(St);
      return Math.hypot(Nt.x + Nt.w / 2 - ee, Nt.y + Nt.h / 2 - ze);
    };
    return r().reduce((St, Nt, qt) => qe(qt) < qe(St) ? qt : St, 0);
  }
  const mt = () => !yn || Jm(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), kt = /* @__PURE__ */ q(() => {
    const ee = e(ue).scale * e(_e);
    if (e(Zt) || ee <= 1.01 && (e(le) < 0 || !mt())) return null;
    const { x: ze, y: qe } = e(Xe), St = window.visualViewport, Nt = e(le) < 0 ? ut({ x: ze + St.width / 2, y: qe + St.height / 2 }) : e(le);
    return e(K)[Nt] && Kh(Math.max(e(K)[Nt].w, e(K)[Nt].h) * devicePixelRatio * ee) ? r()[Nt].id : null;
  });
  Pt(() => {
    const ee = e(kt) ?? (e(le) >= 0 && !e(Zt) && mt() ? e(Oe) : null);
    if (!ee) return;
    const ze = setTimeout(() => _(de, ee, !0), e(kt) ? me : Ee);
    return () => clearTimeout(ze);
  }), Pt(() => {
    e(kt) && _(it, e(kt), !0);
  });
  const _t = 1e3;
  let Z = /* @__PURE__ */ J(0), we = 0;
  function je() {
    we = performance.now(), _(ye, { state: "failed" });
  }
  Pt(() => {
    e(Z);
    const ee = e(de), ze = _n(() => r().find((Nt) => Nt.id === ee)?.s);
    if (_(ge, 0), _(ye, { state: null }), !ze) return;
    const qe = new AbortController();
    let St = null;
    return _(ye, { state: "loading", share: null }), Xm(Gh(ze), (Nt) => !qe.signal.aborted && _(ye, { state: "loading", share: Nt }), qe.signal).then((Nt) => {
      qe.signal.aborted || (Nt ? _(Ve, St = URL.createObjectURL(Nt), !0) : _(ye, { state: "most" }));
    }).catch(() => qe.signal.aborted || je()), () => {
      qe.abort(), _(Ve, null), St && URL.revokeObjectURL(St);
    };
  }), bn(() => {
    const ee = window.visualViewport, ze = () => {
      e(_e) !== ee.scale && ln(), _(_e, ee.scale, !0), _(Xe, { x: ee.offsetLeft, y: ee.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ee.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ee.removeEventListener(qe, ze);
    };
  });
  function $e(ee, ze, qe) {
    const St = ee.id === s() || qe === e(W) ? o() : l().get(ee.id);
    return St ? Mc(
      {
        x: St.left - e(E),
        y: St.top - e(wt) - e(I),
        w: St.width,
        h: St.height
      },
      ze
    ) : null;
  }
  let bt = window.scrollY, wt = /* @__PURE__ */ J(0);
  Pt(() => {
    o(), bt = window.scrollY;
  });
  let dt = /* @__PURE__ */ J(null);
  const At = /* @__PURE__ */ q(() => e(U)?.id);
  Pt(() => {
    const ee = e(At);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const St = await i()(ee);
        ze && _(dt, St, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Le = 220, ve = 110, Re = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ke = /* @__PURE__ */ J(null), Ne = null, ft = 0;
  const Et = (ee) => e(j)?.querySelectorAll(".frame")[ee];
  function lt() {
    Ne?.cancel(), Ne = null, _(Ke, null);
  }
  async function st(ee, ze) {
    const qe = e(j).querySelector(".frames").getBoundingClientRect(), St = Et(ee).getBoundingClientRect();
    if (lt(), _(xe, ze, !0), Re() || (_(Ke, r()[ee].id, !0), await Cr(), !e(
      j
      // closed meanwhile
    ))) return;
    const Nt = {
      x: St.left - qe.left,
      y: St.top - qe.top,
      w: St.width,
      h: St.height
    }, qt = Et(ee)?.animate({ transform: [Mc(Nt, e(K)[ee]) ?? "none", "none"] }, {
      duration: Le,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!qt) return lt();
    Ne = qt, qt.onfinish = () => Ne === qt && lt();
  }
  let Rt = !1;
  function ht(ee, ze) {
    e(Zt) || (Rt = ze, st(ee, { id: r()[ee].id, at: ee }), e(j).focus({ preventScroll: !0 }));
  }
  async function Je() {
    const ee = e(W);
    _(ue, Jr), await st(ee, null), Rt && e(j) && Et(ee)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function et(ee) {
    const ze = e(W) + ee;
    ze < 0 || ze >= r().length || (lt(), _(xe, { id: r()[ze].id, at: ze }, !0));
  }
  Pt(() => {
    e(W), r().length < 2 && _(xe, null), Cr().then(() => {
      document.activeElement === document.body && e(j)?.focus({ preventScroll: !0 });
    });
  });
  const Lt = 1600;
  let Ut = /* @__PURE__ */ J(!1), Ft = 0;
  function ln() {
    _(Ut, !1), clearTimeout(Ft), Ft = setTimeout(() => _(Ut, !0), Lt);
  }
  const un = 220;
  let Zt = /* @__PURE__ */ J(!1), dn = 0;
  const Rn = 2400, fa = /* @__PURE__ */ q(() => e(ye).state !== null && e(ye).state !== "loading");
  let aa = /* @__PURE__ */ J(!1);
  Pt(() => {
    if (!e(fa)) return;
    _(aa, !0);
    const ee = setTimeout(() => _(aa, !1), Rn);
    return () => {
      clearTimeout(ee), _(aa, !1);
    };
  });
  const xn = /* @__PURE__ */ q(() => e(ye).state !== null && e(ue).scale * e(_e) > 1.01 && !e(Zt) && (e(le) < 0 || e(Oe) === e(de)) && (!e(fa) || e(aa) || !e(Ut)));
  function fn() {
    e(Zt) || (lt(), _(ue, Jr), _(wt, window.scrollY - bt), _(Zt, !0), dn = setTimeout(R(), un));
  }
  function Pn(ee, ze = !1) {
    if (e(Zt)) return;
    if (e(W) < 0) {
      b()(ee, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - ft < ve || (ft = qe, et(ee));
  }
  function Ba(ee) {
    const ze = [...e(j).querySelectorAll("button:not(:disabled)")].filter((Nt) => Nt.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), St = qe >= 0 || document.activeElement === e(j);
    (ee.shiftKey ? qe > 0 : St && qe < ze.length - 1) || (ee.preventDefault(), ze.at(ee.shiftKey ? -1 : 0)?.focus());
  }
  function sn(ee) {
    if (!(ee.altKey || ee.ctrlKey || ee.metaKey)) {
      if (ee.key === "Tab") {
        Ba(ee);
        return;
      }
      if (ee.key === "Escape") {
        e(ue).scale > 1 ? _(ue, Jr) : e(W) >= 0 && !e(Zt) ? Je() : fn();
        return;
      }
      if ((ee.key === "Enter" || ee.key === " ") && ee.target === e(j)) {
        if (ee.preventDefault(), ee.repeat || !e(B)) return;
        e(W) >= 0 ? Je() : ht(Math.max(0, e(G)), !1);
        return;
      }
      ee.key !== "ArrowLeft" && ee.key !== "ArrowRight" || (ee.preventDefault(), Pn(ee.key === "ArrowLeft" ? -1 : 1, ee.repeat));
    }
  }
  function Kt(ee) {
    if (!(ee.button !== 0 || !e(j).contains(ee.target))) {
      if (nt = ee.pointerType === "touch", nt) return oe(ee);
      ee.target.closest(".frame.near") && gt(ee), ee.target.closest(".frame, .lane, .actions") || fn();
    }
  }
  bn(() => ho(fn)), Pt(() => e(W) >= 0 ? ho(() => !e(Zt) && Je()) : void 0), bn(() => (e(j)?.focus(), ln(), () => {
    Ne?.cancel(), re(), clearTimeout(Ft), clearTimeout(dn);
  }));
  var Jt = H0();
  Ct("keydown", vn, sn), Ct("pointerdown", vn, Kt), Ct("pointermove", vn, (ee) => (ln(), ee.pointerType === "touch" ? xt.move(ee) : yt(ee))), Ct("pointerup", vn, Ce), Ct("pointercancel", vn, (ee) => (xt.cancel(ee), He()));
  let Jn, Qn;
  var pn = f(Jt);
  let ra, er;
  Mt(pn, 31, r, (ee) => ee.id, (ee, ze, qe) => {
    var St = L0();
    let Nt, qt;
    var cn = f(St);
    {
      var Dn = (hn) => {
        var wn = R0(), Fn = f(wn);
        a(Fn, () => e(ze), () => e(K)[e(qe)], () => e(qe) === e(G)), C(() => fe(wn, "aria-label", e(qe) === e(W) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(G) ? ", the cover" : ""}`)), Q("click", wn, (rr) => De(e(qe), rr)), y(hn, wn);
      }, ar = (hn) => {
        var wn = P0(), Fn = f(wn);
        a(Fn, () => e(ze), () => e(K)[e(qe)], () => !0), y(hn, wn);
      };
      V(cn, (hn) => {
        e(B) ? hn(Dn) : hn(ar, -1);
      });
    }
    var Kr = v(cn, 2);
    {
      var la = (hn) => {
        var wn = C0();
        let Fn;
        var rr = f(wn);
        {
          var Gr = (xa) => {
            var w = z0(), T = f(w);
            Sl(T), y(xa, w);
          }, Hs = (xa) => {
            var w = O0(), T = f(w);
            Sl(T), Q("click", w, () => d()("cover", e(ze))), y(xa, w);
          };
          V(rr, (xa) => {
            e(qe) === e(G) ? xa(Gr) : xa(Hs, -1);
          });
        }
        var kr = v(rr, 2);
        C(() => Fn = Ge(wn, 1, "tools svelte-5g1i2z", null, Fn, {
          small: e(K)[e(qe)].w < 264,
          tiny: e(K)[e(qe)].w < 130
        })), Q("click", kr, () => d()("remove", e(ze))), y(hn, wn);
      };
      V(Kr, (hn) => {
        e(B) && u() && hn(la);
      });
    }
    C(
      (hn, wn) => {
        Nt = Ge(St, 1, "frame svelte-5g1i2z", null, Nt, hn), qt = Wt(St, "", qt, wn);
      },
      [
        () => ({
          cover: e(qe) === e(G),
          large: e(qe) === e(W),
          top: e(ze).id === e(Ke),
          near: e(qe) === e(le) && e(ue).scale > 1,
          eased: e(qe) === e(le) && e(ot),
          held: e(qe) === e(le) && e(Te) !== null,
          flies: e(qe) === e(G) || l().has(e(ze).id) || e(Zt) && e(qe) === e(W)
        }),
        () => ({
          left: `${e(K)[e(qe)].x ?? ""}px`,
          top: `${e(K)[e(qe)].y ?? ""}px`,
          width: `${e(K)[e(qe)].w ?? ""}px`,
          height: `${e(K)[e(qe)].h ?? ""}px`,
          "--flight": $e(e(ze), e(K)[e(qe)], e(qe)),
          scale: e(qe) === e(le) && e(ue).scale > 1 ? e(ue).scale : null,
          translate: e(qe) === e(le) && e(ue).scale > 1 ? `${e(ue).x}px ${e(ue).y}px` : null
        })
      ]
    ), xh(St, () => Um, () => ({ duration: e(W) >= 0 || Re() ? 0 : 220 })), y(ee, St);
  });
  var Cn = v(pn, 2);
  let Fe;
  var ha = f(Cn);
  {
    var Ir = (ee) => {
      var ze = N0(), qe = f(ze);
      C(() => L(qe, e(ae))), y(ee, ze);
    };
    V(ha, (ee) => {
      e(B) && ee(Ir);
    });
  }
  var Dr = v(ha, 2), wr = f(Dr), sa = v(Dr, 2);
  {
    var Fr = (ee) => {
      var ze = I0(), qe = Ze(ze);
      let St;
      var Nt = f(qe);
      Sl(Nt);
      var qt = v(Nt, 1, !0), cn = v(qe, 2), Dn = f(cn);
      C(() => {
        St = Ge(qe, 1, "crown svelte-5g1i2z", null, St, { on: e(W) === e(G) }), fe(qe, "aria-disabled", e(W) === e(G)), L(qt, e(W) === e(G) ? "Cover" : "Make cover"), L(Dn, e(F) ? "Take out" : "Take out of stack");
      }), Q("click", qe, () => e(W) !== e(G) && d()("cover", e(U))), Q("click", cn, () => d()("remove", e(U))), y(ee, ze);
    }, yr = (ee) => {
      var ze = D0(), qe = v(f(ze)), St = f(qe);
      C(
        (Nt) => {
          ze.disabled = !e(dt)?.day, L(St, Nt);
        },
        [() => e(dt)?.day ? pt(e(dt).count) : ""]
      ), Q("click", ze, () => c()(s())), y(ee, ze);
    };
    V(sa, (ee) => {
      e(W) >= 0 && u() ? ee(Fr) : c() && ee(yr, 1);
    });
  }
  var tr = v(sa, 2);
  {
    var ds = (ee) => {
      var ze = F0();
      C(() => fe(ze, "title", e(B) && e(W) < 0 ? "Show the cover in its folder" : null)), Q("click", ze, () => p()(e(U))), y(ee, ze);
    };
    V(tr, (ee) => {
      p() && !(e(F) && e(W) >= 0) && ee(ds);
    });
  }
  var jr = v(tr, 2);
  {
    var Br = (ee) => {
      var ze = j0(), qe = f(ze);
      C(() => L(qe, S() ? "Put back" : "Take out")), Q("click", ze, () => x()(e(U))), y(ee, ze);
    };
    V(jr, (ee) => {
      x() && (!e(B) || e(W) >= 0) && ee(Br);
    });
  }
  var nr = v(jr, 2);
  {
    var Hr = (ee) => {
      var ze = B0(), qe = f(ze);
      C(() => L(qe, e(B) ? "Reset stack" : "Put back in stack")), Q("click", ze, () => d()("reset")), y(ee, ze);
    }, Bs = /* @__PURE__ */ q(() => e(W) < 0 && u() && (e(B) || c0(u())));
    V(nr, (ee) => {
      e(Bs) && ee(Hr);
    });
  }
  Tn(Cn, (ee) => An?.(ee));
  var qr = v(Cn, 2);
  r0(qr, Lh(() => e(ye), {
    get shown() {
      return e(xn);
    },
    get corner() {
      return e(Xe);
    },
    get pinch() {
      return e(_e);
    }
  }));
  var Ha = v(qr, 2);
  let ya, Yr;
  var oa = f(Ha);
  Tn(oa, (ee) => An?.(ee));
  var xr = v(Ha, 2);
  let Wr, Ur;
  var Qt = f(xr);
  Tn(Qt, (ee) => An?.(ee));
  var Oa = v(xr, 2);
  let Vn;
  var qa = f(Oa);
  Tn(qa, (ee) => An?.(ee)), Un(Jt, (ee) => _(j, ee), () => e(j)), C(
    (ee) => {
      Jn = Ge(Jt, 1, "glass pane svelte-5g1i2z", null, Jn, {
        resting: e(Ut),
        leaving: e(Zt),
        still: h(),
        fixing: g()
      }), fe(Jt, "aria-label", e(Y)), Qn = Wt(Jt, "", Qn, {
        "--leave": "220ms",
        "touch-action": e(_e) > 1.01 ? "auto" : "none"
      }), ra = Ge(pn, 1, "frames svelte-5g1i2z", null, ra, { one: e(W) >= 0, moving: e(Ke) !== null }), er = Wt(pn, "", er, { inset: `${e(I) ?? ""}px ${e(E) ?? ""}px 84px` }), Fe = Ge(Cn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(F) }), L(wr, ee), ya = Ge(Ha, 1, "lane svelte-5g1i2z", null, ya, { narrow: e(F) }), Yr = Wt(Ha, "", Yr, {
        width: "44px",
        left: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), fe(oa, "title", `${e(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), fe(oa, "aria-label", e(W) >= 0 ? "Previous in this stack" : "Previous"), oa.disabled = e(W) >= 0 ? e(W) === 0 : !m(), Wr = Ge(xr, 1, "lane svelte-5g1i2z", null, Wr, { narrow: e(F) }), Ur = Wt(xr, "", Ur, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), fe(Qt, "title", `${e(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), fe(Qt, "aria-label", e(W) >= 0 ? "Next in this stack" : "Next"), Qt.disabled = e(W) >= 0 ? e(W) === r().length - 1 : !k(), Vn = Wt(Oa, "", Vn, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), fe(qa, "title", e(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(dt)?.day ? vr(e(dt).day, e(F) ? "short" : "long") : ""
    ]
  ), Ct("wheel", Jt, Ue), Q("click", oa, () => Pn(-1)), Q("click", Qt, () => Pn(1)), Q("click", qa, fn), Lr(Jt, "clientWidth", (ee) => _(O, ee)), Lr(Jt, "clientHeight", (ee) => _(N, ee)), y(n, Jt), Dt();
}
jt(["click"]);
var Y0 = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), W0 = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), U0 = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), K0 = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function G0(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Gt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = K0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var m = Y0(), k = f(m);
      C(() => L(k, e(s))), y(h, m);
    }, g = (h) => {
      var m = ua(), k = Ze(m);
      {
        var b = (x) => {
          var S = W0(), R = f(S);
          C(
            (O) => L(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(x, S);
        }, p = (x) => {
          var S = U0(), R = f(S), O = f(R), N = v(R, 2), A = f(N);
          C(
            (z) => {
              L(O, z), L(A, e(a).command);
            },
            [() => pt(e(a).worklist)]
          ), y(x, S);
        };
        V(k, (x) => {
          e(a).worklist === 0 ? x(b) : x(p, -1);
        });
      }
      y(h, m);
    };
    V(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  C(() => {
    i.disabled = e(r), L(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), Q("click", i, o), y(n, l), Dt();
}
jt(["click"]);
var X0 = /* @__PURE__ */ M("<button> </button>"), V0 = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), Z0 = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), J0 = /* @__PURE__ */ Xn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Q0 = /* @__PURE__ */ Xn('<path d="m4 4 8 8M12 4l-8 8"></path>'), $0 = /* @__PURE__ */ Xn('<circle cx="8" cy="8"></circle>'), e_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), t_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), n_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), a_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function r_(n, t) {
  It(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null);
  const c = /* @__PURE__ */ q(() => e(r)?.state === "running"), u = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((U) => U.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const U = await Gt.rebuildStatus();
      _(r, U, !0), _(o, null), U.state === "done" && U.started_at !== e(i) && (_(i, U.started_at, !0), t.oncomplete?.());
    } catch (U) {
      _(o, String(U), !0);
    }
  }
  bn(() => {
    g();
  }), Pt(() => {
    if (!e(c)) return;
    const U = setInterval(g, 700);
    return () => clearInterval(U);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Gt.rebuild(), !0);
    } catch (U) {
      _(o, String(U), !0);
    }
  }
  var m = a_(), k = Ze(m), b = f(k), p = f(b), x = v(b, 2);
  {
    var S = (U) => {
      var me = X0();
      let Ee;
      var le = f(me);
      C(() => {
        Ee = Ge(me, 1, "link svelte-1xjbga", null, Ee, { bad: e(r).state === "failed" }), L(le, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), Q("click", me, () => _(s, !0)), y(U, me);
    };
    V(x, (U) => {
      e(r) && e(r).state !== "idle" && U(S);
    });
  }
  var R = v(k, 2), O = f(R), N = f(O), A = f(N), z = v(N, 2);
  {
    var F = (U) => {
      var me = V0(), Ee = f(me);
      C(() => L(Ee, e(o))), y(U, me);
    };
    V(z, (U) => {
      e(o) && U(F);
    });
  }
  var I = v(z, 2), E = f(I);
  {
    var B = (U) => {
      var me = gn();
      C(() => L(me, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(U, me);
    }, Y = (U) => {
      var me = gn("The grid now matches your rules.");
      y(U, me);
    }, G = (U) => {
      var me = gn("This can take a few minutes. You can close this and it carries on.");
      y(U, me);
    };
    V(E, (U) => {
      e(r)?.state === "failed" ? U(B) : e(r)?.state === "done" ? U(Y, 1) : e(c) && U(G, 2);
    });
  }
  var j = v(I, 2);
  {
    var ne = (U) => {
      var me = Z0(), Ee = f(me);
      C(() => L(Ee, e(r).error)), y(U, me);
    };
    V(j, (U) => {
      e(r)?.state === "failed" && U(ne);
    });
  }
  var X = v(j, 2);
  Mt(X, 21, () => e(r)?.steps ?? [], Na, (U, me) => {
    var Ee = t_(), le = f(Ee), ue = f(le), _e = f(ue);
    {
      var Xe = (ct) => {
        var rt = J0();
        y(ct, rt);
      }, ge = (ct) => {
        var rt = Q0();
        y(ct, rt);
      }, Te = (ct) => {
        var rt = $0();
        C(() => fe(rt, "r", e(me).state === "running" ? 4 : 2)), y(ct, rt);
      };
      V(_e, (ct) => {
        e(me).state === "done" ? ct(Xe) : e(me).state === "failed" ? ct(ge, 1) : ct(Te, -1);
      });
    }
    var de = v(le, 2), ye = f(de), Ve = v(ye), it = f(Ve), Me = v(de, 2), Se = f(Me), Ue = v(Me, 2);
    {
      var Ye = (ct) => {
        var rt = e_(), Tt = v(f(rt), 2), Ie = f(Tt);
        C(
          (Qe) => {
            rt.open = e(me).state === "failed", L(Ie, Qe);
          },
          [() => e(me).log.join(`
`)]
        ), y(ct, rt);
      };
      V(Ue, (ct) => {
        e(me).log.length && ct(Ye);
      });
    }
    C(() => {
      Ge(Ee, 1, al(e(me).state), "svelte-1xjbga"), L(ye, a[e(me).name] ?? e(me).name), L(it, `, ${e(me).state ?? ""}`), L(Se, e(me).seconds === null ? "" : e(me).seconds + " s");
    }), y(U, Ee);
  });
  var $ = v(X, 2);
  {
    var ie = (U) => {
      var me = n_(), Ee = v(f(me), 6), le = f(Ee);
      C(() => L(le, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(U, me);
    };
    V($, (U) => {
      e(u) && U(ie);
    });
  }
  var xe = v($, 2), W = f(xe), K = f(W), ae = v(W, 2);
  li(ae), Un(R, (U) => _(l, U), () => e(l)), C(() => {
    b.disabled = e(c), L(p, e(c) ? "Applying…" : "Apply to grid"), L(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(K, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), Q("click", b, h), Ct("close", R, () => _(s, !1)), Q("click", R, (U) => U.target === e(l) && _(s, !1)), Q("click", ae, () => _(s, !1)), y(n, m), Dt();
}
jt(["click"]);
var s_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Tc = /* @__PURE__ */ M("<option> </option>"), o_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), l_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function i_(n, t) {
  It(t, !0);
  let a = se(t, "candidate", 3, null), r = se(t, "saving", 3, !1), s = se(t, "counts", 3, null), o = se(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, N = Zn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const A = `${pt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${N})`;
    return O > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function b(O, N) {
    const A = { ...a(), [O]: N };
    if (O === "column") {
      const z = i[N] ?? ["="];
      z.includes(A.op) || (A.op = z[0]), A.value = d.has(N) ? 0 : "";
    }
    O === "op" && N === "is null" && (A.value = null), O === "value" && d.has(A.column) && (A.value = Number(N) || 0), t.onedit(A);
  }
  var p = ua(), x = Ze(p);
  {
    var S = (O) => {
      var N = s_(), A = f(N), z = f(A), F = v(A, 2);
      C((I) => L(z, `Showing ${I ?? ""}.`), [() => Ko(a()).toLowerCase()]), Q("click", F, function(...I) {
        t.onclear?.apply(this, I);
      }), y(O, N);
    }, R = (O) => {
      var N = l_(), A = f(N), z = f(A), F = f(z);
      F.value = F.__value = "exclude";
      var I = v(F);
      I.value = I.__value = "include";
      var E;
      So(z);
      var B = v(z, 2);
      Mt(B, 21, () => l, Na, (ge, Te) => {
        var de = Tc(), ye = f(de), Ve = {};
        C(() => {
          L(ye, c[e(Te)]), Ve !== (Ve = e(Te)) && (de.value = (de.__value = e(Te)) ?? "");
        }), y(ge, de);
      });
      var Y;
      So(B);
      var G = v(B, 2);
      Mt(G, 21, () => e(g), Na, (ge, Te) => {
        var de = Tc(), ye = f(de), Ve = {};
        C(() => {
          L(ye, u[e(Te)]), Ve !== (Ve = e(Te)) && (de.value = (de.__value = e(Te)) ?? "");
        }), y(ge, de);
      });
      var j;
      So(G);
      var ne = v(G, 2);
      {
        var X = (ge) => {
          var Te = o_();
          C(() => dr(Te, a().value ?? "")), Q("input", Te, (de) => b("value", de.currentTarget.value)), y(ge, Te);
        };
        V(ne, (ge) => {
          e(h) && ge(X);
        });
      }
      var $ = v(ne, 2), ie = f($);
      ie.value = ie.__value = "end";
      var xe = v(ie);
      xe.value = xe.__value = "0";
      var W;
      So($);
      var K = v(A, 2), ae = f(K), U = f(ae), me = f(U), Ee = v(U, 2), le = f(Ee), ue = v(ae, 2), _e = f(ue), Xe = v(ue, 2);
      C(
        (ge, Te, de) => {
          E !== (E = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", to(z, a().decision ?? "exclude")), Y !== (Y = a().column) && (B.value = (B.__value = a().column) ?? "", to(B, a().column)), j !== (j = a().op) && (G.value = (G.__value = a().op) ?? "", to(G, a().op)), W !== (W = ge) && ($.value = ($.__value = ge) ?? "", to($, ge)), L(me, e(k)), fe(Ee, "title", Te), L(le, de), ue.disabled = r(), L(_e, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => tp(a()),
          () => Ko(a())
        ]
      ), Q("change", z, (ge) => b("decision", ge.currentTarget.value)), Q("change", B, (ge) => b("column", ge.currentTarget.value)), Q("change", G, (ge) => b("op", ge.currentTarget.value)), Q("change", $, (ge) => b("at", ge.currentTarget.value)), Q("click", ue, function(...ge) {
        t.onconfirm?.apply(this, ge);
      }), Q("click", Xe, function(...ge) {
        t.onclear?.apply(this, ge);
      }), y(O, N);
    };
    V(x, (O) => {
      a() && t.screen.rule === !1 ? O(S) : a() && O(R, 1);
    });
  }
  y(n, p), Dt();
}
jt(["click", "change", "input"]);
var c_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), u_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), d_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), f_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function h_(n, t) {
  It(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = f_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var p = c_(), x = f(p);
      C(() => L(x, a().length)), y(b, p);
    };
    V(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  Mt(h, 19, a, (b) => b.id, (b, p, x) => {
    var S = u_(), R = f(S), O = f(R), N = v(R, 2), A = f(N), z = v(N, 2);
    let F;
    var I = f(z), E = v(z, 2), B = f(E), Y = v(E, 2), G = f(Y), j = v(G, 2), ne = v(j, 2);
    C(
      (X, $, ie) => {
        L(O, e(x) + 1), fe(N, "title", e(p).predicate), L(A, X), F = Ge(z, 1, "dec svelte-aof9c2", null, F, { exclude: e(p).decision === "exclude" }), L(I, e(p).decision === "exclude" ? "Exclude" : "Keep"), L(B, `${$ ?? ""} files · ${ie ?? ""}`), G.disabled = s() || e(x) === 0, fe(G, "aria-label", `Move rule ${e(x) + 1} up`), j.disabled = s() || e(x) === a().length - 1, fe(j, "aria-label", `Move rule ${e(x) + 1} down`), ne.disabled = s(), fe(ne, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => Ko(e(p).term),
        () => pt(e(p).paths),
        () => Zn(e(p).bytes)
      ]
    ), Q("click", G, () => t.onmove(e(p), e(x) - 1)), Q("click", j, () => t.onmove(e(p), e(x) + 1)), Q("click", ne, () => t.ondelete(e(p))), y(b, S);
  });
  var m = v(h, 2);
  {
    var k = (b) => {
      var p = d_(), x = v(f(p), 6), S = f(x);
      C((R, O) => L(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => pt(r().paths),
        () => Zn(r().bytes)
      ]), y(b, p);
    };
    V(m, (b) => {
      r() && b(k);
    });
  }
  C(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Dt();
}
jt(["click"]);
function Vo(n) {
  return n.k ?? n.s;
}
function gs(n) {
  const t = n.m ?? [n];
  return {
    key: Vo(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function v_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || g_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function g_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Ac(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Ml(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function p_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function m_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Ld(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Ld(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function __(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return m_(n) + `
` + a;
}
function b_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Yn(n[u.from]) !== Yn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, m = null, k = !1, b = js) {
      (!(d === r && g === s && m === o && k === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = m, l = k, i = b), n = u, !(r <= 0) && (a = No(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Kn(t, u, u);
      if (!d) return;
      const g = t[d[0]];
      return c(g) ? null : Nr(n, g.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[Nd(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Kn(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => w_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function Nd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function w_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Nd(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const h = gr(n[d], t, a, r)[s - n[d].from], m = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: m };
  const k = (x) => Math.max(x.x - m, m - x.x - x.w, 0);
  return { at: gr(n[g], t, a, r).reduce(
    (x, S) => k(S) < k(x) ? S : x
  ).index, goal: m };
  function p(x) {
    return Kn(n, x, x)[0];
  }
}
function y_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: p }, x) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: p, end: Math.max(p, Math.min(t, n[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let m = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const p = { year: b.year, y: m, tall: u + (b === g ? 12 * c : 0), slots: Array(12).fill(null) }, x = b === g ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const R = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      p.slots[O] = { ...S, y: m + c + O * x, tall: x };
    }
    return m += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function El({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var x_ = /* @__PURE__ */ M("<b> </b>"), k_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), S_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function M_(n, t) {
  It(t, !0);
  let a = se(t, "months", 19, () => []), r = se(t, "hidden", 3, !1);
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
  ), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ J(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ q(() => y_(a(), e(g), e(l), e(d))), m = /* @__PURE__ */ q(() => e(h).rungs), k = /* @__PURE__ */ q(() => e(i) === null || !e(m).length ? null : El(e(h), e(i))), b = /* @__PURE__ */ q(() => {
    const B = Array.from({ length: 12 }, (Y, G) => ev(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? B.reverse() : B;
  });
  Pt(() => {
    const B = e(o)?.slice(0, 4);
    if (e(c) || !B) return;
    const Y = setTimeout(() => _(d, B, !0), s);
    return () => clearTimeout(Y);
  });
  let p = null;
  Pt(() => {
    r() || !a().length || (p = null, _n(S));
  });
  function x({ day: B, top: Y }) {
    window.scrollTo(0, Y), p = { day: B, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const B = p ? p.day : t.dayAt(window.scrollY);
    B !== void 0 && B?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, B, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (B) => Math.max(0, Math.min(e(l), B.clientY - B.currentTarget.getBoundingClientRect().top));
  function O(B) {
    B.button !== 0 || !e(m).length || (B.preventDefault(), B.currentTarget.setPointerCapture(B.pointerId), _(c, !0), _(i, R(B), !0), x(El(e(h), e(i))));
  }
  function N(B) {
    const Y = e(i);
    _(i, R(B), !0), e(c) && e(i) !== Y && x(El(e(h), e(i)));
  }
  function A(B) {
    _(c, !1), _(i, null), B.pointerType !== "mouse" && _(u, !1);
  }
  function z() {
    e(c) || (_(u, !1), _(i, null));
  }
  var F = S_();
  let I, E;
  Mt(F, 21, () => a().length > 1 ? e(m) : [], (B) => B.year, (B, Y) => {
    const G = /* @__PURE__ */ q(() => e(o)?.startsWith(e(Y).year));
    var j = k_();
    let ne, X;
    var $ = f(j);
    let ie;
    var xe = f($), W = v($, 2);
    Mt(W, 17, () => e(Y).slots, Na, (K, ae, U) => {
      var me = x_();
      let Ee;
      Wt(me, "", {}, { "--slot": U + 1 });
      var le = f(me);
      C(
        (ue) => {
          Ee = Ge(me, 1, "svelte-13u5rpl", null, Ee, ue), L(le, e(ae) ? e(b)[U] : "");
        },
        [
          () => ({
            none: !e(ae),
            here: e(G) && e(ae)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ae) && e(ae).day === e(k)?.day
          })
        ]
      ), y(K, me);
    }), C(
      (K, ae) => {
        ne = Ge(j, 1, "rung svelte-13u5rpl", null, ne, { open: e(h).named && e(Y).year === e(d) }), X = Wt(j, "", X, { "--y": `${e(Y).y ?? ""}px` }), ie = Ge($, 1, "svelte-13u5rpl", null, ie, K), L(xe, ae);
      },
      [
        () => ({
          here: e(G),
          aim: e(k)?.day.startsWith(e(Y).year)
        }),
        () => e(Y).year.slice(2)
      ]
    ), y(B, j);
  }), C(() => {
    I = Ge(F, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), fe(F, "hidden", r()), E = Wt(F, "", E, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ct("pointerenter", F, () => _(u, !0)), Q("pointerdown", F, O), Q("pointermove", F, N), Q("pointerup", F, A), Ct("pointercancel", F, A), Ct("pointerleave", F, z), Lr(F, "clientHeight", (B) => _(l, B)), y(n, F), Dt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const ts = 640, E_ = ts * ts / 2, lr = 32, Rc = 24, Pc = 8, T_ = 3, A_ = 15e3, R_ = 2, P_ = 4, z_ = 80;
function O_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, p = 0, x = 0, S = 0, R = !1, O = !1;
  function N(Y) {
    if (!O) {
      g = Y.slice(0, lr * (R ? s.length : Rc)), h = new Set(g);
      for (let G = g.length - 1; G >= 0; G--) {
        const j = o.get(g[G]);
        j !== void 0 && (o.delete(g[G]), o.set(g[G], j));
      }
      A();
    }
  }
  function A() {
    const Y = performance.now();
    for (; !O && x < T_ && u.length < Pc * 2; ) {
      const G = [];
      for (const j of g)
        if (!(o.has(j) || i.has(j) || Y - (c.get(j) ?? -1 / 0) < A_) && G.push(j) === Pc)
          break;
      if (!G.length) return;
      for (const j of G) i.add(j);
      z(G);
    }
  }
  async function z(Y) {
    x++;
    try {
      const G = await fetch("/g?l=" + Y.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const j = new Uint8Array(await G.arrayBuffer());
      let ne = Y.length;
      Y.forEach((X, $) => {
        if (j[$] !== 1) {
          c.set(X, performance.now()), i.delete(X);
          return;
        }
        u.push({ hash: X, data: j.subarray(ne, ne += E_) });
      });
    } catch {
      for (const G of Y)
        c.set(G, performance.now()), i.delete(G);
    }
    x--, !O && (u.length && !S && (S = requestAnimationFrame(E)), A());
  }
  function F() {
    for (; !R; ) I();
    if (l.length) return l.pop();
    for (const [Y, G] of o)
      if (!(h.has(Y) || m.has(Y)))
        return o.delete(Y), G;
    return null;
  }
  function I() {
    const Y = n.createTexture();
    if (n.bindTexture(r, Y), n.texStorage3D(r, 1, t, ts, ts, lr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(Y), R = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const G = s.push(Y) * lr - lr;
    for (let j = lr - 1; j >= 0; j--) l.push(G + j);
    R = s.length === Rc;
  }
  function E() {
    if (S = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const Y = performance.now() + 2;
    for (; u.length && d.length < P_ && performance.now() < Y; ) {
      for (let G = 0; G < R_ && u.length; ) {
        const { hash: j, data: ne } = u.shift();
        if (i.delete(j), !h.has(j)) continue;
        const X = F();
        if (X === null) {
          c.set(j, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(X / lr)]), n.compressedTexSubImage3D(r, 0, 0, 0, X % lr, ts, ts, 1, t, ne), o.set(j, X), k.add(j), G++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(E)), k.size && !p && (p = setTimeout(B, Math.max(0, b + z_ - performance.now()))), A();
  }
  function B() {
    p = 0, b = performance.now();
    const Y = k;
    k = /* @__PURE__ */ new Set(), a(Y);
  }
  return {
    SIDE: ts,
    want: N,
    /** Where a photograph's is, or null. */
    find(Y) {
      const G = o.get(Y);
      return G === void 0 ? null : { texture: s[Math.floor(G / lr)], layer: G % lr };
    },
    /** These stay where they are until something else is pinned. */
    pin(Y) {
      m = Y;
    },
    stop() {
      O = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Er = 256, zc = Er * Er / 2, C_ = 0.9, ps = 256, L_ = 128, N_ = 64, Oc = 2, I_ = 2, D_ = 5e3, F_ = 8, j_ = 16, B_ = 4, H_ = 5, Cc = 1, Lc = [4, 4, 4, 4, 3, 2], Tl = 21, Ii = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, q_ = 12, Y_ = `#version 300 es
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
}`, W_ = `#version 300 es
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
function ei(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Nc(n, t, { x: a, y: r, w: s, h: o }) {
  return zi(n, t, s, o).map(({ rest: l }) => {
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
const ti = (n) => n > Er * C_;
function U_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Cc) : t * Cc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function K_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, Y_], [n.FRAGMENT_SHADER, W_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function G_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? K_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let m = 0, k = !1, b = !1;
  r.useProgram(o);
  const p = (Ie) => r.getUniformLocation(o, Ie), x = p("size"), S = p("from"), R = p("to"), O = p("turn"), N = p("spread"), A = p("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of Lc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const F = O_(r, l, (Ie) => {
    for (const Qe of Ie) _e.has(Qe) && (ge = !0);
    ge && t.arrived();
  }), I = [];
  let E = 0, B = !1, Y = 0, G = 0;
  function j() {
    for (; !b && !k && !B && E < Oc && E + I.length < Oc + I_; ) {
      const Ie = t.next(N_);
      if (!Ie.length) break;
      for (const Qe of Ie) d.add(Qe);
      X(Ie);
    }
    b || E || I.length || (g.size && !k && !G && Y < F_ && (G = setTimeout(ne, D_ * 2 ** Math.min(Y++, 4))), t.idle());
  }
  function ne() {
    clearTimeout(G), G = 0, B = !1;
    for (const Ie of g) d.delete(Ie);
    g.clear(), j();
  }
  async function X(Ie) {
    E++;
    try {
      const Qe = await fetch("/g?s=" + Ie.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const he = new Uint8Array(await Qe.arrayBuffer()), be = Ie.filter((Ae, Be) => he[Be] === 1);
      be.length && (I.push({ hashes: be, data: he.subarray(Ie.length) }), Y = 0), Ie.forEach((Ae, Be) => he[Be] === 1 || g.add(Ae));
    } catch {
      for (const Qe of Ie) g.add(Qe);
      B = !0;
    }
    E--, !b && (I.length && xe(), j());
  }
  const $ = [];
  let ie = 0;
  function xe() {
    !ie && !b && (ie = requestAnimationFrame(W));
  }
  function W() {
    if (ie = 0, b) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ie = performance.now() + 2;
    let Qe = !1;
    for (; I.length && !k && $.length < B_ && performance.now() < Ie; ) {
      const he = I[0], be = m % ps;
      if (be === 0 && !K()) break;
      const Ae = Math.min(j_, he.hashes.length, ps - be);
      r.bindTexture(i, h[Math.floor(m / ps)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        be,
        Er,
        Er,
        Ae,
        l,
        he.data.subarray(0, Ae * zc)
      );
      for (const Be of he.hashes.splice(0, Ae))
        u.set(Be, m++), ue.has(Be) && (ge = !0);
      he.data = he.data.subarray(Ae * zc), he.hashes.length || I.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    k && (I.length = 0), Qe && t.arrived(), I.length && xe(), j();
  }
  function K() {
    if (h.length >= L_)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Er, Er, ps), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ae = 0, U = 0, me = 0, Ee = 0, le = !0;
  const ue = /* @__PURE__ */ new Set(), _e = /* @__PURE__ */ new Set();
  let Xe = /* @__PURE__ */ new Set(), ge = !1, Te = "";
  function de() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === Te && !le) return !1;
    Te = Ie;
    const { rim: Qe, ink: he, drops: be, shine: Ae, dim: Be } = Ii[Te];
    return r.uniform1f(p("px"), Ee), r.uniform4fv(p("rim"), Qe), r.uniform3fv(p("shadow"), he), r.uniform3fv(p("drops"), be), r.uniform1f(p("shine"), Ae), r.uniform1f(p("dim"), Be), !0;
  }
  function ye(Ie, Qe, he) {
    Qe === U && Ie === me && he === Ee || (U = Qe, me = Ie, Ee = he, a.width = Math.round(Ie * he), a.height = Math.round(Qe * he), a.style.width = Ie + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), le = !0);
  }
  function Ve({ rows: Ie, items: Qe, width: he, look: be, top: Ae, upward: Be, vh: nt, whole: ot, between: xt }) {
    if (b || he <= 0) return;
    const re = window.devicePixelRatio || 1, oe = Math.min(nt * H_, Math.ceil(ot), Math.floor(c / re));
    if (a.hidden = oe <= 0, a.hidden) return;
    ye(he, oe, re), de() && (le = !0);
    const Ce = U_(Ae, nt, U, ot, Be), De = Ae - ae < nt * (Be ? 2 : 0.25) && ae > 0 || ae + U - Ae - nt < nt * (Be ? 0.25 : 2) && ae + U < ot;
    if (!le && (!De || Ce === ae)) return;
    le = !1, ae = Ce, a.style.transform = "translateY(" + ae + "px)";
    const gt = [], yt = xt(ae, ae + U);
    for (let Oe = yt ? yt[0] : 0; yt && Oe <= yt[1]; Oe++) {
      const { top: ut, height: mt } = Ie[Oe];
      for (const { index: kt, x: _t, w: Z, dy: we } of gr(Ie[Oe], Qe, he, be)) {
        const je = { x: _t, y: ut + we, w: Z, h: mt - we };
        gt.push({ index: kt, a: je, b: je, fade: 0 });
      }
    }
    const He = it(gt, Qe, be, ae, ae);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Me(He);
  }
  function it(Ie, Qe, he, be, Ae) {
    const Be = Ee;
    ue.clear(), _e.clear(), Xe = /* @__PURE__ */ new Set(), ge = !1;
    const nt = [[], []];
    let ot = 0;
    const xt = (De, gt, yt, He, Oe, ut, mt) => {
      let kt = u.get(De.s);
      kt === void 0 && (ue.add(De.s), kt = u.get(gt.s), De = gt);
      let _t = kt === void 0 ? null : h[Math.floor(kt / ps)], Z = kt === void 0 ? -1 : kt % ps;
      const we = ti(Math.max(He.w, He.h, Oe.w, Oe.h) * Be);
      if (ut <= 0 && (we || kt === void 0)) {
        const Le = F.find(De.s);
        Le && ({ texture: _t, layer: Z } = Le), we && (Le ? Xe : _e).add(De.s);
      }
      const [je, $e] = ei(De, He.w, He.h), [bt, wt] = He === Oe ? [je, $e] : ei(De, Oe.w, Oe.h), dt = nt[mt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let At = dt.get(_t);
      At || dt.set(_t, At = []), At.push(
        He.x * Be,
        (He.y - be) * Be,
        He.w * Be,
        He.h * Be,
        Oe.x * Be,
        (Oe.y - Ae) * Be,
        Oe.w * Be,
        Oe.h * Be,
        je,
        $e,
        bt,
        wt,
        Z,
        (ut < 0 ? 3 : 5) * Be,
        ut,
        mt,
        yt[0],
        yt[1],
        yt[2],
        Math.min(He.shown ?? He.h, He.h) * Be,
        Math.min(Oe.shown ?? Oe.h, Oe.h) * Be
      ), ot++;
    };
    for (const { index: De, a: gt, b: yt, fade: He } of Ie) {
      const Oe = Qe[De], ut = u.has(Oe.s) ? [0, 0, 0] : t.colour(Oe);
      if (!ut) {
        ue.add(Oe.s);
        continue;
      }
      const mt = ao(he, Oe);
      if (xt(Oe, Oe, ut, gt, yt, mt.length ? 0 : -1, He), !mt.length) continue;
      const kt = Nc(he, mt.length, gt), _t = gt === yt ? kt : Nc(he, mt.length, yt);
      mt.forEach((Z, we) => xt(Z, Oe, ut, kt[we], _t[we], we + 1, He));
    }
    for (const De of nt) De.reverse();
    const re = new Float32Array(ot * Tl);
    let oe = 0;
    for (const De of nt.flat())
      for (const gt of De?.values() ?? [])
        re.set(gt, oe), oe += gt.length;
    const Ce = nt.map(
      (De) => De.filter(Boolean).map(
        (gt) => [...gt].map(([yt, He]) => ({ texture: yt, floats: He.length }))
      )
    );
    return { data: re, passes: Ce };
  }
  function Me({ passes: Ie }) {
    let Qe = 0;
    for (const he of Ie)
      for (const be of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, q_ * Ee), Se(Qe, be.reduce((Ae, { floats: Be }) => Ae + Be, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, 0);
        for (const { texture: Ae, floats: Be } of be)
          r.bindTexture(i, Ae), r.uniform1f(A, h.includes(Ae) ? Er : F.SIDE), Se(Qe, Be), Qe += Be;
      }
  }
  function Se(Ie, Qe) {
    let he = Ie * 4;
    Lc.forEach((be, Ae) => {
      r.vertexAttribPointer(Ae, be, r.FLOAT, !1, Tl * 4, he), he += be * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Tl);
  }
  const Ue = r.createBuffer();
  let Ye = null;
  function ct(Ie, Qe, he, { width: be, top: Ae, vh: Be }) {
    if (b) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, ye(be, Math.max(U, Be), nt), (Ae < ae || Ae + Be > ae + U) && (ae = Ae < ae ? Ae : Ae + Be - U, a.style.transform = "translateY(" + ae + "px)"), de(), le = !0, r.bindBuffer(r.ARRAY_BUFFER, Ue), (Ye?.near !== Ie.near || ge) && (Ye = { near: Ie.near, set: it(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ye.set.data, r.STATIC_DRAW), F.pin(Xe)), r.uniform1f(S, (Qe[0] + Ae - ae) * nt), r.uniform1f(R, (Qe[1] + Ae - ae) * nt), r.uniform1f(O, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ae + U - Ae - Be) * nt), a.width, Math.ceil(Be * nt) + 1), Me(Ye.set), r.disable(r.SCISSOR_TEST);
  }
  function rt() {
    Ye = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(O, 0), le = !0;
  }
  function Tt() {
    b = !0, clearTimeout(G), cancelAnimationFrame(ie), I.length = 0, u.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (Tt(), t.lost());
  }), n.prepend(a), {
    paint: Ve,
    glide: ct,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: rt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Xe.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      Y = 0, B ? ne() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      le = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ge && (le = !0), ge;
    },
    destroy() {
      Tt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const zn = 8, Qr = 18, Mr = 5, Zo = 24, X_ = 3, V_ = 380, Ic = 50, Z_ = 16, Id = (n, t, a) => n + (t - n) * a;
function Al(n, t, a, r, s = () => 0) {
  return zi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = Id(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ts = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Dc = /* @__PURE__ */ new Map();
function J_(n, t) {
  const a = `${n} ${t}`;
  let r = Dc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ii[n];
  r = document.createElement("canvas"), r.width = Math.round((Zo * 2 + 1) * t), r.height = Math.round((zn * 2 + Qr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(zn - u, zn - u, Zo * 2 + 1 - (zn - u) * 2, 200, Mr + u);
  };
  c(0), i.fillStyle = Ts(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Ts(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ts(s, s[3]), i.fill(), Dc.set(a, r), r;
}
function Q_({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function m(A) {
    A && u.add(A), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const E of d) E.draw(z);
      const F = performance.now() + X_, I = [...u].map((E) => ({ one: E, near: a(E.el) }));
      I.sort((E, B) => Number(B.near) - Number(E.near));
      for (const { one: E, near: B } of I) {
        if (!B && performance.now() > F) break;
        u.delete(E), E.draw(z);
      }
      (u.size || d.size) && m();
    });
  }
  function k(A, z) {
    s.set(A, z), s.size > r && s.delete(s.keys().next().value);
  }
  function b(A) {
    const z = o.get(A);
    o.delete(A);
    for (const F of z ?? []) F.came(A);
  }
  function p() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [z, F] of A)
        F ? k(z, F) : o.has(z) && x(z), s.has(z) && b(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        x(A), s.has(A) && b(A);
    }, i;
  }
  function x(A) {
    if (l.has(A)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(A), z.complete && z.naturalWidth) {
      k(A, z);
      return;
    }
    l.set(A, z);
    const F = (I) => {
      l.get(A) === z && (l.delete(A), I && k(A, z), b(A));
    };
    z.decode().then(() => F(!0), () => F(!1));
  }
  function S(A) {
    const z = s.get(A);
    return z ? (s.delete(A), s.set(A, z), !0) : !1;
  }
  function R(A, z, F = null) {
    let I = A.filter((B) => !S(B));
    const E = I.length && F ? p() : null;
    E || I.forEach(x), I = I.filter((B) => !s.has(B));
    for (const B of I)
      o.has(B) || o.set(B, /* @__PURE__ */ new Set()), o.get(B).add(z);
    return E && E.postMessage({ need: I, list: F() }), I;
  }
  function O(A, z) {
    const F = o.get(A);
    F?.delete(z), !(!F || F.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function N() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const z = A.getContext("2d", { willReadFrequently: !0 }), F = /* @__PURE__ */ new Set();
    let I = null, E = !1, B = 0, Y = 0, G = [], j = [];
    const ne = { el: A, came: X, draw: $ };
    function X(W) {
      F.delete(W), F.size || m(ne);
    }
    function $(W, K = !1) {
      if (!I) return;
      const { frames: ae, w: U, h: me, look: Ee, tint: le } = I;
      let ue = !1;
      j = ae.map((Se, Ue) => {
        const Ye = Math.min(1, Math.max(0, (W - Y - Ic - (Ue + 1) * Z_) / V_));
        return ue ||= Ye < 1 && G[Ue] !== B, Id(G[Ue] ?? 0, B, 1 - (1 - Ye) ** 3);
      }), ue ? d.add(ne) : d.delete(ne);
      const _e = window.devicePixelRatio || 1, Xe = Al(Ee, ae.length, U, me, () => 1), ge = Math.ceil(zn - Xe[Xe.length - 1].y), Te = Math.round((U + zn * 2) * _e), de = Math.round((ge + Qr) * _e);
      (A.width !== Te || A.height !== de) && (A.width = Te, A.height = de, A.style.width = U + zn * 2 + "px", A.style.height = ge + Qr + "px", A.style.top = -ge + "px", A.style.left = -zn + "px");
      const ye = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = E ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Te, de), z.setTransform(_e, 0, 0, _e, zn * _e, ge * _e);
      const it = Al(Ee, ae.length, U, me, (Se) => j[Se]);
      for (let Se = it.length - 1; Se >= 0; Se--)
        ie(it[Se], ae[Se], le, Se + 1, ye, _e, Ve, K);
      if (K) return;
      const Me = z.createLinearGradient(0, Mr - 1, 0, Qr);
      Me.addColorStop(0, "rgb(0 0 0 / 0)"), Me.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Me, z.fillRect(-zn, Mr - 1, U + zn * 2, Qr), z.globalCompositeOperation = "source-over";
    }
    function ie({ x: W, y: K, w: ae, h: U }, me, Ee, le, ue, _e, Xe, ge) {
      const { shine: Te, dim: de, rim: ye } = Ii[ue];
      if (ge) {
        const ct = (rt, Tt) => {
          z.beginPath(), z.roundRect(W - rt, K - rt, ae + rt * 2, Qr - K + Mr * 2, Mr + rt), z.fillStyle = Tt, z.fill();
        };
        ct(1, Ts(ye, ye[3])), ct(0, Ts(Ee.map((rt) => rt * (1 - de * le))));
        return;
      }
      const Ve = J_(ue, _e), it = Math.min(Zo, ae / 2 + zn) * _e, Me = Math.min(U, Qr - K), Se = (ct, rt, Tt, Ie, Qe) => z.drawImage(Ve, ct, 0, rt, Qe * _e, Tt, K - zn, Ie, Qe);
      Se(0, it, W - zn, it / _e, zn + Me), Se(Zo * _e, _e, W - zn + it / _e, ae + zn * 2 - it * 2 / _e, zn + 1), Se(Ve.width - it, it, W + ae + zn - it / _e, it / _e, zn + Me);
      const Ue = (ct = 0) => z.roundRect(W, K + ct, ae, Me + Mr, [Mr, Mr, 0, 0]);
      z.save(), z.beginPath(), Ue(), z.fillStyle = Ts(Ee), z.fill(), z.clip();
      const Ye = s.get(me.s);
      if (Ye) {
        const [ct, rt] = ei({ w: Ye.width, h: Ye.height }, ae, U), [Tt, Ie] = [Ye.width * ct, Ye.height * rt], [Qe, he] = [(Ye.width - Tt) / 2, (Ye.height - Ie) / 2];
        z.drawImage(Ye, Qe, he, Tt, Ie * Me / U, W, K, ae, Me);
      }
      z.globalAlpha = Xe ? 0.5 : de * le, z.fillStyle = Xe || "#000", z.fillRect(W, K, ae, Me), Te && (z.beginPath(), Ue(), Ue(1), z.globalAlpha = Te, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function xe() {
      for (const W of F) O(W, ne);
      F.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(W, K, ae, U, me, Ee = null) {
        xe(), I = { frames: W, w: K, h: ae, look: U, tint: me ?? [0.12, 0.12, 0.14] }, A.hidden = !1, g.add(ne), [B, Y, G] = [0, 0, W.map(() => 0)];
        for (const le of R(W.map(({ s: ue }) => ue), ne, Ee)) F.add(le);
        $(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(W, K) {
        I && (Object.assign(I, { w: W, h: K }), $(performance.now()));
      },
      hide() {
        I && (xe(), I = null, E = !1, A.hidden = !0, g.delete(ne), u.delete(ne), d.delete(ne));
      },
      /** Pointed at, or not any more. */
      open(W) {
        !I || B === Number(W) || ([G, B, Y] = [j, Number(W), performance.now()], W || (Y -= Ic), d.add(ne), m(ne));
      },
      /** Selected, or not any more. */
      wash(W) {
        E !== W && (E = W, I && m(ne));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const W = Al(I.look, I.frames.length, I.w, I.h, (K) => j[K]);
        return new Map(I.frames.map(({ id: K }, ae) => [K, W[ae]]));
      }
    };
  }
  return {
    create: N,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, z = !1) {
      if (!A.length && !i) return;
      const I = A.flatMap((E) => E.close ? E.list : []).slice(0, r / 2).reverse().filter((E) => !S(E)).reverse();
      p()?.postMessage({ lists: A.map(({ list: E }) => E), needs: I, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((z) => {
        const F = /* @__PURE__ */ new Set(), I = {
          came(E) {
            F.delete(E), F.size || z();
          }
        };
        for (const E of R(A, I)) F.add(E);
        F.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of g) m(A);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const $_ = 1.35, eb = 1.55, tb = 1.1, nb = 25, ab = 15;
function rb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? nb : ab, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function Fc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Oi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? eb : $_));
  return a ? l.find((i) => s(a(i), a(n)) >= tb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const jc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function sb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function ob({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function lb(n, t, a, r) {
  const s = (b, p) => {
    const x = b.rows[p];
    return gr(x, b.items, b.width, b.look).map(({ index: S, x: R, w: O, dy: N }) => ({
      index: S,
      x: R,
      y: x.top + N,
      w: O,
      h: x.height - N,
      top: x.top
    }));
  }, o = Kn(n.rows, ...a), l = Kn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = cb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: p }) => b + p <= 0 || b >= n.width, m = (b, [p, x]) => b.top + b.height >= p && b.top <= x;
  for (const [b, p] of u) {
    if (!m(n.rows[b], a) && !m(t.rows[p], r)) continue;
    const x = s(n, b), S = s(t, p), R = Math.max(x[0].index, S[0].index), O = Math.min(x[x.length - 1].index, S[S.length - 1].index), N = (A, z) => A[z - A[0].index];
    for (const A of x) {
      const { index: z } = A, F = z >= R && z <= O, I = z < R ? R : O, E = F ? N(S, z) : Bc(A, N(x, I), N(S, I));
      g.push({ index: z, a: A, b: E, only: F ? 0 : -1, fade: F || h(E) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: z } = A;
      if (z >= R && z <= O) continue;
      const F = z < R ? R : O, I = Bc(A, N(S, F), N(x, F));
      g.push({ index: z, a: I, b: A, only: 1, fade: h(I) ? 0 : 1 });
    }
  }
  const k = (b, p, x, S, R) => {
    const [O, N] = Jo(b.rows, i, c);
    for (let A = O; A <= N; A++) {
      if (S.has(A) || !m(b.rows[A], x)) continue;
      const z = ub(b, p, S, A);
      for (const F of s(b, A)) {
        const I = z(F);
        g.push({ index: F.index, a: R < 0 ? F : I, b: R < 0 ? I : F, only: R, fade: R });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), g;
}
function Jo(n, t, a) {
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
function ib(n, t, a) {
  let [r] = Jo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function cb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Jo(n, a, r), [c, u] = Jo(t, a, r), d = [];
  for (let m = l, k = c; m <= i && k <= u; ) {
    const b = Math.min(n[m].to, t[k].to) - Math.max(n[m].from, t[k].from), p = Math.abs(n[m].top + n[m].height / 2 - s);
    b > 0 && d.push({ i: m, j: k, worth: b / (1 + 2 * p / o) }), n[m].to < t[k].to ? m++ : k++;
  }
  d.sort((m, k) => k.worth - m.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: m, j: k } of d)
    g.has(m) || h.has(k) || (g.set(m, k), h.set(k, m));
  return { ofA: g, ofB: h };
}
function Bc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function ub(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; n.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const Hc = 2500, db = 6e4, fb = 1500, qc = 2, hb = 200, Yc = 0.5, vb = 2, gb = 2, pb = 3e3, mb = 4, Wc = 1, Rl = 2, Uc = 4, _b = 3e7, Eo = 1.2, To = 110, bb = 40, wb = 2200, Kc = 120, yb = 450, xb = 4, kb = 80, Gc = 150, Sb = 900, Mb = 4, Eb = 400, ms = 8, Tb = 12, Ab = 4, Rb = 48, Xc = 4, Vc = 1, Pb = 200, Sn = /* @__PURE__ */ new WeakMap();
function zb(n) {
  return Sn.get(n).photo.getBoundingClientRect();
}
function Ob(n) {
  const { cards: t, photo: a, deck: r } = Sn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Cb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = Q_({
    address: $i,
    online: yn,
    seen: (w) => dt.has(Number(w.parentElement?.dataset.index)),
    most: yn ? 1200 : 400
  });
  let h = 0;
  const m = [];
  let k = 0, b = null, p = a.look ?? "plain", x = p, S = a.order ?? null, R = a.beside ?? !1, O = a.tall ?? js, N = Ms(O), A = 0, z = null, F = null, I = null, E = null, B = !1, Y = !1, G = 0, j = 0, ne = 0, X = a.onState || (() => {
  }), $ = !0, ie = 0, xe = !1, W = !1, K = null, ae = !1;
  const U = () => B || m.length > 0;
  function me(w) {
    w.length && !r.length && (k = Math.max(k, Yn(w[0])));
    for (const T of w) (Yn(T) <= k ? r : m).push(T);
    a.folded?.(m.length ? Yn(m[0]) : null, b);
  }
  function Ee(w) {
    if (G <= 0) return;
    const T = s.length, D = Fe ? Fe.began : N;
    if (h = No(s, r, h, G, w, p, S, R, D), s.length > T) {
      const H = s[s.length - 1];
      A = H.top + H.height + On;
      for (const te of s.slice(T)) o.push(...yl(te, r, G, p));
    }
    ue();
  }
  function le() {
    const w = b ? b.reduce((te, pe) => te + (pe.t <= k ? pe.tiles : 0), 0) : F;
    if (w === null || U() || G <= 0 || h >= w) return 0;
    const T = s.length ? h / s.length : Math.max(1, G / N), D = s.length ? A / s.length : N + On, H = Math.round((w - h) / T * D);
    return Math.max(0, Math.min(H, _b - A));
  }
  function ue() {
    n.style.height = A + le() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function _e() {
    return window.scrollY - n.offsetTop;
  }
  function Xe(w) {
    for (const te of [c, i])
      for (let pe = te.length - 1; pe >= 0; pe--)
        if (te[pe].classList.contains("stacked") === w) return te.splice(pe, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const D = document.createElement("div");
    D.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      Sn.get(T).thumbed = !0, Qe(T);
    }), H.addEventListener("error", () => T.classList.add("missing")), D.appendChild(H), T.appendChild(D), Sn.set(T, { img: H, photo: D, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function ge(w, T, D = !1) {
    const H = Sn.get(T);
    for (const te of [H.img, ...H.cards.map((pe) => pe.firstChild)])
      te.complete || te.removeAttribute("src");
    if (Ie(H), H.deck?.hide(), H.asked = H.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(w), wt.delete(w), H.kept = D && !T.contains(document.activeElement), H.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function Te(w) {
    const T = Sn.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((H) => H.firstChild.complete) && w.classList.add("dealt");
  }
  function de(w, T) {
    const D = Sn.get(w);
    for (!d && !D.deck && (D.deck = g.create(), w.insertBefore(D.deck.el, D.photo)); d && D.cards.length < T; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const te = document.createElement("img");
      te.decoding = "async", te.draggable = !1, te.fetchPriority = "low", te.addEventListener("load", () => {
        H.classList.add("in"), Te(w);
      }), te.addEventListener("error", () => Te(w)), H.appendChild(te), w.insertBefore(H, w.firstChild), H.style.setProperty("--deep", String(D.cards.length + 1)), D.cards.push(H);
    }
    D.tally || (D.tally = document.createElement("span"), D.tally.className = "tally-chip", D.tally.textContent = "0", D.photo.appendChild(D.tally));
  }
  function ye(w, T, D, H, te, pe) {
    const ke = Sn.get(w);
    D.length && de(w, D.length), w.classList.remove("dealt"), ke.frames = d ? D : [], ke.w = H, ke.h = te, !d && D.length && ke.deck.show(D, H, te, p, He(T), pe && !oe ? null : () => lt(Number(w.dataset.index)));
    for (const We of ke.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    ke.tally && (ke.tally.firstChild.data = String(T.n));
  }
  function Ve(w, T) {
    const D = zi(p, w.frames.length, w.w, w.h);
    w.frames.forEach((H, te) => {
      const pe = w.cards[te];
      pe.dataset.id = String(H.id), pe.className = T ? "print" : "print prompt", pe.style.setProperty("--rest", Be(D[te].rest)), pe.style.setProperty("--open", Be(D[te].open)), pe.hidden = !1, pe.firstChild.src = $i(H.s);
    });
  }
  const it = /* @__PURE__ */ new Set(), Me = /* @__PURE__ */ new Map();
  let Se = 0;
  const Ue = (w, T) => a.sharp && !it.has(w.s) && jp(w, T.w, T.h, devicePixelRatio);
  function Ye(w = _e(), T = window.innerHeight) {
    if (!a.sharp || !$ || Fe || d && oe >= Eo) return;
    const D = d ? 0 : Math.min(T, oe * Gc) * (xe ? -1 : 1), H = [];
    for (const [te, pe] of l) {
      const ke = Sn.get(pe), We = r[te];
      if (!ke.edge && !Ue(We, ke)) continue;
      const at = ke.y + ke.h / 2 - w - T / 2, tt = Math.abs(at - D) - ke.h / 2, zt = Math.max(ke.w, ke.h) * devicePixelRatio;
      ke.edge && tt > T * 2 ? (Ie(ke), Qe(pe)) : $r(zt) > ke.edge && tt < T && H.push({ el: pe, item: We, away: tt, long: zt });
    }
    H.sort((te, pe) => te.away - pe.away);
    for (const { el: te, item: pe, long: ke } of H.slice(0, xb - Se)) ct(te, pe.s, ke);
  }
  async function ct(w, T, D) {
    const H = Sn.get(w), te = new Image();
    Tt(H), H.coming = te;
    const pe = new Promise((ke, We) => H.halt = We);
    H.edge = $r(D), te.alt = "", te.draggable = !1, te.src = Yo(T, D), Se++;
    try {
      const ke = te.decode().catch((We) => {
        if (H.coming !== te || yn || H.edge === $r(1 / 0)) throw We;
        return H.edge = $r(1 / 0), te.src = Yo(T), te.decode();
      });
      await Promise.race([ke, pe]), H.coming === te && rt(H, T, te);
    } catch {
      H.coming === te && (H.coming = null, H.sharp || (H.edge = 0, it.add(T)));
    }
    Qe(w), Se--, Ye(Ce.top, Ce.vh);
  }
  function rt(w, T, D) {
    w.sharp?.remove(), w.sharp = D, w.coming = null, w.img.after(D), Me.delete(T), Me.set(T, { img: D, edge: w.edge }), Me.size > kb && Me.delete(Me.keys().next().value);
  }
  function Tt(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Ie(w) {
    w.sharp?.remove(), Tt(w), w.sharp = null, w.edge = 0;
  }
  function Qe(w) {
    const T = Sn.get(w), D = r[Number(w.dataset.index)];
    if (!D || !T.thumbed) return;
    const H = !T.sharp && w.classList.contains("backed") && d?.clear(D.s) && Ue(D, T);
    w.classList.toggle("loaded", !H);
  }
  let he = null, be = 0;
  function Ae(w, T) {
    if (!d) return;
    const D = oe === 0;
    if (clearTimeout(be), D || (be = setTimeout(() => {
      !$ || Fe || (oe = 0, Ae(_e(), window.innerHeight));
    }, To)), he && he.tall === N && he.still === D && he.count === s.length && Math.abs(he.top - w) < T / 4) return;
    he = { top: w, tall: N, still: D, count: s.length };
    const te = xe ? -1 : 1, pe = w + T / 2 + oe * Gc * te, [ke, We] = xe ? [Xc, Vc] : [Vc, Xc], at = Kn(s, pe - T * (0.5 + ke), pe + T * (0.5 + We));
    if (!at) return d.want([]);
    const tt = [];
    for (let tn = at[0]; tn <= at[1]; tn++) {
      const va = s[tn], ga = (va.top + va.height / 2 - pe) * te;
      tt.push({ row: va, away: ga < 0 ? -ga * 2 : ga });
    }
    tt.sort((tn, va) => tn.away - va.away);
    const zt = [];
    for (const { row: tn } of tt)
      for (const { index: va, w: ga } of gr(tn, r, G, p))
        (ti(Math.max(ga, tn.height) * devicePixelRatio) || D && zt.length < Pb) && zt.push(r[va].s);
    d.want(zt);
  }
  const Be = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let nt = 0;
  function ot(w = _e()) {
    if (clearTimeout(nt), nt = 0, p === "plain" || !$ || !d) return;
    const T = window.innerHeight, D = w - T / 2, H = Kn(s, D, D + T * 2);
    if (H)
      for (let te = s[H[0]].from; te < s[H[1]].to; te++) {
        const pe = Sn.get(l.get(te));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const ke = l.get(te).classList.contains("backed");
        Ve(pe, oe === 0 && !pe.kept && !ke && dt.has(te));
      }
  }
  let xt = 0, re = 0, oe = 0, Ce = { top: 0, vh: window.innerHeight };
  function De({ top: w, vh: T }) {
    oe < Eo ? (ot(w), Ye(w, T)) : (d || Ye(w, T), clearTimeout(nt), nt = setTimeout(() => {
      oe = 0, ot(), Ye();
    }, To));
  }
  function gt(w, T, D, H, te, pe) {
    let ke = l.get(w);
    const We = r[w];
    if (wt.delete(w)) {
      const at = Sn.get(ke);
      at.w = H, at.h = te, at.deck?.resize(H, te), ke.classList.contains("loaded") || u.push(w);
    }
    if (!ke) {
      const at = ao(p, We);
      ke = Xe(at.length > 0), ke.dataset.index = String(w);
      const tt = Sn.get(ke).img;
      ye(ke, We, at, H, te, pe), tt.fetchPriority = pe ? "high" : "low", ke.classList.remove("loaded", "missing"), tt.src = ws(We.s), tt.complete && tt.naturalWidth && (Sn.get(ke).thumbed = !0, ke.classList.add("loaded"));
      const zt = d?.has(We.s) ?? !1;
      ke.classList.toggle("backed", zt);
      const tn = Ue(We, Sn.get(ke)) ? Me.get(We.s) : null;
      tn && !tn.img.isConnected && tn.edge >= $r(Math.max(H, te) * devicePixelRatio) && (Sn.get(ke).edge = tn.edge, rt(Sn.get(ke), We.s, tn.img)), zt || u.push(w), a.fill && a.fill(ke, We), yt(ke), ke.isConnected || n.appendChild(ke), l.set(w, ke);
    }
    Sn.get(ke).y = D, ke.style.width = H + "px", ke.style.height = te + "px", ke.style.transform = "translate(" + T + "px," + D + "px)";
  }
  function yt(w) {
    Sn.get(w).deck?.wash(w.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function Oe(w, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (Sn.get(w).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function ut() {
    ne = 0;
    const w = performance.now() + mb, T = [];
    for (const H of u) {
      const te = l.get(H);
      te && !te.classList.contains("loaded") && T.push(H);
    }
    T.sort((H, te) => Number(dt.has(te)) - Number(dt.has(H)));
    let D = 0;
    for (; D < T.length && performance.now() < w; ) {
      const H = T[D++];
      Oe(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of T.slice(D)) u.push(H);
    u.length && (ne = requestAnimationFrame(ut));
  }
  const mt = /* @__PURE__ */ new Map(), kt = [];
  let _t = "";
  function Z(w, T) {
    const D = o.length ? Kn(o, w - T, w + T * 2) : null, H = D ? D.join() : "";
    if (H !== _t) {
      _t = H;
      for (const [te, pe] of mt)
        D && te >= D[0] && te <= D[1] || (mt.delete(te), pe.remove(), kt.push(pe));
      for (let te = D?.[0] ?? 0; D && te <= D[1]; te++) {
        if (mt.has(te)) continue;
        const pe = o[te], ke = kt.pop() ?? a.makeHead();
        ke.dataset.head = String(te), we(ke, pe), n.appendChild(ke), mt.set(te, ke);
      }
    }
  }
  function we(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, T.part ? [] : $e(T.at));
  }
  function je() {
    for (const w of mt.values())
      w.remove(), kt.push(w);
    mt.clear(), o.length = 0, _t = "";
  }
  function $e(w) {
    let T = w + 1;
    for (; T < r.length && !$l(r, T, S); ) T++;
    return r.slice(w, T);
  }
  let bt = 0;
  const wt = /* @__PURE__ */ new Set(), dt = /* @__PURE__ */ new Set();
  let At = 0, Le = 0;
  function ve(w, T, D) {
    cancelAnimationFrame(At), At = 0;
    const H = D ? 1 / 0 : performance.now() + gb, te = s[w[0]].from, pe = s[w[1]].to, ke = [];
    for (const nn of l.keys()) (nn < te || nn >= pe) && ke.push(nn);
    const We = [];
    for (let nn = w[0]; nn <= w[1]; nn++) We.push(nn);
    const at = window.innerHeight, tt = (nn) => nn.top < T + at && nn.top + nn.height > T, zt = (nn) => tt(nn) ? 0 : nn.top < T === xe ? 1 : 2;
    We.sort((nn, jn) => zt(s[nn]) - zt(s[jn]) || (xe ? jn - nn : nn - jn)), dt.clear();
    for (const nn of We) {
      if (!tt(s[nn])) break;
      for (let jn = s[nn].from; jn < s[nn].to; jn++) dt.add(jn);
    }
    let tn = !1, va = 0;
    const ga = !Rt(T, at);
    for (const nn of We) {
      const jn = s[nn];
      if (!(!wt.size && l.has(jn.from) && l.has(jn.to - 1))) {
        if (!(ga && tt(jn)) && H < 1 / 0 && (tn = va++ >= vb || performance.now() > H))
          break;
        for (let qs = jn.from; qs < jn.to && ke.length; qs++) {
          const Ys = ke.pop();
          ge(Ys, l.get(Ys), !0);
        }
        Re(jn, tt(jn));
      }
    }
    for (const nn of c) nn.remove();
    for (i.push(...c.splice(0)); ke.length && !(tn ||= performance.now() > H); ) {
      const nn = ke.pop();
      ge(nn, l.get(nn));
    }
    tn && (At = requestAnimationFrame(() => Ke())), u.length && !ne && (ne = requestAnimationFrame(ut));
  }
  function Re(w, T) {
    for (const D of gr(w, r, G, p))
      gt(D.index, D.x, w.top + D.dy, D.w, w.height - D.dy, T);
  }
  function Ke(w = !1) {
    if (!$ || Fe) return;
    const T = window.innerHeight, D = window.scrollY, H = D - n.offsetTop, te = performance.now();
    if (Ce = { top: H, vh: T }, D !== xt) {
      xe = D > 0 && D < xt;
      const tt = Math.max(1, te - re);
      oe += (Math.abs(D - xt) / tt - oe) * (1 - Math.exp(-tt / bb)), xt = ie = D, re = te;
    } else te - re >= To && (oe = 0);
    d?.paint({
      rows: s,
      items: r,
      width: G,
      look: p,
      top: H,
      upward: xe,
      vh: T,
      whole: A,
      between: (tt, zt) => Kn(s, tt, zt)
    }), Ae(H, T), Z(H, T);
    const pe = Rt(H, T), ke = pe ? Yc : xe ? Rl : Wc, We = pe ? Yc : xe ? Wc : Rl, at = Kn(s, H - T * ke, H + T * (1 + We));
    if (at) {
      if (D !== bt && (bt = D, Pn = xe ? Math.max(0, s[at[0]].from - hb) : s[at[0]].from), clearTimeout(Le), !w && oe >= Eo && pe) {
        clearTimeout(nt), Le = setTimeout(Ke, To);
        return;
      }
      oe && st(at, T), ve(at, H, w), ft(at, T), oe || st(at, T), De(Ce);
    }
  }
  const Ne = /* @__PURE__ */ new Map();
  function ft(w, T) {
    if (d || !a.readAhead || oe < Eo) return;
    const D = xe ? -1 : 1, H = Math.min(oe * Sb, T * Mb), te = s[xe ? w[0] : w[1]];
    for (let pe = (xe ? w[0] : w[1]) + D; s[pe] && !(Math.abs(s[pe].top - te.top) > H); pe += D)
      for (let ke = s[pe].from; ke < s[pe].to; ke++) {
        const { s: We } = r[ke];
        if (Ne.has(We)) continue;
        const at = new Image();
        at.fetchPriority = "low", at.src = ws(We), Ne.set(We, at);
      }
    for (const [pe, ke] of Ne) {
      if (Ne.size <= Eb) break;
      ke.complete || ke.removeAttribute("src"), Ne.delete(pe);
    }
  }
  let Et = -1;
  function lt(w) {
    const T = w - w % ms;
    return r.slice(T, T + ms).flatMap((D) => ao(p, D).map(({ s: H }) => H));
  }
  function st(w, T) {
    if (d || !a.readAhead || p === "plain") return;
    const D = xe ? w[0] : w[1];
    if (D === Et) return;
    Et = D;
    const H = (tt) => {
      const [zt, tn] = Kn(s, Ce.top - T * tt, Ce.top + T * (1 + tt)) ?? w;
      return [Math.floor(s[zt].from / ms), Math.ceil(s[tn].to / ms)];
    }, [te, pe] = H(Tb), ke = H(Ab), We = Math.floor(s[D].from / ms), at = [];
    for (let tt = te; tt < pe; tt++) {
      const zt = (tt - We) * (xe ? -1 : 1);
      at.push({ k: tt, away: zt < 0 ? -zt * 2 : zt, close: tt >= ke[0] && tt < ke[1] });
    }
    at.sort((tt, zt) => tt.away - zt.away), at.length = Math.min(at.length, Rb), g.ahead(at.map(({ k: tt, close: zt }) => ({ list: lt(tt * ms), close: zt })), oe > 0);
  }
  function Rt(w, T) {
    const D = d && Kn(s, w, w + T);
    if (!D) return !1;
    const H = s[D[0]].from, te = s[D[1]].to;
    let pe = 0;
    for (let ke = H; ke < te; ke++) d.has(r[ke].s) || pe++;
    return pe <= (te - H) * 0.1;
  }
  function ht(w = _e()) {
    return G <= 0 || !$ ? !1 : A - (w + window.innerHeight) < Hc;
  }
  function Je() {
    return a.readAhead && $ && G > 0 && !U() && r.length < db;
  }
  function et() {
    Je() ? Ft(!0) : d ? d.load() : Lt();
  }
  function Lt() {
    for (let w = 0; w < qc; w++) Jt();
  }
  let Ut = Promise.resolve();
  function Ft(w = !1) {
    return Y || U() || ae || (Y = !0, Ut = fa(w)), Ut;
  }
  function ln(w) {
    typeof w.stacks == "number" ? (F = w.stacks, I = typeof w.total == "number" ? w.total : null, E = w.stacked ?? null) : typeof w.total == "number" && (F = w.total);
  }
  function un(w, T) {
    z === null && (b = w.parts ?? null), me(w.photos), z = w.next, B = z === null, ln(w), Ee(U()), d?.spoil(), Ke(), d?.load(), X({ loading: !T, count: r.length, exhausted: U(), total: F, tiles: I, stacked: E });
  }
  async function Zt() {
    const w = j, T = K;
    let D = !1;
    X({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (w !== j) return;
      const te = [];
      No(te, H.photos, 0, G, H.next === null, p, T.order, T.beside, N);
      const pe = te.findIndex((We) => We.top > window.innerHeight - n.offsetTop), ke = H.photos.slice(0, te[pe < 0 ? te.length - 1 : pe]?.to ?? 0);
      if (await dn(ke, T.pictures), w !== j) return;
      Rn(T.order, T.beside), un(H, !1);
    } catch (H) {
      if (D = !0, w !== j) return;
      Rn(T.order, T.beside), X({ error: String(H) });
    } finally {
      w === j && (Y = !1, X({ loading: !1, count: r.length, exhausted: U(), total: F, tiles: I, stacked: E }), !D && !U() && ht() ? Ft() : D || et());
    }
  }
  function dn(w, T) {
    const D = w.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const te = new Image();
      return T.push(te), te.fetchPriority = "high", te.src = ws(H), te.decode().catch(() => {
      });
    });
    return d || D.push(g.ready(w.flatMap((H) => ao(p, H).map(({ s: te }) => te)))), Promise.race([Promise.all(D), new Promise((H) => setTimeout(H, fb))]);
  }
  function Rn(w, T) {
    K = null, ya(), S = w, R = T;
    for (const [D, H] of Array.from(l)) ge(D, H);
    g.ahead([]), Et = -1, r.length = 0, m.length = 0, k = 0, b = null, a.folded?.(null, null), s.length = 0, je(), u.length = 0, h = 0, A = 0, pn = ha = null, z = null, F = null, I = null, E = null, B = !1, n.style.height = "0px", d?.spoil(), ie = 0, $ && window.scrollTo(0, 0);
  }
  async function fa(w) {
    const T = j;
    let D = !1;
    X({ loading: !w, count: r.length, exhausted: U(), total: F, tiles: I, stacked: E });
    try {
      do {
        const H = await a.fetchPage(z);
        if (T !== j) return;
        un(H, w);
      } while (!U() && ht());
    } catch (H) {
      D = !0, T === j && X({ error: String(H) });
    } finally {
      T === j && (Y = !1, X({ loading: !1, count: r.length, exhausted: U(), total: F, tiles: I, stacked: E }), D || et());
    }
  }
  function aa() {
    m.length && (oa(), k = Yn(m[0]), me(m.splice(0)), Ee(U()), d?.spoil(), Ke(), X({ count: r.length, exhausted: U() }), ht() ? Ft() : et());
  }
  const xn = /* @__PURE__ */ new Set();
  let fn = 0, Pn = 0;
  function Ba(w) {
    for (let T = 0; T < r.length; T++) {
      Pn >= r.length && (Pn = 0);
      const D = w(r[Pn]);
      if (D) return D;
      Pn++;
    }
    return null;
  }
  const sn = () => Ba(({ s: w }) => xn.has(w) || d?.has(w) ? null : w);
  function Kt(w) {
    const T = /* @__PURE__ */ new Set(), D = ({ s: pe }) => !T.has(pe) && !d.asked(pe), H = (pe) => D(pe) ? pe.s : null, te = (pe) => ao(p, pe).find(D)?.s;
    for (const pe of [H, te])
      for (let ke; T.size < w && (ke = Ba(pe)); ) T.add(ke);
    return [...T];
  }
  async function Jt() {
    if (!a.readAhead || a.sparing || fn >= qc) return;
    fn++;
    let w = 0;
    for (let T; $ && !Y && w < 3 && (T = sn()) !== null; ) {
      xn.add(T);
      try {
        await (await fetch(ws(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, xn.delete(T), await new Promise((D) => setTimeout(D, 1e3));
      }
    }
    fn--;
  }
  let Jn = 0;
  function Qn() {
    $ && (ie = window.scrollY, !Jn && (Jn = requestAnimationFrame(() => {
      Jn = 0;
      const w = _e();
      Ke(), Qt && qe(), ht(w) && Ft();
    })));
  }
  let pn = null;
  function ra() {
    const w = Kn(s, _e(), _e() + window.innerHeight), T = [];
    if (w)
      for (const D of s.slice(w[0], w[1] + 1))
        for (let H = D.from; H < D.to; H++)
          T.push({ id: r[H].id, at: H, offset: D.top - _e() });
    return T;
  }
  function er() {
    if (pn?.y === window.scrollY) return [pn.anchor];
    const w = ra(), T = w.filter((D) => D.offset >= n.offsetTop);
    return T.length ? T : w;
  }
  function Cn(w, T = null) {
    ya(), ha = he = null;
    const D = T ?? ra(), H = !d && !w && p === x;
    x = p;
    for (const [We, at] of Array.from(l))
      H && !at.classList.contains("backed") ? wt.add(We) : ge(We, at);
    s.length = 0, je(), u.length = 0, h = 0, A = 0, d?.spoil();
    const te = D.find((We) => We.offset >= n.offsetTop) ?? D[0];
    let pe = pn && pn.y === window.scrollY ? pn.anchor : te;
    if (w) {
      w();
      const We = new Map(r.flatMap((tt, zt) => (tt.m ?? [tt]).map((tn) => [tn.id, zt]))), at = D.filter((tt) => We.has(tt.id)).map((tt) => ({ ...tt, at: We.get(tt.id), by: Math.abs(We.get(tt.id) - tt.at) }));
      pe = at.reduce((tt, zt) => zt.by < tt.by ? zt : tt, at[0]);
    }
    Ee(U());
    const ke = pe && s.find((We) => We.to > pe.at);
    ke && window.scrollY > 0 ? (window.scrollTo(0, ke.top + n.offsetTop - pe.offset), pn = { anchor: pe, y: window.scrollY }) : pn = null, Ke(!0);
    for (const We of wt) ge(We, l.get(We));
    a.laid?.(), ht() && Ft();
  }
  let Fe = null, ha = null;
  const Ir = () => $ && d !== null && Rt(_e(), window.innerHeight);
  function Dr(w, T) {
    const D = w.rows.find((H) => H.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : D.top + D.height / 2, w;
  }
  function wr(w) {
    const T = -tr(w), D = Kn(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: H } = w.rows[D[0]], { to: te } = w.rows[D[1]];
    return (pe) => ib(sa(pe).rows, H, te);
  }
  function sa(w) {
    let T = Fe.views.get(w);
    if (T) return T;
    T = w === Fe.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= No(T.rows, r, 0, G, U(), p, S, R, w);
    const D = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: G, look: p, whole: D.top + D.height + On }), Fe.views.set(w, Dr(T, Fe.anchor)), T;
  }
  function Fr() {
    const w = window.scrollY;
    if (!Fe && ha?.y === w) return ha.anchor;
    if (w <= 0) return { at: -1, y: n.offsetTop };
    const T = (n.offsetTop + window.innerHeight) / 2, [D] = Kn(s, _e() + T, _e() + T), H = (pe) => Math.abs(pe.x + pe.w / 2 - G / 2), { index: te } = gr(s[D], r, G, p).reduce((pe, ke) => H(ke) < H(pe) ? ke : pe);
    return { at: te, y: s[D].top + s[D].height / 2 - _e() };
  }
  function yr(w) {
    const T = performance.now();
    if (!Fe) {
      const D = Fr(), H = n.offsetTop;
      Fe = {
        began: N,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: D,
        size: N,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: H,
        foot: document.documentElement.scrollHeight - H - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(jr)
      }, Fe.a = sa(N), clearTimeout(Le), clearTimeout(nt), cancelAnimationFrame(At);
    }
    Fe.dragged = T - Fe.since < Kc, Fe.since = T, O = w, N = Ms(w);
  }
  const tr = (w) => ob({
    middle: w.middle,
    y: Fe.anchor.y,
    whole: w.whole,
    head: Fe.head,
    foot: U() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ds(w) {
    const T = Fe.dragged && w - Fe.since < Kc;
    let D = T ? O : N;
    if (Fe.b && !T) {
      const { a: { size: H }, b: { size: te } } = Fe;
      if (D > Math.min(H, te) && D < Math.max(H, te)) {
        const pe = wr(Fe.a);
        D = jc(pe(N), pe(H), pe(te)) < 0.5 ? H : te;
      }
    }
    for (Object.assign(Fe, rb(Fe, D, Math.min(40, w - Fe.then), T), { then: w }); ; ) {
      if (!Fe.b) {
        const { size: te, a: pe } = Fe;
        if (te === pe.size) return 0;
        const ke = te > pe.size ? Math.max(te, D) : Math.min(te, D), We = Fc(pe.size, ke, T ? wr(pe) : null);
        if (We === null) return 0;
        Fe.b = sa(We);
      }
      const H = jc(Fe.size, Fe.a.size, Fe.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function jr() {
    const w = performance.now(), T = window.innerHeight, D = window.scrollY;
    if (Math.abs(D - Fe.y) > T) {
      Fe.anchor = Fr();
      for (const zt of Fe.views.values()) Dr(zt, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else D !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (D - Fe.y) });
    Fe.y = D;
    const H = ds(w), { a: te } = Fe, pe = Fe.b ?? te, ke = [te, pe].map(tr), We = (zt) => zt?.a === te && zt.b === pe && zt.spans.every(([tn, va], ga) => -ke[ga] >= tn && T - ke[ga] <= va);
    We(Fe.near) ? Fe.b && Hr(T) : (Fe.near = We(Fe.ahead) ? Fe.ahead : Br(te, pe, T), Fe.ahead = null, nr(Fe.near, T), Bs());
    const { near: at } = Fe, tt = D - Fe.head;
    n.classList.add("zooming"), d.glide(at, ke.map((zt, tn) => zt + at.down[tn]), H, { width: G, top: tt, vh: T }), Ha(ke, H, tt), !Fe.b && Fe.size === N && w - Fe.since > yb ? Yr() : Fe.frame = requestAnimationFrame(jr);
  }
  function Br(w, T, D) {
    const H = D * 0.4, te = [w, T].map(tr).map((We) => [-We - H, D - We + H]), pe = lb(w, T, te[0], te[1]), ke = qr(T, 1, pe);
    return w !== T && ke.push(...qr(w, 0, pe)), { a: w, b: T, near: pe, items: r, look: p, down: te.map(([We]) => We), spans: te, signs: ke };
  }
  function nr(w, T) {
    const [{ down: D }, H] = [w, T / 2 + T * 0.4], te = [];
    for (const { index: pe, a: ke, b: We } of w.near)
      ti(Math.max(ke.w, ke.h, We.w, We.h) * devicePixelRatio) && te.push({ s: r[pe].s, away: Math.abs(We.y + We.h / 2 - D[1] - H) });
    he = null, d.want(te.sort((pe, ke) => pe.away - ke.away).map(({ s: pe }) => pe));
  }
  function Hr(w) {
    if (Fe.ahead) return;
    const { a: T, b: D } = Fe, H = D.size > T.size ? 1 / 0 : 0;
    let te = !1;
    const pe = wr(D), ke = Fc(D.size, H, (We) => Fe.views.has(We) ? pe(We) : te ? H : (te = !0, pe(We)));
    ke !== null && !te && (Fe.ahead = Br(D, sa(ke), w));
  }
  function Bs() {
    for (const { el: w } of Fe.signs) w.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: w }) => w));
  }
  function qr(w, T, D) {
    const H = /* @__PURE__ */ new Map();
    for (const at of D)
      (T ? at.only >= 0 : at.only < 0) && H.set(at.index, at);
    const te = [];
    if (!H.size) return te;
    const pe = Math.max(...H.keys()), ke = Math.min(...H.keys()), We = w.rows.filter((at) => at.to > ke && at.from <= pe);
    for (const at of We.flatMap((tt) => yl(tt, r, G, p))) {
      const tt = H.get(at.at);
      if (!tt) continue;
      const zt = a.makeHead();
      zt.classList.add("adrift"), we(zt, at);
      const tn = T ? tt.b : tt.a;
      at.part && (zt.style.width = at.w + "px"), te.push({ el: zt, box: tt, right: at.x - tn.x, down: at.top - tn.top });
    }
    return te;
  }
  function Ha(w, T, D) {
    for (const { el: H, box: te, right: pe, down: ke } of Fe.signs) {
      const We = te.a.top + w[0], at = te.a.x + (te.b.x - te.a.x) * T + pe, tt = We + (te.b.top + w[1] - We) * T + ke + D;
      H.style.transform = "translate(" + at.toFixed(2) + "px," + tt.toFixed(2) + "px)", te.only && (H.style.opacity = sb(te.only, T).toFixed(3));
    }
  }
  function ya() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: w } of Fe.signs) w.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: w, anchor: T } = Fe, D = Math.round(Fe.head - tr(w));
    if (ya(), w.rows !== s) {
      for (const [H, te] of Array.from(l)) ge(H, te);
      je(), u.length = 0, s.length = 0;
      for (const H of w.rows) {
        s.push(H);
        for (const te of yl(H, r, G, p)) o.push(te);
      }
      h = w.packed, A = w.whole, Ee(U());
    }
    if (pn = null, !$) {
      ie = D;
      return;
    }
    window.scrollY !== D && window.scrollTo(0, D), xt = ie = window.scrollY, re = performance.now(), oe = 0, ha = { anchor: T, y: window.scrollY }, Ke(), a.laid?.(), ht() && Ft();
  }
  function oa() {
    Fe && (Fe.a = sa(N), Yr());
  }
  async function xr() {
    const w = ++j;
    Y = !0, X({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const We = Kn(s, _e(), _e() + window.innerHeight * (1 + Rl));
      return We ? s[We[1]].to : 0;
    }, D = [], H = /* @__PURE__ */ new Map(), te = () => {
      if (!ae || window.scrollY <= 0) return D.length >= T();
      const We = er(), at = We.filter((tt) => H.has(tt.id)).map((tt) => H.get(tt.id));
      return at.length * 2 > We.length && D.length >= Math.max(...at) + 2 * ra().length;
    };
    let pe = null, ke = !1;
    try {
      do {
        const at = await a.fetchPage(pe);
        if (w !== j) return;
        pe === null && (b = at.parts ?? null);
        for (const tt of at.photos) {
          if (ae) for (const zt of tt.m ?? [tt]) H.set(zt.id, D.length);
          D.push(tt);
        }
        pe = at.next, ln(at);
      } while (pe !== null && !te());
      const We = ae ? er() : null;
      ae = !1, Y = !1, z = pe, B = pe === null, Cn(() => {
        r.length = 0, m.length = 0, me(D);
      }, We);
    } catch (We) {
      ke = !0, w === j && X({ error: String(We) });
    } finally {
      w === j && (ke && (Y = !1), X({ loading: !1, count: r.length, exhausted: U(), total: F, tiles: I, stacked: E }), ke || et());
    }
  }
  function Wr() {
    if (!$) return;
    const w = n.clientWidth;
    w === G || w <= 0 || (G = w, Cn());
  }
  let Ur = !1, Qt = null, Oa = 0, Vn = null, qa = !1;
  function ee(w, T) {
    const D = n.getBoundingClientRect();
    return { x: w - D.left, y: T - D.top };
  }
  function ze(w) {
    Vn || (Vn = document.createElement("div"), Vn.className = "marquee", n.appendChild(Vn)), Vn.hidden = !1, Vn.style.width = w.right - w.left + "px", Vn.style.height = w.bottom - w.top + "px", Vn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function qe() {
    if (!Qt) return;
    const { x: w, y: T } = ee(Qt.cx, Qt.cy);
    if (!Qt.live) {
      if (Math.abs(w - Qt.ax) < Uc && Math.abs(T - Qt.ay) < Uc) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const D = {
      left: Math.min(Qt.ax, w),
      right: Math.max(Qt.ax, w),
      top: Math.min(Qt.ay, T),
      bottom: Math.max(Qt.ay, T)
    };
    ze(D), a.sweepMove(xl(s, r, G, D, p).map((H) => r[H]));
  }
  function St(w) {
    if (oa(), qa = !1, !Ur || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: D } = ee(w.clientX, w.clientY), te = xl(s, r, G, { left: T, top: D, right: T, bottom: D }, p);
    Qt = {
      ax: T,
      ay: D,
      cx: w.clientX,
      cy: w.clientY,
      index: te.length ? te[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Nt), window.addEventListener("pointerup", qt), window.addEventListener("pointercancel", qt);
  }
  function Nt(w) {
    Qt && (Qt.cx = w.clientX, Qt.cy = w.clientY, !Oa && (Oa = requestAnimationFrame(() => {
      Oa = 0, qe();
    })));
  }
  function qt(w) {
    if (!Qt) return;
    window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", qt), window.removeEventListener("pointercancel", qt), cancelAnimationFrame(Oa), Oa = 0, Qt.cx = w.clientX, Qt.cy = w.clientY, qe();
    const T = Qt.live;
    Qt = null, Vn && (Vn.hidden = !0), T && (qa = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", St);
  function cn(w) {
    const T = w.target.closest(".tile");
    if (T || !d) return T;
    const { x: D, y: H } = ee(w.clientX, w.clientY), [te] = xl(s, r, G, { left: D, top: H, right: D, bottom: H }, p);
    return te === void 0 ? null : (Ke(!0), l.get(te) ?? null);
  }
  function Dn(w) {
    if (qa) {
      qa = !1;
      return;
    }
    const T = w.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], w);
      return;
    }
    const D = cn(w);
    if (!D || !n.contains(D)) return;
    const H = Number(D.dataset.index), te = r[H];
    te && a.activate && a.activate(te, w, D, H);
  }
  n.addEventListener("click", Dn);
  let ar = null;
  const Kr = matchMedia("(prefers-reduced-motion: reduce)");
  function la(w) {
    const T = Sn.get(w.target.closest(".tile"));
    for (const H of T?.cards ?? []) H.classList.remove("prompt");
    const D = w.type === "pointerover" && w.pointerType === "mouse" && !Kr.matches ? T?.deck : null;
    D !== ar && (ar?.open(!1), D?.open(!0), ar = D);
  }
  n.addEventListener("pointerover", la), n.addEventListener("pointerleave", la);
  const hn = new MutationObserver(g.redraw);
  hn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function wn(w) {
    const T = a.menu && cn(w);
    if (!T) return;
    const D = Number(T.dataset.index);
    r[D] && a.menu(r[D], w, T, D);
  }
  n.addEventListener("contextmenu", wn), window.addEventListener("scroll", Qn, { passive: !0 });
  let Fn = 0;
  const rr = new ResizeObserver(() => {
    clearTimeout(Fn), Fn = setTimeout(Wr, 100);
  });
  rr.observe(n);
  const Gr = new IntersectionObserver(
    (w) => {
      $ && w.some((T) => T.isIntersecting) && Ft();
    },
    { rootMargin: "0px 0px " + Hc + "px 0px" }
  );
  Gr.observe(t);
  let Hs = 3, kr = 0;
  function xa() {
    !a.readAhead || a.sparing || Hs-- <= 0 || (he = null, d = G_(n, {
      next: (w) => $ ? Kt(w) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Ke();
      },
      idle: Lt,
      lost: () => {
        d = null, ya(), Cn(), et(), kr = setTimeout(() => {
          xa(), et();
        }, pb);
      }
    }));
  }
  return G = n.clientWidth, Ft(), xa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      j++, ae = !1;
      for (const D of K?.pictures ?? []) D.complete || D.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: w, beside: T, pictures: [] }, Y = !0, Ut = Zt();
        return;
      }
      Y = !1, Rn(w, T), Ke(), Ft();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== F && (F = T, ue(), X({ total: F }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of mt) a.fillHead(T, o[w], $e(o[w].at));
      if (a.fill)
        for (const [w, T] of l)
          a.fill(T, r[w]), yt(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = O, D = S, H = R) {
      K && (Object.assign(K, { order: D, beside: H }), [D, H] = [S, R]);
      const te = w === p && D === S && H === R;
      if (!(te && T === O)) {
        if (te && (Fe || Ir())) {
          yr(T);
          return;
        }
        p = w, O = T, N = Ms(T), S = D, R = H, G = n.clientWidth, Cn(), et();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== $ && ($ = w, oa(), clearTimeout(nt), w && (window.scrollTo(0, ie), Wr(), Ke(!0), W ? this.refresh() : ht() ? Ft() : et()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return W = !$, W ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : Ut = xr(), Ut);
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
      const T = (H) => H.id === w || H.m?.some((te) => te.id === w);
      let D = 0;
      for (; ; ) {
        for (; D < r.length; D++) if (T(r[D])) return D;
        if (m.length) {
          aa();
          continue;
        }
        if (B) return -1;
        const H = r.length;
        if (await Ft(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      Fe && (oa(), Ke(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), wb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (oa(); w >= h && !U(); ) {
        const te = h;
        if (await Ft(), h === te) break;
      }
      const T = s.find((te) => te.to > w);
      if (!T) return null;
      const D = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + T.top - D)), Ke(!0);
      const H = l.get(w);
      return H ? { item: r[w], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: oa,
    unfold: aa,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      Ur = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const T = j, D = Nr(r, w, S);
      let H = w;
      for (; !$l(r, H, S); ) H--;
      for (; ; ) {
        const te = $e(H), pe = r.length;
        if (U() || H + te.length < pe - Pi) return { from: H, day: D, items: te };
        if (await Ft(), T !== j || r.length === pe) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return r.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      j++, $ = !1, n.removeEventListener("click", Dn), n.removeEventListener("pointerover", la), n.removeEventListener("pointerleave", la), hn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", wn), clearTimeout(nt), n.removeEventListener("pointerdown", St), window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", qt), window.removeEventListener("pointercancel", qt), window.removeEventListener("scroll", Qn), rr.disconnect(), Gr.disconnect(), clearTimeout(Fn), clearTimeout(Le), clearTimeout(kr), cancelAnimationFrame(At), cancelAnimationFrame(ne), ya(), d?.destroy(), cancelAnimationFrame(Oa), Vn?.remove();
    }
  };
}
var Lb = /* @__PURE__ */ M("<small> </small>"), Nb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), Ib = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function Zc(n, t) {
  It(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, js), c = se(t, "active", 3, !0), u = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), g = se(t, "excludedDirs", 19, () => []), h = se(t, "selecting", 3, !1), m = se(t, "selectedKeys", 19, () => []), k = se(t, "onActivate", 3, () => {
  }), b = se(t, "onMenu", 3, null), p = se(t, "onDay", 3, () => {
  }), x = se(t, "onOverride", 3, async () => null), S = se(t, "onExcludeFolder", 3, () => {
  }), R = se(t, "onState", 3, () => {
  }), O = se(t, "onSweepStart", 3, () => {
  }), N = se(t, "onSweepMove", 3, () => {
  }), A = se(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(null), E = null, B = "", Y = "";
  const G = /* @__PURE__ */ q(() => new Set(m())), j = { null: "exclude", exclude: "include", include: "clear" };
  function ne(Z) {
    const we = Z.toLowerCase().startsWith(Ls.toLowerCase()) ? Z.slice(Ls.length + 1) : Z;
    return we.length > 64 ? "…" + we.slice(-64) : we;
  }
  function X(Z) {
    const we = document.createElement("div");
    we.className = "tile-path", Z.appendChild(we);
    const je = document.createElement("button");
    je.className = "chip", je.type = "button", Z.appendChild(je);
    const $e = document.createElement("button");
    $e.className = "dirchip", $e.type = "button", $e.textContent = "Exclude folder", Z.appendChild($e);
  }
  function $(Z, we) {
    const je = Z.querySelector(".tile-path");
    je && (je.textContent = we.p ? ne(we.p) : "");
    const $e = Z.querySelector(".dirchip");
    if ($e) {
      const wt = vd(we.p ?? ""), dt = wt !== "" && Ai(g(), wt);
      $e.hidden = wt === "", $e.disabled = dt, $e.dataset.state = dt ? "exclude" : "none", $e.title = dt ? `Already excluded: ${wt}` : `Exclude everything in ${wt}, subfolders too`;
    }
    const bt = Z.querySelector(".chip");
    bt && (bt.dataset.state = we.o || "none", bt.textContent = we.o === "exclude" ? "Excluded" : we.o === "include" ? "Kept" : "Exclude this file", bt.title = we.o === "exclude" ? "You excluded this file. Click to keep it" : we.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ie = /* @__PURE__ */ q(() => d() === "off" ? null : u()), xe = /* @__PURE__ */ q(() => d() === "beside"), W = b_();
  let K = !0, ae = !1;
  function U() {
    if (K && e(z).clientWidth > 0) {
      const Z = Ms(i());
      W.update(E.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), ae, e(ie), e(xe), Z), K = !1;
    }
    return W;
  }
  const me = (Z) => c() ? U().dayAt(Z) : void 0;
  let Ee = /* @__PURE__ */ J(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function le() {
    K = !0, e(ie) && requestIdleCallback(() => {
      e(z) && e(ie) && _(Ee, U() && ae ? W.months() : []);
    });
  }
  let ue = null;
  function _e(Z) {
    const we = Z.target.closest(".tile");
    if (!we || Z.ctrlKey || Z.altKey || Z.metaKey) return;
    const je = Number(we.dataset.index);
    if (Z.key === "Tab" && Z.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (Z.key === "Enter" || Z.key === " " && h()) {
      Z.preventDefault(), Z.repeat || k()(E.at(je).item, we, je, Z.shiftKey);
      return;
    }
    const $e = U().step(je, Z.key, window.innerHeight - e(z).offsetTop, ue);
    $e && (Z.preventDefault(), ue = $e.goal, $e.at !== je && Xe($e.at));
  }
  async function Xe(Z) {
    ge(Z), E.at(Z).tile || await E.walkTo(Z), E.focus(Z);
  }
  function ge(Z) {
    const { top: we, height: je, lead: $e } = W.rowOf(Z), bt = we - $e, wt = je + $e, dt = h() ? 78 : 14, At = bt + wt + e(z).offsetTop + dt - window.innerHeight;
    window.scrollY > bt ? window.scrollTo(0, bt) : window.scrollY < At && window.scrollTo(0, At);
  }
  function Te() {
    E.finishZoom();
    const Z = U().firstBelow(window.scrollY);
    Z >= 0 && Xe(Z);
  }
  function de(Z) {
    const we = Z.target.closest(".tile"), je = we && E.at(Number(we.dataset.index)).item;
    if (!je) return;
    const $e = je.d ? vr(je.d) : "No date";
    we.setAttribute("role", "button"), we.setAttribute("aria-label", je.n > 1 ? `${$e}, stack of ${je.n}` : $e);
  }
  function ye() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Te), e(z).addEventListener("keydown", _e), e(z).addEventListener("pointerdown", () => ue = null), e(z).addEventListener("focusin", de);
  }
  function Ve(Z) {
    const we = document.createElement("span");
    we.className = "tick", Z.appendChild(we);
  }
  function it(Z, we) {
    Z.dataset.selected = e(G).has(Vo(we)) ? "on" : "off";
  }
  function Me() {
    const Z = document.createElement("div");
    Z.className = "day", Z.setAttribute("role", "heading"), Z.setAttribute("aria-level", "2");
    const we = document.createElement("button");
    we.type = "button", we.className = "day-name", we.tabIndex = -1;
    const je = document.createElement("button");
    return je.type = "button", je.className = "day-all", je.tabIndex = -1, Z.append(we, je), Z;
  }
  function Se(Z, we, je, $e) {
    const bt = tv(we, je);
    Z.replaceChildren(...["date", "weekday", "month", "year"].map((wt) => {
      const dt = document.createElement("span");
      return dt.className = wt, dt.textContent = bt[wt], dt;
    })), Z.classList.toggle("first", je), Z.classList.toggle("leads", $e);
  }
  let Ue = /* @__PURE__ */ J(
    null
    // the next part that is folded away
  ), Ye = /* @__PURE__ */ J(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ct(Z, we) {
    const je = e(Ye).find((wt) => wt.t === we), $e = document.createElement("strong");
    $e.textContent = je?.title ?? "";
    const bt = document.createElement("span");
    bt.textContent = je?.about ?? "", Z.replaceChildren($e, ` ${je?.photos.toLocaleString() ?? ""}`, bt), Z.title = "";
  }
  function rt(Z, { day: we, month: je, w: $e, beside: bt, leads: wt, part: dt = 0 }, At) {
    Z.classList.toggle("beside", bt === !0), Z.classList.toggle("part", dt > 0);
    const [Le, ve] = Z.children;
    if (Le.disabled = dt > 0, dt) return ct(Le, dt);
    bt ? Se(Le, we, je, wt) : Le.replaceChildren(...nv(we, je, $e).flatMap(([ft, Et], lt) => {
      const st = document.createElement("strong");
      return st.textContent = ft, [lt ? " · " : "", st, Et && " " + Et];
    }));
    const Re = we ? vr(we) : "No date";
    Le.title = h() || !we ? "" : `See only ${Re}`;
    const Ke = h() ? At.filter((ft) => e(G).has(Vo(ft))).length : 0, Ne = Ke ? Ke === At.length ? "all" : "some" : "none";
    ve.dataset.state = Ne, ve.title = Ne === "all" ? "Deselect the whole day" : "Select the whole day", ve.setAttribute("aria-label", `Select the whole day, ${Re}`), ve.setAttribute("aria-pressed", Ne === "some" ? "mixed" : String(Ne === "all"));
  }
  bn(() => (E = Cb(e(z), e(F), {
    fetchPage: (Z) => t.fetchPage(Z),
    thumbHash: Mi,
    average: Kv,
    readAhead: !o(),
    sparing: yn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? X : Ve,
    fill: o() ? $ : it,
    look: _n(() => l()),
    tall: _n(() => i()),
    order: _n(() => e(ie)),
    beside: _n(() => e(xe)),
    folded: (Z, we) => {
      _(Ue, Z, !0), _(Ye, we ?? []);
    },
    makeHead: Me,
    fillHead: rt,
    head: ({ day: Z, at: we, part: je }, $e) => {
      !je && $e.target.closest(".day-all, .day-name") && p()(Z, we);
    },
    laid: le,
    menu: b() ? (Z, we, je, $e) => {
      we.preventDefault(), b()(Z, je, $e, we.clientX, we.clientY);
    } : null,
    onState: (Z) => {
      ae = Z.exhausted ?? ae, le(), R()(Z);
    },
    sweepStart: (Z, we) => O()(Z, we),
    sweepMove: (Z) => N()(Z),
    sweepEnd: () => A()(),
    activate: async (Z, we, je, $e) => {
      if (we.target.closest(".dirchip")) {
        S()(Z);
        return;
      }
      if (!we.target.closest(".chip")) {
        k()(Z, je, $e, we.shiftKey);
        return;
      }
      const bt = j[Z.o ?? "null"];
      Z.o = await x()(Z, bt), $(je, Z);
    }
  }), B = a(), Y = r(), E.setSweeping(h()), E.setActive(c()), o() || ye(), () => E?.destroy())), Pt(() => {
    E?.setSweeping(h());
  }), Pt(() => {
    const Z = a(), we = r(), je = s(), $e = c(), bt = l(), wt = i(), dt = e(ie), At = e(xe);
    E && (E.setActive($e), $e && (K = !0, Z !== B ? (B = Z, _(Ee, []), E.setLook(bt, wt), E.reset(dt, At)) : (E.setLook(bt, wt, dt, At), we !== Y && E.regroup()), Y = we, je !== null && E.setTotal(je)));
  });
  function Tt() {
    E?.finishZoom();
  }
  function Ie(Z) {
    return E?.walkTo(Z);
  }
  function Qe() {
    return E?.refresh();
  }
  function he(Z) {
    return E?.at(Z);
  }
  function be(Z) {
    E?.focus(Z);
  }
  async function Ae(Z) {
    return await E?.indexOf(Z) ?? -1;
  }
  function Be(Z) {
    E?.flash(Z);
  }
  function nt(Z, we) {
    return E?.itemsBetween(Z, we) ?? [];
  }
  async function ot(Z) {
    return await E?.dayAround(Z) ?? { from: Z, day: null, items: [] };
  }
  let xt = "";
  Pt(() => {
    const Z = g().join(`
`);
    !E || Z === xt || (xt = Z, E.refill());
  });
  let re = null, oe = !1;
  Pt(() => {
    const Z = m(), we = h();
    !E || Z === re && we === oe || (re = Z, oe = we, E.refill());
  });
  var Ce = {
    finishZoom: Tt,
    walkTo: Ie,
    refresh: Qe,
    tileAt: he,
    focusTile: be,
    indexOf: Ae,
    flash: Be,
    itemsBetween: nt,
    dayAround: ot
  }, De = Ib();
  Ct("resize", vn, () => K = !0);
  var gt = Ze(De);
  {
    var yt = (Z) => {
      {
        let we = /* @__PURE__ */ q(() => !c());
        M_(Z, {
          dayAt: me,
          get months() {
            return e(Ee);
          },
          get hidden() {
            return e(we);
          }
        });
      }
    };
    V(gt, (Z) => {
      e(ie) && Z(yt);
    });
  }
  var He = v(gt, 2);
  Un(He, (Z) => _(I, Z), () => e(I));
  var Oe = v(He, 2);
  let ut;
  var mt = f(Oe);
  Un(mt, (Z) => _(F, Z), () => e(F)), Un(Oe, (Z) => _(z, Z), () => e(z));
  var kt = v(Oe, 2);
  {
    var _t = (Z) => {
      const we = /* @__PURE__ */ q(() => e(Ye).find((Ne) => Ne.t === e(Ue))), je = /* @__PURE__ */ q(() => e(Ye).filter((Ne) => Ne.t > e(Ue)));
      var $e = Nb(), bt = f($e), wt = f(bt), dt = v(wt), At = f(dt), Le = v(bt, 2), ve = f(Le), Re = v(Le, 2);
      {
        var Ke = (Ne) => {
          var ft = Lb(), Et = f(ft);
          C((lt) => L(Et, `Then ${lt ?? ""}`), [
            () => e(je).map((lt) => `${lt.photos.toLocaleString()} ${lt.title.toLowerCase()}`).join(", ")
          ]), y(Ne, ft);
        };
        V(Re, (Ne) => {
          e(je).length && Ne(Ke);
        });
      }
      C(
        (Ne, ft) => {
          L(wt, `Show ${Ne ?? ""} more: `), L(At, ft), L(ve, e(we)?.about);
        },
        [
          () => e(we)?.photos.toLocaleString(),
          () => e(we)?.title.toLowerCase()
        ]
      ), Q("click", bt, () => E.unfold()), y(Z, $e);
    };
    V(kt, (Z) => {
      e(Ue) !== null && c() && Z(_t);
    });
  }
  return C(() => {
    fe(He, "hidden", !c()), ut = Ge(Oe, 1, "canvas", null, ut, { selecting: h() }), fe(Oe, "hidden", !c());
  }), y(n, De), Dt(Ce);
}
jt(["click"]);
const Dd = "photos.stack", Jc = { on: !0, level: null };
function Db(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...Jc };
  }
  return t === null || typeof t != "object" ? { ...Jc } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Fb() {
  return Db(localStorage.getItem(Dd));
}
function Qc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Dd, JSON.stringify(a)), a;
}
function jb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Pl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Bb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Hb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), qb = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Yb = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Wb = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Ub = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Kb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Gb = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Xb = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Vb(n, t) {
  It(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function c(k) {
    const b = t.screen.id === 0 && r().find((p) => p.predicate === k.key)?.term;
    return b ? Ko(b) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : gd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = ua(), h = Ze(g);
  {
    var m = (k) => {
      var b = Xb(), p = f(b), x = f(p), S = f(x);
      {
        var R = (I) => {
          var E = Bb();
          y(I, E);
        };
        V(S, (I) => {
          e(i) && I(R);
        });
      }
      var O = v(S), N = f(O), A = v(O, 3);
      {
        var z = (I) => {
          var E = Hb(), B = f(E);
          C(() => L(B, t.screen.heading[1])), y(I, E);
        };
        V(A, (I) => {
          t.screen.heading[1] && I(z);
        });
      }
      var F = v(p);
      Mt(F, 21, a, Na, (I, E, B) => {
        const Y = /* @__PURE__ */ q(() => e(u).get(e(E).key));
        var G = Gb();
        let j;
        var ne = f(G);
        {
          var X = (ge) => {
            const Te = /* @__PURE__ */ q(() => l().has(e(E).key));
            var de = Yb(), ye = f(de);
            let Ve;
            var it = f(ye);
            {
              var Me = (Se) => {
                var Ue = qb();
                y(Se, Ue);
              };
              V(it, (Se) => {
                e(Te) && Se(Me);
              });
            }
            C(
              (Se) => {
                Ve = Ge(ye, 1, "check svelte-1v3p82v", null, Ve, { on: e(Te) }), fe(ye, "aria-checked", e(Te)), fe(ye, "aria-label", `Tick ${Se ?? ""}`);
              },
              [() => c(e(E))]
            ), Q("click", ye, (Se) => {
              Se.stopPropagation(), t.oncheck(e(E), B, Se.shiftKey);
            }), y(ge, de);
          };
          V(ne, (ge) => {
            e(i) && ge(X);
          });
        }
        var $ = v(ne), ie = f($), xe = f(ie);
        {
          var W = (ge) => {
            var Te = Wb(), de = f(Te);
            C(() => {
              fe(Te, "aria-label", d[e(Y)]), fe(de, "d", e(Y) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ge, Te);
          };
          V(xe, (ge) => {
            e(Y) && ge(W);
          });
        }
        var K = v(ie, 2);
        {
          var ae = (ge) => {
            var Te = Ub(), de = f(Te);
            C(
              (ye) => {
                fe(Te, "aria-pressed", o() === e(E).key), L(de, ye);
              },
              [() => c(e(E))]
            ), y(ge, Te);
          }, U = (ge) => {
            var Te = gn();
            C((de) => L(Te, de), [() => c(e(E))]), y(ge, Te);
          };
          V(K, (ge) => {
            t.screen.sheet !== !1 ? ge(ae) : ge(U, -1);
          });
        }
        var me = v($), Ee = f(me), le = v(me), ue = f(le), _e = v(le);
        {
          var Xe = (ge) => {
            var Te = Kb(), de = f(Te);
            C(() => L(de, e(E).detail ?? "")), y(ge, Te);
          };
          V(_e, (ge) => {
            t.screen.heading[1] && ge(Xe);
          });
        }
        C(
          (ge, Te) => {
            j = Ge(G, 1, "svelte-1v3p82v", null, j, {
              picked: o() === e(E).key,
              clickable: t.screen.sheet !== !1
            }), Ge(ie, 1, `mark ${e(Y) ?? "" ?? ""}`, "svelte-1v3p82v"), fe(ie, "title", d[e(Y)] ?? ""), L(Ee, ge), L(ue, Te);
          },
          [() => pt(e(E).paths), () => Zn(e(E).bytes)]
        ), Q("click", G, () => t.onpick(e(E))), y(I, G);
      }), C(() => L(N, t.screen.heading[0] ?? "")), y(k, b);
    };
    V(h, (k) => {
      a().length && k(m);
    });
  }
  y(n, g), Dt();
}
jt(["click"]);
var Zb = /* @__PURE__ */ Xn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Jb = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), Qb = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), $b = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function $c(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, !1), r = se(t, "action", 3, null), s = se(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  bn(() => (c(), i));
  var u = $b();
  let d;
  var g = f(u);
  {
    var h = (R) => {
      var O = Zb();
      y(R, O);
    };
    V(g, (R) => {
      a() && R(h);
    });
  }
  var m = v(g, 2), k = f(m), b = v(m, 2);
  {
    var p = (R) => {
      var O = Jb(), N = f(O);
      C(() => L(N, r().label)), Q("click", O, () => {
        r().run(), s()();
      }), y(R, O);
    };
    V(b, (R) => {
      r() && R(p);
    });
  }
  var x = v(b, 2);
  {
    var S = (R) => {
      var O = Qb();
      Q("click", O, () => s()()), y(R, O);
    };
    V(x, (R) => {
      a() && R(S);
    });
  }
  Tn(u, (R) => An?.(R)), C(() => {
    d = Ge(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(k, t.text);
  }), Ct("pointerenter", u, i), Ct("pointerleave", u, c), Q("focusin", u, i), Q("focusout", u, c), wa(1, u, () => Cs, () => ({ duration: 180 })), wa(2, u, () => Cs, () => ({ duration: 120 })), y(n, u), Dt();
}
jt(["focusin", "focusout", "click"]);
var ew = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), tw = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), nw = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), aw = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), rw = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), sw = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), ow = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), lw = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), iw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), cw = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), uw = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function dw(n, t) {
  It(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ J(Yt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ J(Yt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ J(Yt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(Yt(/* @__PURE__ */ new Set()));
  async function d(x) {
    _(c, new Set(e(c)).add(x), !0);
    const S = await t.onload(x), R = new Map(e(l)), O = new Set(e(u));
    S ? (R.set(x, S), O.delete(x)) : O.add(x), _(l, R, !0), _(u, O, !0), _(c, new Set([...e(c)].filter((N) => N !== x)), !0);
  }
  function g(x) {
    if (e(i).has(x)) {
      _(i, new Set([...e(i)].filter((S) => S !== x)), !0);
      return;
    }
    _(i, new Set(e(i)).add(x), !0), e(l).has(x) || d(x);
  }
  let h = -1;
  Pt(() => {
    const x = a();
    if (x !== h) {
      h = x, e(i).has(t.root) || _(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const m = /* @__PURE__ */ q(() => {
    const x = [], S = (A, z, F, I, E, B) => {
      const Y = e(l).get(A), G = e(i).has(A);
      if (x.push({
        key: A,
        name: z,
        depth: F,
        paths: I,
        bytes: E,
        deeper: B,
        expanded: G,
        here: Y?.here ?? null,
        truncated: !!Y?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ai(r(), A)
      }), !(!G || !Y))
        for (const j of Y.children)
          S(j.path, j.name, F + 1, j.paths, j.bytes, j.deeper);
    }, R = e(l).get(t.root), O = R ? R.children.reduce((A, z) => A + z.paths, 0) + R.here.paths : 0, N = R ? R.children.reduce((A, z) => A + z.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, O, N, !0), x;
  }), k = 8;
  var b = uw(), p = v(f(b), 2);
  Mt(p, 17, () => e(m), (x) => x.key, (x, S) => {
    var R = cw(), O = Ze(R);
    let N;
    var A = f(O);
    let z;
    var F = v(A, 2);
    {
      var I = (le) => {
        var ue = tw(), _e = f(ue);
        {
          var Xe = (Te) => {
            var de = gn("…");
            y(Te, de);
          }, ge = (Te) => {
            var de = ew(), ye = f(de);
            C(() => fe(ye, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Te, de);
          };
          V(_e, (Te) => {
            e(S).loading ? Te(Xe) : Te(ge, -1);
          });
        }
        C(() => {
          fe(ue, "aria-expanded", e(S).expanded), fe(ue, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), fe(ue, "title", e(S).expanded ? "Close" : "Open");
        }), Q("click", ue, () => g(e(S).key)), y(le, ue);
      }, E = (le) => {
        var ue = nw();
        y(le, ue);
      };
      V(F, (le) => {
        e(S).deeper ? le(I) : le(E, -1);
      });
    }
    var B = v(F, 2);
    {
      var Y = (le) => {
        var ue = aw(), _e = f(ue);
        C(() => L(_e, e(S).key)), y(le, ue);
      }, G = (le) => {
        var ue = rw(), _e = f(ue);
        C(() => {
          fe(ue, "title", `Show the kept files in ${e(S).key ?? ""}`), L(_e, e(S).name);
        }), Q("click", ue, () => t.onpick(e(S))), y(le, ue);
      };
      V(B, (le) => {
        e(S).depth === 0 ? le(Y) : le(G, -1);
      });
    }
    var j = v(B, 2), ne = f(j), X = v(j, 2), $ = f(X), ie = v(X, 2), xe = f(ie);
    {
      var W = (le) => {
        var ue = sw();
        C(() => {
          ue.disabled = o() || e(S).excluded, fe(ue, "aria-label", `Exclude ${e(S).name ?? ""}`), fe(ue, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), Q("click", ue, () => t.onexclude(e(S))), y(le, ue);
      };
      V(xe, (le) => {
        e(S).depth > 0 && le(W);
      });
    }
    var K = v(O, 2);
    {
      var ae = (le) => {
        var ue = ow();
        let _e;
        C((Xe) => _e = Wt(ue, "", _e, Xe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), y(le, ue);
      }, U = (le) => {
        var ue = lw();
        let _e;
        var Xe = f(ue);
        C(
          (ge, Te, de) => {
            _e = Wt(ue, "", _e, ge), L(Xe, `${Te ?? ""} files directly inside · ${de ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => pt(e(S).here.paths),
            () => Zn(e(S).here.bytes)
          ]
        ), y(le, ue);
      };
      V(K, (le) => {
        e(S).expanded && e(S).failed ? le(ae) : e(S).expanded && e(S).here && e(S).here.paths > 0 && le(U, 1);
      });
    }
    var me = v(K, 2);
    {
      var Ee = (le) => {
        var ue = iw();
        let _e;
        C((Xe) => _e = Wt(ue, "", _e, Xe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), y(le, ue);
      };
      V(me, (le) => {
        e(S).truncated && le(Ee);
      });
    }
    C(
      (le, ue, _e) => {
        N = Ge(O, 1, "row svelte-pucy57", null, N, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), z = Wt(A, "", z, le), L(ne, ue), L($, _e);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => pt(e(S).paths),
        () => Zn(e(S).bytes)
      ]
    ), y(x, R);
  }), y(n, b), Dt();
}
jt(["click"]);
var fw = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), hw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), vw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), gw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), pw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), mw = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), _w = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), bw = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function ww(n, t) {
  It(t, !0);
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
        ["headerSide", "Sides", 0, (Y) => Math.floor(Y / 2), 1],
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
  let i = /* @__PURE__ */ J(Yt(cv())), c = /* @__PURE__ */ J(!0), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(Yt(Ei())), g = /* @__PURE__ */ J(Yt(window.innerWidth));
  const h = (Y) => e(d) === "light" ? Y.light : Y.dark, m = (Y) => Y in es ? es : fr, k = (Y) => `rgba(${Y.r}, ${Y.g}, ${Y.b}, ${Y.a})`, b = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
  bn(() => {
    const Y = localStorage.getItem(a);
    if (Y)
      try {
        _(i, pl(JSON.parse(Y)), !0);
        return;
      } catch {
      }
    xi();
  });
  function p(Y) {
    _(i, pl({ ...e(i), ...Y }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function x(Y) {
    _(i, pl(Y), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function S(Y) {
    p({ [Y]: m(Y)[Y] });
  }
  function R() {
    _(d, Ti(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(b)), _(u, !0);
  }
  var N = bw();
  let A;
  var z = f(N), F = v(f(z), 4), I = f(F), E = v(z, 2);
  {
    var B = (Y) => {
      var G = _w();
      {
        const Ve = (Me, Se = Vt, Ue = Vt, Ye = Vt) => {
          var ct = fw();
          let rt;
          C(() => {
            rt = Ge(ct, 1, "undo svelte-1hh0fwb", null, rt, { idle: !Ue() }), fe(ct, "aria-label", `Reset ${Se() ?? ""}`);
          }), Q("click", ct, function(...Tt) {
            Ye()?.apply(this, Tt);
          }), y(Me, ct);
        };
        var j = v(f(G), 2);
        Mt(j, 17, () => r, Na, (Me, Se) => {
          var Ue = vw(), Ye = f(Ue), ct = f(Ye), rt = v(Ye, 2), Tt = f(rt), Ie = v(rt, 2);
          Mt(Ie, 17, () => e(Se).rows, Na, (Qe, he) => {
            var be = /* @__PURE__ */ q(() => rs(e(he), 5));
            let Ae = () => e(be)[0], Be = () => e(be)[1], nt = () => e(be)[2], ot = () => e(be)[3], xt = () => e(be)[4];
            const re = /* @__PURE__ */ q(() => e(i)[Ae()] !== m(Ae())[Ae()]), oe = /* @__PURE__ */ q(() => typeof ot() == "function" ? ot()(e(g)) : ot());
            var Ce = hw();
            let De;
            var gt = f(Ce), yt = f(gt), He = v(gt, 2), Oe = v(He, 2), ut = v(Oe, 2);
            Ve(ut, Be, () => e(re), () => () => S(Ae())), C(() => {
              De = Ge(Ce, 1, "row svelte-1hh0fwb", null, De, { moved: e(re) }), L(yt, Be()), fe(He, "min", nt()), fe(He, "max", e(oe)), fe(He, "step", xt()), fe(He, "aria-label", Be()), dr(He, e(i)[Ae()]), fe(Oe, "min", nt()), fe(Oe, "max", e(oe)), fe(Oe, "step", xt()), fe(Oe, "aria-label", `${Be() ?? ""} value`), dr(Oe, e(i)[Ae()]);
            }), Q("input", He, (mt) => p({ [Ae()]: Number(mt.currentTarget.value) })), Q("input", Oe, (mt) => p({ [Ae()]: Number(mt.currentTarget.value) })), y(Qe, Ce);
          }), C(() => {
            L(ct, e(Se).title), L(Tt, e(Se).note);
          }), y(Me, Ue);
        });
        var ne = v(j, 2), X = f(ne), $ = v(ne, 2), ie = f($), xe = v($, 2);
        Mt(xe, 17, () => iv, Na, (Me, Se) => {
          const Ue = /* @__PURE__ */ q(() => h(e(Se))), Ye = /* @__PURE__ */ q(() => e(i)[e(Ue)]), ct = /* @__PURE__ */ q(() => e(Se).base[e(Ue)]);
          var rt = pw(), Tt = f(rt), Ie = f(Tt), Qe = v(Ie), he = f(Qe), be = v(Tt, 2), Ae = f(be), Be = v(be, 2);
          Mt(Be, 17, () => o, Na, (re, oe) => {
            var Ce = /* @__PURE__ */ q(() => rs(e(oe), 3));
            let De = () => e(Ce)[0], gt = () => e(Ce)[1], yt = () => e(Ce)[2];
            const He = /* @__PURE__ */ q(() => e(Ye)[De()] !== e(ct)[De()]);
            var Oe = gw();
            let ut;
            var mt = f(Oe), kt = f(mt), _t = v(mt, 2), Z = v(_t, 2), we = v(Z, 2);
            Ve(we, gt, () => e(He), () => () => p({
              [e(Ue)]: { ...e(Ye), [De()]: e(ct)[De()] }
            })), C(() => {
              ut = Ge(Oe, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), L(kt, gt()), fe(_t, "max", yt()), fe(_t, "step", yt() === 1 ? 0.01 : 1), fe(_t, "aria-label", `${e(d) ?? ""} ${s[e(Se).dark].title ?? ""} ${gt() ?? ""}`), dr(_t, e(Ye)[De()]), fe(Z, "max", yt()), fe(Z, "step", yt() === 1 ? 0.01 : 1), fe(Z, "aria-label", `${e(d) ?? ""} ${s[e(Se).dark].title ?? ""} ${gt() ?? ""} value`), dr(Z, e(Ye)[De()]);
            }), Q("input", _t, (je) => p({
              [e(Ue)]: {
                ...e(Ye),
                [De()]: Number(je.currentTarget.value)
              }
            })), Q("input", Z, (je) => p({
              [e(Ue)]: {
                ...e(Ye),
                [De()]: Number(je.currentTarget.value)
              }
            })), y(re, Oe);
          });
          var nt = v(Be, 2);
          let ot;
          var xt = f(nt);
          C(
            (re, oe) => {
              L(Ie, `${s[e(Se).dark].title ?? ""} `), L(he, e(d)), L(Ae, s[e(Se).dark].note), ot = Wt(nt, "", ot, re), L(xt, oe);
            },
            [
              () => ({ background: k(e(Ye)) }),
              () => k(e(Ye))
            ]
          ), y(Me, rt);
        });
        var W = v(xe, 2), K = v(f(W), 4);
        let it;
        var ae = f(K), U = f(ae), me = v(ae, 2);
        Ve(me, () => "Blur at the edge", () => e(i).blurEdge !== es.blurEdge, () => () => S("blurEdge"));
        var Ee = v(W, 2), le = v(f(Ee), 4);
        Mt(le, 21, () => l, Na, (Me, Se) => {
          var Ue = /* @__PURE__ */ q(() => rs(e(Se), 2));
          let Ye = () => e(Ue)[0], ct = () => e(Ue)[1];
          var rt = mw(), Tt = f(rt), Ie = f(Tt), Qe = v(Tt);
          C(() => {
            L(Ie, Ye()), L(Qe, ` — ${ct() ?? ""}`);
          }), y(Me, rt);
        });
        var ue = v(Ee, 2), _e = v(f(ue), 4), Xe = f(_e), ge = v(Xe, 2), Te = v(ge, 2), de = f(Te), ye = v(_e, 2);
        C(() => {
          L(X, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ie, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), it = Ge(K, 1, "row toggle svelte-1hh0fwb", null, it, { moved: e(i).blurEdge !== es.blurEdge }), Rh(U, e(i).blurEdge), L(de, e(u) ? "Copied" : "Copy"), dr(ye, e(b));
        }), Q("click", $, R), Q("change", U, (Me) => p({ blurEdge: Me.currentTarget.checked })), Q("click", Xe, () => x(fr)), Q("click", ge, () => x(es)), Q("click", Te, O);
      }
      y(Y, G);
    };
    V(E, (Y) => {
      e(c) && Y(B);
    });
  }
  C(() => {
    A = Ge(N, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), fe(F, "title", e(c) ? "Fold away" : "Open"), L(I, e(c) ? "–" : "+");
  }), ed("innerWidth", (Y) => _(g, Y, !0)), Q("click", F, () => _(c, !e(c))), y(n, N), Dt();
}
jt(["click", "input", "change"]);
function zl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function yw(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function xw(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var kw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Sw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Mw = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Ew = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Tw = /* @__PURE__ */ M("<h2> </h2>"), Aw = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Rw = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Pw = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), zw = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), Ow = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Cw = /* @__PURE__ */ M("<!> <!> <!>", 1), Lw = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Nw = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Iw = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Dw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Fw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), jw = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Bw = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Hw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), qw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Yw = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Ww = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Uw = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Kw = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Gw(n, t) {
  It(t, !0);
  const a = location.pathname === "/tune", r = new ep("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? Mm : D1);
  let o = /* @__PURE__ */ J("grid"), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ J(Yt([])), u = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(Yt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ J(null), m = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), x = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(!1), R = /* @__PURE__ */ J(!1), O = /* @__PURE__ */ J(!1), N = /* @__PURE__ */ J(Yt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(0);
  function E() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let B = /* @__PURE__ */ J(null), Y = /* @__PURE__ */ J(Yt(E())), G = /* @__PURE__ */ J("newest");
  const j = /* @__PURE__ */ q(() => e(G) === "newest" || e(G) === "oldest");
  let ne = /* @__PURE__ */ J(Yt(
    yp()
    // how much each style counts in Best photos, remembered too
  ));
  const X = /* @__PURE__ */ q(() => e(B)?.mix?.sorts.includes(e(G)) ? e(B).mix.groups : null);
  let $ = /* @__PURE__ */ J(Yt(
    av()
    // "above" their days, "beside" them, or "off"
  )), ie = /* @__PURE__ */ J(Yt(Fb())), xe = /* @__PURE__ */ J(Yt(
    l1()
    // how large the photographs are drawn, remembered too
  )), W = /* @__PURE__ */ J(null), K = /* @__PURE__ */ J(null), ae = /* @__PURE__ */ J(null), U = /* @__PURE__ */ J(null), me = /* @__PURE__ */ J(Yt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ q(() => e(ae) ? e(U) : e(K)), le = /* @__PURE__ */ q(() => e(ae) ? e(me) : e(N)), ue = /* @__PURE__ */ q(() => e(o) === "grid" && !e(ae) && e(N).total === null ? e(z) : null);
  let _e = /* @__PURE__ */ J(null), Xe = /* @__PURE__ */ J(!1), ge = /* @__PURE__ */ J(Yt([])), Te = /* @__PURE__ */ J(null), de = null;
  const ye = /* @__PURE__ */ q(() => cc[e(l)]), Ve = /* @__PURE__ */ q(() => e(ye).table !== !1), it = /* @__PURE__ */ q(() => e(Ve) || e(ye).tree === !0), Me = /* @__PURE__ */ q(() => e(ye).sheet !== !1 && (e(d) !== null || !e(it))), Se = /* @__PURE__ */ q(() => ({
    sort: e(G),
    ...e(X) && { mix: hc(fc(e(ne), e(X))) },
    ...Object.fromEntries(Object.entries(e(Y)).filter(([, P]) => P.length > 0))
  })), Ue = /* @__PURE__ */ q(() => ({ ...e(Se), ...Pl(e(ie)) })), Ye = /* @__PURE__ */ q(() => e(Y).kind?.length ? { kind: e(Y).kind } : {}), ct = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(ae)?.day, ...e(Ye) })), rt = /* @__PURE__ */ q(() => ({ ...e(ct), ...Pl(e(ie)) })), Tt = /* @__PURE__ */ q(() => e(ie).on ? "deck" : "plain"), Ie = /* @__PURE__ */ q(() => e(ge).map((P) => P.key)), Qe = /* @__PURE__ */ q(() => p_(e(ge))), he = /* @__PURE__ */ q(() => Ld(e(ie)));
  Pt(() => {
    e(he), _n(() => {
      _(ge, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && _(F, null);
    });
  }), Pt(() => {
    e(Ue), _n(() => {
      _(Te, null);
    });
  });
  const be = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ae = /* @__PURE__ */ q(() => be(e(Se))), Be = /* @__PURE__ */ q(() => be(e(Ue))), nt = /* @__PURE__ */ q(() => e(ye).rule === !1 || e(g).size === 0 ? [] : e(c).filter((P) => e(g).has(P.key)).map((P) => e(ye).toRule(P, e(i))).filter((P) => P && gd(e(m)?.rules ?? [], P) !== "exclude")), ot = /* @__PURE__ */ q(() => (e(m)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), xt = Vh();
  function re(P, ce = null) {
    const { text: Pe, again: vt, soon: Ot } = Ym(P, yn);
    if (yn && ce && vt && e(o) === "grid" && !e(ae) && e(N).total === null) {
      const $t = String(P).includes("/api/") ? "Your photos did not load" : Pe;
      _(
        z,
        {
          text: $t,
          soon: Ot,
          retries: new Set(e(z)?.retries).add(ce)
        },
        !0
      );
      return;
    }
    const rn = new Set(e(A)?.retries);
    ce && vt && rn.add(ce), _(A, { text: Pe, retries: rn }, !0);
  }
  function oe() {
    const { retries: P } = e(A);
    _(A, null);
    for (const ce of P) ce();
  }
  function Ce() {
    for (const P of e(z).retries) P();
  }
  Pt(() => {
    if (!e(ue)?.soon) return;
    const P = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(P);
  });
  async function De(P, ce = null) {
    try {
      return e(A)?.retries.size || _(A, null), await P();
    } catch (Pe) {
      return re(Pe, ce), null;
    }
  }
  function gt(P, { undo: ce = null } = {}) {
    _(F, { text: P, undo: ce }, !0);
  }
  const yt = () => e(Ee)?.refresh();
  async function He(P) {
    const ce = await P;
    return e(A)?.retries.has(yt) && _(A, null), ce;
  }
  function Oe({ error: P, ...ce }) {
    return P && re(P, yt), ce;
  }
  const ut = ad(
    () => {
      _(S, !0), De(async () => {
        const P = e(d), ce = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Pe, value: vt } = await xt(() => Gt.counts(P, ce));
        Pe || (_(m, vt, !0), _(k, P, !0));
      }).finally(() => {
        _(S, !1);
      });
    },
    220
  );
  async function mt() {
    _(b, "loading");
    const P = await De(() => Gt.files());
    _(b, P, !0), _(x, !1), _(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function kt(P = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      _(c, [], !0);
      return;
    }
    _(O, !0);
    const ce = e(ye).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (ce.live = "1");
    const Pe = await De(() => Gt.screen(e(ye).name, ce));
    _(c, Pe?.rows ?? [], !0), _(O, !1);
  }
  let _t = !1;
  Pt(() => {
    e(l), e(o), _n(() => {
      _(u, null), _(d, null), _(i, null), bt(), e(o) === "triage" && (kt(), ut.now(), _t || (_t = !0, mt()));
    });
  }), Pt(() => {
    e(i), _n(() => {
      e(o) === "triage" && (bt(), kt());
    });
  });
  async function Z() {
    await De(
      async () => {
        _(B, await Gt.facets(), !0);
      },
      Z
    );
  }
  bn(Z), Pt(() => {
    if (!e(B)) return;
    const P = e(B).stacking?.levels ?? [];
    _n(() => {
      const ce = jb(e(ie), P);
      ce !== e(ie) && _(ie, Qc(ce), !0);
    });
  });
  function we(P, ce) {
    _(Y, { ...e(Y), [P]: ce }, !0);
  }
  function je(P) {
    if (e(ye).sheet !== !1) {
      if (e(ye).drill && !e(i)) {
        _(u, P.key, !0), _(
          d,
          {
            ...e(ye).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(i, P.key, !0), ut();
        return;
      }
      _(u, P.key, !0), _(
        d,
        {
          ...e(ye).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function $e(P, ce, Pe) {
    const vt = new Set(e(g)), Ot = !vt.has(P.key), rn = Pe && e(h) !== null ? e(c).findIndex((an) => an.key === e(h)) : -1, [$t, en] = rn < 0 ? [ce, ce] : rn < ce ? [rn, ce] : [ce, rn];
    for (let an = $t; an <= en; an++)
      Ot ? vt.add(e(c)[an].key) : vt.delete(e(c)[an].key);
    _(g, vt, !0), _(h, P.key, !0);
  }
  function bt() {
    _(g, /* @__PURE__ */ new Set(), !0), _(h, null);
  }
  function wt(P) {
    _(d, P, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function dt(P = !1) {
    _(d, null), _(u, null), P && _(i, null), ut.now();
  }
  async function At() {
    _(
      x,
      !0
      // the distinct-content number now says so on its face
    ), di(I), await kt(), ut.now();
  }
  async function Le() {
    if (!e(d)) return;
    _(R, !0);
    const P = e(d).at === "end" ? void 0 : 0, ce = await De(() => Gt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ye).id} ${e(ye).title}`
      },
      P
    ));
    _(R, !1), ce && (_(d, null), _(u, null), await At());
  }
  async function ve() {
    const P = e(nt);
    if (!P.length) {
      bt();
      return;
    }
    _(R, !0);
    for (const ce of P)
      if (!await De(() => Gt.addRule({
        column: ce.column,
        op: ce.op,
        value: ce.value,
        decision: "exclude",
        note: `screen ${e(ye).id} ${e(ye).title}`
      }))) break;
    _(R, !1), bt(), _(d, null), _(u, null), await At();
  }
  async function Re(P) {
    if (!P || Ai(e(ot), P)) return;
    _(R, !0);
    const ce = await De(() => Gt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(ye).id} ${e(ye).title}`
    }));
    _(R, !1), ce && await At();
  }
  const Ke = (P) => Re(vd(P.p ?? "")), Ne = (P) => Re(P.key);
  async function ft(P) {
    _(R, !0), await De(() => Gt.deleteRule(P.id)), _(R, !1), await At();
  }
  async function Et(P, ce) {
    _(R, !0), await De(() => Gt.moveRule(P.id, ce)), _(R, !1), await At();
  }
  async function lt() {
    await De(async () => {
      _(B, await Gt.facets(), !0);
    });
  }
  async function st(P, ce) {
    const Pe = await De(() => Gt.override(P.s, ce));
    return Pe ? (_(x, !0), ut(), Pe.decision) : P.o ?? null;
  }
  let Rt = /* @__PURE__ */ J(null);
  const ht = 15e3;
  let Je = !1;
  const et = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Lt = yn && jm() && (et || navigator.serviceWorker.controller) ? Bm({
    onState: (P) => _(Rt, P, !0),
    onSaid: Ft,
    views: Ut
  }) : null;
  function Ut() {
    const P = Pl(e(ie)), ce = (Pe) => ({
      sort: Pe,
      ...e(B)?.mix?.sorts.includes(Pe) && { mix: hc(fc(e(ne), e(B).mix.groups)) }
    });
    return [
      () => Yl("/api/facets"),
      ...[
        { ...ce("newest"), ...P },
        { ...ce("oldest"), ...P },
        { ...ce("best"), ...P },
        ...e(ie).on ? [ce("newest")] : []
      ].map((Pe) => (vt) => Yl("/api/photos", dn(Pe, vt)))
    ];
  }
  function Ft({ signedOut: P, released: ce, changed: Pe }) {
    P ? location.replace("/login") : ce && performance.now() < ht && !e(W) && !e(_e) && !e(Xe) && !e(ae) && !window.scrollY ? location.reload() : Pe && (Je = !0, ln());
  }
  async function ln() {
    !Je || e(W) || (Je = !1, e(ae) && e(K)?.refresh(), e(Ee)?.refresh(), _(B, await Gt.facets().catch(() => null) ?? e(B), !0));
  }
  Pt(() => {
    e(W) || _n(ln);
  });
  let un = !1;
  Pt(() => {
    un || !Lt || !e(B) || e(N).total === null || (un = !0, Lt.start(et).catch(() => {
    }));
  });
  async function Zt() {
    const P = !!Lt?.halt();
    await De(() => Gt.signOut(P)) === null && Lt?.resume();
  }
  const dn = (P, ce) => ({ limit: ce ? 1e3 : 200, ...P, ...ce || {} });
  async function Rn(P) {
    if (e(o) !== "grid") return Gt.page(e(d), P);
    const ce = e(Be), Pe = await He(Gt.photos(dn(e(Ue), P)));
    return e(ge).length && ce === e(Be) && _(ge, v_(e(ge), Pe.photos.map(gs)), !0), Pe;
  }
  const fa = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function aa(P, ce, Pe, vt = !1) {
    if (e(o) === "grid") {
      if (e(Xe) && !e(ae)) {
        if (vt && e(Te) !== null) {
          const Ot = e(K)?.itemsBetween(e(Te), Pe) ?? [];
          _(ge, Ml(e(ge), Ot.map(gs), !fn(P)), !0);
        } else
          _(ge, Ac(e(ge), gs(P)), !0);
        _(Te, Pe, !0);
        return;
      }
      xn(P, ce, Pe);
      return;
    }
    De(() => Gt.revealOrigin(P.id));
  }
  function xn(P, ce, Pe) {
    _(
      W,
      {
        name: P.k ?? null,
        frames: fa(P),
        cover: P.id,
        origin: ce && zb(ce),
        prints: ce ? Ob(ce) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const fn = (P) => e(ge).some((ce) => ce.key === Vo(P));
  function Pn(P, ce) {
    de = {
      from: e(ge),
      adding: P === null || !fn(P)
    }, ce !== null && _(Te, ce, !0);
  }
  function Ba(P) {
    _(ge, Ml(de.from, P.map(gs), de.adding), !0);
  }
  function sn() {
    de = null;
  }
  function Kt() {
    _(ge, [], !0), _(Te, null);
  }
  function Jt() {
    const P = e(ge);
    Kt(), !(P.length < 2) && gt("Selection cleared", {
      undo: () => {
        _(Xe, !0), _(ge, P, !0);
      }
    });
  }
  function Jn(P, ce) {
    _(Xe, !0), _(ge, Ac(e(ge), gs(P)), !0), _(Te, ce, !0);
  }
  async function Qn(P, ce = !1) {
    const Pe = e(Be), { from: vt, items: Ot } = await e(K)?.dayAround(P) ?? { from: P, items: [] };
    !Ot.length || Pe !== e(Be) || (_(Xe, !0), _(ge, Ml(e(ge), Ot.map(gs), ce || !Ot.every(fn)), !0), _(Te, vt, !0));
  }
  function pn(P, ce) {
    e(Xe) ? Qn(ce) : P && St({ day: P }, ce);
  }
  const ra = /* @__PURE__ */ q(() => e(W) !== null && zl(e(W).at, -1, e(le).count, e(le).exhausted) !== null), er = /* @__PURE__ */ q(() => e(W) !== null && zl(e(W).at, 1, e(le).count, e(le).exhausted) !== null), Cn = 120;
  let Fe = !1, ha = 0;
  async function Ir(P, ce = !1) {
    const Pe = performance.now();
    if (!e(W) || Fe || ce && Pe - ha < Cn) return;
    const vt = zl(e(W).at, P, e(le).count, e(le).exhausted);
    if (vt !== null) {
      ha = Pe, Fe = !0;
      try {
        const Ot = await e(Ee)?.walkTo(vt);
        if (!Ot || !e(W)) return;
        xn(Ot.item, Ot.tile, vt), e(W).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  Pt(() => {
    const P = e(W)?.at;
    if (P === void 0 || yn && !e(W).still) return;
    const ce = setTimeout(
      () => {
        for (const Pe of [P + 1, P - 1]) {
          const vt = Pe >= 0 && Pe < e(le).count ? e(Ee)?.tileAt(Pe)?.item : null;
          vt && !(yn && vt.m) && (new Image().src = Yo(vt.s));
        }
      },
      200
    );
    return () => clearTimeout(ce);
  });
  async function Dr() {
    const P = e(W)?.at ?? null;
    _(W, null), await Cr(), P !== null && e(Ee)?.focusTile(P);
  }
  function wr(P) {
    De(() => Gt.revealPhoto(P.id));
  }
  let sa = /* @__PURE__ */ J(!1);
  const Fr = (P) => yr(() => Gt.fixStack(P));
  async function yr(P) {
    if (e(sa)) return !1;
    _(sa, !0);
    try {
      return await De(async () => (await P(), !0)) ? (e(
        ae
        // hidden, so it waits until it is shown
      ) && e(K)?.refresh(), await e(Ee)?.refresh(), !0) : !1;
    } finally {
      _(sa, !1);
    }
  }
  async function tr(P, ce) {
    const { frames: Pe, cover: vt, taken: Ot } = e(W), rn = P === "cover" ? o0(Pe, ce) : P === "remove" ? l0(ce) : i0(Pe, Ot);
    if (!await Fr(rn)) return;
    gt(P === "reset" && Pe.length === 1 ? "Put back in its stack" : jr[P]);
    const $t = P === "remove" ? Pe.filter((an) => an.id !== ce.id) : Pe, en = P === "cover" ? ce : $t.find((an) => an.id === vt) ?? $t[0];
    await ds(en) && (e(W).taken = P === "remove" ? [...Ot, ce.s] : P === "reset" ? [] : Ot);
  }
  async function ds(P) {
    if (!e(W)) return !1;
    const ce = P ? await e(Ee)?.indexOf(P.id) ?? -1 : -1;
    if (!e(W)) return !1;
    if (ce < 0)
      return _(W, null), !1;
    const { item: Pe, tile: vt } = e(Ee).tileAt(ce);
    return xn(Pe, vt, ce), e(W).still = !0, !0;
  }
  const jr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Br = "out", nr = /* @__PURE__ */ q(() => e(Y).kind?.includes(Br) ?? !1);
  async function Hr(P, ce) {
    if (!await yr(() => Gt.takeOut(P, ce))) return !1;
    gt(`${pt(P.length)} ${P.length === 1 ? "photo" : "photos"} ${ce ? "taken out" : "put back"}`, { undo: () => Hr(P, !ce) }), await Z();
    const Pe = e(B)?.dimensions.find((vt) => vt.name === "kind")?.options ?? [];
    return e(nr) && !Pe.some((vt) => vt.value === Br) && we("kind", []), !0;
  }
  async function Bs() {
    await Hr(e(ge).flatMap((P) => P.shas), !e(nr)) && Kt();
  }
  async function qr(P) {
    const { frames: ce, cover: Pe } = e(W);
    if (!await Hr([P.s], !e(nr))) return;
    const vt = ce.filter((Ot) => Ot.id !== P.id);
    await ds(vt.find((Ot) => Ot.id === Pe) ?? vt[0]);
  }
  let Ha = /* @__PURE__ */ J([]), ya = !1;
  const Yr = /* @__PURE__ */ q(() => yw(e(ge).length ? e(Ha) : [], e(Y)));
  Pt(() => {
    e(ge), yn || _n(oa);
  });
  async function oa() {
    if (ya) return;
    ya = !0;
    let P = null;
    try {
      for (; P !== e(ge); )
        P = e(ge), _(Ha, P.length ? (await Gt.whoIn(P.flatMap((ce) => ce.shas))).people : []);
    } catch {
      _(Ha, []);
    } finally {
      ya = !1;
    }
  }
  async function xr({ id: P, name: ce }) {
    const Pe = e(ge).flatMap(($t) => $t.shas);
    let vt;
    if (!await yr(async () => vt = await Gt.notIn(P, Pe))) return;
    Kt(), gt(`${ce} taken off ${pt(vt.photos)} ${vt.photos === 1 ? "photo" : "photos"}`, { undo: () => Wr(P, ce, Pe, vt) }), await Z();
    const Ot = e(B)?.dimensions.find(($t) => $t.name === "person")?.options ?? [], rn = xw(e(Y), Ot.map(($t) => $t.value));
    rn && we("person", rn);
  }
  async function Wr(P, ce, Pe, vt) {
    await yr(() => Gt.undoNotIn(vt.undo)) && (gt(`${ce} put back`), await De(async () => {
      let Ot = !1;
      for (; ; ) {
        const { people: rn, matching: $t } = await Gt.whoIn(Pe);
        if (!$t || rn.find((en) => en.id === P)?.photos >= vt.photos) break;
        Ot = !0, await new Promise((en) => setTimeout(en, 1e3));
      }
      Ot && await e(Ee)?.refresh();
    }), await Z());
  }
  async function Ur() {
    const [P] = e(ge)[0].ids, { photos: ce } = e(Qe);
    if (!await Fr(s0(e(ge)))) return;
    Kt(), gt(`Stacked ${pt(ce)} photos`);
    const Pe = await e(K)?.indexOf(P) ?? -1;
    Pe >= 0 && e(K).flash(Pe);
  }
  function Qt(P, ce, Pe, vt, Ot) {
    _(_e, { item: P, tile: ce, at: Pe, x: vt, y: Ot }, !0);
  }
  function Oa() {
    const P = e(_e)?.at ?? null;
    _(_e, null), P !== null && e(Ee)?.focusTile(P);
  }
  function Vn({ item: P, tile: ce, at: Pe }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => xn(P, ce, Pe)
      },
      ...e(ae) ? [] : [
        {
          label: "Same day",
          run: () => St({ photo: P.id }, Pe)
        }
      ],
      ...yn ? [] : [{ label: "Show in folder", run: () => wr(P) }],
      ...e(ae) ? [] : [
        {
          label: fn(P) ? "Deselect" : "Select",
          run: () => Jn(P, Pe)
        }
      ],
      ...e(Xe) && !e(ae) && e(j) && e($) !== "off" ? [{ label: "Select whole day", run: () => Qn(Pe, !0) }] : []
    ];
  }
  const qa = (P) => Gt.day({ photo: P, ...e(Ye) }).catch(() => null), ee = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ze(P, ce) {
    const Pe = await De(() => Gt.day({ ...P, ...e(Ye) }), ce);
    return Pe && !Pe.day && gt("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let qe = null;
  async function St(P, ce) {
    const Pe = await ze(P, () => St(P, ce));
    if (!Pe || e(ae)) return;
    const vt = P.photo ?? null;
    _(W, null), qe = ce, e(
      K
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: vt, entered: !0 }, "", ee(Pe.day)), _(ae, { ...Pe, photo: vt }, !0);
  }
  async function Nt(P) {
    const ce = await ze({ day: P }, () => Nt(P));
    !ce || !e(ae) || (history.replaceState({ ...history.state, photo: null }, "", ee(ce.day)), _(ae, { ...ce, photo: null }, !0));
  }
  function qt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ee(null)), cn();
  }
  async function cn() {
    _(W, null), _(_e, null), e(ae) && (_(ae, null), await Cr(), qe !== null && e(K)?.flash(qe), qe = null);
  }
  async function Dn() {
    const P = new URLSearchParams(location.search).get("day"), ce = P ? await ze({ day: P }, Dn) : null;
    if (!ce) {
      cn();
      return;
    }
    _(W, null), _(_e, null), _(ae, { ...ce, photo: history.state?.photo ?? null }, !0);
  }
  bn(Dn), Pt(() => {
    const P = e(ae)?.photo, ce = e(U);
    !P || !ce || _n(async () => {
      const Pe = await ce.indexOf(P);
      Pe < 0 || e(ae)?.photo !== P || (await ce.walkTo(Pe), ce.flash(Pe));
    });
  });
  const ar = (P) => He(Gt.photos({ limit: 500, ...e(rt), ...P || {} }));
  async function Kr() {
    const { photos: P } = e(Qe);
    try {
      await navigator.clipboard.writeText(__(
        {
          stacking: e(ie),
          sort: e(G),
          filters: e(Y)
        },
        e(ge)
      )), gt(`Copied the ${P === 1 ? "id" : "ids"} of ${pt(P)} ${P === 1 ? "photo" : "photos"}`);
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
  function la(P) {
    P.key !== "Escape" || e(o) !== "grid" || e(W) || e(_e) || document.querySelector(".popover") || (e(ae) ? qt() : e(ge).length ? Jt() : _(Xe, !1));
  }
  Pt(() => {
    document.title = e(ae) ? `${vr(e(ae).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var hn = Kw();
  Ct("popstate", vn, Dn), Ct("keydown", vn, la, !0);
  var wn = Ze(hn);
  {
    var Fn = (P) => {
      var ce = Mw(), Pe = f(ce);
      {
        var vt = ($t) => {
          var en = kw();
          y($t, en);
        }, Ot = ($t) => {
          var en = Sw(), an = Ze(en), on = f(an), Ya = v(an, 2);
          C(() => L(on, e(ue).text)), Q("click", Ya, Ce), y($t, en);
        };
        V(Pe, ($t) => {
          e(ue).soon ? $t(vt) : $t(Ot, -1);
        });
      }
      var rn = v(Pe, 2);
      Q("click", rn, Zt), y(P, ce);
    }, rr = (P) => {
      var ce = ua(), Pe = Ze(ce);
      {
        let vt = /* @__PURE__ */ q(() => e(j) ? e($) : null), Ot = /* @__PURE__ */ q(() => !yn && e(ie).on && e(ge).length > 1 ? Ur : null), rn = /* @__PURE__ */ q(() => Qi ? Bs : null), $t = /* @__PURE__ */ q(() => yn ? Zt : null);
        mh(Pe, () => e(s), (en, an) => {
          an(en, {
            get facets() {
              return e(B);
            },
            get filters() {
              return e(Y);
            },
            get sort() {
              return e(G);
            },
            get dates() {
              return e(vt);
            },
            get stacking() {
              return e(ie);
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
              return e(ae);
            },
            onday: Nt,
            onleaveday: qt,
            get selecting() {
              return e(Xe);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: we,
            onsort: (on) => _(G, on, !0),
            get mixes() {
              return e(X);
            },
            get mix() {
              return e(ne);
            },
            onmix: (on) => _(ne, xp(on), !0),
            ondates: (on) => _($, rv(on), !0),
            onstack: (on) => _(ie, Qc(on), !0),
            get size() {
              return e(xe);
            },
            onzoom: (on) => _(xe, i1(on), !0),
            onclear: () => _(Y, {}, !0),
            onselecting: (on) => {
              _(Xe, on, !0), on || Jt();
            },
            oncopy: Kr,
            get onstackthese() {
              return e(Ot);
            },
            get ontakeout() {
              return e(rn);
            },
            get seeingOut() {
              return e(nr);
            },
            get who() {
              return e(Yr);
            },
            onnot: xr,
            get fixing() {
              return e(sa);
            },
            ondeselect: Jt,
            ontriage: () => _(o, "triage"),
            get onsignout() {
              return e($t);
            },
            get keeping() {
              return e(Rt);
            },
            onkeep: (on) => Lt.keep(on),
            onlookkeep: () => Lt.look()
          });
        });
      }
      y(P, ce);
    };
    V(wn, (P) => {
      e(ue) ? P(Fn) : e(o) === "grid" && P(rr, 1);
    });
  }
  var Gr = v(wn, 2);
  {
    var Hs = (P) => {
      ww(P, {});
    };
    V(Gr, (P) => {
      a && P(Hs);
    });
  }
  var kr = v(Gr, 2);
  let xa;
  var w = f(kr);
  {
    var T = (P) => {
      var ce = Lw(), Pe = f(ce), vt = v(Pe, 4);
      Mt(vt, 21, () => cc, Na, (kn, Bn, Ua) => {
        var mn = Ew();
        let ia;
        var Ca = f(mn), sr = f(Ca), Hn = v(Ca, 1, !0);
        C(() => {
          ia = Ge(mn, 1, "nav svelte-1n46o8q", null, ia, { on: Ua === e(l) }), fe(mn, "aria-current", Ua === e(l) ? "page" : void 0), L(sr, e(Bn).id), L(Hn, e(Bn).title);
        }), Q("click", mn, () => _(l, Ua, !0)), y(kn, mn);
      });
      var Ot = v(vt, 2);
      {
        var rn = (kn) => {
          var Bn = Tw(), Ua = f(Bn);
          C(() => L(Ua, e(ye).picker)), y(kn, Bn);
        };
        V(Ot, (kn) => {
          e(ye).picker && kn(rn);
        });
      }
      var $t = v(Ot, 2);
      {
        var en = (kn) => {
          var Bn = Cw(), Ua = Ze(Bn);
          {
            var mn = (Hn) => {
              var $n = zw(), ea = f($n);
              {
                var La = (Ga) => {
                  var Xa = Aw(), ta = Ze(Xa), Va = /* @__PURE__ */ q(() => dt.bind(null, !0)), Ws = v(ta, 2), Us = f(Ws);
                  C(() => L(Us, `in ${e(i) ?? ""}`)), Q("click", ta, function(...Ks) {
                    e(Va)?.apply(this, Ks);
                  }), y(Ga, Xa);
                }, Ka = (Ga) => {
                  var Xa = Pw(), ta = Ze(Xa), Va = f(ta), Ws = v(ta, 2);
                  {
                    var Us = (Ks) => {
                      var Hd = Rw();
                      y(Ks, Hd);
                    };
                    V(Ws, (Ks) => {
                      e(c)[0]?.scope === "whole inventory" && Ks(Us);
                    });
                  }
                  C(() => L(Va, e(ye).relive)), Q("click", ta, () => kt(!0)), y(Ga, Xa);
                };
                V(ea, (Ga) => {
                  e(ye).drill && e(i) ? Ga(La) : Ga(Ka, -1);
                });
              }
              y(Hn, $n);
            };
            V(Ua, (Hn) => {
              (e(ye).drill && e(i) || e(ye).relive) && Hn(mn);
            });
          }
          var ia = v(Ua, 2);
          {
            var Ca = (Hn) => {
              var $n = Ow();
              y(Hn, $n);
            };
            V(ia, (Hn) => {
              e(O) && Hn(Ca);
            });
          }
          var sr = v(ia, 2);
          {
            let Hn = /* @__PURE__ */ q(() => e(m)?.rules ?? []);
            Vb(sr, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(ye);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(g);
              },
              get rules() {
                return e(Hn);
              },
              get picked() {
                return e(u);
              },
              onpick: je,
              oncheck: $e
            });
          }
          y(kn, Bn);
        };
        V($t, (kn) => {
          e(Ve) && kn(en);
        });
      }
      var an = v($t, 2);
      {
        var on = (kn) => {
          dw(kn, {
            get root() {
              return Ls;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(ot);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(R);
            },
            onload: (Bn) => De(() => Gt.tree(Bn)),
            onpick: je,
            onexclude: Ne
          });
        };
        V(an, (kn) => {
          e(ye).tree && kn(on);
        });
      }
      var Ya = v(an, 2);
      {
        let kn = /* @__PURE__ */ q(() => e(m)?.rules ?? []), Bn = /* @__PURE__ */ q(() => e(m)?.unmatched ?? null);
        h_(Ya, {
          get rules() {
            return e(kn);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(R);
          },
          ondelete: ft,
          onmove: Et
        });
      }
      var Wa = v(Ya, 2);
      r_(Wa, { oncomplete: lt }), Q("click", Pe, () => _(o, "grid")), y(P, ce);
    };
    V(w, (P) => {
      e(o) === "triage" && P(T);
    });
  }
  var D = v(w, 2), H = f(D);
  {
    var te = (P) => {
      var ce = Bw(), Pe = Ze(ce), vt = f(Pe), Ot = v(Pe, 2), rn = f(Ot), $t = v(Ot, 2);
      sp($t, {
        get counts() {
          return e(m);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(p);
        },
        get stale() {
          return e(x);
        },
        get busy() {
          return e(S);
        },
        onfiles: mt
      });
      var en = v($t, 2);
      {
        var an = (mn) => {
          G0(mn, {});
        };
        V(en, (mn) => {
          e(ye).name === "dimensions" && mn(an);
        });
      }
      var on = v(en, 2);
      {
        var Ya = (mn) => {
          var ia = Nw(), Ca = f(ia), sr = f(Ca), Hn = v(Ca, 2), $n = f(Hn);
          {
            var ea = (ta) => {
              var Va = gn("Already excluded.");
              y(ta, Va);
            }, La = (ta) => {
              var Va = gn();
              C(
                (Ws, Us) => L(Va, `Saves ${Ws ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Us ?? ""}`),
                [
                  () => pt(e(nt).length),
                  () => e(nt).length < e(g).size ? ` ${pt(e(g).size - e(nt).length)} already excluded.` : ""
                ]
              ), y(ta, Va);
            };
            V($n, (ta) => {
              e(nt).length ? ta(La, -1) : ta(ea);
            });
          }
          var Ka = v(Hn, 2), Ga = f(Ka), Xa = v(Ka, 2);
          C(
            (ta, Va) => {
              L(sr, `${ta ?? ""} ticked`), Ka.disabled = e(R) || !e(nt).length, L(Ga, Va), Xa.disabled = e(R);
            },
            [
              () => pt(e(g).size),
              () => e(R) ? "Saving…" : `Exclude ${pt(e(nt).length)}`
            ]
          ), Q("click", Ka, ve), Q("click", Xa, bt), y(mn, ia);
        };
        V(on, (mn) => {
          e(g).size && mn(Ya);
        });
      }
      var Wa = v(on, 2);
      {
        let mn = /* @__PURE__ */ q(() => e(k) === e(d) ? e(m) : null);
        i_(Wa, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(ye);
          },
          get saving() {
            return e(R);
          },
          get counts() {
            return e(mn);
          },
          get busy() {
            return e(S);
          },
          onedit: wt,
          onconfirm: Le,
          onclear: dt
        });
      }
      var kn = v(Wa, 2);
      {
        var Bn = (mn) => {
          var ia = Iw(), Ca = f(ia), sr = f(Ca);
          {
            var Hn = (ea) => {
              var La = gn("No kept files match.");
              y(ea, La);
            }, $n = (ea) => {
              var La = gn();
              C((Ka) => L(La, `${Ka ?? ""} files${e(N).loading ? " · loading…" : ""}`), [() => pt(e(N).total ?? e(N).count)]), y(ea, La);
            };
            V(sr, (ea) => {
              e(N).exhausted && !e(N).count ? ea(Hn) : ea($n, -1);
            });
          }
          y(mn, ia);
        }, Ua = (mn) => {
          var ia = jw(), Ca = f(ia);
          {
            var sr = ($n) => {
              var ea = Dw();
              y($n, ea);
            }, Hn = ($n) => {
              var ea = Fw(), La = Ze(ea), Ka = f(La), Ga = v(La, 2), Xa = f(Ga);
              C(() => {
                L(Ka, `${e(ye).prompt ?? ""} on the left`), L(Xa, `Its files appear here${e(ye).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y($n, ea);
            };
            V(Ca, ($n) => {
              e(ye).sheet === !1 ? $n(sr) : $n(Hn, -1);
            });
          }
          y(mn, ia);
        };
        V(kn, (mn) => {
          e(Me) ? mn(Bn) : mn(Ua, -1);
        });
      }
      C(() => {
        L(vt, e(ye).title), L(rn, e(ye).blurb);
      }), y(P, ce);
    };
    V(H, (P) => {
      e(o) === "triage" && P(te);
    });
  }
  var pe = v(H, 2);
  {
    var ke = (P) => {
      var ce = ua(), Pe = Ze(ce);
      uo(Pe, () => e(o), (vt) => {
        {
          let Ot = /* @__PURE__ */ q(() => e(o) === "grid" ? e(he) : ""), rn = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), $t = /* @__PURE__ */ q(() => e(o) === "triage"), en = /* @__PURE__ */ q(() => e(o) === "grid" && e(Xe)), an = /* @__PURE__ */ q(() => e(o) === "grid" ? e(Tt) : "plain"), on = /* @__PURE__ */ q(() => e(o) === "grid" ? e(xe) : void 0), Ya = /* @__PURE__ */ q(() => !e(ae)), Wa = /* @__PURE__ */ q(() => e(o) === "grid" && e(j) ? e(G) : null), kn = /* @__PURE__ */ q(() => e(o) === "grid" ? Qt : null);
          Un(
            Zc(vt, {
              get key() {
                return e(Ae);
              },
              get grouped() {
                return e(Ot);
              },
              fetchPage: Rn,
              get total() {
                return e(rn);
              },
              get triage() {
                return e($t);
              },
              get excludedDirs() {
                return e(ot);
              },
              get selecting() {
                return e(en);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(an);
              },
              get tall() {
                return e(on);
              },
              get active() {
                return e(Ya);
              },
              get dated() {
                return e(Wa);
              },
              get dates() {
                return e($);
              },
              onDay: pn,
              get onMenu() {
                return e(kn);
              },
              onActivate: aa,
              onOverride: st,
              onExcludeFolder: Ke,
              onSweepStart: Pn,
              onSweepMove: Ba,
              onSweepEnd: sn,
              onState: (Bn) => _(N, { ...e(N), ...Oe(Bn) }, !0)
            }),
            (Bn) => _(K, Bn, !0),
            () => e(K)
          );
        }
      }), y(P, ce);
    };
    V(pe, (P) => {
      (e(Me) || e(o) === "grid") && P(ke);
    });
  }
  var We = v(pe, 2);
  {
    var at = (P) => {
      var ce = Uw(), Pe = f(ce);
      {
        var vt = (en) => {
          var an = Hw(), on = v(Ze(an), 2);
          Q("click", on, qt), y(en, an);
        }, Ot = (en) => {
          var an = qw(), on = v(Ze(an), 2);
          Q("click", on, () => _(Y, {}, !0)), y(en, an);
        }, rn = /* @__PURE__ */ q(() => Object.values(e(Y)).some((en) => en.length)), $t = (en) => {
          var an = Ww(), on = v(Ze(an), 2);
          {
            var Ya = (Wa) => {
              var kn = Yw();
              Q("click", kn, () => location.assign("/add")), y(Wa, kn);
            };
            V(on, (Wa) => {
              yn || Wa(Ya);
            });
          }
          y(en, an);
        };
        V(Pe, (en) => {
          e(ae) ? en(vt) : e(rn) ? en(Ot, 1) : en($t, -1);
        });
      }
      y(P, ce);
    };
    V(We, (P) => {
      e(o) === "grid" && e(le).total === 0 && !e(le).loading && P(at);
    });
  }
  var tt = v(We, 2);
  {
    var zt = (P) => {
      {
        let ce = /* @__PURE__ */ q(() => JSON.stringify(e(ct)));
        Un(
          Zc(P, {
            get key() {
              return e(ce);
            },
            get grouped() {
              return e(he);
            },
            fetchPage: ar,
            get look() {
              return e(Tt);
            },
            get tall() {
              return e(xe);
            },
            onMenu: Qt,
            onActivate: aa,
            onState: (Pe) => _(me, { ...e(me), ...Oe(Pe) }, !0)
          }),
          (Pe) => _(U, Pe, !0),
          () => e(U)
        );
      }
    };
    V(tt, (P) => {
      e(ae) && P(zt);
    });
  }
  var tn = v(kr, 2);
  {
    var va = (P) => {
      {
        let ce = /* @__PURE__ */ q(() => yn ? null : e(W).name), Pe = /* @__PURE__ */ q(() => e(ae) ? null : (rn) => St({ photo: rn }, e(W).at)), vt = /* @__PURE__ */ q(() => yn ? null : wr), Ot = /* @__PURE__ */ q(() => Qi ? qr : null);
        q0(P, {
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
            return e(ce);
          },
          get still() {
            return e(W).still;
          },
          get fixing() {
            return e(sa);
          },
          onfix: tr,
          caption: qa,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(ra);
          },
          get forward() {
            return e(er);
          },
          onstep: Ir,
          get onreveal() {
            return e(vt);
          },
          get ontakeout() {
            return e(Ot);
          },
          get seeingOut() {
            return e(nr);
          },
          onclose: Dr
        });
      }
    };
    V(tn, (P) => {
      e(W) && P(va);
    });
  }
  var ga = v(tn, 2);
  {
    var nn = (P) => {
      {
        let ce = /* @__PURE__ */ q(() => Vn(e(_e)));
        Si(P, {
          get x() {
            return e(_e).x;
          },
          get y() {
            return e(_e).y;
          },
          get items() {
            return e(ce);
          },
          onclose: Oa
        });
      }
    };
    V(ga, (P) => {
      e(_e) && P(nn);
    });
  }
  var jn = v(ga, 2);
  let qs;
  var Ys = f(jn);
  {
    var Fd = (P) => {
      {
        let ce = /* @__PURE__ */ q(() => e(A)?.text), Pe = /* @__PURE__ */ q(() => e(A)?.retries.size ? { label: "Try again", run: oe } : null);
        $c(P, {
          error: !0,
          get text() {
            return e(ce);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => _(A, null)
        });
      }
    };
    V(Ys, (P) => {
      e(A) && P(Fd);
    });
  }
  var jd = v(Ys, 2);
  {
    var Bd = (P) => {
      var ce = ua(), Pe = Ze(ce);
      uo(Pe, () => e(F), (vt) => {
        {
          let Ot = /* @__PURE__ */ q(() => e(F)?.text), rn = /* @__PURE__ */ q(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          $c(vt, {
            get text() {
              return e(Ot);
            },
            get action() {
              return e(rn);
            },
            onclose: () => _(F, null)
          });
        }
      }), y(P, ce);
    };
    V(jd, (P) => {
      e(F) && P(Bd);
    });
  }
  C(() => {
    xa = Ge(kr, 1, "shell", null, xa, { bare: e(o) === "grid" }), qs = Ge(jn, 1, "status", null, qs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(W) || e(Xe) && !e(ae))
    });
  }), y(n, hn), Dt();
}
jt(["click"]);
const Ao = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function eu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Xw(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function tu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Vw(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Zw = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, nu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var Jw = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), Qw = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), $w = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), ey = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), ty = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), ny = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), ay = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), ry = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), sy = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), oy = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), ly = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), iy = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), cy = /* @__PURE__ */ M("<button><!> <!></button>"), uy = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), dy = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), fy = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), hy = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), vy = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), gy = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), py = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function my(n, t) {
  It(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ J((() => {
    const he = new URLSearchParams(location.search).get("list");
    return Ao.find((be) => be.list === he) ?? Ao[0];
  })()), o = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(""), d = null, g = /* @__PURE__ */ J(null), h = 0, m = /* @__PURE__ */ J(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, b = /* @__PURE__ */ J(!1), p = /* @__PURE__ */ J(!1), x = /* @__PURE__ */ J([]), S = /* @__PURE__ */ J(""), R = /* @__PURE__ */ J(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ q(() => e(p) || e(s).list === "rules");
  async function N(he = !1) {
    if (he && (e(c) || !e(l))) return;
    const be = he ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Ae = await Gt.out({ list: e(s).list, ...he ? e(l) : {} });
      if (be !== h) return;
      _(o, he ? [...e(o), ...Ae.photos] : Ae.photos), _(l, Ae.next), Ae.counts && _(i, Ae.counts);
    } catch (Ae) {
      be === h && _(u, Ae.message, !0);
    } finally {
      be === h && _(c, !1);
    }
  }
  function A(he) {
    history.replaceState(null, "", he === Ao[0] ? "/out" : `/out?list=${he.list}`), _(s, he), _(o, []), _(l, null), d = null, _(x, []), Y(), scrollTo(0, 0), N();
  }
  async function z(he, be) {
    Y();
    const Ae = he.shiftKey ? d : null;
    if (e(O)) {
      _(x, Xw(e(x), eu(e(o), be, Ae))), d = be;
      return;
    }
    const Be = Ae === null ? !e(o)[be].hidden : e(o)[Ae].hidden, nt = eu(e(o), be, Ae);
    d = be;
    try {
      const ot = await Gt.hide(nt, Be);
      _(o, Vw(e(o), ot.photos, ot.hidden)), _(i, { ...e(i), marked: ot.marked }), _(u, "");
    } catch (ot) {
      _(u, ot.message, !0);
    }
  }
  async function F(he) {
    try {
      await navigator.clipboard.writeText(he.join(`
`)), _(S, he.length === 1 ? "ID copied" : `${pt(he.length)} IDs copied`, !0), setTimeout(() => _(S, ""), 2e3);
    } catch (be) {
      _(u, be.message, !0);
    }
  }
  function I(he) {
    _(p, he, !0), _(x, []), d = null;
  }
  function E() {
    _(b, !1), Y();
  }
  function B(he, be) {
    if (he.pointerType !== "mouse" || be.hidden && !e(b) || !be.th) return;
    const Ae = he.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Be = Ae.right + 540 < document.documentElement.clientWidth;
        _(m, {
          src: tu(be, { large: !0, show: e(b) }),
          x: Be ? Ae.right + 10 : Math.max(10, Ae.left - 530),
          y: Math.max(10, Math.min(Ae.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function Y() {
    clearTimeout(k), _(m, null);
  }
  bn(() => (document.title = "Triaged out", N(), Y)), Pt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const he = new IntersectionObserver(([be]) => be.isIntersecting && N(!0), { rootMargin: "1200px" });
    return he.observe(e(g)), () => he.disconnect();
  });
  var G = py();
  Ct("scroll", vn, Y), Ct("blur", vn, E), Ct("visibilitychange", Ou, () => document.hidden && E());
  var j = Ze(G);
  il(j, { title: "Triaged out" });
  var ne = v(j, 2), X = f(ne), $ = f(X);
  Mt($, 17, () => Ao, (he) => he.list, (he, be) => {
    var Ae = Qw(), Be = f(Ae), nt = v(Be);
    {
      var ot = (xt) => {
        var re = Jw(), oe = f(re);
        C((Ce) => L(oe, Ce), [() => pt(e(i)[e(be).list])]), y(xt, re);
      };
      V(nt, (xt) => {
        e(i) && xt(ot);
      });
    }
    C(() => {
      fe(Ae, "aria-pressed", e(be) === e(s)), L(Be, e(be).title);
    }), Q("click", Ae, () => A(e(be))), y(he, Ae);
  });
  var ie = v($, 2), xe = f(ie);
  {
    var W = (he) => {
      var be = $w();
      C(() => fe(be, "aria-pressed", e(p))), Q("click", be, () => I(!e(p))), y(he, be);
    };
    V(xe, (he) => {
      e(s).list !== "rules" && he(W);
    });
  }
  var K = v(xe, 2), ae = f(K), U = v(X, 2), me = f(U), Ee = v(me);
  {
    var le = (he) => {
      var be = gn();
      C((Ae) => L(be, `Another ${Ae ?? ""} have no preview to show.`), [() => pt(e(i).no_preview)]), y(he, be);
    };
    V(Ee, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(le);
    });
  }
  var ue = v(U, 2);
  {
    var _e = (he) => {
      var be = ey();
      y(he, be);
    }, Xe = (he) => {
      var be = ty();
      y(he, be);
    };
    V(ue, (he) => {
      e(O) ? he(_e) : e(s).list === "picked" && he(Xe, 1);
    });
  }
  var ge = v(ue, 2);
  {
    var Te = (he) => {
      var be = ny();
      y(he, be);
    };
    V(ge, (he) => {
      e(b) && he(Te);
    });
  }
  var de = v(ge, 2);
  {
    var ye = (he) => {
      var be = ay(), Ae = f(be);
      C(() => L(Ae, `That did not work: ${e(u) ?? ""}`)), y(he, be);
    };
    V(de, (he) => {
      e(u) && he(ye);
    });
  }
  var Ve = v(de, 2);
  Mt(Ve, 23, () => e(o), (he) => he.s, (he, be, Ae) => {
    var Be = cy();
    let nt, ot;
    var xt = f(Be);
    {
      var re = (He) => {
        var Oe = ry(), ut = v(f(Oe), 2);
        {
          var mt = (kt) => {
            var _t = gn("Hidden from Claude");
            y(kt, _t);
          };
          V(ut, (kt) => {
            e(s).list !== "rules" && kt(mt);
          });
        }
        y(He, Oe);
      }, oe = (He) => {
        var Oe = oy(), ut = Ze(Oe), mt = v(ut, 2);
        {
          var kt = (_t) => {
            var Z = sy();
            y(_t, Z);
          };
          V(mt, (_t) => {
            e(be).hidden && e(s).list !== "rules" && _t(kt);
          });
        }
        C((_t) => fe(ut, "src", _t), [() => tu(e(be), { show: e(b) })]), y(He, Oe);
      }, Ce = (He) => {
        var Oe = ly(), ut = f(Oe);
        C(() => L(ut, e(be).name ?? "No preview")), y(He, Oe);
      };
      V(xt, (He) => {
        e(be).hidden && !e(b) ? He(re) : e(be).th ? He(oe, 1) : He(Ce, -1);
      });
    }
    var De = v(xt, 2);
    {
      var gt = (He) => {
        var Oe = iy(), ut = f(Oe);
        C((mt) => L(ut, mt), [() => nu(e(be))]), y(He, Oe);
      }, yt = /* @__PURE__ */ q(() => nu(e(be)));
      V(De, (He) => {
        e(yt) && He(gt);
      });
    }
    C(
      (He, Oe, ut) => {
        nt = Ge(Be, 1, "photo svelte-g686va", null, nt, He), fe(Be, "aria-pressed", Oe), fe(Be, "aria-label", `${e(be).name ?? "Unnamed" ?? ""}${e(be).hidden ? ", hidden from Claude" : ""}`), fe(Be, "title", e(be).name), ot = Wt(Be, "", ot, ut);
      },
      [
        () => ({
          hidden: e(be).hidden,
          selected: e(x).includes(e(be).s)
        }),
        () => e(O) ? e(x).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": Zw(e(be)),
          "background-image": e(be).hidden && !e(b) && e(be).th ? `url(${Mi(e(be).th)})` : null
        })
      ]
    ), Q("click", Be, (He) => z(He, e(Ae))), Ct("pointerenter", Be, (He) => B(He, e(be))), Ct("pointerleave", Be, Y), Q("contextmenu", Be, (He) => {
      He.preventDefault(), Y(), _(R, { x: He.clientX, y: He.clientY, s: e(be).s });
    }), y(he, Be);
  });
  var it = v(Ve, 2);
  {
    var Me = (he) => {
      var be = uy();
      y(he, be);
    }, Se = (he) => {
      var be = dy(), Ae = f(be);
      C(() => L(Ae, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(he, be);
    };
    V(it, (he) => {
      e(c) ? he(Me) : !e(o).length && !e(u) && he(Se, 1);
    });
  }
  var Ue = v(it, 2);
  Un(Ue, (he) => _(g, he), () => e(g));
  var Ye = v(ne, 2);
  {
    var ct = (he) => {
      var be = ua(), Ae = Ze(be);
      uo(Ae, () => e(R), (Be) => {
        {
          let nt = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ot) => () => F([ot]))(e(R).s)
            }
          ]);
          Si(Be, {
            get x() {
              return e(R).x;
            },
            get y() {
              return e(R).y;
            },
            get items() {
              return e(nt);
            },
            onclose: () => _(R, null)
          });
        }
      }), y(he, be);
    };
    V(Ye, (he) => {
      e(R) && he(ct);
    });
  }
  var rt = v(Ye, 2);
  {
    var Tt = (he) => {
      var be = vy(), Ae = f(be);
      {
        var Be = (ot) => {
          var xt = fy(), re = f(xt);
          C(() => L(re, e(S))), y(ot, xt);
        }, nt = (ot) => {
          var xt = hy(), re = Ze(xt), oe = f(re), Ce = v(re, 2), De = f(Ce), gt = v(Ce, 2);
          C(
            (yt) => {
              L(oe, `${yt ?? ""} selected`), L(De, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => pt(e(x).length)]
          ), Q("click", Ce, () => F(e(x))), Q("click", gt, () => _(x, [])), y(ot, xt);
        };
        V(Ae, (ot) => {
          e(S) ? ot(Be) : ot(nt, -1);
        });
      }
      y(he, be);
    };
    V(rt, (he) => {
      (e(x).length || e(S)) && he(Tt);
    });
  }
  var Ie = v(rt, 2);
  {
    var Qe = (he) => {
      var be = gy();
      let Ae;
      C(() => {
        fe(be, "src", e(m).src), Ae = Wt(be, "", Ae, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), y(he, be);
    };
    V(Ie, (he) => {
      e(m) && he(Qe);
    });
  }
  C(() => {
    fe(K, "aria-pressed", e(b)), L(ae, e(b) ? "Blur hidden photos" : "Show hidden photos"), L(me, `${e(s).about ?? ""} `);
  }), Q("click", K, () => e(b) ? E() : _(b, !0)), y(n, G), Dt();
}
jt(["click", "contextmenu"]);
var _y = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), by = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), wy = /* @__PURE__ */ M("<div></div> <!>", 1);
function ni(n, t) {
  It(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked"), o = se(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ J(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(p, x) {
    if (p.pointerType !== "mouse") return;
    const S = p.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const R = S.right + 340 < document.documentElement.clientWidth;
        _(
          i,
          {
            s: x.s,
            x: R ? S.right + 10 : S.left - 330,
            y: Math.max(10, Math.min(S.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(c), _(i, null);
  }
  Pt(() => () => clearTimeout(c));
  var g = wy();
  Ct("scroll", vn, d);
  var h = Ze(g);
  let m;
  Mt(h, 23, () => t.faces, (p) => p.id, (p, x, S) => {
    var R = _y();
    let O;
    var N = f(R);
    C(
      (A, z, F) => {
        fe(R, "aria-pressed", A), fe(R, "aria-label", `Face ${e(S) + 1}${z ?? ""}`), O = Ge(R, 1, "svelte-1v0n1ex", null, O, F), fe(N, "src", `/f/${e(x).id ?? ""}`);
      },
      [
        () => a().has(e(x).id),
        () => a().has(e(x).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(x).id) })
      ]
    ), Q("click", R, () => r()(e(x))), Ct("pointerenter", R, (A) => u(A, e(x))), Ct("pointerleave", R, d), y(p, R);
  });
  var k = v(h, 2);
  {
    var b = (p) => {
      var x = by();
      let S;
      C(
        (R) => {
          fe(x, "src", R), S = Wt(x, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => ws(e(i).s)]
      ), y(p, x);
    };
    V(k, (p) => {
      e(i) && p(b);
    });
  }
  C(() => m = Ge(h, 1, "faces svelte-1v0n1ex", null, m, { good: o() })), y(n, g), Dt();
}
jt(["click"]);
const au = 40;
function yy(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Ar = (n) => n.trim().split(/\s+/).join(" ");
function xy(n, t, a, r) {
  return r.size ? { action: "name", name: Ar(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Ar(n), grp: t.grp };
}
const ky = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Sy(n) {
  return ky.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function ru(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function ai(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var My = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Ey = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Ty = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function su(n, t) {
  It(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ J(Yt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Gt.faces({ grp: t.group.grp })).faces, !0);
    } catch (A) {
      t.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), Ar(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(xy(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = Ty(), u = f(c);
  Mt(u, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var F = My();
    C(() => fe(F, "src", `/f/${z ?? ""}`)), y(A, F);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), m = v(d, 2), k = f(m), b = f(k), p = v(k, 2), x = f(p), S = v(p, 2), R = f(S), O = v(m, 2);
  {
    var N = (A) => {
      var z = Ey(), F = f(z), I = f(F), E = v(F, 2);
      ni(E, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (B) => _(o, ai(e(o), B.id), !0)
      }), C((B) => L(I, B), [
        () => e(o).size ? `${pt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, z);
    };
    V(O, (A) => {
      e(s) && A(N);
    });
  }
  C(
    (A, z) => {
      fe(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), fe(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = A, L(b, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), fe(p, "aria-expanded", e(s) !== null), L(x, e(s) ? "Hide them" : "See them all"), S.disabled = a(), L(R, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Ar(e(r)),
      () => pt(t.group.photos)
    ]
  ), Ct("submit", d, i), fo(g, () => e(r), (A) => _(r, A)), Q("click", p, l), Q("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Dt();
}
jt(["click"]);
var Ay = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Ry = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Py = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), zy = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), ou = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Oy = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), lu = /* @__PURE__ */ M("<button> </button>"), Cy = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Ly = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Ny = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Iy = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function Dy(n, t) {
  It(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ J(Yt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ J(Yt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J(!1);
  Pt(() => {
    t.version;
    const j = t.person.id;
    let ne = !0;
    return Gt.faces({ person: j }).then(
      (X) => {
        ne && (_(r, X.faces), _(s, X.wrong), _(o, ru(e(o), e(r)), !0), _(l, ru(e(l), e(s)), !0));
      },
      (X) => ne && t.onfail(X)
    ), () => ne = !1;
  });
  const d = /* @__PURE__ */ q(() => Sy(e(r) ?? [])), g = (j) => _(o, ai(e(o), j.id), !0);
  async function h(j) {
    await t.onanswer(j) && (_(o, /* @__PURE__ */ new Set(), !0), _(i, ""));
  }
  async function m(j) {
    j.preventDefault();
    const ne = Ar(e(c));
    if (!ne || ne === t.person.name) return _(u, !1);
    const X = t.people.find(($) => $.id !== t.person.id && $.name.toLowerCase() === ne.toLowerCase());
    X && !confirm(`${X.name} is already here. Make ${t.person.name} and ${X.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ne }) && _(u, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (j) => t.onanswer({ action: "yes", person: t.person.id, faces: j });
  var p = Iy(), x = Ze(p), S = f(x);
  {
    var R = (j) => {
      var ne = Ay(), X = f(ne);
      li(X);
      var $ = v(X, 2), ie = v($, 2);
      C(() => $.disabled = a()), Ct("submit", ne, m), fo(X, () => e(c), (xe) => _(c, xe)), Q("click", ie, () => _(u, !1)), y(j, ne);
    }, O = (j) => {
      var ne = Ry(), X = Ze(ne), $ = f(X), ie = v(X, 2), xe = f(ie), W = v(ie, 2), K = v(W, 2);
      C(
        (ae) => {
          L($, t.person.name), L(xe, `See ${ae ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), K.disabled = a();
        },
        [() => pt(t.person.photos)]
      ), Q("click", ie, () => location.assign(`/?person=${t.person.id}`)), Q("click", W, () => (_(c, t.person.name, !0), _(u, !0))), Q("click", K, k), y(j, ne);
    };
    V(S, (j) => {
      e(u) ? j(R) : j(O, -1);
    });
  }
  var N = v(x, 2);
  {
    var A = (j) => {
      var ne = Py();
      y(j, ne);
    }, z = (j) => {
      var ne = zy(), X = f(ne);
      C(() => L(X, `No faces are ${t.person.name ?? ""}’s any more.`)), y(j, ne);
    }, F = (j) => {
      var ne = Oy(), X = Ze(ne), $ = f(X);
      Mt($, 17, () => e(d), (ae) => ae.level, (ae, U) => {
        var me = ou(), Ee = f(me), le = v(Ee), ue = f(le);
        C(
          (_e) => {
            L(Ee, `${e(U).title ?? ""} `), L(ue, _e);
          },
          [() => pt(e(U).faces.length)]
        ), Q("click", me, () => document.getElementById(e(U).level)?.scrollIntoView({ behavior: "smooth" })), y(ae, me);
      });
      var ie = v($, 2);
      {
        var xe = (ae) => {
          var U = ou(), me = f(U), Ee = v(me), le = f(Ee);
          C(
            (ue) => {
              L(me, `Not ${t.person.name ?? ""} `), L(le, ue);
            },
            [() => pt(e(s).length)]
          ), Q("click", U, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), y(ae, U);
        };
        V(ie, (ae) => {
          e(s).length && ae(xe);
        });
      }
      var W = v(X, 2), K = f(W);
      C(() => L(K, `Press the ones that are not ${t.person.name ?? ""}.`)), y(j, ne);
    };
    V(N, (j) => {
      e(r) === null ? j(A) : e(d).length ? j(F, -1) : j(z, 1);
    });
  }
  var I = v(N, 2);
  Mt(I, 17, () => e(d), (j) => j.level, (j, ne) => {
    const X = /* @__PURE__ */ q(() => e(ne).faces.filter((le) => !e(o).has(le.id)).map((le) => le.id));
    var $ = Cy(), ie = f($), xe = f(ie), W = f(xe), K = v(xe, 2);
    {
      var ae = (le) => {
        var ue = lu(), _e = f(ue);
        C(() => {
          ue.disabled = a() || !e(X).length, L(_e, e(X).length < e(ne).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Q("click", ue, () => b(e(X))), y(le, ue);
      };
      V(K, (le) => {
        e(ne).level !== "said" && le(ae);
      });
    }
    var U = v(ie, 2), me = f(U), Ee = v(U, 2);
    ni(Ee, {
      get faces() {
        return e(ne).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: g
    }), C(() => {
      fe($, "id", e(ne).level), L(W, e(ne).title), L(me, e(ne).about);
    }), y(j, $);
  });
  var E = v(I, 2);
  {
    var B = (j) => {
      var ne = Ly(), X = f(ne), $ = f(X), ie = f($), xe = v($, 2);
      {
        var W = (me) => {
          var Ee = lu(), le = f(Ee);
          C(
            (ue) => {
              Ee.disabled = a(), L(le, `${ue ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${pt(e(l).size)} are`
            ]
          ), Q("click", Ee, () => b([...e(l)])), y(me, Ee);
        };
        V(xe, (me) => {
          e(l).size && me(W);
        });
      }
      var K = v(X, 2), ae = f(K), U = v(K, 2);
      ni(U, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (me) => _(l, ai(e(l), me.id), !0)
      }), C(() => {
        L(ie, `Not ${t.person.name ?? ""}`), L(ae, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), y(j, ne);
    };
    V(E, (j) => {
      e(s).length && j(B);
    });
  }
  var Y = v(E, 2);
  {
    var G = (j) => {
      var ne = Ny(), X = f(ne), $ = f(X), ie = v(X, 2), xe = f(ie), W = v(ie, 2), K = v(W, 2), ae = v(K, 2);
      C(
        (U, me) => {
          L($, U), ie.disabled = a(), L(xe, `Not ${t.person.name ?? ""}`), K.disabled = me;
        },
        [
          () => pt(e(o).size),
          () => a() || !Ar(e(i))
        ]
      ), Ct("submit", ne, (U) => {
        U.preventDefault(), Ar(e(i)) && h({
          action: "name",
          name: Ar(e(i)),
          faces: [...e(o)]
        });
      }), Q("click", ie, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), fo(W, () => e(i), (U) => _(i, U)), Q("click", ae, () => _(o, /* @__PURE__ */ new Set(), !0)), y(j, ne);
    };
    V(Y, (j) => {
      e(o).size && j(G);
    });
  }
  y(n, p), Dt();
}
jt(["click"]);
var Fy = /* @__PURE__ */ M("<option></option>"), jy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), By = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Hy = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), qy = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Yy = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Wy = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Uy = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), Ky = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), Gy = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Xy = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Vy = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), Zy = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Jy = /* @__PURE__ */ M("<button>Show more</button>"), Qy = /* @__PURE__ */ M("<button> </button>"), $y = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), e2 = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function t2(n, t) {
  It(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(Yt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ J(Yt(au)), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(!1);
  const g = /* @__PURE__ */ q(() => e(r)?.people.find((X) => X.id === e(i)) ?? null), h = /* @__PURE__ */ q(() => yy(e(r)?.groups ?? [])), m = /* @__PURE__ */ q(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = (X) => _(s, X.message, !0);
  let b = 0;
  async function p() {
    clearTimeout(b);
    try {
      _(r, await Gt.people()), di(l);
    } catch (X) {
      k(X);
    }
    e(r)?.matching && (b = setTimeout(p, 1200));
  }
  async function x(X) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: $ } = await Gt.name(X);
      return await p(), X.action === "rename" && S($, !0), !0;
    } catch ($) {
      return k($), !1;
    } finally {
      _(o, !1);
    }
  }
  function S(X, $ = !1) {
    const ie = X ? `/people?who=${X}` : "/people";
    $ ? history.replaceState(null, "", ie) : history.pushState(null, "", ie), _(i, X, !0), scrollTo(0, 0);
  }
  bn(() => (p(), () => clearTimeout(b))), Pt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var R = e2();
  Ct("popstate", vn, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Ze(R);
  il(O, { title: "People" });
  var N = v(O, 2);
  Mt(N, 21, () => e(r)?.people ?? [], (X) => X.id, (X, $) => {
    var ie = Fy(), xe = {};
    C(() => {
      xe !== (xe = e($).name) && (ie.value = (ie.__value = e($).name) ?? "");
    }), y(X, ie);
  });
  var A = v(N, 2), z = f(A);
  {
    var F = (X) => {
      var $ = jy(), ie = f($);
      C(() => L(ie, `That did not work: ${e(s) ?? ""}`)), y(X, $);
    };
    V(z, (X) => {
      e(s) && X(F);
    });
  }
  var I = v(z, 2);
  {
    var E = (X) => {
      var $ = By();
      y(X, $);
    };
    V(I, (X) => {
      e(r)?.failed && X(E);
    });
  }
  var B = v(I, 2);
  {
    var Y = (X) => {
      var $ = ua(), ie = Ze($);
      {
        var xe = (W) => {
          var K = Hy();
          y(W, K);
        };
        V(ie, (W) => {
          e(s) || W(xe);
        });
      }
      y(X, $);
    }, G = (X) => {
      var $ = qy();
      y(X, $);
    }, j = (X) => {
      var $ = Yy(), ie = Ze($), xe = v(ie, 2);
      uo(xe, () => e(g).id, (W) => {
        Dy(W, {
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
          onanswer: x,
          onfail: k
        });
      }), Q("click", ie, () => S(null)), y(X, $);
    }, ne = (X) => {
      var $ = $y(), ie = Ze($);
      {
        var xe = (Me) => {
          var Se = Xy();
          Mt(Se, 21, () => e(r).people, (Ue) => Ue.id, (Ue, Ye) => {
            var ct = Gy(), rt = f(ct);
            {
              var Tt = (ot) => {
                var xt = Wy();
                C(() => fe(xt, "src", `/f/${e(Ye).face ?? ""}`)), y(ot, xt);
              }, Ie = (ot) => {
                var xt = Uy();
                y(ot, xt);
              };
              V(rt, (ot) => {
                e(Ye).face ? ot(Tt) : ot(Ie, -1);
              });
            }
            var Qe = v(rt, 2), he = f(Qe), be = v(Qe, 2), Ae = f(be), Be = v(be, 2);
            {
              var nt = (ot) => {
                var xt = Ky(), re = f(xt);
                C((oe) => L(re, `${oe ?? ""} to check`), [() => pt(e(Ye).unsure)]), y(ot, xt);
              };
              V(Be, (ot) => {
                e(Ye).unsure && ot(nt);
              });
            }
            C(
              (ot) => {
                L(he, e(Ye).name), L(Ae, `${ot ?? ""} ${e(Ye).photos === 1 ? "photo" : "photos"}`);
              },
              [() => pt(e(Ye).photos)]
            ), Q("click", ct, () => S(e(Ye).id)), y(Ue, ct);
          }), y(Me, Se);
        };
        V(ie, (Me) => {
          e(r).people.length && Me(xe);
        });
      }
      var W = v(ie, 2);
      {
        var K = (Me) => {
          var Se = Zy(), Ue = v(f(Se), 4);
          Mt(Ue, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (rt) => rt.grp, (rt, Tt) => {
            su(rt, {
              get group() {
                return e(Tt);
              },
              get busy() {
                return e(o);
              },
              onanswer: x,
              onfail: k
            });
          });
          var Ye = v(Ue, 2);
          {
            var ct = (rt) => {
              var Tt = Vy(), Ie = f(Tt), Qe = f(Ie);
              C((he) => L(Qe, `Show all ${he ?? ""}`), [() => pt(e(h).pets.length)]), Q("click", Ie, () => _(d, !0)), y(rt, Tt);
            };
            V(Ye, (rt) => {
              e(h).pets.length > a && !e(d) && rt(ct);
            });
          }
          y(Me, Se);
        };
        V(W, (Me) => {
          e(h).pets.length && Me(K);
        });
      }
      var ae = v(W, 2), U = f(ae), me = f(U), Ee = v(U, 2), le = f(Ee);
      {
        var ue = (Me) => {
          var Se = gn("Finding more photos of the people you named…");
          y(Me, Se);
        }, _e = (Me) => {
          var Se = gn();
          C((Ue) => L(Se, `${Ue ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => pt(e(h).likely.length)]), y(Me, Se);
        }, Xe = (Me) => {
          var Se = gn("Everybody you seem to know has a name.");
          y(Me, Se);
        };
        V(le, (Me) => {
          e(r).matching ? Me(ue) : e(h).likely.length ? Me(_e, 1) : Me(Xe, -1);
        });
      }
      var ge = v(Ee, 2);
      Mt(ge, 17, () => e(m).slice(0, e(c)), (Me) => Me.grp, (Me, Se) => {
        su(Me, {
          get group() {
            return e(Se);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      });
      var Te = v(ge, 2), de = f(Te);
      {
        var ye = (Me) => {
          var Se = Jy();
          Q("click", Se, () => _(c, e(c) + au)), y(Me, Se);
        };
        V(de, (Me) => {
          e(m).length > e(c) && Me(ye);
        });
      }
      var Ve = v(de, 2);
      {
        var it = (Me) => {
          var Se = Qy(), Ue = f(Se);
          C((Ye) => L(Ue, `Include ${Ye ?? ""} who look like strangers`), [() => pt(e(h).others.length)]), Q("click", Se, () => _(u, !0)), y(Me, Se);
        };
        V(Ve, (Me) => {
          e(h).others.length && !e(u) && Me(it);
        });
      }
      C(() => L(me, e(r).people.length ? "Who else is here" : "Who is here")), y(X, $);
    };
    V(B, (X) => {
      e(r) === null ? X(Y) : e(r).ready ? e(g) ? X(j, 2) : X(ne, -1) : X(G, 1);
    });
  }
  y(n, R), Dt();
}
jt(["click"]);
Qv();
xi();
const n2 = { "/add": Zg, "/people": t2, "/out": my };
uh(n2[location.pathname] ?? Gw, { target: document.getElementById("app") });
