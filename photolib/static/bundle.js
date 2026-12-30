var $o = Array.isArray, qd = Array.prototype.indexOf, Do = Array.prototype.includes, el = Array.from, Wd = Object.defineProperty, Rr = Object.getOwnPropertyDescriptor, Yd = Object.getOwnPropertyDescriptors, iu = Object.prototype, Ud = Array.prototype, si = Object.getPrototypeOf, Fi = Object.isExtensible;
function bs(n) {
  return typeof n == "function";
}
const $t = () => {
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
function oi(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function ss(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Yn = 2, As = 4, tl = 8, uu = 1 << 24, Ra = 16, za = 32, pr = 64, Cl = 128, Pa = 512, Ln = 1024, Nn = 2048, Ba = 4096, sa = 8192, wa = 16384, ds = 32768, Ll = 1 << 25, mr = 65536, Fo = 1 << 17, Gd = 1 << 18, Is = 1 << 19, Xd = 1 << 20, Za = 1 << 25, cs = 65536, jo = 1 << 21, ks = 1 << 22, Pr = 1 << 23, zr = Symbol("$state"), du = Symbol("legacy props"), Vd = Symbol(""), fu = Symbol("attributes"), Nl = Symbol("class"), Il = Symbol("style"), Dl = Symbol("text"), Po = Symbol("form reset"), po = new class extends Error {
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
const cf = 1, uf = 2, vu = 4, df = 8, ff = 16, hf = 1, vf = 4, gf = 8, pf = 16, mf = 1, _f = 2, bf = 4, gu = 1, wf = 2, Cn = Symbol("uninitialized"), yf = "http://www.w3.org/1999/xhtml";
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
function ji(n, t = !1, a = !1) {
  return zo(n, /* @__PURE__ */ new Map(), "", Ef, null, a);
}
function zo(n, t, a, r, s = null, o = !1) {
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
    if ($o(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = zo(u, t, a, r, null, o));
      }
      return i;
    }
    if (si(n) === iu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = zo(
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
      return zo(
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
let Xn = null;
function Rs(n) {
  Xn = n;
}
function Ft(n, t = !1, a) {
  Xn = {
    p: Xn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Ut
    ),
    l: null
  };
}
function jt(n) {
  var t = (
    /** @type {ComponentContext} */
    Xn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Du(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Xn = t.p, n ?? /** @type {T} */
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
function Da(n) {
  if (ns.length === 0 && !oo) {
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
  var t = Ut;
  if (t === null)
    return Qt.f |= Pr, n;
  if ((t.f & ds) === 0 && (t.f & As) === 0)
    throw n;
  Tr(n, t);
}
function Tr(n, t) {
  if (!(t !== null && (t.f & wa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Cl) !== 0) {
        if ((t.f & ds) === 0)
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
function An(n, t) {
  n.f = n.f & Af | t;
}
function li(n) {
  (n.f & Pa) !== 0 || n.deps === null ? An(n, Ln) : An(n, Ba);
}
function yu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Yn) === 0 || (t.f & cs) === 0 || (t.f ^= cs, yu(
        /** @type {Derived} */
        t.deps
      ));
}
function xu(n, t, a) {
  (n.f & Nn) !== 0 ? t.add(n) : (n.f & Ba) !== 0 && a.add(n), yu(n.deps), An(n, Ln);
}
let xo = !1;
function Rf(n) {
  var t = xo;
  try {
    return xo = !1, [n(), xo];
  } finally {
    xo = t;
  }
}
function ii(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Da(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Bi = !1;
function Pf() {
  Bi || (Bi = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Po]?.();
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
  bo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function $a(n) {
  var t = Qt, a = Ut;
  Oa(null), Qa(null);
  try {
    return n();
  } finally {
    Oa(t), Qa(a);
  }
}
function Of(n, t, a, r = a) {
  n.addEventListener(t, () => $a(a));
  const s = (
    /** @type {any} */
    n[Po]
  );
  s ? n[Po] = () => {
    s(), r(!0);
  } : n[Po] = () => r(!0), Pf();
}
function ku(n) {
  let t = 0, a = us(0), r;
  return () => {
    hi() && (e(a), nl(() => (t === 0 && (r = bn(() => n(() => lo(a)))), t += 1, () => {
      Da(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, lo(a));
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
  #_ = ku(() => (this.#d = us(this.#g), () => {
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
        Ut
      );
      l.b = this, l.f |= Cl, r(o);
    }, this.parent = /** @type {Effect} */
    Ut.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Fs(() => {
      this.#h();
    }, Cf);
  }
  #m() {
    try {
      this.#o = Ta(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    Da(s), a && (this.#i = Ta(() => {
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
      a = !0, r && lf(), this.#i !== null && ls(this.#i, () => {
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
    t && (this.is_pending = !0, this.#a = Ta(() => t(this.#e)), Da(() => {
      var a = this.#s = document.createDocumentFragment(), r = hr();
      a.append(r), this.#o = this.#v(() => Ta(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ls(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Yt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Ta(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        gi(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ta(() => a(this.#e));
      } else
        this.#w(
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
    var a = Ut, r = Qt, s = Xn;
    Qa(this.#r), Oa(this.#r), Rs(this.#r.ctx);
    try {
      return Or.ensure(), t();
    } catch (o) {
      return wu(o), null;
    } finally {
      Qa(a), Oa(r), Rs(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && ls(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Da(() => {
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
    Yt?.is_fork ? (this.#o && Yt.skip_effect(this.#o), this.#a && Yt.skip_effect(this.#a), this.#i && Yt.skip_effect(this.#i), Yt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (ha(this.#o), this.#o = null), this.#a && (ha(this.#a), this.#a = null), this.#i && (ha(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Ta(() => {
            var i = (
              /** @type {Effect} */
              Ut
            );
            i.b = this, i.f |= Cl, a(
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
    Da(() => {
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
  const s = co;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ut
  ), c = Df(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & wa) === 0) {
      c();
      try {
        r([...l, ...m]);
      } catch (x) {
        Tr(x, i);
      }
      Bo();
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
    c(), h(), Bo();
  }) : h();
}
function Df() {
  var n = (
    /** @type {Effect} */
    Ut
  ), t = Qt, a = Xn, r = (
    /** @type {Batch} */
    Yt
  );
  return function(o = !0) {
    Qa(n), Oa(t), Rs(a), o && (n.f & wa) === 0 && (r?.activate(), r?.apply());
  };
}
function Bo(n = !0) {
  Qa(null), Oa(null), Rs(null), n && Yt?.deactivate();
}
function Su() {
  var n = (
    /** @type {Effect} */
    Ut
  ), t = n.b, a = (
    /** @type {Batch} */
    Yt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function co(n) {
  var t = Yn | Nn;
  return Ut !== null && (Ut.f |= Is), {
    ctx: Xn,
    deps: null,
    effects: null,
    equals: pu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Cn
    ),
    wv: 0,
    parent: Ut,
    ac: null
  };
}
const Qs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ff(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ut
  );
  r === null && Jd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = us(
    /** @type {V} */
    Cn
  ), l = !Qt, i = /* @__PURE__ */ new Set();
  return $f(() => {
    var c = (
      /** @type {Effect} */
      Ut
    ), u = cu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (m) => {
        m !== po && u.reject(m);
      }).finally(Bo);
    } catch (m) {
      u.reject(m), Bo();
    }
    var d = (
      /** @type {Batch} */
      Yt
    );
    if (l) {
      if ((c.f & ds) !== 0)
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
    const h = (m, x = void 0) => {
      g?.(), i.delete(u), x !== Qs && (d.activate(), x ? (o.f |= Pr, Ps(o, x)) : ((o.f & Pr) !== 0 && (o.f ^= Pr), Ps(o, m)), d.deactivate());
    };
    u.promise.then(h, (m) => h(null, m || "unknown"));
  }), bo(() => {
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
  const t = /* @__PURE__ */ co(n);
  return qu(t), t;
}
// @__NO_SIDE_EFFECTS__
function mo(n) {
  const t = /* @__PURE__ */ co(n);
  return t.equals = mu, t;
}
function jf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      ha(
        /** @type {Effect} */
        t[a]
      );
  }
}
function ci(n) {
  var t, a = Ut, r = n.parent;
  if (!_r && r !== null && n.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (wa | sa)) !== 0)
    return xf(), n.v;
  Qa(r);
  try {
    n.f &= ~cs, jf(n), t = Ku(n);
  } finally {
    Qa(a);
  }
  return t;
}
function Mu(n) {
  var t = ci(n);
  if (!n.equals(t) && (n.wv = Yu(), (!Yt?.is_fork || n.deps === null) && (Yt !== null ? (Yt.capture(n, t, !0), Fl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    An(n, Ln);
    return;
  }
  _r || (Fa !== null ? (hi() || Yt?.is_fork) && Fa.set(n, t) : li(n));
}
function Bf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && $a(() => {
        t.ac.abort(po), t.ac = null;
      }), t.fn !== null && (t.teardown = $t), uo(t, 0), vi(t));
}
function Eu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && zs(t);
}
let dl = null, hs = null, Yt = null, Fl = null, Fa = null, jl = null, oo = !1, fl = !1, ws = null, Oo = null;
var Hi = 0;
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
    hs === null ? dl = hs = this : (hs.#t = this, this.#n = hs), hs = this;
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
        An(s, Nn), a(s);
      for (s of r.m)
        An(s, Ba), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Hi++ > 1e3 && (this.#v(), Wf());
    for (const c of this.#c)
      this.#u.delete(c), An(c, Nn), this.schedule(c);
    for (const c of this.#u)
      An(c, Ba), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ws = [], r = [], s = Oo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Ru(c), this.#_() || this.discard(), u;
      }
    if (Yt = null, s.length > 0) {
      var o = Or.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ws = null, Oo = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Au(c, u);
      s.length > 0 && /** @type {unknown} */
      Yt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Fl = this, qi(r), qi(a), Fl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Yt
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
    t.f ^= Ln;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (za | pr)) !== 0, i = l && (o & Ln) !== 0, c = i || (o & sa) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Ln : (o & As) !== 0 ? a.push(s) : wo(s) && ((o & Ra) !== 0 && this.#u.add(s), zs(s));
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
      if (s !== null && !((r.f & Yn) !== 0 && (r.f & (Nn | Ba)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Yn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (ks | Ra) && !this.async_deriveds.has(l) && (this.#u.delete(l), An(l, Nn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#v(), Yt = this, this.#m();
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
    t.v !== Cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Pr) === 0 && (this.current.set(t, [a, r]), Fa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Yt = this;
  }
  deactivate() {
    Yt = null, Fa = null;
  }
  flush() {
    try {
      fl = !0, Yt = this, this.#m();
    } finally {
      Hi = 0, jl = null, ws = null, Oo = null, fl = !1, Yt = null, Fa = null, os.clear();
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
    for (let g = dl; g !== null; g = g.#t) {
      var t = g.id < this.id, a = [];
      for (const [h, [m, x]] of this.current) {
        if (g.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && m !== r)
            g.current.set(h, [m, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, m] of this.async_deriveds) {
          const x = g.async_deriveds.get(h);
          x && m.promise.then(x.resolve).catch(x.reject);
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
                (m.f & (Ra | ks)) !== 0 ? g.schedule(m) : g.#h([m]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Tu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, m]) => {
            const x = this.current.get(h);
            return x ? x[0] !== m[0] || x[1] !== m[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (wa | sa | Fo)) === 0 && ui(h, u, i) && ((h.f & (ks | Ra)) !== 0 ? (An(h, Nn), g.schedule(h)) : g.#c.add(h));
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
    this.#d || (this.#d = !0, Da(() => {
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
    if (Yt === null) {
      const t = Yt = new Or();
      !fl && !oo && Da(() => {
        t.#e || t.flush();
      });
    }
    return Yt;
  }
  apply() {
    {
      Fa = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (jl = t, t.b?.is_pending && (t.f & (As | tl | uu)) !== 0 && (t.f & ds) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ws !== null && a === Ut && (Qt === null || (Qt.f & Yn) === 0))
        return;
      if ((r & (pr | za)) !== 0) {
        if ((r & Ln) === 0)
          return;
        a.f ^= Ln;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? dl = a : t.#t = a, a === null ? hs = t : a.#n = t, this.linked = !1;
    }
  }
}
function qf(n) {
  var t = oo;
  oo = !0;
  try {
    for (var a; ; ) {
      if (Tf(), Yt === null)
        return (
          /** @type {T} */
          a
        );
      Yt.flush();
    }
  } finally {
    oo = t;
  }
}
function Wf() {
  try {
    nf();
  } catch (n) {
    Tr(n, jl);
  }
}
let ir = null;
function qi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (wa | sa)) === 0 && wo(r) && (ir = /* @__PURE__ */ new Set(), zs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && ju(r), ir?.size > 0)) {
        os.clear();
        for (const s of ir) {
          if ((s.f & (wa | sa)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ir.has(l) && (ir.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (wa | sa)) === 0 && zs(c);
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
      (o & Yn) !== 0 ? Tu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (ks | Ra)) !== 0 && (o & Nn) === 0 && ui(s, t, r) && (An(s, Nn), di(
        /** @type {Effect} */
        s
      ));
    }
}
function ui(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Do.call(t, s))
        return !0;
      if ((s.f & Yn) !== 0 && ui(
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
function di(n) {
  Yt.schedule(n);
}
function Au(n, t) {
  if (!((n.f & za) !== 0 && (n.f & Ln) !== 0)) {
    (n.f & Nn) !== 0 ? t.d.push(n) : (n.f & Ba) !== 0 && t.m.push(n), An(n, Ln);
    for (var a = n.first; a !== null; )
      Au(a, t), a = a.next;
  }
}
function Ru(n) {
  An(n, Ln);
  for (var t = n.first; t !== null; )
    Ru(t), t = t.next;
}
let Ho = /* @__PURE__ */ new Set();
const os = /* @__PURE__ */ new Map();
let Pu = !1;
function us(n, t) {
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
function Q(n, t) {
  const a = us(n);
  return qu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Yf(n, t = !1, a = !0) {
  const r = us(n);
  return t || (r.equals = mu), r;
}
function _(n, t, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ja || (Qt.f & Fo) !== 0) && _u() && (Qt.f & (Yn | Ra | ks | Fo)) !== 0 && (Ja === null || !Ja.has(n)) && of();
  let r = a ? Gt(t) : t;
  return Ps(n, r, Oo);
}
function Ps(n, t, a = null) {
  if (!n.equals(t)) {
    os.set(n, _r ? t : n.v);
    var r = Or.ensure();
    if (r.capture(n, t), (n.f & Yn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Nn) !== 0 && ci(s), Fa === null && li(s);
    }
    n.wv = Yu(), zu(n, Nn, a), Ut !== null && (Ut.f & Ln) !== 0 && (Ut.f & (za | pr)) === 0 && (Ma === null ? nh([n]) : Ma.push(n)), !r.is_fork && Ho.size > 0 && !Pu && Uf();
  }
  return t;
}
function Uf() {
  Pu = !1;
  for (const n of Ho) {
    (n.f & Ln) !== 0 && An(n, Ba);
    let t;
    try {
      t = wo(n);
    } catch {
      t = !0;
    }
    t && zs(n);
  }
  Ho.clear();
}
function fi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return _(n, a), r;
}
function lo(n) {
  _(n, n.v + 1);
}
function zu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Nn) === 0;
      if (c && An(l, t), (i & Fo) !== 0)
        Ho.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Yn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Fa?.delete(u), (i & cs) === 0 && (i & Pa && (Ut === null || (Ut.f & jo) === 0) && (l.f |= cs), zu(u, Ba, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Ra) !== 0 && ir !== null && ir.add(d), a !== null ? a.push(d) : di(d);
      }
    }
}
function Gt(n) {
  if (typeof n != "object" || n === null || zr in n)
    return n;
  const t = si(n);
  if (t !== iu && t !== Ud)
    return n;
  var a = /* @__PURE__ */ new Map(), r = $o(n), s = /* @__PURE__ */ Q(0), o = is, l = (i) => {
    if (is === o)
      return i();
    var c = Qt, u = is;
    Oa(null), Ui(o);
    var d = i();
    return Oa(c), Ui(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ Q(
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
          var g = /* @__PURE__ */ Q(u.value);
          return a.set(c, g), g;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ Q(Cn));
            a.set(c, d), lo(s);
          }
        } else
          _(u, Cn), lo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === zr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Rr(i, c)?.writable) && (d = l(() => {
          var m = Gt(g ? i[c] : Cn), x = /* @__PURE__ */ Q(m);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Cn ? void 0 : h;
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
          if (g !== void 0 && h !== Cn)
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
        var u = a.get(c), d = u !== void 0 && u.v !== Cn || Reflect.has(i, c);
        if (u !== void 0 || Ut !== null && (!d || Rr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Gt(i[c]) : Cn, m = /* @__PURE__ */ Q(h);
            return m;
          }), a.set(c, u));
          var g = e(u);
          if (g === Cn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var g = a.get(c), h = c in i;
        if (r && c === "length")
          for (var m = u; m < /** @type {Source<number>} */
          g.v; m += 1) {
            var x = a.get(m + "");
            x !== void 0 ? _(x, Cn) : m in i && (x = l(() => /* @__PURE__ */ Q(Cn)), a.set(m + "", x));
          }
        if (g === void 0)
          (!h || Rr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ Q(void 0)), _(g, Gt(u)), a.set(c, g));
        else {
          h = g.v !== Cn;
          var b = l(() => Gt(u));
          _(g, b);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && _(k, S + 1);
          }
          lo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var h = a.get(g);
          return h === void 0 || h.v !== Cn;
        });
        for (var [u, d] of a)
          d.v !== Cn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        sf();
      }
    }
  );
}
function Wi(n) {
  try {
    if (n !== null && typeof n == "object" && zr in n)
      return n[zr];
  } catch {
  }
  return n;
}
function Kf(n, t) {
  return Object.is(Wi(n), Wi(t));
}
var pn, Ou, Cu, Lu, Nu;
function Gf() {
  if (pn === void 0) {
    pn = window, Ou = document, Cu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Lu = Rr(t, "firstChild").get, Nu = Rr(t, "nextSibling").get, Fi(n) && (n[Nl] = void 0, n[fu] = null, n[Il] = void 0, n.__e = void 0), Fi(a) && (a[Dl] = void 0);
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
function _o(n) {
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
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ _o(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ _o(r);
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
  Ut === null && (Qt === null && tf(), ef()), _r && $d();
}
function Jf(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function br(n, t) {
  var a = Ut;
  a !== null && (a.f & sa) !== 0 && (n |= sa);
  var r = {
    ctx: Xn,
    deps: null,
    nodes: null,
    f: n | Nn | Pa,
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
  if ((n & As) !== 0)
    ws !== null ? ws.push(r) : Or.ensure().schedule(r);
  else if (t !== null) {
    try {
      zs(r);
    } catch (l) {
      throw ha(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Is) === 0 && (s = s.first, (n & Ra) !== 0 && (n & mr) !== 0 && s !== null && (s.f |= mr));
  }
  if (s !== null && (s.parent = a, a !== null && Jf(s, a), Qt !== null && (Qt.f & Yn) !== 0 && (n & pr) === 0)) {
    var o = (
      /** @type {Derived} */
      Qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function hi() {
  return Qt !== null && !ja;
}
function bo(n) {
  const t = br(tl, null);
  return An(t, Ln), t.teardown = n, t;
}
function Pt(n) {
  Zf();
  var t = (
    /** @type {Effect} */
    Ut.f
  ), a = !Qt && (t & za) !== 0 && Xn !== null && !Xn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Xn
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
    a.outro ? ls(t, () => {
      ha(t), r(void 0);
    }) : (ha(t), r(void 0));
  });
}
function Ds(n) {
  return br(As, n);
}
function $f(n) {
  return br(ks | Is, n);
}
function nl(n, t = 0) {
  return br(tl | t, n);
}
function C(n, t = [], a = [], r = []) {
  If(r, t, a, (s) => {
    br(tl, () => {
      n(...s.map(e));
    });
  });
}
function Fs(n, t = 0) {
  var a = br(Ra | t, n);
  return a;
}
function Ta(n) {
  return br(za | Is, n);
}
function Fu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = _r, r = Qt;
    Yi(!0), Oa(null);
    try {
      t.call(null);
    } finally {
      Yi(a), Oa(r);
    }
  }
}
function vi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && $a(() => {
      s.abort(po);
    });
    var r = a.next;
    (a.f & pr) !== 0 ? a.parent = null : ha(a, t), a = r;
  }
}
function eh(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & za) === 0 && ha(t), t = a;
  }
}
function ha(n, t = !0) {
  var a = !1;
  (t || (n.f & Gd) !== 0) && n.nodes !== null && n.nodes.end !== null && (th(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Ll, vi(n, t && !a), uo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Fu(n), n.f ^= Ll, n.f |= wa;
  var s = n.parent;
  s !== null && s.first !== null && ju(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function th(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ _o(n);
    n.remove(), n = a;
  }
}
function ju(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ls(n, t, a = !0) {
  var r = [];
  Bu(n, r, !0);
  var s = () => {
    a && ha(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Bu(n, t, a) {
  if ((n.f & sa) === 0) {
    n.f ^= sa;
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
        (s.f & za) !== 0 && (n.f & Ra) !== 0;
        Bu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function qo(n) {
  Hu(n, !0);
}
function Hu(n, t) {
  if ((n.f & sa) !== 0) {
    n.f ^= sa, (n.f & Ln) === 0 && (An(n, Nn), Or.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & mr) !== 0 || (a.f & za) !== 0;
      Hu(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function gi(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ _o(a);
      t.append(a), a = s;
    }
}
let Co = !1, _r = !1;
function Yi(n) {
  _r = n;
}
let Qt = null, ja = !1;
function Oa(n) {
  Qt = n;
}
let Ut = null;
function Qa(n) {
  Ut = n;
}
let Ja = null;
function qu(n) {
  Qt !== null && (Ja ??= /* @__PURE__ */ new Set()).add(n);
}
let da = null, ba = 0, Ma = null;
function nh(n) {
  Ma = n;
}
let Wu = 1, as = 0, is = as;
function Ui(n) {
  is = n;
}
function Yu() {
  return ++Wu;
}
function wo(n) {
  var t = n.f;
  if ((t & Nn) !== 0)
    return !0;
  if (t & Yn && (n.f &= ~cs), (t & Ba) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (wo(
        /** @type {Derived} */
        o
      ) && Mu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Pa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Fa === null && An(n, Ln);
  }
  return !1;
}
function Uu(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Ja !== null && Ja.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Yn) !== 0 ? Uu(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? An(o, Nn) : (o.f & Ln) !== 0 && An(o, Ba), di(
        /** @type {Effect} */
        o
      ));
    }
}
function Ku(n) {
  var t = da, a = ba, r = Ma, s = Qt, o = Ja, l = Xn, i = ja, c = is, u = n.f;
  da = /** @type {null | Value[]} */
  null, ba = 0, Ma = null, Qt = (u & (za | pr)) === 0 ? n : null, Ja = null, Rs(n.ctx), ja = !1, is = ++as, n.ac !== null && ($a(() => {
    n.ac.abort(po);
  }), n.ac = null);
  try {
    n.f |= jo;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= ds;
    var h = n.deps, m = Yt?.is_fork;
    if (da !== null) {
      var x;
      if (m || uo(n, ba), h !== null && ba > 0)
        for (h.length = ba + da.length, x = 0; x < da.length; x++)
          h[ba + x] = da[x];
      else
        n.deps = h = da;
      if (hi() && (n.f & Pa) !== 0)
        for (x = ba; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !m && h !== null && ba < h.length && (uo(n, ba), h.length = ba);
    if (_u() && Ma !== null && !ja && h !== null && (n.f & (Yn | Ba | Nn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Ma.length; x++)
        Uu(
          Ma[x],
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
      Ma !== null && (r === null ? r = Ma : r.push(.../** @type {Source[]} */
      Ma));
    }
    return (n.f & Pr) !== 0 && (n.f ^= Pr), g;
  } catch (b) {
    return wu(b);
  } finally {
    n.f ^= jo, da = t, ba = a, Ma = r, Qt = s, Ja = o, Rs(l), ja = i, is = c;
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
  if (a === null && (t.f & Yn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (da === null || !Do.call(da, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Pa) !== 0 && (o.f ^= Pa, o.f &= ~cs), o.v !== Cn && li(o), o.ac !== null && $a(() => {
      o.ac.abort(po), o.ac = null, An(o, Nn);
    }), Bf(o), uo(o, 0);
  }
}
function uo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      ah(n, a[r]);
}
function zs(n) {
  var t = n.f;
  if ((t & wa) === 0) {
    An(n, Ln);
    var a = Ut, r = Co;
    Ut = n, Co = (t & (za | pr)) === 0;
    try {
      (t & (Ra | uu)) !== 0 ? eh(n) : vi(n), Fu(n);
      var s = Ku(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Wu;
      var o;
    } finally {
      Co = r, Ut = a;
    }
  }
}
async function Cr() {
  await Promise.resolve(), qf();
}
function e(n) {
  var t = n.f, a = (t & Yn) !== 0;
  if (Qt !== null && !ja) {
    var r = Ut !== null && (Ut.f & wa) !== 0;
    if (!r && (Ja === null || !Ja.has(n))) {
      var s = Qt.deps;
      if ((Qt.f & jo) !== 0)
        n.rv < as && (n.rv = as, da === null && s !== null && s[ba] === n ? ba++ : da === null ? da = [n] : da.push(n));
      else {
        Qt.deps ??= [], Do.call(Qt.deps, n) || Qt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Qt] : Do.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (_r && os.has(n))
    return os.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (_r) {
      var i = l.v;
      return ((l.f & Ln) === 0 && l.reactions !== null || Xu(l)) && (i = ci(l)), os.set(l, i), i;
    }
    var c = (l.f & Pa) === 0 && !ja && Qt !== null && (Co || (Qt.f & Pa) !== 0), u = (l.f & ds) === 0;
    wo(l) && (c && (l.f |= Pa), Mu(l)), c && !u && (Eu(l), Gu(l));
  }
  if (Fa?.has(n))
    return Fa.get(n);
  if ((n.f & Pr) !== 0)
    throw n.v;
  return n.v;
}
function Gu(n) {
  if (n.f |= Pa, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Yn) !== 0 && (t.f & Pa) === 0 && (Eu(
        /** @type {Derived} */
        t
      ), Gu(
        /** @type {Derived} */
        t
      ));
}
function Xu(n) {
  if (n.v === Cn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (os.has(t) || (t.f & Yn) !== 0 && Xu(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function bn(n) {
  var t = ja;
  try {
    return ja = !0, n();
  } finally {
    ja = t;
  }
}
const rh = ["touchstart", "touchmove"];
function sh(n) {
  return rh.includes(n);
}
const $s = Symbol("events"), Vu = /* @__PURE__ */ new Set(), Bl = /* @__PURE__ */ new Set();
function Zu(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Hl.call(t, o), !o.cancelBubble)
      return $a(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Da(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function oh(n, t, a, r = {}) {
  var s = Zu(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Lt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = Zu(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && bo(() => {
    t.removeEventListener(n, l, o);
  });
}
function J(n, t, a) {
  (t[$s] ??= {})[n] = a;
}
function Wt(n) {
  for (var t = 0; t < n.length; t++)
    Vu.add(n[t]);
  for (var a of Bl)
    a(n);
}
let Ki = null;
function Hl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Ki = n;
  var l = 0, i = Ki === n && n[$s];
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
    Wd(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, g = Ut;
    Oa(null), Qa(null);
    try {
      for (var h, m = []; o !== null && o !== t; ) {
        try {
          var x = o[$s]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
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
      n[$s] = t, delete n.currentTarget, Oa(d), Qa(g);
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
    Ut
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
function Vn(n, t) {
  return /* @__PURE__ */ ch(n, t, "svg");
}
function fn(n = "") {
  {
    var t = hr(n + "");
    return Os(t, t), t;
  }
}
function fa() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = hr();
  return n.append(t, a), Os(t, a), n;
}
function w(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let ql = !0;
function L(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Dl] ??= n.nodeValue) && (n[Dl] = a, n.nodeValue = `${a}`);
}
function uh(n, t) {
  return dh(n, t);
}
const ko = /* @__PURE__ */ new Map();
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
        Ft({});
        var x = (
          /** @type {ComponentContext} */
          Xn
        );
        o && (x.c = o), s && (r.$$events = s), ql = l, c = n(m, r) || {}, ql = !0, jt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (m) => {
      for (var x = 0; x < m.length; x++) {
        var b = m[x];
        if (!g.has(b)) {
          g.add(b);
          var p = sh(b);
          for (const R of [t, document]) {
            var k = ko.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ko.set(R, k));
            var S = k.get(b);
            S === void 0 ? (R.addEventListener(b, Hl, { passive: p }), k.set(b, 1)) : k.set(b, S + 1);
          }
        }
      }
    };
    return h(el(Vu)), Bl.add(h), () => {
      for (var m of g)
        for (const p of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            ko.get(p)
          ), b = (
            /** @type {number} */
            x.get(m)
          );
          --b == 0 ? (p.removeEventListener(m, Hl), x.delete(m), x.size === 0 && ko.delete(p)) : x.set(m, b);
        }
      Bl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return fh.set(c, u), c;
}
let fh = /* @__PURE__ */ new WeakMap();
class al {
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
        qo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (qo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (ha(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            gi(l, u), u.append(hr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            ha(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ls(l, i, !1)) : i();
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
      a.includes(r) || (ha(s.effect), this.#t.delete(r));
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
    ), s = Iu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = hr();
        o.append(l), this.#t.set(t, {
          effect: Ta(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Ta(() => a(this.anchor))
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
function K(n, t, a = !1) {
  var r = new al(n), s = a ? mr : 0;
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
function fo(n, t, a) {
  var r = new al(n);
  Fs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    hh), r.ensure(s, a);
  });
}
function Ia(n, t) {
  return t;
}
function vh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    ls(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Wl(n, el(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
    Wl(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Wl(n, t, a = !0) {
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
      gi(o, l);
    } else
      ha(t[s], a);
  }
}
var Gi;
function Et(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & vu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(hr());
  }
  var d = null, g = /* @__PURE__ */ mo(() => {
    var R = a();
    return (
      /** @type {V[]} */
      $o(R) ? R : R == null ? [] : el(R)
    );
  }), h, m = /* @__PURE__ */ new Map(), x = !0;
  function b(R) {
    (S.effect.f & wa) === 0 && (S.pending.delete(R), S.fallback = d, gh(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Za) === 0 ? qo(d) : (d.f ^= Za, eo(d, null, l)) : ls(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var k = Fs(() => {
    h = /** @type {V[]} */
    e(g);
    for (var R = h.length, O = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      Yt
    ), A = Iu(), z = 0; z < R; z += 1) {
      var F = h[z], I = r(F, z), E = x ? null : i.get(I);
      E ? (E.v && Ps(E.v, F), E.i && Ps(E.i, z), A && N.unskip_effect(E.e)) : (E = ph(
        i,
        x ? l : Gi ??= hr(),
        F,
        I,
        z,
        s,
        t,
        a
      ), x || (E.e.f |= Za), i.set(I, E)), O.add(I);
    }
    if (R === 0 && o && !d && (x ? d = Ta(() => o(l)) : (d = Ta(() => o(Gi ??= hr())), d.f |= Za)), R > O.size && Qd(), !x)
      if (m.set(N, O), A) {
        for (const [B, W] of i)
          O.has(B) || N.skip_effect(W.e);
        N.oncommit(b), N.ondiscard(p);
      } else
        b(N);
    e(g);
  }), S = { effect: k, items: i, pending: m, outrogroups: null, fallback: d };
  x = !1;
}
function Gs(n) {
  for (; n !== null && (n.f & za) === 0; )
    n = n.next;
  return n;
}
function gh(n, t, a, r, s) {
  var o = (r & df) !== 0, l = t.length, i = n.items, c = Gs(n.effect.first), u, d = null, g, h = [], m = [], x, b, p, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], b = s(x, k), p = /** @type {EachItem} */
      i.get(b).e, (p.f & Za) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], b = s(x, k), p = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const E of n.outrogroups)
        E.pending.delete(p), E.done.delete(p);
    if ((p.f & sa) !== 0 && (qo(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Za) !== 0)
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
          Sr(n, N.prev, A.next), Sr(n, d, N), Sr(n, A, R), c = R, d = A, k -= 1, h = [], m = [];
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
      E.pending.size === 0 && (Wl(n, el(E.done)), n.outrogroups?.delete(E));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (p of u)
        (p.f & sa) === 0 && z.push(p);
    for (; c !== null; )
      (c.f & sa) === 0 && c !== n.fallback && z.push(c), c = Gs(c.next);
    var F = z.length;
    if (F > 0) {
      var I = (r & vu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < F; k += 1)
          z[k].nodes?.a?.measure();
        for (k = 0; k < F; k += 1)
          z[k].nodes?.a?.fix();
      }
      vh(n, z, I);
    }
  }
  o && Da(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function ph(n, t, a, r, s, o, l, i) {
  var c = (l & cf) !== 0 ? (l & ff) === 0 ? /* @__PURE__ */ Yf(a, !1, !1) : us(a) : null, u = (l & uf) !== 0 ? us(s) : null;
  return {
    v: c,
    i: u,
    e: Ta(() => (o(t, c ?? a, u ?? s, i), () => {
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
        /* @__PURE__ */ _o(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Sr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function yo(n, t, ...a) {
  var r = new al(n);
  Fs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, mr);
}
function mh(n, t, a) {
  var r = new al(n);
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
function So(n, t) {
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
function Xi(n) {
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
    Ut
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
        i = Wo(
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
          n.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = n;
}
function ya(n, t, a, r) {
  var s = (n & mf) !== 0, o = (n & _f) !== 0, l = s && o, i = (n & bf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, m;
  function x() {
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
      o || h?.abort(), h = Wo(
        t,
        x(),
        m,
        1,
        () => {
          So(t, "introstart");
        },
        () => {
          So(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, m = Wo(
        t,
        x(),
        h,
        0,
        () => {
          So(t, "outrostart");
        },
        () => {
          So(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), m?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ut
  );
  if ((p.nodes.t ??= []).push(b), s && ql) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & mr) !== 0; )
        for (; (S = S.parent) && (S.f & Ra) === 0; )
          ;
      k = !S || (S.f & ds) !== 0;
    }
    k && Ds(() => {
      bn(() => b.in());
    });
  }
}
function Wo(n, t, a, r, s, o) {
  var l = r === 1;
  if (bs(t)) {
    var i, c = !1;
    return Da(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Wo(n, k, a, r, s, o);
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
      abort: $t,
      deactivate: $t,
      reset: $t,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: g, easing: h = yh } = t;
  var m = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var x = Xi(d(0, 1));
    m.push(x, x);
  }
  var b = () => 1 - r, p = n.animate(m, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - k, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), O = [];
    if (R > 0) {
      var N = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), z = 0; z <= A; z += 1) {
          var F = k + S * h(z / A), I = Xi(d(F, 1 - F));
          O.push(I), N ||= I.overflow === "hidden";
        }
      N && (n.style.overflow = "hidden"), b = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return k + S * h(E / R);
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
      p && (p.cancel(), p.effect = null, p.onfinish = $t);
    },
    deactivate: () => {
      o = $t;
    },
    reset: () => {
      r === 0 && g?.(1, 0);
    },
    t: () => b()
  };
}
function Rn(n, t, a) {
  Ds(() => {
    var r = bn(() => t(n, a?.()) || {});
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
function rl(n) {
  return typeof n == "object" ? kh(n) : n ?? "";
}
const Vi = [...` 	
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
          (l === 0 || Vi.includes(r[l - 1])) && (i === r.length || Vi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Zi(n, t = !1) {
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
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Zi(r)), s && (a += Zi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ke(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Nl]
  );
  if (l !== a || l === void 0) {
    var i = Sh(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Nl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function hl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Xt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Il]
  );
  if (s !== t) {
    var o = Mh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Il] = t;
  } else r && (Array.isArray(r) ? (hl(n, a?.[0], r[0]), hl(n, a?.[1], r[1], "important")) : hl(n, a, r));
  return r;
}
function to(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!$o(t))
      return kf();
    for (var r of n.options)
      r.selected = t.includes(Ji(r));
    return;
  }
  for (r of n.options) {
    var s = Ji(r);
    if (Kf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Mo(n) {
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
  }), bo(() => {
    t.disconnect();
  });
}
function Ji(n) {
  return "__value" in n ? n.__value : n.value;
}
const Eh = Symbol("is custom element"), Th = Symbol("is html"), Ah = Zd ? "progress" : "PROGRESS";
function dr(n, t) {
  var a = pi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Ah) || (n.value = t ?? "");
}
function Rh(n, t) {
  var a = pi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function he(n, t, a, r) {
  var s = pi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Vd] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Ph(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function pi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[fu] ??= {
      [Eh]: n.nodeName.includes("-"),
      [Th]: n.namespaceURI === yf
    }
  );
}
var Qi = /* @__PURE__ */ new Map();
function Ph(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Qi.get(t);
  if (a) return a;
  Qi.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Yd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = si(s);
  }
  return a;
}
function ho(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Of(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = vl(n) ? gl(o) : o, a(o), Yt !== null && r.add(Yt), await Cr(), o !== (o = t())) {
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
  bn(t) == null && n.value && (a(vl(n) ? gl(n.value) : n.value), Yt !== null && r.add(Yt)), nl(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Yt
      );
      if (r.has(o))
        return;
    }
    vl(n) && s === gl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function vl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function gl(n) {
  return n === "" ? null : +n;
}
class mi {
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
          mi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var zh = /* @__PURE__ */ new mi({
  box: "border-box"
});
function Lr(n, t, a) {
  var r = zh.observe(n, () => a(n[t]));
  Ds(() => (bn(() => a(n[t])), r));
}
function pl(n, t) {
  return n === t || n?.[zr] === t;
}
function Un(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Xn.r
  ), o = (
    /** @type {Effect} */
    Ut
  );
  return Ds(() => {
    var l, i;
    return nl(() => {
      l = i, i = [], bn(() => {
        pl(a(...i), n) || (t(n, ...i), l && pl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Ll; )
        c = c.parent;
      const u = () => {
        i && pl(a(...i), n) && t(null, ...i);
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
  nl(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ds(s), bo(() => {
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
      if (bs(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      bs(s) && (s = s());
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
      if (bs(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Rr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === zr || t === du) return !1;
    for (let a of n.props)
      if (bs(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (bs(a) && (a = a()), !!a) {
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
function re(n, t, a, r) {
  var s = !0, o = (a & gf) !== 0, l = (a & pf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ co(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? bn(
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
  var m, x = !1;
  o ? [m, x] = Rf(() => (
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
        return arguments.length > 0 ? ((!N || p || x) && g(N ? b() : O), O) : b();
      })
    );
  }
  var k = !1, S = ((a & hf) !== 0 ? co : mo)(() => (k = !1, b()));
  o && e(S);
  var R = (
    /** @type {Effect} */
    Ut
  );
  return (
    /** @type {() => V} */
    (function(O, N) {
      if (arguments.length > 0) {
        const A = N ? e(S) : o ? Gt(O) : O;
        return _(S, A), k = !0, i !== void 0 && (i = A), O;
      }
      return _r && k || (R.f & wa) !== 0 ? S.v : e(S);
    })
  );
}
function wn(n) {
  Xn === null && hu(), Pt(() => {
    const t = bn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Nh(n) {
  Xn === null && hu(), wn(() => () => bn(n));
}
const Ih = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Ih);
const Dh = "X-Keep", Fh = "X-Stay", sl = 1 / 0, _i = (n) => n === sl ? "full" : String(n), jh = (n) => n === "full" ? sl : Number(n), Bh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Hh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function qh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Wh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: sl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Yh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Ss = [768, 1536], td = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, no = globalThis.document?.documentElement.dataset.hosted === "out", bi = /* @__PURE__ */ new Set();
function Uh(n = []) {
  for (const t of n) bi.add(t);
}
const wi = (n, t) => `/${n}/${t}.webp${bi.has(t) ? "?hidden" : ""}`, ys = (n, t = gn) => t ? `/p/384/${n}` : wi("t", n), $i = (n, t = gn) => t ? `/p/160/${n}` : wi("t", n), $r = (n) => Ss.find((t) => n * td <= t) ?? Ss[Ss.length - 1], Yo = (n, t = 1 / 0, a = gn) => a ? `/p/${$r(t)}/${n}` : wi($r(t) === Ss[0] ? "m" : "d", n), nd = Ss[Ss.length - 1], Kh = (n) => n * td > nd, Gh = (n, t = gn) => t ? `/p/full/${n}` : `/x/${n}.avif${bi.has(n) ? "?hidden" : ""}`;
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
async function ma(n, t = {}) {
  const a = await fetch(Yl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Uh(r.hidden), r;
}
async function _a(n, t) {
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
const Zt = {
  // --- reads
  photos: (n) => ma("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ma("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => ma("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => ma("/api/triage/counts", { ...ec(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ma("/api/triage/files"),
  screen: (n, t = {}) => ma("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ma("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ma("/api/triage/page", { ...ec(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ma("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => _a("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => _a("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => _a("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => _a("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ma("/api/people"),
  faces: (n) => ma("/api/people/faces", n),
  name: (n) => _a("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => _a("/api/people/in", { photos: n }),
  notIn: (n, t) => _a("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => _a("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => ma("/api/out", n),
  hide: (n, t) => _a("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => _a("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => _a("/api/take-out", { photos: n, out: t }),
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
  revealPhoto: (n) => _a("/api/reveal", { id: n }),
  revealOrigin: (n) => _a("/api/reveal", { origin: n }),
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
  rebuildStatus: () => ma("/api/triage/rebuild")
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
function $n(n) {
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
  return (t === "long" ? Zh : Jh).format(ol(n));
}
const Qh = new Intl.DateTimeFormat(void 0, { month: "long" }), yi = new Intl.DateTimeFormat(void 0, { month: "short" }), $h = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), rd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function ol(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function ev(n) {
  return n ? { name: yi.format(ol(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function tv(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = ol(n);
  return {
    month: yi.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: rd.format(a)
  };
}
function nv(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = ol(n), s = n.slice(0, 4), o = $h.format(r), l = rd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Qh : yi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const xi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], sd = "photos.days";
function av() {
  const n = localStorage.getItem(sd);
  return xi.some(({ value: t }) => t === n) ? n : "above";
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
const nc = 2e3, Ea = {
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
}, Ul = (n) => `/api/import/t/${n.s}.webp`, sv = (n) => `/api/import/p/${n.s}.webp`, ov = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Uo = (n) => ov[n.hint], od = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Kl = (n) => n ? vr(n) : "No reliable date";
function lv(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function ll(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Gl = (n, t, a = t + "s") => `${pt(n)} ${n === 1 ? t : a}`, Xl = (n, t) => [n && Gl(n, "photo"), t && Gl(t, "video")].filter(Boolean).join(" and "), Vl = "http://www.w3.org/2000/svg", es = {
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
], Zl = /* @__PURE__ */ new Set();
let Aa = { ...fr };
function cv() {
  return Aa;
}
function ml(n) {
  Aa = fv(n), ki();
  for (const t of Zl) t(Aa);
  return Aa;
}
function uv(n) {
  return Zl.add(n), () => Zl.delete(n);
}
function ao(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function dv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: qn(ao(n.r, t.r), 0, 255),
    g: qn(ao(n.g, t.g), 0, 255),
    b: qn(ao(n.b, t.b), 0, 255),
    a: qn(ao(n.a, t.a), 0, 1)
  };
}
function fv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(fr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = dv(t[r], s) : a[r] = ao(t[r], s);
  return a;
}
function Sa({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(n, t = 2) {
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
    const x = m / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const g = [], h = (m, x, b, p) => {
    let k = Math.atan2(m, -x);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(p, b);
    S < 0 && (S += Math.PI * 2);
    const R = Tn(rc(S, a), 3);
    g.push(`rgba(255, 255, 255, ${R}) ${Tn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [m, x, b] of hv)
    for (let p = 0; p <= u; p++) {
      const [k, S] = d[b ? u - p : p];
      h(m * (i + k), x * (c + S), m * k ** (r - 1), -x * S ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Tn(rc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function ki() {
  const n = Aa, t = document.documentElement.style, a = ac(n.refFresnelRange, n.refFresnelHardness), r = ac(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Tn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Tn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Sa(n.tint)), t.setProperty("--glass-tint-light", Sa(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Sa(n.sheet)), t.setProperty("--glass-tint-sheet-light", Sa(n.sheetLight)), t.setProperty("--glass-ctl-dark", Sa(n.control)), t.setProperty("--glass-ctl-light", Sa(n.controlLight)), t.setProperty("--glass-text-dark", Sa(n.ink)), t.setProperty("--glass-text-light", Sa(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Sa(n.tally)), t.setProperty("--glass-tint-tally-light", Sa(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Sa(n.tallyInk)), t.setProperty("--glass-text-tally-light", Sa(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Tn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Tn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Tn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Tn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Tn(n.shadowX)}px ${Tn(-n.shadowY)}px ${Tn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Tn(qn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Tn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Tn(Math.log2(qn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(qn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Tn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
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
    const m = 1 - h / d, x = Math.asin(qn(m * m, 0, 1)), b = Math.asin(qn(Math.sin(x) / c, 0, 1));
    g[h] = Math.tan(x - b) * i;
  }
  return (h, m) => {
    const x = Math.max(-u(h, m), pv);
    if (x >= i) return null;
    const b = g[Math.round(x / i * d)];
    if (b === 0) return null;
    const p = 0.75, k = u(h + p, m) - u(h - p, m), S = u(h, m + p) - u(h, m - p), R = Math.hypot(k, S);
    if (R === 0) return null;
    const O = -b / R;
    return { dx: k * O, dy: S * O };
  };
}
function _v(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let m = 0;
  for (let b = 0; b < o; b++)
    for (let p = 0; p < s; p++) {
      const k = r((p + 0.5) / a, (b + 0.5) / a);
      if (!k) continue;
      const S = b * s + p;
      g[S] = k.dx, h[S] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > m && (m = R);
    }
  const x = m > 0 ? 127 / m : 0;
  for (let b = 0; b < d; b++) {
    const p = b * 4;
    u[p] = 128 + qn(Math.round(g[b] * x), -127, 127), u[p + 1] = 128 + qn(Math.round(h[b] * x), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const _l = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function bl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Tn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const bv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let vs = null, wv = 0;
function yv() {
  if (vs) return vs;
  const n = document.createElementNS(Vl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), vs = document.createElementNS(Vl, "defs"), n.appendChild(vs), document.body.appendChild(n), vs.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${bv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, vs;
}
function Pn(n) {
  const t = `glass-refract-${++wv}`, a = document.createElementNS(Vl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), yv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Aa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Aa.blurEdge ? d : "");
  }
  function m() {
    const N = getComputedStyle(n), A = N.borderTopLeftRadius, z = Number.parseFloat(N.getPropertyValue("--glass-roundness"));
    return {
      ...Aa,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : Aa.shapeRadius,
      shapeRoundness: z ? 2 ** z : Aa.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", vv(r, s, m()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const N = m(), A = _v(r, s, o, mv(r, s, N)), z = N.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + bl(A.scale * (1 + z), _l[0], "r") + bl(A.scale, _l[1], "g") + bl(A.scale * (1 - z), _l[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const F = getComputedStyle(n).backdropFilter.includes("url(");
    F || (d = "", h()), n.classList.toggle("bends", F), u = c.map((I) => Aa[I]).join(" ");
  }
  function p() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const k = new ResizeObserver(([N]) => {
    const A = N.borderBoxSize?.[0], z = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(N.contentRect.width), h: Math.round(N.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, x(), p());
  });
  k.observe(n);
  let S = null;
  function R() {
    S?.removeEventListener("change", R), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", R), p();
  }
  R();
  const O = uv(() => {
    x(), c.map((N) => Aa[N]).join(" ") !== u ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), k.disconnect(), S.removeEventListener("change", R), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var xv = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), kv = /* @__PURE__ */ M("<section><!> <!></section>");
function Si(n, t) {
  let a = re(t, "title", 3, ""), r = re(t, "middle", 3, !1);
  var s = kv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = xv(), g = f(d);
      C(() => L(g, a())), w(u, d);
    };
    K(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  yo(c, () => t.children), Rn(s, (u) => Pn?.(u)), C(() => o = Ke(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), w(n, s);
}
var Sv = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Mv = /* @__PURE__ */ Vn('<path d="m15 25 6.5 6.5L34 18"></path>'), Ev = /* @__PURE__ */ Vn('<path d="M24 14v13M24 33.5v.1"></path>'), Tv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Av = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Rv = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Pv = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), zv = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Ov = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Cv = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Lv(n, t) {
  Ft(t, !0);
  const a = (i) => {
    var c = Sv(), u = f(c);
    C(
      (d) => {
        he(c, "title", t.batch.source), L(u, d);
      },
      [() => ll(t.batch.source)]
    ), w(i, c);
  }, r = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      Xl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && $n(e(r).bytes)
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
  Si(n, {
    middle: !0,
    children: (i, c) => {
      var u = Cv(), d = Ze(u);
      let g;
      var h = v(f(d));
      {
        var m = (F) => {
          var I = Mv();
          w(F, I);
        }, x = (F) => {
          var I = Ev();
          w(F, I);
        };
        K(h, (F) => {
          e(r).complete ? F(m) : F(x, -1);
        });
      }
      var b = v(d, 2);
      {
        var p = (F) => {
          var I = Tv(), E = v(Ze(I), 2), B = v(f(E));
          a(B), w(F, I);
        }, k = (F) => {
          var I = Av(), E = v(Ze(I), 2), B = f(E);
          a(B), w(F, I);
        }, S = (F) => {
          var I = zv(), E = v(Ze(I), 2), B = f(E), W = v(B);
          a(W);
          var X = v(W), j = v(E, 2), ae = f(j);
          Et(ae, 17, () => e(r).problems, (oe) => oe.name + oe.why, (oe, _e) => {
            var Y = Rv(), U = f(Y), te = f(U), Z = v(U, 2), de = f(Z);
            C(() => {
              L(te, e(_e).name), L(de, e(_e).why);
            }), w(oe, Y);
          });
          var le = v(ae, 2);
          {
            var G = (oe) => {
              var _e = Pv(), Y = f(_e);
              C((U) => L(Y, `and ${U ?? ""} more`), [
                () => pt(e(r).problem_count - e(r).problems.length)
              ]), w(oe, _e);
            };
            K(le, (oe) => {
              e(r).problem_count > e(r).problems.length && oe(G);
            });
          }
          C(
            (oe) => {
              L(B, `${oe ?? ""} in `), L(X, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Gl(e(r).problem_count, "file")]
          ), w(F, I);
        };
        K(b, (F) => {
          e(r).complete ? F(p) : e(r).checked ? F(S, -1) : F(k, 1);
        });
      }
      var R = v(b, 2);
      Et(R, 21, () => e(l), ([F, I]) => F, (F, I) => {
        var E = /* @__PURE__ */ q(() => ss(e(I), 2));
        let B = () => e(E)[0], W = () => e(E)[1];
        var X = Ov(), j = f(X), ae = f(j), le = v(j), G = f(le);
        C(() => {
          L(ae, B()), L(G, W());
        }), w(F, X);
      });
      var O = v(R, 2), N = f(O), A = v(N, 2), z = f(A);
      C(() => {
        g = Ke(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), L(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), J("click", N, function(...F) {
        t.onread?.apply(this, F);
      }), J("click", A, () => {
        t.onread(), location.assign("/");
      }), w(i, u);
    },
    $$slots: { default: !0 }
  }), jt();
}
Wt(["click"]);
function vo(n) {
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
function il(n) {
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
      i = m.find((x) => x.dataset.current === "true") ?? m[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Xs(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ko(n, { duration: t = 170 } = {}) {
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
function Mi(n, t) {
  Ft(t, !0);
  let a = re(t, "items", 19, () => []), r = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Q(null), o = /* @__PURE__ */ Q(0), l = /* @__PURE__ */ Q(0);
  Pt(() => {
    _(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), _(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), wn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), wn(() => vo(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Dv();
  Lt("pointerdown", pn, (d) => e(s) && !e(s).contains(d.target) && r()()), Lt("scroll", pn, () => r()()), Lt("blur", pn, () => r()()), Lt("keydown", pn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  Et(c, 21, a, (d) => d.label, (d, g) => {
    var h = Iv(), m = f(h), x = f(m);
    C(() => L(x, e(g).label)), J("click", h, () => i(e(g))), w(d, h);
  }), Un(c, (d) => _(s, d), () => e(s)), Rn(c, (d) => Pn?.(d)), C(() => u = Xt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", c, function(...d) {
    il?.apply(this, d);
  }), J("contextmenu", c, (d) => d.preventDefault()), ya(1, c, () => Ko, () => ({ duration: 140 })), ya(2, c, () => Ko, () => ({ duration: 90 })), w(n, c), jt();
}
Wt(["keydown", "contextmenu", "click"]);
var Fv = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), jv = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function wl(n, t) {
  Ft(t, !0);
  let a = re(t, "no", 3, "Keep reviewing"), r = re(t, "lasting", 3, !1), s = /* @__PURE__ */ Q(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = jv(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  yo(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (p) => {
      var k = Fv(), S = f(k);
      C(() => L(S, a())), J("click", k, function(...R) {
        t.onno?.apply(this, R);
      }), w(p, k);
    };
    K(g, (p) => {
      a() && p(h);
    });
  }
  var m = v(g, 2);
  let x;
  var b = f(m);
  Rn(o, (p) => Pn?.(p)), Un(o, (p) => _(s, p), () => e(s)), C(() => {
    he(o, "aria-label", t.title), L(c, t.title), x = Ke(m, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), L(b, t.yes);
  }), Lt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), J("click", o, (p) => p.target === e(s) && t.onno()), J("keydown", o, (p) => p.stopPropagation()), J("click", m, function(...p) {
    t.onyes?.apply(this, p);
  }), w(n, o), jt();
}
Wt(["click", "keydown"]);
const Vr = 236, Bv = 300, xs = 6, Lo = 8, Jl = 12, Hv = 42, sc = 58, ld = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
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
        const x = [[]];
        for (const p of d.items)
          Zr([{ unit: d, items: x.at(-1) }], t) <= Vr && x.push([]), x.at(-1).push(p);
        const b = Zr([{ unit: d, items: x[0] }], t);
        x.forEach((p, k) => {
          const S = k === x.length - 1;
          r = oc(a, [{ unit: d, items: p, first: !k, last: S }], r, t, b);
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
const Ms = (n) => n.unit.items.length > 1;
function cd(n, t) {
  return Ms(n) || Ms(t) ? Jl : xs;
}
function Zr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= xs * (s.items.length - 1) + (Ms(s) ? Lo * 2 : 0), o && (a -= cd(n[o - 1], s));
    for (const l of s.items) r += ld(l);
  }), r ? a / r : 1 / 0;
}
function oc(n, t, a, r, s = 0) {
  const o = Zr(t, r), l = s ? Math.min(o, s) : o <= Bv ? o : Vr, i = Math.round(l), c = t.some(Ms), { first: u, last: d } = t[0], g = c && u ? Hv : 0, h = d ? Lo : xs;
  c && n.at(-1)?.panels?.length === 0 && (a += Jl - xs);
  const m = [], x = [];
  let b = 0;
  t.forEach((k, S) => {
    S && (b += cd(t[S - 1], k));
    const R = Math.round(b);
    if (Ms(k) && (b += Lo), k.items.forEach((O, N) => {
      N && (b += xs);
      const A = Math.round(b);
      b += ld(O) * l, m.push({ index: O.index, twin: O.twin, x: A, y: g, w: Math.round(b) - A, h: i });
    }), Ms(k)) {
      b += Lo;
      const { g: O, size: N } = k.unit, A = s ? r : Math.round(b) - R;
      x.push({ g: O, size: N, x: R, w: A, h: g + i + h, label: u, last: d });
    }
  });
  const p = g + i + (c ? h : 0);
  return n.push({ top: a, height: p, tiles: m, panels: x }), a + p + (c ? d ? Jl : 0 : xs);
}
function Wv(n, t, a) {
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
function Yv(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function yl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const No = {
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
  const s = t.filter((l) => No[n].has(l, r, a)), o = id(s);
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
function Ei(n) {
  try {
    const t = Uint8Array.from(atob(n), (W) => W.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), m = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, b = 0;
    const p = (W, X, j) => {
      const ae = [];
      for (let le = 0; le < X; le++)
        for (let G = le ? 0 : 1; G * X < W * (X - le); G++) {
          const oe = t[x + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ae.push((oe / 7.5 - 1) * j);
        }
      return ae;
    }, k = p(h, m, i), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), O = h / m, N = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = N, z.height = A;
    const F = z.getContext("2d", { willReadFrequently: !0 }), I = F.createImageData(N, A), E = [], B = [];
    for (let W = 0, X = 0; W < A; W++)
      for (let j = 0; j < N; j++, X += 4) {
        let ae = s, le = o, G = l;
        for (let U = 0; U < h; U++) E[U] = Math.cos(Math.PI / N * (j + 0.5) * U);
        for (let U = 0; U < m; U++) B[U] = Math.cos(Math.PI / A * (W + 0.5) * U);
        for (let U = 0, te = 0; U < m; U++)
          for (let Z = U ? 0 : 1; Z * m < h * (m - U); Z++, te++)
            ae += k[te] * E[Z] * B[U] * 2;
        for (let U = 0, te = 0; U < 3; U++)
          for (let Z = U ? 0 : 1; Z < 3 - U; Z++, te++) {
            const de = E[Z] * B[U] * 2;
            le += S[te] * de, G += R[te] * de;
          }
        const oe = ae - 2 / 3 * le, _e = (3 * ae - oe + G) / 2, Y = _e - G;
        I.data[X] = Math.max(0, Math.min(255, Math.round(255 * _e))), I.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * Y))), I.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * oe))), I.data[X + 3] = 255;
      }
    return F.putImageData(I, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Gv = /* @__PURE__ */ M("<span> </span>"), Xv = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Vv = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Zv(n, t) {
  Ft(t, !0);
  const a = /* @__PURE__ */ q(() => [
    t.best && "Best",
    Uo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Vv();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  Et(c, 20, () => e(a), (m) => m, (m, x) => {
    var b = Gv();
    let p;
    var k = f(b);
    C(
      (S) => {
        p = Ke(b, 1, "svelte-1q5l86f", null, p, S), L(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Uo(t.shot) })
      ]
    ), w(m, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (m) => {
      var x = fn("Discard");
      w(m, x);
    }, h = (m) => {
      var x = Xv(), b = Ze(x), p = f(b);
      C(() => L(p, t.shot.old ? "Turned down before" : "Discarded")), w(m, x);
    };
    K(d, (m) => {
      t.kept ? m(g) : m(h, -1);
    });
  }
  C(
    (m, x) => {
      s = Ke(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), he(r, "data-shot", t.shot.s), he(r, "data-at", t.box.index), o = Xt(r, "", o, m), he(l, "aria-label", t.shot.files[0]), he(i, "src", x), he(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ei(t.shot.th)})` : null
      }),
      () => Ul(t.shot)
    ]
  ), J("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), J("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), J("click", u, function(...m) {
    t.onflip?.apply(this, m);
  }), w(n, r), jt();
}
Wt(["contextmenu", "click"]);
const dd = "photos.theme", fd = "dark", Jv = { dark: "#000000", light: "#ffffff" };
function hd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Jv[n]), n;
}
function Ti() {
  return document.documentElement.dataset.theme === "light" ? "light" : fd;
}
function Qv() {
  const n = localStorage.getItem(dd);
  return hd(n === "dark" || n === "light" ? n : fd);
}
function Ai(n) {
  return localStorage.setItem(dd, n), hd(n);
}
var $v = /* @__PURE__ */ Vn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), eg = /* @__PURE__ */ Vn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), tg = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Ql(n, t) {
  Ft(t, !0);
  let a = /* @__PURE__ */ Q(Gt(Ti()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = tg(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = $v();
      w(u, d);
    }, c = (u) => {
      var d = eg();
      w(u, d);
    };
    K(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  C(() => {
    he(s, "title", e(r)), he(s, "aria-label", e(r));
  }), J("click", s, () => _(a, Ai(e(a) === "dark" ? "light" : "dark"), !0)), w(n, s), jt();
}
Wt(["click"]);
var ng = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), ag = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function cl(n, t) {
  Ft(t, !0);
  let a = re(t, "title", 3, "Add photos"), r = re(t, "children", 3, void 0), s = re(t, "wide", 3, !1), o = re(t, "height", 15, 0);
  var l = ag();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var m = (k) => {
      var S = fa(), R = Ze(S);
      yo(R, r), w(k, S);
    }, x = (k) => {
      var S = ng(), R = f(S);
      C(() => L(R, a())), w(k, S);
    };
    K(h, (k) => {
      r() ? k(m) : k(x, -1);
    });
  }
  var b = v(g, 2), p = f(b);
  Ql(p, {}), Rn(c, (k) => Pn?.(k)), Ds(() => Lr(c, "clientHeight", o)), C(() => i = Ke(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), J("click", d, () => location.assign("/")), w(n, l), jt();
}
Wt(["click"]);
var rg = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), sg = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), og = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), lg = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), ig = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), cg = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), ug = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), dg = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), fg = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function hg(n, t) {
  Ft(t, !0);
  const a = 15, r = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? t.group.find((ve) => ve.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const ve = t.members.findIndex((Ge) => Ge.g === e(r).g), we = t.members.filter((Ge) => Ge.g === e(r).g).length, Je = we > a ? t.index : ve + Math.floor((we - 1) / 2), tt = Math.max(0, Math.min(Je - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(tt, tt + a).map((Ge, Ne) => ({ item: Ge, at: tt + Ne }));
  }), l = /* @__PURE__ */ q(() => t.members.map((ve, we) => ({ item: ve, at: we })).filter(({ item: ve, at: we }) => Math.abs(we - t.index) < 2 || ve.g === e(r).g && Math.abs(we - t.index) < 12));
  let i = /* @__PURE__ */ Q(0), c = /* @__PURE__ */ Q(0);
  function u(ve) {
    if (!ve.w || !ve.h) return { w: e(i), h: e(c) };
    const we = Math.min(e(i) / ve.w, e(c) / ve.h);
    return { w: Math.round(ve.w * we), h: Math.round(ve.h * we) };
  }
  let d = /* @__PURE__ */ Q(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ Q(null);
  Pt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = fg(), m = f(h), x = f(m), b = f(x), p = v(x, 2), k = f(p), S = v(p, 2);
  {
    var R = (ve) => {
      var we = rg(), Je = f(we);
      C((tt) => L(Je, tt), [() => Uo(e(r))]), w(ve, we);
    }, O = /* @__PURE__ */ q(() => Uo(e(r)));
    K(S, (ve) => {
      e(O) && ve(R);
    });
  }
  var N = v(S, 4), A = f(N), z = v(N, 2);
  Rn(z, (ve) => Pn?.(ve));
  var F = v(m, 2), I = f(F);
  Rn(I, (ve) => Pn?.(ve));
  var E = v(I, 2);
  let B;
  var W = f(E);
  Et(W, 21, () => e(l), ({ item: ve, at: we }) => ve.s, (ve, we) => {
    let Je = () => e(we).item, tt = () => e(we).at;
    const Ge = /* @__PURE__ */ q(() => u(Je()));
    var Ne = sg();
    let Qe, Me;
    C(
      (Xe, ot) => {
        he(Ne, "src", Xe), Qe = Ke(Ne, 1, "svelte-nogjv9", null, Qe, { now: tt() === t.index }), Me = Xt(Ne, "", Me, ot);
      },
      [
        () => sv(Je()),
        () => ({
          width: `${e(Ge).w ?? ""}px`,
          height: `${e(Ge).h ?? ""}px`,
          "background-image": `url(${Ul(Je()) ?? ""})`
        })
      ]
    ), w(ve, Ne);
  });
  var X = v(W, 2);
  {
    var j = (ve) => {
      var we = og();
      w(ve, we);
    };
    K(X, (ve) => {
      e(s) && ve(j);
    });
  }
  var ae = v(E, 2);
  {
    var le = (ve) => {
      const we = /* @__PURE__ */ q(() => u(e(s)));
      var Je = lg(), tt = f(Je), Ge = f(tt);
      let Ne;
      var Qe = v(tt, 2), Me = f(Qe);
      C(
        (Xe) => {
          he(Ge, "src", `/d/${e(s).s ?? ""}.webp?now`), Ne = Xt(Ge, "", Ne, {
            width: `${e(we).w ?? ""}px`,
            height: `${e(we).h ?? ""}px`
          }), L(Me, `Already in your library${Xe ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Kl(e(s).t.slice(0, 10))}` : ""
        ]
      ), w(ve, Je);
    };
    K(ae, (ve) => {
      e(s) && ve(le);
    });
  }
  var G = v(ae, 2);
  Rn(G, (ve) => Pn?.(ve));
  var oe = v(F, 2), _e = f(oe);
  Et(_e, 21, () => e(o), ({ item: ve, at: we }) => ve.s, (ve, we) => {
    let Je = () => e(we).item, tt = () => e(we).at;
    var Ge = ig();
    let Ne;
    var Qe = f(Ge);
    C(
      (Me) => {
        Ne = Ke(Ge, 1, "small svelte-nogjv9", null, Ne, {
          now: tt() === t.index,
          out: !t.kept[Je().s],
          linked: tt() > 0 && t.members[tt() - 1].g === Je().g
        }), he(Ge, "aria-label", Je().files[0]), he(Qe, "src", Me);
      },
      [() => Ul(Je())]
    ), J("click", Ge, () => t.ongo(tt() - t.index)), w(ve, Ge);
  }), Un(_e, (ve) => _(g, ve), () => e(g));
  var Y = v(_e, 2), U = f(Y);
  {
    var te = (ve) => {
      var we = ug(), Je = f(we);
      {
        var tt = (Ne) => {
          var Qe = cg(), Me = v(Ze(Qe));
          C(() => L(Me, ` of ${t.group.length ?? ""}`)), w(Ne, Qe);
        }, Ge = (Ne) => {
          var Qe = fn();
          C((Me) => L(Qe, `${Me ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), w(Ne, Qe);
        };
        K(Je, (Ne) => {
          t.best ? Ne(tt) : Ne(Ge, -1);
        });
      }
      w(ve, we);
    };
    K(U, (ve) => {
      t.group.length > 1 && ve(te);
    });
  }
  var Z = v(U, 2);
  let de;
  var ke = f(Z), ie = v(Z, 2), ue = f(ie), ye = v(ue), Ye = f(ye), ge = v(ie, 2);
  {
    var Ee = (ve) => {
      var we = dg();
      J("click", we, function(...Je) {
        t.onbest?.apply(this, Je);
      }), w(ve, we);
    };
    K(ge, (ve) => {
      t.group.length > 1 && ve(Ee);
    });
  }
  Rn(Y, (ve) => Pn?.(ve)), Un(h, (ve) => _(d, ve), () => e(d)), C(
    (ve, we, Je, tt) => {
      he(h, "aria-label", e(r).files[0]), L(b, ve), L(k, `${we ?? ""}${Je ?? ""} · ${tt ?? ""}`), L(A, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, B = Ke(E, 1, "svelte-nogjv9", null, B, { out: !t.kept[e(r).s] }), G.disabled = t.index === t.members.length - 1, de = Ke(Z, 1, "state svelte-nogjv9", null, de, { gone: !t.kept[e(r).s] }), L(ke, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(ue, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Ye, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Kl(od(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => $n(e(r).bytes)
    ]
  ), Lt("cancel", h, (ve) => {
    ve.preventDefault(), t.onclose();
  }), Lt("wheel", h, (ve) => ve.preventDefault()), J("click", z, function(...ve) {
    t.onclose?.apply(this, ve);
  }), J("click", I, () => t.ongo(-1)), Lr(W, "clientWidth", (ve) => _(i, ve)), Lr(W, "clientHeight", (ve) => _(c, ve)), J("click", G, () => t.ongo(1)), J("click", ie, function(...ve) {
    t.onflip?.apply(this, ve);
  }), w(n, h), jt();
}
Wt(["click"]);
var vg = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), gg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), pg = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), mg = /* @__PURE__ */ M("<div><!></div>"), _g = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), bg = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), wg = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), yg = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), xg = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), kg = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ic = /* @__PURE__ */ M("<li> </li>"), Sg = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Mg = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Eg = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Tg = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ag = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Rg = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Pg(n, t) {
  Ft(t, !0);
  let a = re(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Q([]), o = /* @__PURE__ */ Q(Gt({})), l = /* @__PURE__ */ Q(!1), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q("all"), u = /* @__PURE__ */ Q([]), d = /* @__PURE__ */ Q(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ Q(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ Q(!1), x = /* @__PURE__ */ Q(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ Q([]), p = /* @__PURE__ */ Q(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ Q(0), S = /* @__PURE__ */ Q(0), R = /* @__PURE__ */ Q(800), O = /* @__PURE__ */ Q(56);
  const N = /* @__PURE__ */ q(() => ud(e(s))), A = /* @__PURE__ */ q(() => new Set([...e(N).values()].filter((se) => se.length > 1).map((se) => yl(se).s))), z = /* @__PURE__ */ q(() => qv(e(u), e(k))), F = /* @__PURE__ */ q(() => e(z).rows.filter((se) => se.top + se.height > e(S) - r && se.top < e(S) + e(R) + r)), I = /* @__PURE__ */ q(() => {
    const se = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const $ of e(s))
      e(o)[$.s] ? (se.keeping += 1, se.bytes += $.bytes, $.k === "video" && (se.videos += 1)) : $.old || (se.discarding += 1);
    return se;
  }), E = /* @__PURE__ */ q(() => Xl(e(I).keeping - e(I).videos, e(I).videos)), B = /* @__PURE__ */ q(() => Object.keys(No).map((se) => [
    se,
    e(s).reduce(($, Ae) => $ + (No[se].has(Ae, e(N), e(o)) ? 1 : 0), 0)
  ]));
  async function W() {
    try {
      _(s, Uv((await Ea.shots()).shots)), _(o, Object.fromEntries(e(s).map((se) => [se.s, se.keep])), !0), e(l) ? _(u, lc(e(c), e(s), e(o))) : await le(j.view ?? e(c)), _(l, !0);
    } catch (se) {
      _(i, se.message, !0);
    }
  }
  const X = "photos.import.places";
  let j = {};
  const ae = () => {
    e(l) && (j = {
      ...j,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(X, JSON.stringify(j)));
  };
  wn(() => {
    const se = JSON.parse(sessionStorage.getItem(X) ?? "{}");
    se.of === t.batch.created_at && (j = se), W();
  });
  async function le(se) {
    ae();
    const $ = se === e(c) && e(l) ? 0 : j[se] ?? 0;
    _(c, se, !0), _(u, lc(se, e(s), e(o), e(N))), _(d, 0), _(g, h = !1, !0), await Cr(), scrollTo(0, $);
  }
  let G = Promise.resolve();
  function oe(se) {
    for (const [$, Ae] of se) e(o)[$] = Ae;
    G = G.then(async () => {
      try {
        for (const $ of [!0, !1]) {
          const Ae = se.filter((De) => De[1] === $).map((De) => De[0]);
          Ae.length && await Ea.choose($ ? "keep" : "discard", Ae);
        }
        _(i, "");
      } catch ($) {
        await W(), _(i, `That was not saved. ${$.message}`);
      }
    });
  }
  function _e(se) {
    const $ = se.filter(([Ae, De]) => e(o)[Ae.s] !== De).map(([Ae, De]) => [Ae.s, De]);
    return $.length ? (_(b, [
      ...e(b),
      $.map(([Ae, De]) => [Ae, !De])
    ]), oe($), !0) : !1;
  }
  function Y() {
    const se = e(b).at(-1);
    if (!se) return;
    _(b, e(b).slice(0, -1)), oe(se);
    const $ = e(u).findIndex((Ae) => Ae.s === se[0][0]);
    $ >= 0 && ke($);
  }
  const U = (se, $) => _e(e(N).get(se).map((Ae) => [Ae, $]));
  function te(se) {
    const $ = yl(e(N).get(se));
    _e(e(N).get(se).map((Ae) => [Ae, Ae === $])), e(m) && e(u).includes($) && ke(e(u).indexOf($));
  }
  function Z(se) {
    _(d, se, !0), h = _(m, !0);
  }
  function de(se) {
    const $ = [
      { label: "Open", run: () => Z(e(u).indexOf(se)) },
      {
        label: e(o)[se.s] ? "Discard" : "Keep",
        run: () => _e([[se, !e(o)[se.s]]])
      }
    ];
    return e(N).get(se.g).length < 2 ? $ : [
      ...$,
      {
        label: "Keep only the best alike",
        run: () => te(se.g)
      },
      { label: "Keep all alike", run: () => U(se.g, !0) },
      { label: "Discard all alike", run: () => U(se.g, !1) }
    ];
  }
  async function ke(se) {
    _(d, Math.min(Math.max(se, 0), e(u).length - 1), !0), _(g, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Cr();
    const $ = ie(e(d));
    if (!$) return;
    const Ae = e(O) + 30;
    $.top < scrollY ? scrollTo({ top: $.top - 12 }) : $.top + $.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: $.top + $.height + Ae - innerHeight + 90 });
  }
  const ie = (se) => e(z).rows.find(($) => $.tiles?.some((Ae) => Ae.index === se));
  function ue() {
    const se = ie(e(d)), $ = se && se.top + e(O) + 30 - scrollY;
    return h && se && $ + se.height > e(O) && $ < innerHeight;
  }
  function ye(se) {
    if (!se.movementX && !se.movementY) return;
    const $ = se.target.closest("[data-shot]");
    $ && (_(d, Number($.dataset.at), !0), h = !0, _(g, !1));
  }
  function Ye(se) {
    if (e(x) || e(p) || !e(u).length || se.altKey || se.metaKey) return;
    const $ = se.key.length === 1 ? se.key.toLowerCase() : se.key, Ae = e(u)[e(d)];
    if (se.ctrlKey) {
      if ($ !== "z") return;
      Y();
    } else if ($ === "Escape") _(m, !1);
    else if ($ === "?") _(x, "keys");
    else if ($ === "u") Y();
    else {
      if (($ === "Enter" || $ === " ") && se.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ge.has($)) {
        if (!e(m) && !ue()) ke(ve());
        else if (e(m) && ($ === "ArrowUp" || $ === "ArrowDown"))
          ke(Yv(e(u), e(d), $ === "ArrowDown" ? 1 : -1));
        else if ($.startsWith("Arrow")) ke(Wv(e(z).rows, e(d), $));
        else if ($ === "Enter" || $ === " ")
          _(m, !e(m)), _(g, !0);
        else if ($ === "a") U(Ae.g, !0);
        else if ($ === "b") te(Ae.g);
        else if ($ === "k") _e([[Ae, !0]]);
        else if (($ === "x" || $ === "Delete") && se.shiftKey) U(Ae.g, !1);
        else if ($ === "x" || $ === "Delete") {
          const De = e(o)[Ae.s];
          _e([[Ae, !De]]), De && e(m) && ke(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !se.ctrlKey && $.length === 1 && _(g, h, !0), se.preventDefault();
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
  function Ee(se) {
    const $ = se.filter((Ae) => e(u)[Ae].k === "video").length;
    return Xl(se.length - $, $);
  }
  function ve() {
    return e(z).rows.find(($) => $.tiles?.some((Ae) => Ae.index !== void 0) && $.top >= scrollY)?.tiles.find(($) => $.index !== void 0).index ?? 0;
  }
  function we(se) {
    const $ = e(N).get(se.g), Ae = $.filter((ct) => e(o)[ct.s]), De = se.size < $.length ? `${se.size} of ${$.length} alike` : `${$.length} alike`;
    return {
      several: $.length > 1,
      says: $.length > 1 ? De : "Like one you have",
      twin: $.length > 1 && $.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < $.length ? `keeping ${Ae.length ? pt(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === yl($),
      all: Ae.length === $.length,
      none: !Ae.length
    };
  }
  var Je = Rg();
  Lt("keydown", pn, Ye), Lt("pagehide", pn, ae);
  var tt = Ze(Je);
  cl(tt, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(se) {
      _(O, se, !0);
    },
    children: (se, $) => {
      var Ae = fa(), De = Ze(Ae);
      Et(De, 17, () => e(B), ([ct, yt]) => ct, (ct, yt) => {
        var He = /* @__PURE__ */ q(() => ss(e(yt), 2));
        let Ce = () => e(He)[0], ut = () => e(He)[1];
        var gt = fa(), St = Ze(gt);
        {
          var ft = (V) => {
            var be = vg();
            let Be;
            var $e = f(be), mt = v($e), _t = f(mt);
            C(
              (lt) => {
                Be = Ke(be, 1, "menu", null, Be, { on: e(c) === Ce() }), he(be, "aria-pressed", e(c) === Ce()), L($e, `${No[Ce()].label ?? ""} `), L(_t, lt);
              },
              [() => pt(ut())]
            ), J("click", be, () => le(Ce())), w(V, be);
          };
          K(St, (V) => {
            (ut() || Ce() === "all" || Ce() === e(c)) && V(ft);
          });
        }
        w(ct, gt);
      }), w(se, Ae);
    },
    $$slots: { default: !0 }
  });
  var Ge = v(tt, 2);
  let Ne;
  var Qe = f(Ge);
  let Me;
  Et(Qe, 21, () => e(F), (se) => se.top, (se, $) => {
    var Ae = fa(), De = Ze(Ae);
    {
      var ct = (He) => {
        var Ce = bg();
        let ut;
        var gt = f(Ce);
        Et(gt, 17, () => e($).panels, (ft) => ft.x, (ft, V) => {
          var be = mg();
          let Be, $e;
          var mt = f(be);
          {
            var _t = (lt) => {
              const Tt = /* @__PURE__ */ q(() => we(e(V)));
              var Le = pg(), ht = Ze(Le), Nt = f(ht), Rt = f(Nt), kt = v(Nt, 2);
              {
                var xe = (Pe) => {
                  var rt = fn();
                  C((it) => L(rt, it), [
                    () => [e(Tt).twin, e(Tt).keeping].filter(Boolean).join(", ")
                  ]), w(Pe, rt);
                };
                K(kt, (Pe) => {
                  e(V).w > 480 && Pe(xe);
                });
              }
              var Oe = v(ht, 2);
              {
                var Ue = (Pe) => {
                  var rt = gg(), it = Ze(rt), et = v(it, 2), bt = v(et, 2);
                  C(() => {
                    it.disabled = e(Tt).best, et.disabled = e(Tt).all, bt.disabled = e(Tt).none;
                  }), J("click", it, () => te(e(V).g)), J("click", et, () => U(e(V).g, !0)), J("click", bt, () => U(e(V).g, !1)), w(Pe, rt);
                };
                K(Oe, (Pe) => {
                  e(Tt).several && Pe(Ue);
                });
              }
              C(() => L(Rt, e(Tt).says)), w(lt, Le);
            };
            K(mt, (lt) => {
              e(V).label && lt(_t);
            });
          }
          C(() => {
            Be = Ke(be, 1, "panel svelte-1bn1j5r", null, Be, { first: e(V).label, last: e(V).last }), $e = Xt(be, "", $e, {
              left: `${e(V).x ?? ""}px`,
              width: `${e(V).w ?? ""}px`,
              height: `${e(V).h ?? ""}px`
            });
          }), w(ft, be);
        });
        var St = v(gt, 2);
        Et(St, 17, () => e($).tiles, (ft) => ft.twin ? `twin ${ft.x}` : e(u)[ft.index].s, (ft, V) => {
          var be = fa(), Be = Ze(be);
          {
            var $e = (_t) => {
              var lt = _g();
              let Tt;
              var Le = f(lt);
              C(() => {
                Tt = Xt(lt, "", Tt, {
                  left: `${e(V).x ?? ""}px`,
                  top: `${e(V).y ?? ""}px`,
                  width: `${e(V).w ?? ""}px`,
                  height: `${e(V).h ?? ""}px`
                }), he(Le, "src", `/t/${e(V).twin.s ?? ""}.webp?now`);
              }), w(_t, lt);
            }, mt = (_t) => {
              const lt = /* @__PURE__ */ q(() => e(u)[e(V).index]);
              {
                let Tt = /* @__PURE__ */ q(() => e(A).has(e(lt).s)), Le = /* @__PURE__ */ q(() => e(g) && e(d) === e(V).index);
                Zv(_t, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e(V);
                  },
                  get kept() {
                    return e(o)[e(lt).s];
                  },
                  get best() {
                    return e(Tt);
                  },
                  get focused() {
                    return e(Le);
                  },
                  onopen: () => Z(e(V).index),
                  onflip: () => _e([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (ht) => {
                    ht.preventDefault(), _(d, e(V).index, !0), _(p, { x: ht.clientX, y: ht.clientY, shot: e(lt) });
                  }
                });
              }
            };
            K(Be, (_t) => {
              e(V).twin ? _t($e) : _t(mt, -1);
            });
          }
          w(ft, be);
        }), C(() => ut = Xt(Ce, "", ut, {
          top: `${e($).top ?? ""}px`,
          height: `${e($).height ?? ""}px`
        })), w(He, Ce);
      }, yt = (He) => {
        var Ce = wg();
        let ut;
        var gt = f(Ce), St = v(gt), ft = f(St);
        C(
          (V, be) => {
            ut = Xt(Ce, "", ut, { top: `${e($).top ?? ""}px` }), L(gt, `${V ?? ""} `), L(ft, be);
          },
          [
            () => Kl(e($).day),
            () => Ee(e($).indices)
          ]
        ), w(He, Ce);
      };
      K(De, (He) => {
        e($).tiles ? He(ct) : He(yt, -1);
      });
    }
    w(se, Ae);
  });
  var Xe = v(Qe, 2);
  {
    var ot = (se) => {
      var $ = yg(), Ae = f($);
      C(() => L(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), w(se, $);
    };
    K(Xe, (se) => {
      e(l) && !e(u).length && se(ot);
    });
  }
  var wt = v(Ge, 2);
  {
    var Ie = (se) => {
      var $ = kg(), Ae = f($);
      {
        var De = (_t) => {
          var lt = xg(), Tt = f(lt);
          C(() => L(Tt, e(i) || a())), w(_t, lt);
        };
        K(Ae, (_t) => {
          (e(i) || a()) && _t(De);
        });
      }
      var ct = v(Ae, 2), yt = f(ct);
      let He;
      var Ce = v(f(yt)), ut = f(Ce), gt = v(Ce, 4);
      let St;
      var ft = f(gt), V = v(yt, 2), be = v(V, 2), Be = v(be, 2), $e = v(Be, 2), mt = f($e);
      Rn(ct, (_t) => Pn?.(_t)), C(
        (_t, lt, Tt) => {
          He = Xt(yt, "", He, _t), L(ut, lt), St = Ke(gt, 1, "svelte-1bn1j5r", null, St, { some: e(I).discarding }), L(ft, Tt), Be.disabled = !e(b).length, $e.disabled = !e(l), L(mt, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${pt(e(s).length).length ?? ""}ch` }),
          () => pt(e(I).keeping),
          () => pt(e(I).discarding)
        ]
      ), J("click", V, () => _(x, "cancel")), J("click", be, () => _(x, "keys")), J("click", Be, Y), J("click", $e, () => _(x, "add")), w(se, $);
    };
    K(wt, (se) => {
      (e(l) || e(i)) && se(Ie);
    });
  }
  var Ve = v(wt, 2);
  {
    var fe = (se) => {
      {
        let $ = /* @__PURE__ */ q(() => de(e(p).shot));
        Mi(se, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e($);
          },
          onclose: () => _(p, null)
        });
      }
    };
    K(Ve, (se) => {
      e(p) && se(fe);
    });
  }
  var me = v(Ve, 2);
  {
    var Te = (se) => {
      const $ = /* @__PURE__ */ q(() => e(N).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ q(() => e(A).has(e(u)[e(d)].s));
        hg(se, {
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
            return e($);
          },
          ongo: (De) => ke(e(d) + De),
          onflip: () => _e([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => te(e(u)[e(d)].g),
          onclose: () => _(m, !1)
        });
      }
    };
    K(me, (se) => {
      e(m) && e(u)[e(d)] && se(Te);
    });
  }
  var Fe = v(me, 2);
  {
    var at = (se) => {
      {
        let $ = /* @__PURE__ */ q(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ q(() => e(E) ? `Add ${e(E)}` : "Finish");
        wl(se, {
          get title() {
            return e($);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => _(x, ""),
          onyes: async () => {
            _(x, ""), await G, t.onadd();
          },
          children: (De, ct) => {
            var yt = Sg(), He = f(yt);
            {
              var Ce = (be) => {
                var Be = ic(), $e = f(Be);
                C((mt) => L($e, `${mt ?? ""} will be copied into the library.`), [() => $n(e(I).bytes)]), w(be, Be);
              };
              K(He, (be) => {
                e(E) && be(Ce);
              });
            }
            var ut = v(He, 2);
            {
              var gt = (be) => {
                var Be = ic(), $e = f(Be);
                C((mt) => L($e, `The ${mt ?? ""} discarded will be remembered as turned down.`), [() => pt(e(I).discarding)]), w(be, Be);
              };
              K(ut, (be) => {
                e(I).discarding && be(gt);
              });
            }
            var St = v(ut, 2), ft = v(f(St)), V = f(ft);
            C(
              (be) => {
                he(ft, "title", t.batch.source), L(V, be);
              },
              [() => ll(t.batch.source)]
            ), w(De, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, vt = (se) => {
      wl(se, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: ($, Ae) => {
          var De = Mg();
          w($, De);
        },
        $$slots: { default: !0 }
      });
    }, At = (se) => {
      wl(se, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(x, ""),
        onyes: () => _(x, ""),
        children: ($, Ae) => {
          var De = Ag(), ct = Ze(De);
          Et(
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
            ([yt, He]) => yt,
            (yt, He) => {
              var Ce = /* @__PURE__ */ q(() => ss(He, 2));
              let ut = () => e(Ce)[0], gt = () => e(Ce)[1];
              var St = Tg(), ft = Ze(St);
              Et(ft, 20, () => ut().split(" "), (Be) => Be, (Be, $e) => {
                var mt = Eg(), _t = f(mt);
                C(() => L(_t, $e)), w(Be, mt);
              });
              var V = v(ft, 2), be = f(V);
              C(() => L(be, gt())), w(yt, St);
            }
          ), w($, De);
        },
        $$slots: { default: !0 }
      });
    };
    K(Fe, (se) => {
      e(x) === "add" ? se(at) : e(x) === "cancel" ? se(vt, 1) : e(x) === "keys" && se(At, 2);
    });
  }
  C(() => {
    Ne = Xt(Ge, "", Ne, { "padding-top": `${e(O) + 30}px` }), Me = Xt(Qe, "", Me, { height: `${e(z).height ?? ""}px` });
  }), Oh("y", () => e(S), (se) => _(S, se, !0)), ed("innerHeight", (se) => _(R, se, !0)), J("pointermove", Qe, ye), Lr(Qe, "clientWidth", (se) => _(k, se)), w(n, Je), jt();
}
Wt(["click", "pointermove"]);
var zg = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Og = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Cg = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Lg = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Ng(n, t) {
  Ft(t, !0);
  let a = re(t, "error", 3, ""), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(""), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(void 0);
  async function u() {
    _(s, (await Ea.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  wn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const h = (await Ea.pick()).path;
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
  Si(n, {
    title: "Where are the new photos?",
    children: (h, m) => {
      var x = Lg(), b = v(Ze(x), 2);
      Et(
        b,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, B) => {
          var W = zg(), X = v(f(W), 2), j = f(X), ae = f(j), le = v(j, 2), G = f(le), oe = v(X, 2), _e = f(oe);
          C(
            (Y, U) => {
              W.disabled = !!e(l), he(W, "title", e(B).path), L(ae, e(B).label || "Card"), L(G, `${Y ?? ""} · ${U ?? ""} on it`), L(_e, e(l) === e(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => ll(e(B).path, 40),
              () => $n(e(B).used)
            ]
          ), J("click", W, () => g(e(B).path)), w(E, W);
        },
        (E) => {
          var B = Og(), W = f(B);
          C(() => L(W, e(s) ? "Put a card in and it will show up here." : "")), w(E, B);
        }
      );
      var p = v(b, 2), k = v(f(p), 2), S = f(k);
      ii(S);
      var R = v(S, 2), O = f(R), N = v(R, 2);
      let A;
      var z = f(N);
      Un(N, (E) => _(c, E), () => e(c));
      var F = v(p, 2);
      {
        var I = (E) => {
          var B = Cg(), W = f(B);
          C(() => L(W, e(i) || a())), w(E, B);
        };
        K(F, (E) => {
          (e(i) || a()) && E(I);
        });
      }
      C(
        (E, B) => {
          he(S, "title", e(r)), R.disabled = e(o), L(O, e(o) ? "Choosing…" : "Choose…"), A = Ke(N, 1, "menu", null, A, E), N.disabled = B, L(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Lt("submit", p, (E) => {
        E.preventDefault(), g(e(r));
      }), ho(S, () => e(r), (E) => _(r, E)), J("click", R, d), w(h, x);
    },
    $$slots: { default: !0 }
  }), jt();
}
Wt(["click"]);
var Ig = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Dg = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Fg = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), jg = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Bg = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Hg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), qg = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Wg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Yg = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ug = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Kg(n, t) {
  Ft(t, !0);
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
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? $n(x) : pt(x), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ q(() => e(d) > 0.05 ? lv(e(l).left) : ""), h = /* @__PURE__ */ q(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), m = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Si(n, {
      get title() {
        return e(x);
      },
      children: (b, p) => {
        var k = Ug(), S = Ze(k), R = f(S), O = v(S, 2);
        {
          var N = (A) => {
            var z = Yg(), F = Ze(z);
            fo(F, () => e(i), (Y) => {
              var U = Ig();
              let te;
              var Z = f(U);
              let de;
              C(
                (ke) => {
                  te = Ke(U, 1, "track svelte-1p70u5a", null, te, { unknown: t.running && !e(d) }), he(U, "aria-label", a[e(o)[e(i)]]), he(U, "aria-valuenow", ke), de = Xt(Z, "", de, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), w(Y, U);
            });
            var I = v(F, 2), E = f(I), B = f(E), W = v(E, 2), X = f(W), j = v(I, 2);
            Et(j, 22, () => e(o), (Y) => Y, (Y, U, te) => {
              var Z = Fg();
              let de;
              var ke = f(Z), ie = f(ke);
              {
                var ue = (Ye) => {
                  var ge = Dg();
                  w(Ye, ge);
                };
                K(ie, (Ye) => {
                  e(te) < e(i) && Ye(ue);
                });
              }
              var ye = v(ke);
              C(() => {
                he(Z, "aria-current", e(te) === e(i) ? "step" : void 0), de = Ke(Z, 1, "svelte-1p70u5a", null, de, {
                  done: e(te) < e(i),
                  now: e(te) === e(i),
                  still: !t.running
                }), L(ye, ` ${a[U] ?? ""}`);
              }), w(Y, Z);
            });
            var ae = v(j, 2);
            {
              var le = (Y) => {
                var U = Bg(), te = f(U), Z = f(te), de = f(Z), ke = v(Z), ie = f(ke), ue = v(te, 2);
                Et(ue, 17, () => e(h), ([ye, Ye]) => ye, (ye, Ye) => {
                  var ge = /* @__PURE__ */ q(() => ss(e(Ye), 2));
                  let Ee = () => e(ge)[0], ve = () => e(ge)[1];
                  var we = jg(), Je = f(we), tt = f(Je), Ge = v(Je), Ne = f(Ge);
                  C(
                    (Qe) => {
                      Ke(we, 1, rl(Ee()), "svelte-1p70u5a"), L(tt, Qe), L(Ne, ve());
                    },
                    [
                      () => t.batch?.files ? pt(t.batch.counts[Ee()] ?? 0) : "–"
                    ]
                  ), w(ye, we);
                }), C(
                  (ye, Ye) => {
                    L(de, ye), L(ie, `found${Ye ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? pt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${$n(t.batch.bytes)}` : ""
                  ]
                ), w(Y, U);
              };
              K(ae, (Y) => {
                e(s) || Y(le);
              });
            }
            var G = v(ae, 2);
            {
              var oe = (Y) => {
                var U = Hg(), te = v(f(U), 2);
                J("click", te, function(...Z) {
                  t.onstop?.apply(this, Z);
                }), w(Y, U);
              }, _e = (Y) => {
                var U = Wg(), te = f(U);
                let Z;
                var de = f(te), ke = v(te, 2);
                {
                  var ie = (ye) => {
                    var Ye = qg();
                    J("click", Ye, function(...ge) {
                      t.oncancel?.apply(this, ge);
                    }), w(ye, Ye);
                  };
                  K(ke, (ye) => {
                    e(s) || ye(ie);
                  });
                }
                var ue = v(ke, 2);
                C(
                  (ye) => {
                    Z = Ke(te, 1, "svelte-1p70u5a", null, Z, ye), L(de, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), J("click", ue, function(...ye) {
                  t.oncontinue?.apply(this, ye);
                }), w(Y, U);
              };
              K(G, (Y) => {
                t.running ? Y(oe) : Y(_e, -1);
              });
            }
            C(
              (Y) => {
                L(B, `${Y ?? ""} `), L(X, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), w(A, z);
          };
          K(O, (A) => {
            t.running !== "drop" && A(N);
          });
        }
        C(
          (A) => {
            he(S, "title", t.batch?.source), L(R, `${A ?? ""} `);
          },
          [
            () => t.batch ? ll(t.batch.source, 72) : ""
          ]
        ), w(b, k);
      },
      $$slots: { default: !0 }
    });
  }
  jt();
}
Wt(["click"]);
var Gg = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Xg = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Vg = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Zg(n, t) {
  Ft(t, !0);
  let a = /* @__PURE__ */ Q(null), r = /* @__PURE__ */ Q("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Q(Gt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      _(a, await Ea.status(), !0), _(r, "");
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
  }), wn(() => {
    let b = 0;
    const p = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(p, e(a)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(b);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = fa(), h = Ze(g);
  {
    var m = (b) => {
      {
        let p = /* @__PURE__ */ q(() => e(a).error || e(r));
        Pg(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Ea.add),
          oncancel: () => u(Ea.drop),
          get error() {
            return e(p);
          }
        });
      }
    }, x = (b) => {
      var p = Vg(), k = Ze(p);
      cl(k, {});
      var S = v(k, 2), R = f(S);
      {
        var O = (I) => {
          var E = Gg(), B = f(E);
          C(() => L(B, e(r) || "Loading…")), w(I, E);
        }, N = (I) => {
          var E = Xg();
          w(I, E);
        }, A = (I) => {
          {
            let E = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Ng(I, {
              onscan: (B) => u(() => Ea.scan(B)),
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
              onstop: () => u(Ea.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Ea.add() : Ea.scan()),
              oncancel: () => u(Ea.drop)
            });
          }
        };
        K(R, (I) => {
          e(a) === null ? I(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(A, 2) : e(i) === "done" && !e(a).running ? I(z, 3) : I(F, -1) : I(N, 1);
        });
      }
      w(b, p);
    };
    K(h, (b) => {
      e(i) === "review" && !e(a).running ? b(m) : b(x, -1);
    });
  }
  w(n, g), jt();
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
function Ri(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function tp(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const uc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Go(n) {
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
const Eo = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = ap(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  C(
    (m, x) => {
      Ke(l, 1, rl(t()), "svelte-1vgp6n7"), L(i, a()), L(d, m), L(h, x);
    },
    [
      () => r() === void 0 ? "…" : pt(r()),
      () => r() === void 0 ? "" : $n(s())
    ]
  ), w(n, o);
};
var ap = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), rp = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function sp(n, t) {
  Ft(t, !0);
  let a = re(t, "counts", 3, null), r = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var c = rp(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  Eo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = v(h, 2);
  Eo(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), b = v(f(x), 2), p = f(b);
  let k;
  var S = f(p);
  Eo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = v(S, 2);
  Eo(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = v(p, 2), N = f(O), A = v(b, 2);
  let z;
  var F = f(A);
  {
    var I = (X) => {
      var j = fn("This can take half a minute.");
      w(X, j);
    }, E = (X) => {
      var j = fn("Rules changed since this count. Recounting can take half a minute.");
      w(X, j);
    }, B = (X) => {
      var j = fn();
      C(() => L(j, `Saved rules only, counted at ${s() ?? ""}.`)), w(X, j);
    }, W = (X) => {
      var j = fn("Not counted yet.");
      w(X, j);
    };
    K(F, (X) => {
      e(i) ? X(I) : o() ? X(E, 1) : r() ? X(B, 2) : X(W, -1);
    });
  }
  C(() => {
    d = Ke(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ke(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), O.disabled = e(i), L(N, e(i) ? "Counting…" : "Recount"), z = Ke(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), J("click", O, function(...X) {
    t.onfiles?.apply(this, X);
  }), w(n, c), jt();
}
Wt(["click"]);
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
  Ft(t, !0);
  let a = re(t, "dimensions", 19, () => []), r = re(t, "filters", 19, () => ({})), s = re(t, "onfilter", 3, () => {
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
  let c = /* @__PURE__ */ Q(Gt(dc)), u = /* @__PURE__ */ Q("");
  const d = (O) => r()[O] ?? [], g = /* @__PURE__ */ q(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: N }) => !O && N.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ q(() => e(u).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ q(() => (e(g)?.options ?? []).filter((O) => e(h).every((N) => O.label.toLowerCase().includes(N))));
  function x(O) {
    _(c, dc = O, !0), _(u, "");
  }
  function b(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), _(u, ""));
  }
  var p = mp(), k = f(p);
  Et(k, 23, a, (O) => O.name, (O, N, A, z) => {
    const F = /* @__PURE__ */ q(() => d(e(N).name).length);
    var I = cp();
    let E;
    var B = f(I), W = f(B), X = v(B, 2);
    {
      var j = (ae) => {
        var le = ip(), G = f(le);
        C(() => L(G, e(F))), w(ae, le);
      };
      K(X, (ae) => {
        e(F) && ae(j);
      });
    }
    C(
      (ae) => {
        E = Ke(I, 1, "item kind svelte-19tg5h7", null, E, ae), he(I, "aria-selected", e(N) === e(g)), he(I, "data-current", e(N) === e(g)), L(W, e(N).title);
      },
      [
        () => ({
          here: e(N) === e(g),
          starts: i(e(A))
        })
      ]
    ), J("click", I, () => x(e(N).name)), w(O, I);
  });
  var S = v(k, 2);
  {
    var R = (O) => {
      var N = pp(), A = f(N), z = f(A), F = f(z), I = v(z, 2);
      {
        var E = (G) => {
          var oe = up();
          J("click", oe, () => location.assign("/people")), w(G, oe);
        };
        K(I, (G) => {
          e(g).name === "person" && !gn && G(E);
        });
      }
      var B = v(I, 2);
      {
        var W = (G) => {
          var oe = dp();
          J("click", oe, () => s()(e(g).name, [])), w(G, oe);
        }, X = /* @__PURE__ */ q(() => d(e(g).name).length);
        K(B, (G) => {
          e(X) && G(W);
        });
      }
      var j = v(A, 2);
      {
        var ae = (G) => {
          var oe = fp();
          C(() => he(oe, "aria-label", `Search ${e(g).title ?? ""}`)), J("keydown", oe, b), ho(oe, () => e(u), (_e) => _(u, _e)), w(G, oe);
        };
        K(j, (G) => {
          e(g).options.length > o && G(ae);
        });
      }
      var le = v(j, 2);
      Et(
        le,
        21,
        () => e(m),
        (G) => G.value,
        (G, oe) => {
          const _e = /* @__PURE__ */ q(() => op(e(g), r(), e(oe).value));
          var Y = vp();
          let U;
          var te = f(Y), Z = v(te, 2), de = f(Z), ke = v(Z, 2);
          {
            var ie = (ue) => {
              var ye = hp(), Ye = f(ye);
              C((ge) => L(Ye, ge), [() => pt(e(oe).count)]), w(ue, ye);
            };
            K(ke, (ue) => {
              e(oe).count !== null && ue(ie);
            });
          }
          C(() => {
            U = Ke(Y, 1, "item", null, U, { on: e(_e) }), he(Y, "role", e(g).one ? "radio" : "checkbox"), he(Y, "aria-checked", e(_e)), he(Y, "title", e(oe).label), Ke(te, 1, rl(e(g).one ? "tickmark" : "box")), L(de, e(oe).label);
          }), J("click", Y, () => s()(e(g).name, lp(e(g), r(), e(oe).value))), w(G, Y);
        },
        (G) => {
          var oe = gp(), _e = f(oe);
          C((Y) => L(_e, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), w(G, oe);
        }
      ), C(() => {
        he(N, "aria-label", e(g).title), L(F, e(g).title), he(le, "role", e(g).one ? "radiogroup" : null), he(le, "aria-label", e(g).one ? e(g).title : null);
      }), w(O, N);
    };
    K(S, (O) => {
      e(g) && O(R);
    });
  }
  w(n, p), jt();
}
Wt(["click", "keydown"]);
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
  Ft(t, !0);
  let a = re(t, "groups", 19, () => []), r = re(t, "mix", 19, () => ({})), s = re(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Q(Gt({ ...r() }));
  const l = ad((k) => s()(k), 220);
  Nh(() => l.now(ji(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((k) => k.sliders));
  function c(k, S) {
    _(o, bp(e(o), k, S), !0), l(ji(e(o)));
  }
  function u(k) {
    _(o, k, !0), l.now(k);
  }
  var d = Ep(), g = f(d), h = v(f(g), 2), m = v(h, 2);
  {
    var x = (k) => {
      var S = kp();
      J("click", S, () => u({})), w(k, S);
    }, b = /* @__PURE__ */ q(() => wd(e(o)));
    K(m, (k) => {
      e(b) && k(x);
    });
  }
  var p = v(g, 2);
  Et(p, 21, a, (k) => k.title, (k, S) => {
    var R = Mp(), O = f(R), N = f(O), A = v(O, 2);
    Et(A, 17, () => e(S).sliders, (z) => z.name, (z, F) => {
      const I = /* @__PURE__ */ q(() => _p(e(o), e(F)));
      var E = Sp();
      let B;
      var W = f(E), X = f(W), j = v(W, 2);
      let ae;
      var le = f(j);
      C(
        (G) => {
          he(E, "title", e(F).about), B = Ke(E, 1, "svelte-1t49skv", null, B, { moved: e(F).name in e(o) }), L(X, e(F).label), ae = Xt(j, "", ae, { "--at": (e(I) + 100) / 200 }), dr(le, e(I)), he(le, "aria-label", e(F).label), he(le, "aria-valuetext", G);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), J("input", le, (G) => c(e(F), G.currentTarget.valueAsNumber)), J("dblclick", le, () => c(e(F), e(F).start)), w(z, E);
    }), C(() => L(N, e(S).title)), w(k, R);
  }), J("click", h, () => u(wp(e(i)))), w(n, d), jt();
}
Wt(["click", "input", "dblclick"]);
var Tp = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Vs(n, t) {
  Ft(t, !0);
  let a = re(t, "left", 3, 0), r = /* @__PURE__ */ Q(null);
  wn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Tp();
  let o;
  var l = f(s);
  yo(l, () => t.children), Un(s, (i) => _(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), C(() => {
    he(s, "aria-label", t.label), o = Xt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    il?.apply(this, i);
  }), ya(1, s, () => Ko, () => ({ duration: 180 })), ya(2, s, () => Ko, () => ({ duration: 110 })), w(n, s), jt();
}
Wt(["keydown"]);
var Ap = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Rp = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Pp = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), zp = /* @__PURE__ */ M("<!> <!>", 1), Op = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Cp = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function xd(n, t) {
  Ft(t, !0);
  let a = re(t, "offered", 3, null), r = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Q(null);
  function u(R) {
    const O = { ...t.stacking, ...R };
    r().photos > 0 ? _(c, O, !0) : o()(O);
  }
  function d(R) {
    R !== e(i) && u({ level: R === a().default ? null : R });
  }
  var g = Cp(), h = f(g), m = v(f(h), 2);
  let x;
  var b = v(h, 2);
  {
    var p = (R) => {
      var O = zp(), N = Ze(O);
      {
        var A = (I) => {
          var E = Rp(), B = v(f(E), 2);
          Et(B, 21, () => e(l), (j) => j.value, (j, ae) => {
            var le = Ap();
            let G;
            var oe = f(le);
            C(() => {
              G = Ke(le, 1, "segment", null, G, { on: e(ae).value === e(i) }), he(le, "aria-checked", e(ae).value === e(i)), L(oe, e(ae).label);
            }), J("click", le, () => d(e(ae).value)), w(j, le);
          });
          var W = v(B, 2), X = f(W);
          C((j) => L(X, j), [
            () => e(l).find((j) => j.value === e(i))?.hint ?? ""
          ]), w(I, E);
        };
        K(N, (I) => {
          e(l).length && I(A);
        });
      }
      var z = v(N, 2);
      {
        var F = (I) => {
          var E = Pp();
          w(I, E);
        };
        K(z, (I) => {
          s() && I(F);
        });
      }
      w(R, O);
    };
    K(b, (R) => {
      t.stacking.on && R(p);
    });
  }
  var k = v(b, 2);
  {
    var S = (R) => {
      var O = Op(), N = f(O), A = f(N), z = v(N, 2), F = f(z), I = v(F, 2);
      C(
        (E) => L(A, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => pt(r().photos)]
      ), J("click", F, () => _(c, null)), J("click", I, () => {
        const E = e(c);
        _(c, null), o()(E);
      }), w(R, O);
    };
    K(k, (R) => {
      e(c) && R(S);
    });
  }
  C(() => {
    he(h, "aria-checked", t.stacking.on), x = Ke(m, 1, "switch", null, x, { on: t.stacking.on });
  }), J("click", h, () => u({ on: !t.stacking.on })), w(n, g), jt();
}
Wt(["click"]);
var Lp = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), Np = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), Ip = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function kd(n, t) {
  Ft(t, !0);
  let a = re(t, "disabled", 3, !1);
  var r = Ip(), s = v(f(r), 2);
  Et(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = Np(), c = f(i);
    {
      var u = (x) => {
        var b = Lp();
        C(() => he(b, "src", `/f/${e(l).face ?? ""}`)), w(x, b);
      };
      K(c, (x) => {
        e(l).face && x(u);
      });
    }
    var d = v(c, 2), g = f(d), h = v(d, 2), m = f(h);
    C(
      (x) => {
        i.disabled = a(), L(g, `Not ${e(l).name ?? ""}`), L(m, `${x ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => pt(e(l).photos)]
    ), J("click", i, () => t.onnot(e(l))), w(o, i);
  }), w(n, r), jt();
}
Wt(["click"]);
var Dp = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function Fp(n, t) {
  Ft(t, !0);
  let a = re(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ Q(null);
  const o = /* @__PURE__ */ q(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  wn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = Dp();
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
  }), Un(l, (u) => _(s, u), () => e(s)), Rn(l, (u) => Pn?.(u)), C(() => i = Xt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), J("keydown", l, function(...u) {
    il?.apply(this, u);
  }), ya(1, l, () => Cs, () => ({ duration: 160 })), ya(2, l, () => Cs, () => ({ duration: 100 })), w(n, l), jt();
}
Wt(["keydown"]);
const On = 4, js = 220, Sd = 380, Xo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, vc = 384, jp = 0.9;
function Bp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= vc ? !1 : Math.max(t, a) * r >= vc * jp;
}
const Hp = 3;
function Md(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Xo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function ul(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Pi = 28, $l = 34, qp = 24, Vo = 28, Ed = 14, gc = 6, Wp = 2, Yp = 0.375, Up = 0.95, Kp = 2e-3, Gp = 0.01, Xp = 0.12, Vp = 960, Zp = 0.02, Jp = 800, Qp = 640, $p = 1.5, e1 = 3, t1 = [1, 0.9, 0.8, 0.7], Td = 76, pc = 48, Wn = (n) => n.t ?? 0;
function ei(n, t, a) {
  return t === 0 || Wn(n[t]) !== Wn(n[t - 1]) ? !0 : Nr(n, t, a) !== Nr(n, t - 1, a);
}
const zi = 8;
function Nr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + zi && s < n.length && Wn(n[s]) === Wn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const mc = 2 ** 20;
function n1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Wn(n[t]) !== Wn(n[t - 1]);
  let d = s && t > 0 && !u ? Nr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const m = Math.round(ul(n[h]) * mc) / mc, x = s ? Nr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + m, i[h - t + 1] = i[h - t] + m * Md(r, n[h]), c[h - t + 1] = c[h - t] + (x === d ? 0 : 1), d = x;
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
      const x = g(h + 1, m), b = o ? (Vo + On) * g(h, m) + Ed * x : (Pi - On) * x;
      return (a - On * (m - h - 1) - b + i[m - t] - i[h - t]) / (l[m - t] - l[h - t]);
    }
  };
}
function a1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, p; b < t; b = p) {
    for (p = b + 1; p < t && !l(p); ) p++;
    (s || !l(b) || o(b, p) < a * Up) && u.fill(1, b - n, p - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), m = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const p = b === t ? r : l(b), k = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== k || k && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const R = o(S, b);
      let O = Math.log(R / a) ** 2;
      if (R < a && O >= g[b - n]) break;
      let N = 0;
      if (R > a) {
        const z = Kp + (p ? Gp : Xp) * (1 - a / R);
        b === t && !r ? O = 0 : !s && z < O && ([O, N] = [z, 1]);
      }
      s && !l(S) && i(S + 1, b) && (O += Zp);
      const A = g[S - n] + O;
      A < g[b - n] && (g[b - n] = A, h[b - n] = S, m[b - n] = N);
    }
  }
  const x = [];
  for (let b = t; b > n; b = x[0].from) {
    const p = h[b - n];
    x.unshift({ from: p, to: b, height: o(p, b), short: m[b - n] === 1 });
  }
  return x;
}
function r1(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - zi, d = n1(n, t, a, o, l, i), g = a <= Qp && c >= Sd, h = g ? a * $p : c / (1 + Yp * c / a), m = g ? a * e1 : Jp, x = a <= Vp;
  let b = t, p = t;
  for (; b < u; ) {
    for (; p < u && d.wide(b, p) * h < a * gc; ) p++;
    const k = d.wide(b, p) * h < a * gc;
    if (k && !r) break;
    const S = a1(b, p, h, k, x, d);
    k || (S.length = Math.max(1, S.length - Wp));
    for (const R of S) {
      const O = R.short || R.height > m;
      s(R.from, R.to, Math.round(O ? h : R.height), O), b = R.to;
    }
  }
  return b;
}
function Io(n, t, a, r, s, o, l = null, i = !1, c = js) {
  for (; ; ) {
    const u = a < t.length ? Wn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Wn(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = s1(n, h, a, r, g || s, o, l, i, c * t1[u]), !g) return a;
  }
}
function s1(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + On : 0;
  return r1(t, a, r, s, (h, m, x, b = !1) => {
    const p = [];
    for (let O = h; l && O < m; O++) {
      if (!ei(t, O, l)) continue;
      const N = Nr(t, O, l), z = O === 0 || Wn(t[O]) !== Wn(t[O - 1]) ? void 0 : Nr(t, O - 1, l);
      p.push({ at: O, day: N, month: z === void 0 || N?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const k = Wn(t[h]), S = k > 0 && (h === 0 || Wn(t[h - 1]) !== k), R = (p.length && !i ? $l + (h > 0 && !S ? qp : 0) : 0) + (S ? Td : 0);
    n.push({ top: d + R, height: x, from: h, to: m, lead: R, loose: b, days: p, beside: i, part: S ? k : 0 }), d += R + x + On;
  }, o, l, i, c);
}
function gr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Vo + On + (l > n.from ? Ed : 0) : l > n.from && (o += Pi - On));
    const i = Md(r, t[l]), c = Math.round(ul(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + On;
  }
  return s;
}
function xl(n, t, a, r) {
  const s = o1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Td - pc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: pc }, ...s];
}
function o1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = gr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - On - Vo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Vo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Pi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - $l, height: $l };
  });
}
function l1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function ro(n, t) {
  return Xo[n] ? l1(t, Xo[n].steps.length) : [];
}
function Oi(n, t, a, r) {
  const { steps: s, lean: o } = Xo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + Hp * (u + 1) / t) };
  });
}
function kl(n, t, a, r, s) {
  const o = Gn(n, r.top, r.bottom);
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
function Gn(n, t, a) {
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
const Ns = [95, 125, 165, js, 290, Sd], Ci = Ns.flatMap((n, t) => t ? [Math.round(Math.sqrt(Ns[t - 1] * n)), n] : [n]);
function Es(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ci.reduce((a, r) => t(r) < t(a) ? r : a);
}
const go = Ns[0], Li = Ns[Ns.length - 1], Ad = "photos.zoom";
function io(n, t, a = Ns) {
  const r = Es(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Rd(n) {
  return 100 * Math.log(n / go) / Math.log(Li / go);
}
function Pd(n) {
  return Math.round(go * (Li / go) ** (n / 100));
}
function i1() {
  const n = Number(localStorage.getItem(Ad));
  return n >= go && n <= Li ? n : js;
}
function c1(n) {
  return localStorage.setItem(Ad, String(n)), n;
}
var u1 = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), d1 = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function _c(n, t) {
  Ft(t, !0);
  const a = (g, h = $t, m = $t, x = $t, b = $t, p = $t, k = $t, S = $t, R = $t) => {
    const O = /* @__PURE__ */ q(() => io(t.size, h()));
    var N = u1(), A = f(N), z = f(A);
    C(() => {
      he(N, "title", x()), he(N, "aria-label", m()), he(N, "aria-disabled", e(O) === null), he(z, "x", b()), he(z, "y", p()), he(z, "width", k()), he(z, "height", S()), he(z, "rx", R());
    }), J("click", N, () => e(O) !== null && t.onzoom(e(O))), w(g, N);
  }, r = /* @__PURE__ */ q(() => Rd(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const m = io(t.size, h, Ci);
    m !== null && t.onzoom(m);
  }
  var o = d1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), C(
    (g) => {
      c = Xt(i, "", c, { "--at": e(r) / 100 }), he(u, "aria-valuetext", `${g ?? ""} pixels tall`), dr(u, e(r));
    },
    [() => Es(t.size)]
  ), J("keydown", u, s), J("input", u, (g) => t.onzoom(Pd(g.currentTarget.valueAsNumber))), w(n, o), jt();
}
Wt(["click", "keydown", "input"]);
var f1 = /* @__PURE__ */ M('<span class="badge"> </span>'), h1 = /* @__PURE__ */ M("Filters<!>", 1), v1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), g1 = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), p1 = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), m1 = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), _1 = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), b1 = /* @__PURE__ */ M("<div><!> <!></div>"), w1 = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), y1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), x1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), k1 = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), S1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), M1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button>'), E1 = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), T1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), A1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), R1 = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), P1 = /* @__PURE__ */ M("<button>Stack these</button>"), z1 = /* @__PURE__ */ M('<button class="menu go"> </button>'), O1 = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), C1 = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), L1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), N1 = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), I1 = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), D1 = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), F1 = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function j1(n, t) {
  Ft(t, !0);
  const a = (Le, ht = $t, Nt) => {
    let Rt = /* @__PURE__ */ mo(() => oi(Nt?.(), !1));
    var kt = v1();
    let xe;
    var Oe = f(kt);
    {
      var Ue = (et) => {
        var bt = fn();
        C(() => L(bt, e(Ye))), w(et, bt);
      }, Pe = (et) => {
        var bt = fn("Style");
        w(et, bt);
      }, rt = (et) => {
        var bt = h1(), Bt = v(Ze(bt));
        {
          var Dt = (xt) => {
            var zt = f1(), Ht = f(zt);
            C(() => L(Ht, e(ge))), w(xt, zt);
          };
          K(Bt, (xt) => {
            e(ge) && xt(Dt);
          });
        }
        w(et, bt);
      }, it = (et) => {
        var bt = fn();
        C(() => L(bt, i().on ? "Stacks" : "Stacks off")), w(et, bt);
      };
      K(Oe, (et) => {
        ht() === "sort" ? et(Ue) : ht() === "mix" ? et(Pe, 1) : ht() === "filters" ? et(rt, 2) : et(it, -1);
      });
    }
    C(() => {
      xe = Ke(kt, 1, "menu svelte-zne36e", null, xe, { open: e(U) === ht(), on: e(Rt) }), he(kt, "aria-expanded", e(U) === ht());
    }), J("click", kt, (et) => Qe(ht(), et)), w(Le, kt);
  };
  let r = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "dates", 3, null), i = re(t, "stacking", 19, () => ({ on: !1, level: null })), c = re(t, "total", 3, null), u = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), g = re(t, "loading", 3, !1), h = re(t, "day", 3, null), m = re(t, "selecting", 3, !1), x = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = re(t, "onfilter", 3, () => {
  }), p = re(t, "onsort", 3, () => {
  }), k = re(t, "mixes", 3, null), S = re(t, "mix", 19, () => ({})), R = re(t, "onmix", 3, () => {
  }), O = re(t, "ondates", 3, () => {
  }), N = re(t, "onstack", 3, () => {
  }), A = re(t, "onzoom", 3, () => {
  }), z = re(t, "onclear", 3, () => {
  }), F = re(t, "onday", 3, () => {
  }), I = re(t, "onleaveday", 3, () => {
  }), E = re(t, "onselecting", 3, () => {
  }), B = re(t, "oncopy", 3, () => {
  }), W = re(t, "ondeselect", 3, () => {
  }), X = re(t, "onstackthese", 3, null), j = re(t, "ontakeout", 3, null), ae = re(t, "seeingOut", 3, !1), le = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), G = re(t, "onnot", 3, () => {
  }), oe = re(t, "fixing", 3, !1), _e = re(t, "ontriage", 3, () => {
  }), Y = re(t, "onsignout", 3, null), U = /* @__PURE__ */ Q(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), te = /* @__PURE__ */ Q(null), Z = /* @__PURE__ */ Q(0), de = /* @__PURE__ */ Q(null);
  const ke = /* @__PURE__ */ q(() => u() ?? c()), ie = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), ue = /* @__PURE__ */ q(() => pd(r(), s())), ye = /* @__PURE__ */ q(() => r()?.sorts ?? []), Ye = /* @__PURE__ */ q(() => e(ye).find((Le) => Le.value === o())?.label ?? o()), ge = /* @__PURE__ */ q(() => Object.values(s()).reduce((Le, ht) => Le + ht.length, 0)), Ee = /* @__PURE__ */ q(() => md(e(ue), s()));
  function ve(Le) {
    b()(Le.dimension, s()[Le.dimension].filter((ht) => ht !== Le.value));
  }
  let we = /* @__PURE__ */ Q(!1);
  const Je = /* @__PURE__ */ q(() => e(U) === "filters" ? e(we) : e(Ee).length > 0), tt = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ge = /* @__PURE__ */ q(() => Math.min(tt[e(U)] ?? 0, e(Z))), Ne = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(de)?.offsetLeft ?? 0) - 13, e(Z) - e(Ge))));
  function Qe(Le, ht) {
    _(de, ht.currentTarget, !0), _(we, e(Ee).length > 0), _(U, e(U) === Le ? "" : Le, !0);
  }
  function Me() {
    _(U, ""), e(de)?.focus({ preventScroll: !0 });
  }
  function Xe(Le) {
    Le.key === "Escape" && e(U) && Me();
  }
  let ot = /* @__PURE__ */ Q(
    0
    // of the button the list of who is selected stands over
  );
  function wt(Le) {
    const { left: ht, width: Nt } = Le.currentTarget.getBoundingClientRect();
    _(ot, ht + Nt / 2), Qe("who", Le);
  }
  function Ie(Le) {
    _(U, ""), G()(Le);
  }
  function Ve(Le) {
    e(U) && !Le.target.closest(".popover, [aria-haspopup]") && _(U, "");
  }
  function fe(Le) {
    e(U) && !Le.target.closest(".popover, [aria-haspopup]") && _(U, "");
  }
  Pt(() => {
    h()?.day, _(U, "");
  }), wn(() => {
    const Le = new ResizeObserver(([ht]) => {
      const Nt = Math.round(ht.borderBoxSize?.[0]?.blockSize ?? ht.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Nt + "px");
    });
    return Le.observe(e(te)), () => {
      Le.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var me = F1();
  Lt("keydown", pn, Xe), Lt("pointerdown", pn, Ve), Lt("focusin", pn, fe);
  var Te = Ze(me), Fe = f(Te), at = f(Fe);
  let vt;
  var At = f(at), se = f(At), $ = f(se), Ae = v(se, 2), De = f(Ae), ct = v(Ae, 2);
  {
    var yt = (Le) => {
      var ht = g1(), Nt = v(Ze(ht), 2), Rt = f(Nt), kt = v(Nt, 2), xe = f(kt);
      C(
        (Oe) => {
          L(Rt, Oe), L(xe, e(ie) === 1 ? "stack" : "stacks");
        },
        [() => pt(e(ie))]
      ), w(Le, ht);
    };
    K(ct, (Le) => {
      e(ie) && Le(yt);
    });
  }
  Rn(at, (Le) => Pn?.(Le));
  var He = v(Fe, 2), Ce = f(He);
  let ut;
  var gt = f(Ce);
  {
    var St = (Le) => {
      var ht = p1(), Nt = Ze(ht), Rt = f(Nt), kt = v(Nt, 2), xe = f(kt), Oe = v(xe, 2), Ue = f(Oe), Pe = v(Oe, 2), rt = v(kt, 2), it = f(rt);
      a(it, () => "stacks", () => !i().on);
      var et = v(it, 2);
      _c(et, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var bt = v(et, 2);
      Ql(bt, {}), C(
        (Bt, Dt, xt) => {
          he(xe, "title", Bt), xe.disabled = !h().previous, L(Ue, Dt), he(Pe, "title", xt), Pe.disabled = !h().next;
        },
        [
          () => h().previous ? vr(h().previous) : "No earlier photos",
          () => vr(h().day),
          () => h().next ? vr(h().next) : "No later photos"
        ]
      ), J("click", Rt, () => I()()), J("click", xe, () => F()(h().previous)), J("click", Pe, () => F()(h().next)), w(Le, ht);
    }, ft = (Le) => {
      var ht = w1(), Nt = Ze(ht), Rt = f(Nt);
      a(Rt, () => "sort");
      var kt = v(Rt, 2);
      {
        var xe = (Ht) => {
          {
            let qt = /* @__PURE__ */ q(() => wd(S()));
            a(Ht, () => "mix", () => e(qt));
          }
        };
        K(kt, (Ht) => {
          k() && Ht(xe);
        });
      }
      var Oe = v(kt, 2);
      a(Oe, () => "filters", () => e(ge) > 0);
      var Ue = v(Oe, 2);
      a(Ue, () => "stacks", () => !i().on);
      var Pe = v(Ue, 2);
      let rt;
      var it = v(Pe, 2);
      {
        var et = (Ht) => {
          var qt = b1();
          let xn;
          var kn = f(qt);
          Et(kn, 17, () => e(Ee), (Vt) => Vt.dimension + " " + Vt.value, (Vt, Jt) => {
            var Sn = m1(), Ha = f(Sn), un = f(Ha);
            C(() => {
              he(Sn, "title", `${e(Jt).title ?? ""}: ${e(Jt).label ?? ""}`), he(Sn, "aria-label", `Remove ${e(Jt).title ?? ""}: ${e(Jt).label ?? ""}`), L(un, e(Jt).label);
            }), J("click", Sn, () => ve(e(Jt))), w(Vt, Sn);
          });
          var Zn = v(kn, 2);
          {
            var In = (Vt) => {
              var Jt = _1();
              J("click", Jt, () => z()()), w(Vt, Jt);
            };
            K(Zn, (Vt) => {
              e(Ee).length > 1 && Vt(In);
            });
          }
          C(() => xn = Ke(qt, 1, "chips svelte-zne36e", null, xn, { waiting: !e(Je) })), w(Ht, qt);
        };
        K(it, (Ht) => {
          (e(Ee).length || e(Je)) && Ht(et);
        });
      }
      var bt = v(Nt, 2), Bt = f(bt);
      _c(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var Dt = v(Bt, 2);
      Ql(Dt, {});
      var xt = v(Dt, 2);
      let zt;
      C(() => {
        rt = Ke(Pe, 1, "menu svelte-zne36e", null, rt, { on: m() }), he(Pe, "aria-checked", m()), zt = Ke(xt, 1, "menu round svelte-zne36e", null, zt, { open: e(U) === "more" }), he(xt, "aria-expanded", e(U) === "more");
      }), J("click", Pe, () => E()(!m())), J("click", xt, (Ht) => Qe("more", Ht)), w(Le, ht);
    };
    K(gt, (Le) => {
      h() ? Le(St) : Le(ft, -1);
    });
  }
  Rn(Ce, (Le) => Pn?.(Le));
  var V = v(Ce, 2);
  {
    var be = (Le) => {
      Vs(Le, {
        label: "Sort",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          var Rt = S1(), kt = Ze(Rt);
          Et(kt, 23, () => e(ye), (Ue) => Ue.value, (Ue, Pe, rt) => {
            var it = y1();
            let et;
            var bt = f(it), Bt = f(bt);
            C(() => {
              et = Ke(it, 1, "item svelte-zne36e", null, et, {
                pair: e(rt) > 0 && e(rt) % 2 === 0,
                on: e(Pe).value === o()
              }), he(it, "aria-checked", e(Pe).value === o()), he(it, "data-current", e(Pe).value === o()), L(Bt, e(Pe).label);
            }), J("click", it, () => {
              p()(e(Pe).value), Me();
            }), w(Ue, it);
          });
          var xe = v(kt, 2);
          {
            var Oe = (Ue) => {
              var Pe = k1(), rt = v(f(Pe), 2);
              Et(rt, 21, () => xi, (it) => it.value, (it, et) => {
                var bt = x1();
                let Bt;
                var Dt = f(bt);
                C(() => {
                  Bt = Ke(bt, 1, "segment", null, Bt, { on: e(et).value === l() }), he(bt, "aria-checked", e(et).value === l()), L(Dt, e(et).label);
                }), J("click", bt, () => O()(e(et).value)), w(it, bt);
              }), w(Ue, Pe);
            };
            K(xe, (Ue) => {
              l() !== null && Ue(Oe);
            });
          }
          w(ht, Rt);
        },
        $$slots: { default: !0 }
      });
    }, Be = (Le) => {
      Vs(Le, {
        label: "Style",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          yd(ht, {
            get groups() {
              return k();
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
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          _d(ht, {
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
    }, mt = (Le) => {
      Vs(Le, {
        label: "Stacks",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          {
            let Rt = /* @__PURE__ */ q(() => r()?.stacking), kt = /* @__PURE__ */ q(() => !g() && c() !== null && c() === u());
            xd(ht, {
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
                return e(kt);
              },
              get onstack() {
                return N();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, _t = (Le) => {
      Vs(Le, {
        label: "More",
        get left() {
          return e(Ne);
        },
        get width() {
          return e(Ge);
        },
        children: (ht, Nt) => {
          var Rt = A1(), kt = f(Rt);
          {
            var xe = (Ue) => {
              var Pe = E1(), rt = Ze(Pe);
              {
                var it = (bt) => {
                  var Bt = M1();
                  J("click", Bt, () => location.assign("/people")), w(bt, Bt);
                };
                K(rt, (bt) => {
                  no && bt(it);
                });
              }
              var et = v(rt, 2);
              J("click", et, () => Y()()), w(Ue, Pe);
            }, Oe = (Ue) => {
              var Pe = T1(), rt = Ze(Pe), it = v(rt, 2), et = v(it, 2), bt = v(et, 2);
              J("click", rt, () => location.assign("/add")), J("click", it, () => location.assign("/people")), J("click", et, () => _e()()), J("click", bt, () => location.assign("/out")), w(Ue, Pe);
            };
            K(kt, (Ue) => {
              Y() ? Ue(xe) : Ue(Oe, -1);
            });
          }
          w(ht, Rt);
        },
        $$slots: { default: !0 }
      });
    };
    K(V, (Le) => {
      e(U) === "sort" ? Le(be) : e(U) === "mix" && k() ? Le(Be, 1) : e(U) === "filters" ? Le($e, 2) : e(U) === "stacks" ? Le(mt, 3) : e(U) === "more" && Le(_t, 4);
    });
  }
  Un(Te, (Le) => _(te, Le), () => e(te));
  var lt = v(Te, 2);
  {
    var Tt = (Le) => {
      var ht = D1(), Nt = Ze(ht), Rt = f(Nt);
      {
        var kt = (Pe) => {
          var rt = N1(), it = Ze(rt), et = f(it), bt = f(et), Bt = v(et, 2), Dt = f(Bt), xt = v(Bt, 2);
          {
            var zt = (un) => {
              var en = R1(), tn = v(Ze(en), 2), ea = f(tn), ta = v(tn, 2), mn = f(ta);
              C(
                (oa) => {
                  L(ea, oa), L(mn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => pt(x().stacks)]
              ), w(un, en);
            };
            K(xt, (un) => {
              x().stacks && un(zt);
            });
          }
          var Ht = v(it, 2);
          {
            var qt = (un) => {
              var en = P1();
              let tn;
              C(() => {
                tn = Ke(en, 1, "menu", null, tn, { go: !le().theirs }), en.disabled = oe();
              }), J("click", en, () => X()()), w(un, en);
            };
            K(Ht, (un) => {
              X() && un(qt);
            });
          }
          var xn = v(Ht, 2);
          {
            var kn = (un) => {
              var en = z1(), tn = f(en);
              C(() => {
                en.disabled = oe(), L(tn, ae() ? "Put back" : "Take out");
              }), J("click", en, () => j()()), w(un, en);
            };
            K(xn, (un) => {
              j() && un(kn);
            });
          }
          var Zn = v(xn, 2);
          {
            var In = (un) => {
              const en = /* @__PURE__ */ q(() => {
                const { name: Kn, photos: je } = le().one;
                return { name: Kn, photos: je };
              });
              var tn = C1();
              let ea;
              var ta = f(tn), mn = f(ta), oa = v(ta, 2);
              {
                var er = (Kn) => {
                  var je = O1(), va = f(je);
                  C((Ir) => L(va, `in ${Ir ?? ""}`), [() => pt(e(en).photos)]), w(Kn, je);
                };
                K(oa, (Kn) => {
                  e(en).photos < x().photos && Kn(er);
                });
              }
              C(() => {
                ea = Ke(tn, 1, "menu not svelte-zne36e", null, ea, { go: le().theirs }), tn.disabled = oe(), he(tn, "title", `${e(en).name ?? ""} is in none of the selected photos`), L(mn, `Not ${e(en).name ?? ""}`);
              }), J("click", tn, () => Ie(le().one)), w(un, tn);
            };
            K(Zn, (un) => {
              le().one && un(In);
            });
          }
          var Vt = v(Zn, 2);
          {
            var Jt = (un) => {
              var en = L1();
              let tn;
              var ea = f(en);
              {
                var ta = (mn) => {
                  var oa = fn("Wrong person");
                  w(mn, oa);
                };
                K(ea, (mn) => {
                  le().one || mn(ta);
                });
              }
              C(() => {
                tn = Ke(en, 1, "menu svelte-zne36e", null, tn, { round: le().one, open: e(U) === "who" }), en.disabled = oe(), he(en, "aria-label", le().one ? "Somebody else who is not in these" : null), he(en, "aria-expanded", e(U) === "who");
              }), J("click", en, wt), w(un, en);
            };
            K(Vt, (un) => {
              le().all.length > 1 && un(Jt);
            });
          }
          var Sn = v(Vt, 2), Ha = v(Sn, 2);
          C(
            (un) => {
              L(bt, un), L(Dt, x().photos === 1 ? "photo" : "photos");
            },
            [() => pt(x().photos)]
          ), J("click", Sn, () => B()()), J("click", Ha, () => W()()), w(Pe, rt);
        }, xe = (Pe) => {
          var rt = I1(), it = v(Ze(rt), 2);
          J("click", it, () => E()(!1)), w(Pe, rt);
        };
        K(Rt, (Pe) => {
          x().photos ? Pe(kt) : Pe(xe, -1);
        });
      }
      Rn(Nt, (Pe) => Pn?.(Pe));
      var Oe = v(Nt, 2);
      {
        var Ue = (Pe) => {
          Fp(Pe, {
            get x() {
              return e(ot);
            },
            get people() {
              return le().all;
            },
            get disabled() {
              return oe();
            },
            onnot: Ie
          });
        };
        K(Oe, (Pe) => {
          e(U) === "who" && le().all.length && Pe(Ue);
        });
      }
      ya(1, Nt, () => Cs, () => ({ duration: 180 })), ya(2, Nt, () => Cs, () => ({ duration: 120 })), w(Le, ht);
    };
    K(lt, (Le) => {
      m() && !h() && Le(Tt);
    });
  }
  C(
    (Le) => {
      vt = Ke(at, 1, "glass lifts tally svelte-zne36e", null, vt, { paired: i().on, loading: g() }), he(at, "aria-busy", g()), L($, Le), L(De, e(ke) === 1 ? "photo" : "photos"), ut = Ke(Ce, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Je) });
    },
    [() => e(ke) === null ? "…" : pt(e(ke))]
  ), Lr(He, "clientWidth", (Le) => _(Z, Le)), w(n, me), jt();
}
Wt(["click"]);
function B1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function H1(n, { delay: t = 0, duration: a = 400, easing: r = B1, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * g}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * m}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * b}px;border-${u[1]}-width: ${k * p}px;min-${i}: 0`
  };
}
var q1 = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function rs(n, t) {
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
  var r = q1(), s = f(r);
  C(() => he(s, "d", a[t.name])), w(n, r);
}
var W1 = /* @__PURE__ */ M('<span class="n"> </span>'), Y1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), U1 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), K1 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), G1 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function X1(n, t) {
  Ft(t, !0), wn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [sl]: ["Everything", "Zoomed all the way in as well"]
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
  ]), s = /* @__PURE__ */ q(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ q(() => `${$n(t.keeping.done)} of ${$n(t.keeping.total)}`), l = /* @__PURE__ */ q(() => ({
    working: t.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var i = G1(), c = f(i);
  Et(c, 21, () => e(r), (g) => g.edge, (g, h) => {
    var m = Y1();
    let x;
    var b = f(m), p = f(b), k = v(p), S = f(k), R = v(b, 2);
    {
      var O = (N) => {
        var A = W1(), z = f(A);
        C((F) => L(z, F), [() => $n(e(h).bytes)]), w(N, A);
      };
      K(R, (N) => {
        e(h).bytes && N(O);
      });
    }
    C(() => {
      x = Ke(m, 1, "item svelte-1rx2grp", null, x, { on: e(h).edge === t.keeping.level }), he(m, "aria-checked", e(h).edge === t.keeping.level), L(p, e(h).name), L(S, e(h).hint);
    }), J("click", m, () => e(h).edge !== t.keeping.level && t.onkeep(e(h).edge)), w(g, m);
  });
  var u = v(c, 2);
  {
    var d = (g) => {
      var h = K1(), m = f(h);
      {
        var x = (k) => {
          var S = U1(), R = f(S);
          let O;
          C(() => O = Xt(R, "", O, { width: `${e(s) * 100}%` })), w(k, S);
        };
        K(m, (k) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && k(x);
        });
      }
      var b = v(m, 2), p = f(b);
      C(() => L(p, e(l))), w(g, h);
    };
    K(u, (g) => {
      t.keeping.level && e(l) && g(d);
    });
  }
  w(n, i), jt();
}
Wt(["click"]);
var V1 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Xr(n, t) {
  Ft(t, !0);
  let a = re(t, "slim", 3, !1), r = /* @__PURE__ */ Q(null);
  wn(() => e(r).focus({ preventScroll: !0 }));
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
  var o = V1();
  let l;
  var i = f(o);
  yo(i, () => t.children), Un(o, (c) => _(r, c), () => e(r)), Rn(o, (c) => Pn?.(c)), C(() => {
    l = Ke(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), he(o, "aria-label", t.label);
  }), J("keydown", o, function(...c) {
    il?.apply(this, c);
  }), ya(1, o, () => s, () => ({ duration: 240 })), ya(2, o, () => s, () => ({ duration: 120 })), w(n, o), jt();
}
Wt(["keydown"]);
var Z1 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function J1(n, t) {
  Ft(t, !0);
  let a = /* @__PURE__ */ Q(!1);
  const r = /* @__PURE__ */ q(() => Rd(t.size) / 100);
  function s(b) {
    const p = io(t.size, b);
    p !== null && t.onzoom(p);
  }
  function o(b) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    p && (b.preventDefault(), b.stopPropagation(), s(p));
  }
  var l = Z1();
  let i, c;
  var u = f(l), d = f(u);
  rs(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), m = v(g, 2), x = f(m);
  rs(x, { name: "larger" }), C(
    (b, p) => {
      i = Ke(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Xt(l, "", c, { "--at": e(r) }), u.disabled = b, he(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), dr(h, e(r) * 100), m.disabled = p;
    },
    [
      () => io(t.size, -1) === null,
      () => io(t.size, 1) === null
    ]
  ), J("click", u, () => s(-1)), J("input", h, (b) => t.onzoom(Pd(b.currentTarget.valueAsNumber))), J("keydown", h, o), J("pointerdown", h, () => _(a, !0)), J("pointerup", h, () => _(a, !1)), Lt("pointercancel", h, () => _(a, !1)), J("change", h, () => _(a, !1)), J("click", m, () => s(1)), w(n, l), jt();
}
Wt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const gs = (n, t = $t, a = $t, r = $t, s) => {
  let o = /* @__PURE__ */ mo(() => oi(s?.(), !1));
  var l = em(), i = f(l);
  rs(i, {
    get name() {
      return t();
    }
  }), C(() => {
    he(l, "aria-label", a()), l.disabled = e(o);
  }), J("click", l, function(...c) {
    r()?.apply(this, c);
  }), w(n, l);
}, bc = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = am();
  Et(o, 21, a, (l) => l.value, (l, i) => {
    var c = nm();
    let u;
    var d = f(c);
    C(() => {
      u = Ke(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), he(c, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), J("click", c, () => s()(e(i).value)), w(l, c);
  }), C(() => he(o, "aria-label", t())), w(n, o);
};
var Q1 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), $1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), em = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), tm = /* @__PURE__ */ M("<!> <!> <!>", 1), nm = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), am = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), rm = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), sm = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), om = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), lm = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), im = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), cm = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), um = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), dm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), fm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), hm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), vm = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), gm = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), pm = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), mm = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), _m = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), bm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), wm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ym = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), xm = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), km = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Sm = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), Mm = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), Em = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), Tm = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Am(n, t) {
  Ft(t, !0);
  const a = (xe, Oe = $t, Ue = $t, Pe = $t, rt) => {
    let it = /* @__PURE__ */ mo(() => oi(rt?.(), 0));
    var et = $1();
    let bt;
    var Bt = f(et);
    rs(Bt, {
      get name() {
        return Ue();
      }
    });
    var Dt = v(Bt, 2);
    {
      var xt = (zt) => {
        var Ht = Q1(), qt = f(Ht);
        C(() => L(qt, e(it))), w(zt, Ht);
      };
      K(Dt, (zt) => {
        e(it) && zt(xt);
      });
    }
    C(() => {
      bt = Ke(et, 1, "tool svelte-cmxzsd", null, bt, { on: e(de) === Oe() }), he(et, "aria-label", Pe()), he(et, "aria-expanded", e(de) === Oe());
    }), J("click", et, (zt) => wt(Oe(), zt)), w(xe, et);
  }, r = (xe) => {
    var Oe = tm(), Ue = Ze(Oe);
    a(Ue, () => "stacks", () => "stacks", () => "Stacks");
    var Pe = v(Ue, 2);
    a(Pe, () => "zoom", () => "zoom", () => "Zoom");
    var rt = v(Pe, 2);
    gs(rt, () => e(ye) === "dark" ? "sun" : "moon", () => e(ye) === "dark" ? "White background" : "Black background", () => () => _(ye, Ai(e(ye) === "dark" ? "light" : "dark"), !0)), w(xe, Oe);
  };
  let s = re(t, "facets", 3, null), o = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), i = re(t, "dates", 3, null), c = re(t, "stacking", 19, () => ({ on: !1, level: null })), u = re(t, "total", 3, null), d = re(t, "tiles", 3, null), g = re(t, "stacked", 3, null), h = re(t, "loading", 3, !1), m = re(t, "day", 3, null), x = re(t, "selecting", 3, !1), b = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = re(t, "onfilter", 3, () => {
  }), k = re(t, "onsort", 3, () => {
  }), S = re(t, "mixes", 3, null), R = re(t, "mix", 19, () => ({})), O = re(t, "onmix", 3, () => {
  }), N = re(t, "ondates", 3, () => {
  }), A = re(t, "onstack", 3, () => {
  }), z = re(t, "onzoom", 3, () => {
  }), F = re(t, "onclear", 3, () => {
  }), I = re(t, "onday", 3, () => {
  }), E = re(t, "onleaveday", 3, () => {
  }), B = re(t, "onselecting", 3, () => {
  }), W = re(t, "oncopy", 3, () => {
  }), X = re(t, "onstackthese", 3, null), j = re(t, "ontakeout", 3, null), ae = re(t, "seeingOut", 3, !1), le = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), G = re(t, "onnot", 3, () => {
  }), oe = re(t, "fixing", 3, !1), _e = re(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), Y = re(
    t,
    "onpeople",
    3,
    null
    // the same
  ), U = re(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), te = re(t, "onkeep", 3, () => {
  }), Z = re(t, "onlookkeep", 3, () => {
  }), de = /* @__PURE__ */ Q(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ke = /* @__PURE__ */ Q(0), ie = null, ue = /* @__PURE__ */ Q(null), ye = /* @__PURE__ */ Q(Gt(Ti())), Ye = /* @__PURE__ */ Q(
    !1
    // the corner's icon has opened into its words
  );
  const ge = /* @__PURE__ */ q(() => d() ?? u()), Ee = /* @__PURE__ */ q(() => c().on ? g() ?? 0 : 0), ve = /* @__PURE__ */ q(() => pd(s(), o())), we = /* @__PURE__ */ q(() => md(e(ve), o())), Je = /* @__PURE__ */ q(() => x() && !m()), tt = (xe, Oe) => `${pt(xe)} ${xe === 1 ? Oe : Oe + "s"}`, Ge = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ne = /* @__PURE__ */ q(() => s()?.sorts ?? []), Qe = /* @__PURE__ */ q(() => e(Ne).flatMap((xe, Oe) => Oe % 2 ? [] : [
    {
      name: Ge[xe.value] ?? xe.label,
      ways: e(Ne).slice(Oe, Oe + 2)
    }
  ])), Me = /* @__PURE__ */ q(() => e(Qe).find(({ ways: xe }) => xe.some((Oe) => Oe.value === l()))), Xe = /* @__PURE__ */ q(() => e(Ne).find((xe) => xe.value === l())?.label ?? "");
  function ot(xe) {
    p()(xe.dimension, o()[xe.dimension].filter((Oe) => Oe !== xe.value));
  }
  function wt(xe, Oe) {
    ie = Oe.currentTarget;
    const { left: Ue, width: Pe } = ie.getBoundingClientRect();
    _(ke, Ue + Pe / 2), _(de, e(de) === xe ? "" : xe, !0);
  }
  Pt(() => e(de) ? vo(() => _(de, "")) : void 0), Pt(() => e(Je) && !e(de) ? vo(() => B()(!1)) : void 0);
  function Ie(xe) {
    xe.key !== "Escape" || !e(de) || (_(de, ""), ie?.focus({ preventScroll: !0 }));
  }
  function Ve() {
    e(Ye) && _e()(), _(Ye, !e(Ye));
  }
  Pt(() => {
    if (!e(Ye)) return;
    const xe = setTimeout(() => _(Ye, !1), 5e3);
    return () => clearTimeout(xe);
  });
  function fe(xe) {
    xe.target.closest(".out") || _(Ye, !1), !(!e(de) || xe.target.closest(".popover, .pill, .corner")) && (xe.preventDefault(), xe.stopPropagation(), _(de, ""));
  }
  Pt(() => {
    m()?.day, e(Je), _(de, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(de) || e(Ye) ? "hidden" : "visible"));
  const me = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  wn(() => {
    const xe = document.documentElement.style, Oe = new ResizeObserver(() => xe.setProperty("--header-h", `calc(${e(ue).offsetHeight}px - var(--header-top))`));
    Oe.observe(e(ue));
    for (const [Ue, Pe] of Object.entries(me)) xe.setProperty(Ue, Pe);
    return () => {
      Oe.disconnect();
      for (const Ue in me) xe.removeProperty(Ue);
    };
  });
  var Te = Tm();
  Lt("keydown", pn, Ie), Lt("click", pn, fe, !0);
  var Fe = Ze(Te);
  let at;
  var vt = f(Fe);
  let At;
  var se = f(vt), $ = v(vt, 2), Ae = f($), De = v($, 2);
  {
    var ct = (xe) => {
      var Oe = rm();
      let Ue;
      var Pe = f(Oe);
      rs(Pe, { name: "person" }), C(() => Ue = Ke(Oe, 1, "corner svelte-cmxzsd", null, Ue, { away: e(Ye), beside: U() })), J("click", Oe, () => Y()()), w(xe, Oe);
    };
    K(De, (xe) => {
      Y() && !m() && xe(ct);
    });
  }
  var yt = v(De, 2);
  {
    var He = (xe) => {
      var Oe = sm();
      let Ue;
      var Pe = f(Oe);
      rs(Pe, { name: "keep" }), C(() => {
        Ue = Ke(Oe, 1, "corner svelte-cmxzsd", null, Ue, { away: e(Ye) }), he(Oe, "aria-expanded", e(de) === "keep");
      }), J("click", Oe, (rt) => wt("keep", rt)), w(xe, Oe);
    };
    K(yt, (xe) => {
      U() && !m() && xe(He);
    });
  }
  var Ce = v(yt, 2);
  {
    var ut = (xe) => {
      var Oe = om();
      let Ue;
      var Pe = f(Oe);
      rs(Pe, { name: "out" }), C(() => {
        Ue = Ke(Oe, 1, "out svelte-cmxzsd", null, Ue, { open: e(Ye) }), he(Oe, "aria-expanded", e(Ye));
      }), J("click", Oe, Ve), w(xe, Oe);
    };
    K(Ce, (xe) => {
      _e() && !m() && xe(ut);
    });
  }
  var gt = v(Ce, 2);
  {
    var St = (xe) => {
      var Oe = im();
      Et(Oe, 21, () => e(we), (Ue) => Ue.dimension + " " + Ue.value, (Ue, Pe) => {
        var rt = lm(), it = f(rt), et = f(it);
        C(() => {
          he(rt, "aria-label", `Remove ${e(Pe).title ?? ""}: ${e(Pe).label ?? ""}`), L(et, e(Pe).label);
        }), J("click", rt, () => ot(e(Pe))), w(Ue, rt);
      }), w(xe, Oe);
    };
    K(gt, (xe) => {
      e(we).length && !m() && xe(St);
    });
  }
  Un(Fe, (xe) => _(ue, xe), () => e(ue));
  var ft = v(Fe, 2);
  let V;
  var be = f(ft);
  {
    var Be = (xe) => {
      var Oe = gm(), Ue = Ze(Oe);
      gs(Ue, () => "close", () => "Stop selecting", () => () => B()(!1));
      var Pe = v(Ue, 2), rt = f(Pe);
      {
        var it = (Dt) => {
          var xt = um(), zt = Ze(xt), Ht = f(zt), qt = v(zt, 2);
          {
            var xn = (kn) => {
              var Zn = cm(), In = f(Zn);
              C((Vt) => L(In, Vt), [() => tt(b().stacks, "stack")]), w(kn, Zn);
            };
            K(qt, (kn) => {
              b().stacks && kn(xn);
            });
          }
          C((kn) => L(Ht, kn), [() => tt(b().photos, "photo")]), w(Dt, xt);
        }, et = (Dt) => {
          var xt = dm();
          w(Dt, xt);
        };
        K(rt, (Dt) => {
          b().photos ? Dt(it) : Dt(et, -1);
        });
      }
      var bt = v(Pe, 2);
      {
        var Bt = (Dt) => {
          var xt = vm(), zt = Ze(xt);
          {
            var Ht = (Vt) => {
              a(Vt, () => "who", () => "person", () => "Who is not in these photos");
            };
            K(zt, (Vt) => {
              le().all.length && Vt(Ht);
            });
          }
          var qt = v(zt, 2), xn = v(qt, 2);
          {
            var kn = (Vt) => {
              var Jt = fm();
              C(() => Jt.disabled = oe()), J("click", Jt, () => X()()), w(Vt, Jt);
            };
            K(xn, (Vt) => {
              X() && Vt(kn);
            });
          }
          var Zn = v(xn, 2);
          {
            var In = (Vt) => {
              var Jt = hm(), Sn = f(Jt);
              C(() => {
                Jt.disabled = oe(), L(Sn, ae() ? "Put back" : "Take out");
              }), J("click", Jt, () => j()()), w(Vt, Jt);
            };
            K(Zn, (Vt) => {
              j() && Vt(In);
            });
          }
          J("click", qt, () => W()()), w(Dt, xt);
        };
        K(bt, (Dt) => {
          b().photos && Dt(Bt);
        });
      }
      w(xe, Oe);
    }, $e = (xe) => {
      var Oe = pm(), Ue = Ze(Oe);
      gs(Ue, () => "close", () => "Back to all photos", () => () => E()());
      var Pe = v(Ue, 2);
      gs(Pe, () => "back", () => "Previous day", () => () => I()(m().previous), () => !m().previous);
      var rt = v(Pe, 2);
      gs(rt, () => "next", () => "Next day", () => () => I()(m().next), () => !m().next);
      var it = v(rt, 2);
      r(it), w(xe, Oe);
    }, mt = (xe) => {
      var Oe = mm(), Ue = Ze(Oe);
      a(Ue, () => "filters", () => "filter", () => "Filters", () => e(we).length);
      var Pe = v(Ue, 2);
      a(Pe, () => "sort", () => "sort", () => "Sort");
      var rt = v(Pe, 2);
      {
        var it = (Bt) => {
          a(Bt, () => "mix", () => "mix", () => "Style");
        };
        K(rt, (Bt) => {
          S() && Bt(it);
        });
      }
      var et = v(rt, 2);
      r(et);
      var bt = v(et, 2);
      gs(bt, () => "select", () => "Select", () => () => B()(!0)), w(xe, Oe);
    };
    K(be, (xe) => {
      e(Je) ? xe(Be) : m() ? xe($e, 1) : xe(mt, -1);
    });
  }
  Rn(ft, (xe) => Pn?.(xe));
  var _t = v(ft, 2);
  {
    var lt = (xe) => {
      Xr(xe, {
        label: "Filters",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = bm(), rt = Ze(Pe), it = v(f(rt), 2);
          {
            var et = (Dt) => {
              var xt = _m(), zt = Ze(xt), Ht = f(zt), qt = v(zt, 2);
              C((xn) => L(Ht, xn), [
                () => e(ge) === null ? "" : tt(e(ge), "photo")
              ]), J("click", qt, () => F()()), w(Dt, xt);
            };
            K(it, (Dt) => {
              e(we).length && Dt(et);
            });
          }
          var bt = v(rt, 2), Bt = f(bt);
          _d(Bt, {
            get dimensions() {
              return e(ve);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (xe) => {
      Xr(xe, {
        label: "Sort",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = km(), rt = v(Ze(Pe), 2), it = f(rt);
          Et(it, 21, () => e(Qe), (xt) => xt.name, (xt, zt) => {
            var Ht = wm();
            let qt;
            var xn = f(Ht), kn = f(xn);
            C(() => {
              qt = Ke(Ht, 1, "item svelte-cmxzsd", null, qt, { on: e(zt) === e(Me) }), he(Ht, "aria-checked", e(zt) === e(Me)), L(kn, e(zt).name);
            }), J("click", Ht, () => e(zt) !== e(Me) && k()(e(zt).ways[0].value)), w(xt, Ht);
          });
          var et = v(it, 2);
          {
            var bt = (xt) => {
              var zt = ym(), Ht = f(zt);
              bc(Ht, () => "Order", () => e(Me).ways, l, k), w(xt, zt);
            };
            K(et, (xt) => {
              e(Me) && xt(bt);
            });
          }
          var Bt = v(et, 2);
          {
            var Dt = (xt) => {
              var zt = xm(), Ht = v(f(zt), 2);
              bc(Ht, () => "Dates", () => xi, i, N), ya(3, zt, () => H1, () => ({ duration: 200 })), w(xt, zt);
            };
            K(Bt, (xt) => {
              i() !== null && xt(Dt);
            });
          }
          w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Le = (xe) => {
      Xr(xe, {
        label: "Style",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = Sm(), rt = f(Pe);
          yd(rt, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return O();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, ht = (xe) => {
      Xr(xe, {
        label: "Stacks",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = Mm(), rt = f(Pe);
          {
            let it = /* @__PURE__ */ q(() => s()?.stacking), et = /* @__PURE__ */ q(() => !h() && u() !== null && u() === d());
            xd(rt, {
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
                return e(et);
              },
              get onstack() {
                return A();
              }
            });
          }
          w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Nt = (xe) => {
      Xr(xe, {
        label: "Keep on this phone",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          var Pe = Em(), rt = v(Ze(Pe), 2);
          X1(rt, {
            get keeping() {
              return U();
            },
            get onkeep() {
              return te();
            },
            get onlook() {
              return Z();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (xe) => {
      Xr(xe, {
        label: "Who is not in these photos",
        get from() {
          return e(ke);
        },
        children: (Oe, Ue) => {
          kd(Oe, {
            get people() {
              return le().all;
            },
            get disabled() {
              return oe();
            },
            onnot: (Pe) => {
              _(de, ""), G()(Pe);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, kt = (xe) => {
      Xr(xe, {
        label: "Zoom",
        get from() {
          return e(ke);
        },
        slim: !0,
        children: (Oe, Ue) => {
          J1(Oe, {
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
    K(_t, (xe) => {
      e(de) === "filters" ? xe(lt) : e(de) === "sort" ? xe(Tt, 1) : e(de) === "mix" && S() ? xe(Le, 2) : e(de) === "stacks" ? xe(ht, 3) : e(de) === "keep" && U() ? xe(Nt, 4) : e(de) === "who" && le().all.length ? xe(Rt, 5) : e(de) === "zoom" && xe(kt, 6);
    });
  }
  C(
    (xe, Oe) => {
      at = Ke(Fe, 1, "title svelte-cmxzsd", null, at, { three: Y() && U() && !m() }), he(vt, "aria-busy", h()), At = Ke(vt, 1, "svelte-cmxzsd", null, At, { loading: h() }), L(se, xe), L(Ae, Oe), V = Ke(ft, 1, "glass pill svelte-cmxzsd", null, V, { picking: e(Je) });
    },
    [
      () => m() ? vr(m().day, "short") : e(ge) === null ? "Photos" : tt(e(ge), "photo"),
      () => [
        m() ? e(ge) !== null && tt(e(ge), "photo") : e(Xe),
        e(Ee) > 0 && tt(e(Ee), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), w(n, Te), jt();
}
Wt(["click"]);
function Rm(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Ni = "index.json", Pm = /^pictures-(\d+|full)$/, Ii = () => navigator.storage.getDirectory();
async function zm() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Ii()).keys()
  ) {
    const a = Pm.exec(t)?.[1];
    a && n.push(jh(a));
  }
  return n;
}
async function Om(n, { create: t = !1 } = {}) {
  const a = await (await Ii()).getDirectoryHandle(`pictures-${_i(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Ni)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const Cm = async (n) => (await Ii()).removeEntry(`pictures-${_i(n)}`, { recursive: !0 });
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
const Lm = Od, wc = (n, t) => Od(n, Ni, JSON.stringify(t));
async function Nm(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Ni && t.add(a);
  return t;
}
async function Im(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const Cd = "photos.keep", Sl = "photos.keep.views", Dm = 4, Fm = 3e4, jm = 5 * 6e4, Bm = 3e3, Hm = 3e7, Zs = () => Math.max(0, Number(localStorage.getItem(Cd)) || 0), qm = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Js extends Error {
}
function Wm({ onState: n, onSaid: t, views: a }) {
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
      const { port1: B, port2: W } = new MessageChannel();
      B.onmessage = ({ data: X }) => E(X), g().postMessage({ ask: "check" }, [W]);
    });
  }
  async function x() {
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
    const W = Wh(await B.json());
    return u({ offers: Yh(W) }), W;
  }
  function p(E = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: B } = s;
    c = !1;
    const W = () => navigator.locks.request("keep", { signal: B }, () => k(B, E));
    return o = o.then(W).catch((X) => {
      if (B.aborted) return;
      const j = X instanceof zd;
      u({ state: j ? "full" : X instanceof Js ? "wifi" : "offline" }), !j && !(X instanceof Js) && (i = setTimeout(() => p(E), Fm));
    }), o;
  }
  async function k(E, B) {
    if (E.aborted) return;
    const W = Zs();
    u({ level: W });
    for (const U of await zm()) U > W && await Cm(U);
    if (h(), !W) return u({ state: "", done: 0, total: 0 });
    const X = await b(E), j = [];
    let ae = 0, le = 0;
    for (const { edge: U, bytes: te, photos: Z } of X) {
      if (U > W || !Z.length) continue;
      const { folder: de, packs: ke } = await Om(U, { create: !0 }), ie = await Nm(de), { good: ue, missing: ye } = qh(Z, ke.filter(({ name: Ee }) => ie.has(Ee)));
      for (const { name: Ee } of ue) ie.delete(Ee);
      await Im(de, ie), ue.length < ke.length && await wc(de, ue);
      const Ye = { folder: de, packs: ue }, ge = te / Z.length;
      le += te, ae += ge * (Z.length - ye.length);
      for (const Ee of Hh(ye, Bh(U))) j.push({ size: Ye, edge: U, list: Ee, each: ge });
    }
    if (h(), E.aborted) return;
    const G = le - ae, oe = new Set(j.map(({ size: U }) => U));
    let _e = performance.now();
    if (u({ done: ae, total: le, state: j.length ? "working" : "kept" }), d()) {
      if (j.length) throw new Js();
      c = A(B);
      return;
    }
    const Y = G > Hm ? await F() : null;
    try {
      await z(E, B);
      const U = new AbortController(), te = AbortSignal.any([E, U.signal]), Z = async () => {
        for (let ie; !te.aborted && (ie = j.shift()); ) {
          if (d()) throw new Js();
          if (Zs() !== W) return void p();
          await O(ie, te), ae += ie.each * ie.list.length, te.aborted || u({ done: ae }), !(performance.now() - _e < Bm) && (_e = performance.now(), await S(ie.size));
        }
      };
      let de = null;
      const ke = (ie) => {
        de ??= ie, U.abort();
      };
      await Promise.all(Array.from({ length: Dm }, () => Z().catch(ke)));
      for (const ie of oe) await S(ie).catch(() => {
      });
      if (de) throw de;
    } finally {
      Y?.release().catch(() => {
      });
    }
    E.aborted || u({ state: "kept", done: le });
  }
  async function S({ folder: E, packs: B }) {
    await wc(E, B), h();
  }
  let R = 0;
  async function O({ edge: E, size: B, list: W }, X) {
    const j = await fetch(`/many/${_i(E)}/${W.join(",")}`, { signal: X });
    if (!j.ok) throw new Error(`/many ${j.status}`);
    const ae = new Uint8Array(await j.arrayBuffer()), le = Rm(ae);
    if (le.length !== W.length) throw new Error("/many was cut short");
    const G = le.flatMap((_e, Y) => _e ? [{ s: W[Y], bytes: ae.subarray(..._e) }] : []);
    if (!G.length || X.aborted) return;
    const oe = `${Date.now().toString(36)}-${R++}`;
    await Lm(B.folder, oe, new Blob(G.map(({ bytes: _e }) => _e))), B.packs.push({ name: oe, ids: G.map(({ s: _e }) => _e), sizes: G.map(({ bytes: _e }) => _e.length) });
  }
  const N = (E) => `${E} ${JSON.stringify(a().map((B) => B(null)))}`, A = (E) => !!E && localStorage.getItem(Sl) !== N(E);
  async function z(E, B) {
    if (!A(B)) return;
    const W = N(B);
    for (const X of a())
      for (let j = null; ; ) {
        if (d()) throw new Js();
        const ae = await fetch(X(j), { signal: E, priority: "low", headers: { [Dh]: "1" } });
        if (!ae.ok) throw new Error(`the lists ${ae.status}`);
        if (j = (await ae.json()).next, !j) break;
      }
    localStorage.setItem(Sl, W);
  }
  async function F() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const I = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > jm) && x();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(E) {
      u({}), navigator.serviceWorker.addEventListener("message", ({ data: B }) => B.news ? x() : t(B)), document.addEventListener("visibilitychange", I), window.addEventListener("online", I), navigator.connection?.addEventListener?.("change", I), E && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, g() || await new Promise((B) => navigator.serviceWorker.addEventListener("controllerchange", B, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : b().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(E) {
      return localStorage.setItem(Cd, String(E)), localStorage.removeItem(Sl), E && navigator.storage?.persist?.(), u({ level: E, state: E ? "working" : "" }), g() && E ? x() : p();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), Zs() > 0 && !!g();
    }
  };
}
const Ym = [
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
], yc = "That photo is no longer in the library.", xc = "The file for that photo is not where it should be.", Um = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": yc,
  "/api/reveal 404": yc,
  "/api/reveal 403": xc,
  "/api/reveal 409": xc
};
function Km(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Ym.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Um[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Gm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Xm(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = Gm } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = Vm(n), h = n.clientWidth / a.width / g, m = n.clientHeight / a.height / g, x = t.left + t.width * u, b = t.top + t.height * d, p = a.left + a.width * u, k = a.top + a.height * d, S = (x - p) * h, R = (b - k) * m, O = t.width / a.width, N = t.height / a.height;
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
function Vm(n) {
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
const Zm = 0.92;
async function Jm(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * Zm : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Qm = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, $m = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, e0 = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var t0 = /* @__PURE__ */ Vn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), n0 = /* @__PURE__ */ Vn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), a0 = /* @__PURE__ */ Vn('<path d="M9 5.6v4M9 12.1v.1"></path>'), r0 = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), s0 = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), o0 = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function l0(n, t) {
  Ft(t, !0);
  let a = re(t, "state", 3, null), r = re(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = re(t, "pixels", 3, 0), o = re(t, "shown", 3, !1), l = re(t, "corner", 19, () => ({ x: 0, y: 0 })), i = re(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ q(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ q(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = o0();
  let h;
  var m = f(g);
  let x;
  var b = f(m);
  {
    var p = (k) => {
      var S = s0(), R = Ze(S);
      let O;
      var N = v(f(R));
      {
        var A = (ae) => {
          var le = t0();
          he(le, "stroke-dasharray", c);
          let G;
          C(() => G = Xt(le, "", G, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), w(ae, le);
        };
        K(N, (ae) => {
          a() !== "failed" && ae(A);
        });
      }
      var z = v(N);
      {
        var F = (ae) => {
          var le = n0();
          w(ae, le);
        };
        K(z, (ae) => {
          e(u) && ae(F);
        });
      }
      var I = v(z);
      {
        var E = (ae) => {
          var le = a0();
          w(ae, le);
        };
        K(I, (ae) => {
          a() === "failed" && ae(E);
        });
      }
      var B = v(R, 2), W = f(B), X = v(B, 2);
      {
        var j = (ae) => {
          var le = r0(), G = f(le);
          C((oe) => L(G, oe), [() => $m(s())]), w(ae, le);
        };
        K(X, (ae) => {
          a() === "full" && ae(j);
        });
      }
      C(() => {
        O = Ke(R, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), L(W, e(d));
      }), w(k, S);
    };
    K(b, (k) => {
      o() && k(p);
    });
  }
  Rn(m, (k) => Pn?.(k)), C(() => {
    h = Xt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ke(m, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), w(n, g), jt();
}
function i0(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function c0(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function u0(n) {
  return { action: "remove", photos: [n.s] };
}
function d0(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function f0(n) {
  return n?.endsWith("-alone") ?? !1;
}
const h0 = 25;
function kc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = ul(o) * a;
    s + On + l > t && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function Sc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(ul)));
  const o = (d) => {
    const g = kc(n, t, d).length;
    return g * d + On * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < h0 && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = kc(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + On * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((m) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + g * (r + On)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return h += m + On, x;
    });
  });
}
function Mc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function v0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Jr = { scale: 1, x: 0, y: 0 }, g0 = 8, p0 = 2, m0 = 2e-3, _0 = 0.01, b0 = 33, w0 = (n, t, a) => Math.max(g0, p0 * t / (Math.max(n.w, n.h, 1) * a)), y0 = 2.5, x0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? b0 : 1) * (a && Math.abs(n) < 50 ? _0 : m0));
function Ec(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function so(n, t, a, r, s) {
  return n.scale <= 1 ? Jr : {
    scale: n.scale,
    x: Ec(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Ec(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function k0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return so({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const S0 = 8, M0 = 300, E0 = 40, T0 = 60;
function A0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, p] = [...s.values()];
    return p ? { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2, gap: Math.max(1, Math.hypot(b.x - p.x, b.y - p.y)) } : b && { ...b, gap: 0 };
  }
  function g({ pointerId: b, clientX: p, clientY: k, timeStamp: S }) {
    s.set(b, { x: p, y: k }), i = s.size > 1, l = { x: p, y: k }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: p, clientY: k, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: p, y: k }), !i) {
      if (Math.hypot(p - l.x, k - l.y) < S0) return;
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
  function m({ pointerId: b, clientX: p, clientY: k, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < T0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const R = u !== null && S - u.at < M0 && Math.hypot(p - u.x, k - u.y) < E0;
    u = R ? null : { x: p, y: k, at: S }, r({ x: p, y: k }, R);
  }
  function x({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: m, cancel: x, moved: () => i };
}
const Ml = (n) => {
  var t = R0();
  w(n, t);
};
var R0 = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), P0 = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), z0 = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), O0 = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), C0 = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), L0 = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), N0 = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), I0 = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), D0 = /* @__PURE__ */ M("<div><!> <!></div>"), F0 = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), j0 = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), B0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), H0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), q0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), W0 = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), Y0 = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function U0(n, t) {
  Ft(t, !0);
  const a = (ee, ze = $t, qe = $t, Mt = $t) => {
    var It = z0(), Kt = Ze(It), dn = v(Kt, 2);
    let Dn;
    var ar = v(dn, 2);
    {
      var Kr = (ca) => {
        var hn = P0();
        C(() => he(hn, "src", e(Je))), Lt("load", hn, (yn) => {
          const Fn = (
            /** @type {HTMLImageElement} */
            yn.currentTarget
          );
          Fn.classList.add("loaded"), _(ge, Math.max(Fn.naturalWidth, Fn.naturalHeight), !0), _(we, Qm(Fn.naturalWidth, Fn.naturalHeight, nd));
        }), Lt("error", hn, Be), w(ca, hn);
      };
      K(ar, (ca) => {
        ze().id === e(ve) && e(Je) && e(tt) === e(ve) && ca(Kr);
      });
    }
    C(
      (ca, hn, yn) => {
        he(Kt, "src", ca), he(Kt, "decoding", gn && !Mt() ? "async" : "sync"), he(dn, "src", hn), he(dn, "decoding", e(Y) >= 0 ? "sync" : "async"), Dn = Ke(dn, 1, "svelte-5g1i2z", null, Dn, yn);
      },
      [
        () => ys(ze().s),
        () => Yo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(ae).has(ze().id) })
      ]
    ), Lt("load", dn, () => _(ae, new Set(e(ae)).add(ze().id), !0)), w(ee, It);
  };
  let r = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), u = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), g = re(t, "fixing", 3, !1), h = re(t, "still", 3, !1), m = re(t, "back", 3, !1), x = re(t, "forward", 3, !1), b = re(t, "onstep", 3, () => {
  }), p = re(t, "onreveal", 3, null), k = re(t, "ontakeout", 3, null), S = re(t, "seeingOut", 3, !1), R = re(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ Q(Gt(document.documentElement.clientWidth)), N = /* @__PURE__ */ Q(Gt(document.documentElement.clientHeight));
  const A = 84, z = 44, F = /* @__PURE__ */ q(() => e(O) < 640), I = /* @__PURE__ */ q(() => e(F) ? 64 : 28), E = /* @__PURE__ */ q(() => e(F) ? 12 : 72), B = /* @__PURE__ */ q(() => r().length > 1), W = /* @__PURE__ */ q(() => e(B) ? `${r().length} photos in this stack` : "One photo"), X = /* @__PURE__ */ q(() => r().findIndex((ee) => ee.id === s()));
  let j = /* @__PURE__ */ Q(null), ae = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set()));
  const le = /* @__PURE__ */ q(() => Math.max(0, e(O) - e(E) * 2)), G = /* @__PURE__ */ q(() => Math.max(0, e(N) - e(I) - A)), oe = /* @__PURE__ */ q(() => Sc(r(), e(le), e(G)));
  let _e = /* @__PURE__ */ Q(null);
  const Y = /* @__PURE__ */ q(() => v0(r(), e(_e))), U = /* @__PURE__ */ q(() => e(oe).map((ee, ze) => ze === e(Y) ? Sc([r()[ze]], e(le), e(G))[0] : ee)), te = /* @__PURE__ */ q(() => e(Y) >= 0 ? `${e(Y) + 1} of ${r().length}` : `${r().length} photos`), Z = /* @__PURE__ */ q(() => r()[e(Y) >= 0 ? e(Y) : Math.max(0, e(X))]), de = 200, ke = 500, ie = /* @__PURE__ */ q(() => e(B) ? e(Y) : 0);
  let ue = /* @__PURE__ */ Q(Jr), ye = /* @__PURE__ */ Q(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ye = /* @__PURE__ */ Q(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), ge = /* @__PURE__ */ Q(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Ee = /* @__PURE__ */ Q(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ve = /* @__PURE__ */ Q(null), we = /* @__PURE__ */ Q(
    { state: null }
    // what has become of that one, for `Detail`
  ), Je = /* @__PURE__ */ Q(null), tt = /* @__PURE__ */ Q(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ge = /* @__PURE__ */ q(() => ({ w: e(O), h: e(N) })), Ne = (ee) => ({
    ...e(U)[ee],
    x: e(U)[ee].x + e(E),
    y: e(U)[ee].y + e(I)
  });
  function Qe(ee) {
    e(ie) < 0 || e(qt) || (ee.preventDefault(), !e(Ee) && (Ue(), zt(), Me(x0(ee), { x: ee.clientX, y: ee.clientY })));
  }
  function Me(ee, ze) {
    const qe = Ne(e(ie)), Mt = w0(qe, e(Ce) === e(ve) ? e(ge) : 0, devicePixelRatio);
    _(ue, k0(e(ue), ee, ze, qe, e(Ge), Mt)), e(Ce) === e(ve) && e(we).state === "failed" && performance.now() - be > ft && fi(V);
  }
  const Xe = 300, ot = 300;
  let wt = 1, Ie = null, Ve = !1, fe = 0, me = 0, Te = 0, Fe = !1, at = !1, vt = /* @__PURE__ */ Q(
    !1
    // a double tap's change of size is seen to happen
  );
  const At = A0({
    onpinch(ee, ze, qe, Mt) {
      if (e(qt) || e(ye) > 1.01) return;
      if (e(ie) >= 0) {
        const dn = Ne(e(ie)), Dn = Ie && {
          x: dn.x + dn.w / 2 + e(ue).x + Ie.x * dn.w * e(ue).scale,
          y: dn.y + dn.h / 2 + e(ue).y + Ie.y * dn.h * e(ue).scale
        };
        Me(ee, Dn ?? ze), _(ue, so(e(ue), qe, Mt, dn, e(Ge)));
        return;
      }
      if (wt *= ee, wt < 1.06) return;
      const It = ut(ze), Kt = Ne(It);
      Ie = {
        x: (ze.x - Kt.x) / Kt.w - 0.5,
        y: (ze.y - Kt.y) / Kt.h - 0.5
      }, it(It, !1);
    },
    onpan(ee, ze) {
      e(ie) >= 0 && e(ye) <= 1.01 && _(ue, so(e(ue), ee, ze, Ne(e(ie)), e(Ge)));
    },
    onthrow(ee, ze) {
      if (e(ie) < 0 || e(ue).scale <= 1 || Nt()) return;
      let qe = performance.now();
      const Mt = (It) => {
        const Kt = Math.min(Math.max(It - qe, 0), 32);
        if (qe = It, Te = 0, e(ie) < 0 || e(qt)) return;
        const dn = e(ue);
        if (_(ue, so(e(ue), ee * Kt, ze * Kt, Ne(e(ie)), e(Ge))), Kt && e(
          ue
          // at its edge
        ).x === dn.x && e(ue).y === dn.y) return;
        const Dn = Math.exp(-Kt / ot);
        [ee, ze] = [ee * Dn, ze * Dn], Math.hypot(ee, ze) > 0.03 && (Te = requestAnimationFrame(Mt));
      };
      Te = requestAnimationFrame(Mt);
    },
    ontap(ee, ze) {
      if (Ve) return Jt();
      !ze || e(ie) < 0 || e(qt) || e(ye) > 1.01 || (fe = performance.now() + Xe, Ue(), _(vt, !Nt()), e(ue).scale > 1 ? _(ue, Jr) : Me(y0, ee));
    }
  });
  function se() {
    cancelAnimationFrame(Te), Te = 0, clearTimeout(me);
  }
  function $(ee) {
    ee.target.closest(".lane, .actions, .tools") || (Fe = Te !== 0, se(), _(vt, !1), wt = 1, Ie = null, Ve = !ee.target.closest(".frame"), At.down(ee));
  }
  function Ae(ee) {
    if (ee.pointerType !== "touch") return He();
    At.up(ee), (At.moved() || Fe) && (fe = performance.now() + Xe);
  }
  function De(ee, ze) {
    performance.now() < fe || (ee !== e(Y) ? it(ee, ze.detail === 0) : at && ze.detail !== 0 ? (clearTimeout(me), me = setTimeout(() => e(Y) >= 0 && !e(qt) && et(), Xe)) : et());
  }
  function ct(ee) {
    e(ue).scale <= 1 || _(Ee, { x: ee.clientX, y: ee.clientY, gone: !1 }, !0);
  }
  function yt(ee) {
    if (!e(Ee)) return;
    const [ze, qe] = [ee.clientX - e(Ee).x, ee.clientY - e(Ee).y];
    !e(Ee).gone && Math.hypot(ze, qe) < 4 || (_(ue, so(e(ue), ze, qe, Ne(e(ie)), e(Ge))), _(Ee, { x: ee.clientX, y: ee.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(Ee)?.gone) {
      const ee = (ze) => ze.stopPropagation();
      window.addEventListener("click", ee, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ee, { capture: !0 }));
    }
    _(Ee, null);
  }
  const Ce = /* @__PURE__ */ q(() => r()[e(ie)]?.id);
  Pt(() => {
    e(Ce), _(ue, Jr), _(Ee, null), _(vt, !1), se(), bn(() => e(we).state) === "loading" && _(ve, null);
  });
  function ut({ x: ee, y: ze }) {
    const qe = (Mt) => {
      const It = Ne(Mt);
      return Math.hypot(It.x + It.w / 2 - ee, It.y + It.h / 2 - ze);
    };
    return r().reduce((Mt, It, Kt) => qe(Kt) < qe(Mt) ? Kt : Mt, 0);
  }
  const gt = () => !gn || e0(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), St = /* @__PURE__ */ q(() => {
    const ee = e(ue).scale * e(ye);
    if (e(qt) || ee <= 1.01 && (e(ie) < 0 || !gt())) return null;
    const { x: ze, y: qe } = e(Ye), Mt = window.visualViewport, It = e(ie) < 0 ? ut({ x: ze + Mt.width / 2, y: qe + Mt.height / 2 }) : e(ie);
    return e(U)[It] && Kh(Math.max(e(U)[It].w, e(U)[It].h) * devicePixelRatio * ee) ? r()[It].id : null;
  });
  Pt(() => {
    const ee = e(St) ?? (e(ie) >= 0 && !e(qt) && gt() ? e(Ce) : null);
    if (!ee) return;
    const ze = setTimeout(() => _(ve, ee, !0), e(St) ? de : ke);
    return () => clearTimeout(ze);
  }), Pt(() => {
    e(St) && _(tt, e(St), !0);
  });
  const ft = 1e3;
  let V = /* @__PURE__ */ Q(0), be = 0;
  function Be() {
    be = performance.now(), _(we, { state: "failed" });
  }
  Pt(() => {
    e(V);
    const ee = e(ve), ze = bn(() => r().find((It) => It.id === ee)?.s);
    if (_(ge, 0), _(we, { state: null }), !ze) return;
    const qe = new AbortController();
    let Mt = null;
    return _(we, { state: "loading", share: null }), Jm(Gh(ze), (It) => !qe.signal.aborted && _(we, { state: "loading", share: It }), qe.signal).then((It) => {
      qe.signal.aborted || (It ? _(Je, Mt = URL.createObjectURL(It), !0) : _(we, { state: "most" }));
    }).catch(() => qe.signal.aborted || Be()), () => {
      qe.abort(), _(Je, null), Mt && URL.revokeObjectURL(Mt);
    };
  }), wn(() => {
    const ee = window.visualViewport, ze = () => {
      e(ye) !== ee.scale && zt(), _(ye, ee.scale, !0), _(Ye, { x: ee.offsetLeft, y: ee.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ee.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ee.removeEventListener(qe, ze);
    };
  });
  function $e(ee, ze, qe) {
    const Mt = ee.id === s() || qe === e(Y) ? o() : l().get(ee.id);
    return Mt ? Mc(
      {
        x: Mt.left - e(E),
        y: Mt.top - e(_t) - e(I),
        w: Mt.width,
        h: Mt.height
      },
      ze
    ) : null;
  }
  let mt = window.scrollY, _t = /* @__PURE__ */ Q(0);
  Pt(() => {
    o(), mt = window.scrollY;
  });
  let lt = /* @__PURE__ */ Q(null);
  const Tt = /* @__PURE__ */ q(() => e(Z)?.id);
  Pt(() => {
    const ee = e(Tt);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Mt = await i()(ee);
        ze && _(lt, Mt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Le = 220, ht = 110, Nt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Rt = /* @__PURE__ */ Q(null), kt = null, xe = 0;
  const Oe = (ee) => e(j)?.querySelectorAll(".frame")[ee];
  function Ue() {
    kt?.cancel(), kt = null, _(Rt, null);
  }
  async function Pe(ee, ze) {
    const qe = e(j).querySelector(".frames").getBoundingClientRect(), Mt = Oe(ee).getBoundingClientRect();
    if (Ue(), _(_e, ze, !0), Nt() || (_(Rt, r()[ee].id, !0), await Cr(), !e(
      j
      // closed meanwhile
    ))) return;
    const It = {
      x: Mt.left - qe.left,
      y: Mt.top - qe.top,
      w: Mt.width,
      h: Mt.height
    }, Kt = Oe(ee)?.animate({ transform: [Mc(It, e(U)[ee]) ?? "none", "none"] }, {
      duration: Le,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Kt) return Ue();
    kt = Kt, Kt.onfinish = () => kt === Kt && Ue();
  }
  let rt = !1;
  function it(ee, ze) {
    e(qt) || (rt = ze, Pe(ee, { id: r()[ee].id, at: ee }), e(j).focus({ preventScroll: !0 }));
  }
  async function et() {
    const ee = e(Y);
    _(ue, Jr), await Pe(ee, null), rt && e(j) && Oe(ee)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function bt(ee) {
    const ze = e(Y) + ee;
    ze < 0 || ze >= r().length || (Ue(), _(_e, { id: r()[ze].id, at: ze }, !0));
  }
  Pt(() => {
    e(Y), r().length < 2 && _(_e, null), Cr().then(() => {
      document.activeElement === document.body && e(j)?.focus({ preventScroll: !0 });
    });
  });
  const Bt = 1600;
  let Dt = /* @__PURE__ */ Q(!1), xt = 0;
  function zt() {
    _(Dt, !1), clearTimeout(xt), xt = setTimeout(() => _(Dt, !0), Bt);
  }
  const Ht = 220;
  let qt = /* @__PURE__ */ Q(!1), xn = 0;
  const kn = 2400, Zn = /* @__PURE__ */ q(() => e(we).state !== null && e(we).state !== "loading");
  let In = /* @__PURE__ */ Q(!1);
  Pt(() => {
    if (!e(Zn)) return;
    _(In, !0);
    const ee = setTimeout(() => _(In, !1), kn);
    return () => {
      clearTimeout(ee), _(In, !1);
    };
  });
  const Vt = /* @__PURE__ */ q(() => e(we).state !== null && e(ue).scale * e(ye) > 1.01 && !e(qt) && (e(ie) < 0 || e(Ce) === e(ve)) && (!e(Zn) || e(In) || !e(Dt)));
  function Jt() {
    e(qt) || (Ue(), _(ue, Jr), _(_t, window.scrollY - mt), _(qt, !0), xn = setTimeout(R(), Ht));
  }
  function Sn(ee, ze = !1) {
    if (e(qt)) return;
    if (e(Y) < 0) {
      b()(ee, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - xe < ht || (xe = qe, bt(ee));
  }
  function Ha(ee) {
    const ze = [...e(j).querySelectorAll("button:not(:disabled)")].filter((It) => It.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Mt = qe >= 0 || document.activeElement === e(j);
    (ee.shiftKey ? qe > 0 : Mt && qe < ze.length - 1) || (ee.preventDefault(), ze.at(ee.shiftKey ? -1 : 0)?.focus());
  }
  function un(ee) {
    if (!(ee.altKey || ee.ctrlKey || ee.metaKey)) {
      if (ee.key === "Tab") {
        Ha(ee);
        return;
      }
      if (ee.key === "Escape") {
        e(ue).scale > 1 ? _(ue, Jr) : e(Y) >= 0 && !e(qt) ? et() : Jt();
        return;
      }
      if ((ee.key === "Enter" || ee.key === " ") && ee.target === e(j)) {
        if (ee.preventDefault(), ee.repeat || !e(B)) return;
        e(Y) >= 0 ? et() : it(Math.max(0, e(X)), !1);
        return;
      }
      ee.key !== "ArrowLeft" && ee.key !== "ArrowRight" || (ee.preventDefault(), Sn(ee.key === "ArrowLeft" ? -1 : 1, ee.repeat));
    }
  }
  function en(ee) {
    if (!(ee.button !== 0 || !e(j).contains(ee.target))) {
      if (at = ee.pointerType === "touch", at) return $(ee);
      ee.target.closest(".frame.near") && ct(ee), ee.target.closest(".frame, .lane, .actions") || Jt();
    }
  }
  wn(() => vo(Jt)), Pt(() => e(Y) >= 0 ? vo(() => !e(qt) && et()) : void 0), wn(() => (e(j)?.focus(), zt(), () => {
    kt?.cancel(), se(), clearTimeout(xt), clearTimeout(xn);
  }));
  var tn = Y0();
  Lt("keydown", pn, un), Lt("pointerdown", pn, en), Lt("pointermove", pn, (ee) => (zt(), ee.pointerType === "touch" ? At.move(ee) : yt(ee))), Lt("pointerup", pn, Ae), Lt("pointercancel", pn, (ee) => (At.cancel(ee), He()));
  let ea, ta;
  var mn = f(tn);
  let oa, er;
  Et(mn, 31, r, (ee) => ee.id, (ee, ze, qe) => {
    var Mt = D0();
    let It, Kt;
    var dn = f(Mt);
    {
      var Dn = (hn) => {
        var yn = O0(), Fn = f(yn);
        a(Fn, () => e(ze), () => e(U)[e(qe)], () => e(qe) === e(X)), C(() => he(yn, "aria-label", e(qe) === e(Y) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(X) ? ", the cover" : ""}`)), J("click", yn, (rr) => De(e(qe), rr)), w(hn, yn);
      }, ar = (hn) => {
        var yn = C0(), Fn = f(yn);
        a(Fn, () => e(ze), () => e(U)[e(qe)], () => !0), w(hn, yn);
      };
      K(dn, (hn) => {
        e(B) ? hn(Dn) : hn(ar, -1);
      });
    }
    var Kr = v(dn, 2);
    {
      var ca = (hn) => {
        var yn = I0();
        let Fn;
        var rr = f(yn);
        {
          var Gr = (ka) => {
            var y = L0(), T = f(y);
            Ml(T), w(ka, y);
          }, Hs = (ka) => {
            var y = N0(), T = f(y);
            Ml(T), J("click", y, () => d()("cover", e(ze))), w(ka, y);
          };
          K(rr, (ka) => {
            e(qe) === e(X) ? ka(Gr) : ka(Hs, -1);
          });
        }
        var kr = v(rr, 2);
        C(() => Fn = Ke(yn, 1, "tools svelte-5g1i2z", null, Fn, {
          small: e(U)[e(qe)].w < 264,
          tiny: e(U)[e(qe)].w < 130
        })), J("click", kr, () => d()("remove", e(ze))), w(hn, yn);
      };
      K(Kr, (hn) => {
        e(B) && u() && hn(ca);
      });
    }
    C(
      (hn, yn) => {
        It = Ke(Mt, 1, "frame svelte-5g1i2z", null, It, hn), Kt = Xt(Mt, "", Kt, yn);
      },
      [
        () => ({
          cover: e(qe) === e(X),
          large: e(qe) === e(Y),
          top: e(ze).id === e(Rt),
          near: e(qe) === e(ie) && e(ue).scale > 1,
          eased: e(qe) === e(ie) && e(vt),
          held: e(qe) === e(ie) && e(Ee) !== null,
          flies: e(qe) === e(X) || l().has(e(ze).id) || e(qt) && e(qe) === e(Y)
        }),
        () => ({
          left: `${e(U)[e(qe)].x ?? ""}px`,
          top: `${e(U)[e(qe)].y ?? ""}px`,
          width: `${e(U)[e(qe)].w ?? ""}px`,
          height: `${e(U)[e(qe)].h ?? ""}px`,
          "--flight": $e(e(ze), e(U)[e(qe)], e(qe)),
          scale: e(qe) === e(ie) && e(ue).scale > 1 ? e(ue).scale : null,
          translate: e(qe) === e(ie) && e(ue).scale > 1 ? `${e(ue).x}px ${e(ue).y}px` : null
        })
      ]
    ), xh(Mt, () => Xm, () => ({ duration: e(Y) >= 0 || Nt() ? 0 : 220 })), w(ee, Mt);
  });
  var Kn = v(mn, 2);
  let je;
  var va = f(Kn);
  {
    var Ir = (ee) => {
      var ze = F0(), qe = f(ze);
      C(() => L(qe, e(te))), w(ee, ze);
    };
    K(va, (ee) => {
      e(B) && ee(Ir);
    });
  }
  var Dr = v(va, 2), wr = f(Dr), la = v(Dr, 2);
  {
    var Fr = (ee) => {
      var ze = j0(), qe = Ze(ze);
      let Mt;
      var It = f(qe);
      Ml(It);
      var Kt = v(It, 1, !0), dn = v(qe, 2), Dn = f(dn);
      C(() => {
        Mt = Ke(qe, 1, "crown svelte-5g1i2z", null, Mt, { on: e(Y) === e(X) }), he(qe, "aria-disabled", e(Y) === e(X)), L(Kt, e(Y) === e(X) ? "Cover" : "Make cover"), L(Dn, e(F) ? "Take out" : "Take out of stack");
      }), J("click", qe, () => e(Y) !== e(X) && d()("cover", e(Z))), J("click", dn, () => d()("remove", e(Z))), w(ee, ze);
    }, yr = (ee) => {
      var ze = B0(), qe = v(f(ze)), Mt = f(qe);
      C(
        (It) => {
          ze.disabled = !e(lt)?.day, L(Mt, It);
        },
        [() => e(lt)?.day ? pt(e(lt).count) : ""]
      ), J("click", ze, () => c()(s())), w(ee, ze);
    };
    K(la, (ee) => {
      e(Y) >= 0 && u() ? ee(Fr) : c() && ee(yr, 1);
    });
  }
  var tr = v(la, 2);
  {
    var fs = (ee) => {
      var ze = H0();
      C(() => he(ze, "title", e(B) && e(Y) < 0 ? "Show the cover in its folder" : null)), J("click", ze, () => p()(e(Z))), w(ee, ze);
    };
    K(tr, (ee) => {
      p() && !(e(F) && e(Y) >= 0) && ee(fs);
    });
  }
  var jr = v(tr, 2);
  {
    var Br = (ee) => {
      var ze = q0(), qe = f(ze);
      C(() => L(qe, S() ? "Put back" : "Take out")), J("click", ze, () => k()(e(Z))), w(ee, ze);
    };
    K(jr, (ee) => {
      k() && (!e(B) || e(Y) >= 0) && ee(Br);
    });
  }
  var nr = v(jr, 2);
  {
    var Hr = (ee) => {
      var ze = W0(), qe = f(ze);
      C(() => L(qe, e(B) ? "Reset stack" : "Put back in stack")), J("click", ze, () => d()("reset")), w(ee, ze);
    }, Bs = /* @__PURE__ */ q(() => e(Y) < 0 && u() && (e(B) || f0(u())));
    K(nr, (ee) => {
      e(Bs) && ee(Hr);
    });
  }
  Rn(Kn, (ee) => Pn?.(ee));
  var qr = v(Kn, 2);
  l0(qr, Lh(() => e(we), {
    get shown() {
      return e(Vt);
    },
    get corner() {
      return e(Ye);
    },
    get pinch() {
      return e(ye);
    }
  }));
  var qa = v(qr, 2);
  let xa, Wr;
  var ia = f(qa);
  Rn(ia, (ee) => Pn?.(ee));
  var xr = v(qa, 2);
  let Yr, Ur;
  var nn = f(xr);
  Rn(nn, (ee) => Pn?.(ee));
  var Ca = v(xr, 2);
  let Jn;
  var Wa = f(Ca);
  Rn(Wa, (ee) => Pn?.(ee)), Un(tn, (ee) => _(j, ee), () => e(j)), C(
    (ee) => {
      ea = Ke(tn, 1, "glass pane svelte-5g1i2z", null, ea, {
        resting: e(Dt),
        leaving: e(qt),
        still: h(),
        fixing: g()
      }), he(tn, "aria-label", e(W)), ta = Xt(tn, "", ta, {
        "--leave": "220ms",
        "touch-action": e(ye) > 1.01 ? "auto" : "none"
      }), oa = Ke(mn, 1, "frames svelte-5g1i2z", null, oa, { one: e(Y) >= 0, moving: e(Rt) !== null }), er = Xt(mn, "", er, { inset: `${e(I) ?? ""}px ${e(E) ?? ""}px 84px` }), je = Ke(Kn, 1, "glass actions svelte-5g1i2z", null, je, { narrow: e(F) }), L(wr, ee), xa = Ke(qa, 1, "lane svelte-5g1i2z", null, xa, { narrow: e(F) }), Wr = Xt(qa, "", Wr, {
        width: "44px",
        left: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), he(ia, "title", `${e(Y) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(ia, "aria-label", e(Y) >= 0 ? "Previous in this stack" : "Previous"), ia.disabled = e(Y) >= 0 ? e(Y) === 0 : !m(), Yr = Ke(xr, 1, "lane svelte-5g1i2z", null, Yr, { narrow: e(F) }), Ur = Xt(xr, "", Ur, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), he(nn, "title", `${e(Y) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(nn, "aria-label", e(Y) >= 0 ? "Next in this stack" : "Next"), nn.disabled = e(Y) >= 0 ? e(Y) === r().length - 1 : !x(), Jn = Xt(Ca, "", Jn, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), he(Wa, "title", e(Y) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? vr(e(lt).day, e(F) ? "short" : "long") : ""
    ]
  ), Lt("wheel", tn, Qe), J("click", ia, () => Sn(-1)), J("click", nn, () => Sn(1)), J("click", Wa, Jt), Lr(tn, "clientWidth", (ee) => _(O, ee)), Lr(tn, "clientHeight", (ee) => _(N, ee)), w(n, tn), jt();
}
Wt(["click"]);
var K0 = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), G0 = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), X0 = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), V0 = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Z0(n, t) {
  Ft(t, !0);
  let a = /* @__PURE__ */ Q(null), r = /* @__PURE__ */ Q(!1), s = /* @__PURE__ */ Q(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Zt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = V0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var m = K0(), x = f(m);
      C(() => L(x, e(s))), w(h, m);
    }, g = (h) => {
      var m = fa(), x = Ze(m);
      {
        var b = (k) => {
          var S = G0(), R = f(S);
          C(
            (O) => L(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), w(k, S);
        }, p = (k) => {
          var S = X0(), R = f(S), O = f(R), N = v(R, 2), A = f(N);
          C(
            (z) => {
              L(O, z), L(A, e(a).command);
            },
            [() => pt(e(a).worklist)]
          ), w(k, S);
        };
        K(x, (k) => {
          e(a).worklist === 0 ? k(b) : k(p, -1);
        });
      }
      w(h, m);
    };
    K(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  C(() => {
    i.disabled = e(r), L(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), w(n, l), jt();
}
Wt(["click"]);
var J0 = /* @__PURE__ */ M("<button> </button>"), Q0 = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), $0 = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), e_ = /* @__PURE__ */ Vn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), t_ = /* @__PURE__ */ Vn('<path d="m4 4 8 8M12 4l-8 8"></path>'), n_ = /* @__PURE__ */ Vn('<circle cx="8" cy="8"></circle>'), a_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), r_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), s_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), o_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function l_(n, t) {
  Ft(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(!1), o = /* @__PURE__ */ Q(null), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null);
  const c = /* @__PURE__ */ q(() => e(r)?.state === "running"), u = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((Z) => Z.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const Z = await Zt.rebuildStatus();
      _(r, Z, !0), _(o, null), Z.state === "done" && Z.started_at !== e(i) && (_(i, Z.started_at, !0), t.oncomplete?.());
    } catch (Z) {
      _(o, String(Z), !0);
    }
  }
  wn(() => {
    g();
  }), Pt(() => {
    if (!e(c)) return;
    const Z = setInterval(g, 700);
    return () => clearInterval(Z);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Zt.rebuild(), !0);
    } catch (Z) {
      _(o, String(Z), !0);
    }
  }
  var m = o_(), x = Ze(m), b = f(x), p = f(b), k = v(b, 2);
  {
    var S = (Z) => {
      var de = J0();
      let ke;
      var ie = f(de);
      C(() => {
        ke = Ke(de, 1, "link svelte-1xjbga", null, ke, { bad: e(r).state === "failed" }), L(ie, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", de, () => _(s, !0)), w(Z, de);
    };
    K(k, (Z) => {
      e(r) && e(r).state !== "idle" && Z(S);
    });
  }
  var R = v(x, 2), O = f(R), N = f(O), A = f(N), z = v(N, 2);
  {
    var F = (Z) => {
      var de = Q0(), ke = f(de);
      C(() => L(ke, e(o))), w(Z, de);
    };
    K(z, (Z) => {
      e(o) && Z(F);
    });
  }
  var I = v(z, 2), E = f(I);
  {
    var B = (Z) => {
      var de = fn();
      C(() => L(de, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), w(Z, de);
    }, W = (Z) => {
      var de = fn("The grid now matches your rules.");
      w(Z, de);
    }, X = (Z) => {
      var de = fn("This can take a few minutes. You can close this and it carries on.");
      w(Z, de);
    };
    K(E, (Z) => {
      e(r)?.state === "failed" ? Z(B) : e(r)?.state === "done" ? Z(W, 1) : e(c) && Z(X, 2);
    });
  }
  var j = v(I, 2);
  {
    var ae = (Z) => {
      var de = $0(), ke = f(de);
      C(() => L(ke, e(r).error)), w(Z, de);
    };
    K(j, (Z) => {
      e(r)?.state === "failed" && Z(ae);
    });
  }
  var le = v(j, 2);
  Et(le, 21, () => e(r)?.steps ?? [], Ia, (Z, de) => {
    var ke = r_(), ie = f(ke), ue = f(ie), ye = f(ue);
    {
      var Ye = (Xe) => {
        var ot = e_();
        w(Xe, ot);
      }, ge = (Xe) => {
        var ot = t_();
        w(Xe, ot);
      }, Ee = (Xe) => {
        var ot = n_();
        C(() => he(ot, "r", e(de).state === "running" ? 4 : 2)), w(Xe, ot);
      };
      K(ye, (Xe) => {
        e(de).state === "done" ? Xe(Ye) : e(de).state === "failed" ? Xe(ge, 1) : Xe(Ee, -1);
      });
    }
    var ve = v(ie, 2), we = f(ve), Je = v(we), tt = f(Je), Ge = v(ve, 2), Ne = f(Ge), Qe = v(Ge, 2);
    {
      var Me = (Xe) => {
        var ot = a_(), wt = v(f(ot), 2), Ie = f(wt);
        C(
          (Ve) => {
            ot.open = e(de).state === "failed", L(Ie, Ve);
          },
          [() => e(de).log.join(`
`)]
        ), w(Xe, ot);
      };
      K(Qe, (Xe) => {
        e(de).log.length && Xe(Me);
      });
    }
    C(() => {
      Ke(ke, 1, rl(e(de).state), "svelte-1xjbga"), L(we, a[e(de).name] ?? e(de).name), L(tt, `, ${e(de).state ?? ""}`), L(Ne, e(de).seconds === null ? "" : e(de).seconds + " s");
    }), w(Z, ke);
  });
  var G = v(le, 2);
  {
    var oe = (Z) => {
      var de = s_(), ke = v(f(de), 6), ie = f(ke);
      C(() => L(ie, `python -m photolib.restore_state ${e(u) ?? ""}`)), w(Z, de);
    };
    K(G, (Z) => {
      e(u) && Z(oe);
    });
  }
  var _e = v(G, 2), Y = f(_e), U = f(Y), te = v(Y, 2);
  ii(te), Un(R, (Z) => _(l, Z), () => e(l)), C(() => {
    b.disabled = e(c), L(p, e(c) ? "Applying…" : "Apply to grid"), L(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(U, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), J("click", b, h), Lt("close", R, () => _(s, !1)), J("click", R, (Z) => Z.target === e(l) && _(s, !1)), J("click", te, () => _(s, !1)), w(n, m), jt();
}
Wt(["click"]);
var i_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Tc = /* @__PURE__ */ M("<option> </option>"), c_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), u_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function d_(n, t) {
  Ft(t, !0);
  let a = re(t, "candidate", 3, null), r = re(t, "saving", 3, !1), s = re(t, "counts", 3, null), o = re(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, N = $n(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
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
  var p = fa(), k = Ze(p);
  {
    var S = (O) => {
      var N = i_(), A = f(N), z = f(A), F = v(A, 2);
      C((I) => L(z, `Showing ${I ?? ""}.`), [() => Go(a()).toLowerCase()]), J("click", F, function(...I) {
        t.onclear?.apply(this, I);
      }), w(O, N);
    }, R = (O) => {
      var N = u_(), A = f(N), z = f(A), F = f(z);
      F.value = F.__value = "exclude";
      var I = v(F);
      I.value = I.__value = "include";
      var E;
      Mo(z);
      var B = v(z, 2);
      Et(B, 21, () => l, Ia, (ge, Ee) => {
        var ve = Tc(), we = f(ve), Je = {};
        C(() => {
          L(we, c[e(Ee)]), Je !== (Je = e(Ee)) && (ve.value = (ve.__value = e(Ee)) ?? "");
        }), w(ge, ve);
      });
      var W;
      Mo(B);
      var X = v(B, 2);
      Et(X, 21, () => e(g), Ia, (ge, Ee) => {
        var ve = Tc(), we = f(ve), Je = {};
        C(() => {
          L(we, u[e(Ee)]), Je !== (Je = e(Ee)) && (ve.value = (ve.__value = e(Ee)) ?? "");
        }), w(ge, ve);
      });
      var j;
      Mo(X);
      var ae = v(X, 2);
      {
        var le = (ge) => {
          var Ee = c_();
          C(() => dr(Ee, a().value ?? "")), J("input", Ee, (ve) => b("value", ve.currentTarget.value)), w(ge, Ee);
        };
        K(ae, (ge) => {
          e(h) && ge(le);
        });
      }
      var G = v(ae, 2), oe = f(G);
      oe.value = oe.__value = "end";
      var _e = v(oe);
      _e.value = _e.__value = "0";
      var Y;
      Mo(G);
      var U = v(A, 2), te = f(U), Z = f(te), de = f(Z), ke = v(Z, 2), ie = f(ke), ue = v(te, 2), ye = f(ue), Ye = v(ue, 2);
      C(
        (ge, Ee, ve) => {
          E !== (E = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", to(z, a().decision ?? "exclude")), W !== (W = a().column) && (B.value = (B.__value = a().column) ?? "", to(B, a().column)), j !== (j = a().op) && (X.value = (X.__value = a().op) ?? "", to(X, a().op)), Y !== (Y = ge) && (G.value = (G.__value = ge) ?? "", to(G, ge)), L(de, e(x)), he(ke, "title", Ee), L(ie, ve), ue.disabled = r(), L(ye, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => tp(a()),
          () => Go(a())
        ]
      ), J("change", z, (ge) => b("decision", ge.currentTarget.value)), J("change", B, (ge) => b("column", ge.currentTarget.value)), J("change", X, (ge) => b("op", ge.currentTarget.value)), J("change", G, (ge) => b("at", ge.currentTarget.value)), J("click", ue, function(...ge) {
        t.onconfirm?.apply(this, ge);
      }), J("click", Ye, function(...ge) {
        t.onclear?.apply(this, ge);
      }), w(O, N);
    };
    K(k, (O) => {
      a() && t.screen.rule === !1 ? O(S) : a() && O(R, 1);
    });
  }
  w(n, p), jt();
}
Wt(["click", "change", "input"]);
var f_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), h_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), v_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), g_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function p_(n, t) {
  Ft(t, !0);
  let a = re(t, "rules", 19, () => []), r = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = g_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var p = f_(), k = f(p);
      C(() => L(k, a().length)), w(b, p);
    };
    K(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  Et(h, 19, a, (b) => b.id, (b, p, k) => {
    var S = h_(), R = f(S), O = f(R), N = v(R, 2), A = f(N), z = v(N, 2);
    let F;
    var I = f(z), E = v(z, 2), B = f(E), W = v(E, 2), X = f(W), j = v(X, 2), ae = v(j, 2);
    C(
      (le, G, oe) => {
        L(O, e(k) + 1), he(N, "title", e(p).predicate), L(A, le), F = Ke(z, 1, "dec svelte-aof9c2", null, F, { exclude: e(p).decision === "exclude" }), L(I, e(p).decision === "exclude" ? "Exclude" : "Keep"), L(B, `${G ?? ""} files · ${oe ?? ""}`), X.disabled = s() || e(k) === 0, he(X, "aria-label", `Move rule ${e(k) + 1} up`), j.disabled = s() || e(k) === a().length - 1, he(j, "aria-label", `Move rule ${e(k) + 1} down`), ae.disabled = s(), he(ae, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => Go(e(p).term),
        () => pt(e(p).paths),
        () => $n(e(p).bytes)
      ]
    ), J("click", X, () => t.onmove(e(p), e(k) - 1)), J("click", j, () => t.onmove(e(p), e(k) + 1)), J("click", ae, () => t.ondelete(e(p))), w(b, S);
  });
  var m = v(h, 2);
  {
    var x = (b) => {
      var p = v_(), k = v(f(p), 6), S = f(k);
      C((R, O) => L(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => pt(r().paths),
        () => $n(r().bytes)
      ]), w(b, p);
    };
    K(m, (b) => {
      r() && b(x);
    });
  }
  C(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), w(n, o), jt();
}
Wt(["click"]);
function Zo(n) {
  return n.k ?? n.s;
}
function ps(n) {
  const t = n.m ?? [n];
  return {
    key: Zo(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function m_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || __(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function __(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Ac(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function El(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function b_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function w_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Ld(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Ld(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function y_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return w_(n) + `
` + a;
}
function x_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Wn(n[u.from]) !== Wn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, m = null, x = !1, b = js) {
      (!(d === r && g === s && m === o && x === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = m, l = x, i = b), n = u, !(r <= 0) && (a = Io(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Gn(t, u, u);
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
      const d = Gn(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => k_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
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
function k_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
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
  const x = (k) => Math.max(k.x - m, m - k.x - k.w, 0);
  return { at: gr(n[g], t, a, r).reduce(
    (k, S) => x(S) < x(k) ? S : k
  ).index, goal: m };
  function p(k) {
    return Gn(n, k, k)[0];
  }
}
function S_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: p }, k) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: p, end: Math.max(p, Math.min(t, n[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let m = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const p = { year: b.year, y: m, tall: u + (b === g ? 12 * c : 0), slots: Array(12).fill(null) }, k = b === g ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const R = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      p.slots[O] = { ...S, y: m + c + O * k, tall: k };
    }
    return m += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function Tl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var M_ = /* @__PURE__ */ M("<b> </b>"), E_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), T_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function A_(n, t) {
  Ft(t, !0);
  let a = re(t, "months", 19, () => []), r = re(t, "hidden", 3, !1);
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
  const g = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ q(() => S_(a(), e(g), e(l), e(d))), m = /* @__PURE__ */ q(() => e(h).rungs), x = /* @__PURE__ */ q(() => e(i) === null || !e(m).length ? null : Tl(e(h), e(i))), b = /* @__PURE__ */ q(() => {
    const B = Array.from({ length: 12 }, (W, X) => ev(`2001-${String(X + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? B.reverse() : B;
  });
  Pt(() => {
    const B = e(o)?.slice(0, 4);
    if (e(c) || !B) return;
    const W = setTimeout(() => _(d, B, !0), s);
    return () => clearTimeout(W);
  });
  let p = null;
  Pt(() => {
    r() || !a().length || (p = null, bn(S));
  });
  function k({ day: B, top: W }) {
    window.scrollTo(0, W), p = { day: B, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const B = p ? p.day : t.dayAt(window.scrollY);
    B !== void 0 && B?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, B, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), wn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (B) => Math.max(0, Math.min(e(l), B.clientY - B.currentTarget.getBoundingClientRect().top));
  function O(B) {
    B.button !== 0 || !e(m).length || (B.preventDefault(), B.currentTarget.setPointerCapture(B.pointerId), _(c, !0), _(i, R(B), !0), k(Tl(e(h), e(i))));
  }
  function N(B) {
    const W = e(i);
    _(i, R(B), !0), e(c) && e(i) !== W && k(Tl(e(h), e(i)));
  }
  function A(B) {
    _(c, !1), _(i, null), B.pointerType !== "mouse" && _(u, !1);
  }
  function z() {
    e(c) || (_(u, !1), _(i, null));
  }
  var F = T_();
  let I, E;
  Et(F, 21, () => a().length > 1 ? e(m) : [], (B) => B.year, (B, W) => {
    const X = /* @__PURE__ */ q(() => e(o)?.startsWith(e(W).year));
    var j = E_();
    let ae, le;
    var G = f(j);
    let oe;
    var _e = f(G), Y = v(G, 2);
    Et(Y, 17, () => e(W).slots, Ia, (U, te, Z) => {
      var de = M_();
      let ke;
      Xt(de, "", {}, { "--slot": Z + 1 });
      var ie = f(de);
      C(
        (ue) => {
          ke = Ke(de, 1, "svelte-13u5rpl", null, ke, ue), L(ie, e(te) ? e(b)[Z] : "");
        },
        [
          () => ({
            none: !e(te),
            here: e(X) && e(te)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(te) && e(te).day === e(x)?.day
          })
        ]
      ), w(U, de);
    }), C(
      (U, te) => {
        ae = Ke(j, 1, "rung svelte-13u5rpl", null, ae, { open: e(h).named && e(W).year === e(d) }), le = Xt(j, "", le, { "--y": `${e(W).y ?? ""}px` }), oe = Ke(G, 1, "svelte-13u5rpl", null, oe, U), L(_e, te);
      },
      [
        () => ({
          here: e(X),
          aim: e(x)?.day.startsWith(e(W).year)
        }),
        () => e(W).year.slice(2)
      ]
    ), w(B, j);
  }), C(() => {
    I = Ke(F, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), he(F, "hidden", r()), E = Xt(F, "", E, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Lt("pointerenter", F, () => _(u, !0)), J("pointerdown", F, O), J("pointermove", F, N), J("pointerup", F, A), Lt("pointercancel", F, A), Lt("pointerleave", F, z), Lr(F, "clientHeight", (B) => _(l, B)), w(n, F), jt();
}
Wt(["pointerdown", "pointermove", "pointerup"]);
const ts = 640, R_ = ts * ts / 2, lr = 32, Rc = 24, Pc = 8, P_ = 3, z_ = 15e3, O_ = 2, C_ = 4, L_ = 80;
function N_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), b = 0, p = 0, k = 0, S = 0, R = !1, O = !1;
  function N(W) {
    if (!O) {
      g = W.slice(0, lr * (R ? s.length : Rc)), h = new Set(g);
      for (let X = g.length - 1; X >= 0; X--) {
        const j = o.get(g[X]);
        j !== void 0 && (o.delete(g[X]), o.set(g[X], j));
      }
      A();
    }
  }
  function A() {
    const W = performance.now();
    for (; !O && k < P_ && u.length < Pc * 2; ) {
      const X = [];
      for (const j of g)
        if (!(o.has(j) || i.has(j) || W - (c.get(j) ?? -1 / 0) < z_) && X.push(j) === Pc)
          break;
      if (!X.length) return;
      for (const j of X) i.add(j);
      z(X);
    }
  }
  async function z(W) {
    k++;
    try {
      const X = await fetch("/g?l=" + W.join("."));
      if (!X.ok) throw new Error(String(X.status));
      const j = new Uint8Array(await X.arrayBuffer());
      let ae = W.length;
      W.forEach((le, G) => {
        if (j[G] !== 1) {
          c.set(le, performance.now()), i.delete(le);
          return;
        }
        u.push({ hash: le, data: j.subarray(ae, ae += R_) });
      });
    } catch {
      for (const X of W)
        c.set(X, performance.now()), i.delete(X);
    }
    k--, !O && (u.length && !S && (S = requestAnimationFrame(E)), A());
  }
  function F() {
    for (; !R; ) I();
    if (l.length) return l.pop();
    for (const [W, X] of o)
      if (!(h.has(W) || m.has(W)))
        return o.delete(W), X;
    return null;
  }
  function I() {
    const W = n.createTexture();
    if (n.bindTexture(r, W), n.texStorage3D(r, 1, t, ts, ts, lr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(W), R = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const X = s.push(W) * lr - lr;
    for (let j = lr - 1; j >= 0; j--) l.push(X + j);
    R = s.length === Rc;
  }
  function E() {
    if (S = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const W = performance.now() + 2;
    for (; u.length && d.length < C_ && performance.now() < W; ) {
      for (let X = 0; X < O_ && u.length; ) {
        const { hash: j, data: ae } = u.shift();
        if (i.delete(j), !h.has(j)) continue;
        const le = F();
        if (le === null) {
          c.set(j, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(le / lr)]), n.compressedTexSubImage3D(r, 0, 0, 0, le % lr, ts, ts, 1, t, ae), o.set(j, le), x.add(j), X++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(E)), x.size && !p && (p = setTimeout(B, Math.max(0, b + L_ - performance.now()))), A();
  }
  function B() {
    p = 0, b = performance.now();
    const W = x;
    x = /* @__PURE__ */ new Set(), a(W);
  }
  return {
    SIDE: ts,
    want: N,
    /** Where a photograph's is, or null. */
    find(W) {
      const X = o.get(W);
      return X === void 0 ? null : { texture: s[Math.floor(X / lr)], layer: X % lr };
    },
    /** These stay where they are until something else is pinned. */
    pin(W) {
      m = W;
    },
    stop() {
      O = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Er = 256, zc = Er * Er / 2, I_ = 0.9, ms = 256, D_ = 128, F_ = 64, Oc = 2, j_ = 2, B_ = 5e3, H_ = 8, q_ = 16, W_ = 4, Y_ = 5, Cc = 1, Lc = [4, 4, 4, 4, 3, 2], Al = 21, Di = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, U_ = 12, K_ = `#version 300 es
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
}`, G_ = `#version 300 es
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
function ti(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Nc(n, t, { x: a, y: r, w: s, h: o }) {
  return Oi(n, t, s, o).map(({ rest: l }) => {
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
const ni = (n) => n > Er * I_;
function X_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Cc) : t * Cc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function V_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, K_], [n.FRAGMENT_SHADER, G_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function Z_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? V_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let m = 0, x = !1, b = !1;
  r.useProgram(o);
  const p = (Ie) => r.getUniformLocation(o, Ie), k = p("size"), S = p("from"), R = p("to"), O = p("turn"), N = p("spread"), A = p("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of Lc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const F = N_(r, l, (Ie) => {
    for (const Ve of Ie) ye.has(Ve) && (ge = !0);
    ge && t.arrived();
  }), I = [];
  let E = 0, B = !1, W = 0, X = 0;
  function j() {
    for (; !b && !x && !B && E < Oc && E + I.length < Oc + j_; ) {
      const Ie = t.next(F_);
      if (!Ie.length) break;
      for (const Ve of Ie) d.add(Ve);
      le(Ie);
    }
    b || E || I.length || (g.size && !x && !X && W < H_ && (X = setTimeout(ae, B_ * 2 ** Math.min(W++, 4))), t.idle());
  }
  function ae() {
    clearTimeout(X), X = 0, B = !1;
    for (const Ie of g) d.delete(Ie);
    g.clear(), j();
  }
  async function le(Ie) {
    E++;
    try {
      const Ve = await fetch("/g?s=" + Ie.join("."));
      if (!Ve.ok) throw new Error(String(Ve.status));
      const fe = new Uint8Array(await Ve.arrayBuffer()), me = Ie.filter((Te, Fe) => fe[Fe] === 1);
      me.length && (I.push({ hashes: me, data: fe.subarray(Ie.length) }), W = 0), Ie.forEach((Te, Fe) => fe[Fe] === 1 || g.add(Te));
    } catch {
      for (const Ve of Ie) g.add(Ve);
      B = !0;
    }
    E--, !b && (I.length && _e(), j());
  }
  const G = [];
  let oe = 0;
  function _e() {
    !oe && !b && (oe = requestAnimationFrame(Y));
  }
  function Y() {
    if (oe = 0, b) return;
    for (; G.length && r.getSyncParameter(G[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(G.shift());
    const Ie = performance.now() + 2;
    let Ve = !1;
    for (; I.length && !x && G.length < W_ && performance.now() < Ie; ) {
      const fe = I[0], me = m % ms;
      if (me === 0 && !U()) break;
      const Te = Math.min(q_, fe.hashes.length, ms - me);
      r.bindTexture(i, h[Math.floor(m / ms)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        me,
        Er,
        Er,
        Te,
        l,
        fe.data.subarray(0, Te * zc)
      );
      for (const Fe of fe.hashes.splice(0, Te))
        u.set(Fe, m++), ue.has(Fe) && (ge = !0);
      fe.data = fe.data.subarray(Te * zc), fe.hashes.length || I.shift(), G.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ve = !0;
    }
    x && (I.length = 0), Ve && t.arrived(), I.length && _e(), j();
  }
  function U() {
    if (h.length >= D_)
      return x = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Er, Er, ms), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let te = 0, Z = 0, de = 0, ke = 0, ie = !0;
  const ue = /* @__PURE__ */ new Set(), ye = /* @__PURE__ */ new Set();
  let Ye = /* @__PURE__ */ new Set(), ge = !1, Ee = "";
  function ve() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === Ee && !ie) return !1;
    Ee = Ie;
    const { rim: Ve, ink: fe, drops: me, shine: Te, dim: Fe } = Di[Ee];
    return r.uniform1f(p("px"), ke), r.uniform4fv(p("rim"), Ve), r.uniform3fv(p("shadow"), fe), r.uniform3fv(p("drops"), me), r.uniform1f(p("shine"), Te), r.uniform1f(p("dim"), Fe), !0;
  }
  function we(Ie, Ve, fe) {
    Ve === Z && Ie === de && fe === ke || (Z = Ve, de = Ie, ke = fe, a.width = Math.round(Ie * fe), a.height = Math.round(Ve * fe), a.style.width = Ie + "px", a.style.height = Ve + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), ie = !0);
  }
  function Je({ rows: Ie, items: Ve, width: fe, look: me, top: Te, upward: Fe, vh: at, whole: vt, between: At }) {
    if (b || fe <= 0) return;
    const se = window.devicePixelRatio || 1, $ = Math.min(at * Y_, Math.ceil(vt), Math.floor(c / se));
    if (a.hidden = $ <= 0, a.hidden) return;
    we(fe, $, se), ve() && (ie = !0);
    const Ae = X_(Te, at, Z, vt, Fe), De = Te - te < at * (Fe ? 2 : 0.25) && te > 0 || te + Z - Te - at < at * (Fe ? 0.25 : 2) && te + Z < vt;
    if (!ie && (!De || Ae === te)) return;
    ie = !1, te = Ae, a.style.transform = "translateY(" + te + "px)";
    const ct = [], yt = At(te, te + Z);
    for (let Ce = yt ? yt[0] : 0; yt && Ce <= yt[1]; Ce++) {
      const { top: ut, height: gt } = Ie[Ce];
      for (const { index: St, x: ft, w: V, dy: be } of gr(Ie[Ce], Ve, fe, me)) {
        const Be = { x: ft, y: ut + be, w: V, h: gt - be };
        ct.push({ index: St, a: Be, b: Be, fade: 0 });
      }
    }
    const He = tt(ct, Ve, me, te, te);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Ge(He);
  }
  function tt(Ie, Ve, fe, me, Te) {
    const Fe = ke;
    ue.clear(), ye.clear(), Ye = /* @__PURE__ */ new Set(), ge = !1;
    const at = [[], []];
    let vt = 0;
    const At = (De, ct, yt, He, Ce, ut, gt) => {
      let St = u.get(De.s);
      St === void 0 && (ue.add(De.s), St = u.get(ct.s), De = ct);
      let ft = St === void 0 ? null : h[Math.floor(St / ms)], V = St === void 0 ? -1 : St % ms;
      const be = ni(Math.max(He.w, He.h, Ce.w, Ce.h) * Fe);
      if (ut <= 0 && (be || St === void 0)) {
        const Le = F.find(De.s);
        Le && ({ texture: ft, layer: V } = Le), be && (Le ? Ye : ye).add(De.s);
      }
      const [Be, $e] = ti(De, He.w, He.h), [mt, _t] = He === Ce ? [Be, $e] : ti(De, Ce.w, Ce.h), lt = at[gt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Tt = lt.get(ft);
      Tt || lt.set(ft, Tt = []), Tt.push(
        He.x * Fe,
        (He.y - me) * Fe,
        He.w * Fe,
        He.h * Fe,
        Ce.x * Fe,
        (Ce.y - Te) * Fe,
        Ce.w * Fe,
        Ce.h * Fe,
        Be,
        $e,
        mt,
        _t,
        V,
        (ut < 0 ? 3 : 5) * Fe,
        ut,
        gt,
        yt[0],
        yt[1],
        yt[2],
        Math.min(He.shown ?? He.h, He.h) * Fe,
        Math.min(Ce.shown ?? Ce.h, Ce.h) * Fe
      ), vt++;
    };
    for (const { index: De, a: ct, b: yt, fade: He } of Ie) {
      const Ce = Ve[De], ut = u.has(Ce.s) ? [0, 0, 0] : t.colour(Ce);
      if (!ut) {
        ue.add(Ce.s);
        continue;
      }
      const gt = ro(fe, Ce);
      if (At(Ce, Ce, ut, ct, yt, gt.length ? 0 : -1, He), !gt.length) continue;
      const St = Nc(fe, gt.length, ct), ft = ct === yt ? St : Nc(fe, gt.length, yt);
      gt.forEach((V, be) => At(V, Ce, ut, St[be], ft[be], be + 1, He));
    }
    for (const De of at) De.reverse();
    const se = new Float32Array(vt * Al);
    let $ = 0;
    for (const De of at.flat())
      for (const ct of De?.values() ?? [])
        se.set(ct, $), $ += ct.length;
    const Ae = at.map(
      (De) => De.filter(Boolean).map(
        (ct) => [...ct].map(([yt, He]) => ({ texture: yt, floats: He.length }))
      )
    );
    return { data: se, passes: Ae };
  }
  function Ge({ passes: Ie }) {
    let Ve = 0;
    for (const fe of Ie)
      for (const me of fe) {
        fe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, U_ * ke), Ne(Ve, me.reduce((Te, { floats: Fe }) => Te + Fe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, 0);
        for (const { texture: Te, floats: Fe } of me)
          r.bindTexture(i, Te), r.uniform1f(A, h.includes(Te) ? Er : F.SIDE), Ne(Ve, Fe), Ve += Fe;
      }
  }
  function Ne(Ie, Ve) {
    let fe = Ie * 4;
    Lc.forEach((me, Te) => {
      r.vertexAttribPointer(Te, me, r.FLOAT, !1, Al * 4, fe), fe += me * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ve / Al);
  }
  const Qe = r.createBuffer();
  let Me = null;
  function Xe(Ie, Ve, fe, { width: me, top: Te, vh: Fe }) {
    if (b) return;
    const at = window.devicePixelRatio || 1;
    a.hidden = !1, we(me, Math.max(Z, Fe), at), (Te < te || Te + Fe > te + Z) && (te = Te < te ? Te : Te + Fe - Z, a.style.transform = "translateY(" + te + "px)"), ve(), ie = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Me?.near !== Ie.near || ge) && (Me = { near: Ie.near, set: tt(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Me.set.data, r.STATIC_DRAW), F.pin(Ye)), r.uniform1f(S, (Ve[0] + Te - te) * at), r.uniform1f(R, (Ve[1] + Te - te) * at), r.uniform1f(O, fe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((te + Z - Te - Fe) * at), a.width, Math.ceil(Fe * at) + 1), Ge(Me.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Me = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(O, 0), ie = !0;
  }
  function wt() {
    b = !0, clearTimeout(X), cancelAnimationFrame(oe), I.length = 0, u.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (wt(), t.lost());
  }), n.prepend(a), {
    paint: Je,
    glide: Xe,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Ye.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      W = 0, B ? ae() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ie = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ge && (ie = !0), ge;
    },
    destroy() {
      wt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const zn = 8, Qr = 18, Mr = 5, Jo = 24, J_ = 3, Q_ = 380, Ic = 50, $_ = 16, Id = (n, t, a) => n + (t - n) * a;
function Rl(n, t, a, r, s = () => 0) {
  return Oi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = Id(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ts = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Dc = /* @__PURE__ */ new Map();
function eb(n, t) {
  const a = `${n} ${t}`;
  let r = Dc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Di[n];
  r = document.createElement("canvas"), r.width = Math.round((Jo * 2 + 1) * t), r.height = Math.round((zn * 2 + Qr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(zn - u, zn - u, Jo * 2 + 1 - (zn - u) * 2, 200, Mr + u);
  };
  c(0), i.fillStyle = Ts(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Ts(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ts(s, s[3]), i.fill(), Dc.set(a, r), r;
}
function tb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function m(A) {
    A && u.add(A), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const E of d) E.draw(z);
      const F = performance.now() + J_, I = [...u].map((E) => ({ one: E, near: a(E.el) }));
      I.sort((E, B) => Number(B.near) - Number(E.near));
      for (const { one: E, near: B } of I) {
        if (!B && performance.now() > F) break;
        u.delete(E), E.draw(z);
      }
      (u.size || d.size) && m();
    });
  }
  function x(A, z) {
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
        F ? x(z, F) : o.has(z) && k(z), s.has(z) && b(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        k(A), s.has(A) && b(A);
    }, i;
  }
  function k(A) {
    if (l.has(A)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(A), z.complete && z.naturalWidth) {
      x(A, z);
      return;
    }
    l.set(A, z);
    const F = (I) => {
      l.get(A) === z && (l.delete(A), I && x(A, z), b(A));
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
    E || I.forEach(k), I = I.filter((B) => !s.has(B));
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
    let I = null, E = !1, B = 0, W = 0, X = [], j = [];
    const ae = { el: A, came: le, draw: G };
    function le(Y) {
      F.delete(Y), F.size || m(ae);
    }
    function G(Y, U = !1) {
      if (!I) return;
      const { frames: te, w: Z, h: de, look: ke, tint: ie } = I;
      let ue = !1;
      j = te.map((Ne, Qe) => {
        const Me = Math.min(1, Math.max(0, (Y - W - Ic - (Qe + 1) * $_) / Q_));
        return ue ||= Me < 1 && X[Qe] !== B, Id(X[Qe] ?? 0, B, 1 - (1 - Me) ** 3);
      }), ue ? d.add(ae) : d.delete(ae);
      const ye = window.devicePixelRatio || 1, Ye = Rl(ke, te.length, Z, de, () => 1), ge = Math.ceil(zn - Ye[Ye.length - 1].y), Ee = Math.round((Z + zn * 2) * ye), ve = Math.round((ge + Qr) * ye);
      (A.width !== Ee || A.height !== ve) && (A.width = Ee, A.height = ve, A.style.width = Z + zn * 2 + "px", A.style.height = ge + Qr + "px", A.style.top = -ge + "px", A.style.left = -zn + "px");
      const we = document.documentElement.dataset.theme === "light" ? "light" : "dark", Je = E ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, Ee, ve), z.setTransform(ye, 0, 0, ye, zn * ye, ge * ye);
      const tt = Rl(ke, te.length, Z, de, (Ne) => j[Ne]);
      for (let Ne = tt.length - 1; Ne >= 0; Ne--)
        oe(tt[Ne], te[Ne], ie, Ne + 1, we, ye, Je, U);
      if (U) return;
      const Ge = z.createLinearGradient(0, Mr - 1, 0, Qr);
      Ge.addColorStop(0, "rgb(0 0 0 / 0)"), Ge.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ge, z.fillRect(-zn, Mr - 1, Z + zn * 2, Qr), z.globalCompositeOperation = "source-over";
    }
    function oe({ x: Y, y: U, w: te, h: Z }, de, ke, ie, ue, ye, Ye, ge) {
      const { shine: Ee, dim: ve, rim: we } = Di[ue];
      if (ge) {
        const Xe = (ot, wt) => {
          z.beginPath(), z.roundRect(Y - ot, U - ot, te + ot * 2, Qr - U + Mr * 2, Mr + ot), z.fillStyle = wt, z.fill();
        };
        Xe(1, Ts(we, we[3])), Xe(0, Ts(ke.map((ot) => ot * (1 - ve * ie))));
        return;
      }
      const Je = eb(ue, ye), tt = Math.min(Jo, te / 2 + zn) * ye, Ge = Math.min(Z, Qr - U), Ne = (Xe, ot, wt, Ie, Ve) => z.drawImage(Je, Xe, 0, ot, Ve * ye, wt, U - zn, Ie, Ve);
      Ne(0, tt, Y - zn, tt / ye, zn + Ge), Ne(Jo * ye, ye, Y - zn + tt / ye, te + zn * 2 - tt * 2 / ye, zn + 1), Ne(Je.width - tt, tt, Y + te + zn - tt / ye, tt / ye, zn + Ge);
      const Qe = (Xe = 0) => z.roundRect(Y, U + Xe, te, Ge + Mr, [Mr, Mr, 0, 0]);
      z.save(), z.beginPath(), Qe(), z.fillStyle = Ts(ke), z.fill(), z.clip();
      const Me = s.get(de.s);
      if (Me) {
        const [Xe, ot] = ti({ w: Me.width, h: Me.height }, te, Z), [wt, Ie] = [Me.width * Xe, Me.height * ot], [Ve, fe] = [(Me.width - wt) / 2, (Me.height - Ie) / 2];
        z.drawImage(Me, Ve, fe, wt, Ie * Ge / Z, Y, U, te, Ge);
      }
      z.globalAlpha = Ye ? 0.5 : ve * ie, z.fillStyle = Ye || "#000", z.fillRect(Y, U, te, Ge), Ee && (z.beginPath(), Qe(), Qe(1), z.globalAlpha = Ee, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function _e() {
      for (const Y of F) O(Y, ae);
      F.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(Y, U, te, Z, de, ke = null) {
        _e(), I = { frames: Y, w: U, h: te, look: Z, tint: de ?? [0.12, 0.12, 0.14] }, A.hidden = !1, g.add(ae), [B, W, X] = [0, 0, Y.map(() => 0)];
        for (const ie of R(Y.map(({ s: ue }) => ue), ae, ke)) F.add(ie);
        G(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(Y, U) {
        I && (Object.assign(I, { w: Y, h: U }), G(performance.now()));
      },
      hide() {
        I && (_e(), I = null, E = !1, A.hidden = !0, g.delete(ae), u.delete(ae), d.delete(ae));
      },
      /** Pointed at, or not any more. */
      open(Y) {
        !I || B === Number(Y) || ([X, B, W] = [j, Number(Y), performance.now()], Y || (W -= Ic), d.add(ae), m(ae));
      },
      /** Selected, or not any more. */
      wash(Y) {
        E !== Y && (E = Y, I && m(ae));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const Y = Rl(I.look, I.frames.length, I.w, I.h, (U) => j[U]);
        return new Map(I.frames.map(({ id: U }, te) => [U, Y[te]]));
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
const nb = 1.35, ab = 1.55, rb = 1.1, sb = 25, ob = 15;
function lb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? sb : ob, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function Fc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Ci.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? ab : nb));
  return a ? l.find((i) => s(a(i), a(n)) >= rb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const jc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function ib(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function cb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function ub(n, t, a, r) {
  const s = (b, p) => {
    const k = b.rows[p];
    return gr(k, b.items, b.width, b.look).map(({ index: S, x: R, w: O, dy: N }) => ({
      index: S,
      x: R,
      y: k.top + N,
      w: O,
      h: k.height - N,
      top: k.top
    }));
  }, o = Gn(n.rows, ...a), l = Gn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = fb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: p }) => b + p <= 0 || b >= n.width, m = (b, [p, k]) => b.top + b.height >= p && b.top <= k;
  for (const [b, p] of u) {
    if (!m(n.rows[b], a) && !m(t.rows[p], r)) continue;
    const k = s(n, b), S = s(t, p), R = Math.max(k[0].index, S[0].index), O = Math.min(k[k.length - 1].index, S[S.length - 1].index), N = (A, z) => A[z - A[0].index];
    for (const A of k) {
      const { index: z } = A, F = z >= R && z <= O, I = z < R ? R : O, E = F ? N(S, z) : Bc(A, N(k, I), N(S, I));
      g.push({ index: z, a: A, b: E, only: F ? 0 : -1, fade: F || h(E) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: z } = A;
      if (z >= R && z <= O) continue;
      const F = z < R ? R : O, I = Bc(A, N(S, F), N(k, F));
      g.push({ index: z, a: I, b: A, only: 1, fade: h(I) ? 0 : 1 });
    }
  }
  const x = (b, p, k, S, R) => {
    const [O, N] = Qo(b.rows, i, c);
    for (let A = O; A <= N; A++) {
      if (S.has(A) || !m(b.rows[A], k)) continue;
      const z = hb(b, p, S, A);
      for (const F of s(b, A)) {
        const I = z(F);
        g.push({ index: F.index, a: R < 0 ? F : I, b: R < 0 ? I : F, only: R, fade: R });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), g;
}
function Qo(n, t, a) {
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
function db(n, t, a) {
  let [r] = Qo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function fb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Qo(n, a, r), [c, u] = Qo(t, a, r), d = [];
  for (let m = l, x = c; m <= i && x <= u; ) {
    const b = Math.min(n[m].to, t[x].to) - Math.max(n[m].from, t[x].from), p = Math.abs(n[m].top + n[m].height / 2 - s);
    b > 0 && d.push({ i: m, j: x, worth: b / (1 + 2 * p / o) }), n[m].to < t[x].to ? m++ : x++;
  }
  d.sort((m, x) => x.worth - m.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: m, j: x } of d)
    g.has(m) || h.has(x) || (g.set(m, x), h.set(x, m));
  return { ofA: g, ofB: h };
}
function Bc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function hb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; n.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const Hc = 2500, vb = 6e4, gb = 1500, qc = 2, pb = 200, Wc = 0.5, mb = 2, _b = 2, bb = 3e3, wb = 4, Yc = 1, Pl = 2, Uc = 4, yb = 3e7, To = 1.2, Ao = 110, xb = 40, kb = 2200, Kc = 120, Sb = 450, Mb = 4, Eb = 80, Gc = 150, Tb = 900, Ab = 4, Rb = 400, _s = 8, Pb = 12, zb = 4, Ob = 48, Xc = 4, Vc = 1, Cb = 200, En = /* @__PURE__ */ new WeakMap();
function Lb(n) {
  return En.get(n).photo.getBoundingClientRect();
}
function Nb(n) {
  const { cards: t, photo: a, deck: r } = En.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Ib(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = tb({
    address: $i,
    online: gn,
    seen: (y) => lt.has(Number(y.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let h = 0;
  const m = [];
  let x = 0, b = null, p = a.look ?? "plain", k = p, S = a.order ?? null, R = a.beside ?? !1, O = a.tall ?? js, N = Es(O), A = 0, z = null, F = null, I = null, E = null, B = !1, W = !1, X = 0, j = 0, ae = 0, le = a.onState || (() => {
  }), G = !0, oe = 0, _e = !1, Y = !1, U = null, te = !1;
  const Z = () => B || m.length > 0;
  function de(y) {
    y.length && !r.length && (x = Math.max(x, Wn(y[0])));
    for (const T of y) (Wn(T) <= x ? r : m).push(T);
    a.folded?.(m.length ? Wn(m[0]) : null, b);
  }
  function ke(y) {
    if (X <= 0) return;
    const T = s.length, D = je ? je.began : N;
    if (h = Io(s, r, h, X, y, p, S, R, D), s.length > T) {
      const H = s[s.length - 1];
      A = H.top + H.height + On;
      for (const ne of s.slice(T)) o.push(...xl(ne, r, X, p));
    }
    ue();
  }
  function ie() {
    const y = b ? b.reduce((ne, pe) => ne + (pe.t <= x ? pe.tiles : 0), 0) : F;
    if (y === null || Z() || X <= 0 || h >= y) return 0;
    const T = s.length ? h / s.length : Math.max(1, X / N), D = s.length ? A / s.length : N + On, H = Math.round((y - h) / T * D);
    return Math.max(0, Math.min(H, yb - A));
  }
  function ue() {
    n.style.height = A + ie() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function ye() {
    return window.scrollY - n.offsetTop;
  }
  function Ye(y) {
    for (const ne of [c, i])
      for (let pe = ne.length - 1; pe >= 0; pe--)
        if (ne[pe].classList.contains("stacked") === y) return ne.splice(pe, 1)[0];
    const T = document.createElement("div");
    T.className = y ? "tile stacked" : "tile", T.tabIndex = -1;
    const D = document.createElement("div");
    D.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      En.get(T).thumbed = !0, Ve(T);
    }), H.addEventListener("error", () => T.classList.add("missing")), D.appendChild(H), T.appendChild(D), En.set(T, { img: H, photo: D, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function ge(y, T, D = !1) {
    const H = En.get(T);
    for (const ne of [H.img, ...H.cards.map((pe) => pe.firstChild)])
      ne.complete || ne.removeAttribute("src");
    if (Ie(H), H.deck?.hide(), H.asked = H.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(y), _t.delete(y), H.kept = D && !T.contains(document.activeElement), H.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function Ee(y) {
    const T = En.get(y);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((H) => H.firstChild.complete) && y.classList.add("dealt");
  }
  function ve(y, T) {
    const D = En.get(y);
    for (!d && !D.deck && (D.deck = g.create(), y.insertBefore(D.deck.el, D.photo)); d && D.cards.length < T; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const ne = document.createElement("img");
      ne.decoding = "async", ne.draggable = !1, ne.fetchPriority = "low", ne.addEventListener("load", () => {
        H.classList.add("in"), Ee(y);
      }), ne.addEventListener("error", () => Ee(y)), H.appendChild(ne), y.insertBefore(H, y.firstChild), H.style.setProperty("--deep", String(D.cards.length + 1)), D.cards.push(H);
    }
    D.tally || (D.tally = document.createElement("span"), D.tally.className = "tally-chip", D.tally.textContent = "0", D.photo.appendChild(D.tally));
  }
  function we(y, T, D, H, ne, pe) {
    const Se = En.get(y);
    D.length && ve(y, D.length), y.classList.remove("dealt"), Se.frames = d ? D : [], Se.w = H, Se.h = ne, !d && D.length && Se.deck.show(D, H, ne, p, He(T), pe && !$ ? null : () => Ue(Number(y.dataset.index)));
    for (const We of Se.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    Se.tally && (Se.tally.firstChild.data = String(T.n));
  }
  function Je(y, T) {
    const D = Oi(p, y.frames.length, y.w, y.h);
    y.frames.forEach((H, ne) => {
      const pe = y.cards[ne];
      pe.dataset.id = String(H.id), pe.className = T ? "print" : "print prompt", pe.style.setProperty("--rest", Fe(D[ne].rest)), pe.style.setProperty("--open", Fe(D[ne].open)), pe.hidden = !1, pe.firstChild.src = $i(H.s);
    });
  }
  const tt = /* @__PURE__ */ new Set(), Ge = /* @__PURE__ */ new Map();
  let Ne = 0;
  const Qe = (y, T) => a.sharp && !tt.has(y.s) && Bp(y, T.w, T.h, devicePixelRatio);
  function Me(y = ye(), T = window.innerHeight) {
    if (!a.sharp || !G || je || d && $ >= To) return;
    const D = d ? 0 : Math.min(T, $ * Gc) * (_e ? -1 : 1), H = [];
    for (const [ne, pe] of l) {
      const Se = En.get(pe), We = r[ne];
      if (!Se.edge && !Qe(We, Se)) continue;
      const st = Se.y + Se.h / 2 - y - T / 2, nt = Math.abs(st - D) - Se.h / 2, Ot = Math.max(Se.w, Se.h) * devicePixelRatio;
      Se.edge && nt > T * 2 ? (Ie(Se), Ve(pe)) : $r(Ot) > Se.edge && nt < T && H.push({ el: pe, item: We, away: nt, long: Ot });
    }
    H.sort((ne, pe) => ne.away - pe.away);
    for (const { el: ne, item: pe, long: Se } of H.slice(0, Mb - Ne)) Xe(ne, pe.s, Se);
  }
  async function Xe(y, T, D) {
    const H = En.get(y), ne = new Image();
    wt(H), H.coming = ne;
    const pe = new Promise((Se, We) => H.halt = We);
    H.edge = $r(D), ne.alt = "", ne.draggable = !1, ne.src = Yo(T, D), Ne++;
    try {
      const Se = ne.decode().catch((We) => {
        if (H.coming !== ne || gn || H.edge === $r(1 / 0)) throw We;
        return H.edge = $r(1 / 0), ne.src = Yo(T), ne.decode();
      });
      await Promise.race([Se, pe]), H.coming === ne && ot(H, T, ne);
    } catch {
      H.coming === ne && (H.coming = null, H.sharp || (H.edge = 0, tt.add(T)));
    }
    Ve(y), Ne--, Me(Ae.top, Ae.vh);
  }
  function ot(y, T, D) {
    y.sharp?.remove(), y.sharp = D, y.coming = null, y.img.after(D), Ge.delete(T), Ge.set(T, { img: D, edge: y.edge }), Ge.size > Eb && Ge.delete(Ge.keys().next().value);
  }
  function wt(y) {
    y.coming?.removeAttribute("src"), y.coming = null, y.halt?.();
  }
  function Ie(y) {
    y.sharp?.remove(), wt(y), y.sharp = null, y.edge = 0;
  }
  function Ve(y) {
    const T = En.get(y), D = r[Number(y.dataset.index)];
    if (!D || !T.thumbed) return;
    const H = !T.sharp && y.classList.contains("backed") && d?.clear(D.s) && Qe(D, T);
    y.classList.toggle("loaded", !H);
  }
  let fe = null, me = 0;
  function Te(y, T) {
    if (!d) return;
    const D = $ === 0;
    if (clearTimeout(me), D || (me = setTimeout(() => {
      !G || je || ($ = 0, Te(ye(), window.innerHeight));
    }, Ao)), fe && fe.tall === N && fe.still === D && fe.count === s.length && Math.abs(fe.top - y) < T / 4) return;
    fe = { top: y, tall: N, still: D, count: s.length };
    const ne = _e ? -1 : 1, pe = y + T / 2 + $ * Gc * ne, [Se, We] = _e ? [Xc, Vc] : [Vc, Xc], st = Gn(s, pe - T * (0.5 + Se), pe + T * (0.5 + We));
    if (!st) return d.want([]);
    const nt = [];
    for (let sn = st[0]; sn <= st[1]; sn++) {
      const ga = s[sn], pa = (ga.top + ga.height / 2 - pe) * ne;
      nt.push({ row: ga, away: pa < 0 ? -pa * 2 : pa });
    }
    nt.sort((sn, ga) => sn.away - ga.away);
    const Ot = [];
    for (const { row: sn } of nt)
      for (const { index: ga, w: pa } of gr(sn, r, X, p))
        (ni(Math.max(pa, sn.height) * devicePixelRatio) || D && Ot.length < Cb) && Ot.push(r[ga].s);
    d.want(Ot);
  }
  const Fe = ({ y, s: T }) => `translateY(${y.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let at = 0;
  function vt(y = ye()) {
    if (clearTimeout(at), at = 0, p === "plain" || !G || !d) return;
    const T = window.innerHeight, D = y - T / 2, H = Gn(s, D, D + T * 2);
    if (H)
      for (let ne = s[H[0]].from; ne < s[H[1]].to; ne++) {
        const pe = En.get(l.get(ne));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const Se = l.get(ne).classList.contains("backed");
        Je(pe, $ === 0 && !pe.kept && !Se && lt.has(ne));
      }
  }
  let At = 0, se = 0, $ = 0, Ae = { top: 0, vh: window.innerHeight };
  function De({ top: y, vh: T }) {
    $ < To ? (vt(y), Me(y, T)) : (d || Me(y, T), clearTimeout(at), at = setTimeout(() => {
      $ = 0, vt(), Me();
    }, Ao));
  }
  function ct(y, T, D, H, ne, pe) {
    let Se = l.get(y);
    const We = r[y];
    if (_t.delete(y)) {
      const st = En.get(Se);
      st.w = H, st.h = ne, st.deck?.resize(H, ne), Se.classList.contains("loaded") || u.push(y);
    }
    if (!Se) {
      const st = ro(p, We);
      Se = Ye(st.length > 0), Se.dataset.index = String(y);
      const nt = En.get(Se).img;
      we(Se, We, st, H, ne, pe), nt.fetchPriority = pe ? "high" : "low", Se.classList.remove("loaded", "missing"), nt.src = ys(We.s), nt.complete && nt.naturalWidth && (En.get(Se).thumbed = !0, Se.classList.add("loaded"));
      const Ot = d?.has(We.s) ?? !1;
      Se.classList.toggle("backed", Ot);
      const sn = Qe(We, En.get(Se)) ? Ge.get(We.s) : null;
      sn && !sn.img.isConnected && sn.edge >= $r(Math.max(H, ne) * devicePixelRatio) && (En.get(Se).edge = sn.edge, ot(En.get(Se), We.s, sn.img)), Ot || u.push(y), a.fill && a.fill(Se, We), yt(Se), Se.isConnected || n.appendChild(Se), l.set(y, Se);
    }
    En.get(Se).y = D, Se.style.width = H + "px", Se.style.height = ne + "px", Se.style.transform = "translate(" + T + "px," + D + "px)";
  }
  function yt(y) {
    En.get(y).deck?.wash(y.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Ce(y, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (En.get(y).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function ut() {
    ae = 0;
    const y = performance.now() + wb, T = [];
    for (const H of u) {
      const ne = l.get(H);
      ne && !ne.classList.contains("loaded") && T.push(H);
    }
    T.sort((H, ne) => Number(lt.has(ne)) - Number(lt.has(H)));
    let D = 0;
    for (; D < T.length && performance.now() < y; ) {
      const H = T[D++];
      Ce(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of T.slice(D)) u.push(H);
    u.length && (ae = requestAnimationFrame(ut));
  }
  const gt = /* @__PURE__ */ new Map(), St = [];
  let ft = "";
  function V(y, T) {
    const D = o.length ? Gn(o, y - T, y + T * 2) : null, H = D ? D.join() : "";
    if (H !== ft) {
      ft = H;
      for (const [ne, pe] of gt)
        D && ne >= D[0] && ne <= D[1] || (gt.delete(ne), pe.remove(), St.push(pe));
      for (let ne = D?.[0] ?? 0; D && ne <= D[1]; ne++) {
        if (gt.has(ne)) continue;
        const pe = o[ne], Se = St.pop() ?? a.makeHead();
        Se.dataset.head = String(ne), be(Se, pe), n.appendChild(Se), gt.set(ne, Se);
      }
    }
  }
  function be(y, T) {
    y.style.width = T.w + "px", y.style.height = T.height + "px", y.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(y, T, T.part ? [] : $e(T.at));
  }
  function Be() {
    for (const y of gt.values())
      y.remove(), St.push(y);
    gt.clear(), o.length = 0, ft = "";
  }
  function $e(y) {
    let T = y + 1;
    for (; T < r.length && !ei(r, T, S); ) T++;
    return r.slice(y, T);
  }
  let mt = 0;
  const _t = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let Tt = 0, Le = 0;
  function ht(y, T, D) {
    cancelAnimationFrame(Tt), Tt = 0;
    const H = D ? 1 / 0 : performance.now() + _b, ne = s[y[0]].from, pe = s[y[1]].to, Se = [];
    for (const on of l.keys()) (on < ne || on >= pe) && Se.push(on);
    const We = [];
    for (let on = y[0]; on <= y[1]; on++) We.push(on);
    const st = window.innerHeight, nt = (on) => on.top < T + st && on.top + on.height > T, Ot = (on) => nt(on) ? 0 : on.top < T === _e ? 1 : 2;
    We.sort((on, jn) => Ot(s[on]) - Ot(s[jn]) || (_e ? jn - on : on - jn)), lt.clear();
    for (const on of We) {
      if (!nt(s[on])) break;
      for (let jn = s[on].from; jn < s[on].to; jn++) lt.add(jn);
    }
    let sn = !1, ga = 0;
    const pa = !rt(T, st);
    for (const on of We) {
      const jn = s[on];
      if (!(!_t.size && l.has(jn.from) && l.has(jn.to - 1))) {
        if (!(pa && nt(jn)) && H < 1 / 0 && (sn = ga++ >= mb || performance.now() > H))
          break;
        for (let qs = jn.from; qs < jn.to && Se.length; qs++) {
          const Ws = Se.pop();
          ge(Ws, l.get(Ws), !0);
        }
        Nt(jn, nt(jn));
      }
    }
    for (const on of c) on.remove();
    for (i.push(...c.splice(0)); Se.length && !(sn ||= performance.now() > H); ) {
      const on = Se.pop();
      ge(on, l.get(on));
    }
    sn && (Tt = requestAnimationFrame(() => Rt())), u.length && !ae && (ae = requestAnimationFrame(ut));
  }
  function Nt(y, T) {
    for (const D of gr(y, r, X, p))
      ct(D.index, D.x, y.top + D.dy, D.w, y.height - D.dy, T);
  }
  function Rt(y = !1) {
    if (!G || je) return;
    const T = window.innerHeight, D = window.scrollY, H = D - n.offsetTop, ne = performance.now();
    if (Ae = { top: H, vh: T }, D !== At) {
      _e = D > 0 && D < At;
      const nt = Math.max(1, ne - se);
      $ += (Math.abs(D - At) / nt - $) * (1 - Math.exp(-nt / xb)), At = oe = D, se = ne;
    } else ne - se >= Ao && ($ = 0);
    d?.paint({
      rows: s,
      items: r,
      width: X,
      look: p,
      top: H,
      upward: _e,
      vh: T,
      whole: A,
      between: (nt, Ot) => Gn(s, nt, Ot)
    }), Te(H, T), V(H, T);
    const pe = rt(H, T), Se = pe ? Wc : _e ? Pl : Yc, We = pe ? Wc : _e ? Yc : Pl, st = Gn(s, H - T * Se, H + T * (1 + We));
    if (st) {
      if (D !== mt && (mt = D, Sn = _e ? Math.max(0, s[st[0]].from - pb) : s[st[0]].from), clearTimeout(Le), !y && $ >= To && pe) {
        clearTimeout(at), Le = setTimeout(Rt, Ao);
        return;
      }
      $ && Pe(st, T), ht(st, H, y), xe(st, T), $ || Pe(st, T), De(Ae);
    }
  }
  const kt = /* @__PURE__ */ new Map();
  function xe(y, T) {
    if (d || !a.readAhead || $ < To) return;
    const D = _e ? -1 : 1, H = Math.min($ * Tb, T * Ab), ne = s[_e ? y[0] : y[1]];
    for (let pe = (_e ? y[0] : y[1]) + D; s[pe] && !(Math.abs(s[pe].top - ne.top) > H); pe += D)
      for (let Se = s[pe].from; Se < s[pe].to; Se++) {
        const { s: We } = r[Se];
        if (kt.has(We)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = ys(We), kt.set(We, st);
      }
    for (const [pe, Se] of kt) {
      if (kt.size <= Rb) break;
      Se.complete || Se.removeAttribute("src"), kt.delete(pe);
    }
  }
  let Oe = -1;
  function Ue(y) {
    const T = y - y % _s;
    return r.slice(T, T + _s).flatMap((D) => ro(p, D).map(({ s: H }) => H));
  }
  function Pe(y, T) {
    if (d || !a.readAhead || p === "plain") return;
    const D = _e ? y[0] : y[1];
    if (D === Oe) return;
    Oe = D;
    const H = (nt) => {
      const [Ot, sn] = Gn(s, Ae.top - T * nt, Ae.top + T * (1 + nt)) ?? y;
      return [Math.floor(s[Ot].from / _s), Math.ceil(s[sn].to / _s)];
    }, [ne, pe] = H(Pb), Se = H(zb), We = Math.floor(s[D].from / _s), st = [];
    for (let nt = ne; nt < pe; nt++) {
      const Ot = (nt - We) * (_e ? -1 : 1);
      st.push({ k: nt, away: Ot < 0 ? -Ot * 2 : Ot, close: nt >= Se[0] && nt < Se[1] });
    }
    st.sort((nt, Ot) => nt.away - Ot.away), st.length = Math.min(st.length, Ob), g.ahead(st.map(({ k: nt, close: Ot }) => ({ list: Ue(nt * _s), close: Ot })), $ > 0);
  }
  function rt(y, T) {
    const D = d && Gn(s, y, y + T);
    if (!D) return !1;
    const H = s[D[0]].from, ne = s[D[1]].to;
    let pe = 0;
    for (let Se = H; Se < ne; Se++) d.has(r[Se].s) || pe++;
    return pe <= (ne - H) * 0.1;
  }
  function it(y = ye()) {
    return X <= 0 || !G ? !1 : A - (y + window.innerHeight) < Hc;
  }
  function et() {
    return a.readAhead && G && X > 0 && !Z() && r.length < vb;
  }
  function bt() {
    et() ? xt(!0) : d ? d.load() : Bt();
  }
  function Bt() {
    for (let y = 0; y < qc; y++) tn();
  }
  let Dt = Promise.resolve();
  function xt(y = !1) {
    return W || Z() || te || (W = !0, Dt = Zn(y)), Dt;
  }
  function zt(y) {
    typeof y.stacks == "number" ? (F = y.stacks, I = typeof y.total == "number" ? y.total : null, E = y.stacked ?? null) : typeof y.total == "number" && (F = y.total);
  }
  function Ht(y, T) {
    z === null && (b = y.parts ?? null), de(y.photos), z = y.next, B = z === null, zt(y), ke(Z()), d?.spoil(), Rt(), d?.load(), le({ loading: !T, count: r.length, exhausted: Z(), total: F, tiles: I, stacked: E });
  }
  async function qt() {
    const y = j, T = U;
    let D = !1;
    le({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (y !== j) return;
      const ne = [];
      Io(ne, H.photos, 0, X, H.next === null, p, T.order, T.beside, N);
      const pe = ne.findIndex((We) => We.top > window.innerHeight - n.offsetTop), Se = H.photos.slice(0, ne[pe < 0 ? ne.length - 1 : pe]?.to ?? 0);
      if (await xn(Se, T.pictures), y !== j) return;
      kn(T.order, T.beside), Ht(H, !1);
    } catch (H) {
      if (D = !0, y !== j) return;
      kn(T.order, T.beside), le({ error: String(H) });
    } finally {
      y === j && (W = !1, le({ loading: !1, count: r.length, exhausted: Z(), total: F, tiles: I, stacked: E }), !D && !Z() && it() ? xt() : D || bt());
    }
  }
  function xn(y, T) {
    const D = y.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const ne = new Image();
      return T.push(ne), ne.fetchPriority = "high", ne.src = ys(H), ne.decode().catch(() => {
      });
    });
    return d || D.push(g.ready(y.flatMap((H) => ro(p, H).map(({ s: ne }) => ne)))), Promise.race([Promise.all(D), new Promise((H) => setTimeout(H, gb))]);
  }
  function kn(y, T) {
    U = null, xa(), S = y, R = T;
    for (const [D, H] of Array.from(l)) ge(D, H);
    g.ahead([]), Oe = -1, r.length = 0, m.length = 0, x = 0, b = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, h = 0, A = 0, mn = va = null, z = null, F = null, I = null, E = null, B = !1, n.style.height = "0px", d?.spoil(), oe = 0, G && window.scrollTo(0, 0);
  }
  async function Zn(y) {
    const T = j;
    let D = !1;
    le({ loading: !y, count: r.length, exhausted: Z(), total: F, tiles: I, stacked: E });
    try {
      do {
        const H = await a.fetchPage(z);
        if (T !== j) return;
        Ht(H, y);
      } while (!Z() && it());
    } catch (H) {
      D = !0, T === j && le({ error: String(H) });
    } finally {
      T === j && (W = !1, le({ loading: !1, count: r.length, exhausted: Z(), total: F, tiles: I, stacked: E }), D || bt());
    }
  }
  function In() {
    m.length && (ia(), x = Wn(m[0]), de(m.splice(0)), ke(Z()), d?.spoil(), Rt(), le({ count: r.length, exhausted: Z() }), it() ? xt() : bt());
  }
  const Vt = /* @__PURE__ */ new Set();
  let Jt = 0, Sn = 0;
  function Ha(y) {
    for (let T = 0; T < r.length; T++) {
      Sn >= r.length && (Sn = 0);
      const D = y(r[Sn]);
      if (D) return D;
      Sn++;
    }
    return null;
  }
  const un = () => Ha(({ s: y }) => Vt.has(y) || d?.has(y) ? null : y);
  function en(y) {
    const T = /* @__PURE__ */ new Set(), D = ({ s: pe }) => !T.has(pe) && !d.asked(pe), H = (pe) => D(pe) ? pe.s : null, ne = (pe) => ro(p, pe).find(D)?.s;
    for (const pe of [H, ne])
      for (let Se; T.size < y && (Se = Ha(pe)); ) T.add(Se);
    return [...T];
  }
  async function tn() {
    if (!a.readAhead || a.sparing || Jt >= qc) return;
    Jt++;
    let y = 0;
    for (let T; G && !W && y < 3 && (T = un()) !== null; ) {
      Vt.add(T);
      try {
        await (await fetch(ys(T), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, Vt.delete(T), await new Promise((D) => setTimeout(D, 1e3));
      }
    }
    Jt--;
  }
  let ea = 0;
  function ta() {
    G && (oe = window.scrollY, !ea && (ea = requestAnimationFrame(() => {
      ea = 0;
      const y = ye();
      Rt(), nn && qe(), it(y) && xt();
    })));
  }
  let mn = null;
  function oa() {
    const y = Gn(s, ye(), ye() + window.innerHeight), T = [];
    if (y)
      for (const D of s.slice(y[0], y[1] + 1))
        for (let H = D.from; H < D.to; H++)
          T.push({ id: r[H].id, at: H, offset: D.top - ye() });
    return T;
  }
  function er() {
    if (mn?.y === window.scrollY) return [mn.anchor];
    const y = oa(), T = y.filter((D) => D.offset >= n.offsetTop);
    return T.length ? T : y;
  }
  function Kn(y, T = null) {
    xa(), va = fe = null;
    const D = T ?? oa(), H = !d && !y && p === k;
    k = p;
    for (const [We, st] of Array.from(l))
      H && !st.classList.contains("backed") ? _t.add(We) : ge(We, st);
    s.length = 0, Be(), u.length = 0, h = 0, A = 0, d?.spoil();
    const ne = D.find((We) => We.offset >= n.offsetTop) ?? D[0];
    let pe = mn && mn.y === window.scrollY ? mn.anchor : ne;
    if (y) {
      y();
      const We = new Map(r.flatMap((nt, Ot) => (nt.m ?? [nt]).map((sn) => [sn.id, Ot]))), st = D.filter((nt) => We.has(nt.id)).map((nt) => ({ ...nt, at: We.get(nt.id), by: Math.abs(We.get(nt.id) - nt.at) }));
      pe = st.reduce((nt, Ot) => Ot.by < nt.by ? Ot : nt, st[0]);
    }
    ke(Z());
    const Se = pe && s.find((We) => We.to > pe.at);
    Se && window.scrollY > 0 ? (window.scrollTo(0, Se.top + n.offsetTop - pe.offset), mn = { anchor: pe, y: window.scrollY }) : mn = null, Rt(!0);
    for (const We of _t) ge(We, l.get(We));
    a.laid?.(), it() && xt();
  }
  let je = null, va = null;
  const Ir = () => G && d !== null && rt(ye(), window.innerHeight);
  function Dr(y, T) {
    const D = y.rows.find((H) => H.to > T.at) ?? y.rows[y.rows.length - 1];
    return y.middle = T.at < 0 ? 0 : D.top + D.height / 2, y;
  }
  function wr(y) {
    const T = -tr(y), D = Gn(y.rows, T, T + window.innerHeight) ?? [0, 0], { from: H } = y.rows[D[0]], { to: ne } = y.rows[D[1]];
    return (pe) => db(la(pe).rows, H, ne);
  }
  function la(y) {
    let T = je.views.get(y);
    if (T) return T;
    T = y === je.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= Io(T.rows, r, 0, X, Z(), p, S, R, y);
    const D = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: y, items: r, width: X, look: p, whole: D.top + D.height + On }), je.views.set(y, Dr(T, je.anchor)), T;
  }
  function Fr() {
    const y = window.scrollY;
    if (!je && va?.y === y) return va.anchor;
    if (y <= 0) return { at: -1, y: n.offsetTop };
    const T = (n.offsetTop + window.innerHeight) / 2, [D] = Gn(s, ye() + T, ye() + T), H = (pe) => Math.abs(pe.x + pe.w / 2 - X / 2), { index: ne } = gr(s[D], r, X, p).reduce((pe, Se) => H(Se) < H(pe) ? Se : pe);
    return { at: ne, y: s[D].top + s[D].height / 2 - ye() };
  }
  function yr(y) {
    const T = performance.now();
    if (!je) {
      const D = Fr(), H = n.offsetTop;
      je = {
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
      }, je.a = la(N), clearTimeout(Le), clearTimeout(at), cancelAnimationFrame(Tt);
    }
    je.dragged = T - je.since < Kc, je.since = T, O = y, N = Es(y);
  }
  const tr = (y) => cb({
    middle: y.middle,
    y: je.anchor.y,
    whole: y.whole,
    head: je.head,
    foot: Z() ? je.foot : 1 / 0,
    vh: window.innerHeight
  });
  function fs(y) {
    const T = je.dragged && y - je.since < Kc;
    let D = T ? O : N;
    if (je.b && !T) {
      const { a: { size: H }, b: { size: ne } } = je;
      if (D > Math.min(H, ne) && D < Math.max(H, ne)) {
        const pe = wr(je.a);
        D = jc(pe(N), pe(H), pe(ne)) < 0.5 ? H : ne;
      }
    }
    for (Object.assign(je, lb(je, D, Math.min(40, y - je.then), T), { then: y }); ; ) {
      if (!je.b) {
        const { size: ne, a: pe } = je;
        if (ne === pe.size) return 0;
        const Se = ne > pe.size ? Math.max(ne, D) : Math.min(ne, D), We = Fc(pe.size, Se, T ? wr(pe) : null);
        if (We === null) return 0;
        je.b = la(We);
      }
      const H = jc(je.size, je.a.size, je.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (je.a = je.b), je.b = null;
    }
  }
  function jr() {
    const y = performance.now(), T = window.innerHeight, D = window.scrollY;
    if (Math.abs(D - je.y) > T) {
      je.anchor = Fr();
      for (const Ot of je.views.values()) Dr(Ot, je.anchor);
      je.near = je.ahead = null;
    } else D !== je.y && (je.anchor = { ...je.anchor, y: je.anchor.y - (D - je.y) });
    je.y = D;
    const H = fs(y), { a: ne } = je, pe = je.b ?? ne, Se = [ne, pe].map(tr), We = (Ot) => Ot?.a === ne && Ot.b === pe && Ot.spans.every(([sn, ga], pa) => -Se[pa] >= sn && T - Se[pa] <= ga);
    We(je.near) ? je.b && Hr(T) : (je.near = We(je.ahead) ? je.ahead : Br(ne, pe, T), je.ahead = null, nr(je.near, T), Bs());
    const { near: st } = je, nt = D - je.head;
    n.classList.add("zooming"), d.glide(st, Se.map((Ot, sn) => Ot + st.down[sn]), H, { width: X, top: nt, vh: T }), qa(Se, H, nt), !je.b && je.size === N && y - je.since > Sb ? Wr() : je.frame = requestAnimationFrame(jr);
  }
  function Br(y, T, D) {
    const H = D * 0.4, ne = [y, T].map(tr).map((We) => [-We - H, D - We + H]), pe = ub(y, T, ne[0], ne[1]), Se = qr(T, 1, pe);
    return y !== T && Se.push(...qr(y, 0, pe)), { a: y, b: T, near: pe, items: r, look: p, down: ne.map(([We]) => We), spans: ne, signs: Se };
  }
  function nr(y, T) {
    const [{ down: D }, H] = [y, T / 2 + T * 0.4], ne = [];
    for (const { index: pe, a: Se, b: We } of y.near)
      ni(Math.max(Se.w, Se.h, We.w, We.h) * devicePixelRatio) && ne.push({ s: r[pe].s, away: Math.abs(We.y + We.h / 2 - D[1] - H) });
    fe = null, d.want(ne.sort((pe, Se) => pe.away - Se.away).map(({ s: pe }) => pe));
  }
  function Hr(y) {
    if (je.ahead) return;
    const { a: T, b: D } = je, H = D.size > T.size ? 1 / 0 : 0;
    let ne = !1;
    const pe = wr(D), Se = Fc(D.size, H, (We) => je.views.has(We) ? pe(We) : ne ? H : (ne = !0, pe(We)));
    Se !== null && !ne && (je.ahead = Br(D, la(Se), y));
  }
  function Bs() {
    for (const { el: y } of je.signs) y.remove();
    je.signs = je.near.signs, n.append(...je.signs.map(({ el: y }) => y));
  }
  function qr(y, T, D) {
    const H = /* @__PURE__ */ new Map();
    for (const st of D)
      (T ? st.only >= 0 : st.only < 0) && H.set(st.index, st);
    const ne = [];
    if (!H.size) return ne;
    const pe = Math.max(...H.keys()), Se = Math.min(...H.keys()), We = y.rows.filter((st) => st.to > Se && st.from <= pe);
    for (const st of We.flatMap((nt) => xl(nt, r, X, p))) {
      const nt = H.get(st.at);
      if (!nt) continue;
      const Ot = a.makeHead();
      Ot.classList.add("adrift"), be(Ot, st);
      const sn = T ? nt.b : nt.a;
      st.part && (Ot.style.width = st.w + "px"), ne.push({ el: Ot, box: nt, right: st.x - sn.x, down: st.top - sn.top });
    }
    return ne;
  }
  function qa(y, T, D) {
    for (const { el: H, box: ne, right: pe, down: Se } of je.signs) {
      const We = ne.a.top + y[0], st = ne.a.x + (ne.b.x - ne.a.x) * T + pe, nt = We + (ne.b.top + y[1] - We) * T + Se + D;
      H.style.transform = "translate(" + st.toFixed(2) + "px," + nt.toFixed(2) + "px)", ne.only && (H.style.opacity = ib(ne.only, T).toFixed(3));
    }
  }
  function xa() {
    if (je) {
      cancelAnimationFrame(je.frame);
      for (const { el: y } of je.signs) y.remove();
      je = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Wr() {
    const { a: y, anchor: T } = je, D = Math.round(je.head - tr(y));
    if (xa(), y.rows !== s) {
      for (const [H, ne] of Array.from(l)) ge(H, ne);
      Be(), u.length = 0, s.length = 0;
      for (const H of y.rows) {
        s.push(H);
        for (const ne of xl(H, r, X, p)) o.push(ne);
      }
      h = y.packed, A = y.whole, ke(Z());
    }
    if (mn = null, !G) {
      oe = D;
      return;
    }
    window.scrollY !== D && window.scrollTo(0, D), At = oe = window.scrollY, se = performance.now(), $ = 0, va = { anchor: T, y: window.scrollY }, Rt(), a.laid?.(), it() && xt();
  }
  function ia() {
    je && (je.a = la(N), Wr());
  }
  async function xr() {
    const y = ++j;
    W = !0, le({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const We = Gn(s, ye(), ye() + window.innerHeight * (1 + Pl));
      return We ? s[We[1]].to : 0;
    }, D = [], H = /* @__PURE__ */ new Map(), ne = () => {
      if (!te || window.scrollY <= 0) return D.length >= T();
      const We = er(), st = We.filter((nt) => H.has(nt.id)).map((nt) => H.get(nt.id));
      return st.length * 2 > We.length && D.length >= Math.max(...st) + 2 * oa().length;
    };
    let pe = null, Se = !1;
    try {
      do {
        const st = await a.fetchPage(pe);
        if (y !== j) return;
        pe === null && (b = st.parts ?? null);
        for (const nt of st.photos) {
          if (te) for (const Ot of nt.m ?? [nt]) H.set(Ot.id, D.length);
          D.push(nt);
        }
        pe = st.next, zt(st);
      } while (pe !== null && !ne());
      const We = te ? er() : null;
      te = !1, W = !1, z = pe, B = pe === null, Kn(() => {
        r.length = 0, m.length = 0, de(D);
      }, We);
    } catch (We) {
      Se = !0, y === j && le({ error: String(We) });
    } finally {
      y === j && (Se && (W = !1), le({ loading: !1, count: r.length, exhausted: Z(), total: F, tiles: I, stacked: E }), Se || bt());
    }
  }
  function Yr() {
    if (!G) return;
    const y = n.clientWidth;
    y === X || y <= 0 || (X = y, Kn());
  }
  let Ur = !1, nn = null, Ca = 0, Jn = null, Wa = !1;
  function ee(y, T) {
    const D = n.getBoundingClientRect();
    return { x: y - D.left, y: T - D.top };
  }
  function ze(y) {
    Jn || (Jn = document.createElement("div"), Jn.className = "marquee", n.appendChild(Jn)), Jn.hidden = !1, Jn.style.width = y.right - y.left + "px", Jn.style.height = y.bottom - y.top + "px", Jn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function qe() {
    if (!nn) return;
    const { x: y, y: T } = ee(nn.cx, nn.cy);
    if (!nn.live) {
      if (Math.abs(y - nn.ax) < Uc && Math.abs(T - nn.ay) < Uc) return;
      nn.live = !0, a.sweepStart(nn.index === null ? null : r[nn.index], nn.index);
    }
    const D = {
      left: Math.min(nn.ax, y),
      right: Math.max(nn.ax, y),
      top: Math.min(nn.ay, T),
      bottom: Math.max(nn.ay, T)
    };
    ze(D), a.sweepMove(kl(s, r, X, D, p).map((H) => r[H]));
  }
  function Mt(y) {
    if (ia(), Wa = !1, !Ur || y.button !== 0 || y.shiftKey) return;
    const { x: T, y: D } = ee(y.clientX, y.clientY), ne = kl(s, r, X, { left: T, top: D, right: T, bottom: D }, p);
    nn = {
      ax: T,
      ay: D,
      cx: y.clientX,
      cy: y.clientY,
      index: ne.length ? ne[0] : null,
      live: !1
    }, window.addEventListener("pointermove", It), window.addEventListener("pointerup", Kt), window.addEventListener("pointercancel", Kt);
  }
  function It(y) {
    nn && (nn.cx = y.clientX, nn.cy = y.clientY, !Ca && (Ca = requestAnimationFrame(() => {
      Ca = 0, qe();
    })));
  }
  function Kt(y) {
    if (!nn) return;
    window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Kt), window.removeEventListener("pointercancel", Kt), cancelAnimationFrame(Ca), Ca = 0, nn.cx = y.clientX, nn.cy = y.clientY, qe();
    const T = nn.live;
    nn = null, Jn && (Jn.hidden = !0), T && (Wa = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Mt);
  function dn(y) {
    const T = y.target.closest(".tile");
    if (T || !d) return T;
    const { x: D, y: H } = ee(y.clientX, y.clientY), [ne] = kl(s, r, X, { left: D, top: H, right: D, bottom: H }, p);
    return ne === void 0 ? null : (Rt(!0), l.get(ne) ?? null);
  }
  function Dn(y) {
    if (Wa) {
      Wa = !1;
      return;
    }
    const T = y.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], y);
      return;
    }
    const D = dn(y);
    if (!D || !n.contains(D)) return;
    const H = Number(D.dataset.index), ne = r[H];
    ne && a.activate && a.activate(ne, y, D, H);
  }
  n.addEventListener("click", Dn);
  let ar = null;
  const Kr = matchMedia("(prefers-reduced-motion: reduce)");
  function ca(y) {
    const T = En.get(y.target.closest(".tile"));
    for (const H of T?.cards ?? []) H.classList.remove("prompt");
    const D = y.type === "pointerover" && y.pointerType === "mouse" && !Kr.matches ? T?.deck : null;
    D !== ar && (ar?.open(!1), D?.open(!0), ar = D);
  }
  n.addEventListener("pointerover", ca), n.addEventListener("pointerleave", ca);
  const hn = new MutationObserver(g.redraw);
  hn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function yn(y) {
    const T = a.menu && dn(y);
    if (!T) return;
    const D = Number(T.dataset.index);
    r[D] && a.menu(r[D], y, T, D);
  }
  n.addEventListener("contextmenu", yn), window.addEventListener("scroll", ta, { passive: !0 });
  let Fn = 0;
  const rr = new ResizeObserver(() => {
    clearTimeout(Fn), Fn = setTimeout(Yr, 100);
  });
  rr.observe(n);
  const Gr = new IntersectionObserver(
    (y) => {
      G && y.some((T) => T.isIntersecting) && xt();
    },
    { rootMargin: "0px 0px " + Hc + "px 0px" }
  );
  Gr.observe(t);
  let Hs = 3, kr = 0;
  function ka() {
    !a.readAhead || a.sparing || Hs-- <= 0 || (fe = null, d = Z_(n, {
      next: (y) => G ? en(y) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Rt();
      },
      idle: Bt,
      lost: () => {
        d = null, xa(), Kn(), bt(), kr = setTimeout(() => {
          ka(), bt();
        }, bb);
      }
    }));
  }
  return X = n.clientWidth, xt(), ka(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, T = !1) {
      j++, te = !1;
      for (const D of U?.pictures ?? []) D.complete || D.removeAttribute("src");
      if (a.readAhead && r.length) {
        U = { order: y, beside: T, pictures: [] }, W = !0, Dt = qt();
        return;
      }
      W = !1, kn(y, T), Rt(), xt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const T = typeof y == "number" ? y : null;
      T !== F && (F = T, ue(), le({ total: F }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, T] of gt) a.fillHead(T, o[y], $e(o[y].at));
      if (a.fill)
        for (const [y, T] of l)
          a.fill(T, r[y]), yt(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, T = O, D = S, H = R) {
      U && (Object.assign(U, { order: D, beside: H }), [D, H] = [S, R]);
      const ne = y === p && D === S && H === R;
      if (!(ne && T === O)) {
        if (ne && (je || Ir())) {
          yr(T);
          return;
        }
        p = y, O = T, N = Es(T), S = D, R = H, X = n.clientWidth, Kn(), bt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== G && (G = y, ia(), clearTimeout(at), y && (window.scrollTo(0, oe), Yr(), Rt(!0), Y ? this.refresh() : it() ? xt() : bt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Y = !G, Y ? Promise.resolve() : (U ? this.reset(U.order, U.beside) : Dt = xr(), Dt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return te = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: r[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const T = (H) => H.id === y || H.m?.some((ne) => ne.id === y);
      let D = 0;
      for (; ; ) {
        for (; D < r.length; D++) if (T(r[D])) return D;
        if (m.length) {
          In();
          continue;
        }
        if (B) return -1;
        const H = r.length;
        if (await xt(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      je && (ia(), Rt(!0));
      const T = l.get(y);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), kb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (ia(); y >= h && !Z(); ) {
        const ne = h;
        if (await xt(), h === ne) break;
      }
      const T = s.find((ne) => ne.to > y);
      if (!T) return null;
      const D = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + T.top - D)), Rt(!0);
      const H = l.get(y);
      return H ? { item: r[y], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ia,
    unfold: In,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Ur = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const T = j, D = Nr(r, y, S);
      let H = y;
      for (; !ei(r, H, S); ) H--;
      for (; ; ) {
        const ne = $e(H), pe = r.length;
        if (Z() || H + ne.length < pe - zi) return { from: H, day: D, items: ne };
        if (await xt(), T !== j || r.length === pe) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, T) {
      return r.slice(Math.min(y, T), Math.max(y, T) + 1);
    },
    destroy() {
      j++, G = !1, n.removeEventListener("click", Dn), n.removeEventListener("pointerover", ca), n.removeEventListener("pointerleave", ca), hn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", yn), clearTimeout(at), n.removeEventListener("pointerdown", Mt), window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Kt), window.removeEventListener("pointercancel", Kt), window.removeEventListener("scroll", ta), rr.disconnect(), Gr.disconnect(), clearTimeout(Fn), clearTimeout(Le), clearTimeout(kr), cancelAnimationFrame(Tt), cancelAnimationFrame(ae), xa(), d?.destroy(), cancelAnimationFrame(Ca), Jn?.remove();
    }
  };
}
var Db = /* @__PURE__ */ M("<small> </small>"), Fb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), jb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function Zc(n, t) {
  Ft(t, !0);
  let a = re(t, "key", 3, ""), r = re(t, "grouped", 3, ""), s = re(t, "total", 3, null), o = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), i = re(t, "tall", 3, js), c = re(t, "active", 3, !0), u = re(t, "dated", 3, null), d = re(t, "dates", 3, "above"), g = re(t, "excludedDirs", 19, () => []), h = re(t, "selecting", 3, !1), m = re(t, "selectedKeys", 19, () => []), x = re(t, "onActivate", 3, () => {
  }), b = re(t, "onMenu", 3, null), p = re(t, "onDay", 3, () => {
  }), k = re(t, "onOverride", 3, async () => null), S = re(t, "onExcludeFolder", 3, () => {
  }), R = re(t, "onState", 3, () => {
  }), O = re(t, "onSweepStart", 3, () => {
  }), N = re(t, "onSweepMove", 3, () => {
  }), A = re(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ Q(null), F = /* @__PURE__ */ Q(null), I = /* @__PURE__ */ Q(null), E = null, B = "", W = "";
  const X = /* @__PURE__ */ q(() => new Set(m())), j = { null: "exclude", exclude: "include", include: "clear" };
  function ae(V) {
    const be = V.toLowerCase().startsWith(Ls.toLowerCase()) ? V.slice(Ls.length + 1) : V;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function le(V) {
    const be = document.createElement("div");
    be.className = "tile-path", V.appendChild(be);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", V.appendChild(Be);
    const $e = document.createElement("button");
    $e.className = "dirchip", $e.type = "button", $e.textContent = "Exclude folder", V.appendChild($e);
  }
  function G(V, be) {
    const Be = V.querySelector(".tile-path");
    Be && (Be.textContent = be.p ? ae(be.p) : "");
    const $e = V.querySelector(".dirchip");
    if ($e) {
      const _t = vd(be.p ?? ""), lt = _t !== "" && Ri(g(), _t);
      $e.hidden = _t === "", $e.disabled = lt, $e.dataset.state = lt ? "exclude" : "none", $e.title = lt ? `Already excluded: ${_t}` : `Exclude everything in ${_t}, subfolders too`;
    }
    const mt = V.querySelector(".chip");
    mt && (mt.dataset.state = be.o || "none", mt.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", mt.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ q(() => d() === "off" ? null : u()), _e = /* @__PURE__ */ q(() => d() === "beside"), Y = x_();
  let U = !0, te = !1;
  function Z() {
    if (U && e(z).clientWidth > 0) {
      const V = Es(i());
      Y.update(E.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), te, e(oe), e(_e), V), U = !1;
    }
    return Y;
  }
  const de = (V) => c() ? Z().dayAt(V) : void 0;
  let ke = /* @__PURE__ */ Q(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ie() {
    U = !0, e(oe) && requestIdleCallback(() => {
      e(z) && e(oe) && _(ke, Z() && te ? Y.months() : []);
    });
  }
  let ue = null;
  function ye(V) {
    const be = V.target.closest(".tile");
    if (!be || V.ctrlKey || V.altKey || V.metaKey) return;
    const Be = Number(be.dataset.index);
    if (V.key === "Tab" && V.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (V.key === "Enter" || V.key === " " && h()) {
      V.preventDefault(), V.repeat || x()(E.at(Be).item, be, Be, V.shiftKey);
      return;
    }
    const $e = Z().step(Be, V.key, window.innerHeight - e(z).offsetTop, ue);
    $e && (V.preventDefault(), ue = $e.goal, $e.at !== Be && Ye($e.at));
  }
  async function Ye(V) {
    ge(V), E.at(V).tile || await E.walkTo(V), E.focus(V);
  }
  function ge(V) {
    const { top: be, height: Be, lead: $e } = Y.rowOf(V), mt = be - $e, _t = Be + $e, lt = h() ? 78 : 14, Tt = mt + _t + e(z).offsetTop + lt - window.innerHeight;
    window.scrollY > mt ? window.scrollTo(0, mt) : window.scrollY < Tt && window.scrollTo(0, Tt);
  }
  function Ee() {
    E.finishZoom();
    const V = Z().firstBelow(window.scrollY);
    V >= 0 && Ye(V);
  }
  function ve(V) {
    const be = V.target.closest(".tile"), Be = be && E.at(Number(be.dataset.index)).item;
    if (!Be) return;
    const $e = Be.d ? vr(Be.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", Be.n > 1 ? `${$e}, stack of ${Be.n}` : $e);
  }
  function we() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Ee), e(z).addEventListener("keydown", ye), e(z).addEventListener("pointerdown", () => ue = null), e(z).addEventListener("focusin", ve);
  }
  function Je(V) {
    const be = document.createElement("span");
    be.className = "tick", V.appendChild(be);
  }
  function tt(V, be) {
    V.dataset.selected = e(X).has(Zo(be)) ? "on" : "off";
  }
  function Ge() {
    const V = document.createElement("div");
    V.className = "day", V.setAttribute("role", "heading"), V.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, V.append(be, Be), V;
  }
  function Ne(V, be, Be, $e) {
    const mt = tv(be, Be);
    V.replaceChildren(...["date", "weekday", "month", "year"].map((_t) => {
      const lt = document.createElement("span");
      return lt.className = _t, lt.textContent = mt[_t], lt;
    })), V.classList.toggle("first", Be), V.classList.toggle("leads", $e);
  }
  let Qe = /* @__PURE__ */ Q(
    null
    // the next part that is folded away
  ), Me = /* @__PURE__ */ Q(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Xe(V, be) {
    const Be = e(Me).find((_t) => _t.t === be), $e = document.createElement("strong");
    $e.textContent = Be?.title ?? "";
    const mt = document.createElement("span");
    mt.textContent = Be?.about ?? "", V.replaceChildren($e, ` ${Be?.photos.toLocaleString() ?? ""}`, mt), V.title = "";
  }
  function ot(V, { day: be, month: Be, w: $e, beside: mt, leads: _t, part: lt = 0 }, Tt) {
    V.classList.toggle("beside", mt === !0), V.classList.toggle("part", lt > 0);
    const [Le, ht] = V.children;
    if (Le.disabled = lt > 0, lt) return Xe(Le, lt);
    mt ? Ne(Le, be, Be, _t) : Le.replaceChildren(...nv(be, Be, $e).flatMap(([xe, Oe], Ue) => {
      const Pe = document.createElement("strong");
      return Pe.textContent = xe, [Ue ? " · " : "", Pe, Oe && " " + Oe];
    }));
    const Nt = be ? vr(be) : "No date";
    Le.title = h() || !be ? "" : `See only ${Nt}`;
    const Rt = h() ? Tt.filter((xe) => e(X).has(Zo(xe))).length : 0, kt = Rt ? Rt === Tt.length ? "all" : "some" : "none";
    ht.dataset.state = kt, ht.title = kt === "all" ? "Deselect the whole day" : "Select the whole day", ht.setAttribute("aria-label", `Select the whole day, ${Nt}`), ht.setAttribute("aria-pressed", kt === "some" ? "mixed" : String(kt === "all"));
  }
  wn(() => (E = Ib(e(z), e(F), {
    fetchPage: (V) => t.fetchPage(V),
    thumbHash: Ei,
    average: Kv,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Je,
    fill: o() ? G : tt,
    look: bn(() => l()),
    tall: bn(() => i()),
    order: bn(() => e(oe)),
    beside: bn(() => e(_e)),
    folded: (V, be) => {
      _(Qe, V, !0), _(Me, be ?? []);
    },
    makeHead: Ge,
    fillHead: ot,
    head: ({ day: V, at: be, part: Be }, $e) => {
      !Be && $e.target.closest(".day-all, .day-name") && p()(V, be);
    },
    laid: ie,
    menu: b() ? (V, be, Be, $e) => {
      be.preventDefault(), b()(V, Be, $e, be.clientX, be.clientY);
    } : null,
    onState: (V) => {
      te = V.exhausted ?? te, ie(), R()(V);
    },
    sweepStart: (V, be) => O()(V, be),
    sweepMove: (V) => N()(V),
    sweepEnd: () => A()(),
    activate: async (V, be, Be, $e) => {
      if (be.target.closest(".dirchip")) {
        S()(V);
        return;
      }
      if (!be.target.closest(".chip")) {
        x()(V, Be, $e, be.shiftKey);
        return;
      }
      const mt = j[V.o ?? "null"];
      V.o = await k()(V, mt), G(Be, V);
    }
  }), B = a(), W = r(), E.setSweeping(h()), E.setActive(c()), o() || we(), () => E?.destroy())), Pt(() => {
    E?.setSweeping(h());
  }), Pt(() => {
    const V = a(), be = r(), Be = s(), $e = c(), mt = l(), _t = i(), lt = e(oe), Tt = e(_e);
    E && (E.setActive($e), $e && (U = !0, V !== B ? (B = V, _(ke, []), E.setLook(mt, _t), E.reset(lt, Tt)) : (E.setLook(mt, _t, lt, Tt), be !== W && E.regroup()), W = be, Be !== null && E.setTotal(Be)));
  });
  function wt() {
    E?.finishZoom();
  }
  function Ie(V) {
    return E?.walkTo(V);
  }
  function Ve() {
    return E?.refresh();
  }
  function fe(V) {
    return E?.at(V);
  }
  function me(V) {
    E?.focus(V);
  }
  async function Te(V) {
    return await E?.indexOf(V) ?? -1;
  }
  function Fe(V) {
    E?.flash(V);
  }
  function at(V, be) {
    return E?.itemsBetween(V, be) ?? [];
  }
  async function vt(V) {
    return await E?.dayAround(V) ?? { from: V, day: null, items: [] };
  }
  let At = "";
  Pt(() => {
    const V = g().join(`
`);
    !E || V === At || (At = V, E.refill());
  });
  let se = null, $ = !1;
  Pt(() => {
    const V = m(), be = h();
    !E || V === se && be === $ || (se = V, $ = be, E.refill());
  });
  var Ae = {
    finishZoom: wt,
    walkTo: Ie,
    refresh: Ve,
    tileAt: fe,
    focusTile: me,
    indexOf: Te,
    flash: Fe,
    itemsBetween: at,
    dayAround: vt
  }, De = jb();
  Lt("resize", pn, () => U = !0);
  var ct = Ze(De);
  {
    var yt = (V) => {
      {
        let be = /* @__PURE__ */ q(() => !c());
        A_(V, {
          dayAt: de,
          get months() {
            return e(ke);
          },
          get hidden() {
            return e(be);
          }
        });
      }
    };
    K(ct, (V) => {
      e(oe) && V(yt);
    });
  }
  var He = v(ct, 2);
  Un(He, (V) => _(I, V), () => e(I));
  var Ce = v(He, 2);
  let ut;
  var gt = f(Ce);
  Un(gt, (V) => _(F, V), () => e(F)), Un(Ce, (V) => _(z, V), () => e(z));
  var St = v(Ce, 2);
  {
    var ft = (V) => {
      const be = /* @__PURE__ */ q(() => e(Me).find((kt) => kt.t === e(Qe))), Be = /* @__PURE__ */ q(() => e(Me).filter((kt) => kt.t > e(Qe)));
      var $e = Fb(), mt = f($e), _t = f(mt), lt = v(_t), Tt = f(lt), Le = v(mt, 2), ht = f(Le), Nt = v(Le, 2);
      {
        var Rt = (kt) => {
          var xe = Db(), Oe = f(xe);
          C((Ue) => L(Oe, `Then ${Ue ?? ""}`), [
            () => e(Be).map((Ue) => `${Ue.photos.toLocaleString()} ${Ue.title.toLowerCase()}`).join(", ")
          ]), w(kt, xe);
        };
        K(Nt, (kt) => {
          e(Be).length && kt(Rt);
        });
      }
      C(
        (kt, xe) => {
          L(_t, `Show ${kt ?? ""} more: `), L(Tt, xe), L(ht, e(be)?.about);
        },
        [
          () => e(be)?.photos.toLocaleString(),
          () => e(be)?.title.toLowerCase()
        ]
      ), J("click", mt, () => E.unfold()), w(V, $e);
    };
    K(St, (V) => {
      e(Qe) !== null && c() && V(ft);
    });
  }
  return C(() => {
    he(He, "hidden", !c()), ut = Ke(Ce, 1, "canvas", null, ut, { selecting: h() }), he(Ce, "hidden", !c());
  }), w(n, De), jt(Ae);
}
Wt(["click"]);
const Dd = "photos.stack", Jc = { on: !0, level: null };
function Bb(n) {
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
function Hb() {
  return Bb(localStorage.getItem(Dd));
}
function Qc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Dd, JSON.stringify(a)), a;
}
function qb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function zl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Wb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Yb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Ub = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Kb = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Gb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Xb = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Vb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Zb = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Jb = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Qb(n, t) {
  Ft(t, !0);
  let a = re(t, "rows", 19, () => []), r = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function c(x) {
    const b = t.screen.id === 0 && r().find((p) => p.predicate === x.key)?.term;
    return b ? Go(b) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : gd(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = fa(), h = Ze(g);
  {
    var m = (x) => {
      var b = Jb(), p = f(b), k = f(p), S = f(k);
      {
        var R = (I) => {
          var E = Wb();
          w(I, E);
        };
        K(S, (I) => {
          e(i) && I(R);
        });
      }
      var O = v(S), N = f(O), A = v(O, 3);
      {
        var z = (I) => {
          var E = Yb(), B = f(E);
          C(() => L(B, t.screen.heading[1])), w(I, E);
        };
        K(A, (I) => {
          t.screen.heading[1] && I(z);
        });
      }
      var F = v(p);
      Et(F, 21, a, Ia, (I, E, B) => {
        const W = /* @__PURE__ */ q(() => e(u).get(e(E).key));
        var X = Zb();
        let j;
        var ae = f(X);
        {
          var le = (ge) => {
            const Ee = /* @__PURE__ */ q(() => l().has(e(E).key));
            var ve = Kb(), we = f(ve);
            let Je;
            var tt = f(we);
            {
              var Ge = (Ne) => {
                var Qe = Ub();
                w(Ne, Qe);
              };
              K(tt, (Ne) => {
                e(Ee) && Ne(Ge);
              });
            }
            C(
              (Ne) => {
                Je = Ke(we, 1, "check svelte-1v3p82v", null, Je, { on: e(Ee) }), he(we, "aria-checked", e(Ee)), he(we, "aria-label", `Tick ${Ne ?? ""}`);
              },
              [() => c(e(E))]
            ), J("click", we, (Ne) => {
              Ne.stopPropagation(), t.oncheck(e(E), B, Ne.shiftKey);
            }), w(ge, ve);
          };
          K(ae, (ge) => {
            e(i) && ge(le);
          });
        }
        var G = v(ae), oe = f(G), _e = f(oe);
        {
          var Y = (ge) => {
            var Ee = Gb(), ve = f(Ee);
            C(() => {
              he(Ee, "aria-label", d[e(W)]), he(ve, "d", e(W) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), w(ge, Ee);
          };
          K(_e, (ge) => {
            e(W) && ge(Y);
          });
        }
        var U = v(oe, 2);
        {
          var te = (ge) => {
            var Ee = Xb(), ve = f(Ee);
            C(
              (we) => {
                he(Ee, "aria-pressed", o() === e(E).key), L(ve, we);
              },
              [() => c(e(E))]
            ), w(ge, Ee);
          }, Z = (ge) => {
            var Ee = fn();
            C((ve) => L(Ee, ve), [() => c(e(E))]), w(ge, Ee);
          };
          K(U, (ge) => {
            t.screen.sheet !== !1 ? ge(te) : ge(Z, -1);
          });
        }
        var de = v(G), ke = f(de), ie = v(de), ue = f(ie), ye = v(ie);
        {
          var Ye = (ge) => {
            var Ee = Vb(), ve = f(Ee);
            C(() => L(ve, e(E).detail ?? "")), w(ge, Ee);
          };
          K(ye, (ge) => {
            t.screen.heading[1] && ge(Ye);
          });
        }
        C(
          (ge, Ee) => {
            j = Ke(X, 1, "svelte-1v3p82v", null, j, {
              picked: o() === e(E).key,
              clickable: t.screen.sheet !== !1
            }), Ke(oe, 1, `mark ${e(W) ?? "" ?? ""}`, "svelte-1v3p82v"), he(oe, "title", d[e(W)] ?? ""), L(ke, ge), L(ue, Ee);
          },
          [() => pt(e(E).paths), () => $n(e(E).bytes)]
        ), J("click", X, () => t.onpick(e(E))), w(I, X);
      }), C(() => L(N, t.screen.heading[0] ?? "")), w(x, b);
    };
    K(h, (x) => {
      a().length && x(m);
    });
  }
  w(n, g), jt();
}
Wt(["click"]);
var $b = /* @__PURE__ */ Vn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), ew = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), tw = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), nw = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function $c(n, t) {
  Ft(t, !0);
  let a = re(t, "error", 3, !1), r = re(t, "action", 3, null), s = re(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  wn(() => (c(), i));
  var u = nw();
  let d;
  var g = f(u);
  {
    var h = (R) => {
      var O = $b();
      w(R, O);
    };
    K(g, (R) => {
      a() && R(h);
    });
  }
  var m = v(g, 2), x = f(m), b = v(m, 2);
  {
    var p = (R) => {
      var O = ew(), N = f(O);
      C(() => L(N, r().label)), J("click", O, () => {
        r().run(), s()();
      }), w(R, O);
    };
    K(b, (R) => {
      r() && R(p);
    });
  }
  var k = v(b, 2);
  {
    var S = (R) => {
      var O = tw();
      J("click", O, () => s()()), w(R, O);
    };
    K(k, (R) => {
      a() && R(S);
    });
  }
  Rn(u, (R) => Pn?.(R)), C(() => {
    d = Ke(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(x, t.text);
  }), Lt("pointerenter", u, i), Lt("pointerleave", u, c), J("focusin", u, i), J("focusout", u, c), ya(1, u, () => Cs, () => ({ duration: 180 })), ya(2, u, () => Cs, () => ({ duration: 120 })), w(n, u), jt();
}
Wt(["focusin", "focusout", "click"]);
var aw = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), rw = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), sw = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), ow = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), lw = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), iw = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), cw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), uw = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), dw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), fw = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), hw = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function vw(n, t) {
  Ft(t, !0);
  let a = re(t, "version", 3, 0), r = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set()));
  async function d(k) {
    _(c, new Set(e(c)).add(k), !0);
    const S = await t.onload(k), R = new Map(e(l)), O = new Set(e(u));
    S ? (R.set(k, S), O.delete(k)) : O.add(k), _(l, R, !0), _(u, O, !0), _(c, new Set([...e(c)].filter((N) => N !== k)), !0);
  }
  function g(k) {
    if (e(i).has(k)) {
      _(i, new Set([...e(i)].filter((S) => S !== k)), !0);
      return;
    }
    _(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let h = -1;
  Pt(() => {
    const k = a();
    if (k !== h) {
      h = k, e(i).has(t.root) || _(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const m = /* @__PURE__ */ q(() => {
    const k = [], S = (A, z, F, I, E, B) => {
      const W = e(l).get(A), X = e(i).has(A);
      if (k.push({
        key: A,
        name: z,
        depth: F,
        paths: I,
        bytes: E,
        deeper: B,
        expanded: X,
        here: W?.here ?? null,
        truncated: !!W?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ri(r(), A)
      }), !(!X || !W))
        for (const j of W.children)
          S(j.path, j.name, F + 1, j.paths, j.bytes, j.deeper);
    }, R = e(l).get(t.root), O = R ? R.children.reduce((A, z) => A + z.paths, 0) + R.here.paths : 0, N = R ? R.children.reduce((A, z) => A + z.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, O, N, !0), k;
  }), x = 8;
  var b = hw(), p = v(f(b), 2);
  Et(p, 17, () => e(m), (k) => k.key, (k, S) => {
    var R = fw(), O = Ze(R);
    let N;
    var A = f(O);
    let z;
    var F = v(A, 2);
    {
      var I = (ie) => {
        var ue = rw(), ye = f(ue);
        {
          var Ye = (Ee) => {
            var ve = fn("…");
            w(Ee, ve);
          }, ge = (Ee) => {
            var ve = aw(), we = f(ve);
            C(() => he(we, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), w(Ee, ve);
          };
          K(ye, (Ee) => {
            e(S).loading ? Ee(Ye) : Ee(ge, -1);
          });
        }
        C(() => {
          he(ue, "aria-expanded", e(S).expanded), he(ue, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), he(ue, "title", e(S).expanded ? "Close" : "Open");
        }), J("click", ue, () => g(e(S).key)), w(ie, ue);
      }, E = (ie) => {
        var ue = sw();
        w(ie, ue);
      };
      K(F, (ie) => {
        e(S).deeper ? ie(I) : ie(E, -1);
      });
    }
    var B = v(F, 2);
    {
      var W = (ie) => {
        var ue = ow(), ye = f(ue);
        C(() => L(ye, e(S).key)), w(ie, ue);
      }, X = (ie) => {
        var ue = lw(), ye = f(ue);
        C(() => {
          he(ue, "title", `Show the kept files in ${e(S).key ?? ""}`), L(ye, e(S).name);
        }), J("click", ue, () => t.onpick(e(S))), w(ie, ue);
      };
      K(B, (ie) => {
        e(S).depth === 0 ? ie(W) : ie(X, -1);
      });
    }
    var j = v(B, 2), ae = f(j), le = v(j, 2), G = f(le), oe = v(le, 2), _e = f(oe);
    {
      var Y = (ie) => {
        var ue = iw();
        C(() => {
          ue.disabled = o() || e(S).excluded, he(ue, "aria-label", `Exclude ${e(S).name ?? ""}`), he(ue, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), J("click", ue, () => t.onexclude(e(S))), w(ie, ue);
      };
      K(_e, (ie) => {
        e(S).depth > 0 && ie(Y);
      });
    }
    var U = v(O, 2);
    {
      var te = (ie) => {
        var ue = cw();
        let ye;
        C((Ye) => ye = Xt(ue, "", ye, Ye), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), w(ie, ue);
      }, Z = (ie) => {
        var ue = uw();
        let ye;
        var Ye = f(ue);
        C(
          (ge, Ee, ve) => {
            ye = Xt(ue, "", ye, ge), L(Ye, `${Ee ?? ""} files directly inside · ${ve ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
            }),
            () => pt(e(S).here.paths),
            () => $n(e(S).here.bytes)
          ]
        ), w(ie, ue);
      };
      K(U, (ie) => {
        e(S).expanded && e(S).failed ? ie(te) : e(S).expanded && e(S).here && e(S).here.paths > 0 && ie(Z, 1);
      });
    }
    var de = v(U, 2);
    {
      var ke = (ie) => {
        var ue = dw();
        let ye;
        C((Ye) => ye = Xt(ue, "", ye, Ye), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), w(ie, ue);
      };
      K(de, (ie) => {
        e(S).truncated && ie(ke);
      });
    }
    C(
      (ie, ue, ye) => {
        N = Ke(O, 1, "row svelte-pucy57", null, N, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), z = Xt(A, "", z, ie), L(ae, ue), L(G, ye);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, x) * 11}px` }),
        () => pt(e(S).paths),
        () => $n(e(S).bytes)
      ]
    ), w(k, R);
  }), w(n, b), jt();
}
Wt(["click"]);
var gw = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), pw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), mw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), _w = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), bw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), ww = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), yw = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), xw = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function kw(n, t) {
  Ft(t, !0);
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
        ["headerSide", "Sides", 0, (W) => Math.floor(W / 2), 1],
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
  let i = /* @__PURE__ */ Q(Gt(cv())), c = /* @__PURE__ */ Q(!0), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(Gt(Ti())), g = /* @__PURE__ */ Q(Gt(window.innerWidth));
  const h = (W) => e(d) === "light" ? W.light : W.dark, m = (W) => W in es ? es : fr, x = (W) => `rgba(${W.r}, ${W.g}, ${W.b}, ${W.a})`, b = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
  wn(() => {
    const W = localStorage.getItem(a);
    if (W)
      try {
        _(i, ml(JSON.parse(W)), !0);
        return;
      } catch {
      }
    ki();
  });
  function p(W) {
    _(i, ml({ ...e(i), ...W }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function k(W) {
    _(i, ml(W), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function S(W) {
    p({ [W]: m(W)[W] });
  }
  function R() {
    _(d, Ai(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(b)), _(u, !0);
  }
  var N = xw();
  let A;
  var z = f(N), F = v(f(z), 4), I = f(F), E = v(z, 2);
  {
    var B = (W) => {
      var X = yw();
      {
        const Je = (Ge, Ne = $t, Qe = $t, Me = $t) => {
          var Xe = gw();
          let ot;
          C(() => {
            ot = Ke(Xe, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Qe() }), he(Xe, "aria-label", `Reset ${Ne() ?? ""}`);
          }), J("click", Xe, function(...wt) {
            Me()?.apply(this, wt);
          }), w(Ge, Xe);
        };
        var j = v(f(X), 2);
        Et(j, 17, () => r, Ia, (Ge, Ne) => {
          var Qe = mw(), Me = f(Qe), Xe = f(Me), ot = v(Me, 2), wt = f(ot), Ie = v(ot, 2);
          Et(Ie, 17, () => e(Ne).rows, Ia, (Ve, fe) => {
            var me = /* @__PURE__ */ q(() => ss(e(fe), 5));
            let Te = () => e(me)[0], Fe = () => e(me)[1], at = () => e(me)[2], vt = () => e(me)[3], At = () => e(me)[4];
            const se = /* @__PURE__ */ q(() => e(i)[Te()] !== m(Te())[Te()]), $ = /* @__PURE__ */ q(() => typeof vt() == "function" ? vt()(e(g)) : vt());
            var Ae = pw();
            let De;
            var ct = f(Ae), yt = f(ct), He = v(ct, 2), Ce = v(He, 2), ut = v(Ce, 2);
            Je(ut, Fe, () => e(se), () => () => S(Te())), C(() => {
              De = Ke(Ae, 1, "row svelte-1hh0fwb", null, De, { moved: e(se) }), L(yt, Fe()), he(He, "min", at()), he(He, "max", e($)), he(He, "step", At()), he(He, "aria-label", Fe()), dr(He, e(i)[Te()]), he(Ce, "min", at()), he(Ce, "max", e($)), he(Ce, "step", At()), he(Ce, "aria-label", `${Fe() ?? ""} value`), dr(Ce, e(i)[Te()]);
            }), J("input", He, (gt) => p({ [Te()]: Number(gt.currentTarget.value) })), J("input", Ce, (gt) => p({ [Te()]: Number(gt.currentTarget.value) })), w(Ve, Ae);
          }), C(() => {
            L(Xe, e(Ne).title), L(wt, e(Ne).note);
          }), w(Ge, Qe);
        });
        var ae = v(j, 2), le = f(ae), G = v(ae, 2), oe = f(G), _e = v(G, 2);
        Et(_e, 17, () => iv, Ia, (Ge, Ne) => {
          const Qe = /* @__PURE__ */ q(() => h(e(Ne))), Me = /* @__PURE__ */ q(() => e(i)[e(Qe)]), Xe = /* @__PURE__ */ q(() => e(Ne).base[e(Qe)]);
          var ot = bw(), wt = f(ot), Ie = f(wt), Ve = v(Ie), fe = f(Ve), me = v(wt, 2), Te = f(me), Fe = v(me, 2);
          Et(Fe, 17, () => o, Ia, (se, $) => {
            var Ae = /* @__PURE__ */ q(() => ss(e($), 3));
            let De = () => e(Ae)[0], ct = () => e(Ae)[1], yt = () => e(Ae)[2];
            const He = /* @__PURE__ */ q(() => e(Me)[De()] !== e(Xe)[De()]);
            var Ce = _w();
            let ut;
            var gt = f(Ce), St = f(gt), ft = v(gt, 2), V = v(ft, 2), be = v(V, 2);
            Je(be, ct, () => e(He), () => () => p({
              [e(Qe)]: { ...e(Me), [De()]: e(Xe)[De()] }
            })), C(() => {
              ut = Ke(Ce, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), L(St, ct()), he(ft, "max", yt()), he(ft, "step", yt() === 1 ? 0.01 : 1), he(ft, "aria-label", `${e(d) ?? ""} ${s[e(Ne).dark].title ?? ""} ${ct() ?? ""}`), dr(ft, e(Me)[De()]), he(V, "max", yt()), he(V, "step", yt() === 1 ? 0.01 : 1), he(V, "aria-label", `${e(d) ?? ""} ${s[e(Ne).dark].title ?? ""} ${ct() ?? ""} value`), dr(V, e(Me)[De()]);
            }), J("input", ft, (Be) => p({
              [e(Qe)]: {
                ...e(Me),
                [De()]: Number(Be.currentTarget.value)
              }
            })), J("input", V, (Be) => p({
              [e(Qe)]: {
                ...e(Me),
                [De()]: Number(Be.currentTarget.value)
              }
            })), w(se, Ce);
          });
          var at = v(Fe, 2);
          let vt;
          var At = f(at);
          C(
            (se, $) => {
              L(Ie, `${s[e(Ne).dark].title ?? ""} `), L(fe, e(d)), L(Te, s[e(Ne).dark].note), vt = Xt(at, "", vt, se), L(At, $);
            },
            [
              () => ({ background: x(e(Me)) }),
              () => x(e(Me))
            ]
          ), w(Ge, ot);
        });
        var Y = v(_e, 2), U = v(f(Y), 4);
        let tt;
        var te = f(U), Z = f(te), de = v(te, 2);
        Je(de, () => "Blur at the edge", () => e(i).blurEdge !== es.blurEdge, () => () => S("blurEdge"));
        var ke = v(Y, 2), ie = v(f(ke), 4);
        Et(ie, 21, () => l, Ia, (Ge, Ne) => {
          var Qe = /* @__PURE__ */ q(() => ss(e(Ne), 2));
          let Me = () => e(Qe)[0], Xe = () => e(Qe)[1];
          var ot = ww(), wt = f(ot), Ie = f(wt), Ve = v(wt);
          C(() => {
            L(Ie, Me()), L(Ve, ` — ${Xe() ?? ""}`);
          }), w(Ge, ot);
        });
        var ue = v(ke, 2), ye = v(f(ue), 4), Ye = f(ye), ge = v(Ye, 2), Ee = v(ge, 2), ve = f(Ee), we = v(ye, 2);
        C(() => {
          L(le, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(oe, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), tt = Ke(U, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: e(i).blurEdge !== es.blurEdge }), Rh(Z, e(i).blurEdge), L(ve, e(u) ? "Copied" : "Copy"), dr(we, e(b));
        }), J("click", G, R), J("change", Z, (Ge) => p({ blurEdge: Ge.currentTarget.checked })), J("click", Ye, () => k(fr)), J("click", ge, () => k(es)), J("click", Ee, O);
      }
      w(W, X);
    };
    K(E, (W) => {
      e(c) && W(B);
    });
  }
  C(() => {
    A = Ke(N, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), he(F, "title", e(c) ? "Fold away" : "Open"), L(I, e(c) ? "–" : "+");
  }), ed("innerWidth", (W) => _(g, W, !0)), J("click", F, () => _(c, !e(c))), w(n, N), jt();
}
Wt(["click", "input", "change"]);
function Ol(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Sw(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Mw(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Ew = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Tw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Aw = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Rw = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Pw = /* @__PURE__ */ M("<h2> </h2>"), zw = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Ow = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Cw = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Lw = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), Nw = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Iw = /* @__PURE__ */ M("<!> <!> <!>", 1), Dw = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Fw = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), jw = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Bw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Hw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), qw = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Ww = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Yw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Uw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Kw = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Gw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Xw = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Vw = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Zw(n, t) {
  Ft(t, !0);
  const a = location.pathname === "/tune", r = new ep("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? Am : j1);
  let o = /* @__PURE__ */ Q("grid"), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Q(Gt([])), u = /* @__PURE__ */ Q(null), d = /* @__PURE__ */ Q(null), g = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Q(null), m = /* @__PURE__ */ Q(null), x = /* @__PURE__ */ Q(null), b = /* @__PURE__ */ Q(null), p = /* @__PURE__ */ Q(null), k = /* @__PURE__ */ Q(!1), S = /* @__PURE__ */ Q(!1), R = /* @__PURE__ */ Q(!1), O = /* @__PURE__ */ Q(!1), N = /* @__PURE__ */ Q(Gt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ Q(null), z = /* @__PURE__ */ Q(null), F = /* @__PURE__ */ Q(null), I = /* @__PURE__ */ Q(0);
  function E() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let B = /* @__PURE__ */ Q(null), W = /* @__PURE__ */ Q(Gt(E())), X = /* @__PURE__ */ Q("newest");
  const j = /* @__PURE__ */ q(() => e(X) === "newest" || e(X) === "oldest");
  let ae = /* @__PURE__ */ Q(Gt(
    yp()
    // how much each style counts in Best photos, remembered too
  ));
  const le = /* @__PURE__ */ q(() => e(B)?.mix?.sorts.includes(e(X)) ? e(B).mix.groups : null);
  let G = /* @__PURE__ */ Q(Gt(
    av()
    // "above" their days, "beside" them, or "off"
  )), oe = /* @__PURE__ */ Q(Gt(Hb())), _e = /* @__PURE__ */ Q(Gt(
    i1()
    // how large the photographs are drawn, remembered too
  )), Y = /* @__PURE__ */ Q(null), U = /* @__PURE__ */ Q(null), te = /* @__PURE__ */ Q(null), Z = /* @__PURE__ */ Q(null), de = /* @__PURE__ */ Q(Gt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ke = /* @__PURE__ */ q(() => e(te) ? e(Z) : e(U)), ie = /* @__PURE__ */ q(() => e(te) ? e(de) : e(N)), ue = /* @__PURE__ */ q(() => e(o) === "grid" && !e(te) && e(N).total === null ? e(z) : null);
  let ye = /* @__PURE__ */ Q(null), Ye = /* @__PURE__ */ Q(!1), ge = /* @__PURE__ */ Q(Gt([])), Ee = /* @__PURE__ */ Q(null), ve = null;
  const we = /* @__PURE__ */ q(() => cc[e(l)]), Je = /* @__PURE__ */ q(() => e(we).table !== !1), tt = /* @__PURE__ */ q(() => e(Je) || e(we).tree === !0), Ge = /* @__PURE__ */ q(() => e(we).sheet !== !1 && (e(d) !== null || !e(tt))), Ne = /* @__PURE__ */ q(() => ({
    sort: e(X),
    ...e(le) && { mix: hc(fc(e(ae), e(le))) },
    ...Object.fromEntries(Object.entries(e(W)).filter(([, P]) => P.length > 0))
  })), Qe = /* @__PURE__ */ q(() => ({ ...e(Ne), ...zl(e(oe)) })), Me = /* @__PURE__ */ q(() => e(W).kind?.length ? { kind: e(W).kind } : {}), Xe = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(te)?.day, ...e(Me) })), ot = /* @__PURE__ */ q(() => ({ ...e(Xe), ...zl(e(oe)) })), wt = /* @__PURE__ */ q(() => e(oe).on ? "deck" : "plain"), Ie = /* @__PURE__ */ q(() => e(ge).map((P) => P.key)), Ve = /* @__PURE__ */ q(() => b_(e(ge))), fe = /* @__PURE__ */ q(() => Ld(e(oe)));
  Pt(() => {
    e(fe), bn(() => {
      _(ge, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && _(F, null);
    });
  }), Pt(() => {
    e(Qe), bn(() => {
      _(Ee, null);
    });
  });
  const me = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Te = /* @__PURE__ */ q(() => me(e(Ne))), Fe = /* @__PURE__ */ q(() => me(e(Qe))), at = /* @__PURE__ */ q(() => e(we).rule === !1 || e(g).size === 0 ? [] : e(c).filter((P) => e(g).has(P.key)).map((P) => e(we).toRule(P, e(i))).filter((P) => P && gd(e(m)?.rules ?? [], P) !== "exclude")), vt = /* @__PURE__ */ q(() => (e(m)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), At = Vh();
  function se(P, ce = null) {
    const { text: Re, again: dt, soon: Ct } = Km(P, gn);
    if (gn && ce && dt && e(o) === "grid" && !e(te) && e(N).total === null) {
      const an = String(P).includes("/api/") ? "Your photos did not load" : Re;
      _(
        z,
        {
          text: an,
          soon: Ct,
          retries: new Set(e(z)?.retries).add(ce)
        },
        !0
      );
      return;
    }
    const cn = new Set(e(A)?.retries);
    ce && dt && cn.add(ce), _(A, { text: Re, retries: cn }, !0);
  }
  function $() {
    const { retries: P } = e(A);
    _(A, null);
    for (const ce of P) ce();
  }
  function Ae() {
    for (const P of e(z).retries) P();
  }
  Pt(() => {
    if (!e(ue)?.soon) return;
    const P = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(P);
  });
  async function De(P, ce = null) {
    try {
      return e(A)?.retries.size || _(A, null), await P();
    } catch (Re) {
      return se(Re, ce), null;
    }
  }
  function ct(P, { undo: ce = null } = {}) {
    _(F, { text: P, undo: ce }, !0);
  }
  const yt = () => e(ke)?.refresh();
  async function He(P) {
    const ce = await P;
    return e(A)?.retries.has(yt) && _(A, null), ce;
  }
  function Ce({ error: P, ...ce }) {
    return P && se(P, yt), ce;
  }
  const ut = ad(
    () => {
      _(S, !0), De(async () => {
        const P = e(d), ce = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Re, value: dt } = await At(() => Zt.counts(P, ce));
        Re || (_(m, dt, !0), _(x, P, !0));
      }).finally(() => {
        _(S, !1);
      });
    },
    220
  );
  async function gt() {
    _(b, "loading");
    const P = await De(() => Zt.files());
    _(b, P, !0), _(k, !1), _(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function St(P = !1) {
    if (e(o) !== "triage" || !e(Je)) {
      _(c, [], !0);
      return;
    }
    _(O, !0);
    const ce = e(we).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (ce.live = "1");
    const Re = await De(() => Zt.screen(e(we).name, ce));
    _(c, Re?.rows ?? [], !0), _(O, !1);
  }
  let ft = !1;
  Pt(() => {
    e(l), e(o), bn(() => {
      _(u, null), _(d, null), _(i, null), mt(), e(o) === "triage" && (St(), ut.now(), ft || (ft = !0, gt()));
    });
  }), Pt(() => {
    e(i), bn(() => {
      e(o) === "triage" && (mt(), St());
    });
  });
  async function V() {
    await De(
      async () => {
        _(B, await Zt.facets(), !0);
      },
      V
    );
  }
  wn(V), Pt(() => {
    if (!e(B)) return;
    const P = e(B).stacking?.levels ?? [];
    bn(() => {
      const ce = qb(e(oe), P);
      ce !== e(oe) && _(oe, Qc(ce), !0);
    });
  });
  function be(P, ce) {
    _(W, { ...e(W), [P]: ce }, !0);
  }
  function Be(P) {
    if (e(we).sheet !== !1) {
      if (e(we).drill && !e(i)) {
        _(u, P.key, !0), _(
          d,
          {
            ...e(we).toRule(P, null),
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
          ...e(we).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function $e(P, ce, Re) {
    const dt = new Set(e(g)), Ct = !dt.has(P.key), cn = Re && e(h) !== null ? e(c).findIndex((ln) => ln.key === e(h)) : -1, [an, rn] = cn < 0 ? [ce, ce] : cn < ce ? [cn, ce] : [ce, cn];
    for (let ln = an; ln <= rn; ln++)
      Ct ? dt.add(e(c)[ln].key) : dt.delete(e(c)[ln].key);
    _(g, dt, !0), _(h, P.key, !0);
  }
  function mt() {
    _(g, /* @__PURE__ */ new Set(), !0), _(h, null);
  }
  function _t(P) {
    _(d, P, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(P = !1) {
    _(d, null), _(u, null), P && _(i, null), ut.now();
  }
  async function Tt() {
    _(
      k,
      !0
      // the distinct-content number now says so on its face
    ), fi(I), await St(), ut.now();
  }
  async function Le() {
    if (!e(d)) return;
    _(R, !0);
    const P = e(d).at === "end" ? void 0 : 0, ce = await De(() => Zt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      },
      P
    ));
    _(R, !1), ce && (_(d, null), _(u, null), await Tt());
  }
  async function ht() {
    const P = e(at);
    if (!P.length) {
      mt();
      return;
    }
    _(R, !0);
    for (const ce of P)
      if (!await De(() => Zt.addRule({
        column: ce.column,
        op: ce.op,
        value: ce.value,
        decision: "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      }))) break;
    _(R, !1), mt(), _(d, null), _(u, null), await Tt();
  }
  async function Nt(P) {
    if (!P || Ri(e(vt), P)) return;
    _(R, !0);
    const ce = await De(() => Zt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(we).id} ${e(we).title}`
    }));
    _(R, !1), ce && await Tt();
  }
  const Rt = (P) => Nt(vd(P.p ?? "")), kt = (P) => Nt(P.key);
  async function xe(P) {
    _(R, !0), await De(() => Zt.deleteRule(P.id)), _(R, !1), await Tt();
  }
  async function Oe(P, ce) {
    _(R, !0), await De(() => Zt.moveRule(P.id, ce)), _(R, !1), await Tt();
  }
  async function Ue() {
    await De(async () => {
      _(B, await Zt.facets(), !0);
    });
  }
  async function Pe(P, ce) {
    const Re = await De(() => Zt.override(P.s, ce));
    return Re ? (_(k, !0), ut(), Re.decision) : P.o ?? null;
  }
  let rt = /* @__PURE__ */ Q(null);
  const it = 15e3;
  let et = !1;
  const bt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Bt = gn && qm() && (bt || navigator.serviceWorker.controller) ? Wm({
    onState: (P) => _(rt, P, !0),
    onSaid: xt,
    views: Dt
  }) : null;
  function Dt() {
    const P = zl(e(oe)), ce = (Re) => ({
      sort: Re,
      ...e(B)?.mix?.sorts.includes(Re) && { mix: hc(fc(e(ae), e(B).mix.groups)) }
    });
    return [
      () => Yl("/api/facets"),
      ...[
        { ...ce("newest"), ...P },
        { ...ce("oldest"), ...P },
        { ...ce("best"), ...P },
        ...e(oe).on ? [ce("newest")] : []
      ].map((Re) => (dt) => Yl("/api/photos", xn(Re, dt)))
    ];
  }
  function xt({ signedOut: P, released: ce, changed: Re }) {
    P ? location.replace("/login") : ce && performance.now() < it && !e(Y) && !e(ye) && !e(Ye) && !e(te) && !window.scrollY ? location.reload() : Re && (et = !0, zt());
  }
  async function zt() {
    !et || e(Y) || (et = !1, e(te) && e(U)?.refresh(), e(ke)?.refresh(), _(B, await Zt.facets().catch(() => null) ?? e(B), !0));
  }
  Pt(() => {
    e(Y) || bn(zt);
  });
  let Ht = !1;
  Pt(() => {
    Ht || !Bt || !e(B) || e(N).total === null || (Ht = !0, Bt.start(bt).catch(() => {
    }));
  });
  async function qt() {
    const P = !!Bt?.halt();
    await De(() => Zt.signOut(P)) === null && Bt?.resume();
  }
  const xn = (P, ce) => ({ limit: ce ? 1e3 : 200, ...P, ...ce || {} });
  async function kn(P) {
    if (e(o) !== "grid") return Zt.page(e(d), P);
    const ce = e(Fe), Re = await He(Zt.photos(xn(e(Qe), P)));
    return e(ge).length && ce === e(Fe) && _(ge, m_(e(ge), Re.photos.map(ps)), !0), Re;
  }
  const Zn = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function In(P, ce, Re, dt = !1) {
    if (e(o) === "grid") {
      if (e(Ye) && !e(te)) {
        if (dt && e(Ee) !== null) {
          const Ct = e(U)?.itemsBetween(e(Ee), Re) ?? [];
          _(ge, El(e(ge), Ct.map(ps), !Jt(P)), !0);
        } else
          _(ge, Ac(e(ge), ps(P)), !0);
        _(Ee, Re, !0);
        return;
      }
      Vt(P, ce, Re);
      return;
    }
    De(() => Zt.revealOrigin(P.id));
  }
  function Vt(P, ce, Re) {
    _(
      Y,
      {
        name: P.k ?? null,
        frames: Zn(P),
        cover: P.id,
        origin: ce && Lb(ce),
        prints: ce ? Nb(ce) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Jt = (P) => e(ge).some((ce) => ce.key === Zo(P));
  function Sn(P, ce) {
    ve = {
      from: e(ge),
      adding: P === null || !Jt(P)
    }, ce !== null && _(Ee, ce, !0);
  }
  function Ha(P) {
    _(ge, El(ve.from, P.map(ps), ve.adding), !0);
  }
  function un() {
    ve = null;
  }
  function en() {
    _(ge, [], !0), _(Ee, null);
  }
  function tn() {
    const P = e(ge);
    en(), !(P.length < 2) && ct("Selection cleared", {
      undo: () => {
        _(Ye, !0), _(ge, P, !0);
      }
    });
  }
  function ea(P, ce) {
    _(Ye, !0), _(ge, Ac(e(ge), ps(P)), !0), _(Ee, ce, !0);
  }
  async function ta(P, ce = !1) {
    const Re = e(Fe), { from: dt, items: Ct } = await e(U)?.dayAround(P) ?? { from: P, items: [] };
    !Ct.length || Re !== e(Fe) || (_(Ye, !0), _(ge, El(e(ge), Ct.map(ps), ce || !Ct.every(Jt)), !0), _(Ee, dt, !0));
  }
  function mn(P, ce) {
    e(Ye) ? ta(ce) : P && Mt({ day: P }, ce);
  }
  const oa = /* @__PURE__ */ q(() => e(Y) !== null && Ol(e(Y).at, -1, e(ie).count, e(ie).exhausted) !== null), er = /* @__PURE__ */ q(() => e(Y) !== null && Ol(e(Y).at, 1, e(ie).count, e(ie).exhausted) !== null), Kn = 120;
  let je = !1, va = 0;
  async function Ir(P, ce = !1) {
    const Re = performance.now();
    if (!e(Y) || je || ce && Re - va < Kn) return;
    const dt = Ol(e(Y).at, P, e(ie).count, e(ie).exhausted);
    if (dt !== null) {
      va = Re, je = !0;
      try {
        const Ct = await e(ke)?.walkTo(dt);
        if (!Ct || !e(Y)) return;
        Vt(Ct.item, Ct.tile, dt), e(Y).still = !0;
      } finally {
        je = !1;
      }
    }
  }
  Pt(() => {
    const P = e(Y)?.at;
    if (P === void 0 || gn && !e(Y).still) return;
    const ce = setTimeout(
      () => {
        for (const Re of [P + 1, P - 1]) {
          const dt = Re >= 0 && Re < e(ie).count ? e(ke)?.tileAt(Re)?.item : null;
          dt && !(gn && dt.m) && (new Image().src = Yo(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(ce);
  });
  async function Dr() {
    const P = e(Y)?.at ?? null;
    _(Y, null), await Cr(), P !== null && e(ke)?.focusTile(P);
  }
  function wr(P) {
    De(() => Zt.revealPhoto(P.id));
  }
  let la = /* @__PURE__ */ Q(!1);
  const Fr = (P) => yr(() => Zt.fixStack(P));
  async function yr(P) {
    if (e(la)) return !1;
    _(la, !0);
    try {
      return await De(async () => (await P(), !0)) ? (e(
        te
        // hidden, so it waits until it is shown
      ) && e(U)?.refresh(), await e(ke)?.refresh(), !0) : !1;
    } finally {
      _(la, !1);
    }
  }
  async function tr(P, ce) {
    const { frames: Re, cover: dt, taken: Ct } = e(Y), cn = P === "cover" ? c0(Re, ce) : P === "remove" ? u0(ce) : d0(Re, Ct);
    if (!await Fr(cn)) return;
    ct(P === "reset" && Re.length === 1 ? "Put back in its stack" : jr[P]);
    const an = P === "remove" ? Re.filter((ln) => ln.id !== ce.id) : Re, rn = P === "cover" ? ce : an.find((ln) => ln.id === dt) ?? an[0];
    await fs(rn) && (e(Y).taken = P === "remove" ? [...Ct, ce.s] : P === "reset" ? [] : Ct);
  }
  async function fs(P) {
    if (!e(Y)) return !1;
    const ce = P ? await e(ke)?.indexOf(P.id) ?? -1 : -1;
    if (!e(Y)) return !1;
    if (ce < 0)
      return _(Y, null), !1;
    const { item: Re, tile: dt } = e(ke).tileAt(ce);
    return Vt(Re, dt, ce), e(Y).still = !0, !0;
  }
  const jr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Br = "out", nr = /* @__PURE__ */ q(() => e(W).kind?.includes(Br) ?? !1);
  async function Hr(P, ce) {
    if (!await yr(() => Zt.takeOut(P, ce))) return !1;
    ct(`${pt(P.length)} ${P.length === 1 ? "photo" : "photos"} ${ce ? "taken out" : "put back"}`, { undo: () => Hr(P, !ce) }), await V();
    const Re = e(B)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(nr) && !Re.some((dt) => dt.value === Br) && be("kind", []), !0;
  }
  async function Bs() {
    await Hr(e(ge).flatMap((P) => P.shas), !e(nr)) && en();
  }
  async function qr(P) {
    const { frames: ce, cover: Re } = e(Y);
    if (!await Hr([P.s], !e(nr))) return;
    const dt = ce.filter((Ct) => Ct.id !== P.id);
    await fs(dt.find((Ct) => Ct.id === Re) ?? dt[0]);
  }
  let qa = /* @__PURE__ */ Q([]), xa = !1;
  const Wr = /* @__PURE__ */ q(() => Sw(e(ge).length ? e(qa) : [], e(W)));
  Pt(() => {
    e(ge), (!gn || no) && bn(ia);
  });
  async function ia() {
    if (xa) return;
    xa = !0;
    let P = null;
    try {
      for (; P !== e(ge); )
        P = e(ge), _(qa, P.length ? (await Zt.whoIn(P.flatMap((ce) => ce.shas))).people : []);
    } catch {
      _(qa, []);
    } finally {
      xa = !1;
    }
  }
  async function xr({ id: P, name: ce }) {
    const Re = e(ge).flatMap((an) => an.shas);
    let dt;
    if (!await yr(async () => dt = await Zt.notIn(P, Re))) return;
    en(), ct(`${ce} taken off ${pt(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Yr(P, ce, Re, dt) }), await V();
    const Ct = e(B)?.dimensions.find((an) => an.name === "person")?.options ?? [], cn = Mw(e(W), Ct.map((an) => an.value));
    cn && be("person", cn);
  }
  async function Yr(P, ce, Re, dt) {
    await yr(() => Zt.undoNotIn(dt.undo)) && (ct(`${ce} put back`), await De(async () => {
      let Ct = !1;
      for (; ; ) {
        const { people: cn, matching: an } = await Zt.whoIn(Re);
        if (!an || cn.find((rn) => rn.id === P)?.photos >= dt.photos) break;
        Ct = !0, await new Promise((rn) => setTimeout(rn, 1e3));
      }
      Ct && await e(ke)?.refresh();
    }), await V());
  }
  async function Ur() {
    const [P] = e(ge)[0].ids, { photos: ce } = e(Ve);
    if (!await Fr(i0(e(ge)))) return;
    en(), ct(`Stacked ${pt(ce)} photos`);
    const Re = await e(U)?.indexOf(P) ?? -1;
    Re >= 0 && e(U).flash(Re);
  }
  function nn(P, ce, Re, dt, Ct) {
    _(ye, { item: P, tile: ce, at: Re, x: dt, y: Ct }, !0);
  }
  function Ca() {
    const P = e(ye)?.at ?? null;
    _(ye, null), P !== null && e(ke)?.focusTile(P);
  }
  function Jn({ item: P, tile: ce, at: Re }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => Vt(P, ce, Re)
      },
      ...e(te) ? [] : [
        {
          label: "Same day",
          run: () => Mt({ photo: P.id }, Re)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => wr(P) }],
      ...e(te) ? [] : [
        {
          label: Jt(P) ? "Deselect" : "Select",
          run: () => ea(P, Re)
        }
      ],
      ...e(Ye) && !e(te) && e(j) && e(G) !== "off" ? [{ label: "Select whole day", run: () => ta(Re, !0) }] : []
    ];
  }
  const Wa = (P) => Zt.day({ photo: P, ...e(Me) }).catch(() => null), ee = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ze(P, ce) {
    const Re = await De(() => Zt.day({ ...P, ...e(Me) }), ce);
    return Re && !Re.day && ct("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let qe = null;
  async function Mt(P, ce) {
    const Re = await ze(P, () => Mt(P, ce));
    if (!Re || e(te)) return;
    const dt = P.photo ?? null;
    _(Y, null), qe = ce, e(
      U
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", ee(Re.day)), _(te, { ...Re, photo: dt }, !0);
  }
  async function It(P) {
    const ce = await ze({ day: P }, () => It(P));
    !ce || !e(te) || (history.replaceState({ ...history.state, photo: null }, "", ee(ce.day)), _(te, { ...ce, photo: null }, !0));
  }
  function Kt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ee(null)), dn();
  }
  async function dn() {
    _(Y, null), _(ye, null), e(te) && (_(te, null), await Cr(), qe !== null && e(U)?.flash(qe), qe = null);
  }
  async function Dn() {
    const P = new URLSearchParams(location.search).get("day"), ce = P ? await ze({ day: P }, Dn) : null;
    if (!ce) {
      dn();
      return;
    }
    _(Y, null), _(ye, null), _(te, { ...ce, photo: history.state?.photo ?? null }, !0);
  }
  wn(Dn), Pt(() => {
    const P = e(te)?.photo, ce = e(Z);
    !P || !ce || bn(async () => {
      const Re = await ce.indexOf(P);
      Re < 0 || e(te)?.photo !== P || (await ce.walkTo(Re), ce.flash(Re));
    });
  });
  const ar = (P) => He(Zt.photos({ limit: 500, ...e(ot), ...P || {} }));
  async function Kr() {
    const { photos: P } = e(Ve);
    try {
      await navigator.clipboard.writeText(y_(
        {
          stacking: e(oe),
          sort: e(X),
          filters: e(W)
        },
        e(ge)
      )), ct(`Copied the ${P === 1 ? "id" : "ids"} of ${pt(P)} ${P === 1 ? "photo" : "photos"}`);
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
  function ca(P) {
    P.key !== "Escape" || e(o) !== "grid" || e(Y) || e(ye) || document.querySelector(".popover") || (e(te) ? Kt() : e(ge).length ? tn() : _(Ye, !1));
  }
  Pt(() => {
    document.title = e(te) ? `${vr(e(te).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var hn = Vw();
  Lt("popstate", pn, Dn), Lt("keydown", pn, ca, !0);
  var yn = Ze(hn);
  {
    var Fn = (P) => {
      var ce = Aw(), Re = f(ce);
      {
        var dt = (an) => {
          var rn = Ew();
          w(an, rn);
        }, Ct = (an) => {
          var rn = Tw(), ln = Ze(rn), Qn = f(ln), vn = v(ln, 2);
          C(() => L(Qn, e(ue).text)), J("click", vn, Ae), w(an, rn);
        };
        K(Re, (an) => {
          e(ue).soon ? an(dt) : an(Ct, -1);
        });
      }
      var cn = v(Re, 2);
      J("click", cn, qt), w(P, ce);
    }, rr = (P) => {
      var ce = fa(), Re = Ze(ce);
      {
        let dt = /* @__PURE__ */ q(() => e(j) ? e(G) : null), Ct = /* @__PURE__ */ q(() => !gn && e(oe).on && e(ge).length > 1 ? Ur : null), cn = /* @__PURE__ */ q(() => no ? Bs : null), an = /* @__PURE__ */ q(() => gn ? qt : null), rn = /* @__PURE__ */ q(() => no ? () => location.assign("/people") : null);
        mh(Re, () => e(s), (ln, Qn) => {
          Qn(ln, {
            get facets() {
              return e(B);
            },
            get filters() {
              return e(W);
            },
            get sort() {
              return e(X);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(oe);
            },
            get total() {
              return e(ie).total;
            },
            get tiles() {
              return e(ie).tiles;
            },
            get stacked() {
              return e(ie).stacked;
            },
            get loading() {
              return e(ie).loading;
            },
            get day() {
              return e(te);
            },
            onday: It,
            onleaveday: Kt,
            get selecting() {
              return e(Ye);
            },
            get selectedTally() {
              return e(Ve);
            },
            onfilter: be,
            onsort: (vn) => _(X, vn, !0),
            get mixes() {
              return e(le);
            },
            get mix() {
              return e(ae);
            },
            onmix: (vn) => _(ae, xp(vn), !0),
            ondates: (vn) => _(G, rv(vn), !0),
            onstack: (vn) => _(oe, Qc(vn), !0),
            get size() {
              return e(_e);
            },
            onzoom: (vn) => _(_e, c1(vn), !0),
            onclear: () => _(W, {}, !0),
            onselecting: (vn) => {
              _(Ye, vn, !0), vn || tn();
            },
            oncopy: Kr,
            get onstackthese() {
              return e(Ct);
            },
            get ontakeout() {
              return e(cn);
            },
            get seeingOut() {
              return e(nr);
            },
            get who() {
              return e(Wr);
            },
            onnot: xr,
            get fixing() {
              return e(la);
            },
            ondeselect: tn,
            ontriage: () => _(o, "triage"),
            get onsignout() {
              return e(an);
            },
            get onpeople() {
              return e(rn);
            },
            get keeping() {
              return e(rt);
            },
            onkeep: (vn) => Bt.keep(vn),
            onlookkeep: () => Bt.look()
          });
        });
      }
      w(P, ce);
    };
    K(yn, (P) => {
      e(ue) ? P(Fn) : e(o) === "grid" && P(rr, 1);
    });
  }
  var Gr = v(yn, 2);
  {
    var Hs = (P) => {
      kw(P, {});
    };
    K(Gr, (P) => {
      a && P(Hs);
    });
  }
  var kr = v(Gr, 2);
  let ka;
  var y = f(kr);
  {
    var T = (P) => {
      var ce = Dw(), Re = f(ce), dt = v(Re, 4);
      Et(dt, 21, () => cc, Ia, (Mn, Bn, Ua) => {
        var _n = Rw();
        let ua;
        var La = f(_n), sr = f(La), Hn = v(La, 1, !0);
        C(() => {
          ua = Ke(_n, 1, "nav svelte-1n46o8q", null, ua, { on: Ua === e(l) }), he(_n, "aria-current", Ua === e(l) ? "page" : void 0), L(sr, e(Bn).id), L(Hn, e(Bn).title);
        }), J("click", _n, () => _(l, Ua, !0)), w(Mn, _n);
      });
      var Ct = v(dt, 2);
      {
        var cn = (Mn) => {
          var Bn = Pw(), Ua = f(Bn);
          C(() => L(Ua, e(we).picker)), w(Mn, Bn);
        };
        K(Ct, (Mn) => {
          e(we).picker && Mn(cn);
        });
      }
      var an = v(Ct, 2);
      {
        var rn = (Mn) => {
          var Bn = Iw(), Ua = Ze(Bn);
          {
            var _n = (Hn) => {
              var na = Lw(), aa = f(na);
              {
                var Na = (Ga) => {
                  var Xa = zw(), ra = Ze(Xa), Va = /* @__PURE__ */ q(() => lt.bind(null, !0)), Ys = v(ra, 2), Us = f(Ys);
                  C(() => L(Us, `in ${e(i) ?? ""}`)), J("click", ra, function(...Ks) {
                    e(Va)?.apply(this, Ks);
                  }), w(Ga, Xa);
                }, Ka = (Ga) => {
                  var Xa = Cw(), ra = Ze(Xa), Va = f(ra), Ys = v(ra, 2);
                  {
                    var Us = (Ks) => {
                      var Hd = Ow();
                      w(Ks, Hd);
                    };
                    K(Ys, (Ks) => {
                      e(c)[0]?.scope === "whole inventory" && Ks(Us);
                    });
                  }
                  C(() => L(Va, e(we).relive)), J("click", ra, () => St(!0)), w(Ga, Xa);
                };
                K(aa, (Ga) => {
                  e(we).drill && e(i) ? Ga(Na) : Ga(Ka, -1);
                });
              }
              w(Hn, na);
            };
            K(Ua, (Hn) => {
              (e(we).drill && e(i) || e(we).relive) && Hn(_n);
            });
          }
          var ua = v(Ua, 2);
          {
            var La = (Hn) => {
              var na = Nw();
              w(Hn, na);
            };
            K(ua, (Hn) => {
              e(O) && Hn(La);
            });
          }
          var sr = v(ua, 2);
          {
            let Hn = /* @__PURE__ */ q(() => e(m)?.rules ?? []);
            Qb(sr, {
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
                return e(Hn);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: $e
            });
          }
          w(Mn, Bn);
        };
        K(an, (Mn) => {
          e(Je) && Mn(rn);
        });
      }
      var ln = v(an, 2);
      {
        var Qn = (Mn) => {
          vw(Mn, {
            get root() {
              return Ls;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(vt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(R);
            },
            onload: (Bn) => De(() => Zt.tree(Bn)),
            onpick: Be,
            onexclude: kt
          });
        };
        K(ln, (Mn) => {
          e(we).tree && Mn(Qn);
        });
      }
      var vn = v(ln, 2);
      {
        let Mn = /* @__PURE__ */ q(() => e(m)?.rules ?? []), Bn = /* @__PURE__ */ q(() => e(m)?.unmatched ?? null);
        p_(vn, {
          get rules() {
            return e(Mn);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(R);
          },
          ondelete: xe,
          onmove: Oe
        });
      }
      var Ya = v(vn, 2);
      l_(Ya, { oncomplete: Ue }), J("click", Re, () => _(o, "grid")), w(P, ce);
    };
    K(y, (P) => {
      e(o) === "triage" && P(T);
    });
  }
  var D = v(y, 2), H = f(D);
  {
    var ne = (P) => {
      var ce = Ww(), Re = Ze(ce), dt = f(Re), Ct = v(Re, 2), cn = f(Ct), an = v(Ct, 2);
      sp(an, {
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
          return e(k);
        },
        get busy() {
          return e(S);
        },
        onfiles: gt
      });
      var rn = v(an, 2);
      {
        var ln = (_n) => {
          Z0(_n, {});
        };
        K(rn, (_n) => {
          e(we).name === "dimensions" && _n(ln);
        });
      }
      var Qn = v(rn, 2);
      {
        var vn = (_n) => {
          var ua = Fw(), La = f(ua), sr = f(La), Hn = v(La, 2), na = f(Hn);
          {
            var aa = (ra) => {
              var Va = fn("Already excluded.");
              w(ra, Va);
            }, Na = (ra) => {
              var Va = fn();
              C(
                (Ys, Us) => L(Va, `Saves ${Ys ?? ""} exclude ${e(at).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Us ?? ""}`),
                [
                  () => pt(e(at).length),
                  () => e(at).length < e(g).size ? ` ${pt(e(g).size - e(at).length)} already excluded.` : ""
                ]
              ), w(ra, Va);
            };
            K(na, (ra) => {
              e(at).length ? ra(Na, -1) : ra(aa);
            });
          }
          var Ka = v(Hn, 2), Ga = f(Ka), Xa = v(Ka, 2);
          C(
            (ra, Va) => {
              L(sr, `${ra ?? ""} ticked`), Ka.disabled = e(R) || !e(at).length, L(Ga, Va), Xa.disabled = e(R);
            },
            [
              () => pt(e(g).size),
              () => e(R) ? "Saving…" : `Exclude ${pt(e(at).length)}`
            ]
          ), J("click", Ka, ht), J("click", Xa, mt), w(_n, ua);
        };
        K(Qn, (_n) => {
          e(g).size && _n(vn);
        });
      }
      var Ya = v(Qn, 2);
      {
        let _n = /* @__PURE__ */ q(() => e(x) === e(d) ? e(m) : null);
        d_(Ya, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(we);
          },
          get saving() {
            return e(R);
          },
          get counts() {
            return e(_n);
          },
          get busy() {
            return e(S);
          },
          onedit: _t,
          onconfirm: Le,
          onclear: lt
        });
      }
      var Mn = v(Ya, 2);
      {
        var Bn = (_n) => {
          var ua = jw(), La = f(ua), sr = f(La);
          {
            var Hn = (aa) => {
              var Na = fn("No kept files match.");
              w(aa, Na);
            }, na = (aa) => {
              var Na = fn();
              C((Ka) => L(Na, `${Ka ?? ""} files${e(N).loading ? " · loading…" : ""}`), [() => pt(e(N).total ?? e(N).count)]), w(aa, Na);
            };
            K(sr, (aa) => {
              e(N).exhausted && !e(N).count ? aa(Hn) : aa(na, -1);
            });
          }
          w(_n, ua);
        }, Ua = (_n) => {
          var ua = qw(), La = f(ua);
          {
            var sr = (na) => {
              var aa = Bw();
              w(na, aa);
            }, Hn = (na) => {
              var aa = Hw(), Na = Ze(aa), Ka = f(Na), Ga = v(Na, 2), Xa = f(Ga);
              C(() => {
                L(Ka, `${e(we).prompt ?? ""} on the left`), L(Xa, `Its files appear here${e(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), w(na, aa);
            };
            K(La, (na) => {
              e(we).sheet === !1 ? na(sr) : na(Hn, -1);
            });
          }
          w(_n, ua);
        };
        K(Mn, (_n) => {
          e(Ge) ? _n(Bn) : _n(Ua, -1);
        });
      }
      C(() => {
        L(dt, e(we).title), L(cn, e(we).blurb);
      }), w(P, ce);
    };
    K(H, (P) => {
      e(o) === "triage" && P(ne);
    });
  }
  var pe = v(H, 2);
  {
    var Se = (P) => {
      var ce = fa(), Re = Ze(ce);
      fo(Re, () => e(o), (dt) => {
        {
          let Ct = /* @__PURE__ */ q(() => e(o) === "grid" ? e(fe) : ""), cn = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), an = /* @__PURE__ */ q(() => e(o) === "triage"), rn = /* @__PURE__ */ q(() => e(o) === "grid" && e(Ye)), ln = /* @__PURE__ */ q(() => e(o) === "grid" ? e(wt) : "plain"), Qn = /* @__PURE__ */ q(() => e(o) === "grid" ? e(_e) : void 0), vn = /* @__PURE__ */ q(() => !e(te)), Ya = /* @__PURE__ */ q(() => e(o) === "grid" && e(j) ? e(X) : null), Mn = /* @__PURE__ */ q(() => e(o) === "grid" ? nn : null);
          Un(
            Zc(dt, {
              get key() {
                return e(Te);
              },
              get grouped() {
                return e(Ct);
              },
              fetchPage: kn,
              get total() {
                return e(cn);
              },
              get triage() {
                return e(an);
              },
              get excludedDirs() {
                return e(vt);
              },
              get selecting() {
                return e(rn);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(ln);
              },
              get tall() {
                return e(Qn);
              },
              get active() {
                return e(vn);
              },
              get dated() {
                return e(Ya);
              },
              get dates() {
                return e(G);
              },
              onDay: mn,
              get onMenu() {
                return e(Mn);
              },
              onActivate: In,
              onOverride: Pe,
              onExcludeFolder: Rt,
              onSweepStart: Sn,
              onSweepMove: Ha,
              onSweepEnd: un,
              onState: (Bn) => _(N, { ...e(N), ...Ce(Bn) }, !0)
            }),
            (Bn) => _(U, Bn, !0),
            () => e(U)
          );
        }
      }), w(P, ce);
    };
    K(pe, (P) => {
      (e(Ge) || e(o) === "grid") && P(Se);
    });
  }
  var We = v(pe, 2);
  {
    var st = (P) => {
      var ce = Xw(), Re = f(ce);
      {
        var dt = (rn) => {
          var ln = Yw(), Qn = v(Ze(ln), 2);
          J("click", Qn, Kt), w(rn, ln);
        }, Ct = (rn) => {
          var ln = Uw(), Qn = v(Ze(ln), 2);
          J("click", Qn, () => _(W, {}, !0)), w(rn, ln);
        }, cn = /* @__PURE__ */ q(() => Object.values(e(W)).some((rn) => rn.length)), an = (rn) => {
          var ln = Gw(), Qn = v(Ze(ln), 2);
          {
            var vn = (Ya) => {
              var Mn = Kw();
              J("click", Mn, () => location.assign("/add")), w(Ya, Mn);
            };
            K(Qn, (Ya) => {
              gn || Ya(vn);
            });
          }
          w(rn, ln);
        };
        K(Re, (rn) => {
          e(te) ? rn(dt) : e(cn) ? rn(Ct, 1) : rn(an, -1);
        });
      }
      w(P, ce);
    };
    K(We, (P) => {
      e(o) === "grid" && e(ie).total === 0 && !e(ie).loading && P(st);
    });
  }
  var nt = v(We, 2);
  {
    var Ot = (P) => {
      {
        let ce = /* @__PURE__ */ q(() => JSON.stringify(e(Xe)));
        Un(
          Zc(P, {
            get key() {
              return e(ce);
            },
            get grouped() {
              return e(fe);
            },
            fetchPage: ar,
            get look() {
              return e(wt);
            },
            get tall() {
              return e(_e);
            },
            onMenu: nn,
            onActivate: In,
            onState: (Re) => _(de, { ...e(de), ...Ce(Re) }, !0)
          }),
          (Re) => _(Z, Re, !0),
          () => e(Z)
        );
      }
    };
    K(nt, (P) => {
      e(te) && P(Ot);
    });
  }
  var sn = v(kr, 2);
  {
    var ga = (P) => {
      {
        let ce = /* @__PURE__ */ q(() => gn ? null : e(Y).name), Re = /* @__PURE__ */ q(() => e(te) ? null : (cn) => Mt({ photo: cn }, e(Y).at)), dt = /* @__PURE__ */ q(() => gn ? null : wr), Ct = /* @__PURE__ */ q(() => no ? qr : null);
        U0(P, {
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
            return e(ce);
          },
          get still() {
            return e(Y).still;
          },
          get fixing() {
            return e(la);
          },
          onfix: tr,
          caption: Wa,
          get onsameday() {
            return e(Re);
          },
          get back() {
            return e(oa);
          },
          get forward() {
            return e(er);
          },
          onstep: Ir,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Ct);
          },
          get seeingOut() {
            return e(nr);
          },
          onclose: Dr
        });
      }
    };
    K(sn, (P) => {
      e(Y) && P(ga);
    });
  }
  var pa = v(sn, 2);
  {
    var on = (P) => {
      {
        let ce = /* @__PURE__ */ q(() => Jn(e(ye)));
        Mi(P, {
          get x() {
            return e(ye).x;
          },
          get y() {
            return e(ye).y;
          },
          get items() {
            return e(ce);
          },
          onclose: Ca
        });
      }
    };
    K(pa, (P) => {
      e(ye) && P(on);
    });
  }
  var jn = v(pa, 2);
  let qs;
  var Ws = f(jn);
  {
    var Fd = (P) => {
      {
        let ce = /* @__PURE__ */ q(() => e(A)?.text), Re = /* @__PURE__ */ q(() => e(A)?.retries.size ? { label: "Try again", run: $ } : null);
        $c(P, {
          error: !0,
          get text() {
            return e(ce);
          },
          get action() {
            return e(Re);
          },
          onclose: () => _(A, null)
        });
      }
    };
    K(Ws, (P) => {
      e(A) && P(Fd);
    });
  }
  var jd = v(Ws, 2);
  {
    var Bd = (P) => {
      var ce = fa(), Re = Ze(ce);
      fo(Re, () => e(F), (dt) => {
        {
          let Ct = /* @__PURE__ */ q(() => e(F)?.text), cn = /* @__PURE__ */ q(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          $c(dt, {
            get text() {
              return e(Ct);
            },
            get action() {
              return e(cn);
            },
            onclose: () => _(F, null)
          });
        }
      }), w(P, ce);
    };
    K(jd, (P) => {
      e(F) && P(Bd);
    });
  }
  C(() => {
    ka = Ke(kr, 1, "shell", null, ka, { bare: e(o) === "grid" }), qs = Ke(jn, 1, "status", null, qs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(Y) || e(Ye) && !e(te))
    });
  }), w(n, hn), jt();
}
Wt(["click"]);
const Ro = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function eu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Jw(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function tu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Qw(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const $w = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, nu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var ey = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), ty = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), ny = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), ay = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), ry = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), sy = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), oy = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), ly = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), iy = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), cy = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), uy = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), dy = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), fy = /* @__PURE__ */ M("<button><!> <!></button>"), hy = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), vy = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), gy = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), py = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), my = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), _y = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), by = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function wy(n, t) {
  Ft(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Q((() => {
    const fe = new URLSearchParams(location.search).get("list");
    return Ro.find((me) => me.list === fe) ?? Ro[0];
  })()), o = /* @__PURE__ */ Q([]), l = /* @__PURE__ */ Q(null), i = /* @__PURE__ */ Q(null), c = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(""), d = null, g = /* @__PURE__ */ Q(null), h = 0, m = /* @__PURE__ */ Q(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, b = /* @__PURE__ */ Q(!1), p = /* @__PURE__ */ Q(!1), k = /* @__PURE__ */ Q([]), S = /* @__PURE__ */ Q(""), R = /* @__PURE__ */ Q(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ q(() => e(p) || e(s).list === "rules");
  async function N(fe = !1) {
    if (fe && (e(c) || !e(l))) return;
    const me = fe ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Te = await Zt.out({ list: e(s).list, ...fe ? e(l) : {} });
      if (me !== h) return;
      _(o, fe ? [...e(o), ...Te.photos] : Te.photos), _(l, Te.next), Te.counts && _(i, Te.counts);
    } catch (Te) {
      me === h && _(u, Te.message, !0);
    } finally {
      me === h && _(c, !1);
    }
  }
  function A(fe) {
    history.replaceState(null, "", fe === Ro[0] ? "/out" : `/out?list=${fe.list}`), _(s, fe), _(o, []), _(l, null), d = null, _(k, []), W(), scrollTo(0, 0), N();
  }
  async function z(fe, me) {
    W();
    const Te = fe.shiftKey ? d : null;
    if (e(O)) {
      _(k, Jw(e(k), eu(e(o), me, Te))), d = me;
      return;
    }
    const Fe = Te === null ? !e(o)[me].hidden : e(o)[Te].hidden, at = eu(e(o), me, Te);
    d = me;
    try {
      const vt = await Zt.hide(at, Fe);
      _(o, Qw(e(o), vt.photos, vt.hidden)), _(i, { ...e(i), marked: vt.marked }), _(u, "");
    } catch (vt) {
      _(u, vt.message, !0);
    }
  }
  async function F(fe) {
    try {
      await navigator.clipboard.writeText(fe.join(`
`)), _(S, fe.length === 1 ? "ID copied" : `${pt(fe.length)} IDs copied`, !0), setTimeout(() => _(S, ""), 2e3);
    } catch (me) {
      _(u, me.message, !0);
    }
  }
  function I(fe) {
    _(p, fe, !0), _(k, []), d = null;
  }
  function E() {
    _(b, !1), W();
  }
  function B(fe, me) {
    if (fe.pointerType !== "mouse" || me.hidden && !e(b) || !me.th) return;
    const Te = fe.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Fe = Te.right + 540 < document.documentElement.clientWidth;
        _(m, {
          src: tu(me, { large: !0, show: e(b) }),
          x: Fe ? Te.right + 10 : Math.max(10, Te.left - 530),
          y: Math.max(10, Math.min(Te.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function W() {
    clearTimeout(x), _(m, null);
  }
  wn(() => (document.title = "Triaged out", N(), W)), Pt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const fe = new IntersectionObserver(([me]) => me.isIntersecting && N(!0), { rootMargin: "1200px" });
    return fe.observe(e(g)), () => fe.disconnect();
  });
  var X = by();
  Lt("scroll", pn, W), Lt("blur", pn, E), Lt("visibilitychange", Ou, () => document.hidden && E());
  var j = Ze(X);
  cl(j, { title: "Triaged out" });
  var ae = v(j, 2), le = f(ae), G = f(le);
  Et(G, 17, () => Ro, (fe) => fe.list, (fe, me) => {
    var Te = ty(), Fe = f(Te), at = v(Fe);
    {
      var vt = (At) => {
        var se = ey(), $ = f(se);
        C((Ae) => L($, Ae), [() => pt(e(i)[e(me).list])]), w(At, se);
      };
      K(at, (At) => {
        e(i) && At(vt);
      });
    }
    C(() => {
      he(Te, "aria-pressed", e(me) === e(s)), L(Fe, e(me).title);
    }), J("click", Te, () => A(e(me))), w(fe, Te);
  });
  var oe = v(G, 2), _e = f(oe);
  {
    var Y = (fe) => {
      var me = ny();
      C(() => he(me, "aria-pressed", e(p))), J("click", me, () => I(!e(p))), w(fe, me);
    };
    K(_e, (fe) => {
      e(s).list !== "rules" && fe(Y);
    });
  }
  var U = v(_e, 2), te = f(U), Z = v(le, 2), de = f(Z), ke = v(de);
  {
    var ie = (fe) => {
      var me = fn();
      C((Te) => L(me, `Another ${Te ?? ""} have no preview to show.`), [() => pt(e(i).no_preview)]), w(fe, me);
    };
    K(ke, (fe) => {
      e(s).list === "rules" && e(i)?.no_preview && fe(ie);
    });
  }
  var ue = v(Z, 2);
  {
    var ye = (fe) => {
      var me = ay();
      w(fe, me);
    }, Ye = (fe) => {
      var me = ry();
      w(fe, me);
    };
    K(ue, (fe) => {
      e(O) ? fe(ye) : e(s).list === "picked" && fe(Ye, 1);
    });
  }
  var ge = v(ue, 2);
  {
    var Ee = (fe) => {
      var me = sy();
      w(fe, me);
    };
    K(ge, (fe) => {
      e(b) && fe(Ee);
    });
  }
  var ve = v(ge, 2);
  {
    var we = (fe) => {
      var me = oy(), Te = f(me);
      C(() => L(Te, `That did not work: ${e(u) ?? ""}`)), w(fe, me);
    };
    K(ve, (fe) => {
      e(u) && fe(we);
    });
  }
  var Je = v(ve, 2);
  Et(Je, 23, () => e(o), (fe) => fe.s, (fe, me, Te) => {
    var Fe = fy();
    let at, vt;
    var At = f(Fe);
    {
      var se = (He) => {
        var Ce = ly(), ut = v(f(Ce), 2);
        {
          var gt = (St) => {
            var ft = fn("Hidden from Claude");
            w(St, ft);
          };
          K(ut, (St) => {
            e(s).list !== "rules" && St(gt);
          });
        }
        w(He, Ce);
      }, $ = (He) => {
        var Ce = cy(), ut = Ze(Ce), gt = v(ut, 2);
        {
          var St = (ft) => {
            var V = iy();
            w(ft, V);
          };
          K(gt, (ft) => {
            e(me).hidden && e(s).list !== "rules" && ft(St);
          });
        }
        C((ft) => he(ut, "src", ft), [() => tu(e(me), { show: e(b) })]), w(He, Ce);
      }, Ae = (He) => {
        var Ce = uy(), ut = f(Ce);
        C(() => L(ut, e(me).name ?? "No preview")), w(He, Ce);
      };
      K(At, (He) => {
        e(me).hidden && !e(b) ? He(se) : e(me).th ? He($, 1) : He(Ae, -1);
      });
    }
    var De = v(At, 2);
    {
      var ct = (He) => {
        var Ce = dy(), ut = f(Ce);
        C((gt) => L(ut, gt), [() => nu(e(me))]), w(He, Ce);
      }, yt = /* @__PURE__ */ q(() => nu(e(me)));
      K(De, (He) => {
        e(yt) && He(ct);
      });
    }
    C(
      (He, Ce, ut) => {
        at = Ke(Fe, 1, "photo svelte-g686va", null, at, He), he(Fe, "aria-pressed", Ce), he(Fe, "aria-label", `${e(me).name ?? "Unnamed" ?? ""}${e(me).hidden ? ", hidden from Claude" : ""}`), he(Fe, "title", e(me).name), vt = Xt(Fe, "", vt, ut);
      },
      [
        () => ({
          hidden: e(me).hidden,
          selected: e(k).includes(e(me).s)
        }),
        () => e(O) ? e(k).includes(e(me).s) : e(me).hidden,
        () => ({
          "--shape": $w(e(me)),
          "background-image": e(me).hidden && !e(b) && e(me).th ? `url(${Ei(e(me).th)})` : null
        })
      ]
    ), J("click", Fe, (He) => z(He, e(Te))), Lt("pointerenter", Fe, (He) => B(He, e(me))), Lt("pointerleave", Fe, W), J("contextmenu", Fe, (He) => {
      He.preventDefault(), W(), _(R, { x: He.clientX, y: He.clientY, s: e(me).s });
    }), w(fe, Fe);
  });
  var tt = v(Je, 2);
  {
    var Ge = (fe) => {
      var me = hy();
      w(fe, me);
    }, Ne = (fe) => {
      var me = vy(), Te = f(me);
      C(() => L(Te, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), w(fe, me);
    };
    K(tt, (fe) => {
      e(c) ? fe(Ge) : !e(o).length && !e(u) && fe(Ne, 1);
    });
  }
  var Qe = v(tt, 2);
  Un(Qe, (fe) => _(g, fe), () => e(g));
  var Me = v(ae, 2);
  {
    var Xe = (fe) => {
      var me = fa(), Te = Ze(me);
      fo(Te, () => e(R), (Fe) => {
        {
          let at = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((vt) => () => F([vt]))(e(R).s)
            }
          ]);
          Mi(Fe, {
            get x() {
              return e(R).x;
            },
            get y() {
              return e(R).y;
            },
            get items() {
              return e(at);
            },
            onclose: () => _(R, null)
          });
        }
      }), w(fe, me);
    };
    K(Me, (fe) => {
      e(R) && fe(Xe);
    });
  }
  var ot = v(Me, 2);
  {
    var wt = (fe) => {
      var me = my(), Te = f(me);
      {
        var Fe = (vt) => {
          var At = gy(), se = f(At);
          C(() => L(se, e(S))), w(vt, At);
        }, at = (vt) => {
          var At = py(), se = Ze(At), $ = f(se), Ae = v(se, 2), De = f(Ae), ct = v(Ae, 2);
          C(
            (yt) => {
              L($, `${yt ?? ""} selected`), L(De, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => pt(e(k).length)]
          ), J("click", Ae, () => F(e(k))), J("click", ct, () => _(k, [])), w(vt, At);
        };
        K(Te, (vt) => {
          e(S) ? vt(Fe) : vt(at, -1);
        });
      }
      w(fe, me);
    };
    K(ot, (fe) => {
      (e(k).length || e(S)) && fe(wt);
    });
  }
  var Ie = v(ot, 2);
  {
    var Ve = (fe) => {
      var me = _y();
      let Te;
      C(() => {
        he(me, "src", e(m).src), Te = Xt(me, "", Te, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), w(fe, me);
    };
    K(Ie, (fe) => {
      e(m) && fe(Ve);
    });
  }
  C(() => {
    he(U, "aria-pressed", e(b)), L(te, e(b) ? "Blur hidden photos" : "Show hidden photos"), L(de, `${e(s).about ?? ""} `);
  }), J("click", U, () => e(b) ? E() : _(b, !0)), w(n, X), jt();
}
Wt(["click", "contextmenu"]);
var yy = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), xy = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), ky = /* @__PURE__ */ M("<div></div> <!>", 1);
function ai(n, t) {
  Ft(t, !0);
  let a = re(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(t, "onpress", 3, () => {
  }), s = re(t, "word", 3, "marked"), o = re(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ Q(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(p, k) {
    if (p.pointerType !== "mouse") return;
    const S = p.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const R = S.right + 340 < document.documentElement.clientWidth;
        _(
          i,
          {
            s: k.s,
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
  var g = ky();
  Lt("scroll", pn, d);
  var h = Ze(g);
  let m;
  Et(h, 23, () => t.faces, (p) => p.id, (p, k, S) => {
    var R = yy();
    let O;
    var N = f(R);
    C(
      (A, z, F) => {
        he(R, "aria-pressed", A), he(R, "aria-label", `Face ${e(S) + 1}${z ?? ""}`), O = Ke(R, 1, "svelte-1v0n1ex", null, O, F), he(N, "src", `/f/${e(k).id ?? ""}`);
      },
      [
        () => a().has(e(k).id),
        () => a().has(e(k).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(k).id) })
      ]
    ), J("click", R, () => r()(e(k))), Lt("pointerenter", R, (A) => u(A, e(k))), Lt("pointerleave", R, d), w(p, R);
  });
  var x = v(h, 2);
  {
    var b = (p) => {
      var k = xy();
      let S;
      C(
        (R) => {
          he(k, "src", R), S = Xt(k, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => ys(e(i).s)]
      ), w(p, k);
    };
    K(x, (p) => {
      e(i) && p(b);
    });
  }
  C(() => m = Ke(h, 1, "faces svelte-1v0n1ex", null, m, { good: o() })), w(n, g), jt();
}
Wt(["click"]);
const au = 40;
function Sy(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Ar = (n) => n.trim().split(/\s+/).join(" ");
function My(n, t, a, r) {
  return r.size ? { action: "name", name: Ar(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Ar(n), grp: t.grp };
}
const Ey = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Ty(n) {
  return Ey.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function ru(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function ri(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var Ay = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Ry = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Py = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function su(n, t) {
  Ft(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ Q(""), s = /* @__PURE__ */ Q(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Q(Gt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Zt.faces({ grp: t.group.grp })).faces, !0);
    } catch (A) {
      t.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), Ar(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(My(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = Py(), u = f(c);
  Et(u, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var F = Ay();
    C(() => he(F, "src", `/f/${z ?? ""}`)), w(A, F);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), m = v(d, 2), x = f(m), b = f(x), p = v(x, 2), k = f(p), S = v(p, 2), R = f(S), O = v(m, 2);
  {
    var N = (A) => {
      var z = Ry(), F = f(z), I = f(F), E = v(F, 2);
      ai(E, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (B) => _(o, ri(e(o), B.id), !0)
      }), C((B) => L(I, B), [
        () => e(o).size ? `${pt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), w(A, z);
    };
    K(O, (A) => {
      e(s) && A(N);
    });
  }
  C(
    (A, z) => {
      he(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), he(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = A, L(b, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), he(p, "aria-expanded", e(s) !== null), L(k, e(s) ? "Hide them" : "See them all"), S.disabled = a(), L(R, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Ar(e(r)),
      () => pt(t.group.photos)
    ]
  ), Lt("submit", d, i), ho(g, () => e(r), (A) => _(r, A)), J("click", p, l), J("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), w(n, c), jt();
}
Wt(["click"]);
var zy = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Oy = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Cy = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), Ly = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), ou = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Ny = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), lu = /* @__PURE__ */ M("<button> </button>"), Iy = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Dy = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Fy = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), jy = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function By(n, t) {
  Ft(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Q(Gt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Q(Gt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Q(""), c = /* @__PURE__ */ Q(""), u = /* @__PURE__ */ Q(!1);
  Pt(() => {
    t.version;
    const j = t.person.id;
    let ae = !0;
    return Zt.faces({ person: j }).then(
      (le) => {
        ae && (_(r, le.faces), _(s, le.wrong), _(o, ru(e(o), e(r)), !0), _(l, ru(e(l), e(s)), !0));
      },
      (le) => ae && t.onfail(le)
    ), () => ae = !1;
  });
  const d = /* @__PURE__ */ q(() => Ty(e(r) ?? [])), g = (j) => _(o, ri(e(o), j.id), !0);
  async function h(j) {
    await t.onanswer(j) && (_(o, /* @__PURE__ */ new Set(), !0), _(i, ""));
  }
  async function m(j) {
    j.preventDefault();
    const ae = Ar(e(c));
    if (!ae || ae === t.person.name) return _(u, !1);
    const le = t.people.find((G) => G.id !== t.person.id && G.name.toLowerCase() === ae.toLowerCase());
    le && !confirm(`${le.name} is already here. Make ${t.person.name} and ${le.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ae }) && _(u, !1);
  }
  function x() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (j) => t.onanswer({ action: "yes", person: t.person.id, faces: j });
  var p = jy(), k = Ze(p), S = f(k);
  {
    var R = (j) => {
      var ae = zy(), le = f(ae);
      ii(le);
      var G = v(le, 2), oe = v(G, 2);
      C(() => G.disabled = a()), Lt("submit", ae, m), ho(le, () => e(c), (_e) => _(c, _e)), J("click", oe, () => _(u, !1)), w(j, ae);
    }, O = (j) => {
      var ae = Oy(), le = Ze(ae), G = f(le), oe = v(le, 2), _e = f(oe), Y = v(oe, 2), U = v(Y, 2);
      C(
        (te) => {
          L(G, t.person.name), L(_e, `See ${te ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), U.disabled = a();
        },
        [() => pt(t.person.photos)]
      ), J("click", oe, () => location.assign(`/?person=${t.person.id}`)), J("click", Y, () => (_(c, t.person.name, !0), _(u, !0))), J("click", U, x), w(j, ae);
    };
    K(S, (j) => {
      e(u) ? j(R) : j(O, -1);
    });
  }
  var N = v(k, 2);
  {
    var A = (j) => {
      var ae = Cy();
      w(j, ae);
    }, z = (j) => {
      var ae = Ly(), le = f(ae);
      C(() => L(le, `No faces are ${t.person.name ?? ""}’s any more.`)), w(j, ae);
    }, F = (j) => {
      var ae = Ny(), le = Ze(ae), G = f(le);
      Et(G, 17, () => e(d), (te) => te.level, (te, Z) => {
        var de = ou(), ke = f(de), ie = v(ke), ue = f(ie);
        C(
          (ye) => {
            L(ke, `${e(Z).title ?? ""} `), L(ue, ye);
          },
          [() => pt(e(Z).faces.length)]
        ), J("click", de, () => document.getElementById(e(Z).level)?.scrollIntoView({ behavior: "smooth" })), w(te, de);
      });
      var oe = v(G, 2);
      {
        var _e = (te) => {
          var Z = ou(), de = f(Z), ke = v(de), ie = f(ke);
          C(
            (ue) => {
              L(de, `Not ${t.person.name ?? ""} `), L(ie, ue);
            },
            [() => pt(e(s).length)]
          ), J("click", Z, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), w(te, Z);
        };
        K(oe, (te) => {
          e(s).length && te(_e);
        });
      }
      var Y = v(le, 2), U = f(Y);
      C(() => L(U, `Press the ones that are not ${t.person.name ?? ""}.`)), w(j, ae);
    };
    K(N, (j) => {
      e(r) === null ? j(A) : e(d).length ? j(F, -1) : j(z, 1);
    });
  }
  var I = v(N, 2);
  Et(I, 17, () => e(d), (j) => j.level, (j, ae) => {
    const le = /* @__PURE__ */ q(() => e(ae).faces.filter((ie) => !e(o).has(ie.id)).map((ie) => ie.id));
    var G = Iy(), oe = f(G), _e = f(oe), Y = f(_e), U = v(_e, 2);
    {
      var te = (ie) => {
        var ue = lu(), ye = f(ue);
        C(() => {
          ue.disabled = a() || !e(le).length, L(ye, e(le).length < e(ae).faces.length ? "The unmarked ones are right" : "These are all right");
        }), J("click", ue, () => b(e(le))), w(ie, ue);
      };
      K(U, (ie) => {
        e(ae).level !== "said" && ie(te);
      });
    }
    var Z = v(oe, 2), de = f(Z), ke = v(Z, 2);
    ai(ke, {
      get faces() {
        return e(ae).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: g
    }), C(() => {
      he(G, "id", e(ae).level), L(Y, e(ae).title), L(de, e(ae).about);
    }), w(j, G);
  });
  var E = v(I, 2);
  {
    var B = (j) => {
      var ae = Dy(), le = f(ae), G = f(le), oe = f(G), _e = v(G, 2);
      {
        var Y = (de) => {
          var ke = lu(), ie = f(ke);
          C(
            (ue) => {
              ke.disabled = a(), L(ie, `${ue ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${pt(e(l).size)} are`
            ]
          ), J("click", ke, () => b([...e(l)])), w(de, ke);
        };
        K(_e, (de) => {
          e(l).size && de(Y);
        });
      }
      var U = v(le, 2), te = f(U), Z = v(U, 2);
      ai(Z, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (de) => _(l, ri(e(l), de.id), !0)
      }), C(() => {
        L(oe, `Not ${t.person.name ?? ""}`), L(te, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), w(j, ae);
    };
    K(E, (j) => {
      e(s).length && j(B);
    });
  }
  var W = v(E, 2);
  {
    var X = (j) => {
      var ae = Fy(), le = f(ae), G = f(le), oe = v(le, 2), _e = f(oe), Y = v(oe, 2), U = v(Y, 2), te = v(U, 2);
      C(
        (Z, de) => {
          L(G, Z), oe.disabled = a(), L(_e, `Not ${t.person.name ?? ""}`), U.disabled = de;
        },
        [
          () => pt(e(o).size),
          () => a() || !Ar(e(i))
        ]
      ), Lt("submit", ae, (Z) => {
        Z.preventDefault(), Ar(e(i)) && h({
          action: "name",
          name: Ar(e(i)),
          faces: [...e(o)]
        });
      }), J("click", oe, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ho(Y, () => e(i), (Z) => _(i, Z)), J("click", te, () => _(o, /* @__PURE__ */ new Set(), !0)), w(j, ae);
    };
    K(W, (j) => {
      e(o).size && j(X);
    });
  }
  w(n, p), jt();
}
Wt(["click"]);
var Hy = /* @__PURE__ */ M("<option></option>"), qy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), Wy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Yy = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), Uy = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), Ky = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Gy = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Xy = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Vy = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), Zy = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), Jy = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Qy = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), $y = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), e2 = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), t2 = /* @__PURE__ */ M("<button>Show more</button>"), n2 = /* @__PURE__ */ M("<button> </button>"), a2 = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), r2 = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function s2(n, t) {
  Ft(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Q(null), s = /* @__PURE__ */ Q(""), o = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(0), i = /* @__PURE__ */ Q(Gt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Q(Gt(au)), u = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(!1);
  const g = /* @__PURE__ */ q(() => e(r)?.people.find((G) => G.id === e(i)) ?? null), h = /* @__PURE__ */ q(() => Sy(e(r)?.groups ?? [])), m = /* @__PURE__ */ q(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (G) => _(s, G.message, !0);
  let b = 0;
  async function p() {
    clearTimeout(b);
    try {
      _(r, await Zt.people()), fi(l);
    } catch (G) {
      x(G);
    }
    e(r)?.matching && (b = setTimeout(p, 1200));
  }
  async function k(G) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: oe } = await Zt.name(G);
      return await p(), G.action === "rename" && S(oe, !0), !0;
    } catch (oe) {
      return x(oe), !1;
    } finally {
      _(o, !1);
    }
  }
  function S(G, oe = !1) {
    const _e = G ? `/people?who=${G}` : "/people";
    oe ? history.replaceState(null, "", _e) : history.pushState(null, "", _e), _(i, G, !0), scrollTo(0, 0);
  }
  wn(() => {
    p();
    const G = ({ data: oe }) => oe.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", G), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", G);
    };
  }), Pt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var R = r2();
  Lt("popstate", pn, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Ze(R);
  cl(O, { title: "People" });
  var N = v(O, 2);
  Et(N, 21, () => e(r)?.people ?? [], (G) => G.id, (G, oe) => {
    var _e = Hy(), Y = {};
    C(() => {
      Y !== (Y = e(oe).name) && (_e.value = (_e.__value = e(oe).name) ?? "");
    }), w(G, _e);
  });
  var A = v(N, 2), z = f(A);
  {
    var F = (G) => {
      var oe = qy(), _e = f(oe);
      C(() => L(_e, `That did not work: ${e(s) ?? ""}`)), w(G, oe);
    };
    K(z, (G) => {
      e(s) && G(F);
    });
  }
  var I = v(z, 2);
  {
    var E = (G) => {
      var oe = Wy();
      w(G, oe);
    };
    K(I, (G) => {
      e(r)?.failed && G(E);
    });
  }
  var B = v(I, 2);
  {
    var W = (G) => {
      var oe = fa(), _e = Ze(oe);
      {
        var Y = (U) => {
          var te = Yy();
          w(U, te);
        };
        K(_e, (U) => {
          e(s) || U(Y);
        });
      }
      w(G, oe);
    }, X = (G) => {
      var oe = Uy();
      w(G, oe);
    }, j = (G) => {
      var oe = Ky();
      w(G, oe);
    }, ae = (G) => {
      var oe = Gy(), _e = Ze(oe), Y = v(_e, 2);
      fo(Y, () => e(g).id, (U) => {
        By(U, {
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
          onanswer: k,
          onfail: x
        });
      }), J("click", _e, () => S(null)), w(G, oe);
    }, le = (G) => {
      var oe = a2(), _e = Ze(oe);
      {
        var Y = (Me) => {
          var Xe = Qy();
          Et(Xe, 21, () => e(r).people, (ot) => ot.id, (ot, wt) => {
            var Ie = Jy(), Ve = f(Ie);
            {
              var fe = ($) => {
                var Ae = Xy();
                C(() => he(Ae, "src", `/f/${e(wt).face ?? ""}`)), w($, Ae);
              }, me = ($) => {
                var Ae = Vy();
                w($, Ae);
              };
              K(Ve, ($) => {
                e(wt).face ? $(fe) : $(me, -1);
              });
            }
            var Te = v(Ve, 2), Fe = f(Te), at = v(Te, 2), vt = f(at), At = v(at, 2);
            {
              var se = ($) => {
                var Ae = Zy(), De = f(Ae);
                C((ct) => L(De, `${ct ?? ""} to check`), [() => pt(e(wt).unsure)]), w($, Ae);
              };
              K(At, ($) => {
                e(wt).unsure && $(se);
              });
            }
            C(
              ($) => {
                L(Fe, e(wt).name), L(vt, `${$ ?? ""} ${e(wt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => pt(e(wt).photos)]
            ), J("click", Ie, () => S(e(wt).id)), w(ot, Ie);
          }), w(Me, Xe);
        };
        K(_e, (Me) => {
          e(r).people.length && Me(Y);
        });
      }
      var U = v(_e, 2);
      {
        var te = (Me) => {
          var Xe = e2(), ot = v(f(Xe), 4);
          Et(ot, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Ve) => Ve.grp, (Ve, fe) => {
            su(Ve, {
              get group() {
                return e(fe);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var wt = v(ot, 2);
          {
            var Ie = (Ve) => {
              var fe = $y(), me = f(fe), Te = f(me);
              C((Fe) => L(Te, `Show all ${Fe ?? ""}`), [() => pt(e(h).pets.length)]), J("click", me, () => _(d, !0)), w(Ve, fe);
            };
            K(wt, (Ve) => {
              e(h).pets.length > a && !e(d) && Ve(Ie);
            });
          }
          w(Me, Xe);
        };
        K(U, (Me) => {
          e(h).pets.length && Me(te);
        });
      }
      var Z = v(U, 2), de = f(Z), ke = f(de), ie = v(de, 2), ue = f(ie);
      {
        var ye = (Me) => {
          var Xe = fn("Finding more photos of the people you named…");
          w(Me, Xe);
        }, Ye = (Me) => {
          var Xe = fn();
          C((ot) => L(Xe, `${ot ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => pt(e(h).likely.length)]), w(Me, Xe);
        }, ge = (Me) => {
          var Xe = fn("Everybody you seem to know has a name.");
          w(Me, Xe);
        };
        K(ue, (Me) => {
          e(r).matching ? Me(ye) : e(h).likely.length ? Me(Ye, 1) : Me(ge, -1);
        });
      }
      var Ee = v(ue, 2);
      {
        var ve = (Me) => {
          var Xe = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          w(Me, Xe);
        };
        K(Ee, (Me) => {
          gn && Me(ve);
        });
      }
      var we = v(ie, 2);
      Et(we, 17, () => e(m).slice(0, e(c)), (Me) => Me.grp, (Me, Xe) => {
        su(Me, {
          get group() {
            return e(Xe);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Je = v(we, 2), tt = f(Je);
      {
        var Ge = (Me) => {
          var Xe = t2();
          J("click", Xe, () => _(c, e(c) + au)), w(Me, Xe);
        };
        K(tt, (Me) => {
          e(m).length > e(c) && Me(Ge);
        });
      }
      var Ne = v(tt, 2);
      {
        var Qe = (Me) => {
          var Xe = n2(), ot = f(Xe);
          C((wt) => L(ot, `Include ${wt ?? ""} who look like strangers`), [() => pt(e(h).others.length)]), J("click", Xe, () => _(u, !0)), w(Me, Xe);
        };
        K(Ne, (Me) => {
          e(h).others.length && !e(u) && Me(Qe);
        });
      }
      C(() => L(ke, e(r).people.length ? "Who else is here" : "Who is here")), w(G, oe);
    };
    K(B, (G) => {
      e(r) === null ? G(W) : !e(r).ready && gn ? G(X, 1) : e(r).ready ? e(g) ? G(ae, 3) : G(le, -1) : G(j, 2);
    });
  }
  w(n, R), jt();
}
Wt(["click"]);
Qv();
ki();
const o2 = { "/add": Zg, "/people": s2, "/out": wy };
uh(o2[location.pathname] ?? Zw, { target: document.getElementById("app") });
