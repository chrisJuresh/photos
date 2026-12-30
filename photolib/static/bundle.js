var $o = Array.isArray, Jd = Array.prototype.indexOf, Do = Array.prototype.includes, el = Array.from, Zd = Object.defineProperty, zr = Object.getOwnPropertyDescriptor, Qd = Object.getOwnPropertyDescriptors, fu = Object.prototype, $d = Array.prototype, ci = Object.getPrototypeOf, Hi = Object.isExtensible;
function ys(n) {
  return typeof n == "function";
}
const Xt = () => {
};
function ef(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function hu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function ui(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function ls(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Wn = 2, zs = 4, tl = 8, vu = 1 << 24, Ra = 16, za = 32, _r = 64, Il = 128, Pa = 512, Ln = 1024, Nn = 2048, Ha = 4096, na = 8192, ba = 16384, hs = 32768, Dl = 1 << 25, br = 65536, Fo = 1 << 17, tf = 1 << 18, js = 1 << 19, nf = 1 << 20, Qa = 1 << 25, ds = 65536, jo = 1 << 21, Ms = 1 << 22, Or = 1 << 23, Cr = Symbol("$state"), gu = Symbol("legacy props"), af = Symbol(""), pu = Symbol("attributes"), Fl = Symbol("class"), jl = Symbol("style"), Bl = Symbol("text"), Po = Symbol("form reset"), po = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), rf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function mu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function sf() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function of(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function lf(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function cf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function uf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function df() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ff(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function hf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function vf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function gf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function pf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const mf = 1, _f = 2, _u = 4, bf = 8, wf = 16, yf = 1, xf = 4, kf = 8, Sf = 16, Mf = 1, Ef = 2, Tf = 4, bu = 1, Af = 2, Cn = Symbol("uninitialized"), Rf = "http://www.w3.org/1999/xhtml";
function Pf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function zf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Of() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function wu(n) {
  return n === this.v;
}
function Cf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function yu(n) {
  return !Cf(n, this.v);
}
const Lf = [];
function qi(n, t = !1, a = !1) {
  return zo(n, /* @__PURE__ */ new Map(), "", Lf, null, a);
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
    if (ci(n) === fu) {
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
let Gn = null;
function Os(n) {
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
      Hu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Gn = t.p, n ?? /** @type {T} */
  {};
}
function xu() {
  return !0;
}
let ss = [];
function ku() {
  var n = ss;
  ss = [], ef(n);
}
function Fa(n) {
  if (ss.length === 0 && !oo) {
    var t = ss;
    queueMicrotask(() => {
      t === ss && ku();
    });
  }
  ss.push(n);
}
function Nf() {
  for (; ss.length > 0; )
    ku();
}
function Su(n) {
  var t = Ht;
  if (t === null)
    return Gt.f |= Or, n;
  if ((t.f & hs) === 0 && (t.f & zs) === 0)
    throw n;
  Rr(n, t);
}
function Rr(n, t) {
  if (!(t !== null && (t.f & ba) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Il) !== 0) {
        if ((t.f & hs) === 0)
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
const If = -7169;
function En(n, t) {
  n.f = n.f & If | t;
}
function di(n) {
  (n.f & Pa) !== 0 || n.deps === null ? En(n, Ln) : En(n, Ha);
}
function Mu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Wn) === 0 || (t.f & ds) === 0 || (t.f ^= ds, Mu(
        /** @type {Derived} */
        t.deps
      ));
}
function Eu(n, t, a) {
  (n.f & Nn) !== 0 ? t.add(n) : (n.f & Ha) !== 0 && a.add(n), Mu(n.deps), En(n, Ln);
}
let xo = !1;
function Df(n) {
  var t = xo;
  try {
    return xo = !1, [n(), xo];
  } finally {
    xo = t;
  }
}
function fi(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Fa(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Wi = !1;
function Ff() {
  Wi || (Wi = !0, document.addEventListener(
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
function jf(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  bo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function tr(n) {
  var t = Gt, a = Ht;
  Oa(null), er(null);
  try {
    return n();
  } finally {
    Oa(t), er(a);
  }
}
function Bf(n, t, a, r = a) {
  n.addEventListener(t, () => tr(a));
  const s = (
    /** @type {any} */
    n[Po]
  );
  s ? n[Po] = () => {
    s(), r(!0);
  } : n[Po] = () => r(!0), Ff();
}
function Tu(n) {
  let t = 0, a = fs(0), r;
  return () => {
    mi() && (e(a), nl(() => (t === 0 && (r = _n(() => n(() => lo(a)))), t += 1, () => {
      Fa(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, lo(a));
      });
    })));
  };
}
var Hf = br | js;
function qf(n, t, a, r) {
  new Wf(n, t, a, r);
}
class Wf {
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
  #_ = Tu(() => (this.#d = fs(this.#g), () => {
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
      l.b = this, l.f |= Il, r(o);
    }, this.parent = /** @type {Effect} */
    Ht.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Hs(() => {
      this.#h();
    }, Hf);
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
    Fa(s), a && (this.#i = Ta(() => {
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
        Of();
        return;
      }
      a = !0, r && pf(), this.#i !== null && cs(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Rr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Ta(() => t(this.#e)), Fa(() => {
      var a = this.#s = document.createDocumentFragment(), r = gr();
      a.append(r), this.#o = this.#v(() => Ta(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, cs(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Ta(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        bi(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ta(() => a(this.#e));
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
    Eu(t, this.#f, this.#p);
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
    var a = Ht, r = Gt, s = Gn;
    er(this.#r), Oa(this.#r), Os(this.#r.ctx);
    try {
      return Lr.ensure(), t();
    } catch (o) {
      return Su(o), null;
    } finally {
      er(a), Oa(r), Os(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && cs(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Fa(() => {
      this.#u = !1, this.#d && Cs(this.#d, this.#g);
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
          return Ta(() => {
            var i = (
              /** @type {Effect} */
              Ht
            );
            i.b = this, i.f |= Il, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Rr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Fa(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Rr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Rr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Yf(n, t, a, r) {
  const s = co;
  var o = n.filter((g) => !g.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ht
  ), c = Uf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & ba) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (k) {
        Rr(k, i);
      }
      Bo();
    }
  }
  var m = Au();
  if (a.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function h() {
    Promise.all(a.map((g) => /* @__PURE__ */ Kf(g))).then(d).catch((g) => Rr(g, i)).finally(m);
  }
  u ? u.then(() => {
    c(), h(), Bo();
  }) : h();
}
function Uf() {
  var n = (
    /** @type {Effect} */
    Ht
  ), t = Gt, a = Gn, r = (
    /** @type {Batch} */
    Bt
  );
  return function(o = !0) {
    er(n), Oa(t), Os(a), o && (n.f & ba) === 0 && (r?.activate(), r?.apply());
  };
}
function Bo(n = !0) {
  er(null), Oa(null), Os(null), n && Bt?.deactivate();
}
function Au() {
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
function co(n) {
  var t = Wn | Nn;
  return Ht !== null && (Ht.f |= js), {
    ctx: Gn,
    deps: null,
    effects: null,
    equals: wu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Cn
    ),
    wv: 0,
    parent: Ht,
    ac: null
  };
}
const $s = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Kf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ht
  );
  r === null && sf();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = fs(
    /** @type {V} */
    Cn
  ), l = !Gt, i = /* @__PURE__ */ new Set();
  return lh(() => {
    var c = (
      /** @type {Effect} */
      Ht
    ), u = hu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (g) => {
        g !== po && u.reject(g);
      }).finally(Bo);
    } catch (g) {
      u.reject(g), Bo();
    }
    var d = (
      /** @type {Batch} */
      Bt
    );
    if (l) {
      if ((c.f & hs) !== 0)
        var m = Au();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject($s);
      else
        for (const g of i.values())
          g.reject($s);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (g, k = void 0) => {
      m?.(), i.delete(u), k !== $s && (d.activate(), k ? (o.f |= Or, Cs(o, k)) : ((o.f & Or) !== 0 && (o.f ^= Or), Cs(o, g)), d.deactivate());
    };
    u.promise.then(h, (g) => h(null, g || "unknown"));
  }), bo(() => {
    for (const c of i)
      c.reject($s);
  }), new Promise((c) => {
    function u(d) {
      function m() {
        d === s ? c(o) : u(s);
      }
      d.then(m, m);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(n) {
  const t = /* @__PURE__ */ co(n);
  return Ku(t), t;
}
// @__NO_SIDE_EFFECTS__
function mo(n) {
  const t = /* @__PURE__ */ co(n);
  return t.equals = yu, t;
}
function Gf(n) {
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
function hi(n) {
  var t, a = Ht, r = n.parent;
  if (!wr && r !== null && n.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ba | na)) !== 0)
    return Pf(), n.v;
  er(r);
  try {
    n.f &= ~ds, Gf(n), t = Ju(n);
  } finally {
    er(a);
  }
  return t;
}
function Ru(n) {
  var t = hi(n);
  if (!n.equals(t) && (n.wv = Xu(), (!Bt?.is_fork || n.deps === null) && (Bt !== null ? (Bt.capture(n, t, !0), Hl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    En(n, Ln);
    return;
  }
  wr || (ja !== null ? (mi() || Bt?.is_fork) && ja.set(n, t) : di(n));
}
function Xf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && tr(() => {
        t.ac.abort(po), t.ac = null;
      }), t.fn !== null && (t.teardown = Xt), uo(t, 0), _i(t));
}
function Pu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Ls(t);
}
let fl = null, gs = null, Bt = null, Hl = null, ja = null, ql = null, oo = !1, hl = !1, xs = null, Oo = null;
var Yi = 0;
let Vf = 1;
class Lr {
  id = Vf++;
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
    gs === null ? fl = gs = this : (gs.#t = this, this.#n = gs), gs = this;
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
        En(s, Nn), a(s);
      for (s of r.m)
        En(s, Ha), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Yi++ > 1e3 && (this.#v(), Zf());
    for (const c of this.#c)
      this.#u.delete(c), En(c, Nn), this.schedule(c);
    for (const c of this.#u)
      En(c, Ha), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = xs = [], r = [], s = Oo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Cu(c), this.#_() || this.discard(), u;
      }
    if (Bt = null, s.length > 0) {
      var o = Lr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (xs = null, Oo = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Ou(c, u);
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
    this.#l.clear(), Hl = this, Ui(r), Ui(a), Hl = null, this.#i?.resolve();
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
    t.f ^= Ln;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (za | _r)) !== 0, i = l && (o & Ln) !== 0, c = i || (o & na) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Ln : (o & zs) !== 0 ? a.push(s) : wo(s) && ((o & Ra) !== 0 && this.#u.add(s), Ls(s));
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
      if (s !== null && !((r.f & Wn) !== 0 && (r.f & (Nn | Ha)) === 0))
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
            o & (Ms | Ra) && !this.async_deriveds.has(l) && (this.#u.delete(l), En(l, Nn), this.schedule(l));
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
      Eu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Or) === 0 && (this.current.set(t, [a, r]), ja?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Bt = this;
  }
  deactivate() {
    Bt = null, ja = null;
  }
  flush() {
    try {
      hl = !0, Bt = this, this.#m();
    } finally {
      Yi = 0, ql = null, xs = null, Oo = null, hl = !1, Bt = null, ja = null, is.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject($s);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let m = fl; m !== null; m = m.#t) {
      var t = m.id < this.id, a = [];
      for (const [h, [g, k]] of this.current) {
        if (m.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            m.current.get(h)[0]
          );
          if (t && g !== r)
            m.current.set(h, [g, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, g] of this.async_deriveds) {
          const k = m.async_deriveds.get(h);
          k && g.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...m.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        m.current.get(h)[1]
      );
      if (!(!m.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && m.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              m.unskip_effect(h, (g) => {
                (g.f & (Ra | Ms)) !== 0 ? m.schedule(g) : m.#h([g]);
              });
          m.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            zu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([h, g]) => {
            const k = this.current.get(h);
            return k ? k[0] !== g[0] || k[1] !== g[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (ba | na | Fo)) === 0 && vi(h, u, i) && ((h.f & (Ms | Ra)) !== 0 ? (En(h, Nn), m.schedule(h)) : m.#c.add(h));
          if (m.#s.length > 0 && !m.#d) {
            m.apply();
            for (var d of m.#s)
              m.#y(d, [], []);
            m.#s = [];
          }
          m.deactivate();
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
    this.#d || (this.#d = !0, Fa(() => {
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
    return (this.#i ??= hu()).promise;
  }
  static ensure() {
    if (Bt === null) {
      const t = Bt = new Lr();
      !hl && !oo && Fa(() => {
        t.#e || t.flush();
      });
    }
    return Bt;
  }
  apply() {
    {
      ja = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (ql = t, t.b?.is_pending && (t.f & (zs | tl | vu)) !== 0 && (t.f & hs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (xs !== null && a === Ht && (Gt === null || (Gt.f & Wn) === 0))
        return;
      if ((r & (_r | za)) !== 0) {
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
      t === null ? fl = a : t.#t = a, a === null ? gs = t : a.#n = t, this.linked = !1;
    }
  }
}
function Jf(n) {
  var t = oo;
  oo = !0;
  try {
    for (var a; ; ) {
      if (Nf(), Bt === null)
        return (
          /** @type {T} */
          a
        );
      Bt.flush();
    }
  } finally {
    oo = t;
  }
}
function Zf() {
  try {
    df();
  } catch (n) {
    Rr(n, ql);
  }
}
let ur = null;
function Ui(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (ba | na)) === 0 && wo(r) && (ur = /* @__PURE__ */ new Set(), Ls(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Wu(r), ur?.size > 0)) {
        is.clear();
        for (const s of ur) {
          if ((s.f & (ba | na)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ur.has(l) && (ur.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (ba | na)) === 0 && Ls(c);
          }
        }
        ur.clear();
      }
    }
    ur = null;
  }
}
function zu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Wn) !== 0 ? zu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Ms | Ra)) !== 0 && (o & Nn) === 0 && vi(s, t, r) && (En(s, Nn), gi(
        /** @type {Effect} */
        s
      ));
    }
}
function vi(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Do.call(t, s))
        return !0;
      if ((s.f & Wn) !== 0 && vi(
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
function gi(n) {
  Bt.schedule(n);
}
function Ou(n, t) {
  if (!((n.f & za) !== 0 && (n.f & Ln) !== 0)) {
    (n.f & Nn) !== 0 ? t.d.push(n) : (n.f & Ha) !== 0 && t.m.push(n), En(n, Ln);
    for (var a = n.first; a !== null; )
      Ou(a, t), a = a.next;
  }
}
function Cu(n) {
  En(n, Ln);
  for (var t = n.first; t !== null; )
    Cu(t), t = t.next;
}
let Ho = /* @__PURE__ */ new Set();
const is = /* @__PURE__ */ new Map();
let Lu = !1;
function fs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: wu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function Z(n, t) {
  const a = fs(n);
  return Ku(a), a;
}
// @__NO_SIDE_EFFECTS__
function Qf(n, t = !1, a = !0) {
  const r = fs(n);
  return t || (r.equals = yu), r;
}
function _(n, t, a = !1) {
  Gt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ba || (Gt.f & Fo) !== 0) && xu() && (Gt.f & (Wn | Ra | Ms | Fo)) !== 0 && ($a === null || !$a.has(n)) && gf();
  let r = a ? Wt(t) : t;
  return Cs(n, r, Oo);
}
function Cs(n, t, a = null) {
  if (!n.equals(t)) {
    is.set(n, wr ? t : n.v);
    var r = Lr.ensure();
    if (r.capture(n, t), (n.f & Wn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Nn) !== 0 && hi(s), ja === null && di(s);
    }
    n.wv = Xu(), Nu(n, Nn, a), Ht !== null && (Ht.f & Ln) !== 0 && (Ht.f & (za | _r)) === 0 && (Ma === null ? uh([n]) : Ma.push(n)), !r.is_fork && Ho.size > 0 && !Lu && $f();
  }
  return t;
}
function $f() {
  Lu = !1;
  for (const n of Ho) {
    (n.f & Ln) !== 0 && En(n, Ha);
    let t;
    try {
      t = wo(n);
    } catch {
      t = !0;
    }
    t && Ls(n);
  }
  Ho.clear();
}
function pi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return _(n, a), r;
}
function lo(n) {
  _(n, n.v + 1);
}
function Nu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Nn) === 0;
      if (c && En(l, t), (i & Fo) !== 0)
        Ho.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Wn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        ja?.delete(u), (i & ds) === 0 && (i & Pa && (Ht === null || (Ht.f & jo) === 0) && (l.f |= ds), Nu(u, Ha, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Ra) !== 0 && ur !== null && ur.add(d), a !== null ? a.push(d) : gi(d);
      }
    }
}
function Wt(n) {
  if (typeof n != "object" || n === null || Cr in n)
    return n;
  const t = ci(n);
  if (t !== fu && t !== $d)
    return n;
  var a = /* @__PURE__ */ new Map(), r = $o(n), s = /* @__PURE__ */ Z(0), o = us, l = (i) => {
    if (us === o)
      return i();
    var c = Gt, u = us;
    Oa(null), Xi(o);
    var d = i();
    return Oa(c), Xi(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ Z(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && hf();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var m = /* @__PURE__ */ Z(u.value);
          return a.set(c, m), m;
        }) : _(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ Z(Cn));
            a.set(c, d), lo(s);
          }
        } else
          _(u, Cn), lo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Cr)
          return n;
        var d = a.get(c), m = c in i;
        if (d === void 0 && (!m || zr(i, c)?.writable) && (d = l(() => {
          var g = Wt(m ? i[c] : Cn), k = /* @__PURE__ */ Z(g);
          return k;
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
          var m = a.get(c), h = m?.v;
          if (m !== void 0 && h !== Cn)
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
        if (c === Cr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Cn || Reflect.has(i, c);
        if (u !== void 0 || Ht !== null && (!d || zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Wt(i[c]) : Cn, g = /* @__PURE__ */ Z(h);
            return g;
          }), a.set(c, u));
          var m = e(u);
          if (m === Cn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var m = a.get(c), h = c in i;
        if (r && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          m.v; g += 1) {
            var k = a.get(g + "");
            k !== void 0 ? _(k, Cn) : g in i && (k = l(() => /* @__PURE__ */ Z(Cn)), a.set(g + "", k));
          }
        if (m === void 0)
          (!h || zr(i, c)?.writable) && (m = l(() => /* @__PURE__ */ Z(void 0)), _(m, Wt(u)), a.set(c, m));
        else {
          h = m.v !== Cn;
          var b = l(() => Wt(u));
          _(m, b);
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
          lo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((m) => {
          var h = a.get(m);
          return h === void 0 || h.v !== Cn;
        });
        for (var [u, d] of a)
          d.v !== Cn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        vf();
      }
    }
  );
}
function Ki(n) {
  try {
    if (n !== null && typeof n == "object" && Cr in n)
      return n[Cr];
  } catch {
  }
  return n;
}
function eh(n, t) {
  return Object.is(Ki(n), Ki(t));
}
var vn, Iu, Du, Fu, ju;
function th() {
  if (vn === void 0) {
    vn = window, Iu = document, Du = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Fu = zr(t, "firstChild").get, ju = zr(t, "nextSibling").get, Hi(n) && (n[Fl] = void 0, n[pu] = null, n[jl] = void 0, n.__e = void 0), Hi(a) && (a[Bl] = void 0);
  }
}
function gr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function dr(n) {
  return (
    /** @type {TemplateNode | null} */
    Fu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function _o(n) {
  return (
    /** @type {TemplateNode | null} */
    ju.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ dr(n);
}
function Je(n, t = !1) {
  {
    var a = /* @__PURE__ */ dr(n);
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
function nh(n) {
  n.textContent = "";
}
function Bu() {
  return !1;
}
function ah(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function rh(n) {
  Ht === null && (Gt === null && uf(), cf()), wr && lf();
}
function sh(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function yr(n, t) {
  var a = Ht;
  a !== null && (a.f & na) !== 0 && (n |= na);
  var r = {
    ctx: Gn,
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
  Bt?.register_created_effect(r);
  var s = r;
  if ((n & zs) !== 0)
    xs !== null ? xs.push(r) : Lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ls(r);
    } catch (l) {
      throw da(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & js) === 0 && (s = s.first, (n & Ra) !== 0 && (n & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && sh(s, a), Gt !== null && (Gt.f & Wn) !== 0 && (n & _r) === 0)) {
    var o = (
      /** @type {Derived} */
      Gt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function mi() {
  return Gt !== null && !Ba;
}
function bo(n) {
  const t = yr(tl, null);
  return En(t, Ln), t.teardown = n, t;
}
function Pt(n) {
  rh();
  var t = (
    /** @type {Effect} */
    Ht.f
  ), a = !Gt && (t & za) !== 0 && Gn !== null && !Gn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Gn
    );
    (r.e ??= []).push(n);
  } else
    return Hu(n);
}
function Hu(n) {
  return yr(zs | nf, n);
}
function oh(n) {
  Lr.ensure();
  const t = yr(_r | js, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? cs(t, () => {
      da(t), r(void 0);
    }) : (da(t), r(void 0));
  });
}
function Bs(n) {
  return yr(zs, n);
}
function lh(n) {
  return yr(Ms | js, n);
}
function nl(n, t = 0) {
  return yr(tl | t, n);
}
function N(n, t = [], a = [], r = []) {
  Yf(r, t, a, (s) => {
    yr(tl, () => {
      n(...s.map(e));
    });
  });
}
function Hs(n, t = 0) {
  var a = yr(Ra | t, n);
  return a;
}
function Ta(n) {
  return yr(za | js, n);
}
function qu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = wr, r = Gt;
    Gi(!0), Oa(null);
    try {
      t.call(null);
    } finally {
      Gi(a), Oa(r);
    }
  }
}
function _i(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && tr(() => {
      s.abort(po);
    });
    var r = a.next;
    (a.f & _r) !== 0 ? a.parent = null : da(a, t), a = r;
  }
}
function ih(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & za) === 0 && da(t), t = a;
  }
}
function da(n, t = !0) {
  var a = !1;
  (t || (n.f & tf) !== 0) && n.nodes !== null && n.nodes.end !== null && (ch(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Dl, _i(n, t && !a), uo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  qu(n), n.f ^= Dl, n.f |= ba;
  var s = n.parent;
  s !== null && s.first !== null && Wu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function ch(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ _o(n);
    n.remove(), n = a;
  }
}
function Wu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function cs(n, t, a = !0) {
  var r = [];
  Yu(n, r, !0);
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
function Yu(n, t, a) {
  if ((n.f & na) === 0) {
    n.f ^= na;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & _r) === 0) {
        var l = (s.f & br) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & za) !== 0 && (n.f & Ra) !== 0;
        Yu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function qo(n) {
  Uu(n, !0);
}
function Uu(n, t) {
  if ((n.f & na) !== 0) {
    n.f ^= na, (n.f & Ln) === 0 && (En(n, Nn), Lr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & br) !== 0 || (a.f & za) !== 0;
      Uu(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function bi(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ _o(a);
      t.append(a), a = s;
    }
}
let Co = !1, wr = !1;
function Gi(n) {
  wr = n;
}
let Gt = null, Ba = !1;
function Oa(n) {
  Gt = n;
}
let Ht = null;
function er(n) {
  Ht = n;
}
let $a = null;
function Ku(n) {
  Gt !== null && ($a ??= /* @__PURE__ */ new Set()).add(n);
}
let ca = null, _a = 0, Ma = null;
function uh(n) {
  Ma = n;
}
let Gu = 1, os = 0, us = os;
function Xi(n) {
  us = n;
}
function Xu() {
  return ++Gu;
}
function wo(n) {
  var t = n.f;
  if ((t & Nn) !== 0)
    return !0;
  if (t & Wn && (n.f &= ~ds), (t & Ha) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (wo(
        /** @type {Derived} */
        o
      ) && Ru(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Pa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ja === null && En(n, Ln);
  }
  return !1;
}
function Vu(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !($a !== null && $a.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Wn) !== 0 ? Vu(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? En(o, Nn) : (o.f & Ln) !== 0 && En(o, Ha), gi(
        /** @type {Effect} */
        o
      ));
    }
}
function Ju(n) {
  var t = ca, a = _a, r = Ma, s = Gt, o = $a, l = Gn, i = Ba, c = us, u = n.f;
  ca = /** @type {null | Value[]} */
  null, _a = 0, Ma = null, Gt = (u & (za | _r)) === 0 ? n : null, $a = null, Os(n.ctx), Ba = !1, us = ++os, n.ac !== null && (tr(() => {
    n.ac.abort(po);
  }), n.ac = null);
  try {
    n.f |= jo;
    var d = (
      /** @type {Function} */
      n.fn
    ), m = d();
    n.f |= hs;
    var h = n.deps, g = Bt?.is_fork;
    if (ca !== null) {
      var k;
      if (g || uo(n, _a), h !== null && _a > 0)
        for (h.length = _a + ca.length, k = 0; k < ca.length; k++)
          h[_a + k] = ca[k];
      else
        n.deps = h = ca;
      if (mi() && (n.f & Pa) !== 0)
        for (k = _a; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !g && h !== null && _a < h.length && (uo(n, _a), h.length = _a);
    if (xu() && Ma !== null && !Ba && h !== null && (n.f & (Wn | Ha | Nn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Ma.length; k++)
        Vu(
          Ma[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (os++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = os;
      if (t !== null)
        for (const b of t)
          b.rv = os;
      Ma !== null && (r === null ? r = Ma : r.push(.../** @type {Source[]} */
      Ma));
    }
    return (n.f & Or) !== 0 && (n.f ^= Or), m;
  } catch (b) {
    return Su(b);
  } finally {
    n.f ^= jo, ca = t, _a = a, Ma = r, Gt = s, $a = o, Os(l), Ba = i, us = c;
  }
}
function dh(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Jd.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Wn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ca === null || !Do.call(ca, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Pa) !== 0 && (o.f ^= Pa, o.f &= ~ds), o.v !== Cn && di(o), o.ac !== null && tr(() => {
      o.ac.abort(po), o.ac = null, En(o, Nn);
    }), Xf(o), uo(o, 0);
  }
}
function uo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      dh(n, a[r]);
}
function Ls(n) {
  var t = n.f;
  if ((t & ba) === 0) {
    En(n, Ln);
    var a = Ht, r = Co;
    Ht = n, Co = (t & (za | _r)) === 0;
    try {
      (t & (Ra | vu)) !== 0 ? ih(n) : _i(n), qu(n);
      var s = Ju(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Gu;
      var o;
    } finally {
      Co = r, Ht = a;
    }
  }
}
async function Nr() {
  await Promise.resolve(), Jf();
}
function e(n) {
  var t = n.f, a = (t & Wn) !== 0;
  if (Gt !== null && !Ba) {
    var r = Ht !== null && (Ht.f & ba) !== 0;
    if (!r && ($a === null || !$a.has(n))) {
      var s = Gt.deps;
      if ((Gt.f & jo) !== 0)
        n.rv < os && (n.rv = os, ca === null && s !== null && s[_a] === n ? _a++ : ca === null ? ca = [n] : ca.push(n));
      else {
        Gt.deps ??= [], Do.call(Gt.deps, n) || Gt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Gt] : Do.call(o, Gt) || o.push(Gt);
      }
    }
  }
  if (wr && is.has(n))
    return is.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (wr) {
      var i = l.v;
      return ((l.f & Ln) === 0 && l.reactions !== null || Qu(l)) && (i = hi(l)), is.set(l, i), i;
    }
    var c = (l.f & Pa) === 0 && !Ba && Gt !== null && (Co || (Gt.f & Pa) !== 0), u = (l.f & hs) === 0;
    wo(l) && (c && (l.f |= Pa), Ru(l)), c && !u && (Pu(l), Zu(l));
  }
  if (ja?.has(n))
    return ja.get(n);
  if ((n.f & Or) !== 0)
    throw n.v;
  return n.v;
}
function Zu(n) {
  if (n.f |= Pa, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Wn) !== 0 && (t.f & Pa) === 0 && (Pu(
        /** @type {Derived} */
        t
      ), Zu(
        /** @type {Derived} */
        t
      ));
}
function Qu(n) {
  if (n.v === Cn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (is.has(t) || (t.f & Wn) !== 0 && Qu(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function _n(n) {
  var t = Ba;
  try {
    return Ba = !0, n();
  } finally {
    Ba = t;
  }
}
const fh = ["touchstart", "touchmove"];
function hh(n) {
  return fh.includes(n);
}
const eo = Symbol("events"), $u = /* @__PURE__ */ new Set(), Wl = /* @__PURE__ */ new Set();
function ed(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Yl.call(t, o), !o.cancelBubble)
      return tr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Fa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function vh(n, t, a, r = {}) {
  var s = ed(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ct(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = ed(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && bo(() => {
    t.removeEventListener(n, l, o);
  });
}
function Q(n, t, a) {
  (t[eo] ??= {})[n] = a;
}
function jt(n) {
  for (var t = 0; t < n.length; t++)
    $u.add(n[t]);
  for (var a of Wl)
    a(n);
}
let Vi = null;
function Yl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Vi = n;
  var l = 0, i = Vi === n && n[eo];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[eo] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Zd(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Gt, m = Ht;
    Oa(null), er(null);
    try {
      for (var h, g = []; o !== null && o !== t; ) {
        try {
          var k = o[eo]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (b) {
          h ? g.push(b) : h = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of g)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      n[eo] = t, delete n.currentTarget, Oa(d), er(m);
    }
  }
}
const gh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function ph(n) {
  return (
    /** @type {string} */
    gh?.createHTML(n) ?? n
  );
}
function td(n) {
  var t = ah("template");
  return t.innerHTML = ph(n.replaceAll("<!>", "<!---->")), t.content;
}
function Ns(n, t) {
  var a = (
    /** @type {Effect} */
    Ht
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & bu) !== 0, r = (t & Af) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = td(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ dr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Du ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Ns(i, c);
    } else
      Ns(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function mh(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & bu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        td(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ dr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ dr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ dr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ dr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(u)
      ), m = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Ns(d, m);
    } else
      Ns(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Xn(n, t) {
  return /* @__PURE__ */ mh(n, t, "svg");
}
function gn(n = "") {
  {
    var t = gr(n + "");
    return Ns(t, t), t;
  }
}
function ua() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = gr();
  return n.append(t, a), Ns(t, a), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Ul = !0;
function I(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Bl] ??= n.nodeValue) && (n[Bl] = a, n.nodeValue = `${a}`);
}
function _h(n, t) {
  return bh(n, t);
}
const ko = /* @__PURE__ */ new Map();
function bh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  th();
  var c = void 0, u = oh(() => {
    var d = a ?? t.appendChild(gr());
    qf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        It({});
        var k = (
          /** @type {ComponentContext} */
          Gn
        );
        o && (k.c = o), s && (r.$$events = s), Ul = l, c = n(g, r) || {}, Ul = !0, Dt();
      },
      i
    );
    var m = /* @__PURE__ */ new Set(), h = (g) => {
      for (var k = 0; k < g.length; k++) {
        var b = g[k];
        if (!m.has(b)) {
          m.add(b);
          var p = hh(b);
          for (const R of [t, document]) {
            var x = ko.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), ko.set(R, x));
            var S = x.get(b);
            S === void 0 ? (R.addEventListener(b, Yl, { passive: p }), x.set(b, 1)) : x.set(b, S + 1);
          }
        }
      }
    };
    return h(el($u)), Wl.add(h), () => {
      for (var g of m)
        for (const p of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            ko.get(p)
          ), b = (
            /** @type {number} */
            k.get(g)
          );
          --b == 0 ? (p.removeEventListener(g, Yl), k.delete(g), k.size === 0 && ko.delete(p)) : k.set(g, b);
        }
      Wl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return wh.set(c, u), c;
}
let wh = /* @__PURE__ */ new WeakMap();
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
        i && (da(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            bi(l, u), u.append(gr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            da(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), cs(l, i, !1)) : i();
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
    ), s = Bu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = gr();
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
function U(n, t, a = !1) {
  var r = new al(n), s = a ? br : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Hs(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const yh = Symbol("NaN");
function fo(n, t, a) {
  var r = new al(n);
  Hs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    yh), r.ensure(s, a);
  });
}
function Ia(n, t) {
  return t;
}
function xh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let m = t[i];
    cs(
      m,
      () => {
        if (o) {
          if (o.pending.delete(m), o.done.add(m), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Kl(n, el(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      nh(d), d.append(u), n.items.clear();
    }
    Kl(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Kl(n, t, a = !0) {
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
      bi(o, l);
    } else
      da(t[s], a);
  }
}
var Ji;
function Mt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & _u) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(gr());
  }
  var d = null, m = /* @__PURE__ */ mo(() => {
    var R = a();
    return (
      /** @type {V[]} */
      $o(R) ? R : R == null ? [] : el(R)
    );
  }), h, g = /* @__PURE__ */ new Map(), k = !0;
  function b(R) {
    (S.effect.f & ba) === 0 && (S.pending.delete(R), S.fallback = d, kh(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Qa) === 0 ? qo(d) : (d.f ^= Qa, to(d, null, l)) : cs(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var x = Hs(() => {
    h = /** @type {V[]} */
    e(m);
    for (var R = h.length, z = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      Bt
    ), A = Bu(), E = 0; E < R; E += 1) {
      var C = h[E], L = r(C, E), O = k ? null : i.get(L);
      O ? (O.v && Cs(O.v, C), O.i && Cs(O.i, E), A && D.unskip_effect(O.e)) : (O = Sh(
        i,
        k ? l : Ji ??= gr(),
        C,
        L,
        E,
        s,
        t,
        a
      ), k || (O.e.f |= Qa), i.set(L, O)), z.add(L);
    }
    if (R === 0 && o && !d && (k ? d = Ta(() => o(l)) : (d = Ta(() => o(Ji ??= gr())), d.f |= Qa)), R > z.size && of(), !k)
      if (g.set(D, z), A) {
        for (const [Y, K] of i)
          z.has(Y) || D.skip_effect(K.e);
        D.oncommit(b), D.ondiscard(p);
      } else
        b(D);
    e(m);
  }), S = { effect: x, items: i, pending: g, outrogroups: null, fallback: d };
  k = !1;
}
function Js(n) {
  for (; n !== null && (n.f & za) === 0; )
    n = n.next;
  return n;
}
function kh(n, t, a, r, s) {
  var o = (r & bf) !== 0, l = t.length, i = n.items, c = Js(n.effect.first), u, d = null, m, h = [], g = [], k, b, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], b = s(k, x), p = /** @type {EachItem} */
      i.get(b).e, (p.f & Qa) === 0 && (p.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], b = s(k, x), p = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const O of n.outrogroups)
        O.pending.delete(p), O.done.delete(p);
    if ((p.f & na) !== 0 && (qo(p), o && (p.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Qa) !== 0)
      if (p.f ^= Qa, p === c)
        to(p, null, a);
      else {
        var S = d ? d.next : c;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Er(n, d, p), Er(n, p, S), to(p, S, a), d = p, h = [], g = [], c = Js(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < g.length) {
          var R = g[0], z;
          d = R.prev;
          var D = h[0], A = h[h.length - 1];
          for (z = 0; z < h.length; z += 1)
            to(h[z], R, a);
          for (z = 0; z < g.length; z += 1)
            u.delete(g[z]);
          Er(n, D.prev, A.next), Er(n, d, D), Er(n, A, R), c = R, d = A, x -= 1, h = [], g = [];
        } else
          u.delete(p), to(p, c, a), Er(n, p.prev, p.next), Er(n, p, d === null ? n.effect.first : d.next), Er(n, d, p), d = p;
        continue;
      }
      for (h = [], g = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = Js(c.next);
      if (c === null)
        continue;
    }
    (p.f & Qa) === 0 && h.push(p), d = p, c = Js(p.next);
  }
  if (n.outrogroups !== null) {
    for (const O of n.outrogroups)
      O.pending.size === 0 && (Kl(n, el(O.done)), n.outrogroups?.delete(O));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var E = [];
    if (u !== void 0)
      for (p of u)
        (p.f & na) === 0 && E.push(p);
    for (; c !== null; )
      (c.f & na) === 0 && c !== n.fallback && E.push(c), c = Js(c.next);
    var C = E.length;
    if (C > 0) {
      var L = (r & _u) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < C; x += 1)
          E[x].nodes?.a?.measure();
        for (x = 0; x < C; x += 1)
          E[x].nodes?.a?.fix();
      }
      xh(n, E, L);
    }
  }
  o && Fa(() => {
    if (m !== void 0)
      for (p of m)
        p.nodes?.a?.apply();
  });
}
function Sh(n, t, a, r, s, o, l, i) {
  var c = (l & mf) !== 0 ? (l & wf) === 0 ? /* @__PURE__ */ Qf(a, !1, !1) : fs(a) : null, u = (l & _f) !== 0 ? fs(s) : null;
  return {
    v: c,
    i: u,
    e: Ta(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function to(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Qa) === 0 ? (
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
function Er(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function yo(n, t, ...a) {
  var r = new al(n);
  Hs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, br);
}
function Mh(n, t, a) {
  var r = new al(n);
  Hs(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, br);
}
const Eh = () => performance.now(), fr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Eh(),
  tasks: /* @__PURE__ */ new Set()
};
function nd() {
  const n = fr.now();
  fr.tasks.forEach((t) => {
    t.c(n) || (fr.tasks.delete(t), t.f());
  }), fr.tasks.size !== 0 && fr.tick(nd);
}
function Th(n) {
  let t;
  return fr.tasks.size === 0 && fr.tick(nd), {
    promise: new Promise((a) => {
      fr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      fr.tasks.delete(t);
    }
  };
}
function So(n, t) {
  tr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Ah(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Zi(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Ah(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Rh = (n) => n;
function Ph(n, t, a) {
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
        var { position: u, width: d, height: m } = getComputedStyle(n);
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
          }, h.position = "absolute", h.width = d, h.height = m;
          var g = n.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var k = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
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
  var s = (n & Mf) !== 0, o = (n & Ef) !== 0, l = s && o, i = (n & Tf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, m = t.style.overflow, h, g;
  function k() {
    return tr(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || h?.abort(), h = Wo(
        t,
        k(),
        g,
        1,
        () => {
          So(t, "introstart");
        },
        () => {
          So(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = m;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Wo(
        t,
        k(),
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
      h?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ht
  );
  if ((p.nodes.t ??= []).push(b), s && Ul) {
    var x = i;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & br) !== 0; )
        for (; (S = S.parent) && (S.f & Ra) === 0; )
          ;
      x = !S || (S.f & hs) !== 0;
    }
    x && Bs(() => {
      _n(() => b.in());
    });
  }
}
function Wo(n, t, a, r, s, o) {
  var l = r === 1;
  if (ys(t)) {
    var i, c = !1;
    return Fa(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Wo(n, x, a, r, s, o);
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
      abort: Xt,
      deactivate: Xt,
      reset: Xt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: m, easing: h = Rh } = t;
  var g = [];
  if (l && a === void 0 && (m && m(0, 1), d)) {
    var k = Zi(d(0, 1));
    g.push(k, k);
  }
  var b = () => 1 - r, p = n.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - x, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), z = [];
    if (R > 0) {
      var D = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), E = 0; E <= A; E += 1) {
          var C = x + S * h(E / A), L = Zi(d(C, 1 - C));
          z.push(L), D ||= L.overflow === "hidden";
        }
      D && (n.style.overflow = "hidden"), b = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + S * h(O / R);
      }, m && Th(() => {
        if (p.playState !== "running") return !1;
        var O = b();
        return m(O, 1 - O), !0;
      });
    }
    p = n.animate(z, { duration: R, fill: "forwards" }), p.onfinish = () => {
      b = () => r, m?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Xt);
    },
    deactivate: () => {
      o = Xt;
    },
    reset: () => {
      r === 0 && m?.(1, 0);
    },
    t: () => b()
  };
}
function Tn(n, t, a) {
  Bs(() => {
    var r = _n(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function ad(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = ad(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function zh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = ad(n)) && (r && (r += " "), r += t);
  return r;
}
function rl(n) {
  return typeof n == "object" ? zh(n) : n ?? "";
}
const Qi = [...` 	
\r\f \v\uFEFF`];
function Oh(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Qi.includes(r[l - 1])) && (i === r.length || Qi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function $i(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Ch(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += $i(r)), s && (a += $i(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ge(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Fl]
  );
  if (l !== a || l === void 0) {
    var i = Oh(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Fl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function vl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Yt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[jl]
  );
  if (s !== t) {
    var o = Ch(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[jl] = t;
  } else r && (Array.isArray(r) ? (vl(n, a?.[0], r[0]), vl(n, a?.[1], r[1], "important")) : vl(n, a, r));
  return r;
}
function no(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!$o(t))
      return zf();
    for (var r of n.options)
      r.selected = t.includes(ec(r));
    return;
  }
  for (r of n.options) {
    var s = ec(r);
    if (eh(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Mo(n) {
  var t = new MutationObserver(() => {
    "__value" in n && no(n, n.__value);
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
function ec(n) {
  return "__value" in n ? n.__value : n.value;
}
const Lh = Symbol("is custom element"), Nh = Symbol("is html"), Ih = rf ? "progress" : "PROGRESS";
function hr(n, t) {
  var a = wi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Ih) || (n.value = t ?? "");
}
function Dh(n, t) {
  var a = wi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ue(n, t, a, r) {
  var s = wi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[af] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Fh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function wi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[pu] ??= {
      [Lh]: n.nodeName.includes("-"),
      [Nh]: n.namespaceURI === Rf
    }
  );
}
var tc = /* @__PURE__ */ new Map();
function Fh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = tc.get(t);
  if (a) return a;
  tc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Qd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = ci(s);
  }
  return a;
}
function ho(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Bf(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = gl(n) ? pl(o) : o, a(o), Bt !== null && r.add(Bt), await Nr(), o !== (o = t())) {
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
  _n(t) == null && n.value && (a(gl(n) ? pl(n.value) : n.value), Bt !== null && r.add(Bt)), nl(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Bt
      );
      if (r.has(o))
        return;
    }
    gl(n) && s === pl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function gl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function pl(n) {
  return n === "" ? null : +n;
}
class yi {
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
          yi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var jh = /* @__PURE__ */ new yi({
  box: "border-box"
});
function Ir(n, t, a) {
  var r = jh.observe(n, () => a(n[t]));
  Bs(() => (_n(() => a(n[t])), r));
}
function ml(n, t) {
  return n === t || n?.[Cr] === t;
}
function Yn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Gn.r
  ), o = (
    /** @type {Effect} */
    Ht
  );
  return Bs(() => {
    var l, i;
    return nl(() => {
      l = i, i = [], _n(() => {
        ml(a(...i), n) || (t(n, ...i), l && ml(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Dl; )
        c = c.parent;
      const u = () => {
        i && ml(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function Bh(n, t, a = t) {
  var r = n === "x", s = () => tr(() => {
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
  }), Bs(s), bo(() => {
    removeEventListener("scroll", s);
  });
}
function rd(n, t) {
  jf(window, ["resize"], () => tr(() => t(window[n])));
}
const Hh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ys(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      ys(s) && (s = s());
      const o = zr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ys(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = zr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Cr || t === gu) return !1;
    for (let a of n.props)
      if (ys(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (ys(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function qh(...n) {
  return new Proxy({ props: n }, Hh);
}
function ae(n, t, a, r) {
  var s = !0, o = (a & kf) !== 0, l = (a & Sf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ co(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? _n(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let m;
  if (o) {
    var h = Cr in n || gu in n;
    m = zr(n, t)?.set ?? (h && t in n ? (z) => n[t] = z : void 0);
  }
  var g, k = !1;
  o ? [g, k] = Df(() => (
    /** @type {V} */
    n[t]
  )) : g = /** @type {V} */
  n[t], g === void 0 && r !== void 0 && (g = d(), m && (ff(), m(g)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (c = !0, z);
  }, (a & xf) === 0)
    return b;
  if (m) {
    var p = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, D) {
        return arguments.length > 0 ? ((!D || p || k) && m(D ? b() : z), z) : b();
      })
    );
  }
  var x = !1, S = ((a & yf) !== 0 ? co : mo)(() => (x = !1, b()));
  o && e(S);
  var R = (
    /** @type {Effect} */
    Ht
  );
  return (
    /** @type {() => V} */
    (function(z, D) {
      if (arguments.length > 0) {
        const A = D ? e(S) : o ? Wt(z) : z;
        return _(S, A), x = !0, i !== void 0 && (i = A), z;
      }
      return wr && x || (R.f & ba) !== 0 ? S.v : e(S);
    })
  );
}
function bn(n) {
  Gn === null && mu(), Pt(() => {
    const t = _n(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Wh(n) {
  Gn === null && mu(), bn(() => () => _n(n));
}
const Yh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Yh);
const Uh = "X-Keep", Kh = "X-Stay", sl = 1 / 0, ol = (n) => n === sl ? "full" : String(n), sd = (n) => n === "full" ? sl : Number(n), Gh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Xh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Vh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Jh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: sl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Zh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Es = [768, 1536], od = 0.9, yn = globalThis.document?.documentElement.dataset.hosted !== void 0, nc = globalThis.document?.documentElement.dataset.hosted === "out", xi = /* @__PURE__ */ new Set();
function Qh(n = []) {
  for (const t of n) xi.add(t);
}
const ki = (n, t) => `/${n}/${t}.webp${xi.has(t) ? "?hidden" : ""}`, ks = (n, t = yn) => t ? `/p/384/${n}` : ki("t", n), ac = (n, t = yn) => t ? `/p/160/${n}` : ki("t", n), ts = (n) => Es.find((t) => n * od <= t) ?? Es[Es.length - 1], Yo = (n, t = 1 / 0, a = yn) => a ? `/p/${ts(t)}/${n}` : ki(ts(t) === Es[0] ? "m" : "d", n), ld = Es[Es.length - 1], $h = (n) => n * od > ld, ev = (n, t = yn) => t ? `/p/full/${n}` : `/x/${n}.avif${xi.has(n) ? "?hidden" : ""}`;
function tv(n) {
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
const Gl = (n, t = {}) => n + tv(t);
async function pa(n, t = {}) {
  const a = await fetch(Gl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Qh(r.hidden), r;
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
function rc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Kt = {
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
  counts: (n, t) => pa("/api/triage/counts", { ...rc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => pa("/api/triage/files"),
  screen: (n, t = {}) => pa("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => pa("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => pa("/api/triage/page", { ...rc(n), limit: a, ...t || {} }),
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
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Kh]: "1" } : {} });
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
function nv() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function id(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const sc = ["B", "KB", "MB", "GB", "TB"];
function Jn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < sc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${sc[a]}`;
}
function _t(n) {
  return (Number(n) || 0).toLocaleString();
}
const [av, rv] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function pr(n, t = "long") {
  return (t === "long" ? av : rv).format(ll(n));
}
const sv = new Intl.DateTimeFormat(void 0, { month: "long" }), Si = new Intl.DateTimeFormat(void 0, { month: "short" }), ov = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), cd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function ll(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function lv(n) {
  return n ? { name: Si.format(ll(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function iv(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = ll(n);
  return {
    month: Si.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: cd.format(a)
  };
}
function cv(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = ll(n), s = n.slice(0, 4), o = ov.format(r), l = cd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? sv : Si).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Mi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], ud = "photos.days";
function uv() {
  const n = localStorage.getItem(ud);
  return Mi.some(({ value: t }) => t === n) ? n : "above";
}
function dv(n) {
  return localStorage.setItem(ud, n), n;
}
async function ir(n, t) {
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
const oc = 2e3, Ea = {
  status: () => ir(""),
  drives: () => ir("/drives"),
  shots: () => ir("/shots"),
  pick: () => ir("/pick", {}),
  scan: (n) => ir("/scan", n === void 0 ? {} : { source: n }),
  add: () => ir("/add", {}),
  stop: () => ir("/stop", {}),
  drop: () => ir("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += oc)
      await ir("/choose", { [n]: t.slice(a, a + oc) });
  }
}, Xl = (n) => `/api/import/t/${n.s}.webp`, fv = (n) => `/api/import/p/${n.s}.webp`, hv = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Uo = (n) => hv[n.hint], dd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Vl = (n) => n ? pr(n) : "No reliable date";
function vv(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function il(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Jl = (n, t, a = t + "s") => `${_t(n)} ${n === 1 ? t : a}`, Zl = (n, t) => [n && Jl(n, "photo"), t && Jl(t, "video")].filter(Boolean).join(" and "), Ql = "http://www.w3.org/2000/svg", ns = {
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
}, vr = {
  ...ns,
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
}, gv = [
  { dark: "tint", light: "tintLight", base: ns },
  { dark: "sheet", light: "sheetLight", base: vr },
  { dark: "control", light: "controlLight", base: vr },
  { dark: "ink", light: "inkLight", base: vr },
  { dark: "tally", light: "tallyLight", base: vr },
  { dark: "tallyInk", light: "tallyInkLight", base: vr }
], $l = /* @__PURE__ */ new Set();
let Aa = { ...vr };
function pv() {
  return Aa;
}
function _l(n) {
  Aa = bv(n), Ei();
  for (const t of $l) t(Aa);
  return Aa;
}
function mv(n) {
  return $l.add(n), () => $l.delete(n);
}
function ao(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function _v(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Hn(ao(n.r, t.r), 0, 255),
    g: Hn(ao(n.g, t.g), 0, 255),
    b: Hn(ao(n.b, t.b), 0, 255),
    a: Hn(ao(n.a, t.a), 0, 1)
  };
}
function bv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(vr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = _v(t[r], s) : a[r] = ao(t[r], s);
  return a;
}
function ka({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Mn(r, 3)})`;
}
function Mn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function lc(n, t) {
  const a = 0.4 + Hn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Hn(t, 0, 100) / 100) };
}
function ic(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Hn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Hn(o ** (0.1 + Hn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const wv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function yv(n, t, a) {
  const r = Hn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const k = g / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const m = [], h = (g, k, b, p) => {
    let x = Math.atan2(g, -k);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(p, b);
    S < 0 && (S += Math.PI * 2);
    const R = Mn(ic(S, a), 3);
    m.push(`rgba(255, 255, 255, ${R}) ${Mn(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [g, k, b] of wv)
    for (let p = 0; p <= u; p++) {
      const [x, S] = d[b ? u - p : p];
      h(g * (i + x), k * (c + S), g * x ** (r - 1), -k * S ** (r - 1));
    }
  return m.push(`rgba(255, 255, 255, ${Mn(ic(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function Ei() {
  const n = Aa, t = document.documentElement.style, a = lc(n.refFresnelRange, n.refFresnelHardness), r = lc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Mn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Mn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", ka(n.tint)), t.setProperty("--glass-tint-light", ka(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", ka(n.sheet)), t.setProperty("--glass-tint-sheet-light", ka(n.sheetLight)), t.setProperty("--glass-ctl-dark", ka(n.control)), t.setProperty("--glass-ctl-light", ka(n.controlLight)), t.setProperty("--glass-text-dark", ka(n.ink)), t.setProperty("--glass-text-light", ka(n.inkLight)), t.setProperty("--glass-tint-tally-dark", ka(n.tally)), t.setProperty("--glass-tint-tally-light", ka(n.tallyLight)), t.setProperty("--glass-text-tally-dark", ka(n.tallyInk)), t.setProperty("--glass-text-tally-light", ka(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Mn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Mn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Mn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Mn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Mn(n.shadowX)}px ${Mn(-n.shadowY)}px ${Mn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Mn(Hn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Mn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Mn(Math.log2(Hn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Mn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Mn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Mn(Hn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Mn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Mn(r.blur)}px`);
}
function Hn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function xv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const kv = 0.75;
function Sv(n, t, a) {
  const r = n / 2, s = t / 2, o = Hn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, g) => xv(h - r, g - s, r, s, l, o), d = 256, m = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const g = 1 - h / d, k = Math.asin(Hn(g * g, 0, 1)), b = Math.asin(Hn(Math.sin(k) / c, 0, 1));
    m[h] = Math.tan(k - b) * i;
  }
  return (h, g) => {
    const k = Math.max(-u(h, g), kv);
    if (k >= i) return null;
    const b = m[Math.round(k / i * d)];
    if (b === 0) return null;
    const p = 0.75, x = u(h + p, g) - u(h - p, g), S = u(h, g + p) - u(h, g - p), R = Math.hypot(x, S);
    if (R === 0) return null;
    const z = -b / R;
    return { dx: x * z, dy: S * z };
  };
}
function Mv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, m = new Float32Array(d), h = new Float32Array(d);
  let g = 0;
  for (let b = 0; b < o; b++)
    for (let p = 0; p < s; p++) {
      const x = r((p + 0.5) / a, (b + 0.5) / a);
      if (!x) continue;
      const S = b * s + p;
      m[S] = x.dx, h[S] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > g && (g = R);
    }
  const k = g > 0 ? 127 / g : 0;
  for (let b = 0; b < d; b++) {
    const p = b * 4;
    u[p] = 128 + Hn(Math.round(m[b] * k), -127, 127), u[p + 1] = 128 + Hn(Math.round(h[b] * k), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const bl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function wl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Mn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Ev = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ps = null, Tv = 0;
function Av() {
  if (ps) return ps;
  const n = document.createElementNS(Ql, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), ps = document.createElementNS(Ql, "defs"), n.appendChild(ps), document.body.appendChild(n), ps.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Ev}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ps;
}
function An(n) {
  const t = `glass-refract-${++Tv}`, a = document.createElementNS(Ql, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Av().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const m = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Aa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Aa.blurEdge ? d : "");
  }
  function g() {
    const D = getComputedStyle(n), A = D.borderTopLeftRadius, E = Number.parseFloat(D.getPropertyValue("--glass-roundness"));
    return {
      ...Aa,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : Aa.shapeRadius,
      shapeRoundness: E ? 2 ** E : Aa.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", yv(r, s, g()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const D = g(), A = Mv(r, s, o, Sv(r, s, D)), E = D.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + wl(A.scale * (1 + E), bl[0], "r") + wl(A.scale, bl[1], "g") + wl(A.scale * (1 - E), bl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const C = getComputedStyle(n).backdropFilter.includes("url(");
    C || (d = "", h()), n.classList.toggle("bends", C), u = c.map((L) => Aa[L]).join(" ");
  }
  function p() {
    m || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const x = new ResizeObserver(([D]) => {
    const A = D.borderBoxSize?.[0], E = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(D.contentRect.width), h: Math.round(D.contentRect.height) };
    E.w === r && E.h === s || (r = E.w, s = E.h, k(), p());
  });
  x.observe(n);
  let S = null;
  function R() {
    S?.removeEventListener("change", R), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", R), p();
  }
  R();
  const z = mv(() => {
    k(), c.map((D) => Aa[D]).join(" ") !== u ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), x.disconnect(), S.removeEventListener("change", R), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var Rv = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Pv = /* @__PURE__ */ M("<section><!> <!></section>");
function Ti(n, t) {
  let a = ae(t, "title", 3, ""), r = ae(t, "middle", 3, !1);
  var s = Pv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Rv(), m = f(d);
      N(() => I(m, a())), y(u, d);
    };
    U(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  yo(c, () => t.children), Tn(s, (u) => An?.(u)), N(() => o = Ge(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var zv = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Ov = /* @__PURE__ */ Xn('<path d="m15 25 6.5 6.5L34 18"></path>'), Cv = /* @__PURE__ */ Xn('<path d="M24 14v13M24 33.5v.1"></path>'), Lv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Nv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Iv = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Dv = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Fv = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), jv = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Bv = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Hv(n, t) {
  It(t, !0);
  const a = (i) => {
    var c = zv(), u = f(c);
    N(
      (d) => {
        ue(c, "title", t.batch.source), I(u, d);
      },
      [() => il(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ B(() => t.batch.summary), s = /* @__PURE__ */ B(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ B(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ B(() => [
    [
      "Added",
      Zl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Jn(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && _t(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && _t(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && _t(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && _t(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && _t(e(s))
    ]
  ].filter((i) => i[1]));
  Ti(n, {
    middle: !0,
    children: (i, c) => {
      var u = Bv(), d = Je(u);
      let m;
      var h = v(f(d));
      {
        var g = (C) => {
          var L = Ov();
          y(C, L);
        }, k = (C) => {
          var L = Cv();
          y(C, L);
        };
        U(h, (C) => {
          e(r).complete ? C(g) : C(k, -1);
        });
      }
      var b = v(d, 2);
      {
        var p = (C) => {
          var L = Lv(), O = v(Je(L), 2), Y = v(f(O));
          a(Y), y(C, L);
        }, x = (C) => {
          var L = Nv(), O = v(Je(L), 2), Y = f(O);
          a(Y), y(C, L);
        }, S = (C) => {
          var L = Fv(), O = v(Je(L), 2), Y = f(O), K = v(Y);
          a(K);
          var J = v(K), q = v(O, 2), oe = f(q);
          Mt(oe, 17, () => e(r).problems, (le) => le.name + le.why, (le, Me) => {
            var H = Iv(), V = f(H), se = f(V), W = v(V, 2), ye = f(W);
            N(() => {
              I(se, e(Me).name), I(ye, e(Me).why);
            }), y(le, H);
          });
          var G = v(oe, 2);
          {
            var te = (le) => {
              var Me = Dv(), H = f(Me);
              N((V) => I(H, `and ${V ?? ""} more`), [
                () => _t(e(r).problem_count - e(r).problems.length)
              ]), y(le, Me);
            };
            U(G, (le) => {
              e(r).problem_count > e(r).problems.length && le(te);
            });
          }
          N(
            (le) => {
              I(Y, `${le ?? ""} in `), I(J, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Jl(e(r).problem_count, "file")]
          ), y(C, L);
        };
        U(b, (C) => {
          e(r).complete ? C(p) : e(r).checked ? C(S, -1) : C(x, 1);
        });
      }
      var R = v(b, 2);
      Mt(R, 21, () => e(l), ([C, L]) => C, (C, L) => {
        var O = /* @__PURE__ */ B(() => ls(e(L), 2));
        let Y = () => e(O)[0], K = () => e(O)[1];
        var J = jv(), q = f(J), oe = f(q), G = v(q), te = f(G);
        N(() => {
          I(oe, Y()), I(te, K());
        }), y(C, J);
      });
      var z = v(R, 2), D = f(z), A = v(D, 2), E = f(A);
      N(() => {
        m = Ge(d, 0, "mark svelte-7wjaef", null, m, { bad: !e(r).complete }), I(E, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), Q("click", D, function(...C) {
        t.onread?.apply(this, C);
      }), Q("click", A, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
const Da = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
Da && addEventListener("photosback", () => {
  const n = as.pop();
  Da.over(as.length), n?.();
});
function qv(n) {
  const t = () => n();
  return as.push(t), Da.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), Da.over(as.length));
  };
}
function vo(n) {
  if (Da) return qv(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Wv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function cl(n) {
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
  const o = Zs(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Wv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = Zs(d)[Zs(d).indexOf(t) + u];
    else if (d) {
      const m = Zs(d);
      i = o[o.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const m = [...a.querySelectorAll("[data-col]")], h = m[m.indexOf(s) + u], g = h ? Zs(h) : [];
      i = g.find((k) => k.dataset.current === "true") ?? g[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Zs(n) {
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
function Is(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Yv = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Uv = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ai(n, t) {
  It(t, !0);
  let a = ae(t, "items", 19, () => []), r = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Z(null), o = /* @__PURE__ */ Z(0), l = /* @__PURE__ */ Z(0);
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
  }), bn(() => vo(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Uv();
  Ct("pointerdown", vn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ct("scroll", vn, () => r()()), Ct("blur", vn, () => r()()), Ct("keydown", vn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  Mt(c, 21, a, (d) => d.label, (d, m) => {
    var h = Yv(), g = f(h), k = f(g);
    N(() => I(k, e(m).label)), Q("click", h, () => i(e(m))), y(d, h);
  }), Yn(c, (d) => _(s, d), () => e(s)), Tn(c, (d) => An?.(d)), N(() => u = Yt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), Q("keydown", c, function(...d) {
    cl?.apply(this, d);
  }), Q("contextmenu", c, (d) => d.preventDefault()), wa(1, c, () => Ko, () => ({ duration: 140 })), wa(2, c, () => Ko, () => ({ duration: 90 })), y(n, c), Dt();
}
jt(["keydown", "contextmenu", "click"]);
var Kv = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), Gv = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function yl(n, t) {
  It(t, !0);
  let a = ae(t, "no", 3, "Keep reviewing"), r = ae(t, "lasting", 3, !1), s = /* @__PURE__ */ Z(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Gv(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  yo(u, () => t.children);
  var d = v(u, 2), m = f(d);
  {
    var h = (p) => {
      var x = Kv(), S = f(x);
      N(() => I(S, a())), Q("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), y(p, x);
    };
    U(m, (p) => {
      a() && p(h);
    });
  }
  var g = v(m, 2);
  let k;
  var b = f(g);
  Tn(o, (p) => An?.(p)), Yn(o, (p) => _(s, p), () => e(s)), N(() => {
    ue(o, "aria-label", t.title), I(c, t.title), k = Ge(g, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), I(b, t.yes);
  }), Ct("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), Q("click", o, (p) => p.target === e(s) && t.onno()), Q("keydown", o, (p) => p.stopPropagation()), Q("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), y(n, o), Dt();
}
jt(["click", "keydown"]);
const Zr = 236, Xv = 300, Ss = 6, Lo = 8, ei = 12, Vv = 42, cc = 58, fd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function hd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: dd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Jv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = uc(a, s, r, t)), s = [];
  }, l = hd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((m) => m.index ?? []));
    a.push({ day: i, top: r, height: cc, indices: u }), r += cc;
    for (const d of c) {
      const m = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([m], t) < Zr * 0.8) {
        o();
        const k = [[]];
        for (const p of d.items)
          Qr([{ unit: d, items: k.at(-1) }], t) <= Zr && k.push([]), k.at(-1).push(p);
        const b = Qr([{ unit: d, items: k[0] }], t);
        k.forEach((p, x) => {
          const S = x === k.length - 1;
          r = uc(a, [{ unit: d, items: p, first: !x, last: S }], r, t, b);
        });
        continue;
      }
      const h = Qr(s, t), g = Qr([...s, m], t);
      s.length && g < Zr && Zr / g > h / Zr && o(), s.push(m), Qr(s, t) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ts = (n) => n.unit.items.length > 1;
function vd(n, t) {
  return Ts(n) || Ts(t) ? ei : Ss;
}
function Qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ss * (s.items.length - 1) + (Ts(s) ? Lo * 2 : 0), o && (a -= vd(n[o - 1], s));
    for (const l of s.items) r += fd(l);
  }), r ? a / r : 1 / 0;
}
function uc(n, t, a, r, s = 0) {
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= Xv ? o : Zr, i = Math.round(l), c = t.some(Ts), { first: u, last: d } = t[0], m = c && u ? Vv : 0, h = d ? Lo : Ss;
  c && n.at(-1)?.panels?.length === 0 && (a += ei - Ss);
  const g = [], k = [];
  let b = 0;
  t.forEach((x, S) => {
    S && (b += vd(t[S - 1], x));
    const R = Math.round(b);
    if (Ts(x) && (b += Lo), x.items.forEach((z, D) => {
      D && (b += Ss);
      const A = Math.round(b);
      b += fd(z) * l, g.push({ index: z.index, twin: z.twin, x: A, y: m, w: Math.round(b) - A, h: i });
    }), Ts(x)) {
      b += Lo;
      const { g: z, size: D } = x.unit, A = s ? r : Math.round(b) - R;
      k.push({ g: z, size: D, x: R, w: A, h: m + i + h, label: u, last: d });
    }
  });
  const p = m + i + (c ? h : 0);
  return n.push({ top: a, height: p, tiles: g, panels: k }), a + p + (c ? d ? ei : 0 : Ss);
}
function Zv(n, t, a) {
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
function Qv(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function xl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const No = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function gd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const $v = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function dc(n, t, a, r = gd(t)) {
  const s = t.filter((l) => No[n].has(l, r, a)), o = hd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function eg(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Ri(n) {
  try {
    const t = Uint8Array.from(atob(n), (K) => K.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, m = r >> 15, h = Math.max(3, m ? c ? 5 : 7 : r & 7), g = Math.max(3, m ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, b = 0;
    const p = (K, J, q) => {
      const oe = [];
      for (let G = 0; G < J; G++)
        for (let te = G ? 0 : 1; te * J < K * (J - G); te++) {
          const le = t[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          oe.push((le / 7.5 - 1) * q);
        }
      return oe;
    }, x = p(h, g, i), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), z = h / g, D = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), A = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), E = document.createElement("canvas");
    E.width = D, E.height = A;
    const C = E.getContext("2d", { willReadFrequently: !0 }), L = C.createImageData(D, A), O = [], Y = [];
    for (let K = 0, J = 0; K < A; K++)
      for (let q = 0; q < D; q++, J += 4) {
        let oe = s, G = o, te = l;
        for (let V = 0; V < h; V++) O[V] = Math.cos(Math.PI / D * (q + 0.5) * V);
        for (let V = 0; V < g; V++) Y[V] = Math.cos(Math.PI / A * (K + 0.5) * V);
        for (let V = 0, se = 0; V < g; V++)
          for (let W = V ? 0 : 1; W * g < h * (g - V); W++, se++)
            oe += x[se] * O[W] * Y[V] * 2;
        for (let V = 0, se = 0; V < 3; V++)
          for (let W = V ? 0 : 1; W < 3 - V; W++, se++) {
            const ye = O[W] * Y[V] * 2;
            G += S[se] * ye, te += R[se] * ye;
          }
        const le = oe - 2 / 3 * G, Me = (3 * oe - le + te) / 2, H = Me - te;
        L.data[J] = Math.max(0, Math.min(255, Math.round(255 * Me))), L.data[J + 1] = Math.max(0, Math.min(255, Math.round(255 * H))), L.data[J + 2] = Math.max(0, Math.min(255, Math.round(255 * le))), L.data[J + 3] = 255;
      }
    return C.putImageData(L, 0, 0), E.toDataURL();
  } catch {
    return null;
  }
}
var tg = /* @__PURE__ */ M("<span> </span>"), ng = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), ag = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function rg(n, t) {
  It(t, !0);
  const a = /* @__PURE__ */ B(() => [
    t.best && "Best",
    Uo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = ag();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  Mt(c, 20, () => e(a), (g) => g, (g, k) => {
    var b = tg();
    let p;
    var x = f(b);
    N(
      (S) => {
        p = Ge(b, 1, "svelte-1q5l86f", null, p, S), I(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Uo(t.shot) })
      ]
    ), y(g, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var m = (g) => {
      var k = gn("Discard");
      y(g, k);
    }, h = (g) => {
      var k = ng(), b = Je(k), p = f(b);
      N(() => I(p, t.shot.old ? "Turned down before" : "Discarded")), y(g, k);
    };
    U(d, (g) => {
      t.kept ? g(m) : g(h, -1);
    });
  }
  N(
    (g, k) => {
      s = Ge(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ue(r, "data-shot", t.shot.s), ue(r, "data-at", t.box.index), o = Yt(r, "", o, g), ue(l, "aria-label", t.shot.files[0]), ue(i, "src", k), ue(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ri(t.shot.th)})` : null
      }),
      () => Xl(t.shot)
    ]
  ), Q("contextmenu", r, function(...g) {
    t.onmenu?.apply(this, g);
  }), Q("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), Q("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), y(n, r), Dt();
}
jt(["contextmenu", "click"]);
const pd = "photos.theme", md = "dark", sg = { dark: "#000000", light: "#ffffff" };
function _d(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", sg[n]), n;
}
function Pi() {
  return document.documentElement.dataset.theme === "light" ? "light" : md;
}
function og() {
  const n = localStorage.getItem(pd);
  return _d(n === "dark" || n === "light" ? n : md);
}
function zi(n) {
  return localStorage.setItem(pd, n), _d(n);
}
var lg = /* @__PURE__ */ Xn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), ig = /* @__PURE__ */ Xn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), cg = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ti(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(Wt(Pi()));
  const r = /* @__PURE__ */ B(() => e(a) === "dark" ? "White background" : "Black background");
  var s = cg(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = lg();
      y(u, d);
    }, c = (u) => {
      var d = ig();
      y(u, d);
    };
    U(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  N(() => {
    ue(s, "title", e(r)), ue(s, "aria-label", e(r));
  }), Q("click", s, () => _(a, zi(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Dt();
}
jt(["click"]);
var ug = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), dg = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function ul(n, t) {
  It(t, !0);
  let a = ae(t, "title", 3, "Add photos"), r = ae(t, "children", 3, void 0), s = ae(t, "wide", 3, !1), o = ae(t, "height", 15, 0);
  var l = dg();
  let i;
  var c = f(l), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  {
    var g = (x) => {
      var S = ua(), R = Je(S);
      yo(R, r), y(x, S);
    }, k = (x) => {
      var S = ug(), R = f(S);
      N(() => I(R, a())), y(x, S);
    };
    U(h, (x) => {
      r() ? x(g) : x(k, -1);
    });
  }
  var b = v(m, 2), p = f(b);
  ti(p, {}), Tn(c, (x) => An?.(x)), Bs(() => Ir(c, "clientHeight", o)), N(() => i = Ge(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Q("click", d, () => location.assign("/")), y(n, l), Dt();
}
jt(["click"]);
var fg = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), hg = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), vg = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), gg = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), pg = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), mg = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), _g = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), bg = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), wg = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function yg(n, t) {
  It(t, !0);
  const a = 15, r = /* @__PURE__ */ B(() => t.members[t.index]), s = /* @__PURE__ */ B(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ B(() => {
    const ce = t.members.findIndex((Se) => Se.g === e(r).g), we = t.members.filter((Se) => Se.g === e(r).g).length, Ve = we > a ? t.index : ce + Math.floor((we - 1) / 2), it = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(it, it + a).map((Se, ke) => ({ item: Se, at: it + ke }));
  }), l = /* @__PURE__ */ B(() => t.members.map((ce, we) => ({ item: ce, at: we })).filter(({ item: ce, at: we }) => Math.abs(we - t.index) < 2 || ce.g === e(r).g && Math.abs(we - t.index) < 12));
  let i = /* @__PURE__ */ Z(0), c = /* @__PURE__ */ Z(0);
  function u(ce) {
    if (!ce.w || !ce.h) return { w: e(i), h: e(c) };
    const we = Math.min(e(i) / ce.w, e(c) / ce.h);
    return { w: Math.round(ce.w * we), h: Math.round(ce.h * we) };
  }
  let d = /* @__PURE__ */ Z(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let m = /* @__PURE__ */ Z(null);
  Pt(() => {
    t.index, e(m)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = wg(), g = f(h), k = f(g), b = f(k), p = v(k, 2), x = f(p), S = v(p, 2);
  {
    var R = (ce) => {
      var we = fg(), Ve = f(we);
      N((it) => I(Ve, it), [() => Uo(e(r))]), y(ce, we);
    }, z = /* @__PURE__ */ B(() => Uo(e(r)));
    U(S, (ce) => {
      e(z) && ce(R);
    });
  }
  var D = v(S, 4), A = f(D), E = v(D, 2);
  Tn(E, (ce) => An?.(ce));
  var C = v(g, 2), L = f(C);
  Tn(L, (ce) => An?.(ce));
  var O = v(L, 2);
  let Y;
  var K = f(O);
  Mt(K, 21, () => e(l), ({ item: ce, at: we }) => ce.s, (ce, we) => {
    let Ve = () => e(we).item, it = () => e(we).at;
    const Se = /* @__PURE__ */ B(() => u(Ve()));
    var ke = hg();
    let Ue, We;
    N(
      (ct, rt) => {
        ue(ke, "src", ct), Ue = Ge(ke, 1, "svelte-nogjv9", null, Ue, { now: it() === t.index }), We = Yt(ke, "", We, rt);
      },
      [
        () => fv(Ve()),
        () => ({
          width: `${e(Se).w ?? ""}px`,
          height: `${e(Se).h ?? ""}px`,
          "background-image": `url(${Xl(Ve()) ?? ""})`
        })
      ]
    ), y(ce, ke);
  });
  var J = v(K, 2);
  {
    var q = (ce) => {
      var we = vg();
      y(ce, we);
    };
    U(J, (ce) => {
      e(s) && ce(q);
    });
  }
  var oe = v(O, 2);
  {
    var G = (ce) => {
      const we = /* @__PURE__ */ B(() => u(e(s)));
      var Ve = gg(), it = f(Ve), Se = f(it);
      let ke;
      var Ue = v(it, 2), We = f(Ue);
      N(
        (ct) => {
          ue(Se, "src", `/d/${e(s).s ?? ""}.webp?now`), ke = Yt(Se, "", ke, {
            width: `${e(we).w ?? ""}px`,
            height: `${e(we).h ?? ""}px`
          }), I(We, `Already in your library${ct ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Vl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(ce, Ve);
    };
    U(oe, (ce) => {
      e(s) && ce(G);
    });
  }
  var te = v(oe, 2);
  Tn(te, (ce) => An?.(ce));
  var le = v(C, 2), Me = f(le);
  Mt(Me, 21, () => e(o), ({ item: ce, at: we }) => ce.s, (ce, we) => {
    let Ve = () => e(we).item, it = () => e(we).at;
    var Se = pg();
    let ke;
    var Ue = f(Se);
    N(
      (We) => {
        ke = Ge(Se, 1, "small svelte-nogjv9", null, ke, {
          now: it() === t.index,
          out: !t.kept[Ve().s],
          linked: it() > 0 && t.members[it() - 1].g === Ve().g
        }), ue(Se, "aria-label", Ve().files[0]), ue(Ue, "src", We);
      },
      [() => Xl(Ve())]
    ), Q("click", Se, () => t.ongo(it() - t.index)), y(ce, Se);
  }), Yn(Me, (ce) => _(m, ce), () => e(m));
  var H = v(Me, 2), V = f(H);
  {
    var se = (ce) => {
      var we = _g(), Ve = f(we);
      {
        var it = (ke) => {
          var Ue = mg(), We = v(Je(Ue));
          N(() => I(We, ` of ${t.group.length ?? ""}`)), y(ke, Ue);
        }, Se = (ke) => {
          var Ue = gn();
          N((We) => I(Ue, `${We ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(ke, Ue);
        };
        U(Ve, (ke) => {
          t.best ? ke(it) : ke(Se, -1);
        });
      }
      y(ce, we);
    };
    U(V, (ce) => {
      t.group.length > 1 && ce(se);
    });
  }
  var W = v(V, 2);
  let ye;
  var Ee = f(W), de = v(W, 2), he = f(de), me = v(he), Xe = f(me), ge = v(de, 2);
  {
    var Re = (ce) => {
      var we = bg();
      Q("click", we, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), y(ce, we);
    };
    U(ge, (ce) => {
      t.group.length > 1 && ce(Re);
    });
  }
  Tn(H, (ce) => An?.(ce)), Yn(h, (ce) => _(d, ce), () => e(d)), N(
    (ce, we, Ve, it) => {
      ue(h, "aria-label", e(r).files[0]), I(b, ce), I(x, `${we ?? ""}${Ve ?? ""} · ${it ?? ""}`), I(A, `${t.index + 1} of ${t.members.length ?? ""}`), L.disabled = t.index === 0, Y = Ge(O, 1, "svelte-nogjv9", null, Y, { out: !t.kept[e(r).s] }), te.disabled = t.index === t.members.length - 1, ye = Ge(W, 1, "state svelte-nogjv9", null, ye, { gone: !t.kept[e(r).s] }), I(Ee, t.kept[e(r).s] ? "Keeping" : "Discarded"), I(he, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), I(Xe, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Vl(dd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Jn(e(r).bytes)
    ]
  ), Ct("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), Ct("wheel", h, (ce) => ce.preventDefault()), Q("click", E, function(...ce) {
    t.onclose?.apply(this, ce);
  }), Q("click", L, () => t.ongo(-1)), Ir(K, "clientWidth", (ce) => _(i, ce)), Ir(K, "clientHeight", (ce) => _(c, ce)), Q("click", te, () => t.ongo(1)), Q("click", de, function(...ce) {
    t.onflip?.apply(this, ce);
  }), y(n, h), Dt();
}
jt(["click"]);
var xg = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), kg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Sg = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Mg = /* @__PURE__ */ M("<div><!></div>"), Eg = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Tg = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ag = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Rg = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Pg = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), zg = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), fc = /* @__PURE__ */ M("<li> </li>"), Og = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Cg = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Lg = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Ng = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ig = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Dg = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Fg(n, t) {
  It(t, !0);
  let a = ae(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Z([]), o = /* @__PURE__ */ Z(Wt({})), l = /* @__PURE__ */ Z(!1), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z("all"), u = /* @__PURE__ */ Z([]), d = /* @__PURE__ */ Z(
    0
    // what a key acts on
  ), m = /* @__PURE__ */ Z(
    !1
    // drawn round it once a key has been used
  ), h = !1, g = /* @__PURE__ */ Z(!1), k = /* @__PURE__ */ Z(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ Z([]), p = /* @__PURE__ */ Z(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ Z(0), S = /* @__PURE__ */ Z(0), R = /* @__PURE__ */ Z(800), z = /* @__PURE__ */ Z(56);
  const D = /* @__PURE__ */ B(() => gd(e(s))), A = /* @__PURE__ */ B(() => new Set([...e(D).values()].filter((ne) => ne.length > 1).map((ne) => xl(ne).s))), E = /* @__PURE__ */ B(() => Jv(e(u), e(x))), C = /* @__PURE__ */ B(() => e(E).rows.filter((ne) => ne.top + ne.height > e(S) - r && ne.top < e(S) + e(R) + r)), L = /* @__PURE__ */ B(() => {
    const ne = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const re of e(s))
      e(o)[re.s] ? (ne.keeping += 1, ne.bytes += re.bytes, re.k === "video" && (ne.videos += 1)) : re.old || (ne.discarding += 1);
    return ne;
  }), O = /* @__PURE__ */ B(() => Zl(e(L).keeping - e(L).videos, e(L).videos)), Y = /* @__PURE__ */ B(() => Object.keys(No).map((ne) => [
    ne,
    e(s).reduce((re, Ce) => re + (No[ne].has(Ce, e(D), e(o)) ? 1 : 0), 0)
  ]));
  async function K() {
    try {
      _(s, $v((await Ea.shots()).shots)), _(o, Object.fromEntries(e(s).map((ne) => [ne.s, ne.keep])), !0), e(l) ? _(u, dc(e(c), e(s), e(o))) : await G(q.view ?? e(c)), _(l, !0);
    } catch (ne) {
      _(i, ne.message, !0);
    }
  }
  const J = "photos.import.places";
  let q = {};
  const oe = () => {
    e(l) && (q = {
      ...q,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(J, JSON.stringify(q)));
  };
  bn(() => {
    const ne = JSON.parse(sessionStorage.getItem(J) ?? "{}");
    ne.of === t.batch.created_at && (q = ne), K();
  });
  async function G(ne) {
    oe();
    const re = ne === e(c) && e(l) ? 0 : q[ne] ?? 0;
    _(c, ne, !0), _(u, dc(ne, e(s), e(o), e(D))), _(d, 0), _(m, h = !1, !0), await Nr(), scrollTo(0, re);
  }
  let te = Promise.resolve();
  function le(ne) {
    for (const [re, Ce] of ne) e(o)[re] = Ce;
    te = te.then(async () => {
      try {
        for (const re of [!0, !1]) {
          const Ce = ne.filter((De) => De[1] === re).map((De) => De[0]);
          Ce.length && await Ea.choose(re ? "keep" : "discard", Ce);
        }
        _(i, "");
      } catch (re) {
        await K(), _(i, `That was not saved. ${re.message}`);
      }
    });
  }
  function Me(ne) {
    const re = ne.filter(([Ce, De]) => e(o)[Ce.s] !== De).map(([Ce, De]) => [Ce.s, De]);
    return re.length ? (_(b, [
      ...e(b),
      re.map(([Ce, De]) => [Ce, !De])
    ]), le(re), !0) : !1;
  }
  function H() {
    const ne = e(b).at(-1);
    if (!ne) return;
    _(b, e(b).slice(0, -1)), le(ne);
    const re = e(u).findIndex((Ce) => Ce.s === ne[0][0]);
    re >= 0 && Ee(re);
  }
  const V = (ne, re) => Me(e(D).get(ne).map((Ce) => [Ce, re]));
  function se(ne) {
    const re = xl(e(D).get(ne));
    Me(e(D).get(ne).map((Ce) => [Ce, Ce === re])), e(g) && e(u).includes(re) && Ee(e(u).indexOf(re));
  }
  function W(ne) {
    _(d, ne, !0), h = _(g, !0);
  }
  function ye(ne) {
    const re = [
      { label: "Open", run: () => W(e(u).indexOf(ne)) },
      {
        label: e(o)[ne.s] ? "Discard" : "Keep",
        run: () => Me([[ne, !e(o)[ne.s]]])
      }
    ];
    return e(D).get(ne.g).length < 2 ? re : [
      ...re,
      {
        label: "Keep only the best alike",
        run: () => se(ne.g)
      },
      { label: "Keep all alike", run: () => V(ne.g, !0) },
      { label: "Discard all alike", run: () => V(ne.g, !1) }
    ];
  }
  async function Ee(ne) {
    _(d, Math.min(Math.max(ne, 0), e(u).length - 1), !0), _(m, h = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Nr();
    const re = de(e(d));
    if (!re) return;
    const Ce = e(z) + 30;
    re.top < scrollY ? scrollTo({ top: re.top - 12 }) : re.top + re.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: re.top + re.height + Ce - innerHeight + 90 });
  }
  const de = (ne) => e(E).rows.find((re) => re.tiles?.some((Ce) => Ce.index === ne));
  function he() {
    const ne = de(e(d)), re = ne && ne.top + e(z) + 30 - scrollY;
    return h && ne && re + ne.height > e(z) && re < innerHeight;
  }
  function me(ne) {
    if (!ne.movementX && !ne.movementY) return;
    const re = ne.target.closest("[data-shot]");
    re && (_(d, Number(re.dataset.at), !0), h = !0, _(m, !1));
  }
  function Xe(ne) {
    if (e(k) || e(p) || !e(u).length || ne.altKey || ne.metaKey) return;
    const re = ne.key.length === 1 ? ne.key.toLowerCase() : ne.key, Ce = e(u)[e(d)];
    if (ne.ctrlKey) {
      if (re !== "z") return;
      H();
    } else if (re === "Escape") _(g, !1);
    else if (re === "?") _(k, "keys");
    else if (re === "u") H();
    else {
      if ((re === "Enter" || re === " ") && ne.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ge.has(re)) {
        if (!e(g) && !he()) Ee(ce());
        else if (e(g) && (re === "ArrowUp" || re === "ArrowDown"))
          Ee(Qv(e(u), e(d), re === "ArrowDown" ? 1 : -1));
        else if (re.startsWith("Arrow")) Ee(Zv(e(E).rows, e(d), re));
        else if (re === "Enter" || re === " ")
          _(g, !e(g)), _(m, !0);
        else if (re === "a") V(Ce.g, !0);
        else if (re === "b") se(Ce.g);
        else if (re === "k") Me([[Ce, !0]]);
        else if ((re === "x" || re === "Delete") && ne.shiftKey) V(Ce.g, !1);
        else if (re === "x" || re === "Delete") {
          const De = e(o)[Ce.s];
          Me([[Ce, !De]]), De && e(g) && Ee(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !ne.ctrlKey && re.length === 1 && _(m, h, !0), ne.preventDefault();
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
  function Re(ne) {
    const re = ne.filter((Ce) => e(u)[Ce].k === "video").length;
    return Zl(ne.length - re, re);
  }
  function ce() {
    return e(E).rows.find((re) => re.tiles?.some((Ce) => Ce.index !== void 0) && re.top >= scrollY)?.tiles.find((re) => re.index !== void 0).index ?? 0;
  }
  function we(ne) {
    const re = e(D).get(ne.g), Ce = re.filter((gt) => e(o)[gt.s]), De = ne.size < re.length ? `${ne.size} of ${re.length} alike` : `${re.length} alike`;
    return {
      several: re.length > 1,
      says: re.length > 1 ? De : "Like one you have",
      twin: re.length > 1 && re.some((gt) => gt.twin) ? "and like one you have" : "",
      keeping: Ce.length < re.length ? `keeping ${Ce.length ? _t(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === xl(re),
      all: Ce.length === re.length,
      none: !Ce.length
    };
  }
  var Ve = Dg();
  Ct("keydown", vn, Xe), Ct("pagehide", vn, oe);
  var it = Je(Ve);
  ul(it, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(ne) {
      _(z, ne, !0);
    },
    children: (ne, re) => {
      var Ce = ua(), De = Je(Ce);
      Mt(De, 17, () => e(Y), ([gt, yt]) => gt, (gt, yt) => {
        var He = /* @__PURE__ */ B(() => ls(e(yt), 2));
        let Oe = () => e(He)[0], ut = () => e(He)[1];
        var pt = ua(), kt = Je(pt);
        {
          var mt = (X) => {
            var be = xg();
            let je;
            var $e = f(be), bt = v($e), wt = f(bt);
            N(
              (dt) => {
                je = Ge(be, 1, "menu", null, je, { on: e(c) === Oe() }), ue(be, "aria-pressed", e(c) === Oe()), I($e, `${No[Oe()].label ?? ""} `), I(wt, dt);
              },
              [() => _t(ut())]
            ), Q("click", be, () => G(Oe())), y(X, be);
          };
          U(kt, (X) => {
            (ut() || Oe() === "all" || Oe() === e(c)) && X(mt);
          });
        }
        y(gt, pt);
      }), y(ne, Ce);
    },
    $$slots: { default: !0 }
  });
  var Se = v(it, 2);
  let ke;
  var Ue = f(Se);
  let We;
  Mt(Ue, 21, () => e(C), (ne) => ne.top, (ne, re) => {
    var Ce = ua(), De = Je(Ce);
    {
      var gt = (He) => {
        var Oe = Tg();
        let ut;
        var pt = f(Oe);
        Mt(pt, 17, () => e(re).panels, (mt) => mt.x, (mt, X) => {
          var be = Mg();
          let je, $e;
          var bt = f(be);
          {
            var wt = (dt) => {
              const At = /* @__PURE__ */ B(() => we(e(X)));
              var Le = Sg(), ve = Je(Le), Ae = f(ve), Ke = f(Ae), Ne = v(Ae, 2);
              {
                var ft = (st) => {
                  var Rt = gn();
                  N((ht) => I(Rt, ht), [
                    () => [e(At).twin, e(At).keeping].filter(Boolean).join(", ")
                  ]), y(st, Rt);
                };
                U(Ne, (st) => {
                  e(X).w > 480 && st(ft);
                });
              }
              var Et = v(ve, 2);
              {
                var lt = (st) => {
                  var Rt = kg(), ht = Je(Rt), Ze = v(ht, 2), et = v(Ze, 2);
                  N(() => {
                    ht.disabled = e(At).best, Ze.disabled = e(At).all, et.disabled = e(At).none;
                  }), Q("click", ht, () => se(e(X).g)), Q("click", Ze, () => V(e(X).g, !0)), Q("click", et, () => V(e(X).g, !1)), y(st, Rt);
                };
                U(Et, (st) => {
                  e(At).several && st(lt);
                });
              }
              N(() => I(Ke, e(At).says)), y(dt, Le);
            };
            U(bt, (dt) => {
              e(X).label && dt(wt);
            });
          }
          N(() => {
            je = Ge(be, 1, "panel svelte-1bn1j5r", null, je, { first: e(X).label, last: e(X).last }), $e = Yt(be, "", $e, {
              left: `${e(X).x ?? ""}px`,
              width: `${e(X).w ?? ""}px`,
              height: `${e(X).h ?? ""}px`
            });
          }), y(mt, be);
        });
        var kt = v(pt, 2);
        Mt(kt, 17, () => e(re).tiles, (mt) => mt.twin ? `twin ${mt.x}` : e(u)[mt.index].s, (mt, X) => {
          var be = ua(), je = Je(be);
          {
            var $e = (wt) => {
              var dt = Eg();
              let At;
              var Le = f(dt);
              N(() => {
                At = Yt(dt, "", At, {
                  left: `${e(X).x ?? ""}px`,
                  top: `${e(X).y ?? ""}px`,
                  width: `${e(X).w ?? ""}px`,
                  height: `${e(X).h ?? ""}px`
                }), ue(Le, "src", `/t/${e(X).twin.s ?? ""}.webp?now`);
              }), y(wt, dt);
            }, bt = (wt) => {
              const dt = /* @__PURE__ */ B(() => e(u)[e(X).index]);
              {
                let At = /* @__PURE__ */ B(() => e(A).has(e(dt).s)), Le = /* @__PURE__ */ B(() => e(m) && e(d) === e(X).index);
                rg(wt, {
                  get shot() {
                    return e(dt);
                  },
                  get box() {
                    return e(X);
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
                  onopen: () => W(e(X).index),
                  onflip: () => Me([[e(dt), !e(o)[e(dt).s]]]),
                  onmenu: (ve) => {
                    ve.preventDefault(), _(d, e(X).index, !0), _(p, { x: ve.clientX, y: ve.clientY, shot: e(dt) });
                  }
                });
              }
            };
            U(je, (wt) => {
              e(X).twin ? wt($e) : wt(bt, -1);
            });
          }
          y(mt, be);
        }), N(() => ut = Yt(Oe, "", ut, {
          top: `${e(re).top ?? ""}px`,
          height: `${e(re).height ?? ""}px`
        })), y(He, Oe);
      }, yt = (He) => {
        var Oe = Ag();
        let ut;
        var pt = f(Oe), kt = v(pt), mt = f(kt);
        N(
          (X, be) => {
            ut = Yt(Oe, "", ut, { top: `${e(re).top ?? ""}px` }), I(pt, `${X ?? ""} `), I(mt, be);
          },
          [
            () => Vl(e(re).day),
            () => Re(e(re).indices)
          ]
        ), y(He, Oe);
      };
      U(De, (He) => {
        e(re).tiles ? He(gt) : He(yt, -1);
      });
    }
    y(ne, Ce);
  });
  var ct = v(Ue, 2);
  {
    var rt = (ne) => {
      var re = Rg(), Ce = f(re);
      N(() => I(Ce, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(ne, re);
    };
    U(ct, (ne) => {
      e(l) && !e(u).length && ne(rt);
    });
  }
  var Tt = v(Se, 2);
  {
    var Ie = (ne) => {
      var re = zg(), Ce = f(re);
      {
        var De = (wt) => {
          var dt = Pg(), At = f(dt);
          N(() => I(At, e(i) || a())), y(wt, dt);
        };
        U(Ce, (wt) => {
          (e(i) || a()) && wt(De);
        });
      }
      var gt = v(Ce, 2), yt = f(gt);
      let He;
      var Oe = v(f(yt)), ut = f(Oe), pt = v(Oe, 4);
      let kt;
      var mt = f(pt), X = v(yt, 2), be = v(X, 2), je = v(be, 2), $e = v(je, 2), bt = f($e);
      Tn(gt, (wt) => An?.(wt)), N(
        (wt, dt, At) => {
          He = Yt(yt, "", He, wt), I(ut, dt), kt = Ge(pt, 1, "svelte-1bn1j5r", null, kt, { some: e(L).discarding }), I(mt, At), je.disabled = !e(b).length, $e.disabled = !e(l), I(bt, e(O) ? `Add ${e(O)}` : "Finish");
        },
        [
          () => ({ "--digits": `${_t(e(s).length).length ?? ""}ch` }),
          () => _t(e(L).keeping),
          () => _t(e(L).discarding)
        ]
      ), Q("click", X, () => _(k, "cancel")), Q("click", be, () => _(k, "keys")), Q("click", je, H), Q("click", $e, () => _(k, "add")), y(ne, re);
    };
    U(Tt, (ne) => {
      (e(l) || e(i)) && ne(Ie);
    });
  }
  var Qe = v(Tt, 2);
  {
    var fe = (ne) => {
      {
        let re = /* @__PURE__ */ B(() => ye(e(p).shot));
        Ai(ne, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(re);
          },
          onclose: () => _(p, null)
        });
      }
    };
    U(Qe, (ne) => {
      e(p) && ne(fe);
    });
  }
  var _e = v(Qe, 2);
  {
    var Te = (ne) => {
      const re = /* @__PURE__ */ B(() => e(D).get(e(u)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ B(() => e(A).has(e(u)[e(d)].s));
        yg(ne, {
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
            return e(re);
          },
          ongo: (De) => Ee(e(d) + De),
          onflip: () => Me([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => se(e(u)[e(d)].g),
          onclose: () => _(g, !1)
        });
      }
    };
    U(_e, (ne) => {
      e(g) && e(u)[e(d)] && ne(Te);
    });
  }
  var Be = v(_e, 2);
  {
    var nt = (ne) => {
      {
        let re = /* @__PURE__ */ B(() => e(O) ? `Add ${e(O)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ B(() => e(O) ? `Add ${e(O)}` : "Finish");
        yl(ne, {
          get title() {
            return e(re);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => _(k, ""),
          onyes: async () => {
            _(k, ""), await te, t.onadd();
          },
          children: (De, gt) => {
            var yt = Og(), He = f(yt);
            {
              var Oe = (be) => {
                var je = fc(), $e = f(je);
                N((bt) => I($e, `${bt ?? ""} will be copied into the library.`), [() => Jn(e(L).bytes)]), y(be, je);
              };
              U(He, (be) => {
                e(O) && be(Oe);
              });
            }
            var ut = v(He, 2);
            {
              var pt = (be) => {
                var je = fc(), $e = f(je);
                N((bt) => I($e, `The ${bt ?? ""} discarded will be remembered as turned down.`), [() => _t(e(L).discarding)]), y(be, je);
              };
              U(ut, (be) => {
                e(L).discarding && be(pt);
              });
            }
            var kt = v(ut, 2), mt = v(f(kt)), X = f(mt);
            N(
              (be) => {
                ue(mt, "title", t.batch.source), I(X, be);
              },
              [() => il(t.batch.source)]
            ), y(De, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ot = (ne) => {
      yl(ne, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (re, Ce) => {
          var De = Cg();
          y(re, De);
        },
        $$slots: { default: !0 }
      });
    }, xt = (ne) => {
      yl(ne, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(k, ""),
        onyes: () => _(k, ""),
        children: (re, Ce) => {
          var De = Ig(), gt = Je(De);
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
              var Oe = /* @__PURE__ */ B(() => ls(He, 2));
              let ut = () => e(Oe)[0], pt = () => e(Oe)[1];
              var kt = Ng(), mt = Je(kt);
              Mt(mt, 20, () => ut().split(" "), (je) => je, (je, $e) => {
                var bt = Lg(), wt = f(bt);
                N(() => I(wt, $e)), y(je, bt);
              });
              var X = v(mt, 2), be = f(X);
              N(() => I(be, pt())), y(yt, kt);
            }
          ), y(re, De);
        },
        $$slots: { default: !0 }
      });
    };
    U(Be, (ne) => {
      e(k) === "add" ? ne(nt) : e(k) === "cancel" ? ne(ot, 1) : e(k) === "keys" && ne(xt, 2);
    });
  }
  N(() => {
    ke = Yt(Se, "", ke, { "padding-top": `${e(z) + 30}px` }), We = Yt(Ue, "", We, { height: `${e(E).height ?? ""}px` });
  }), Bh("y", () => e(S), (ne) => _(S, ne, !0)), rd("innerHeight", (ne) => _(R, ne, !0)), Q("pointermove", Ue, me), Ir(Ue, "clientWidth", (ne) => _(x, ne)), y(n, Ve), Dt();
}
jt(["click", "pointermove"]);
var jg = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Bg = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Hg = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), qg = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Wg(n, t) {
  It(t, !0);
  let a = ae(t, "error", 3, ""), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(void 0);
  async function u() {
    _(s, (await Ea.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    _(o, !0), _(i, "");
    try {
      const h = (await Ea.pick()).path;
      h && (_(r, h, !0), await Nr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      _(i, h.message, !0);
    } finally {
      _(o, !1);
    }
  }
  async function m(h) {
    _(l, h, !0), _(i, ""), await t.onscan(h), _(l, "");
  }
  Ti(n, {
    title: "Where are the new photos?",
    children: (h, g) => {
      var k = qg(), b = v(Je(k), 2);
      Mt(
        b,
        17,
        () => e(s) ?? [],
        (O) => O.path,
        (O, Y) => {
          var K = jg(), J = v(f(K), 2), q = f(J), oe = f(q), G = v(q, 2), te = f(G), le = v(J, 2), Me = f(le);
          N(
            (H, V) => {
              K.disabled = !!e(l), ue(K, "title", e(Y).path), I(oe, e(Y).label || "Card"), I(te, `${H ?? ""} · ${V ?? ""} on it`), I(Me, e(l) === e(Y).path ? "Starting…" : "Find new photos");
            },
            [
              () => il(e(Y).path, 40),
              () => Jn(e(Y).used)
            ]
          ), Q("click", K, () => m(e(Y).path)), y(O, K);
        },
        (O) => {
          var Y = Bg(), K = f(Y);
          N(() => I(K, e(s) ? "Put a card in and it will show up here." : "")), y(O, Y);
        }
      );
      var p = v(b, 2), x = v(f(p), 2), S = f(x);
      fi(S);
      var R = v(S, 2), z = f(R), D = v(R, 2);
      let A;
      var E = f(D);
      Yn(D, (O) => _(c, O), () => e(c));
      var C = v(p, 2);
      {
        var L = (O) => {
          var Y = Hg(), K = f(Y);
          N(() => I(K, e(i) || a())), y(O, Y);
        };
        U(C, (O) => {
          (e(i) || a()) && O(L);
        });
      }
      N(
        (O, Y) => {
          ue(S, "title", e(r)), R.disabled = e(o), I(z, e(o) ? "Choosing…" : "Choose…"), A = Ge(D, 1, "menu", null, A, O), D.disabled = Y, I(E, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ct("submit", p, (O) => {
        O.preventDefault(), m(e(r));
      }), ho(S, () => e(r), (O) => _(r, O)), Q("click", R, d), y(h, k);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
var Yg = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Ug = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Kg = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Gg = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Xg = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Vg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Jg = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Zg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Qg = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), $g = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function ep(n, t) {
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ B(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ B(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ B(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ B(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? Jn(k) : _t(k), d = /* @__PURE__ */ B(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), m = /* @__PURE__ */ B(() => e(d) > 0.05 ? vv(e(l).left) : ""), h = /* @__PURE__ */ B(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), g = /* @__PURE__ */ B(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ B(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Ti(n, {
      get title() {
        return e(k);
      },
      children: (b, p) => {
        var x = $g(), S = Je(x), R = f(S), z = v(S, 2);
        {
          var D = (A) => {
            var E = Qg(), C = Je(E);
            fo(C, () => e(i), (H) => {
              var V = Yg();
              let se;
              var W = f(V);
              let ye;
              N(
                (Ee) => {
                  se = Ge(V, 1, "track svelte-1p70u5a", null, se, { unknown: t.running && !e(d) }), ue(V, "aria-label", a[e(o)[e(i)]]), ue(V, "aria-valuenow", Ee), ye = Yt(W, "", ye, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(H, V);
            });
            var L = v(C, 2), O = f(L), Y = f(O), K = v(O, 2), J = f(K), q = v(L, 2);
            Mt(q, 22, () => e(o), (H) => H, (H, V, se) => {
              var W = Kg();
              let ye;
              var Ee = f(W), de = f(Ee);
              {
                var he = (Xe) => {
                  var ge = Ug();
                  y(Xe, ge);
                };
                U(de, (Xe) => {
                  e(se) < e(i) && Xe(he);
                });
              }
              var me = v(Ee);
              N(() => {
                ue(W, "aria-current", e(se) === e(i) ? "step" : void 0), ye = Ge(W, 1, "svelte-1p70u5a", null, ye, {
                  done: e(se) < e(i),
                  now: e(se) === e(i),
                  still: !t.running
                }), I(me, ` ${a[V] ?? ""}`);
              }), y(H, W);
            });
            var oe = v(q, 2);
            {
              var G = (H) => {
                var V = Xg(), se = f(V), W = f(se), ye = f(W), Ee = v(W), de = f(Ee), he = v(se, 2);
                Mt(he, 17, () => e(h), ([me, Xe]) => me, (me, Xe) => {
                  var ge = /* @__PURE__ */ B(() => ls(e(Xe), 2));
                  let Re = () => e(ge)[0], ce = () => e(ge)[1];
                  var we = Gg(), Ve = f(we), it = f(Ve), Se = v(Ve), ke = f(Se);
                  N(
                    (Ue) => {
                      Ge(we, 1, rl(Re()), "svelte-1p70u5a"), I(it, Ue), I(ke, ce());
                    },
                    [
                      () => t.batch?.files ? _t(t.batch.counts[Re()] ?? 0) : "–"
                    ]
                  ), y(me, we);
                }), N(
                  (me, Xe) => {
                    I(ye, me), I(de, `found${Xe ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? _t(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Jn(t.batch.bytes)}` : ""
                  ]
                ), y(H, V);
              };
              U(oe, (H) => {
                e(s) || H(G);
              });
            }
            var te = v(oe, 2);
            {
              var le = (H) => {
                var V = Vg(), se = v(f(V), 2);
                Q("click", se, function(...W) {
                  t.onstop?.apply(this, W);
                }), y(H, V);
              }, Me = (H) => {
                var V = Zg(), se = f(V);
                let W;
                var ye = f(se), Ee = v(se, 2);
                {
                  var de = (me) => {
                    var Xe = Jg();
                    Q("click", Xe, function(...ge) {
                      t.oncancel?.apply(this, ge);
                    }), y(me, Xe);
                  };
                  U(Ee, (me) => {
                    e(s) || me(de);
                  });
                }
                var he = v(Ee, 2);
                N(
                  (me) => {
                    W = Ge(se, 1, "svelte-1p70u5a", null, W, me), I(ye, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), Q("click", he, function(...me) {
                  t.oncontinue?.apply(this, me);
                }), y(H, V);
              };
              U(te, (H) => {
                t.running ? H(le) : H(Me, -1);
              });
            }
            N(
              (H) => {
                I(Y, `${H ?? ""} `), I(J, t.running ? e(m) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(A, E);
          };
          U(z, (A) => {
            t.running !== "drop" && A(D);
          });
        }
        N(
          (A) => {
            ue(S, "title", t.batch?.source), I(R, `${A ?? ""} `);
          },
          [
            () => t.batch ? il(t.batch.source, 72) : ""
          ]
        ), y(b, x);
      },
      $$slots: { default: !0 }
    });
  }
  Dt();
}
jt(["click"]);
var tp = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), np = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), ap = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function rp(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Z(Wt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ B(() => e(a)?.batch ?? null), i = /* @__PURE__ */ B(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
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
  var m = ua(), h = Je(m);
  {
    var g = (b) => {
      {
        let p = /* @__PURE__ */ B(() => e(a).error || e(r));
        Fg(b, {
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
    }, k = (b) => {
      var p = ap(), x = Je(p);
      ul(x, {});
      var S = v(x, 2), R = f(S);
      {
        var z = (L) => {
          var O = tp(), Y = f(O);
          N(() => I(Y, e(r) || "Loading…")), y(L, O);
        }, D = (L) => {
          var O = np();
          y(L, O);
        }, A = (L) => {
          {
            let O = /* @__PURE__ */ B(() => e(r) || e(a).error);
            Wg(L, {
              onscan: (Y) => u(() => Ea.scan(Y)),
              get error() {
                return e(O);
              }
            });
          }
        }, E = (L) => {
          Hv(L, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, C = (L) => {
          {
            let O = /* @__PURE__ */ B(() => e(i) === "start" ? null : e(l)), Y = /* @__PURE__ */ B(() => e(r) || e(a).error);
            ep(L, {
              get batch() {
                return e(O);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(Y);
              },
              onstop: () => u(Ea.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Ea.add() : Ea.scan()),
              oncancel: () => u(Ea.drop)
            });
          }
        };
        U(R, (L) => {
          e(a) === null ? L(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? L(A, 2) : e(i) === "done" && !e(a).running ? L(E, 3) : L(C, -1) : L(D, 1);
        });
      }
      y(b, p);
    };
    U(h, (b) => {
      e(i) === "review" && !e(a).running ? b(g) : b(k, -1);
    });
  }
  y(n, m), Dt();
}
class sp {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Tu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const op = /\(.+\)/, lp = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class ip extends sp {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = op.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => lp.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => vh(s, "change", o)
    );
  }
}
const Ds = "G:\\photos", hc = [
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
      value: t ? `${Ds}\\${t}\\${n.key}` : `${Ds}\\${n.key}`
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
function bd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Ds.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Oi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function cp(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const vc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Go(n) {
  const { column: t, op: a, value: r } = n;
  if (t in vc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${vc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function up(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function wd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && up(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Eo = (n, t = Xt, a = Xt, r = Xt, s = Xt) => {
  var o = dp(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  N(
    (g, k) => {
      Ge(l, 1, rl(t()), "svelte-1vgp6n7"), I(i, a()), I(d, g), I(h, k);
    },
    [
      () => r() === void 0 ? "…" : _t(r()),
      () => r() === void 0 ? "" : Jn(s())
    ]
  ), y(n, o);
};
var dp = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), fp = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function hp(n, t) {
  It(t, !0);
  let a = ae(t, "counts", 3, null), r = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), o = ae(t, "stale", 3, !1), l = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ B(() => r() === "loading");
  var c = fp(), u = f(c);
  let d;
  var m = v(f(u), 2), h = f(m);
  Eo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = v(h, 2);
  Eo(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(u, 2), b = v(f(k), 2), p = f(b);
  let x;
  var S = f(p);
  Eo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = v(S, 2);
  Eo(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = v(p, 2), D = f(z), A = v(b, 2);
  let E;
  var C = f(A);
  {
    var L = (J) => {
      var q = gn("This can take half a minute.");
      y(J, q);
    }, O = (J) => {
      var q = gn("Rules changed since this count. Recounting can take half a minute.");
      y(J, q);
    }, Y = (J) => {
      var q = gn();
      N(() => I(q, `Saved rules only, counted at ${s() ?? ""}.`)), y(J, q);
    }, K = (J) => {
      var q = gn("Not counted yet.");
      y(J, q);
    };
    U(C, (J) => {
      e(i) ? J(L) : o() ? J(O, 1) : r() ? J(Y, 2) : J(K, -1);
    });
  }
  N(() => {
    d = Ge(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ge(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), z.disabled = e(i), I(D, e(i) ? "Counting…" : "Recount"), E = Ge(A, 1, "svelte-1vgp6n7", null, E, { stale: o() });
  }), Q("click", z, function(...J) {
    t.onfiles?.apply(this, J);
  }), y(n, c), Dt();
}
jt(["click"]);
function yd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function vp(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function gp(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function xd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let gc = "";
var pp = /* @__PURE__ */ M('<span class="badge"> </span>'), mp = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), _p = /* @__PURE__ */ M('<button class="link">Name people</button>'), bp = /* @__PURE__ */ M('<button class="link">Clear</button>'), wp = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), yp = /* @__PURE__ */ M('<span class="n"> </span>'), xp = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), kp = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), Sp = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Mp = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function kd(n, t) {
  It(t, !0);
  let a = ae(t, "dimensions", 19, () => []), r = ae(t, "filters", 19, () => ({})), s = ae(t, "onfilter", 3, () => {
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
    const [D, A] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return D !== void 0 && A !== void 0 && D !== A;
  };
  let c = /* @__PURE__ */ Z(Wt(gc)), u = /* @__PURE__ */ Z("");
  const d = (z) => r()[z] ?? [], m = /* @__PURE__ */ B(() => a().find((z) => z.name === e(c)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: D }) => !z && D.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ B(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ B(() => (e(m)?.options ?? []).filter((z) => e(h).every((D) => z.label.toLowerCase().includes(D))));
  function k(z) {
    _(c, gc = z, !0), _(u, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(u) || (z.preventDefault(), z.stopPropagation(), _(u, ""));
  }
  var p = Mp(), x = f(p);
  Mt(x, 23, a, (z) => z.name, (z, D, A, E) => {
    const C = /* @__PURE__ */ B(() => d(e(D).name).length);
    var L = mp();
    let O;
    var Y = f(L), K = f(Y), J = v(Y, 2);
    {
      var q = (oe) => {
        var G = pp(), te = f(G);
        N(() => I(te, e(C))), y(oe, G);
      };
      U(J, (oe) => {
        e(C) && oe(q);
      });
    }
    N(
      (oe) => {
        O = Ge(L, 1, "item kind svelte-19tg5h7", null, O, oe), ue(L, "aria-selected", e(D) === e(m)), ue(L, "data-current", e(D) === e(m)), I(K, e(D).title);
      },
      [
        () => ({
          here: e(D) === e(m),
          starts: i(e(A))
        })
      ]
    ), Q("click", L, () => k(e(D).name)), y(z, L);
  });
  var S = v(x, 2);
  {
    var R = (z) => {
      var D = Sp(), A = f(D), E = f(A), C = f(E), L = v(E, 2);
      {
        var O = (te) => {
          var le = _p();
          Q("click", le, () => location.assign("/people")), y(te, le);
        };
        U(L, (te) => {
          e(m).name === "person" && !yn && te(O);
        });
      }
      var Y = v(L, 2);
      {
        var K = (te) => {
          var le = bp();
          Q("click", le, () => s()(e(m).name, [])), y(te, le);
        }, J = /* @__PURE__ */ B(() => d(e(m).name).length);
        U(Y, (te) => {
          e(J) && te(K);
        });
      }
      var q = v(A, 2);
      {
        var oe = (te) => {
          var le = wp();
          N(() => ue(le, "aria-label", `Search ${e(m).title ?? ""}`)), Q("keydown", le, b), ho(le, () => e(u), (Me) => _(u, Me)), y(te, le);
        };
        U(q, (te) => {
          e(m).options.length > o && te(oe);
        });
      }
      var G = v(q, 2);
      Mt(
        G,
        21,
        () => e(g),
        (te) => te.value,
        (te, le) => {
          const Me = /* @__PURE__ */ B(() => vp(e(m), r(), e(le).value));
          var H = xp();
          let V;
          var se = f(H), W = v(se, 2), ye = f(W), Ee = v(W, 2);
          {
            var de = (he) => {
              var me = yp(), Xe = f(me);
              N((ge) => I(Xe, ge), [() => _t(e(le).count)]), y(he, me);
            };
            U(Ee, (he) => {
              e(le).count !== null && he(de);
            });
          }
          N(() => {
            V = Ge(H, 1, "item", null, V, { on: e(Me) }), ue(H, "role", e(m).one ? "radio" : "checkbox"), ue(H, "aria-checked", e(Me)), ue(H, "title", e(le).label), Ge(se, 1, rl(e(m).one ? "tickmark" : "box")), I(ye, e(le).label);
          }), Q("click", H, () => s()(e(m).name, gp(e(m), r(), e(le).value))), y(te, H);
        },
        (te) => {
          var le = kp(), Me = f(le);
          N((H) => I(Me, H), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(te, le);
        }
      ), N(() => {
        ue(D, "aria-label", e(m).title), I(C, e(m).title), ue(G, "role", e(m).one ? "radiogroup" : null), ue(G, "aria-label", e(m).one ? e(m).title : null);
      }), y(z, D);
    };
    U(S, (z) => {
      e(m) && z(R);
    });
  }
  y(n, p), Dt();
}
jt(["click", "keydown"]);
const Sd = "photolib.mix";
function Ep(n, t) {
  return n[t.name] ?? t.start;
}
function Tp(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Md(n) {
  return Object.keys(n).length > 0;
}
function pc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function mc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function Ap(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function Rp() {
  try {
    const n = JSON.parse(localStorage.getItem(Sd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Pp(n) {
  try {
    localStorage.setItem(Sd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var zp = /* @__PURE__ */ M('<button class="link">Reset</button>'), Op = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Cp = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Lp = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Ed(n, t) {
  It(t, !0);
  let a = ae(t, "groups", 19, () => []), r = ae(t, "mix", 19, () => ({})), s = ae(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Z(Wt({ ...r() }));
  const l = id((x) => s()(x), 220);
  Wh(() => l.now(qi(e(o))));
  const i = /* @__PURE__ */ B(() => a().flatMap((x) => x.sliders));
  function c(x, S) {
    _(o, Tp(e(o), x, S), !0), l(qi(e(o)));
  }
  function u(x) {
    _(o, x, !0), l.now(x);
  }
  var d = Lp(), m = f(d), h = v(f(m), 2), g = v(h, 2);
  {
    var k = (x) => {
      var S = zp();
      Q("click", S, () => u({})), y(x, S);
    }, b = /* @__PURE__ */ B(() => Md(e(o)));
    U(g, (x) => {
      e(b) && x(k);
    });
  }
  var p = v(m, 2);
  Mt(p, 21, a, (x) => x.title, (x, S) => {
    var R = Cp(), z = f(R), D = f(z), A = v(z, 2);
    Mt(A, 17, () => e(S).sliders, (E) => E.name, (E, C) => {
      const L = /* @__PURE__ */ B(() => Ep(e(o), e(C)));
      var O = Op();
      let Y;
      var K = f(O), J = f(K), q = v(K, 2);
      let oe;
      var G = f(q);
      N(
        (te) => {
          ue(O, "title", e(C).about), Y = Ge(O, 1, "svelte-1t49skv", null, Y, { moved: e(C).name in e(o) }), I(J, e(C).label), oe = Yt(q, "", oe, { "--at": (e(L) + 100) / 200 }), hr(G, e(L)), ue(G, "aria-label", e(C).label), ue(G, "aria-valuetext", te);
        },
        [
          () => e(L) === 0 ? "Not counted" : `${Math.abs(e(L))}% ${e(L) < 0 ? "less" : "more"}`
        ]
      ), Q("input", G, (te) => c(e(C), te.currentTarget.valueAsNumber)), Q("dblclick", G, () => c(e(C), e(C).start)), y(E, O);
    }), N(() => I(D, e(S).title)), y(x, R);
  }), Q("click", h, () => u(Ap(e(i)))), y(n, d), Dt();
}
jt(["click", "input", "dblclick"]);
var Np = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Qs(n, t) {
  It(t, !0);
  let a = ae(t, "left", 3, 0), r = /* @__PURE__ */ Z(null);
  bn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Np();
  let o;
  var l = f(s);
  yo(l, () => t.children), Yn(s, (i) => _(r, i), () => e(r)), Tn(s, (i) => An?.(i)), N(() => {
    ue(s, "aria-label", t.label), o = Yt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    cl?.apply(this, i);
  }), wa(1, s, () => Ko, () => ({ duration: 180 })), wa(2, s, () => Ko, () => ({ duration: 110 })), y(n, s), Dt();
}
jt(["keydown"]);
var Ip = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Dp = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Fp = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), jp = /* @__PURE__ */ M("<!> <!>", 1), Bp = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Hp = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Td(n, t) {
  It(t, !0);
  let a = ae(t, "offered", 3, null), r = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), o = ae(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ B(() => a()?.levels ?? []), i = /* @__PURE__ */ B(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Z(null);
  function u(R) {
    const z = { ...t.stacking, ...R };
    r().photos > 0 ? _(c, z, !0) : o()(z);
  }
  function d(R) {
    R !== e(i) && u({ level: R === a().default ? null : R });
  }
  var m = Hp(), h = f(m), g = v(f(h), 2);
  let k;
  var b = v(h, 2);
  {
    var p = (R) => {
      var z = jp(), D = Je(z);
      {
        var A = (L) => {
          var O = Dp(), Y = v(f(O), 2);
          Mt(Y, 21, () => e(l), (q) => q.value, (q, oe) => {
            var G = Ip();
            let te;
            var le = f(G);
            N(() => {
              te = Ge(G, 1, "segment", null, te, { on: e(oe).value === e(i) }), ue(G, "aria-checked", e(oe).value === e(i)), I(le, e(oe).label);
            }), Q("click", G, () => d(e(oe).value)), y(q, G);
          });
          var K = v(Y, 2), J = f(K);
          N((q) => I(J, q), [
            () => e(l).find((q) => q.value === e(i))?.hint ?? ""
          ]), y(L, O);
        };
        U(D, (L) => {
          e(l).length && L(A);
        });
      }
      var E = v(D, 2);
      {
        var C = (L) => {
          var O = Fp();
          y(L, O);
        };
        U(E, (L) => {
          s() && L(C);
        });
      }
      y(R, z);
    };
    U(b, (R) => {
      t.stacking.on && R(p);
    });
  }
  var x = v(b, 2);
  {
    var S = (R) => {
      var z = Bp(), D = f(z), A = f(D), E = v(D, 2), C = f(E), L = v(C, 2);
      N(
        (O) => I(A, `This clears your selection of ${O ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => _t(r().photos)]
      ), Q("click", C, () => _(c, null)), Q("click", L, () => {
        const O = e(c);
        _(c, null), o()(O);
      }), y(R, z);
    };
    U(x, (R) => {
      e(c) && R(S);
    });
  }
  N(() => {
    ue(h, "aria-checked", t.stacking.on), k = Ge(g, 1, "switch", null, k, { on: t.stacking.on });
  }), Q("click", h, () => u({ on: !t.stacking.on })), y(n, m), Dt();
}
jt(["click"]);
var qp = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><img alt="" draggable="false" class="svelte-ii3ogz"/> <span class="name"> </span> <span class="n"> </span></button>'), Wp = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Ad(n, t) {
  It(t, !0);
  let a = ae(t, "disabled", 3, !1);
  var r = Wp(), s = v(f(r), 2);
  Mt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = qp(), c = f(i), u = v(c, 2), d = f(u), m = v(u, 2), h = f(m);
    N(
      (g) => {
        i.disabled = a(), ue(c, "src", `/f/${e(l).face ?? ""}`), I(d, `Not ${e(l).name ?? ""}`), I(h, `${g ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => _t(e(l).photos)]
    ), Q("click", i, () => t.onnot(e(l))), y(o, i);
  }), y(n, r), Dt();
}
jt(["click"]);
var Yp = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function Up(n, t) {
  It(t, !0);
  let a = ae(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ Z(null);
  const o = /* @__PURE__ */ B(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  bn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = Yp();
  let i;
  var c = f(l);
  Ad(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Yn(l, (u) => _(s, u), () => e(s)), Tn(l, (u) => An?.(u)), N(() => i = Yt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), Q("keydown", l, function(...u) {
    cl?.apply(this, u);
  }), wa(1, l, () => Is, () => ({ duration: 160 })), wa(2, l, () => Is, () => ({ duration: 100 })), y(n, l), Dt();
}
jt(["keydown"]);
const On = 4, qs = 220, Rd = 380, Xo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, _c = 384, Kp = 0.9;
function Gp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= _c ? !1 : Math.max(t, a) * r >= _c * Kp;
}
const Xp = 3;
function Pd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Xo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function dl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Ci = 28, ni = 34, Vp = 24, Vo = 28, zd = 14, bc = 6, Jp = 2, Zp = 0.375, Qp = 0.95, $p = 2e-3, e1 = 0.01, t1 = 0.12, n1 = 960, a1 = 0.02, r1 = 800, s1 = 640, o1 = 1.5, l1 = 3, i1 = [1, 0.9, 0.8, 0.7], Od = 76, wc = 48, qn = (n) => n.t ?? 0;
function ai(n, t, a) {
  return t === 0 || qn(n[t]) !== qn(n[t - 1]) ? !0 : Dr(n, t, a) !== Dr(n, t - 1, a);
}
const Li = 8;
function Dr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Li && s < n.length && qn(n[s]) === qn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const yc = 2 ** 20;
function c1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && qn(n[t]) !== qn(n[t - 1]);
  let d = s && t > 0 && !u ? Dr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const g = Math.round(dl(n[h]) * yc) / yc, k = s ? Dr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + g, i[h - t + 1] = i[h - t] + g * Pd(r, n[h]), c[h - t + 1] = c[h - t] + (k === d ? 0 : 1), d = k;
  }
  const m = (h, g) => c[g - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, g) => l[g - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: m,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => m(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, g) {
      const k = m(h + 1, g), b = o ? (Vo + On) * m(h, g) + zd * k : (Ci - On) * k;
      return (a - On * (g - h - 1) - b + i[g - t] - i[h - t]) / (l[g - t] - l[h - t]);
    }
  };
}
function u1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, p; b < t; b = p) {
    for (p = b + 1; p < t && !l(p); ) p++;
    (s || !l(b) || o(b, p) < a * Qp) && u.fill(1, b - n, p - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, m = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  m[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const p = b === t ? r : l(b), x = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== x || x && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const R = o(S, b);
      let z = Math.log(R / a) ** 2;
      if (R < a && z >= m[b - n]) break;
      let D = 0;
      if (R > a) {
        const E = $p + (p ? e1 : t1) * (1 - a / R);
        b === t && !r ? z = 0 : !s && E < z && ([z, D] = [E, 1]);
      }
      s && !l(S) && i(S + 1, b) && (z += a1);
      const A = m[S - n] + z;
      A < m[b - n] && (m[b - n] = A, h[b - n] = S, g[b - n] = D);
    }
  }
  const k = [];
  for (let b = t; b > n; b = k[0].from) {
    const p = h[b - n];
    k.unshift({ from: p, to: b, height: o(p, b), short: g[b - n] === 1 });
  }
  return k;
}
function d1(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Li, d = c1(n, t, a, o, l, i), m = a <= s1 && c >= Rd, h = m ? a * o1 : c / (1 + Zp * c / a), g = m ? a * l1 : r1, k = a <= n1;
  let b = t, p = t;
  for (; b < u; ) {
    for (; p < u && d.wide(b, p) * h < a * bc; ) p++;
    const x = d.wide(b, p) * h < a * bc;
    if (x && !r) break;
    const S = u1(b, p, h, x, k, d);
    x || (S.length = Math.max(1, S.length - Jp));
    for (const R of S) {
      const z = R.short || R.height > g;
      s(R.from, R.to, Math.round(z ? h : R.height), z), b = R.to;
    }
  }
  return b;
}
function Io(n, t, a, r, s, o, l = null, i = !1, c = qs) {
  for (; ; ) {
    const u = a < t.length ? qn(t[a]) : 0;
    let d = a;
    for (; d < t.length && qn(t[d]) === u; ) d++;
    const m = d < t.length, h = m ? t.slice(0, d) : t;
    if (a = f1(n, h, a, r, m || s, o, l, i, c * i1[u]), !m) return a;
  }
}
function f1(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + On : 0;
  return d1(t, a, r, s, (h, g, k, b = !1) => {
    const p = [];
    for (let z = h; l && z < g; z++) {
      if (!ai(t, z, l)) continue;
      const D = Dr(t, z, l), E = z === 0 || qn(t[z]) !== qn(t[z - 1]) ? void 0 : Dr(t, z - 1, l);
      p.push({ at: z, day: D, month: E === void 0 || D?.slice(0, 7) !== E?.slice(0, 7) });
    }
    const x = qn(t[h]), S = x > 0 && (h === 0 || qn(t[h - 1]) !== x), R = (p.length && !i ? ni + (h > 0 && !S ? Vp : 0) : 0) + (S ? Od : 0);
    n.push({ top: d + R, height: k, from: h, to: g, lead: R, loose: b, days: p, beside: i, part: S ? x : 0 }), d += R + k + On;
  }, o, l, i, c);
}
function mr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Vo + On + (l > n.from ? zd : 0) : l > n.from && (o += Ci - On));
    const i = Pd(r, t[l]), c = Math.round(dl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + On;
  }
  return s;
}
function kl(n, t, a, r) {
  const s = h1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Od - wc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: wc }, ...s];
}
function h1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = mr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - On - Vo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Vo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Ci / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - ni, height: ni };
  });
}
function v1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function ro(n, t) {
  return Xo[n] ? v1(t, Xo[n].steps.length) : [];
}
function Ni(n, t, a, r) {
  const { steps: s, lean: o } = Xo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, m = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: m(i), open: m(i + Xp * (u + 1) / t) };
  });
}
function Sl(n, t, a, r, s) {
  const o = Kn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of mr(c, t, a, s))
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
const Fs = [95, 125, 165, qs, 290, Rd], Ii = Fs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Fs[t - 1] * n)), n] : [n]);
function As(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ii.reduce((a, r) => t(r) < t(a) ? r : a);
}
const go = Fs[0], Di = Fs[Fs.length - 1], Cd = "photos.zoom";
function io(n, t, a = Fs) {
  const r = As(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Ld(n) {
  return 100 * Math.log(n / go) / Math.log(Di / go);
}
function Nd(n) {
  return Math.round(go * (Di / go) ** (n / 100));
}
function g1() {
  const n = Number(localStorage.getItem(Cd));
  return n >= go && n <= Di ? n : qs;
}
function p1(n) {
  return localStorage.setItem(Cd, String(n)), n;
}
var m1 = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), _1 = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function xc(n, t) {
  It(t, !0);
  const a = (m, h = Xt, g = Xt, k = Xt, b = Xt, p = Xt, x = Xt, S = Xt, R = Xt) => {
    const z = /* @__PURE__ */ B(() => io(t.size, h()));
    var D = m1(), A = f(D), E = f(A);
    N(() => {
      ue(D, "title", k()), ue(D, "aria-label", g()), ue(D, "aria-disabled", e(z) === null), ue(E, "x", b()), ue(E, "y", p()), ue(E, "width", x()), ue(E, "height", S()), ue(E, "rx", R());
    }), Q("click", D, () => e(z) !== null && t.onzoom(e(z))), y(m, D);
  }, r = /* @__PURE__ */ B(() => Ld(t.size));
  function s(m) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[m.key];
    if (!h) return;
    m.preventDefault();
    const g = io(t.size, h, Ii);
    g !== null && t.onzoom(g);
  }
  var o = _1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (m) => {
      c = Yt(i, "", c, { "--at": e(r) / 100 }), ue(u, "aria-valuetext", `${m ?? ""} pixels tall`), hr(u, e(r));
    },
    [() => As(t.size)]
  ), Q("keydown", u, s), Q("input", u, (m) => t.onzoom(Nd(m.currentTarget.valueAsNumber))), y(n, o), Dt();
}
jt(["click", "keydown", "input"]);
var b1 = /* @__PURE__ */ M('<span class="badge"> </span>'), w1 = /* @__PURE__ */ M("Filters<!>", 1), y1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), x1 = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), k1 = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), S1 = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), M1 = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), E1 = /* @__PURE__ */ M("<div><!> <!></div>"), T1 = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), A1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), R1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), P1 = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), z1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), O1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Sign out</span></button>'), C1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), L1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), N1 = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), I1 = /* @__PURE__ */ M("<button>Stack these</button>"), D1 = /* @__PURE__ */ M('<button class="menu go"> </button>'), F1 = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), j1 = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), B1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), H1 = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), q1 = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), W1 = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Y1 = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function U1(n, t) {
  It(t, !0);
  const a = (Le, ve = Xt, Ae) => {
    let Ke = /* @__PURE__ */ mo(() => ui(Ae?.(), !1));
    var Ne = y1();
    let ft;
    var Et = f(Ne);
    {
      var lt = (Ze) => {
        var et = gn();
        N(() => I(et, e(Xe))), y(Ze, et);
      }, st = (Ze) => {
        var et = gn("Style");
        y(Ze, et);
      }, Rt = (Ze) => {
        var et = w1(), Lt = v(Je(et));
        {
          var Ut = (Ft) => {
            var ln = b1(), un = f(ln);
            N(() => I(un, e(ge))), y(Ft, ln);
          };
          U(Lt, (Ft) => {
            e(ge) && Ft(Ut);
          });
        }
        y(Ze, et);
      }, ht = (Ze) => {
        var et = gn();
        N(() => I(et, i().on ? "Stacks" : "Stacks off")), y(Ze, et);
      };
      U(Et, (Ze) => {
        ve() === "sort" ? Ze(lt) : ve() === "mix" ? Ze(st, 1) : ve() === "filters" ? Ze(Rt, 2) : Ze(ht, -1);
      });
    }
    N(() => {
      ft = Ge(Ne, 1, "menu svelte-zne36e", null, ft, { open: e(V) === ve(), on: e(Ke) }), ue(Ne, "aria-expanded", e(V) === ve());
    }), Q("click", Ne, (Ze) => Ue(ve(), Ze)), y(Le, Ne);
  };
  let r = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), o = ae(t, "sort", 3, "newest"), l = ae(t, "dates", 3, null), i = ae(t, "stacking", 19, () => ({ on: !1, level: null })), c = ae(t, "total", 3, null), u = ae(t, "tiles", 3, null), d = ae(t, "stacked", 3, null), m = ae(t, "loading", 3, !1), h = ae(t, "day", 3, null), g = ae(t, "selecting", 3, !1), k = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ae(t, "onfilter", 3, () => {
  }), p = ae(t, "onsort", 3, () => {
  }), x = ae(t, "mixes", 3, null), S = ae(t, "mix", 19, () => ({})), R = ae(t, "onmix", 3, () => {
  }), z = ae(t, "ondates", 3, () => {
  }), D = ae(t, "onstack", 3, () => {
  }), A = ae(t, "onzoom", 3, () => {
  }), E = ae(t, "onclear", 3, () => {
  }), C = ae(t, "onday", 3, () => {
  }), L = ae(t, "onleaveday", 3, () => {
  }), O = ae(t, "onselecting", 3, () => {
  }), Y = ae(t, "oncopy", 3, () => {
  }), K = ae(t, "ondeselect", 3, () => {
  }), J = ae(t, "onstackthese", 3, null), q = ae(t, "ontakeout", 3, null), oe = ae(t, "seeingOut", 3, !1), G = ae(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), te = ae(t, "onnot", 3, () => {
  }), le = ae(t, "fixing", 3, !1), Me = ae(t, "ontriage", 3, () => {
  }), H = ae(t, "onsignout", 3, null), V = /* @__PURE__ */ Z(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), se = /* @__PURE__ */ Z(null), W = /* @__PURE__ */ Z(0), ye = /* @__PURE__ */ Z(null);
  const Ee = /* @__PURE__ */ B(() => u() ?? c()), de = /* @__PURE__ */ B(() => i().on ? d() ?? 0 : 0), he = /* @__PURE__ */ B(() => yd(r(), s())), me = /* @__PURE__ */ B(() => r()?.sorts ?? []), Xe = /* @__PURE__ */ B(() => e(me).find((Le) => Le.value === o())?.label ?? o()), ge = /* @__PURE__ */ B(() => Object.values(s()).reduce((Le, ve) => Le + ve.length, 0)), Re = /* @__PURE__ */ B(() => xd(e(he), s()));
  function ce(Le) {
    b()(Le.dimension, s()[Le.dimension].filter((ve) => ve !== Le.value));
  }
  let we = /* @__PURE__ */ Z(!1);
  const Ve = /* @__PURE__ */ B(() => e(V) === "filters" ? e(we) : e(Re).length > 0), it = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Se = /* @__PURE__ */ B(() => Math.min(it[e(V)] ?? 0, e(W))), ke = /* @__PURE__ */ B(() => Math.max(0, Math.min((e(ye)?.offsetLeft ?? 0) - 13, e(W) - e(Se))));
  function Ue(Le, ve) {
    _(ye, ve.currentTarget, !0), _(we, e(Re).length > 0), _(V, e(V) === Le ? "" : Le, !0);
  }
  function We() {
    _(V, ""), e(ye)?.focus({ preventScroll: !0 });
  }
  function ct(Le) {
    Le.key === "Escape" && e(V) && We();
  }
  let rt = /* @__PURE__ */ Z(
    0
    // of the button the list of who is selected stands over
  );
  function Tt(Le) {
    const { left: ve, width: Ae } = Le.currentTarget.getBoundingClientRect();
    _(rt, ve + Ae / 2), Ue("who", Le);
  }
  function Ie(Le) {
    _(V, ""), te()(Le);
  }
  function Qe(Le) {
    e(V) && !Le.target.closest(".popover, [aria-haspopup]") && _(V, "");
  }
  function fe(Le) {
    e(V) && !Le.target.closest(".popover, [aria-haspopup]") && _(V, "");
  }
  Pt(() => {
    h()?.day, _(V, "");
  }), bn(() => {
    const Le = new ResizeObserver(([ve]) => {
      const Ae = Math.round(ve.borderBoxSize?.[0]?.blockSize ?? ve.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ae + "px");
    });
    return Le.observe(e(se)), () => {
      Le.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var _e = Y1();
  Ct("keydown", vn, ct), Ct("pointerdown", vn, Qe), Ct("focusin", vn, fe);
  var Te = Je(_e), Be = f(Te), nt = f(Be);
  let ot;
  var xt = f(nt), ne = f(xt), re = f(ne), Ce = v(ne, 2), De = f(Ce), gt = v(Ce, 2);
  {
    var yt = (Le) => {
      var ve = x1(), Ae = v(Je(ve), 2), Ke = f(Ae), Ne = v(Ae, 2), ft = f(Ne);
      N(
        (Et) => {
          I(Ke, Et), I(ft, e(de) === 1 ? "stack" : "stacks");
        },
        [() => _t(e(de))]
      ), y(Le, ve);
    };
    U(gt, (Le) => {
      e(de) && Le(yt);
    });
  }
  Tn(nt, (Le) => An?.(Le));
  var He = v(Be, 2), Oe = f(He);
  let ut;
  var pt = f(Oe);
  {
    var kt = (Le) => {
      var ve = k1(), Ae = Je(ve), Ke = f(Ae), Ne = v(Ae, 2), ft = f(Ne), Et = v(ft, 2), lt = f(Et), st = v(Et, 2), Rt = v(Ne, 2), ht = f(Rt);
      a(ht, () => "stacks", () => !i().on);
      var Ze = v(ht, 2);
      xc(Ze, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var et = v(Ze, 2);
      ti(et, {}), N(
        (Lt, Ut, Ft) => {
          ue(ft, "title", Lt), ft.disabled = !h().previous, I(lt, Ut), ue(st, "title", Ft), st.disabled = !h().next;
        },
        [
          () => h().previous ? pr(h().previous) : "No earlier photos",
          () => pr(h().day),
          () => h().next ? pr(h().next) : "No later photos"
        ]
      ), Q("click", Ke, () => L()()), Q("click", ft, () => C()(h().previous)), Q("click", st, () => C()(h().next)), y(Le, ve);
    }, mt = (Le) => {
      var ve = T1(), Ae = Je(ve), Ke = f(Ae);
      a(Ke, () => "sort");
      var Ne = v(Ke, 2);
      {
        var ft = (un) => {
          {
            let Jt = /* @__PURE__ */ B(() => Md(S()));
            a(un, () => "mix", () => e(Jt));
          }
        };
        U(Ne, (un) => {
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
        var Ze = (un) => {
          var Jt = E1();
          let dn;
          var Rn = f(Jt);
          Mt(Rn, 17, () => e(Re), (xn) => xn.dimension + " " + xn.value, (xn, fn) => {
            var Pn = S1(), qa = f(Pn), sn = f(qa);
            N(() => {
              ue(Pn, "title", `${e(fn).title ?? ""}: ${e(fn).label ?? ""}`), ue(Pn, "aria-label", `Remove ${e(fn).title ?? ""}: ${e(fn).label ?? ""}`), I(sn, e(fn).label);
            }), Q("click", Pn, () => ce(e(fn))), y(xn, Pn);
          });
          var fa = v(Rn, 2);
          {
            var aa = (xn) => {
              var fn = M1();
              Q("click", fn, () => E()()), y(xn, fn);
            };
            U(fa, (xn) => {
              e(Re).length > 1 && xn(aa);
            });
          }
          N(() => dn = Ge(Jt, 1, "chips svelte-zne36e", null, dn, { waiting: !e(Ve) })), y(un, Jt);
        };
        U(ht, (un) => {
          (e(Re).length || e(Ve)) && un(Ze);
        });
      }
      var et = v(Ae, 2), Lt = f(et);
      xc(Lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var Ut = v(Lt, 2);
      ti(Ut, {});
      var Ft = v(Ut, 2);
      let ln;
      N(() => {
        Rt = Ge(st, 1, "menu svelte-zne36e", null, Rt, { on: g() }), ue(st, "aria-checked", g()), ln = Ge(Ft, 1, "menu round svelte-zne36e", null, ln, { open: e(V) === "more" }), ue(Ft, "aria-expanded", e(V) === "more");
      }), Q("click", st, () => O()(!g())), Q("click", Ft, (un) => Ue("more", un)), y(Le, ve);
    };
    U(pt, (Le) => {
      h() ? Le(kt) : Le(mt, -1);
    });
  }
  Tn(Oe, (Le) => An?.(Le));
  var X = v(Oe, 2);
  {
    var be = (Le) => {
      Qs(Le, {
        label: "Sort",
        get left() {
          return e(ke);
        },
        get width() {
          return e(Se);
        },
        children: (ve, Ae) => {
          var Ke = z1(), Ne = Je(Ke);
          Mt(Ne, 23, () => e(me), (lt) => lt.value, (lt, st, Rt) => {
            var ht = A1();
            let Ze;
            var et = f(ht), Lt = f(et);
            N(() => {
              Ze = Ge(ht, 1, "item svelte-zne36e", null, Ze, {
                pair: e(Rt) > 0 && e(Rt) % 2 === 0,
                on: e(st).value === o()
              }), ue(ht, "aria-checked", e(st).value === o()), ue(ht, "data-current", e(st).value === o()), I(Lt, e(st).label);
            }), Q("click", ht, () => {
              p()(e(st).value), We();
            }), y(lt, ht);
          });
          var ft = v(Ne, 2);
          {
            var Et = (lt) => {
              var st = P1(), Rt = v(f(st), 2);
              Mt(Rt, 21, () => Mi, (ht) => ht.value, (ht, Ze) => {
                var et = R1();
                let Lt;
                var Ut = f(et);
                N(() => {
                  Lt = Ge(et, 1, "segment", null, Lt, { on: e(Ze).value === l() }), ue(et, "aria-checked", e(Ze).value === l()), I(Ut, e(Ze).label);
                }), Q("click", et, () => z()(e(Ze).value)), y(ht, et);
              }), y(lt, st);
            };
            U(ft, (lt) => {
              l() !== null && lt(Et);
            });
          }
          y(ve, Ke);
        },
        $$slots: { default: !0 }
      });
    }, je = (Le) => {
      Qs(Le, {
        label: "Style",
        get left() {
          return e(ke);
        },
        get width() {
          return e(Se);
        },
        children: (ve, Ae) => {
          Ed(ve, {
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
      Qs(Le, {
        label: "Filters",
        get left() {
          return e(ke);
        },
        get width() {
          return e(Se);
        },
        children: (ve, Ae) => {
          kd(ve, {
            get dimensions() {
              return e(he);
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
      Qs(Le, {
        label: "Stacks",
        get left() {
          return e(ke);
        },
        get width() {
          return e(Se);
        },
        children: (ve, Ae) => {
          {
            let Ke = /* @__PURE__ */ B(() => r()?.stacking), Ne = /* @__PURE__ */ B(() => !m() && c() !== null && c() === u());
            Td(ve, {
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
                return D();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, wt = (Le) => {
      Qs(Le, {
        label: "More",
        get left() {
          return e(ke);
        },
        get width() {
          return e(Se);
        },
        children: (ve, Ae) => {
          var Ke = L1(), Ne = f(Ke);
          {
            var ft = (lt) => {
              var st = O1();
              Q("click", st, () => H()()), y(lt, st);
            }, Et = (lt) => {
              var st = C1(), Rt = Je(st), ht = v(Rt, 2), Ze = v(ht, 2), et = v(Ze, 2);
              Q("click", Rt, () => location.assign("/add")), Q("click", ht, () => location.assign("/people")), Q("click", Ze, () => Me()()), Q("click", et, () => location.assign("/out")), y(lt, st);
            };
            U(Ne, (lt) => {
              H() ? lt(ft) : lt(Et, -1);
            });
          }
          y(ve, Ke);
        },
        $$slots: { default: !0 }
      });
    };
    U(X, (Le) => {
      e(V) === "sort" ? Le(be) : e(V) === "mix" && x() ? Le(je, 1) : e(V) === "filters" ? Le($e, 2) : e(V) === "stacks" ? Le(bt, 3) : e(V) === "more" && Le(wt, 4);
    });
  }
  Yn(Te, (Le) => _(se, Le), () => e(se));
  var dt = v(Te, 2);
  {
    var At = (Le) => {
      var ve = W1(), Ae = Je(ve), Ke = f(Ae);
      {
        var Ne = (st) => {
          var Rt = H1(), ht = Je(Rt), Ze = f(ht), et = f(Ze), Lt = v(Ze, 2), Ut = f(Lt), Ft = v(Lt, 2);
          {
            var ln = (sn) => {
              var Vt = N1(), Zt = v(Je(Vt), 2), Zn = f(Zt), Qn = v(Zt, 2), pn = f(Qn);
              N(
                (ra) => {
                  I(Zn, ra), I(pn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => _t(k().stacks)]
              ), y(sn, Vt);
            };
            U(Ft, (sn) => {
              k().stacks && sn(ln);
            });
          }
          var un = v(ht, 2);
          {
            var Jt = (sn) => {
              var Vt = I1();
              let Zt;
              N(() => {
                Zt = Ge(Vt, 1, "menu", null, Zt, { go: !G().theirs }), Vt.disabled = le();
              }), Q("click", Vt, () => J()()), y(sn, Vt);
            };
            U(un, (sn) => {
              J() && sn(Jt);
            });
          }
          var dn = v(un, 2);
          {
            var Rn = (sn) => {
              var Vt = D1(), Zt = f(Vt);
              N(() => {
                Vt.disabled = le(), I(Zt, oe() ? "Put back" : "Take out");
              }), Q("click", Vt, () => q()()), y(sn, Vt);
            };
            U(dn, (sn) => {
              q() && sn(Rn);
            });
          }
          var fa = v(dn, 2);
          {
            var aa = (sn) => {
              const Vt = /* @__PURE__ */ B(() => {
                const { name: Un, photos: Fe } = G().one;
                return { name: Un, photos: Fe };
              });
              var Zt = j1();
              let Zn;
              var Qn = f(Zt), pn = f(Qn), ra = v(Qn, 2);
              {
                var nr = (Un) => {
                  var Fe = F1(), ha = f(Fe);
                  N((Fr) => I(ha, `in ${Fr ?? ""}`), [() => _t(e(Vt).photos)]), y(Un, Fe);
                };
                U(ra, (Un) => {
                  e(Vt).photos < k().photos && Un(nr);
                });
              }
              N(() => {
                Zn = Ge(Zt, 1, "menu not svelte-zne36e", null, Zn, { go: G().theirs }), Zt.disabled = le(), ue(Zt, "title", `${e(Vt).name ?? ""} is in none of the selected photos`), I(pn, `Not ${e(Vt).name ?? ""}`);
              }), Q("click", Zt, () => Ie(G().one)), y(sn, Zt);
            };
            U(fa, (sn) => {
              G().one && sn(aa);
            });
          }
          var xn = v(fa, 2);
          {
            var fn = (sn) => {
              var Vt = B1();
              let Zt;
              var Zn = f(Vt);
              {
                var Qn = (pn) => {
                  var ra = gn("Wrong person");
                  y(pn, ra);
                };
                U(Zn, (pn) => {
                  G().one || pn(Qn);
                });
              }
              N(() => {
                Zt = Ge(Vt, 1, "menu svelte-zne36e", null, Zt, { round: G().one, open: e(V) === "who" }), Vt.disabled = le(), ue(Vt, "aria-label", G().one ? "Somebody else who is not in these" : null), ue(Vt, "aria-expanded", e(V) === "who");
              }), Q("click", Vt, Tt), y(sn, Vt);
            };
            U(xn, (sn) => {
              G().all.length > 1 && sn(fn);
            });
          }
          var Pn = v(xn, 2), qa = v(Pn, 2);
          N(
            (sn) => {
              I(et, sn), I(Ut, k().photos === 1 ? "photo" : "photos");
            },
            [() => _t(k().photos)]
          ), Q("click", Pn, () => Y()()), Q("click", qa, () => K()()), y(st, Rt);
        }, ft = (st) => {
          var Rt = q1(), ht = v(Je(Rt), 2);
          Q("click", ht, () => O()(!1)), y(st, Rt);
        };
        U(Ke, (st) => {
          k().photos ? st(Ne) : st(ft, -1);
        });
      }
      Tn(Ae, (st) => An?.(st));
      var Et = v(Ae, 2);
      {
        var lt = (st) => {
          Up(st, {
            get x() {
              return e(rt);
            },
            get people() {
              return G().all;
            },
            get disabled() {
              return le();
            },
            onnot: Ie
          });
        };
        U(Et, (st) => {
          e(V) === "who" && G().all.length && st(lt);
        });
      }
      wa(1, Ae, () => Is, () => ({ duration: 180 })), wa(2, Ae, () => Is, () => ({ duration: 120 })), y(Le, ve);
    };
    U(dt, (Le) => {
      g() && !h() && Le(At);
    });
  }
  N(
    (Le) => {
      ot = Ge(nt, 1, "glass lifts tally svelte-zne36e", null, ot, { paired: i().on, loading: m() }), ue(nt, "aria-busy", m()), I(re, Le), I(De, e(Ee) === 1 ? "photo" : "photos"), ut = Ge(Oe, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ve) });
    },
    [() => e(Ee) === null ? "…" : _t(e(Ee))]
  ), Ir(He, "clientWidth", (Le) => _(W, Le)), y(n, _e), Dt();
}
jt(["click"]);
function K1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function G1(n, { delay: t = 0, duration: a = 400, easing: r = K1, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), m = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${u[0]}: ${x * m}px;padding-${u[1]}: ${x * h}px;margin-${u[0]}: ${x * g}px;margin-${u[1]}: ${x * k}px;border-${u[0]}-width: ${x * b}px;border-${u[1]}-width: ${x * p}px;min-${i}: 0`
  };
}
var X1 = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Rs(n, t) {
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
  var r = X1(), s = f(r);
  N(() => ue(s, "d", a[t.name])), y(n, r);
}
var V1 = /* @__PURE__ */ M('<span class="n"> </span>'), J1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Z1 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Q1 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), $1 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function em(n, t) {
  It(t, !0), bn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [sl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ B(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((h) => {
      const [g, k] = a[h.edge] ?? [`Up to ${h.edge} pixels`, "To zoom in further"];
      return { ...h, name: g, hint: k };
    })
  ]), s = /* @__PURE__ */ B(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ B(() => `${Jn(t.keeping.done)} of ${Jn(t.keeping.total)}`), l = /* @__PURE__ */ B(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ B(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = $1(), u = f(c);
  Mt(u, 21, () => e(r), (h) => h.edge, (h, g) => {
    var k = J1();
    let b;
    var p = f(k), x = f(p), S = v(x), R = f(S), z = v(p, 2);
    {
      var D = (A) => {
        var E = V1(), C = f(E);
        N((L) => I(C, L), [() => Jn(e(g).bytes)]), y(A, E);
      };
      U(z, (A) => {
        e(g).bytes && A(D);
      });
    }
    N(() => {
      b = Ge(k, 1, "item svelte-1rx2grp", null, b, { on: e(g).edge === t.keeping.level }), ue(k, "aria-checked", e(g).edge === t.keeping.level), I(x, e(g).name), I(R, e(g).hint);
    }), Q("click", k, () => e(g).edge !== t.keeping.level && t.onkeep(e(g).edge)), y(h, k);
  });
  var d = v(u, 2);
  {
    var m = (h) => {
      var g = Q1(), k = f(g);
      {
        var b = (S) => {
          var R = Z1(), z = f(R);
          let D;
          N(() => D = Yt(z, "", D, { width: `${e(s) * 100}%` })), y(S, R);
        };
        U(k, (S) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && S(b);
        });
      }
      var p = v(k, 2), x = f(p);
      N(() => I(x, e(i))), y(h, g);
    };
    U(d, (h) => {
      t.keeping.level && e(i) && h(m);
    });
  }
  y(n, c), Dt();
}
jt(["click"]);
var tm = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Jr(n, t) {
  It(t, !0);
  let a = ae(t, "slim", 3, !1), r = /* @__PURE__ */ Z(null);
  bn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (m) => {
        const h = (1 - m) ** 3;
        return `opacity: ${Math.min(1, m * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = tm();
  let l;
  var i = f(o);
  yo(i, () => t.children), Yn(o, (c) => _(r, c), () => e(r)), Tn(o, (c) => An?.(c)), N(() => {
    l = Ge(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ue(o, "aria-label", t.label);
  }), Q("keydown", o, function(...c) {
    cl?.apply(this, c);
  }), wa(1, o, () => s, () => ({ duration: 240 })), wa(2, o, () => s, () => ({ duration: 120 })), y(n, o), Dt();
}
jt(["keydown"]);
var nm = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function am(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(!1);
  const r = /* @__PURE__ */ B(() => Ld(t.size) / 100);
  function s(b) {
    const p = io(t.size, b);
    p !== null && t.onzoom(p);
  }
  function o(b) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    p && (b.preventDefault(), b.stopPropagation(), s(p));
  }
  var l = nm();
  let i, c;
  var u = f(l), d = f(u);
  Rs(d, { name: "smaller" });
  var m = v(u, 2), h = v(f(m), 4), g = v(m, 2), k = f(g);
  Rs(k, { name: "larger" }), N(
    (b, p) => {
      i = Ge(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Yt(l, "", c, { "--at": e(r) }), u.disabled = b, ue(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), hr(h, e(r) * 100), g.disabled = p;
    },
    [
      () => io(t.size, -1) === null,
      () => io(t.size, 1) === null
    ]
  ), Q("click", u, () => s(-1)), Q("input", h, (b) => t.onzoom(Nd(b.currentTarget.valueAsNumber))), Q("keydown", h, o), Q("pointerdown", h, () => _(a, !0)), Q("pointerup", h, () => _(a, !1)), Ct("pointercancel", h, () => _(a, !1)), Q("change", h, () => _(a, !1)), Q("click", g, () => s(1)), y(n, l), Dt();
}
jt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ms = (n, t = Xt, a = Xt, r = Xt, s) => {
  let o = /* @__PURE__ */ mo(() => ui(s?.(), !1));
  var l = om(), i = f(l);
  Rs(i, {
    get name() {
      return t();
    }
  }), N(() => {
    ue(l, "aria-label", a()), l.disabled = e(o);
  }), Q("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, kc = (n, t = Xt, a = Xt, r = Xt, s = Xt) => {
  var o = cm();
  Mt(o, 21, a, (l) => l.value, (l, i) => {
    var c = im();
    let u;
    var d = f(c);
    N(() => {
      u = Ge(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ue(c, "aria-checked", e(i).value === r()), I(d, e(i).label);
    }), Q("click", c, () => s()(e(i).value)), y(l, c);
  }), N(() => ue(o, "aria-label", t())), y(n, o);
};
var rm = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), sm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), om = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), lm = /* @__PURE__ */ M("<!> <!> <!>", 1), im = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), cm = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), um = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), dm = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), fm = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), hm = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), vm = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), gm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), pm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), mm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), _m = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), bm = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), wm = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), ym = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), xm = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), km = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Sm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Mm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Em = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), Tm = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Am = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Rm = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), Pm = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), zm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), Om = /* @__PURE__ */ M('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Cm(n, t) {
  It(t, !0);
  const a = (ve, Ae = Xt, Ke = Xt, Ne = Xt, ft) => {
    let Et = /* @__PURE__ */ mo(() => ui(ft?.(), 0));
    var lt = sm();
    let st;
    var Rt = f(lt);
    Rs(Rt, {
      get name() {
        return Ke();
      }
    });
    var ht = v(Rt, 2);
    {
      var Ze = (et) => {
        var Lt = rm(), Ut = f(Lt);
        N(() => I(Ut, e(Et))), y(et, Lt);
      };
      U(ht, (et) => {
        e(Et) && et(Ze);
      });
    }
    N(() => {
      st = Ge(lt, 1, "tool svelte-cmxzsd", null, st, { on: e(W) === Ae() }), ue(lt, "aria-label", Ne()), ue(lt, "aria-expanded", e(W) === Ae());
    }), Q("click", lt, (et) => rt(Ae(), et)), y(ve, lt);
  }, r = (ve) => {
    var Ae = lm(), Ke = Je(Ae);
    a(Ke, () => "stacks", () => "stacks", () => "Stacks");
    var Ne = v(Ke, 2);
    a(Ne, () => "zoom", () => "zoom", () => "Zoom");
    var ft = v(Ne, 2);
    ms(ft, () => e(he) === "dark" ? "sun" : "moon", () => e(he) === "dark" ? "White background" : "Black background", () => () => _(he, zi(e(he) === "dark" ? "light" : "dark"), !0)), y(ve, Ae);
  };
  let s = ae(t, "facets", 3, null), o = ae(t, "filters", 19, () => ({})), l = ae(t, "sort", 3, "newest"), i = ae(t, "dates", 3, null), c = ae(t, "stacking", 19, () => ({ on: !1, level: null })), u = ae(t, "total", 3, null), d = ae(t, "tiles", 3, null), m = ae(t, "stacked", 3, null), h = ae(t, "loading", 3, !1), g = ae(t, "day", 3, null), k = ae(t, "selecting", 3, !1), b = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = ae(t, "onfilter", 3, () => {
  }), x = ae(t, "onsort", 3, () => {
  }), S = ae(t, "mixes", 3, null), R = ae(t, "mix", 19, () => ({})), z = ae(t, "onmix", 3, () => {
  }), D = ae(t, "ondates", 3, () => {
  }), A = ae(t, "onstack", 3, () => {
  }), E = ae(t, "onzoom", 3, () => {
  }), C = ae(t, "onclear", 3, () => {
  }), L = ae(t, "onday", 3, () => {
  }), O = ae(t, "onleaveday", 3, () => {
  }), Y = ae(t, "onselecting", 3, () => {
  }), K = ae(t, "oncopy", 3, () => {
  }), J = ae(t, "onstackthese", 3, null), q = ae(t, "ontakeout", 3, null), oe = ae(t, "seeingOut", 3, !1), G = ae(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), te = ae(t, "onnot", 3, () => {
  }), le = ae(t, "fixing", 3, !1), Me = ae(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), H = ae(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), V = ae(t, "onkeep", 3, () => {
  }), se = ae(t, "onlookkeep", 3, () => {
  }), W = /* @__PURE__ */ Z(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ye = /* @__PURE__ */ Z(0), Ee = null, de = /* @__PURE__ */ Z(null), he = /* @__PURE__ */ Z(Wt(Pi())), me = /* @__PURE__ */ Z(
    !1
    // the corner's icon has opened into its words
  );
  const Xe = /* @__PURE__ */ B(() => d() ?? u()), ge = /* @__PURE__ */ B(() => c().on ? m() ?? 0 : 0), Re = /* @__PURE__ */ B(() => yd(s(), o())), ce = /* @__PURE__ */ B(() => xd(e(Re), o())), we = /* @__PURE__ */ B(() => k() && !g()), Ve = (ve, Ae) => `${_t(ve)} ${ve === 1 ? Ae : Ae + "s"}`, it = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Se = /* @__PURE__ */ B(() => s()?.sorts ?? []), ke = /* @__PURE__ */ B(() => e(Se).flatMap((ve, Ae) => Ae % 2 ? [] : [
    {
      name: it[ve.value] ?? ve.label,
      ways: e(Se).slice(Ae, Ae + 2)
    }
  ])), Ue = /* @__PURE__ */ B(() => e(ke).find(({ ways: ve }) => ve.some((Ae) => Ae.value === l()))), We = /* @__PURE__ */ B(() => e(Se).find((ve) => ve.value === l())?.label ?? "");
  function ct(ve) {
    p()(ve.dimension, o()[ve.dimension].filter((Ae) => Ae !== ve.value));
  }
  function rt(ve, Ae) {
    Ee = Ae.currentTarget;
    const { left: Ke, width: Ne } = Ee.getBoundingClientRect();
    _(ye, Ke + Ne / 2), _(W, e(W) === ve ? "" : ve, !0);
  }
  Pt(() => e(W) ? vo(() => _(W, "")) : void 0), Pt(() => e(we) && !e(W) ? vo(() => Y()(!1)) : void 0);
  function Tt(ve) {
    ve.key !== "Escape" || !e(W) || (_(W, ""), Ee?.focus({ preventScroll: !0 }));
  }
  function Ie() {
    e(me) && Me()(), _(me, !e(me));
  }
  Pt(() => {
    if (!e(me)) return;
    const ve = setTimeout(() => _(me, !1), 5e3);
    return () => clearTimeout(ve);
  });
  function Qe(ve) {
    ve.target.closest(".out") || _(me, !1), !(!e(W) || ve.target.closest(".popover, .pill, .corner")) && (ve.preventDefault(), ve.stopPropagation(), _(W, ""));
  }
  Pt(() => {
    g()?.day, e(we), _(W, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(W) || e(me) ? "hidden" : "visible"));
  const fe = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const ve = document.documentElement.style, Ae = new ResizeObserver(() => ve.setProperty("--header-h", `calc(${e(de).offsetHeight}px - var(--header-top))`));
    Ae.observe(e(de));
    for (const [Ke, Ne] of Object.entries(fe)) ve.setProperty(Ke, Ne);
    return () => {
      Ae.disconnect();
      for (const Ke in fe) ve.removeProperty(Ke);
    };
  });
  var _e = Om();
  Ct("keydown", vn, Tt), Ct("click", vn, Qe, !0);
  var Te = Je(_e), Be = f(Te);
  let nt;
  var ot = f(Be), xt = v(Be, 2), ne = f(xt), re = v(xt, 2);
  {
    var Ce = (ve) => {
      var Ae = um();
      let Ke;
      var Ne = f(Ae);
      Rs(Ne, { name: "keep" }), N(() => {
        Ke = Ge(Ae, 1, "corner svelte-cmxzsd", null, Ke, { away: e(me) }), ue(Ae, "aria-expanded", e(W) === "keep");
      }), Q("click", Ae, (ft) => rt("keep", ft)), y(ve, Ae);
    };
    U(re, (ve) => {
      H() && !g() && ve(Ce);
    });
  }
  var De = v(re, 2);
  {
    var gt = (ve) => {
      var Ae = dm();
      let Ke;
      var Ne = f(Ae);
      Rs(Ne, { name: "out" }), N(() => {
        Ke = Ge(Ae, 1, "out svelte-cmxzsd", null, Ke, { open: e(me) }), ue(Ae, "aria-expanded", e(me));
      }), Q("click", Ae, Ie), y(ve, Ae);
    };
    U(De, (ve) => {
      Me() && !g() && ve(gt);
    });
  }
  var yt = v(De, 2);
  {
    var He = (ve) => {
      var Ae = hm();
      Mt(Ae, 21, () => e(ce), (Ke) => Ke.dimension + " " + Ke.value, (Ke, Ne) => {
        var ft = fm(), Et = f(ft), lt = f(Et);
        N(() => {
          ue(ft, "aria-label", `Remove ${e(Ne).title ?? ""}: ${e(Ne).label ?? ""}`), I(lt, e(Ne).label);
        }), Q("click", ft, () => ct(e(Ne))), y(Ke, ft);
      }), y(ve, Ae);
    };
    U(yt, (ve) => {
      e(ce).length && !g() && ve(He);
    });
  }
  Yn(Te, (ve) => _(de, ve), () => e(de));
  var Oe = v(Te, 2);
  let ut;
  var pt = f(Oe);
  {
    var kt = (ve) => {
      var Ae = wm(), Ke = Je(Ae);
      ms(Ke, () => "close", () => "Stop selecting", () => () => Y()(!1));
      var Ne = v(Ke, 2), ft = f(Ne);
      {
        var Et = (ht) => {
          var Ze = gm(), et = Je(Ze), Lt = f(et), Ut = v(et, 2);
          {
            var Ft = (ln) => {
              var un = vm(), Jt = f(un);
              N((dn) => I(Jt, dn), [() => Ve(b().stacks, "stack")]), y(ln, un);
            };
            U(Ut, (ln) => {
              b().stacks && ln(Ft);
            });
          }
          N((ln) => I(Lt, ln), [() => Ve(b().photos, "photo")]), y(ht, Ze);
        }, lt = (ht) => {
          var Ze = pm();
          y(ht, Ze);
        };
        U(ft, (ht) => {
          b().photos ? ht(Et) : ht(lt, -1);
        });
      }
      var st = v(Ne, 2);
      {
        var Rt = (ht) => {
          var Ze = bm(), et = Je(Ze);
          {
            var Lt = (dn) => {
              a(dn, () => "who", () => "person", () => "Who is not in these photos");
            };
            U(et, (dn) => {
              G().all.length && dn(Lt);
            });
          }
          var Ut = v(et, 2), Ft = v(Ut, 2);
          {
            var ln = (dn) => {
              var Rn = mm();
              N(() => Rn.disabled = le()), Q("click", Rn, () => J()()), y(dn, Rn);
            };
            U(Ft, (dn) => {
              J() && dn(ln);
            });
          }
          var un = v(Ft, 2);
          {
            var Jt = (dn) => {
              var Rn = _m(), fa = f(Rn);
              N(() => {
                Rn.disabled = le(), I(fa, oe() ? "Put back" : "Take out");
              }), Q("click", Rn, () => q()()), y(dn, Rn);
            };
            U(un, (dn) => {
              q() && dn(Jt);
            });
          }
          Q("click", Ut, () => K()()), y(ht, Ze);
        };
        U(st, (ht) => {
          b().photos && ht(Rt);
        });
      }
      y(ve, Ae);
    }, mt = (ve) => {
      var Ae = ym(), Ke = Je(Ae);
      ms(Ke, () => "close", () => "Back to all photos", () => () => O()());
      var Ne = v(Ke, 2);
      ms(Ne, () => "back", () => "Previous day", () => () => L()(g().previous), () => !g().previous);
      var ft = v(Ne, 2);
      ms(ft, () => "next", () => "Next day", () => () => L()(g().next), () => !g().next);
      var Et = v(ft, 2);
      r(Et), y(ve, Ae);
    }, X = (ve) => {
      var Ae = xm(), Ke = Je(Ae);
      a(Ke, () => "filters", () => "filter", () => "Filters", () => e(ce).length);
      var Ne = v(Ke, 2);
      a(Ne, () => "sort", () => "sort", () => "Sort");
      var ft = v(Ne, 2);
      {
        var Et = (Rt) => {
          a(Rt, () => "mix", () => "mix", () => "Style");
        };
        U(ft, (Rt) => {
          S() && Rt(Et);
        });
      }
      var lt = v(ft, 2);
      r(lt);
      var st = v(lt, 2);
      ms(st, () => "select", () => "Select", () => () => Y()(!0)), y(ve, Ae);
    };
    U(pt, (ve) => {
      e(we) ? ve(kt) : g() ? ve(mt, 1) : ve(X, -1);
    });
  }
  Tn(Oe, (ve) => An?.(ve));
  var be = v(Oe, 2);
  {
    var je = (ve) => {
      Jr(ve, {
        label: "Filters",
        get from() {
          return e(ye);
        },
        children: (Ae, Ke) => {
          var Ne = Sm(), ft = Je(Ne), Et = v(f(ft), 2);
          {
            var lt = (ht) => {
              var Ze = km(), et = Je(Ze), Lt = f(et), Ut = v(et, 2);
              N((Ft) => I(Lt, Ft), [
                () => e(Xe) === null ? "" : Ve(e(Xe), "photo")
              ]), Q("click", Ut, () => C()()), y(ht, Ze);
            };
            U(Et, (ht) => {
              e(ce).length && ht(lt);
            });
          }
          var st = v(ft, 2), Rt = f(st);
          kd(Rt, {
            get dimensions() {
              return e(Re);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), y(Ae, Ne);
        },
        $$slots: { default: !0 }
      });
    }, $e = (ve) => {
      Jr(ve, {
        label: "Sort",
        get from() {
          return e(ye);
        },
        children: (Ae, Ke) => {
          var Ne = Am(), ft = v(Je(Ne), 2), Et = f(ft);
          Mt(Et, 21, () => e(ke), (Ze) => Ze.name, (Ze, et) => {
            var Lt = Mm();
            let Ut;
            var Ft = f(Lt), ln = f(Ft);
            N(() => {
              Ut = Ge(Lt, 1, "item svelte-cmxzsd", null, Ut, { on: e(et) === e(Ue) }), ue(Lt, "aria-checked", e(et) === e(Ue)), I(ln, e(et).name);
            }), Q("click", Lt, () => e(et) !== e(Ue) && x()(e(et).ways[0].value)), y(Ze, Lt);
          });
          var lt = v(Et, 2);
          {
            var st = (Ze) => {
              var et = Em(), Lt = f(et);
              kc(Lt, () => "Order", () => e(Ue).ways, l, x), y(Ze, et);
            };
            U(lt, (Ze) => {
              e(Ue) && Ze(st);
            });
          }
          var Rt = v(lt, 2);
          {
            var ht = (Ze) => {
              var et = Tm(), Lt = v(f(et), 2);
              kc(Lt, () => "Dates", () => Mi, i, D), wa(3, et, () => G1, () => ({ duration: 200 })), y(Ze, et);
            };
            U(Rt, (Ze) => {
              i() !== null && Ze(ht);
            });
          }
          y(Ae, Ne);
        },
        $$slots: { default: !0 }
      });
    }, bt = (ve) => {
      Jr(ve, {
        label: "Style",
        get from() {
          return e(ye);
        },
        children: (Ae, Ke) => {
          var Ne = Rm(), ft = f(Ne);
          Ed(ft, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return z();
            }
          }), y(Ae, Ne);
        },
        $$slots: { default: !0 }
      });
    }, wt = (ve) => {
      Jr(ve, {
        label: "Stacks",
        get from() {
          return e(ye);
        },
        children: (Ae, Ke) => {
          var Ne = Pm(), ft = f(Ne);
          {
            let Et = /* @__PURE__ */ B(() => s()?.stacking), lt = /* @__PURE__ */ B(() => !h() && u() !== null && u() === d());
            Td(ft, {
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
          y(Ae, Ne);
        },
        $$slots: { default: !0 }
      });
    }, dt = (ve) => {
      Jr(ve, {
        label: "Keep on this phone",
        get from() {
          return e(ye);
        },
        children: (Ae, Ke) => {
          var Ne = zm(), ft = v(Je(Ne), 2);
          em(ft, {
            get keeping() {
              return H();
            },
            get onkeep() {
              return V();
            },
            get onlook() {
              return se();
            }
          }), y(Ae, Ne);
        },
        $$slots: { default: !0 }
      });
    }, At = (ve) => {
      Jr(ve, {
        label: "Who is not in these photos",
        get from() {
          return e(ye);
        },
        children: (Ae, Ke) => {
          Ad(Ae, {
            get people() {
              return G().all;
            },
            get disabled() {
              return le();
            },
            onnot: (Ne) => {
              _(W, ""), te()(Ne);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Le = (ve) => {
      Jr(ve, {
        label: "Zoom",
        get from() {
          return e(ye);
        },
        slim: !0,
        children: (Ae, Ke) => {
          am(Ae, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return E();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    U(be, (ve) => {
      e(W) === "filters" ? ve(je) : e(W) === "sort" ? ve($e, 1) : e(W) === "mix" && S() ? ve(bt, 2) : e(W) === "stacks" ? ve(wt, 3) : e(W) === "keep" && H() ? ve(dt, 4) : e(W) === "who" && G().all.length ? ve(At, 5) : e(W) === "zoom" && ve(Le, 6);
    });
  }
  N(
    (ve, Ae) => {
      ue(Be, "aria-busy", h()), nt = Ge(Be, 1, "svelte-cmxzsd", null, nt, { loading: h() }), I(ot, ve), I(ne, Ae), ut = Ge(Oe, 1, "glass pill svelte-cmxzsd", null, ut, { picking: e(we) });
    },
    [
      () => g() ? pr(g().day, "short") : e(Xe) === null ? "Photos" : Ve(e(Xe), "photo"),
      () => [
        g() ? e(Xe) !== null && Ve(e(Xe), "photo") : e(We),
        e(ge) > 0 && Ve(e(ge), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, _e), Dt();
}
jt(["click"]);
const Fi = "index.json", Lm = /^pictures-(\d+|full)$/, ji = () => navigator.storage.getDirectory();
async function Id() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await ji()).keys()
  ) {
    const a = Lm.exec(t)?.[1];
    a && n.push(sd(a));
  }
  return n;
}
async function Nm(n, { create: t = !1 } = {}) {
  const a = await (await ji()).getDirectoryHandle(`pictures-${ol(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Fi)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const Dd = async (n) => (await ji()).removeEntry(`pictures-${ol(n)}`, { recursive: !0 });
class Fd extends Error {
}
async function jd(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Fd("could not be written", { cause: r });
  }
}
const Im = jd, Bd = (n, t) => jd(n, Fi, JSON.stringify(t));
async function Dm(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Fi && t.add(a);
  return t;
}
async function Fm(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const jm = {
  goesOn: !0,
  can: () => !0,
  level: () => sd(Da.level()),
  choose: (n) => Da.keep(ol(n)),
  lock: () => Da.lock(),
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(Da.told()));
  },
  async settle() {
    Da.sync();
    for (const n of await Id()) await Dd(n);
    return null;
  }
};
function Bm(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Hd = "photos.keep", Hm = 4, qm = 3e3, Wm = 3e7, Ml = () => Math.max(0, Number(localStorage.getItem(Hd)) || 0), ri = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function Sc({ folder: n, packs: t }) {
  await Bd(n, t), ri();
}
let Ym = 0;
async function Um({ edge: n, size: t, list: a }, r) {
  const s = await fetch(`/many/${ol(n)}/${a.join(",")}`, { signal: r });
  if (!s.ok) throw new Error(`/many ${s.status}`);
  const o = new Uint8Array(await s.arrayBuffer()), l = Bm(o);
  if (l.length !== a.length) throw new Error("/many was cut short");
  const i = l.flatMap((u, d) => u ? [{ s: a[d], bytes: o.subarray(...u) }] : []);
  if (!i.length || r.aborted) return;
  const c = `${Date.now().toString(36)}-${Ym++}`;
  await Im(t.folder, c, new Blob(i.map(({ bytes: u }) => u))), t.packs.push({ name: c, ids: i.map(({ s: u }) => u), sizes: i.map(({ bytes: u }) => u.length) });
}
async function Km() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const Gm = {
  goesOn: !1,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Ml,
  choose(n) {
    localStorage.setItem(Hd, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, read: t, show: a, again: r, wifi: s }) {
    const o = Ml();
    for (const d of await Id()) d > o && await Dd(d);
    if (ri(), !o)
      return a({ state: "", done: 0, total: 0 }), null;
    const l = await t(n), i = [];
    let c = 0, u = 0;
    for (const { edge: d, bytes: m, photos: h } of l) {
      if (d > o || !h.length) continue;
      const { folder: g, packs: k } = await Nm(d, { create: !0 }), b = await Dm(g), { good: p, missing: x } = Vh(h, k.filter(({ name: z }) => b.has(z)));
      for (const { name: z } of p) b.delete(z);
      await Fm(g, b), p.length < k.length && await Bd(g, p);
      const S = { folder: g, packs: p }, R = m / h.length;
      u += m, c += R * (h.length - x.length);
      for (const z of Xh(x, Gh(d))) i.push({ size: S, edge: d, list: z, each: R });
    }
    return ri(), n.aborted || (a({ done: c, total: u, state: i.length ? "working" : "kept" }), !i.length) ? null : async () => {
      const d = new Set(i.map(({ size: g }) => g));
      let m = performance.now();
      const h = u - c > Wm ? await Km() : null;
      try {
        const g = new AbortController(), k = AbortSignal.any([n, g.signal]), b = async () => {
          for (let S; !k.aborted && (S = i.shift()); ) {
            if (s(), Ml() !== o) return void r();
            await Um(S, k), c += S.each * S.list.length, k.aborted || a({ done: c }), !(performance.now() - m < qm) && (m = performance.now(), await Sc(S.size));
          }
        };
        let p = null;
        const x = (S) => {
          p ??= S, g.abort();
        };
        await Promise.all(Array.from({ length: Hm }, () => b().catch(x)));
        for (const S of d) await Sc(S).catch(() => {
        });
        if (p) throw p;
      } finally {
        h?.release().catch(() => {
        });
      }
      n.aborted || a({ state: "kept", done: u });
    };
  }
}, Sa = Da ? jm : Gm, El = "photos.keep.views", Xm = 3e4, Vm = 5 * 6e4, Jm = () => "serviceWorker" in navigator && "caches" in window && Sa.can();
class Tl extends Error {
}
function Zm({ onState: n, onSaid: t, views: a }) {
  const r = { level: Sa.level(), offers: null, state: "", done: 0, total: 0, closed: Sa.goesOn };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (E) => {
    Object.assign(r, E), n({ ...r });
  }, d = Sa.follow ? () => {
  } : u, m = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), h = () => {
    if (m()) throw new Tl();
  }, g = () => navigator.serviceWorker.controller;
  function k() {
    return new Promise((E) => {
      const { port1: C, port2: L } = new MessageChannel();
      C.onmessage = ({ data: O }) => E(O), g().postMessage({ ask: "check" }, [L]);
    });
  }
  async function b() {
    if (!g()) return;
    l = Date.now();
    const E = await k();
    if (t(E), !E.signedOut) {
      if (!E.offline) return x(E.mark);
      l = 0, Sa.level() && r.state !== "kept" && d({ state: "offline" });
    }
  }
  async function p(E) {
    const C = await fetch("/api/pictures", { signal: E });
    if (!C.ok) throw new Error(`/api/pictures ${C.status}`);
    const L = Jh(await C.json());
    return u({ offers: Zh(L) }), L;
  }
  function x(E = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: C } = s;
    c = !1;
    const L = () => navigator.locks.request("keep", { signal: C }, () => S(C, E));
    return o = o.then(L).catch((O) => {
      if (C.aborted) return;
      const Y = O instanceof Fd;
      c = O instanceof Tl, d({ state: Y ? "full" : c ? "wifi" : "offline" }), !Y && !c && (i = setTimeout(() => x(E), Xm));
    }), o;
  }
  async function S(E, C) {
    if (E.aborted) return;
    const L = Sa.level();
    u({ level: L });
    const O = await Sa.settle({ signal: E, read: p, show: d, again: () => x(), wifi: h });
    if (!(!L || E.aborted)) {
      if (m()) {
        if (O) throw new Tl();
        c = z(C);
        return;
      }
      await D(E, C), await O?.();
    }
  }
  const R = (E) => `${E} ${JSON.stringify(a().map((C) => C(null)))}`, z = (E) => !!E && localStorage.getItem(El) !== R(E);
  async function D(E, C) {
    if (!z(C)) return;
    const L = R(C);
    for (const O of a())
      for (let Y = null; ; ) {
        h();
        const K = await fetch(O(Y), { signal: E, priority: "low", headers: { [Uh]: "1" } });
        if (!K.ok) throw new Error(`the lists ${K.status}`);
        if (Y = (await K.json()).next, !Y) break;
      }
    localStorage.setItem(El, L);
  }
  const A = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > Vm) && b();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(E) {
      Sa.follow ? Sa.follow(u) : u({}), navigator.serviceWorker.addEventListener("message", ({ data: C }) => C.news ? b() : t(C)), document.addEventListener("visibilitychange", A), window.addEventListener("online", A), navigator.connection?.addEventListener?.("change", A), E && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, g() || await new Promise((C) => navigator.serviceWorker.addEventListener("controllerchange", C, { once: !0 })), await b();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : p().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(E) {
      return Sa.choose(E), localStorage.removeItem(El), u({ level: E }), d({ state: E ? "working" : "" }), g() && E ? b() : x();
    },
    /** After a sign-out that did not go through. */
    resume: b,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), navigator.onLine && Sa.lock?.(), Sa.level() > 0 && !!g();
    }
  };
}
const Qm = [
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
], Mc = "That photo is no longer in the library.", Ec = "The file for that photo is not where it should be.", $m = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Mc,
  "/api/reveal 404": Mc,
  "/api/reveal 403": Ec,
  "/api/reveal 409": Ec
};
function e0(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Qm.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: $m[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function t0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function n0(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = t0 } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var m = a0(n), h = n.clientWidth / a.width / m, g = n.clientHeight / a.height / m, k = t.left + t.width * u, b = t.top + t.height * d, p = a.left + a.width * u, x = a.top + a.height * d, S = (k - p) * h, R = (b - x) * g, z = t.width / a.width, D = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (A, E) => {
      var C = E * S, L = E * R, O = A + E * z, Y = A + E * D;
      return `transform: ${c} translate(${C}px, ${L}px) scale(${O}, ${Y});`;
    }
  };
}
function a0(n) {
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
const r0 = 0.92;
async function s0(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * r0 : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const o0 = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, l0 = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, i0 = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var c0 = /* @__PURE__ */ Xn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), u0 = /* @__PURE__ */ Xn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), d0 = /* @__PURE__ */ Xn('<path d="M9 5.6v4M9 12.1v.1"></path>'), f0 = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), h0 = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), v0 = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function g0(n, t) {
  It(t, !0);
  let a = ae(t, "state", 3, null), r = ae(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = ae(t, "pixels", 3, 0), o = ae(t, "shown", 3, !1), l = ae(t, "corner", 19, () => ({ x: 0, y: 0 })), i = ae(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ B(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ B(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var m = v0();
  let h;
  var g = f(m);
  let k;
  var b = f(g);
  {
    var p = (x) => {
      var S = h0(), R = Je(S);
      let z;
      var D = v(f(R));
      {
        var A = (oe) => {
          var G = c0();
          ue(G, "stroke-dasharray", c);
          let te;
          N(() => te = Yt(G, "", te, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(oe, G);
        };
        U(D, (oe) => {
          a() !== "failed" && oe(A);
        });
      }
      var E = v(D);
      {
        var C = (oe) => {
          var G = u0();
          y(oe, G);
        };
        U(E, (oe) => {
          e(u) && oe(C);
        });
      }
      var L = v(E);
      {
        var O = (oe) => {
          var G = d0();
          y(oe, G);
        };
        U(L, (oe) => {
          a() === "failed" && oe(O);
        });
      }
      var Y = v(R, 2), K = f(Y), J = v(Y, 2);
      {
        var q = (oe) => {
          var G = f0(), te = f(G);
          N((le) => I(te, le), [() => l0(s())]), y(oe, G);
        };
        U(J, (oe) => {
          a() === "full" && oe(q);
        });
      }
      N(() => {
        z = Ge(R, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), I(K, e(d));
      }), y(x, S);
    };
    U(b, (x) => {
      o() && x(p);
    });
  }
  Tn(g, (x) => An?.(x)), N(() => {
    h = Yt(m, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ge(g, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(u) });
  }), y(n, m), Dt();
}
function p0(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function m0(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function _0(n) {
  return { action: "remove", photos: [n.s] };
}
function b0(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function w0(n) {
  return n?.endsWith("-alone") ?? !1;
}
const y0 = 25;
function Tc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = dl(o) * a;
    s + On + l > t && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function Ac(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(dl)));
  const o = (d) => {
    const m = Tc(n, t, d).length;
    return m * d + On * (m - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < y0 && r < s; d++) {
    const m = (r + s) / 2;
    o(m) ? r = m : s = m;
  }
  const l = Tc(n, t, r), i = (d) => d.reduce((m, h) => m + h, 0) + On * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, m) => {
    let h = c;
    return d.map((g) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + m * (r + On)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return h += g + On, k;
    });
  });
}
function Rc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function x0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, k0 = 8, S0 = 2, M0 = 2e-3, E0 = 0.01, T0 = 33, A0 = (n, t, a) => Math.max(k0, S0 * t / (Math.max(n.w, n.h, 1) * a)), R0 = 2.5, P0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? T0 : 1) * (a && Math.abs(n) < 50 ? E0 : M0));
function Pc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function so(n, t, a, r, s) {
  return n.scale <= 1 ? $r : {
    scale: n.scale,
    x: Pc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Pc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function z0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return so({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const O0 = 8, C0 = 300, L0 = 40, N0 = 60;
function I0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, p] = [...s.values()];
    return p ? { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2, gap: Math.max(1, Math.hypot(b.x - p.x, b.y - p.y)) } : b && { ...b, gap: 0 };
  }
  function m({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    s.set(b, { x: p, y: x }), i = s.size > 1, l = { x: p, y: x }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: p, y: x }), !i) {
      if (Math.hypot(p - l.x, x - l.y) < O0) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const R = d(), [z, D] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) n(R.gap / o.gap, o, z, D);
    else {
      const A = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + z / A * 0.7, y: c.y * 0.3 + D / A * 0.7, at: S }, t(z, D);
    }
    o = R;
  }
  function g({ pointerId: b, clientX: p, clientY: x, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < N0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const R = u !== null && S - u.at < C0 && Math.hypot(p - u.x, x - u.y) < L0;
    u = R ? null : { x: p, y: x, at: S }, r({ x: p, y: x }, R);
  }
  function k({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: m, move: h, up: g, cancel: k, moved: () => i };
}
const Al = (n) => {
  var t = D0();
  y(n, t);
};
var D0 = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), F0 = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), j0 = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), B0 = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), H0 = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), q0 = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), W0 = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Y0 = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), U0 = /* @__PURE__ */ M("<div><!> <!></div>"), K0 = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), G0 = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), X0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), V0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), J0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), Z0 = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), Q0 = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function $0(n, t) {
  It(t, !0);
  const a = ($, ze = Xt, qe = Xt, St = Xt) => {
    var Nt = j0(), qt = Je(Nt), cn = v(qt, 2);
    let In;
    var sr = v(cn, 2);
    {
      var Xr = (la) => {
        var hn = F0();
        N(() => ue(hn, "src", e(Ve))), Ct("load", hn, (wn) => {
          const Dn = (
            /** @type {HTMLImageElement} */
            wn.currentTarget
          );
          Dn.classList.add("loaded"), _(ge, Math.max(Dn.naturalWidth, Dn.naturalHeight), !0), _(we, o0(Dn.naturalWidth, Dn.naturalHeight, ld));
        }), Ct("error", hn, je), y(la, hn);
      };
      U(sr, (la) => {
        ze().id === e(ce) && e(Ve) && e(it) === e(ce) && la(Xr);
      });
    }
    N(
      (la, hn, wn) => {
        ue(qt, "src", la), ue(qt, "decoding", yn && !St() ? "async" : "sync"), ue(cn, "src", hn), ue(cn, "decoding", e(H) >= 0 ? "sync" : "async"), In = Ge(cn, 1, "svelte-5g1i2z", null, In, wn);
      },
      [
        () => ks(ze().s),
        () => Yo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(oe).has(ze().id) })
      ]
    ), Ct("load", cn, () => _(oe, new Set(e(oe)).add(ze().id), !0)), y($, Nt);
  };
  let r = ae(t, "frames", 19, () => []), s = ae(t, "cover", 3, null), o = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), u = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), m = ae(t, "fixing", 3, !1), h = ae(t, "still", 3, !1), g = ae(t, "back", 3, !1), k = ae(t, "forward", 3, !1), b = ae(t, "onstep", 3, () => {
  }), p = ae(t, "onreveal", 3, null), x = ae(t, "ontakeout", 3, null), S = ae(t, "seeingOut", 3, !1), R = ae(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ Z(Wt(document.documentElement.clientWidth)), D = /* @__PURE__ */ Z(Wt(document.documentElement.clientHeight));
  const A = 84, E = 44, C = /* @__PURE__ */ B(() => e(z) < 640), L = /* @__PURE__ */ B(() => e(C) ? 64 : 28), O = /* @__PURE__ */ B(() => e(C) ? 12 : 72), Y = /* @__PURE__ */ B(() => r().length > 1), K = /* @__PURE__ */ B(() => e(Y) ? `${r().length} photos in this stack` : "One photo"), J = /* @__PURE__ */ B(() => r().findIndex(($) => $.id === s()));
  let q = /* @__PURE__ */ Z(null), oe = /* @__PURE__ */ Z(Wt(/* @__PURE__ */ new Set()));
  const G = /* @__PURE__ */ B(() => Math.max(0, e(z) - e(O) * 2)), te = /* @__PURE__ */ B(() => Math.max(0, e(D) - e(L) - A)), le = /* @__PURE__ */ B(() => Ac(r(), e(G), e(te)));
  let Me = /* @__PURE__ */ Z(null);
  const H = /* @__PURE__ */ B(() => x0(r(), e(Me))), V = /* @__PURE__ */ B(() => e(le).map(($, ze) => ze === e(H) ? Ac([r()[ze]], e(G), e(te))[0] : $)), se = /* @__PURE__ */ B(() => e(H) >= 0 ? `${e(H) + 1} of ${r().length}` : `${r().length} photos`), W = /* @__PURE__ */ B(() => r()[e(H) >= 0 ? e(H) : Math.max(0, e(J))]), ye = 200, Ee = 500, de = /* @__PURE__ */ B(() => e(Y) ? e(H) : 0);
  let he = /* @__PURE__ */ Z($r), me = /* @__PURE__ */ Z(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Xe = /* @__PURE__ */ Z(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), ge = /* @__PURE__ */ Z(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Re = /* @__PURE__ */ Z(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ce = /* @__PURE__ */ Z(null), we = /* @__PURE__ */ Z(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ve = /* @__PURE__ */ Z(null), it = /* @__PURE__ */ Z(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Se = /* @__PURE__ */ B(() => ({ w: e(z), h: e(D) })), ke = ($) => ({
    ...e(V)[$],
    x: e(V)[$].x + e(O),
    y: e(V)[$].y + e(L)
  });
  function Ue($) {
    e(de) < 0 || e(Jt) || ($.preventDefault(), !e(Re) && (lt(), ln(), We(P0($), { x: $.clientX, y: $.clientY })));
  }
  function We($, ze) {
    const qe = ke(e(de)), St = A0(qe, e(Oe) === e(ce) ? e(ge) : 0, devicePixelRatio);
    _(he, z0(e(he), $, ze, qe, e(Se), St)), e(Oe) === e(ce) && e(we).state === "failed" && performance.now() - be > mt && pi(X);
  }
  const ct = 300, rt = 300;
  let Tt = 1, Ie = null, Qe = !1, fe = 0, _e = 0, Te = 0, Be = !1, nt = !1, ot = /* @__PURE__ */ Z(
    !1
    // a double tap's change of size is seen to happen
  );
  const xt = I0({
    onpinch($, ze, qe, St) {
      if (e(Jt) || e(me) > 1.01) return;
      if (e(de) >= 0) {
        const cn = ke(e(de)), In = Ie && {
          x: cn.x + cn.w / 2 + e(he).x + Ie.x * cn.w * e(he).scale,
          y: cn.y + cn.h / 2 + e(he).y + Ie.y * cn.h * e(he).scale
        };
        We($, In ?? ze), _(he, so(e(he), qe, St, cn, e(Se)));
        return;
      }
      if (Tt *= $, Tt < 1.06) return;
      const Nt = ut(ze), qt = ke(Nt);
      Ie = {
        x: (ze.x - qt.x) / qt.w - 0.5,
        y: (ze.y - qt.y) / qt.h - 0.5
      }, ht(Nt, !1);
    },
    onpan($, ze) {
      e(de) >= 0 && e(me) <= 1.01 && _(he, so(e(he), $, ze, ke(e(de)), e(Se)));
    },
    onthrow($, ze) {
      if (e(de) < 0 || e(he).scale <= 1 || Ae()) return;
      let qe = performance.now();
      const St = (Nt) => {
        const qt = Math.min(Math.max(Nt - qe, 0), 32);
        if (qe = Nt, Te = 0, e(de) < 0 || e(Jt)) return;
        const cn = e(he);
        if (_(he, so(e(he), $ * qt, ze * qt, ke(e(de)), e(Se))), qt && e(
          he
          // at its edge
        ).x === cn.x && e(he).y === cn.y) return;
        const In = Math.exp(-qt / rt);
        [$, ze] = [$ * In, ze * In], Math.hypot($, ze) > 0.03 && (Te = requestAnimationFrame(St));
      };
      Te = requestAnimationFrame(St);
    },
    ontap($, ze) {
      if (Qe) return fn();
      !ze || e(de) < 0 || e(Jt) || e(me) > 1.01 || (fe = performance.now() + ct, lt(), _(ot, !Ae()), e(he).scale > 1 ? _(he, $r) : We(R0, $));
    }
  });
  function ne() {
    cancelAnimationFrame(Te), Te = 0, clearTimeout(_e);
  }
  function re($) {
    $.target.closest(".lane, .actions, .tools") || (Be = Te !== 0, ne(), _(ot, !1), Tt = 1, Ie = null, Qe = !$.target.closest(".frame"), xt.down($));
  }
  function Ce($) {
    if ($.pointerType !== "touch") return He();
    xt.up($), (xt.moved() || Be) && (fe = performance.now() + ct);
  }
  function De($, ze) {
    performance.now() < fe || ($ !== e(H) ? ht($, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(_e), _e = setTimeout(() => e(H) >= 0 && !e(Jt) && Ze(), ct)) : Ze());
  }
  function gt($) {
    e(he).scale <= 1 || _(Re, { x: $.clientX, y: $.clientY, gone: !1 }, !0);
  }
  function yt($) {
    if (!e(Re)) return;
    const [ze, qe] = [$.clientX - e(Re).x, $.clientY - e(Re).y];
    !e(Re).gone && Math.hypot(ze, qe) < 4 || (_(he, so(e(he), ze, qe, ke(e(de)), e(Se))), _(Re, { x: $.clientX, y: $.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(Re)?.gone) {
      const $ = (ze) => ze.stopPropagation();
      window.addEventListener("click", $, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", $, { capture: !0 }));
    }
    _(Re, null);
  }
  const Oe = /* @__PURE__ */ B(() => r()[e(de)]?.id);
  Pt(() => {
    e(Oe), _(he, $r), _(Re, null), _(ot, !1), ne(), _n(() => e(we).state) === "loading" && _(ce, null);
  });
  function ut({ x: $, y: ze }) {
    const qe = (St) => {
      const Nt = ke(St);
      return Math.hypot(Nt.x + Nt.w / 2 - $, Nt.y + Nt.h / 2 - ze);
    };
    return r().reduce((St, Nt, qt) => qe(qt) < qe(St) ? qt : St, 0);
  }
  const pt = () => !yn || i0(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), kt = /* @__PURE__ */ B(() => {
    const $ = e(he).scale * e(me);
    if (e(Jt) || $ <= 1.01 && (e(de) < 0 || !pt())) return null;
    const { x: ze, y: qe } = e(Xe), St = window.visualViewport, Nt = e(de) < 0 ? ut({ x: ze + St.width / 2, y: qe + St.height / 2 }) : e(de);
    return e(V)[Nt] && $h(Math.max(e(V)[Nt].w, e(V)[Nt].h) * devicePixelRatio * $) ? r()[Nt].id : null;
  });
  Pt(() => {
    const $ = e(kt) ?? (e(de) >= 0 && !e(Jt) && pt() ? e(Oe) : null);
    if (!$) return;
    const ze = setTimeout(() => _(ce, $, !0), e(kt) ? ye : Ee);
    return () => clearTimeout(ze);
  }), Pt(() => {
    e(kt) && _(it, e(kt), !0);
  });
  const mt = 1e3;
  let X = /* @__PURE__ */ Z(0), be = 0;
  function je() {
    be = performance.now(), _(we, { state: "failed" });
  }
  Pt(() => {
    e(X);
    const $ = e(ce), ze = _n(() => r().find((Nt) => Nt.id === $)?.s);
    if (_(ge, 0), _(we, { state: null }), !ze) return;
    const qe = new AbortController();
    let St = null;
    return _(we, { state: "loading", share: null }), s0(ev(ze), (Nt) => !qe.signal.aborted && _(we, { state: "loading", share: Nt }), qe.signal).then((Nt) => {
      qe.signal.aborted || (Nt ? _(Ve, St = URL.createObjectURL(Nt), !0) : _(we, { state: "most" }));
    }).catch(() => qe.signal.aborted || je()), () => {
      qe.abort(), _(Ve, null), St && URL.revokeObjectURL(St);
    };
  }), bn(() => {
    const $ = window.visualViewport, ze = () => {
      e(me) !== $.scale && ln(), _(me, $.scale, !0), _(Xe, { x: $.offsetLeft, y: $.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) $.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) $.removeEventListener(qe, ze);
    };
  });
  function $e($, ze, qe) {
    const St = $.id === s() || qe === e(H) ? o() : l().get($.id);
    return St ? Rc(
      {
        x: St.left - e(O),
        y: St.top - e(wt) - e(L),
        w: St.width,
        h: St.height
      },
      ze
    ) : null;
  }
  let bt = window.scrollY, wt = /* @__PURE__ */ Z(0);
  Pt(() => {
    o(), bt = window.scrollY;
  });
  let dt = /* @__PURE__ */ Z(null);
  const At = /* @__PURE__ */ B(() => e(W)?.id);
  Pt(() => {
    const $ = e(At);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const St = await i()($);
        ze && _(dt, St, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Le = 220, ve = 110, Ae = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ke = /* @__PURE__ */ Z(null), Ne = null, ft = 0;
  const Et = ($) => e(q)?.querySelectorAll(".frame")[$];
  function lt() {
    Ne?.cancel(), Ne = null, _(Ke, null);
  }
  async function st($, ze) {
    const qe = e(q).querySelector(".frames").getBoundingClientRect(), St = Et($).getBoundingClientRect();
    if (lt(), _(Me, ze, !0), Ae() || (_(Ke, r()[$].id, !0), await Nr(), !e(
      q
      // closed meanwhile
    ))) return;
    const Nt = {
      x: St.left - qe.left,
      y: St.top - qe.top,
      w: St.width,
      h: St.height
    }, qt = Et($)?.animate({ transform: [Rc(Nt, e(V)[$]) ?? "none", "none"] }, {
      duration: Le,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!qt) return lt();
    Ne = qt, qt.onfinish = () => Ne === qt && lt();
  }
  let Rt = !1;
  function ht($, ze) {
    e(Jt) || (Rt = ze, st($, { id: r()[$].id, at: $ }), e(q).focus({ preventScroll: !0 }));
  }
  async function Ze() {
    const $ = e(H);
    _(he, $r), await st($, null), Rt && e(q) && Et($)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function et($) {
    const ze = e(H) + $;
    ze < 0 || ze >= r().length || (lt(), _(Me, { id: r()[ze].id, at: ze }, !0));
  }
  Pt(() => {
    e(H), r().length < 2 && _(Me, null), Nr().then(() => {
      document.activeElement === document.body && e(q)?.focus({ preventScroll: !0 });
    });
  });
  const Lt = 1600;
  let Ut = /* @__PURE__ */ Z(!1), Ft = 0;
  function ln() {
    _(Ut, !1), clearTimeout(Ft), Ft = setTimeout(() => _(Ut, !0), Lt);
  }
  const un = 220;
  let Jt = /* @__PURE__ */ Z(!1), dn = 0;
  const Rn = 2400, fa = /* @__PURE__ */ B(() => e(we).state !== null && e(we).state !== "loading");
  let aa = /* @__PURE__ */ Z(!1);
  Pt(() => {
    if (!e(fa)) return;
    _(aa, !0);
    const $ = setTimeout(() => _(aa, !1), Rn);
    return () => {
      clearTimeout($), _(aa, !1);
    };
  });
  const xn = /* @__PURE__ */ B(() => e(we).state !== null && e(he).scale * e(me) > 1.01 && !e(Jt) && (e(de) < 0 || e(Oe) === e(ce)) && (!e(fa) || e(aa) || !e(Ut)));
  function fn() {
    e(Jt) || (lt(), _(he, $r), _(wt, window.scrollY - bt), _(Jt, !0), dn = setTimeout(R(), un));
  }
  function Pn($, ze = !1) {
    if (e(Jt)) return;
    if (e(H) < 0) {
      b()($, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - ft < ve || (ft = qe, et($));
  }
  function qa($) {
    const ze = [...e(q).querySelectorAll("button:not(:disabled)")].filter((Nt) => Nt.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), St = qe >= 0 || document.activeElement === e(q);
    ($.shiftKey ? qe > 0 : St && qe < ze.length - 1) || ($.preventDefault(), ze.at($.shiftKey ? -1 : 0)?.focus());
  }
  function sn($) {
    if (!($.altKey || $.ctrlKey || $.metaKey)) {
      if ($.key === "Tab") {
        qa($);
        return;
      }
      if ($.key === "Escape") {
        e(he).scale > 1 ? _(he, $r) : e(H) >= 0 && !e(Jt) ? Ze() : fn();
        return;
      }
      if (($.key === "Enter" || $.key === " ") && $.target === e(q)) {
        if ($.preventDefault(), $.repeat || !e(Y)) return;
        e(H) >= 0 ? Ze() : ht(Math.max(0, e(J)), !1);
        return;
      }
      $.key !== "ArrowLeft" && $.key !== "ArrowRight" || ($.preventDefault(), Pn($.key === "ArrowLeft" ? -1 : 1, $.repeat));
    }
  }
  function Vt($) {
    if (!($.button !== 0 || !e(q).contains($.target))) {
      if (nt = $.pointerType === "touch", nt) return re($);
      $.target.closest(".frame.near") && gt($), $.target.closest(".frame, .lane, .actions") || fn();
    }
  }
  bn(() => vo(fn)), Pt(() => e(H) >= 0 ? vo(() => !e(Jt) && Ze()) : void 0), bn(() => (e(q)?.focus(), ln(), () => {
    Ne?.cancel(), ne(), clearTimeout(Ft), clearTimeout(dn);
  }));
  var Zt = Q0();
  Ct("keydown", vn, sn), Ct("pointerdown", vn, Vt), Ct("pointermove", vn, ($) => (ln(), $.pointerType === "touch" ? xt.move($) : yt($))), Ct("pointerup", vn, Ce), Ct("pointercancel", vn, ($) => (xt.cancel($), He()));
  let Zn, Qn;
  var pn = f(Zt);
  let ra, nr;
  Mt(pn, 31, r, ($) => $.id, ($, ze, qe) => {
    var St = U0();
    let Nt, qt;
    var cn = f(St);
    {
      var In = (hn) => {
        var wn = B0(), Dn = f(wn);
        a(Dn, () => e(ze), () => e(V)[e(qe)], () => e(qe) === e(J)), N(() => ue(wn, "aria-label", e(qe) === e(H) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(J) ? ", the cover" : ""}`)), Q("click", wn, (or) => De(e(qe), or)), y(hn, wn);
      }, sr = (hn) => {
        var wn = H0(), Dn = f(wn);
        a(Dn, () => e(ze), () => e(V)[e(qe)], () => !0), y(hn, wn);
      };
      U(cn, (hn) => {
        e(Y) ? hn(In) : hn(sr, -1);
      });
    }
    var Xr = v(cn, 2);
    {
      var la = (hn) => {
        var wn = Y0();
        let Dn;
        var or = f(wn);
        {
          var Vr = (xa) => {
            var w = q0(), T = f(w);
            Al(T), y(xa, w);
          }, Ys = (xa) => {
            var w = W0(), T = f(w);
            Al(T), Q("click", w, () => d()("cover", e(ze))), y(xa, w);
          };
          U(or, (xa) => {
            e(qe) === e(J) ? xa(Vr) : xa(Ys, -1);
          });
        }
        var Mr = v(or, 2);
        N(() => Dn = Ge(wn, 1, "tools svelte-5g1i2z", null, Dn, {
          small: e(V)[e(qe)].w < 264,
          tiny: e(V)[e(qe)].w < 130
        })), Q("click", Mr, () => d()("remove", e(ze))), y(hn, wn);
      };
      U(Xr, (hn) => {
        e(Y) && u() && hn(la);
      });
    }
    N(
      (hn, wn) => {
        Nt = Ge(St, 1, "frame svelte-5g1i2z", null, Nt, hn), qt = Yt(St, "", qt, wn);
      },
      [
        () => ({
          cover: e(qe) === e(J),
          large: e(qe) === e(H),
          top: e(ze).id === e(Ke),
          near: e(qe) === e(de) && e(he).scale > 1,
          eased: e(qe) === e(de) && e(ot),
          held: e(qe) === e(de) && e(Re) !== null,
          flies: e(qe) === e(J) || l().has(e(ze).id) || e(Jt) && e(qe) === e(H)
        }),
        () => ({
          left: `${e(V)[e(qe)].x ?? ""}px`,
          top: `${e(V)[e(qe)].y ?? ""}px`,
          width: `${e(V)[e(qe)].w ?? ""}px`,
          height: `${e(V)[e(qe)].h ?? ""}px`,
          "--flight": $e(e(ze), e(V)[e(qe)], e(qe)),
          scale: e(qe) === e(de) && e(he).scale > 1 ? e(he).scale : null,
          translate: e(qe) === e(de) && e(he).scale > 1 ? `${e(he).x}px ${e(he).y}px` : null
        })
      ]
    ), Ph(St, () => n0, () => ({ duration: e(H) >= 0 || Ae() ? 0 : 220 })), y($, St);
  });
  var Un = v(pn, 2);
  let Fe;
  var ha = f(Un);
  {
    var Fr = ($) => {
      var ze = K0(), qe = f(ze);
      N(() => I(qe, e(se))), y($, ze);
    };
    U(ha, ($) => {
      e(Y) && $(Fr);
    });
  }
  var jr = v(ha, 2), xr = f(jr), sa = v(jr, 2);
  {
    var Br = ($) => {
      var ze = G0(), qe = Je(ze);
      let St;
      var Nt = f(qe);
      Al(Nt);
      var qt = v(Nt, 1, !0), cn = v(qe, 2), In = f(cn);
      N(() => {
        St = Ge(qe, 1, "crown svelte-5g1i2z", null, St, { on: e(H) === e(J) }), ue(qe, "aria-disabled", e(H) === e(J)), I(qt, e(H) === e(J) ? "Cover" : "Make cover"), I(In, e(C) ? "Take out" : "Take out of stack");
      }), Q("click", qe, () => e(H) !== e(J) && d()("cover", e(W))), Q("click", cn, () => d()("remove", e(W))), y($, ze);
    }, kr = ($) => {
      var ze = X0(), qe = v(f(ze)), St = f(qe);
      N(
        (Nt) => {
          ze.disabled = !e(dt)?.day, I(St, Nt);
        },
        [() => e(dt)?.day ? _t(e(dt).count) : ""]
      ), Q("click", ze, () => c()(s())), y($, ze);
    };
    U(sa, ($) => {
      e(H) >= 0 && u() ? $(Br) : c() && $(kr, 1);
    });
  }
  var ar = v(sa, 2);
  {
    var vs = ($) => {
      var ze = V0();
      N(() => ue(ze, "title", e(Y) && e(H) < 0 ? "Show the cover in its folder" : null)), Q("click", ze, () => p()(e(W))), y($, ze);
    };
    U(ar, ($) => {
      p() && !(e(C) && e(H) >= 0) && $(vs);
    });
  }
  var Hr = v(ar, 2);
  {
    var qr = ($) => {
      var ze = J0(), qe = f(ze);
      N(() => I(qe, S() ? "Put back" : "Take out")), Q("click", ze, () => x()(e(W))), y($, ze);
    };
    U(Hr, ($) => {
      x() && (!e(Y) || e(H) >= 0) && $(qr);
    });
  }
  var rr = v(Hr, 2);
  {
    var Wr = ($) => {
      var ze = Z0(), qe = f(ze);
      N(() => I(qe, e(Y) ? "Reset stack" : "Put back in stack")), Q("click", ze, () => d()("reset")), y($, ze);
    }, Ws = /* @__PURE__ */ B(() => e(H) < 0 && u() && (e(Y) || w0(u())));
    U(rr, ($) => {
      e(Ws) && $(Wr);
    });
  }
  Tn(Un, ($) => An?.($));
  var Yr = v(Un, 2);
  g0(Yr, qh(() => e(we), {
    get shown() {
      return e(xn);
    },
    get corner() {
      return e(Xe);
    },
    get pinch() {
      return e(me);
    }
  }));
  var Wa = v(Yr, 2);
  let ya, Ur;
  var oa = f(Wa);
  Tn(oa, ($) => An?.($));
  var Sr = v(Wa, 2);
  let Kr, Gr;
  var Qt = f(Sr);
  Tn(Qt, ($) => An?.($));
  var Ca = v(Sr, 2);
  let Vn;
  var Ya = f(Ca);
  Tn(Ya, ($) => An?.($)), Yn(Zt, ($) => _(q, $), () => e(q)), N(
    ($) => {
      Zn = Ge(Zt, 1, "glass pane svelte-5g1i2z", null, Zn, {
        resting: e(Ut),
        leaving: e(Jt),
        still: h(),
        fixing: m()
      }), ue(Zt, "aria-label", e(K)), Qn = Yt(Zt, "", Qn, {
        "--leave": "220ms",
        "touch-action": e(me) > 1.01 ? "auto" : "none"
      }), ra = Ge(pn, 1, "frames svelte-5g1i2z", null, ra, { one: e(H) >= 0, moving: e(Ke) !== null }), nr = Yt(pn, "", nr, { inset: `${e(L) ?? ""}px ${e(O) ?? ""}px 84px` }), Fe = Ge(Un, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(C) }), I(xr, $), ya = Ge(Wa, 1, "lane svelte-5g1i2z", null, ya, { narrow: e(C) }), Ur = Yt(Wa, "", Ur, {
        width: "44px",
        left: `${(e(C) ? e(O) : (e(O) - E) / 2) ?? ""}px`
      }), ue(oa, "title", `${e(H) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(oa, "aria-label", e(H) >= 0 ? "Previous in this stack" : "Previous"), oa.disabled = e(H) >= 0 ? e(H) === 0 : !g(), Kr = Ge(Sr, 1, "lane svelte-5g1i2z", null, Kr, { narrow: e(C) }), Gr = Yt(Sr, "", Gr, {
        width: "44px",
        right: `${(e(C) ? e(O) : (e(O) - E) / 2) ?? ""}px`
      }), ue(Qt, "title", `${e(H) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(Qt, "aria-label", e(H) >= 0 ? "Next in this stack" : "Next"), Qt.disabled = e(H) >= 0 ? e(H) === r().length - 1 : !k(), Vn = Yt(Ca, "", Vn, {
        width: "44px",
        right: `${(e(C) ? e(O) : (e(O) - E) / 2) ?? ""}px`
      }), ue(Ya, "title", e(H) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(dt)?.day ? pr(e(dt).day, e(C) ? "short" : "long") : ""
    ]
  ), Ct("wheel", Zt, Ue), Q("click", oa, () => Pn(-1)), Q("click", Qt, () => Pn(1)), Q("click", Ya, fn), Ir(Zt, "clientWidth", ($) => _(z, $)), Ir(Zt, "clientHeight", ($) => _(D, $)), y(n, Zt), Dt();
}
jt(["click"]);
var e_ = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), t_ = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), n_ = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), a_ = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function r_(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z(!1), s = /* @__PURE__ */ Z(null);
  async function o() {
    _(r, !0), _(s, null);
    try {
      _(a, await Kt.probe(), !0);
    } catch (h) {
      _(s, String(h), !0);
    } finally {
      _(r, !1);
    }
  }
  var l = a_(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var g = e_(), k = f(g);
      N(() => I(k, e(s))), y(h, g);
    }, m = (h) => {
      var g = ua(), k = Je(g);
      {
        var b = (x) => {
          var S = t_(), R = f(S);
          N(
            (z) => I(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(x, S);
        }, p = (x) => {
          var S = n_(), R = f(S), z = f(R), D = v(R, 2), A = f(D);
          N(
            (E) => {
              I(z, E), I(A, e(a).command);
            },
            [() => _t(e(a).worklist)]
          ), y(x, S);
        };
        U(k, (x) => {
          e(a).worklist === 0 ? x(b) : x(p, -1);
        });
      }
      y(h, g);
    };
    U(u, (h) => {
      e(s) ? h(d) : e(a) && h(m, 1);
    });
  }
  N(() => {
    i.disabled = e(r), I(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), Q("click", i, o), y(n, l), Dt();
}
jt(["click"]);
var s_ = /* @__PURE__ */ M("<button> </button>"), o_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), l_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), i_ = /* @__PURE__ */ Xn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), c_ = /* @__PURE__ */ Xn('<path d="m4 4 8 8M12 4l-8 8"></path>'), u_ = /* @__PURE__ */ Xn('<circle cx="8" cy="8"></circle>'), d_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), f_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), h_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), v_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function g_(n, t) {
  It(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(!1), o = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null);
  const c = /* @__PURE__ */ B(() => e(r)?.state === "running"), u = /* @__PURE__ */ B(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ B(() => e(r)?.steps.find((W) => W.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function m() {
    try {
      const W = await Kt.rebuildStatus();
      _(r, W, !0), _(o, null), W.state === "done" && W.started_at !== e(i) && (_(i, W.started_at, !0), t.oncomplete?.());
    } catch (W) {
      _(o, String(W), !0);
    }
  }
  bn(() => {
    m();
  }), Pt(() => {
    if (!e(c)) return;
    const W = setInterval(m, 700);
    return () => clearInterval(W);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Kt.rebuild(), !0);
    } catch (W) {
      _(o, String(W), !0);
    }
  }
  var g = v_(), k = Je(g), b = f(k), p = f(b), x = v(b, 2);
  {
    var S = (W) => {
      var ye = s_();
      let Ee;
      var de = f(ye);
      N(() => {
        Ee = Ge(ye, 1, "link svelte-1xjbga", null, Ee, { bad: e(r).state === "failed" }), I(de, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), Q("click", ye, () => _(s, !0)), y(W, ye);
    };
    U(x, (W) => {
      e(r) && e(r).state !== "idle" && W(S);
    });
  }
  var R = v(k, 2), z = f(R), D = f(z), A = f(D), E = v(D, 2);
  {
    var C = (W) => {
      var ye = o_(), Ee = f(ye);
      N(() => I(Ee, e(o))), y(W, ye);
    };
    U(E, (W) => {
      e(o) && W(C);
    });
  }
  var L = v(E, 2), O = f(L);
  {
    var Y = (W) => {
      var ye = gn();
      N(() => I(ye, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(W, ye);
    }, K = (W) => {
      var ye = gn("The grid now matches your rules.");
      y(W, ye);
    }, J = (W) => {
      var ye = gn("This can take a few minutes. You can close this and it carries on.");
      y(W, ye);
    };
    U(O, (W) => {
      e(r)?.state === "failed" ? W(Y) : e(r)?.state === "done" ? W(K, 1) : e(c) && W(J, 2);
    });
  }
  var q = v(L, 2);
  {
    var oe = (W) => {
      var ye = l_(), Ee = f(ye);
      N(() => I(Ee, e(r).error)), y(W, ye);
    };
    U(q, (W) => {
      e(r)?.state === "failed" && W(oe);
    });
  }
  var G = v(q, 2);
  Mt(G, 21, () => e(r)?.steps ?? [], Ia, (W, ye) => {
    var Ee = f_(), de = f(Ee), he = f(de), me = f(he);
    {
      var Xe = (ct) => {
        var rt = i_();
        y(ct, rt);
      }, ge = (ct) => {
        var rt = c_();
        y(ct, rt);
      }, Re = (ct) => {
        var rt = u_();
        N(() => ue(rt, "r", e(ye).state === "running" ? 4 : 2)), y(ct, rt);
      };
      U(me, (ct) => {
        e(ye).state === "done" ? ct(Xe) : e(ye).state === "failed" ? ct(ge, 1) : ct(Re, -1);
      });
    }
    var ce = v(de, 2), we = f(ce), Ve = v(we), it = f(Ve), Se = v(ce, 2), ke = f(Se), Ue = v(Se, 2);
    {
      var We = (ct) => {
        var rt = d_(), Tt = v(f(rt), 2), Ie = f(Tt);
        N(
          (Qe) => {
            rt.open = e(ye).state === "failed", I(Ie, Qe);
          },
          [() => e(ye).log.join(`
`)]
        ), y(ct, rt);
      };
      U(Ue, (ct) => {
        e(ye).log.length && ct(We);
      });
    }
    N(() => {
      Ge(Ee, 1, rl(e(ye).state), "svelte-1xjbga"), I(we, a[e(ye).name] ?? e(ye).name), I(it, `, ${e(ye).state ?? ""}`), I(ke, e(ye).seconds === null ? "" : e(ye).seconds + " s");
    }), y(W, Ee);
  });
  var te = v(G, 2);
  {
    var le = (W) => {
      var ye = h_(), Ee = v(f(ye), 6), de = f(Ee);
      N(() => I(de, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(W, ye);
    };
    U(te, (W) => {
      e(u) && W(le);
    });
  }
  var Me = v(te, 2), H = f(Me), V = f(H), se = v(H, 2);
  fi(se), Yn(R, (W) => _(l, W), () => e(l)), N(() => {
    b.disabled = e(c), I(p, e(c) ? "Applying…" : "Apply to grid"), I(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), I(V, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), Q("click", b, h), Ct("close", R, () => _(s, !1)), Q("click", R, (W) => W.target === e(l) && _(s, !1)), Q("click", se, () => _(s, !1)), y(n, g), Dt();
}
jt(["click"]);
var p_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), zc = /* @__PURE__ */ M("<option> </option>"), m_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), __ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function b_(n, t) {
  It(t, !0);
  let a = ae(t, "candidate", 3, null), r = ae(t, "saving", 3, !1), s = ae(t, "counts", 3, null), o = ae(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), m = /* @__PURE__ */ B(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ B(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ B(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ B(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, D = Jn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const A = `${_t(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${D})`;
    return z > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function b(z, D) {
    const A = { ...a(), [z]: D };
    if (z === "column") {
      const E = i[D] ?? ["="];
      E.includes(A.op) || (A.op = E[0]), A.value = d.has(D) ? 0 : "";
    }
    z === "op" && D === "is null" && (A.value = null), z === "value" && d.has(A.column) && (A.value = Number(D) || 0), t.onedit(A);
  }
  var p = ua(), x = Je(p);
  {
    var S = (z) => {
      var D = p_(), A = f(D), E = f(A), C = v(A, 2);
      N((L) => I(E, `Showing ${L ?? ""}.`), [() => Go(a()).toLowerCase()]), Q("click", C, function(...L) {
        t.onclear?.apply(this, L);
      }), y(z, D);
    }, R = (z) => {
      var D = __(), A = f(D), E = f(A), C = f(E);
      C.value = C.__value = "exclude";
      var L = v(C);
      L.value = L.__value = "include";
      var O;
      Mo(E);
      var Y = v(E, 2);
      Mt(Y, 21, () => l, Ia, (ge, Re) => {
        var ce = zc(), we = f(ce), Ve = {};
        N(() => {
          I(we, c[e(Re)]), Ve !== (Ve = e(Re)) && (ce.value = (ce.__value = e(Re)) ?? "");
        }), y(ge, ce);
      });
      var K;
      Mo(Y);
      var J = v(Y, 2);
      Mt(J, 21, () => e(m), Ia, (ge, Re) => {
        var ce = zc(), we = f(ce), Ve = {};
        N(() => {
          I(we, u[e(Re)]), Ve !== (Ve = e(Re)) && (ce.value = (ce.__value = e(Re)) ?? "");
        }), y(ge, ce);
      });
      var q;
      Mo(J);
      var oe = v(J, 2);
      {
        var G = (ge) => {
          var Re = m_();
          N(() => hr(Re, a().value ?? "")), Q("input", Re, (ce) => b("value", ce.currentTarget.value)), y(ge, Re);
        };
        U(oe, (ge) => {
          e(h) && ge(G);
        });
      }
      var te = v(oe, 2), le = f(te);
      le.value = le.__value = "end";
      var Me = v(le);
      Me.value = Me.__value = "0";
      var H;
      Mo(te);
      var V = v(A, 2), se = f(V), W = f(se), ye = f(W), Ee = v(W, 2), de = f(Ee), he = v(se, 2), me = f(he), Xe = v(he, 2);
      N(
        (ge, Re, ce) => {
          O !== (O = a().decision ?? "exclude") && (E.value = (E.__value = a().decision ?? "exclude") ?? "", no(E, a().decision ?? "exclude")), K !== (K = a().column) && (Y.value = (Y.__value = a().column) ?? "", no(Y, a().column)), q !== (q = a().op) && (J.value = (J.__value = a().op) ?? "", no(J, a().op)), H !== (H = ge) && (te.value = (te.__value = ge) ?? "", no(te, ge)), I(ye, e(k)), ue(Ee, "title", Re), I(de, ce), he.disabled = r(), I(me, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => cp(a()),
          () => Go(a())
        ]
      ), Q("change", E, (ge) => b("decision", ge.currentTarget.value)), Q("change", Y, (ge) => b("column", ge.currentTarget.value)), Q("change", J, (ge) => b("op", ge.currentTarget.value)), Q("change", te, (ge) => b("at", ge.currentTarget.value)), Q("click", he, function(...ge) {
        t.onconfirm?.apply(this, ge);
      }), Q("click", Xe, function(...ge) {
        t.onclear?.apply(this, ge);
      }), y(z, D);
    };
    U(x, (z) => {
      a() && t.screen.rule === !1 ? z(S) : a() && z(R, 1);
    });
  }
  y(n, p), Dt();
}
jt(["click", "change", "input"]);
var w_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), y_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), x_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), k_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function S_(n, t) {
  It(t, !0);
  let a = ae(t, "rules", 19, () => []), r = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var o = k_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var p = w_(), x = f(p);
      N(() => I(x, a().length)), y(b, p);
    };
    U(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), m = v(u, 2), h = f(m);
  Mt(h, 19, a, (b) => b.id, (b, p, x) => {
    var S = y_(), R = f(S), z = f(R), D = v(R, 2), A = f(D), E = v(D, 2);
    let C;
    var L = f(E), O = v(E, 2), Y = f(O), K = v(O, 2), J = f(K), q = v(J, 2), oe = v(q, 2);
    N(
      (G, te, le) => {
        I(z, e(x) + 1), ue(D, "title", e(p).predicate), I(A, G), C = Ge(E, 1, "dec svelte-aof9c2", null, C, { exclude: e(p).decision === "exclude" }), I(L, e(p).decision === "exclude" ? "Exclude" : "Keep"), I(Y, `${te ?? ""} files · ${le ?? ""}`), J.disabled = s() || e(x) === 0, ue(J, "aria-label", `Move rule ${e(x) + 1} up`), q.disabled = s() || e(x) === a().length - 1, ue(q, "aria-label", `Move rule ${e(x) + 1} down`), oe.disabled = s(), ue(oe, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => Go(e(p).term),
        () => _t(e(p).paths),
        () => Jn(e(p).bytes)
      ]
    ), Q("click", J, () => t.onmove(e(p), e(x) - 1)), Q("click", q, () => t.onmove(e(p), e(x) + 1)), Q("click", oe, () => t.ondelete(e(p))), y(b, S);
  });
  var g = v(h, 2);
  {
    var k = (b) => {
      var p = x_(), x = v(f(p), 6), S = f(x);
      N((R, z) => I(S, `${R ?? ""} files · ${z ?? ""}`), [
        () => _t(r().paths),
        () => Jn(r().bytes)
      ]), y(b, p);
    };
    U(g, (b) => {
      r() && b(k);
    });
  }
  N(() => I(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Dt();
}
jt(["click"]);
function Jo(n) {
  return n.k ?? n.s;
}
function _s(n) {
  const t = n.m ?? [n];
  return {
    key: Jo(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function M_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || E_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function E_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Oc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Rl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function T_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function A_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${qd(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function qd(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function R_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return A_(n) + `
` + a;
}
function P_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => qn(n[u.from]) !== qn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, m, h, g = null, k = !1, b = qs) {
      (!(d === r && m === s && g === o && k === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = m, o = g, l = k, i = b), n = u, !(r <= 0) && (a = Io(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Kn(t, u, u);
      if (!d) return;
      const m = t[d[0]];
      return c(m) ? null : Dr(n, m.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[Wd(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Kn(t, u, u);
      if (!d) return -1;
      const m = t[d[0]];
      return (m.top < u ? t[d[0] + 1] ?? m : m).from;
    },
    step: (u, d, m, h) => z_({ rows: t, items: n, width: r, look: s }, u, d, m, h)
  };
}
function Wd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function z_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Wd(n, s);
  let m;
  if (o === "ArrowUp") m = d - 1;
  else if (o === "ArrowDown") m = d + 1;
  else if (o === "PageUp") m = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") m = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const h = mr(n[d], t, a, r)[s - n[d].from], g = i ?? h.x + h.w / 2;
  if (m < 0 || m >= n.length) return { at: s, goal: g };
  const k = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: mr(n[m], t, a, r).reduce(
    (x, S) => k(S) < k(x) ? S : x
  ).index, goal: g };
  function p(x) {
    return Kn(n, x, x)[0];
  }
}
function O_(n, t, a, r = null) {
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
  const m = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const p = { year: b.year, y: g, tall: u + (b === m ? 12 * c : 0), slots: Array(12).fill(null) }, x = b === m ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const R = Number(S.day.slice(5, 7)) - 1, z = l ? 11 - R : R;
      p.slots[z] = { ...S, y: g + c + z * x, tall: x };
    }
    return g += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function Pl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var C_ = /* @__PURE__ */ M("<b> </b>"), L_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), N_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function I_(n, t) {
  It(t, !0);
  let a = ae(t, "months", 19, () => []), r = ae(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ Z(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ Z(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ Z(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Z(
    null
    // the year that is open
  );
  const m = /* @__PURE__ */ B(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ B(() => O_(a(), e(m), e(l), e(d))), g = /* @__PURE__ */ B(() => e(h).rungs), k = /* @__PURE__ */ B(() => e(i) === null || !e(g).length ? null : Pl(e(h), e(i))), b = /* @__PURE__ */ B(() => {
    const Y = Array.from({ length: 12 }, (K, J) => lv(`2001-${String(J + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? Y.reverse() : Y;
  });
  Pt(() => {
    const Y = e(o)?.slice(0, 4);
    if (e(c) || !Y) return;
    const K = setTimeout(() => _(d, Y, !0), s);
    return () => clearTimeout(K);
  });
  let p = null;
  Pt(() => {
    r() || !a().length || (p = null, _n(S));
  });
  function x({ day: Y, top: K }) {
    window.scrollTo(0, K), p = { day: Y, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const Y = p ? p.day : t.dayAt(window.scrollY);
    Y !== void 0 && Y?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, Y, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (Y) => Math.max(0, Math.min(e(l), Y.clientY - Y.currentTarget.getBoundingClientRect().top));
  function z(Y) {
    Y.button !== 0 || !e(g).length || (Y.preventDefault(), Y.currentTarget.setPointerCapture(Y.pointerId), _(c, !0), _(i, R(Y), !0), x(Pl(e(h), e(i))));
  }
  function D(Y) {
    const K = e(i);
    _(i, R(Y), !0), e(c) && e(i) !== K && x(Pl(e(h), e(i)));
  }
  function A(Y) {
    _(c, !1), _(i, null), Y.pointerType !== "mouse" && _(u, !1);
  }
  function E() {
    e(c) || (_(u, !1), _(i, null));
  }
  var C = N_();
  let L, O;
  Mt(C, 21, () => a().length > 1 ? e(g) : [], (Y) => Y.year, (Y, K) => {
    const J = /* @__PURE__ */ B(() => e(o)?.startsWith(e(K).year));
    var q = L_();
    let oe, G;
    var te = f(q);
    let le;
    var Me = f(te), H = v(te, 2);
    Mt(H, 17, () => e(K).slots, Ia, (V, se, W) => {
      var ye = C_();
      let Ee;
      Yt(ye, "", {}, { "--slot": W + 1 });
      var de = f(ye);
      N(
        (he) => {
          Ee = Ge(ye, 1, "svelte-13u5rpl", null, Ee, he), I(de, e(se) ? e(b)[W] : "");
        },
        [
          () => ({
            none: !e(se),
            here: e(J) && e(se)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(se) && e(se).day === e(k)?.day
          })
        ]
      ), y(V, ye);
    }), N(
      (V, se) => {
        oe = Ge(q, 1, "rung svelte-13u5rpl", null, oe, { open: e(h).named && e(K).year === e(d) }), G = Yt(q, "", G, { "--y": `${e(K).y ?? ""}px` }), le = Ge(te, 1, "svelte-13u5rpl", null, le, V), I(Me, se);
      },
      [
        () => ({
          here: e(J),
          aim: e(k)?.day.startsWith(e(K).year)
        }),
        () => e(K).year.slice(2)
      ]
    ), y(Y, q);
  }), N(() => {
    L = Ge(C, 1, "edge svelte-13u5rpl", null, L, { using: e(u) }), ue(C, "hidden", r()), O = Yt(C, "", O, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ct("pointerenter", C, () => _(u, !0)), Q("pointerdown", C, z), Q("pointermove", C, D), Q("pointerup", C, A), Ct("pointercancel", C, A), Ct("pointerleave", C, E), Ir(C, "clientHeight", (Y) => _(l, Y)), y(n, C), Dt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, D_ = rs * rs / 2, cr = 32, Cc = 24, Lc = 8, F_ = 3, j_ = 15e3, B_ = 2, H_ = 4, q_ = 80;
function W_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let m = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, p = 0, x = 0, S = 0, R = !1, z = !1;
  function D(K) {
    if (!z) {
      m = K.slice(0, cr * (R ? s.length : Cc)), h = new Set(m);
      for (let J = m.length - 1; J >= 0; J--) {
        const q = o.get(m[J]);
        q !== void 0 && (o.delete(m[J]), o.set(m[J], q));
      }
      A();
    }
  }
  function A() {
    const K = performance.now();
    for (; !z && x < F_ && u.length < Lc * 2; ) {
      const J = [];
      for (const q of m)
        if (!(o.has(q) || i.has(q) || K - (c.get(q) ?? -1 / 0) < j_) && J.push(q) === Lc)
          break;
      if (!J.length) return;
      for (const q of J) i.add(q);
      E(J);
    }
  }
  async function E(K) {
    x++;
    try {
      const J = await fetch("/g?l=" + K.join("."));
      if (!J.ok) throw new Error(String(J.status));
      const q = new Uint8Array(await J.arrayBuffer());
      let oe = K.length;
      K.forEach((G, te) => {
        if (q[te] !== 1) {
          c.set(G, performance.now()), i.delete(G);
          return;
        }
        u.push({ hash: G, data: q.subarray(oe, oe += D_) });
      });
    } catch {
      for (const J of K)
        c.set(J, performance.now()), i.delete(J);
    }
    x--, !z && (u.length && !S && (S = requestAnimationFrame(O)), A());
  }
  function C() {
    for (; !R; ) L();
    if (l.length) return l.pop();
    for (const [K, J] of o)
      if (!(h.has(K) || g.has(K)))
        return o.delete(K), J;
    return null;
  }
  function L() {
    const K = n.createTexture();
    if (n.bindTexture(r, K), n.texStorage3D(r, 1, t, rs, rs, cr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(K), R = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const J = s.push(K) * cr - cr;
    for (let q = cr - 1; q >= 0; q--) l.push(J + q);
    R = s.length === Cc;
  }
  function O() {
    if (S = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const K = performance.now() + 2;
    for (; u.length && d.length < H_ && performance.now() < K; ) {
      for (let J = 0; J < B_ && u.length; ) {
        const { hash: q, data: oe } = u.shift();
        if (i.delete(q), !h.has(q)) continue;
        const G = C();
        if (G === null) {
          c.set(q, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(G / cr)]), n.compressedTexSubImage3D(r, 0, 0, 0, G % cr, rs, rs, 1, t, oe), o.set(q, G), k.add(q), J++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(O)), k.size && !p && (p = setTimeout(Y, Math.max(0, b + q_ - performance.now()))), A();
  }
  function Y() {
    p = 0, b = performance.now();
    const K = k;
    k = /* @__PURE__ */ new Set(), a(K);
  }
  return {
    SIDE: rs,
    want: D,
    /** Where a photograph's is, or null. */
    find(K) {
      const J = o.get(K);
      return J === void 0 ? null : { texture: s[Math.floor(J / cr)], layer: J % cr };
    },
    /** These stay where they are until something else is pinned. */
    pin(K) {
      g = K;
    },
    stop() {
      z = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Ar = 256, Nc = Ar * Ar / 2, Y_ = 0.9, bs = 256, U_ = 128, K_ = 64, Ic = 2, G_ = 2, X_ = 5e3, V_ = 8, J_ = 16, Z_ = 4, Q_ = 5, Dc = 1, Fc = [4, 4, 4, 4, 3, 2], zl = 21, Bi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, $_ = 12, eb = `#version 300 es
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
}`, tb = `#version 300 es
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
function si(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function jc(n, t, { x: a, y: r, w: s, h: o }) {
  return Ni(n, t, s, o).map(({ rest: l }) => {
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
const oi = (n) => n > Ar * Y_;
function nb(n, t, a, r, s) {
  const o = s ? a - t * (1 + Dc) : t * Dc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function ab(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, eb], [n.FRAGMENT_SHADER, tb]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function rb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? ab(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = [];
  let g = 0, k = !1, b = !1;
  r.useProgram(o);
  const p = (Ie) => r.getUniformLocation(o, Ie), x = p("size"), S = p("from"), R = p("to"), z = p("turn"), D = p("spread"), A = p("side"), E = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, E);
  for (const Ie of Fc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const C = W_(r, l, (Ie) => {
    for (const Qe of Ie) me.has(Qe) && (ge = !0);
    ge && t.arrived();
  }), L = [];
  let O = 0, Y = !1, K = 0, J = 0;
  function q() {
    for (; !b && !k && !Y && O < Ic && O + L.length < Ic + G_; ) {
      const Ie = t.next(K_);
      if (!Ie.length) break;
      for (const Qe of Ie) d.add(Qe);
      G(Ie);
    }
    b || O || L.length || (m.size && !k && !J && K < V_ && (J = setTimeout(oe, X_ * 2 ** Math.min(K++, 4))), t.idle());
  }
  function oe() {
    clearTimeout(J), J = 0, Y = !1;
    for (const Ie of m) d.delete(Ie);
    m.clear(), q();
  }
  async function G(Ie) {
    O++;
    try {
      const Qe = await fetch("/g?s=" + Ie.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const fe = new Uint8Array(await Qe.arrayBuffer()), _e = Ie.filter((Te, Be) => fe[Be] === 1);
      _e.length && (L.push({ hashes: _e, data: fe.subarray(Ie.length) }), K = 0), Ie.forEach((Te, Be) => fe[Be] === 1 || m.add(Te));
    } catch {
      for (const Qe of Ie) m.add(Qe);
      Y = !0;
    }
    O--, !b && (L.length && Me(), q());
  }
  const te = [];
  let le = 0;
  function Me() {
    !le && !b && (le = requestAnimationFrame(H));
  }
  function H() {
    if (le = 0, b) return;
    for (; te.length && r.getSyncParameter(te[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(te.shift());
    const Ie = performance.now() + 2;
    let Qe = !1;
    for (; L.length && !k && te.length < Z_ && performance.now() < Ie; ) {
      const fe = L[0], _e = g % bs;
      if (_e === 0 && !V()) break;
      const Te = Math.min(J_, fe.hashes.length, bs - _e);
      r.bindTexture(i, h[Math.floor(g / bs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        _e,
        Ar,
        Ar,
        Te,
        l,
        fe.data.subarray(0, Te * Nc)
      );
      for (const Be of fe.hashes.splice(0, Te))
        u.set(Be, g++), he.has(Be) && (ge = !0);
      fe.data = fe.data.subarray(Te * Nc), fe.hashes.length || L.shift(), te.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    k && (L.length = 0), Qe && t.arrived(), L.length && Me(), q();
  }
  function V() {
    if (h.length >= U_)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Ar, Ar, bs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let se = 0, W = 0, ye = 0, Ee = 0, de = !0;
  const he = /* @__PURE__ */ new Set(), me = /* @__PURE__ */ new Set();
  let Xe = /* @__PURE__ */ new Set(), ge = !1, Re = "";
  function ce() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === Re && !de) return !1;
    Re = Ie;
    const { rim: Qe, ink: fe, drops: _e, shine: Te, dim: Be } = Bi[Re];
    return r.uniform1f(p("px"), Ee), r.uniform4fv(p("rim"), Qe), r.uniform3fv(p("shadow"), fe), r.uniform3fv(p("drops"), _e), r.uniform1f(p("shine"), Te), r.uniform1f(p("dim"), Be), !0;
  }
  function we(Ie, Qe, fe) {
    Qe === W && Ie === ye && fe === Ee || (W = Qe, ye = Ie, Ee = fe, a.width = Math.round(Ie * fe), a.height = Math.round(Qe * fe), a.style.width = Ie + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), de = !0);
  }
  function Ve({ rows: Ie, items: Qe, width: fe, look: _e, top: Te, upward: Be, vh: nt, whole: ot, between: xt }) {
    if (b || fe <= 0) return;
    const ne = window.devicePixelRatio || 1, re = Math.min(nt * Q_, Math.ceil(ot), Math.floor(c / ne));
    if (a.hidden = re <= 0, a.hidden) return;
    we(fe, re, ne), ce() && (de = !0);
    const Ce = nb(Te, nt, W, ot, Be), De = Te - se < nt * (Be ? 2 : 0.25) && se > 0 || se + W - Te - nt < nt * (Be ? 0.25 : 2) && se + W < ot;
    if (!de && (!De || Ce === se)) return;
    de = !1, se = Ce, a.style.transform = "translateY(" + se + "px)";
    const gt = [], yt = xt(se, se + W);
    for (let Oe = yt ? yt[0] : 0; yt && Oe <= yt[1]; Oe++) {
      const { top: ut, height: pt } = Ie[Oe];
      for (const { index: kt, x: mt, w: X, dy: be } of mr(Ie[Oe], Qe, fe, _e)) {
        const je = { x: mt, y: ut + be, w: X, h: pt - be };
        gt.push({ index: kt, a: je, b: je, fade: 0 });
      }
    }
    const He = it(gt, Qe, _e, se, se);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, E), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Se(He);
  }
  function it(Ie, Qe, fe, _e, Te) {
    const Be = Ee;
    he.clear(), me.clear(), Xe = /* @__PURE__ */ new Set(), ge = !1;
    const nt = [[], []];
    let ot = 0;
    const xt = (De, gt, yt, He, Oe, ut, pt) => {
      let kt = u.get(De.s);
      kt === void 0 && (he.add(De.s), kt = u.get(gt.s), De = gt);
      let mt = kt === void 0 ? null : h[Math.floor(kt / bs)], X = kt === void 0 ? -1 : kt % bs;
      const be = oi(Math.max(He.w, He.h, Oe.w, Oe.h) * Be);
      if (ut <= 0 && (be || kt === void 0)) {
        const Le = C.find(De.s);
        Le && ({ texture: mt, layer: X } = Le), be && (Le ? Xe : me).add(De.s);
      }
      const [je, $e] = si(De, He.w, He.h), [bt, wt] = He === Oe ? [je, $e] : si(De, Oe.w, Oe.h), dt = nt[pt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let At = dt.get(mt);
      At || dt.set(mt, At = []), At.push(
        He.x * Be,
        (He.y - _e) * Be,
        He.w * Be,
        He.h * Be,
        Oe.x * Be,
        (Oe.y - Te) * Be,
        Oe.w * Be,
        Oe.h * Be,
        je,
        $e,
        bt,
        wt,
        X,
        (ut < 0 ? 3 : 5) * Be,
        ut,
        pt,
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
        he.add(Oe.s);
        continue;
      }
      const pt = ro(fe, Oe);
      if (xt(Oe, Oe, ut, gt, yt, pt.length ? 0 : -1, He), !pt.length) continue;
      const kt = jc(fe, pt.length, gt), mt = gt === yt ? kt : jc(fe, pt.length, yt);
      pt.forEach((X, be) => xt(X, Oe, ut, kt[be], mt[be], be + 1, He));
    }
    for (const De of nt) De.reverse();
    const ne = new Float32Array(ot * zl);
    let re = 0;
    for (const De of nt.flat())
      for (const gt of De?.values() ?? [])
        ne.set(gt, re), re += gt.length;
    const Ce = nt.map(
      (De) => De.filter(Boolean).map(
        (gt) => [...gt].map(([yt, He]) => ({ texture: yt, floats: He.length }))
      )
    );
    return { data: ne, passes: Ce };
  }
  function Se({ passes: Ie }) {
    let Qe = 0;
    for (const fe of Ie)
      for (const _e of fe) {
        fe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, $_ * Ee), ke(Qe, _e.reduce((Te, { floats: Be }) => Te + Be, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, 0);
        for (const { texture: Te, floats: Be } of _e)
          r.bindTexture(i, Te), r.uniform1f(A, h.includes(Te) ? Ar : C.SIDE), ke(Qe, Be), Qe += Be;
      }
  }
  function ke(Ie, Qe) {
    let fe = Ie * 4;
    Fc.forEach((_e, Te) => {
      r.vertexAttribPointer(Te, _e, r.FLOAT, !1, zl * 4, fe), fe += _e * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / zl);
  }
  const Ue = r.createBuffer();
  let We = null;
  function ct(Ie, Qe, fe, { width: _e, top: Te, vh: Be }) {
    if (b) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, we(_e, Math.max(W, Be), nt), (Te < se || Te + Be > se + W) && (se = Te < se ? Te : Te + Be - W, a.style.transform = "translateY(" + se + "px)"), ce(), de = !0, r.bindBuffer(r.ARRAY_BUFFER, Ue), (We?.near !== Ie.near || ge) && (We = { near: Ie.near, set: it(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, We.set.data, r.STATIC_DRAW), C.pin(Xe)), r.uniform1f(S, (Qe[0] + Te - se) * nt), r.uniform1f(R, (Qe[1] + Te - se) * nt), r.uniform1f(z, fe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((se + W - Te - Be) * nt), a.width, Math.ceil(Be * nt) + 1), Se(We.set), r.disable(r.SCISSOR_TEST);
  }
  function rt() {
    We = null, C.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(z, 0), de = !0;
  }
  function Tt() {
    b = !0, clearTimeout(J), cancelAnimationFrame(le), L.length = 0, u.clear(), C.stop(), a.remove();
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
    want: C.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Xe.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      K = 0, Y ? oe() : q();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      de = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ge && (de = !0), ge;
    },
    destroy() {
      Tt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const zn = 8, es = 18, Tr = 5, Zo = 24, sb = 3, ob = 380, Bc = 50, lb = 16, Yd = (n, t, a) => n + (t - n) * a;
function Ol(n, t, a, r, s = () => 0) {
  return Ni(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = Yd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ps = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Hc = /* @__PURE__ */ new Map();
function ib(n, t) {
  const a = `${n} ${t}`;
  let r = Hc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Bi[n];
  r = document.createElement("canvas"), r.width = Math.round((Zo * 2 + 1) * t), r.height = Math.round((zn * 2 + es + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(zn - u, zn - u, Zo * 2 + 1 - (zn - u) * 2, 200, Tr + u);
  };
  c(0), i.fillStyle = Ps(o);
  for (const [u, d, m] of [l.slice(3), l.slice(0, 3)])
    m && (i.shadowColor = Ps(o, m), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ps(s, s[3]), i.fill(), Hc.set(a, r), r;
}
function cb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let h = 0;
  function g(A) {
    A && u.add(A), h ||= requestAnimationFrame((E) => {
      h = 0;
      for (const O of d) O.draw(E);
      const C = performance.now() + sb, L = [...u].map((O) => ({ one: O, near: a(O.el) }));
      L.sort((O, Y) => Number(Y.near) - Number(O.near));
      for (const { one: O, near: Y } of L) {
        if (!Y && performance.now() > C) break;
        u.delete(O), O.draw(E);
      }
      (u.size || d.size) && g();
    });
  }
  function k(A, E) {
    s.set(A, E), s.size > r && s.delete(s.keys().next().value);
  }
  function b(A) {
    const E = o.get(A);
    o.delete(A);
    for (const C of E ?? []) C.came(A);
  }
  function p() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [E, C] of A)
        C ? k(E, C) : o.has(E) && x(E), s.has(E) && b(E);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        x(A), s.has(A) && b(A);
    }, i;
  }
  function x(A) {
    if (l.has(A)) return;
    const E = new Image();
    if (E.fetchPriority = "low", E.src = n(A), E.complete && E.naturalWidth) {
      k(A, E);
      return;
    }
    l.set(A, E);
    const C = (L) => {
      l.get(A) === E && (l.delete(A), L && k(A, E), b(A));
    };
    E.decode().then(() => C(!0), () => C(!1));
  }
  function S(A) {
    const E = s.get(A);
    return E ? (s.delete(A), s.set(A, E), !0) : !1;
  }
  function R(A, E, C = null) {
    let L = A.filter((Y) => !S(Y));
    const O = L.length && C ? p() : null;
    O || L.forEach(x), L = L.filter((Y) => !s.has(Y));
    for (const Y of L)
      o.has(Y) || o.set(Y, /* @__PURE__ */ new Set()), o.get(Y).add(E);
    return O && O.postMessage({ need: L, list: C() }), L;
  }
  function z(A, E) {
    const C = o.get(A);
    C?.delete(E), !(!C || C.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function D() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const E = A.getContext("2d", { willReadFrequently: !0 }), C = /* @__PURE__ */ new Set();
    let L = null, O = !1, Y = 0, K = 0, J = [], q = [];
    const oe = { el: A, came: G, draw: te };
    function G(H) {
      C.delete(H), C.size || g(oe);
    }
    function te(H, V = !1) {
      if (!L) return;
      const { frames: se, w: W, h: ye, look: Ee, tint: de } = L;
      let he = !1;
      q = se.map((ke, Ue) => {
        const We = Math.min(1, Math.max(0, (H - K - Bc - (Ue + 1) * lb) / ob));
        return he ||= We < 1 && J[Ue] !== Y, Yd(J[Ue] ?? 0, Y, 1 - (1 - We) ** 3);
      }), he ? d.add(oe) : d.delete(oe);
      const me = window.devicePixelRatio || 1, Xe = Ol(Ee, se.length, W, ye, () => 1), ge = Math.ceil(zn - Xe[Xe.length - 1].y), Re = Math.round((W + zn * 2) * me), ce = Math.round((ge + es) * me);
      (A.width !== Re || A.height !== ce) && (A.width = Re, A.height = ce, A.style.width = W + zn * 2 + "px", A.style.height = ge + es + "px", A.style.top = -ge + "px", A.style.left = -zn + "px");
      const we = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = O ? getComputedStyle(A).getPropertyValue("--accent") : "";
      E.setTransform(1, 0, 0, 1, 0, 0), E.clearRect(0, 0, Re, ce), E.setTransform(me, 0, 0, me, zn * me, ge * me);
      const it = Ol(Ee, se.length, W, ye, (ke) => q[ke]);
      for (let ke = it.length - 1; ke >= 0; ke--)
        le(it[ke], se[ke], de, ke + 1, we, me, Ve, V);
      if (V) return;
      const Se = E.createLinearGradient(0, Tr - 1, 0, es);
      Se.addColorStop(0, "rgb(0 0 0 / 0)"), Se.addColorStop(1, "rgb(0 0 0 / 1)"), E.globalCompositeOperation = "destination-out", E.fillStyle = Se, E.fillRect(-zn, Tr - 1, W + zn * 2, es), E.globalCompositeOperation = "source-over";
    }
    function le({ x: H, y: V, w: se, h: W }, ye, Ee, de, he, me, Xe, ge) {
      const { shine: Re, dim: ce, rim: we } = Bi[he];
      if (ge) {
        const ct = (rt, Tt) => {
          E.beginPath(), E.roundRect(H - rt, V - rt, se + rt * 2, es - V + Tr * 2, Tr + rt), E.fillStyle = Tt, E.fill();
        };
        ct(1, Ps(we, we[3])), ct(0, Ps(Ee.map((rt) => rt * (1 - ce * de))));
        return;
      }
      const Ve = ib(he, me), it = Math.min(Zo, se / 2 + zn) * me, Se = Math.min(W, es - V), ke = (ct, rt, Tt, Ie, Qe) => E.drawImage(Ve, ct, 0, rt, Qe * me, Tt, V - zn, Ie, Qe);
      ke(0, it, H - zn, it / me, zn + Se), ke(Zo * me, me, H - zn + it / me, se + zn * 2 - it * 2 / me, zn + 1), ke(Ve.width - it, it, H + se + zn - it / me, it / me, zn + Se);
      const Ue = (ct = 0) => E.roundRect(H, V + ct, se, Se + Tr, [Tr, Tr, 0, 0]);
      E.save(), E.beginPath(), Ue(), E.fillStyle = Ps(Ee), E.fill(), E.clip();
      const We = s.get(ye.s);
      if (We) {
        const [ct, rt] = si({ w: We.width, h: We.height }, se, W), [Tt, Ie] = [We.width * ct, We.height * rt], [Qe, fe] = [(We.width - Tt) / 2, (We.height - Ie) / 2];
        E.drawImage(We, Qe, fe, Tt, Ie * Se / W, H, V, se, Se);
      }
      E.globalAlpha = Xe ? 0.5 : ce * de, E.fillStyle = Xe || "#000", E.fillRect(H, V, se, Se), Re && (E.beginPath(), Ue(), Ue(1), E.globalAlpha = Re, E.fillStyle = "#fff", E.fill("evenodd")), E.restore();
    }
    function Me() {
      for (const H of C) z(H, oe);
      C.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(H, V, se, W, ye, Ee = null) {
        Me(), L = { frames: H, w: V, h: se, look: W, tint: ye ?? [0.12, 0.12, 0.14] }, A.hidden = !1, m.add(oe), [Y, K, J] = [0, 0, H.map(() => 0)];
        for (const de of R(H.map(({ s: he }) => he), oe, Ee)) C.add(de);
        te(performance.now(), C.size > 0);
      },
      /** The cover is another size. */
      resize(H, V) {
        L && (Object.assign(L, { w: H, h: V }), te(performance.now()));
      },
      hide() {
        L && (Me(), L = null, O = !1, A.hidden = !0, m.delete(oe), u.delete(oe), d.delete(oe));
      },
      /** Pointed at, or not any more. */
      open(H) {
        !L || Y === Number(H) || ([J, Y, K] = [q, Number(H), performance.now()], H || (K -= Bc), d.add(oe), g(oe));
      },
      /** Selected, or not any more. */
      wash(H) {
        O !== H && (O = H, L && g(oe));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!L) return /* @__PURE__ */ new Map();
        const H = Ol(L.look, L.frames.length, L.w, L.h, (V) => q[V]);
        return new Map(L.frames.map(({ id: V }, se) => [V, H[se]]));
      }
    };
  }
  return {
    create: D,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, E = !1) {
      if (!A.length && !i) return;
      const L = A.flatMap((O) => O.close ? O.list : []).slice(0, r / 2).reverse().filter((O) => !S(O)).reverse();
      p()?.postMessage({ lists: A.map(({ list: O }) => O), needs: L, waiting: [...o.keys()], first: E });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((E) => {
        const C = /* @__PURE__ */ new Set(), L = {
          came(O) {
            C.delete(O), C.size || E();
          }
        };
        for (const O of R(A, L)) C.add(O);
        C.size || E();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of m) g(A);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const ub = 1.35, db = 1.55, fb = 1.1, hb = 25, vb = 15;
function gb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? hb : vb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, m = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(m) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: m };
}
function qc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Ii.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? db : ub));
  return a ? l.find((i) => s(a(i), a(n)) >= fb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Wc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function pb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function mb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function _b(n, t, a, r) {
  const s = (b, p) => {
    const x = b.rows[p];
    return mr(x, b.items, b.width, b.look).map(({ index: S, x: R, w: z, dy: D }) => ({
      index: S,
      x: R,
      y: x.top + D,
      w: z,
      h: x.height - D,
      top: x.top
    }));
  }, o = Kn(n.rows, ...a), l = Kn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = wb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), m = [], h = ({ x: b, w: p }) => b + p <= 0 || b >= n.width, g = (b, [p, x]) => b.top + b.height >= p && b.top <= x;
  for (const [b, p] of u) {
    if (!g(n.rows[b], a) && !g(t.rows[p], r)) continue;
    const x = s(n, b), S = s(t, p), R = Math.max(x[0].index, S[0].index), z = Math.min(x[x.length - 1].index, S[S.length - 1].index), D = (A, E) => A[E - A[0].index];
    for (const A of x) {
      const { index: E } = A, C = E >= R && E <= z, L = E < R ? R : z, O = C ? D(S, E) : Yc(A, D(x, L), D(S, L));
      m.push({ index: E, a: A, b: O, only: C ? 0 : -1, fade: C || h(O) ? 0 : -1 });
    }
    for (const A of S) {
      const { index: E } = A;
      if (E >= R && E <= z) continue;
      const C = E < R ? R : z, L = Yc(A, D(S, C), D(x, C));
      m.push({ index: E, a: L, b: A, only: 1, fade: h(L) ? 0 : 1 });
    }
  }
  const k = (b, p, x, S, R) => {
    const [z, D] = Qo(b.rows, i, c);
    for (let A = z; A <= D; A++) {
      if (S.has(A) || !g(b.rows[A], x)) continue;
      const E = yb(b, p, S, A);
      for (const C of s(b, A)) {
        const L = E(C);
        m.push({ index: C.index, a: R < 0 ? C : L, b: R < 0 ? L : C, only: R, fade: R });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), m;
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
function bb(n, t, a) {
  let [r] = Qo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function wb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Qo(n, a, r), [c, u] = Qo(t, a, r), d = [];
  for (let g = l, k = c; g <= i && k <= u; ) {
    const b = Math.min(n[g].to, t[k].to) - Math.max(n[g].from, t[k].from), p = Math.abs(n[g].top + n[g].height / 2 - s);
    b > 0 && d.push({ i: g, j: k, worth: b / (1 + 2 * p / o) }), n[g].to < t[k].to ? g++ : k++;
  }
  d.sort((g, k) => k.worth - g.worth);
  const m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: g, j: k } of d)
    m.has(g) || h.has(k) || (m.set(g, k), h.set(k, g));
  return { ofA: m, ofB: h };
}
function Yc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function yb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let g = r + h; n.rows[g] && Math.abs(g - r) < 12; g += h)
      if (a.has(g)) return { here: o(n.rows[g]), there: o(t.rows[a.get(g)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, m = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + m - i, top: h.top + m - i });
}
const Uc = 2500, xb = 6e4, kb = 1500, Kc = 2, Sb = 200, Gc = 0.5, Mb = 2, Eb = 2, Tb = 3e3, Ab = 4, Xc = 1, Cl = 2, Vc = 4, Rb = 3e7, To = 1.2, Ao = 110, Pb = 40, zb = 2200, Jc = 120, Ob = 450, Cb = 4, Lb = 80, Zc = 150, Nb = 900, Ib = 4, Db = 400, ws = 8, Fb = 12, jb = 4, Bb = 48, Qc = 4, $c = 1, Hb = 200, Sn = /* @__PURE__ */ new WeakMap();
function qb(n) {
  return Sn.get(n).photo.getBoundingClientRect();
}
function Wb(n) {
  const { cards: t, photo: a, deck: r } = Sn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Yb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const m = cb({
    address: ac,
    online: yn,
    seen: (w) => dt.has(Number(w.parentElement?.dataset.index)),
    most: yn ? 1200 : 400
  });
  let h = 0;
  const g = [];
  let k = 0, b = null, p = a.look ?? "plain", x = p, S = a.order ?? null, R = a.beside ?? !1, z = a.tall ?? qs, D = As(z), A = 0, E = null, C = null, L = null, O = null, Y = !1, K = !1, J = 0, q = 0, oe = 0, G = a.onState || (() => {
  }), te = !0, le = 0, Me = !1, H = !1, V = null, se = !1;
  const W = () => Y || g.length > 0;
  function ye(w) {
    w.length && !r.length && (k = Math.max(k, qn(w[0])));
    for (const T of w) (qn(T) <= k ? r : g).push(T);
    a.folded?.(g.length ? qn(g[0]) : null, b);
  }
  function Ee(w) {
    if (J <= 0) return;
    const T = s.length, F = Fe ? Fe.began : D;
    if (h = Io(s, r, h, J, w, p, S, R, F), s.length > T) {
      const j = s[s.length - 1];
      A = j.top + j.height + On;
      for (const ee of s.slice(T)) o.push(...kl(ee, r, J, p));
    }
    he();
  }
  function de() {
    const w = b ? b.reduce((ee, pe) => ee + (pe.t <= k ? pe.tiles : 0), 0) : C;
    if (w === null || W() || J <= 0 || h >= w) return 0;
    const T = s.length ? h / s.length : Math.max(1, J / D), F = s.length ? A / s.length : D + On, j = Math.round((w - h) / T * F);
    return Math.max(0, Math.min(j, Rb - A));
  }
  function he() {
    n.style.height = A + de() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function me() {
    return window.scrollY - n.offsetTop;
  }
  function Xe(w) {
    for (const ee of [c, i])
      for (let pe = ee.length - 1; pe >= 0; pe--)
        if (ee[pe].classList.contains("stacked") === w) return ee.splice(pe, 1)[0];
    const T = document.createElement("div");
    T.className = w ? "tile stacked" : "tile", T.tabIndex = -1;
    const F = document.createElement("div");
    F.className = "tile-photo";
    const j = document.createElement("img");
    return j.decoding = "async", j.draggable = !1, j.addEventListener("load", () => {
      Sn.get(T).thumbed = !0, Qe(T);
    }), j.addEventListener("error", () => T.classList.add("missing")), F.appendChild(j), T.appendChild(F), Sn.set(T, { img: j, photo: F, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function ge(w, T, F = !1) {
    const j = Sn.get(T);
    for (const ee of [j.img, ...j.cards.map((pe) => pe.firstChild)])
      ee.complete || ee.removeAttribute("src");
    if (Ie(j), j.deck?.hide(), j.asked = j.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), j.photo.style.backgroundImage = "", l.delete(w), wt.delete(w), j.kept = F && !T.contains(document.activeElement), j.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function Re(w) {
    const T = Sn.get(w);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((j) => j.firstChild.complete) && w.classList.add("dealt");
  }
  function ce(w, T) {
    const F = Sn.get(w);
    for (!d && !F.deck && (F.deck = m.create(), w.insertBefore(F.deck.el, F.photo)); d && F.cards.length < T; ) {
      const j = document.createElement("div");
      j.className = "print", j.hidden = !0;
      const ee = document.createElement("img");
      ee.decoding = "async", ee.draggable = !1, ee.fetchPriority = "low", ee.addEventListener("load", () => {
        j.classList.add("in"), Re(w);
      }), ee.addEventListener("error", () => Re(w)), j.appendChild(ee), w.insertBefore(j, w.firstChild), j.style.setProperty("--deep", String(F.cards.length + 1)), F.cards.push(j);
    }
    F.tally || (F.tally = document.createElement("span"), F.tally.className = "tally-chip", F.tally.textContent = "0", F.photo.appendChild(F.tally));
  }
  function we(w, T, F, j, ee, pe) {
    const xe = Sn.get(w);
    F.length && ce(w, F.length), w.classList.remove("dealt"), xe.frames = d ? F : [], xe.w = j, xe.h = ee, !d && F.length && xe.deck.show(F, j, ee, p, He(T), pe && !re ? null : () => lt(Number(w.dataset.index)));
    for (const Ye of xe.cards)
      Ye.hidden || (Ye.hidden = !0, Ye.className = "print");
    xe.tally && (xe.tally.firstChild.data = String(T.n));
  }
  function Ve(w, T) {
    const F = Ni(p, w.frames.length, w.w, w.h);
    w.frames.forEach((j, ee) => {
      const pe = w.cards[ee];
      pe.dataset.id = String(j.id), pe.className = T ? "print" : "print prompt", pe.style.setProperty("--rest", Be(F[ee].rest)), pe.style.setProperty("--open", Be(F[ee].open)), pe.hidden = !1, pe.firstChild.src = ac(j.s);
    });
  }
  const it = /* @__PURE__ */ new Set(), Se = /* @__PURE__ */ new Map();
  let ke = 0;
  const Ue = (w, T) => a.sharp && !it.has(w.s) && Gp(w, T.w, T.h, devicePixelRatio);
  function We(w = me(), T = window.innerHeight) {
    if (!a.sharp || !te || Fe || d && re >= To) return;
    const F = d ? 0 : Math.min(T, re * Zc) * (Me ? -1 : 1), j = [];
    for (const [ee, pe] of l) {
      const xe = Sn.get(pe), Ye = r[ee];
      if (!xe.edge && !Ue(Ye, xe)) continue;
      const at = xe.y + xe.h / 2 - w - T / 2, tt = Math.abs(at - F) - xe.h / 2, zt = Math.max(xe.w, xe.h) * devicePixelRatio;
      xe.edge && tt > T * 2 ? (Ie(xe), Qe(pe)) : ts(zt) > xe.edge && tt < T && j.push({ el: pe, item: Ye, away: tt, long: zt });
    }
    j.sort((ee, pe) => ee.away - pe.away);
    for (const { el: ee, item: pe, long: xe } of j.slice(0, Cb - ke)) ct(ee, pe.s, xe);
  }
  async function ct(w, T, F) {
    const j = Sn.get(w), ee = new Image();
    Tt(j), j.coming = ee;
    const pe = new Promise((xe, Ye) => j.halt = Ye);
    j.edge = ts(F), ee.alt = "", ee.draggable = !1, ee.src = Yo(T, F), ke++;
    try {
      const xe = ee.decode().catch((Ye) => {
        if (j.coming !== ee || yn || j.edge === ts(1 / 0)) throw Ye;
        return j.edge = ts(1 / 0), ee.src = Yo(T), ee.decode();
      });
      await Promise.race([xe, pe]), j.coming === ee && rt(j, T, ee);
    } catch {
      j.coming === ee && (j.coming = null, j.sharp || (j.edge = 0, it.add(T)));
    }
    Qe(w), ke--, We(Ce.top, Ce.vh);
  }
  function rt(w, T, F) {
    w.sharp?.remove(), w.sharp = F, w.coming = null, w.img.after(F), Se.delete(T), Se.set(T, { img: F, edge: w.edge }), Se.size > Lb && Se.delete(Se.keys().next().value);
  }
  function Tt(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Ie(w) {
    w.sharp?.remove(), Tt(w), w.sharp = null, w.edge = 0;
  }
  function Qe(w) {
    const T = Sn.get(w), F = r[Number(w.dataset.index)];
    if (!F || !T.thumbed) return;
    const j = !T.sharp && w.classList.contains("backed") && d?.clear(F.s) && Ue(F, T);
    w.classList.toggle("loaded", !j);
  }
  let fe = null, _e = 0;
  function Te(w, T) {
    if (!d) return;
    const F = re === 0;
    if (clearTimeout(_e), F || (_e = setTimeout(() => {
      !te || Fe || (re = 0, Te(me(), window.innerHeight));
    }, Ao)), fe && fe.tall === D && fe.still === F && fe.count === s.length && Math.abs(fe.top - w) < T / 4) return;
    fe = { top: w, tall: D, still: F, count: s.length };
    const ee = Me ? -1 : 1, pe = w + T / 2 + re * Zc * ee, [xe, Ye] = Me ? [Qc, $c] : [$c, Qc], at = Kn(s, pe - T * (0.5 + xe), pe + T * (0.5 + Ye));
    if (!at) return d.want([]);
    const tt = [];
    for (let tn = at[0]; tn <= at[1]; tn++) {
      const va = s[tn], ga = (va.top + va.height / 2 - pe) * ee;
      tt.push({ row: va, away: ga < 0 ? -ga * 2 : ga });
    }
    tt.sort((tn, va) => tn.away - va.away);
    const zt = [];
    for (const { row: tn } of tt)
      for (const { index: va, w: ga } of mr(tn, r, J, p))
        (oi(Math.max(ga, tn.height) * devicePixelRatio) || F && zt.length < Hb) && zt.push(r[va].s);
    d.want(zt);
  }
  const Be = ({ y: w, s: T }) => `translateY(${w.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let nt = 0;
  function ot(w = me()) {
    if (clearTimeout(nt), nt = 0, p === "plain" || !te || !d) return;
    const T = window.innerHeight, F = w - T / 2, j = Kn(s, F, F + T * 2);
    if (j)
      for (let ee = s[j[0]].from; ee < s[j[1]].to; ee++) {
        const pe = Sn.get(l.get(ee));
        if (!pe || pe.asked || (pe.asked = !0, !pe.frames.length)) continue;
        const xe = l.get(ee).classList.contains("backed");
        Ve(pe, re === 0 && !pe.kept && !xe && dt.has(ee));
      }
  }
  let xt = 0, ne = 0, re = 0, Ce = { top: 0, vh: window.innerHeight };
  function De({ top: w, vh: T }) {
    re < To ? (ot(w), We(w, T)) : (d || We(w, T), clearTimeout(nt), nt = setTimeout(() => {
      re = 0, ot(), We();
    }, Ao));
  }
  function gt(w, T, F, j, ee, pe) {
    let xe = l.get(w);
    const Ye = r[w];
    if (wt.delete(w)) {
      const at = Sn.get(xe);
      at.w = j, at.h = ee, at.deck?.resize(j, ee), xe.classList.contains("loaded") || u.push(w);
    }
    if (!xe) {
      const at = ro(p, Ye);
      xe = Xe(at.length > 0), xe.dataset.index = String(w);
      const tt = Sn.get(xe).img;
      we(xe, Ye, at, j, ee, pe), tt.fetchPriority = pe ? "high" : "low", xe.classList.remove("loaded", "missing"), tt.src = ks(Ye.s), tt.complete && tt.naturalWidth && (Sn.get(xe).thumbed = !0, xe.classList.add("loaded"));
      const zt = d?.has(Ye.s) ?? !1;
      xe.classList.toggle("backed", zt);
      const tn = Ue(Ye, Sn.get(xe)) ? Se.get(Ye.s) : null;
      tn && !tn.img.isConnected && tn.edge >= ts(Math.max(j, ee) * devicePixelRatio) && (Sn.get(xe).edge = tn.edge, rt(Sn.get(xe), Ye.s, tn.img)), zt || u.push(w), a.fill && a.fill(xe, Ye), yt(xe), xe.isConnected || n.appendChild(xe), l.set(w, xe);
    }
    Sn.get(xe).y = F, xe.style.width = j + "px", xe.style.height = ee + "px", xe.style.transform = "translate(" + T + "px," + F + "px)";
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
    oe = 0;
    const w = performance.now() + Ab, T = [];
    for (const j of u) {
      const ee = l.get(j);
      ee && !ee.classList.contains("loaded") && T.push(j);
    }
    T.sort((j, ee) => Number(dt.has(ee)) - Number(dt.has(j)));
    let F = 0;
    for (; F < T.length && performance.now() < w; ) {
      const j = T[F++];
      Oe(l.get(j), r[j]);
    }
    u.length = 0;
    for (const j of T.slice(F)) u.push(j);
    u.length && (oe = requestAnimationFrame(ut));
  }
  const pt = /* @__PURE__ */ new Map(), kt = [];
  let mt = "";
  function X(w, T) {
    const F = o.length ? Kn(o, w - T, w + T * 2) : null, j = F ? F.join() : "";
    if (j !== mt) {
      mt = j;
      for (const [ee, pe] of pt)
        F && ee >= F[0] && ee <= F[1] || (pt.delete(ee), pe.remove(), kt.push(pe));
      for (let ee = F?.[0] ?? 0; F && ee <= F[1]; ee++) {
        if (pt.has(ee)) continue;
        const pe = o[ee], xe = kt.pop() ?? a.makeHead();
        xe.dataset.head = String(ee), be(xe, pe), n.appendChild(xe), pt.set(ee, xe);
      }
    }
  }
  function be(w, T) {
    w.style.width = T.w + "px", w.style.height = T.height + "px", w.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(w, T, T.part ? [] : $e(T.at));
  }
  function je() {
    for (const w of pt.values())
      w.remove(), kt.push(w);
    pt.clear(), o.length = 0, mt = "";
  }
  function $e(w) {
    let T = w + 1;
    for (; T < r.length && !ai(r, T, S); ) T++;
    return r.slice(w, T);
  }
  let bt = 0;
  const wt = /* @__PURE__ */ new Set(), dt = /* @__PURE__ */ new Set();
  let At = 0, Le = 0;
  function ve(w, T, F) {
    cancelAnimationFrame(At), At = 0;
    const j = F ? 1 / 0 : performance.now() + Eb, ee = s[w[0]].from, pe = s[w[1]].to, xe = [];
    for (const nn of l.keys()) (nn < ee || nn >= pe) && xe.push(nn);
    const Ye = [];
    for (let nn = w[0]; nn <= w[1]; nn++) Ye.push(nn);
    const at = window.innerHeight, tt = (nn) => nn.top < T + at && nn.top + nn.height > T, zt = (nn) => tt(nn) ? 0 : nn.top < T === Me ? 1 : 2;
    Ye.sort((nn, Fn) => zt(s[nn]) - zt(s[Fn]) || (Me ? Fn - nn : nn - Fn)), dt.clear();
    for (const nn of Ye) {
      if (!tt(s[nn])) break;
      for (let Fn = s[nn].from; Fn < s[nn].to; Fn++) dt.add(Fn);
    }
    let tn = !1, va = 0;
    const ga = !Rt(T, at);
    for (const nn of Ye) {
      const Fn = s[nn];
      if (!(!wt.size && l.has(Fn.from) && l.has(Fn.to - 1))) {
        if (!(ga && tt(Fn)) && j < 1 / 0 && (tn = va++ >= Mb || performance.now() > j))
          break;
        for (let Us = Fn.from; Us < Fn.to && xe.length; Us++) {
          const Ks = xe.pop();
          ge(Ks, l.get(Ks), !0);
        }
        Ae(Fn, tt(Fn));
      }
    }
    for (const nn of c) nn.remove();
    for (i.push(...c.splice(0)); xe.length && !(tn ||= performance.now() > j); ) {
      const nn = xe.pop();
      ge(nn, l.get(nn));
    }
    tn && (At = requestAnimationFrame(() => Ke())), u.length && !oe && (oe = requestAnimationFrame(ut));
  }
  function Ae(w, T) {
    for (const F of mr(w, r, J, p))
      gt(F.index, F.x, w.top + F.dy, F.w, w.height - F.dy, T);
  }
  function Ke(w = !1) {
    if (!te || Fe) return;
    const T = window.innerHeight, F = window.scrollY, j = F - n.offsetTop, ee = performance.now();
    if (Ce = { top: j, vh: T }, F !== xt) {
      Me = F > 0 && F < xt;
      const tt = Math.max(1, ee - ne);
      re += (Math.abs(F - xt) / tt - re) * (1 - Math.exp(-tt / Pb)), xt = le = F, ne = ee;
    } else ee - ne >= Ao && (re = 0);
    d?.paint({
      rows: s,
      items: r,
      width: J,
      look: p,
      top: j,
      upward: Me,
      vh: T,
      whole: A,
      between: (tt, zt) => Kn(s, tt, zt)
    }), Te(j, T), X(j, T);
    const pe = Rt(j, T), xe = pe ? Gc : Me ? Cl : Xc, Ye = pe ? Gc : Me ? Xc : Cl, at = Kn(s, j - T * xe, j + T * (1 + Ye));
    if (at) {
      if (F !== bt && (bt = F, Pn = Me ? Math.max(0, s[at[0]].from - Sb) : s[at[0]].from), clearTimeout(Le), !w && re >= To && pe) {
        clearTimeout(nt), Le = setTimeout(Ke, Ao);
        return;
      }
      re && st(at, T), ve(at, j, w), ft(at, T), re || st(at, T), De(Ce);
    }
  }
  const Ne = /* @__PURE__ */ new Map();
  function ft(w, T) {
    if (d || !a.readAhead || re < To) return;
    const F = Me ? -1 : 1, j = Math.min(re * Nb, T * Ib), ee = s[Me ? w[0] : w[1]];
    for (let pe = (Me ? w[0] : w[1]) + F; s[pe] && !(Math.abs(s[pe].top - ee.top) > j); pe += F)
      for (let xe = s[pe].from; xe < s[pe].to; xe++) {
        const { s: Ye } = r[xe];
        if (Ne.has(Ye)) continue;
        const at = new Image();
        at.fetchPriority = "low", at.src = ks(Ye), Ne.set(Ye, at);
      }
    for (const [pe, xe] of Ne) {
      if (Ne.size <= Db) break;
      xe.complete || xe.removeAttribute("src"), Ne.delete(pe);
    }
  }
  let Et = -1;
  function lt(w) {
    const T = w - w % ws;
    return r.slice(T, T + ws).flatMap((F) => ro(p, F).map(({ s: j }) => j));
  }
  function st(w, T) {
    if (d || !a.readAhead || p === "plain") return;
    const F = Me ? w[0] : w[1];
    if (F === Et) return;
    Et = F;
    const j = (tt) => {
      const [zt, tn] = Kn(s, Ce.top - T * tt, Ce.top + T * (1 + tt)) ?? w;
      return [Math.floor(s[zt].from / ws), Math.ceil(s[tn].to / ws)];
    }, [ee, pe] = j(Fb), xe = j(jb), Ye = Math.floor(s[F].from / ws), at = [];
    for (let tt = ee; tt < pe; tt++) {
      const zt = (tt - Ye) * (Me ? -1 : 1);
      at.push({ k: tt, away: zt < 0 ? -zt * 2 : zt, close: tt >= xe[0] && tt < xe[1] });
    }
    at.sort((tt, zt) => tt.away - zt.away), at.length = Math.min(at.length, Bb), m.ahead(at.map(({ k: tt, close: zt }) => ({ list: lt(tt * ws), close: zt })), re > 0);
  }
  function Rt(w, T) {
    const F = d && Kn(s, w, w + T);
    if (!F) return !1;
    const j = s[F[0]].from, ee = s[F[1]].to;
    let pe = 0;
    for (let xe = j; xe < ee; xe++) d.has(r[xe].s) || pe++;
    return pe <= (ee - j) * 0.1;
  }
  function ht(w = me()) {
    return J <= 0 || !te ? !1 : A - (w + window.innerHeight) < Uc;
  }
  function Ze() {
    return a.readAhead && te && J > 0 && !W() && r.length < xb;
  }
  function et() {
    Ze() ? Ft(!0) : d ? d.load() : Lt();
  }
  function Lt() {
    for (let w = 0; w < Kc; w++) Zt();
  }
  let Ut = Promise.resolve();
  function Ft(w = !1) {
    return K || W() || se || (K = !0, Ut = fa(w)), Ut;
  }
  function ln(w) {
    typeof w.stacks == "number" ? (C = w.stacks, L = typeof w.total == "number" ? w.total : null, O = w.stacked ?? null) : typeof w.total == "number" && (C = w.total);
  }
  function un(w, T) {
    E === null && (b = w.parts ?? null), ye(w.photos), E = w.next, Y = E === null, ln(w), Ee(W()), d?.spoil(), Ke(), d?.load(), G({ loading: !T, count: r.length, exhausted: W(), total: C, tiles: L, stacked: O });
  }
  async function Jt() {
    const w = q, T = V;
    let F = !1;
    G({ loading: !0, exhausted: !1 });
    try {
      const j = await a.fetchPage(null);
      if (w !== q) return;
      const ee = [];
      Io(ee, j.photos, 0, J, j.next === null, p, T.order, T.beside, D);
      const pe = ee.findIndex((Ye) => Ye.top > window.innerHeight - n.offsetTop), xe = j.photos.slice(0, ee[pe < 0 ? ee.length - 1 : pe]?.to ?? 0);
      if (await dn(xe, T.pictures), w !== q) return;
      Rn(T.order, T.beside), un(j, !1);
    } catch (j) {
      if (F = !0, w !== q) return;
      Rn(T.order, T.beside), G({ error: String(j) });
    } finally {
      w === q && (K = !1, G({ loading: !1, count: r.length, exhausted: W(), total: C, tiles: L, stacked: O }), !F && !W() && ht() ? Ft() : F || et());
    }
  }
  function dn(w, T) {
    const F = w.filter(({ s: j }) => !d?.has(j)).map(({ s: j }) => {
      const ee = new Image();
      return T.push(ee), ee.fetchPriority = "high", ee.src = ks(j), ee.decode().catch(() => {
      });
    });
    return d || F.push(m.ready(w.flatMap((j) => ro(p, j).map(({ s: ee }) => ee)))), Promise.race([Promise.all(F), new Promise((j) => setTimeout(j, kb))]);
  }
  function Rn(w, T) {
    V = null, ya(), S = w, R = T;
    for (const [F, j] of Array.from(l)) ge(F, j);
    m.ahead([]), Et = -1, r.length = 0, g.length = 0, k = 0, b = null, a.folded?.(null, null), s.length = 0, je(), u.length = 0, h = 0, A = 0, pn = ha = null, E = null, C = null, L = null, O = null, Y = !1, n.style.height = "0px", d?.spoil(), le = 0, te && window.scrollTo(0, 0);
  }
  async function fa(w) {
    const T = q;
    let F = !1;
    G({ loading: !w, count: r.length, exhausted: W(), total: C, tiles: L, stacked: O });
    try {
      do {
        const j = await a.fetchPage(E);
        if (T !== q) return;
        un(j, w);
      } while (!W() && ht());
    } catch (j) {
      F = !0, T === q && G({ error: String(j) });
    } finally {
      T === q && (K = !1, G({ loading: !1, count: r.length, exhausted: W(), total: C, tiles: L, stacked: O }), F || et());
    }
  }
  function aa() {
    g.length && (oa(), k = qn(g[0]), ye(g.splice(0)), Ee(W()), d?.spoil(), Ke(), G({ count: r.length, exhausted: W() }), ht() ? Ft() : et());
  }
  const xn = /* @__PURE__ */ new Set();
  let fn = 0, Pn = 0;
  function qa(w) {
    for (let T = 0; T < r.length; T++) {
      Pn >= r.length && (Pn = 0);
      const F = w(r[Pn]);
      if (F) return F;
      Pn++;
    }
    return null;
  }
  const sn = () => qa(({ s: w }) => xn.has(w) || d?.has(w) ? null : w);
  function Vt(w) {
    const T = /* @__PURE__ */ new Set(), F = ({ s: pe }) => !T.has(pe) && !d.asked(pe), j = (pe) => F(pe) ? pe.s : null, ee = (pe) => ro(p, pe).find(F)?.s;
    for (const pe of [j, ee])
      for (let xe; T.size < w && (xe = qa(pe)); ) T.add(xe);
    return [...T];
  }
  async function Zt() {
    if (!a.readAhead || a.sparing || fn >= Kc) return;
    fn++;
    let w = 0;
    for (let T; te && !K && w < 3 && (T = sn()) !== null; ) {
      xn.add(T);
      try {
        await (await fetch(ks(T), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, xn.delete(T), await new Promise((F) => setTimeout(F, 1e3));
      }
    }
    fn--;
  }
  let Zn = 0;
  function Qn() {
    te && (le = window.scrollY, !Zn && (Zn = requestAnimationFrame(() => {
      Zn = 0;
      const w = me();
      Ke(), Qt && qe(), ht(w) && Ft();
    })));
  }
  let pn = null;
  function ra() {
    const w = Kn(s, me(), me() + window.innerHeight), T = [];
    if (w)
      for (const F of s.slice(w[0], w[1] + 1))
        for (let j = F.from; j < F.to; j++)
          T.push({ id: r[j].id, at: j, offset: F.top - me() });
    return T;
  }
  function nr() {
    if (pn?.y === window.scrollY) return [pn.anchor];
    const w = ra(), T = w.filter((F) => F.offset >= n.offsetTop);
    return T.length ? T : w;
  }
  function Un(w, T = null) {
    ya(), ha = fe = null;
    const F = T ?? ra(), j = !d && !w && p === x;
    x = p;
    for (const [Ye, at] of Array.from(l))
      j && !at.classList.contains("backed") ? wt.add(Ye) : ge(Ye, at);
    s.length = 0, je(), u.length = 0, h = 0, A = 0, d?.spoil();
    const ee = F.find((Ye) => Ye.offset >= n.offsetTop) ?? F[0];
    let pe = pn && pn.y === window.scrollY ? pn.anchor : ee;
    if (w) {
      w();
      const Ye = new Map(r.flatMap((tt, zt) => (tt.m ?? [tt]).map((tn) => [tn.id, zt]))), at = F.filter((tt) => Ye.has(tt.id)).map((tt) => ({ ...tt, at: Ye.get(tt.id), by: Math.abs(Ye.get(tt.id) - tt.at) }));
      pe = at.reduce((tt, zt) => zt.by < tt.by ? zt : tt, at[0]);
    }
    Ee(W());
    const xe = pe && s.find((Ye) => Ye.to > pe.at);
    xe && window.scrollY > 0 ? (window.scrollTo(0, xe.top + n.offsetTop - pe.offset), pn = { anchor: pe, y: window.scrollY }) : pn = null, Ke(!0);
    for (const Ye of wt) ge(Ye, l.get(Ye));
    a.laid?.(), ht() && Ft();
  }
  let Fe = null, ha = null;
  const Fr = () => te && d !== null && Rt(me(), window.innerHeight);
  function jr(w, T) {
    const F = w.rows.find((j) => j.to > T.at) ?? w.rows[w.rows.length - 1];
    return w.middle = T.at < 0 ? 0 : F.top + F.height / 2, w;
  }
  function xr(w) {
    const T = -ar(w), F = Kn(w.rows, T, T + window.innerHeight) ?? [0, 0], { from: j } = w.rows[F[0]], { to: ee } = w.rows[F[1]];
    return (pe) => bb(sa(pe).rows, j, ee);
  }
  function sa(w) {
    let T = Fe.views.get(w);
    if (T) return T;
    T = w === Fe.began ? { rows: s, packed: h } : { rows: [] }, T.packed ??= Io(T.rows, r, 0, J, W(), p, S, R, w);
    const F = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: w, items: r, width: J, look: p, whole: F.top + F.height + On }), Fe.views.set(w, jr(T, Fe.anchor)), T;
  }
  function Br() {
    const w = window.scrollY;
    if (!Fe && ha?.y === w) return ha.anchor;
    if (w <= 0) return { at: -1, y: n.offsetTop };
    const T = (n.offsetTop + window.innerHeight) / 2, [F] = Kn(s, me() + T, me() + T), j = (pe) => Math.abs(pe.x + pe.w / 2 - J / 2), { index: ee } = mr(s[F], r, J, p).reduce((pe, xe) => j(xe) < j(pe) ? xe : pe);
    return { at: ee, y: s[F].top + s[F].height / 2 - me() };
  }
  function kr(w) {
    const T = performance.now();
    if (!Fe) {
      const F = Br(), j = n.offsetTop;
      Fe = {
        began: D,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: F,
        size: D,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: j,
        foot: document.documentElement.scrollHeight - j - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Hr)
      }, Fe.a = sa(D), clearTimeout(Le), clearTimeout(nt), cancelAnimationFrame(At);
    }
    Fe.dragged = T - Fe.since < Jc, Fe.since = T, z = w, D = As(w);
  }
  const ar = (w) => mb({
    middle: w.middle,
    y: Fe.anchor.y,
    whole: w.whole,
    head: Fe.head,
    foot: W() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function vs(w) {
    const T = Fe.dragged && w - Fe.since < Jc;
    let F = T ? z : D;
    if (Fe.b && !T) {
      const { a: { size: j }, b: { size: ee } } = Fe;
      if (F > Math.min(j, ee) && F < Math.max(j, ee)) {
        const pe = xr(Fe.a);
        F = Wc(pe(D), pe(j), pe(ee)) < 0.5 ? j : ee;
      }
    }
    for (Object.assign(Fe, gb(Fe, F, Math.min(40, w - Fe.then), T), { then: w }); ; ) {
      if (!Fe.b) {
        const { size: ee, a: pe } = Fe;
        if (ee === pe.size) return 0;
        const xe = ee > pe.size ? Math.max(ee, F) : Math.min(ee, F), Ye = qc(pe.size, xe, T ? xr(pe) : null);
        if (Ye === null) return 0;
        Fe.b = sa(Ye);
      }
      const j = Wc(Fe.size, Fe.a.size, Fe.b.size);
      if (j > 0 && j < 1) return j;
      j >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function Hr() {
    const w = performance.now(), T = window.innerHeight, F = window.scrollY;
    if (Math.abs(F - Fe.y) > T) {
      Fe.anchor = Br();
      for (const zt of Fe.views.values()) jr(zt, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else F !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (F - Fe.y) });
    Fe.y = F;
    const j = vs(w), { a: ee } = Fe, pe = Fe.b ?? ee, xe = [ee, pe].map(ar), Ye = (zt) => zt?.a === ee && zt.b === pe && zt.spans.every(([tn, va], ga) => -xe[ga] >= tn && T - xe[ga] <= va);
    Ye(Fe.near) ? Fe.b && Wr(T) : (Fe.near = Ye(Fe.ahead) ? Fe.ahead : qr(ee, pe, T), Fe.ahead = null, rr(Fe.near, T), Ws());
    const { near: at } = Fe, tt = F - Fe.head;
    n.classList.add("zooming"), d.glide(at, xe.map((zt, tn) => zt + at.down[tn]), j, { width: J, top: tt, vh: T }), Wa(xe, j, tt), !Fe.b && Fe.size === D && w - Fe.since > Ob ? Ur() : Fe.frame = requestAnimationFrame(Hr);
  }
  function qr(w, T, F) {
    const j = F * 0.4, ee = [w, T].map(ar).map((Ye) => [-Ye - j, F - Ye + j]), pe = _b(w, T, ee[0], ee[1]), xe = Yr(T, 1, pe);
    return w !== T && xe.push(...Yr(w, 0, pe)), { a: w, b: T, near: pe, items: r, look: p, down: ee.map(([Ye]) => Ye), spans: ee, signs: xe };
  }
  function rr(w, T) {
    const [{ down: F }, j] = [w, T / 2 + T * 0.4], ee = [];
    for (const { index: pe, a: xe, b: Ye } of w.near)
      oi(Math.max(xe.w, xe.h, Ye.w, Ye.h) * devicePixelRatio) && ee.push({ s: r[pe].s, away: Math.abs(Ye.y + Ye.h / 2 - F[1] - j) });
    fe = null, d.want(ee.sort((pe, xe) => pe.away - xe.away).map(({ s: pe }) => pe));
  }
  function Wr(w) {
    if (Fe.ahead) return;
    const { a: T, b: F } = Fe, j = F.size > T.size ? 1 / 0 : 0;
    let ee = !1;
    const pe = xr(F), xe = qc(F.size, j, (Ye) => Fe.views.has(Ye) ? pe(Ye) : ee ? j : (ee = !0, pe(Ye)));
    xe !== null && !ee && (Fe.ahead = qr(F, sa(xe), w));
  }
  function Ws() {
    for (const { el: w } of Fe.signs) w.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: w }) => w));
  }
  function Yr(w, T, F) {
    const j = /* @__PURE__ */ new Map();
    for (const at of F)
      (T ? at.only >= 0 : at.only < 0) && j.set(at.index, at);
    const ee = [];
    if (!j.size) return ee;
    const pe = Math.max(...j.keys()), xe = Math.min(...j.keys()), Ye = w.rows.filter((at) => at.to > xe && at.from <= pe);
    for (const at of Ye.flatMap((tt) => kl(tt, r, J, p))) {
      const tt = j.get(at.at);
      if (!tt) continue;
      const zt = a.makeHead();
      zt.classList.add("adrift"), be(zt, at);
      const tn = T ? tt.b : tt.a;
      at.part && (zt.style.width = at.w + "px"), ee.push({ el: zt, box: tt, right: at.x - tn.x, down: at.top - tn.top });
    }
    return ee;
  }
  function Wa(w, T, F) {
    for (const { el: j, box: ee, right: pe, down: xe } of Fe.signs) {
      const Ye = ee.a.top + w[0], at = ee.a.x + (ee.b.x - ee.a.x) * T + pe, tt = Ye + (ee.b.top + w[1] - Ye) * T + xe + F;
      j.style.transform = "translate(" + at.toFixed(2) + "px," + tt.toFixed(2) + "px)", ee.only && (j.style.opacity = pb(ee.only, T).toFixed(3));
    }
  }
  function ya() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: w } of Fe.signs) w.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Ur() {
    const { a: w, anchor: T } = Fe, F = Math.round(Fe.head - ar(w));
    if (ya(), w.rows !== s) {
      for (const [j, ee] of Array.from(l)) ge(j, ee);
      je(), u.length = 0, s.length = 0;
      for (const j of w.rows) {
        s.push(j);
        for (const ee of kl(j, r, J, p)) o.push(ee);
      }
      h = w.packed, A = w.whole, Ee(W());
    }
    if (pn = null, !te) {
      le = F;
      return;
    }
    window.scrollY !== F && window.scrollTo(0, F), xt = le = window.scrollY, ne = performance.now(), re = 0, ha = { anchor: T, y: window.scrollY }, Ke(), a.laid?.(), ht() && Ft();
  }
  function oa() {
    Fe && (Fe.a = sa(D), Ur());
  }
  async function Sr() {
    const w = ++q;
    K = !0, G({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const Ye = Kn(s, me(), me() + window.innerHeight * (1 + Cl));
      return Ye ? s[Ye[1]].to : 0;
    }, F = [], j = /* @__PURE__ */ new Map(), ee = () => {
      if (!se || window.scrollY <= 0) return F.length >= T();
      const Ye = nr(), at = Ye.filter((tt) => j.has(tt.id)).map((tt) => j.get(tt.id));
      return at.length * 2 > Ye.length && F.length >= Math.max(...at) + 2 * ra().length;
    };
    let pe = null, xe = !1;
    try {
      do {
        const at = await a.fetchPage(pe);
        if (w !== q) return;
        pe === null && (b = at.parts ?? null);
        for (const tt of at.photos) {
          if (se) for (const zt of tt.m ?? [tt]) j.set(zt.id, F.length);
          F.push(tt);
        }
        pe = at.next, ln(at);
      } while (pe !== null && !ee());
      const Ye = se ? nr() : null;
      se = !1, K = !1, E = pe, Y = pe === null, Un(() => {
        r.length = 0, g.length = 0, ye(F);
      }, Ye);
    } catch (Ye) {
      xe = !0, w === q && G({ error: String(Ye) });
    } finally {
      w === q && (xe && (K = !1), G({ loading: !1, count: r.length, exhausted: W(), total: C, tiles: L, stacked: O }), xe || et());
    }
  }
  function Kr() {
    if (!te) return;
    const w = n.clientWidth;
    w === J || w <= 0 || (J = w, Un());
  }
  let Gr = !1, Qt = null, Ca = 0, Vn = null, Ya = !1;
  function $(w, T) {
    const F = n.getBoundingClientRect();
    return { x: w - F.left, y: T - F.top };
  }
  function ze(w) {
    Vn || (Vn = document.createElement("div"), Vn.className = "marquee", n.appendChild(Vn)), Vn.hidden = !1, Vn.style.width = w.right - w.left + "px", Vn.style.height = w.bottom - w.top + "px", Vn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function qe() {
    if (!Qt) return;
    const { x: w, y: T } = $(Qt.cx, Qt.cy);
    if (!Qt.live) {
      if (Math.abs(w - Qt.ax) < Vc && Math.abs(T - Qt.ay) < Vc) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const F = {
      left: Math.min(Qt.ax, w),
      right: Math.max(Qt.ax, w),
      top: Math.min(Qt.ay, T),
      bottom: Math.max(Qt.ay, T)
    };
    ze(F), a.sweepMove(Sl(s, r, J, F, p).map((j) => r[j]));
  }
  function St(w) {
    if (oa(), Ya = !1, !Gr || w.button !== 0 || w.shiftKey) return;
    const { x: T, y: F } = $(w.clientX, w.clientY), ee = Sl(s, r, J, { left: T, top: F, right: T, bottom: F }, p);
    Qt = {
      ax: T,
      ay: F,
      cx: w.clientX,
      cy: w.clientY,
      index: ee.length ? ee[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Nt), window.addEventListener("pointerup", qt), window.addEventListener("pointercancel", qt);
  }
  function Nt(w) {
    Qt && (Qt.cx = w.clientX, Qt.cy = w.clientY, !Ca && (Ca = requestAnimationFrame(() => {
      Ca = 0, qe();
    })));
  }
  function qt(w) {
    if (!Qt) return;
    window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", qt), window.removeEventListener("pointercancel", qt), cancelAnimationFrame(Ca), Ca = 0, Qt.cx = w.clientX, Qt.cy = w.clientY, qe();
    const T = Qt.live;
    Qt = null, Vn && (Vn.hidden = !0), T && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", St);
  function cn(w) {
    const T = w.target.closest(".tile");
    if (T || !d) return T;
    const { x: F, y: j } = $(w.clientX, w.clientY), [ee] = Sl(s, r, J, { left: F, top: j, right: F, bottom: j }, p);
    return ee === void 0 ? null : (Ke(!0), l.get(ee) ?? null);
  }
  function In(w) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const T = w.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], w);
      return;
    }
    const F = cn(w);
    if (!F || !n.contains(F)) return;
    const j = Number(F.dataset.index), ee = r[j];
    ee && a.activate && a.activate(ee, w, F, j);
  }
  n.addEventListener("click", In);
  let sr = null;
  const Xr = matchMedia("(prefers-reduced-motion: reduce)");
  function la(w) {
    const T = Sn.get(w.target.closest(".tile"));
    for (const j of T?.cards ?? []) j.classList.remove("prompt");
    const F = w.type === "pointerover" && w.pointerType === "mouse" && !Xr.matches ? T?.deck : null;
    F !== sr && (sr?.open(!1), F?.open(!0), sr = F);
  }
  n.addEventListener("pointerover", la), n.addEventListener("pointerleave", la);
  const hn = new MutationObserver(m.redraw);
  hn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function wn(w) {
    const T = a.menu && cn(w);
    if (!T) return;
    const F = Number(T.dataset.index);
    r[F] && a.menu(r[F], w, T, F);
  }
  n.addEventListener("contextmenu", wn), window.addEventListener("scroll", Qn, { passive: !0 });
  let Dn = 0;
  const or = new ResizeObserver(() => {
    clearTimeout(Dn), Dn = setTimeout(Kr, 100);
  });
  or.observe(n);
  const Vr = new IntersectionObserver(
    (w) => {
      te && w.some((T) => T.isIntersecting) && Ft();
    },
    { rootMargin: "0px 0px " + Uc + "px 0px" }
  );
  Vr.observe(t);
  let Ys = 3, Mr = 0;
  function xa() {
    !a.readAhead || a.sparing || Ys-- <= 0 || (fe = null, d = rb(n, {
      next: (w) => te ? Vt(w) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Ke();
      },
      idle: Lt,
      lost: () => {
        d = null, ya(), Un(), et(), Mr = setTimeout(() => {
          xa(), et();
        }, Tb);
      }
    }));
  }
  return J = n.clientWidth, Ft(), xa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, T = !1) {
      q++, se = !1;
      for (const F of V?.pictures ?? []) F.complete || F.removeAttribute("src");
      if (a.readAhead && r.length) {
        V = { order: w, beside: T, pictures: [] }, K = !0, Ut = Jt();
        return;
      }
      K = !1, Rn(w, T), Ke(), Ft();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const T = typeof w == "number" ? w : null;
      T !== C && (C = T, he(), G({ total: C }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, T] of pt) a.fillHead(T, o[w], $e(o[w].at));
      if (a.fill)
        for (const [w, T] of l)
          a.fill(T, r[w]), yt(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, T = z, F = S, j = R) {
      V && (Object.assign(V, { order: F, beside: j }), [F, j] = [S, R]);
      const ee = w === p && F === S && j === R;
      if (!(ee && T === z)) {
        if (ee && (Fe || Fr())) {
          kr(T);
          return;
        }
        p = w, z = T, D = As(T), S = F, R = j, J = n.clientWidth, Un(), et();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== te && (te = w, oa(), clearTimeout(nt), w && (window.scrollTo(0, le), Kr(), Ke(!0), H ? this.refresh() : ht() ? Ft() : et()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return H = !te, H ? Promise.resolve() : (V ? this.reset(V.order, V.beside) : Ut = Sr(), Ut);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return se = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const T = (j) => j.id === w || j.m?.some((ee) => ee.id === w);
      let F = 0;
      for (; ; ) {
        for (; F < r.length; F++) if (T(r[F])) return F;
        if (g.length) {
          aa();
          continue;
        }
        if (Y) return -1;
        const j = r.length;
        if (await Ft(), r.length === j) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      Fe && (oa(), Ke(!0));
      const T = l.get(w);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), zb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (oa(); w >= h && !W(); ) {
        const ee = h;
        if (await Ft(), h === ee) break;
      }
      const T = s.find((ee) => ee.to > w);
      if (!T) return null;
      const F = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + T.top - F)), Ke(!0);
      const j = l.get(w);
      return j ? { item: r[w], tile: j } : null;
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
      Gr = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const T = q, F = Dr(r, w, S);
      let j = w;
      for (; !ai(r, j, S); ) j--;
      for (; ; ) {
        const ee = $e(j), pe = r.length;
        if (W() || j + ee.length < pe - Li) return { from: j, day: F, items: ee };
        if (await Ft(), T !== q || r.length === pe) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, T) {
      return r.slice(Math.min(w, T), Math.max(w, T) + 1);
    },
    destroy() {
      q++, te = !1, n.removeEventListener("click", In), n.removeEventListener("pointerover", la), n.removeEventListener("pointerleave", la), hn.disconnect(), m.destroy(), n.removeEventListener("contextmenu", wn), clearTimeout(nt), n.removeEventListener("pointerdown", St), window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", qt), window.removeEventListener("pointercancel", qt), window.removeEventListener("scroll", Qn), or.disconnect(), Vr.disconnect(), clearTimeout(Dn), clearTimeout(Le), clearTimeout(Mr), cancelAnimationFrame(At), cancelAnimationFrame(oe), ya(), d?.destroy(), cancelAnimationFrame(Ca), Vn?.remove();
    }
  };
}
var Ub = /* @__PURE__ */ M("<small> </small>"), Kb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), Gb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function eu(n, t) {
  It(t, !0);
  let a = ae(t, "key", 3, ""), r = ae(t, "grouped", 3, ""), s = ae(t, "total", 3, null), o = ae(t, "triage", 3, !1), l = ae(t, "look", 3, "plain"), i = ae(t, "tall", 3, qs), c = ae(t, "active", 3, !0), u = ae(t, "dated", 3, null), d = ae(t, "dates", 3, "above"), m = ae(t, "excludedDirs", 19, () => []), h = ae(t, "selecting", 3, !1), g = ae(t, "selectedKeys", 19, () => []), k = ae(t, "onActivate", 3, () => {
  }), b = ae(t, "onMenu", 3, null), p = ae(t, "onDay", 3, () => {
  }), x = ae(t, "onOverride", 3, async () => null), S = ae(t, "onExcludeFolder", 3, () => {
  }), R = ae(t, "onState", 3, () => {
  }), z = ae(t, "onSweepStart", 3, () => {
  }), D = ae(t, "onSweepMove", 3, () => {
  }), A = ae(t, "onSweepEnd", 3, () => {
  }), E = /* @__PURE__ */ Z(null), C = /* @__PURE__ */ Z(null), L = /* @__PURE__ */ Z(null), O = null, Y = "", K = "";
  const J = /* @__PURE__ */ B(() => new Set(g())), q = { null: "exclude", exclude: "include", include: "clear" };
  function oe(X) {
    const be = X.toLowerCase().startsWith(Ds.toLowerCase()) ? X.slice(Ds.length + 1) : X;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function G(X) {
    const be = document.createElement("div");
    be.className = "tile-path", X.appendChild(be);
    const je = document.createElement("button");
    je.className = "chip", je.type = "button", X.appendChild(je);
    const $e = document.createElement("button");
    $e.className = "dirchip", $e.type = "button", $e.textContent = "Exclude folder", X.appendChild($e);
  }
  function te(X, be) {
    const je = X.querySelector(".tile-path");
    je && (je.textContent = be.p ? oe(be.p) : "");
    const $e = X.querySelector(".dirchip");
    if ($e) {
      const wt = bd(be.p ?? ""), dt = wt !== "" && Oi(m(), wt);
      $e.hidden = wt === "", $e.disabled = dt, $e.dataset.state = dt ? "exclude" : "none", $e.title = dt ? `Already excluded: ${wt}` : `Exclude everything in ${wt}, subfolders too`;
    }
    const bt = X.querySelector(".chip");
    bt && (bt.dataset.state = be.o || "none", bt.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", bt.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const le = /* @__PURE__ */ B(() => d() === "off" ? null : u()), Me = /* @__PURE__ */ B(() => d() === "beside"), H = P_();
  let V = !0, se = !1;
  function W() {
    if (V && e(E).clientWidth > 0) {
      const X = As(i());
      H.update(O.itemsBetween(0, 1 / 0), e(E).clientWidth, l(), se, e(le), e(Me), X), V = !1;
    }
    return H;
  }
  const ye = (X) => c() ? W().dayAt(X) : void 0;
  let Ee = /* @__PURE__ */ Z(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    V = !0, e(le) && requestIdleCallback(() => {
      e(E) && e(le) && _(Ee, W() && se ? H.months() : []);
    });
  }
  let he = null;
  function me(X) {
    const be = X.target.closest(".tile");
    if (!be || X.ctrlKey || X.altKey || X.metaKey) return;
    const je = Number(be.dataset.index);
    if (X.key === "Tab" && X.shiftKey) {
      e(L).tabIndex = -1, setTimeout(() => e(L).tabIndex = 0);
      return;
    }
    if (X.key === "Enter" || X.key === " " && h()) {
      X.preventDefault(), X.repeat || k()(O.at(je).item, be, je, X.shiftKey);
      return;
    }
    const $e = W().step(je, X.key, window.innerHeight - e(E).offsetTop, he);
    $e && (X.preventDefault(), he = $e.goal, $e.at !== je && Xe($e.at));
  }
  async function Xe(X) {
    ge(X), O.at(X).tile || await O.walkTo(X), O.focus(X);
  }
  function ge(X) {
    const { top: be, height: je, lead: $e } = H.rowOf(X), bt = be - $e, wt = je + $e, dt = h() ? 78 : 14, At = bt + wt + e(E).offsetTop + dt - window.innerHeight;
    window.scrollY > bt ? window.scrollTo(0, bt) : window.scrollY < At && window.scrollTo(0, At);
  }
  function Re() {
    O.finishZoom();
    const X = W().firstBelow(window.scrollY);
    X >= 0 && Xe(X);
  }
  function ce(X) {
    const be = X.target.closest(".tile"), je = be && O.at(Number(be.dataset.index)).item;
    if (!je) return;
    const $e = je.d ? pr(je.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", je.n > 1 ? `${$e}, stack of ${je.n}` : $e);
  }
  function we() {
    e(L).tabIndex = 0, e(L).addEventListener("focus", Re), e(E).addEventListener("keydown", me), e(E).addEventListener("pointerdown", () => he = null), e(E).addEventListener("focusin", ce);
  }
  function Ve(X) {
    const be = document.createElement("span");
    be.className = "tick", X.appendChild(be);
  }
  function it(X, be) {
    X.dataset.selected = e(J).has(Jo(be)) ? "on" : "off";
  }
  function Se() {
    const X = document.createElement("div");
    X.className = "day", X.setAttribute("role", "heading"), X.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const je = document.createElement("button");
    return je.type = "button", je.className = "day-all", je.tabIndex = -1, X.append(be, je), X;
  }
  function ke(X, be, je, $e) {
    const bt = iv(be, je);
    X.replaceChildren(...["date", "weekday", "month", "year"].map((wt) => {
      const dt = document.createElement("span");
      return dt.className = wt, dt.textContent = bt[wt], dt;
    })), X.classList.toggle("first", je), X.classList.toggle("leads", $e);
  }
  let Ue = /* @__PURE__ */ Z(
    null
    // the next part that is folded away
  ), We = /* @__PURE__ */ Z(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ct(X, be) {
    const je = e(We).find((wt) => wt.t === be), $e = document.createElement("strong");
    $e.textContent = je?.title ?? "";
    const bt = document.createElement("span");
    bt.textContent = je?.about ?? "", X.replaceChildren($e, ` ${je?.photos.toLocaleString() ?? ""}`, bt), X.title = "";
  }
  function rt(X, { day: be, month: je, w: $e, beside: bt, leads: wt, part: dt = 0 }, At) {
    X.classList.toggle("beside", bt === !0), X.classList.toggle("part", dt > 0);
    const [Le, ve] = X.children;
    if (Le.disabled = dt > 0, dt) return ct(Le, dt);
    bt ? ke(Le, be, je, wt) : Le.replaceChildren(...cv(be, je, $e).flatMap(([ft, Et], lt) => {
      const st = document.createElement("strong");
      return st.textContent = ft, [lt ? " · " : "", st, Et && " " + Et];
    }));
    const Ae = be ? pr(be) : "No date";
    Le.title = h() || !be ? "" : `See only ${Ae}`;
    const Ke = h() ? At.filter((ft) => e(J).has(Jo(ft))).length : 0, Ne = Ke ? Ke === At.length ? "all" : "some" : "none";
    ve.dataset.state = Ne, ve.title = Ne === "all" ? "Deselect the whole day" : "Select the whole day", ve.setAttribute("aria-label", `Select the whole day, ${Ae}`), ve.setAttribute("aria-pressed", Ne === "some" ? "mixed" : String(Ne === "all"));
  }
  bn(() => (O = Yb(e(E), e(C), {
    fetchPage: (X) => t.fetchPage(X),
    thumbHash: Ri,
    average: eg,
    readAhead: !o(),
    sparing: yn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? G : Ve,
    fill: o() ? te : it,
    look: _n(() => l()),
    tall: _n(() => i()),
    order: _n(() => e(le)),
    beside: _n(() => e(Me)),
    folded: (X, be) => {
      _(Ue, X, !0), _(We, be ?? []);
    },
    makeHead: Se,
    fillHead: rt,
    head: ({ day: X, at: be, part: je }, $e) => {
      !je && $e.target.closest(".day-all, .day-name") && p()(X, be);
    },
    laid: de,
    menu: b() ? (X, be, je, $e) => {
      be.preventDefault(), b()(X, je, $e, be.clientX, be.clientY);
    } : null,
    onState: (X) => {
      se = X.exhausted ?? se, de(), R()(X);
    },
    sweepStart: (X, be) => z()(X, be),
    sweepMove: (X) => D()(X),
    sweepEnd: () => A()(),
    activate: async (X, be, je, $e) => {
      if (be.target.closest(".dirchip")) {
        S()(X);
        return;
      }
      if (!be.target.closest(".chip")) {
        k()(X, je, $e, be.shiftKey);
        return;
      }
      const bt = q[X.o ?? "null"];
      X.o = await x()(X, bt), te(je, X);
    }
  }), Y = a(), K = r(), O.setSweeping(h()), O.setActive(c()), o() || we(), () => O?.destroy())), Pt(() => {
    O?.setSweeping(h());
  }), Pt(() => {
    const X = a(), be = r(), je = s(), $e = c(), bt = l(), wt = i(), dt = e(le), At = e(Me);
    O && (O.setActive($e), $e && (V = !0, X !== Y ? (Y = X, _(Ee, []), O.setLook(bt, wt), O.reset(dt, At)) : (O.setLook(bt, wt, dt, At), be !== K && O.regroup()), K = be, je !== null && O.setTotal(je)));
  });
  function Tt() {
    O?.finishZoom();
  }
  function Ie(X) {
    return O?.walkTo(X);
  }
  function Qe() {
    return O?.refresh();
  }
  function fe(X) {
    return O?.at(X);
  }
  function _e(X) {
    O?.focus(X);
  }
  async function Te(X) {
    return await O?.indexOf(X) ?? -1;
  }
  function Be(X) {
    O?.flash(X);
  }
  function nt(X, be) {
    return O?.itemsBetween(X, be) ?? [];
  }
  async function ot(X) {
    return await O?.dayAround(X) ?? { from: X, day: null, items: [] };
  }
  let xt = "";
  Pt(() => {
    const X = m().join(`
`);
    !O || X === xt || (xt = X, O.refill());
  });
  let ne = null, re = !1;
  Pt(() => {
    const X = g(), be = h();
    !O || X === ne && be === re || (ne = X, re = be, O.refill());
  });
  var Ce = {
    finishZoom: Tt,
    walkTo: Ie,
    refresh: Qe,
    tileAt: fe,
    focusTile: _e,
    indexOf: Te,
    flash: Be,
    itemsBetween: nt,
    dayAround: ot
  }, De = Gb();
  Ct("resize", vn, () => V = !0);
  var gt = Je(De);
  {
    var yt = (X) => {
      {
        let be = /* @__PURE__ */ B(() => !c());
        I_(X, {
          dayAt: ye,
          get months() {
            return e(Ee);
          },
          get hidden() {
            return e(be);
          }
        });
      }
    };
    U(gt, (X) => {
      e(le) && X(yt);
    });
  }
  var He = v(gt, 2);
  Yn(He, (X) => _(L, X), () => e(L));
  var Oe = v(He, 2);
  let ut;
  var pt = f(Oe);
  Yn(pt, (X) => _(C, X), () => e(C)), Yn(Oe, (X) => _(E, X), () => e(E));
  var kt = v(Oe, 2);
  {
    var mt = (X) => {
      const be = /* @__PURE__ */ B(() => e(We).find((Ne) => Ne.t === e(Ue))), je = /* @__PURE__ */ B(() => e(We).filter((Ne) => Ne.t > e(Ue)));
      var $e = Kb(), bt = f($e), wt = f(bt), dt = v(wt), At = f(dt), Le = v(bt, 2), ve = f(Le), Ae = v(Le, 2);
      {
        var Ke = (Ne) => {
          var ft = Ub(), Et = f(ft);
          N((lt) => I(Et, `Then ${lt ?? ""}`), [
            () => e(je).map((lt) => `${lt.photos.toLocaleString()} ${lt.title.toLowerCase()}`).join(", ")
          ]), y(Ne, ft);
        };
        U(Ae, (Ne) => {
          e(je).length && Ne(Ke);
        });
      }
      N(
        (Ne, ft) => {
          I(wt, `Show ${Ne ?? ""} more: `), I(At, ft), I(ve, e(be)?.about);
        },
        [
          () => e(be)?.photos.toLocaleString(),
          () => e(be)?.title.toLowerCase()
        ]
      ), Q("click", bt, () => O.unfold()), y(X, $e);
    };
    U(kt, (X) => {
      e(Ue) !== null && c() && X(mt);
    });
  }
  return N(() => {
    ue(He, "hidden", !c()), ut = Ge(Oe, 1, "canvas", null, ut, { selecting: h() }), ue(Oe, "hidden", !c());
  }), y(n, De), Dt(Ce);
}
jt(["click"]);
const Ud = "photos.stack", tu = { on: !0, level: null };
function Xb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...tu };
  }
  return t === null || typeof t != "object" ? { ...tu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Vb() {
  return Xb(localStorage.getItem(Ud));
}
function nu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Ud, JSON.stringify(a)), a;
}
function Jb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Ll(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Zb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Qb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), $b = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), ew = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), tw = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), nw = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), aw = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), rw = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), sw = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function ow(n, t) {
  It(t, !0);
  let a = ae(t, "rows", 19, () => []), r = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), o = ae(t, "picked", 3, null), l = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function c(k) {
    const b = t.screen.id === 0 && r().find((p) => p.predicate === k.key)?.term;
    return b ? Go(b) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ B(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : wd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var m = ua(), h = Je(m);
  {
    var g = (k) => {
      var b = sw(), p = f(b), x = f(p), S = f(x);
      {
        var R = (L) => {
          var O = Zb();
          y(L, O);
        };
        U(S, (L) => {
          e(i) && L(R);
        });
      }
      var z = v(S), D = f(z), A = v(z, 3);
      {
        var E = (L) => {
          var O = Qb(), Y = f(O);
          N(() => I(Y, t.screen.heading[1])), y(L, O);
        };
        U(A, (L) => {
          t.screen.heading[1] && L(E);
        });
      }
      var C = v(p);
      Mt(C, 21, a, Ia, (L, O, Y) => {
        const K = /* @__PURE__ */ B(() => e(u).get(e(O).key));
        var J = rw();
        let q;
        var oe = f(J);
        {
          var G = (ge) => {
            const Re = /* @__PURE__ */ B(() => l().has(e(O).key));
            var ce = ew(), we = f(ce);
            let Ve;
            var it = f(we);
            {
              var Se = (ke) => {
                var Ue = $b();
                y(ke, Ue);
              };
              U(it, (ke) => {
                e(Re) && ke(Se);
              });
            }
            N(
              (ke) => {
                Ve = Ge(we, 1, "check svelte-1v3p82v", null, Ve, { on: e(Re) }), ue(we, "aria-checked", e(Re)), ue(we, "aria-label", `Tick ${ke ?? ""}`);
              },
              [() => c(e(O))]
            ), Q("click", we, (ke) => {
              ke.stopPropagation(), t.oncheck(e(O), Y, ke.shiftKey);
            }), y(ge, ce);
          };
          U(oe, (ge) => {
            e(i) && ge(G);
          });
        }
        var te = v(oe), le = f(te), Me = f(le);
        {
          var H = (ge) => {
            var Re = tw(), ce = f(Re);
            N(() => {
              ue(Re, "aria-label", d[e(K)]), ue(ce, "d", e(K) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ge, Re);
          };
          U(Me, (ge) => {
            e(K) && ge(H);
          });
        }
        var V = v(le, 2);
        {
          var se = (ge) => {
            var Re = nw(), ce = f(Re);
            N(
              (we) => {
                ue(Re, "aria-pressed", o() === e(O).key), I(ce, we);
              },
              [() => c(e(O))]
            ), y(ge, Re);
          }, W = (ge) => {
            var Re = gn();
            N((ce) => I(Re, ce), [() => c(e(O))]), y(ge, Re);
          };
          U(V, (ge) => {
            t.screen.sheet !== !1 ? ge(se) : ge(W, -1);
          });
        }
        var ye = v(te), Ee = f(ye), de = v(ye), he = f(de), me = v(de);
        {
          var Xe = (ge) => {
            var Re = aw(), ce = f(Re);
            N(() => I(ce, e(O).detail ?? "")), y(ge, Re);
          };
          U(me, (ge) => {
            t.screen.heading[1] && ge(Xe);
          });
        }
        N(
          (ge, Re) => {
            q = Ge(J, 1, "svelte-1v3p82v", null, q, {
              picked: o() === e(O).key,
              clickable: t.screen.sheet !== !1
            }), Ge(le, 1, `mark ${e(K) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(le, "title", d[e(K)] ?? ""), I(Ee, ge), I(he, Re);
          },
          [() => _t(e(O).paths), () => Jn(e(O).bytes)]
        ), Q("click", J, () => t.onpick(e(O))), y(L, J);
      }), N(() => I(D, t.screen.heading[0] ?? "")), y(k, b);
    };
    U(h, (k) => {
      a().length && k(g);
    });
  }
  y(n, m), Dt();
}
jt(["click"]);
var lw = /* @__PURE__ */ Xn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), iw = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), cw = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), uw = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function au(n, t) {
  It(t, !0);
  let a = ae(t, "error", 3, !1), r = ae(t, "action", 3, null), s = ae(t, "onclose", 3, () => {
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
  var u = uw();
  let d;
  var m = f(u);
  {
    var h = (R) => {
      var z = lw();
      y(R, z);
    };
    U(m, (R) => {
      a() && R(h);
    });
  }
  var g = v(m, 2), k = f(g), b = v(g, 2);
  {
    var p = (R) => {
      var z = iw(), D = f(z);
      N(() => I(D, r().label)), Q("click", z, () => {
        r().run(), s()();
      }), y(R, z);
    };
    U(b, (R) => {
      r() && R(p);
    });
  }
  var x = v(b, 2);
  {
    var S = (R) => {
      var z = cw();
      Q("click", z, () => s()()), y(R, z);
    };
    U(x, (R) => {
      a() && R(S);
    });
  }
  Tn(u, (R) => An?.(R)), N(() => {
    d = Ge(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), I(k, t.text);
  }), Ct("pointerenter", u, i), Ct("pointerleave", u, c), Q("focusin", u, i), Q("focusout", u, c), wa(1, u, () => Is, () => ({ duration: 180 })), wa(2, u, () => Is, () => ({ duration: 120 })), y(n, u), Dt();
}
jt(["focusin", "focusout", "click"]);
var dw = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), fw = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), hw = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), vw = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), gw = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), pw = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), mw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), _w = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), bw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), ww = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), yw = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function xw(n, t) {
  It(t, !0);
  let a = ae(t, "version", 3, 0), r = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), o = ae(t, "busy", 3, !1), l = /* @__PURE__ */ Z(Wt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Z(Wt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Z(Wt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Z(Wt(/* @__PURE__ */ new Set()));
  async function d(x) {
    _(c, new Set(e(c)).add(x), !0);
    const S = await t.onload(x), R = new Map(e(l)), z = new Set(e(u));
    S ? (R.set(x, S), z.delete(x)) : z.add(x), _(l, R, !0), _(u, z, !0), _(c, new Set([...e(c)].filter((D) => D !== x)), !0);
  }
  function m(x) {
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
  const g = /* @__PURE__ */ B(() => {
    const x = [], S = (A, E, C, L, O, Y) => {
      const K = e(l).get(A), J = e(i).has(A);
      if (x.push({
        key: A,
        name: E,
        depth: C,
        paths: L,
        bytes: O,
        deeper: Y,
        expanded: J,
        here: K?.here ?? null,
        truncated: !!K?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Oi(r(), A)
      }), !(!J || !K))
        for (const q of K.children)
          S(q.path, q.name, C + 1, q.paths, q.bytes, q.deeper);
    }, R = e(l).get(t.root), z = R ? R.children.reduce((A, E) => A + E.paths, 0) + R.here.paths : 0, D = R ? R.children.reduce((A, E) => A + E.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, z, D, !0), x;
  }), k = 8;
  var b = yw(), p = v(f(b), 2);
  Mt(p, 17, () => e(g), (x) => x.key, (x, S) => {
    var R = ww(), z = Je(R);
    let D;
    var A = f(z);
    let E;
    var C = v(A, 2);
    {
      var L = (de) => {
        var he = fw(), me = f(he);
        {
          var Xe = (Re) => {
            var ce = gn("…");
            y(Re, ce);
          }, ge = (Re) => {
            var ce = dw(), we = f(ce);
            N(() => ue(we, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Re, ce);
          };
          U(me, (Re) => {
            e(S).loading ? Re(Xe) : Re(ge, -1);
          });
        }
        N(() => {
          ue(he, "aria-expanded", e(S).expanded), ue(he, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ue(he, "title", e(S).expanded ? "Close" : "Open");
        }), Q("click", he, () => m(e(S).key)), y(de, he);
      }, O = (de) => {
        var he = hw();
        y(de, he);
      };
      U(C, (de) => {
        e(S).deeper ? de(L) : de(O, -1);
      });
    }
    var Y = v(C, 2);
    {
      var K = (de) => {
        var he = vw(), me = f(he);
        N(() => I(me, e(S).key)), y(de, he);
      }, J = (de) => {
        var he = gw(), me = f(he);
        N(() => {
          ue(he, "title", `Show the kept files in ${e(S).key ?? ""}`), I(me, e(S).name);
        }), Q("click", he, () => t.onpick(e(S))), y(de, he);
      };
      U(Y, (de) => {
        e(S).depth === 0 ? de(K) : de(J, -1);
      });
    }
    var q = v(Y, 2), oe = f(q), G = v(q, 2), te = f(G), le = v(G, 2), Me = f(le);
    {
      var H = (de) => {
        var he = pw();
        N(() => {
          he.disabled = o() || e(S).excluded, ue(he, "aria-label", `Exclude ${e(S).name ?? ""}`), ue(he, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), Q("click", he, () => t.onexclude(e(S))), y(de, he);
      };
      U(Me, (de) => {
        e(S).depth > 0 && de(H);
      });
    }
    var V = v(z, 2);
    {
      var se = (de) => {
        var he = mw();
        let me;
        N((Xe) => me = Yt(he, "", me, Xe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), y(de, he);
      }, W = (de) => {
        var he = _w();
        let me;
        var Xe = f(he);
        N(
          (ge, Re, ce) => {
            me = Yt(he, "", me, ge), I(Xe, `${Re ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => _t(e(S).here.paths),
            () => Jn(e(S).here.bytes)
          ]
        ), y(de, he);
      };
      U(V, (de) => {
        e(S).expanded && e(S).failed ? de(se) : e(S).expanded && e(S).here && e(S).here.paths > 0 && de(W, 1);
      });
    }
    var ye = v(V, 2);
    {
      var Ee = (de) => {
        var he = bw();
        let me;
        N((Xe) => me = Yt(he, "", me, Xe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), y(de, he);
      };
      U(ye, (de) => {
        e(S).truncated && de(Ee);
      });
    }
    N(
      (de, he, me) => {
        D = Ge(z, 1, "row svelte-pucy57", null, D, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), E = Yt(A, "", E, de), I(oe, he), I(te, me);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => _t(e(S).paths),
        () => Jn(e(S).bytes)
      ]
    ), y(x, R);
  }), y(n, b), Dt();
}
jt(["click"]);
var kw = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Sw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Mw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Ew = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Tw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Aw = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Rw = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Pw = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function zw(n, t) {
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
        ["headerSide", "Sides", 0, (K) => Math.floor(K / 2), 1],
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
  let i = /* @__PURE__ */ Z(Wt(pv())), c = /* @__PURE__ */ Z(!0), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(Wt(Pi())), m = /* @__PURE__ */ Z(Wt(window.innerWidth));
  const h = (K) => e(d) === "light" ? K.light : K.dark, g = (K) => K in ns ? ns : vr, k = (K) => `rgba(${K.r}, ${K.g}, ${K.b}, ${K.a})`, b = /* @__PURE__ */ B(() => JSON.stringify(e(i), null, 2));
  bn(() => {
    const K = localStorage.getItem(a);
    if (K)
      try {
        _(i, _l(JSON.parse(K)), !0);
        return;
      } catch {
      }
    Ei();
  });
  function p(K) {
    _(i, _l({ ...e(i), ...K }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function x(K) {
    _(i, _l(K), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function S(K) {
    p({ [K]: g(K)[K] });
  }
  function R() {
    _(d, zi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), _(u, !0);
  }
  var D = Pw();
  let A;
  var E = f(D), C = v(f(E), 4), L = f(C), O = v(E, 2);
  {
    var Y = (K) => {
      var J = Rw();
      {
        const Ve = (Se, ke = Xt, Ue = Xt, We = Xt) => {
          var ct = kw();
          let rt;
          N(() => {
            rt = Ge(ct, 1, "undo svelte-1hh0fwb", null, rt, { idle: !Ue() }), ue(ct, "aria-label", `Reset ${ke() ?? ""}`);
          }), Q("click", ct, function(...Tt) {
            We()?.apply(this, Tt);
          }), y(Se, ct);
        };
        var q = v(f(J), 2);
        Mt(q, 17, () => r, Ia, (Se, ke) => {
          var Ue = Mw(), We = f(Ue), ct = f(We), rt = v(We, 2), Tt = f(rt), Ie = v(rt, 2);
          Mt(Ie, 17, () => e(ke).rows, Ia, (Qe, fe) => {
            var _e = /* @__PURE__ */ B(() => ls(e(fe), 5));
            let Te = () => e(_e)[0], Be = () => e(_e)[1], nt = () => e(_e)[2], ot = () => e(_e)[3], xt = () => e(_e)[4];
            const ne = /* @__PURE__ */ B(() => e(i)[Te()] !== g(Te())[Te()]), re = /* @__PURE__ */ B(() => typeof ot() == "function" ? ot()(e(m)) : ot());
            var Ce = Sw();
            let De;
            var gt = f(Ce), yt = f(gt), He = v(gt, 2), Oe = v(He, 2), ut = v(Oe, 2);
            Ve(ut, Be, () => e(ne), () => () => S(Te())), N(() => {
              De = Ge(Ce, 1, "row svelte-1hh0fwb", null, De, { moved: e(ne) }), I(yt, Be()), ue(He, "min", nt()), ue(He, "max", e(re)), ue(He, "step", xt()), ue(He, "aria-label", Be()), hr(He, e(i)[Te()]), ue(Oe, "min", nt()), ue(Oe, "max", e(re)), ue(Oe, "step", xt()), ue(Oe, "aria-label", `${Be() ?? ""} value`), hr(Oe, e(i)[Te()]);
            }), Q("input", He, (pt) => p({ [Te()]: Number(pt.currentTarget.value) })), Q("input", Oe, (pt) => p({ [Te()]: Number(pt.currentTarget.value) })), y(Qe, Ce);
          }), N(() => {
            I(ct, e(ke).title), I(Tt, e(ke).note);
          }), y(Se, Ue);
        });
        var oe = v(q, 2), G = f(oe), te = v(oe, 2), le = f(te), Me = v(te, 2);
        Mt(Me, 17, () => gv, Ia, (Se, ke) => {
          const Ue = /* @__PURE__ */ B(() => h(e(ke))), We = /* @__PURE__ */ B(() => e(i)[e(Ue)]), ct = /* @__PURE__ */ B(() => e(ke).base[e(Ue)]);
          var rt = Tw(), Tt = f(rt), Ie = f(Tt), Qe = v(Ie), fe = f(Qe), _e = v(Tt, 2), Te = f(_e), Be = v(_e, 2);
          Mt(Be, 17, () => o, Ia, (ne, re) => {
            var Ce = /* @__PURE__ */ B(() => ls(e(re), 3));
            let De = () => e(Ce)[0], gt = () => e(Ce)[1], yt = () => e(Ce)[2];
            const He = /* @__PURE__ */ B(() => e(We)[De()] !== e(ct)[De()]);
            var Oe = Ew();
            let ut;
            var pt = f(Oe), kt = f(pt), mt = v(pt, 2), X = v(mt, 2), be = v(X, 2);
            Ve(be, gt, () => e(He), () => () => p({
              [e(Ue)]: { ...e(We), [De()]: e(ct)[De()] }
            })), N(() => {
              ut = Ge(Oe, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), I(kt, gt()), ue(mt, "max", yt()), ue(mt, "step", yt() === 1 ? 0.01 : 1), ue(mt, "aria-label", `${e(d) ?? ""} ${s[e(ke).dark].title ?? ""} ${gt() ?? ""}`), hr(mt, e(We)[De()]), ue(X, "max", yt()), ue(X, "step", yt() === 1 ? 0.01 : 1), ue(X, "aria-label", `${e(d) ?? ""} ${s[e(ke).dark].title ?? ""} ${gt() ?? ""} value`), hr(X, e(We)[De()]);
            }), Q("input", mt, (je) => p({
              [e(Ue)]: {
                ...e(We),
                [De()]: Number(je.currentTarget.value)
              }
            })), Q("input", X, (je) => p({
              [e(Ue)]: {
                ...e(We),
                [De()]: Number(je.currentTarget.value)
              }
            })), y(ne, Oe);
          });
          var nt = v(Be, 2);
          let ot;
          var xt = f(nt);
          N(
            (ne, re) => {
              I(Ie, `${s[e(ke).dark].title ?? ""} `), I(fe, e(d)), I(Te, s[e(ke).dark].note), ot = Yt(nt, "", ot, ne), I(xt, re);
            },
            [
              () => ({ background: k(e(We)) }),
              () => k(e(We))
            ]
          ), y(Se, rt);
        });
        var H = v(Me, 2), V = v(f(H), 4);
        let it;
        var se = f(V), W = f(se), ye = v(se, 2);
        Ve(ye, () => "Blur at the edge", () => e(i).blurEdge !== ns.blurEdge, () => () => S("blurEdge"));
        var Ee = v(H, 2), de = v(f(Ee), 4);
        Mt(de, 21, () => l, Ia, (Se, ke) => {
          var Ue = /* @__PURE__ */ B(() => ls(e(ke), 2));
          let We = () => e(Ue)[0], ct = () => e(Ue)[1];
          var rt = Aw(), Tt = f(rt), Ie = f(Tt), Qe = v(Tt);
          N(() => {
            I(Ie, We()), I(Qe, ` — ${ct() ?? ""}`);
          }), y(Se, rt);
        });
        var he = v(Ee, 2), me = v(f(he), 4), Xe = f(me), ge = v(Xe, 2), Re = v(ge, 2), ce = f(Re), we = v(me, 2);
        N(() => {
          I(G, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), I(le, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), it = Ge(V, 1, "row toggle svelte-1hh0fwb", null, it, { moved: e(i).blurEdge !== ns.blurEdge }), Dh(W, e(i).blurEdge), I(ce, e(u) ? "Copied" : "Copy"), hr(we, e(b));
        }), Q("click", te, R), Q("change", W, (Se) => p({ blurEdge: Se.currentTarget.checked })), Q("click", Xe, () => x(vr)), Q("click", ge, () => x(ns)), Q("click", Re, z);
      }
      y(K, J);
    };
    U(O, (K) => {
      e(c) && K(Y);
    });
  }
  N(() => {
    A = Ge(D, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), ue(C, "title", e(c) ? "Fold away" : "Open"), I(L, e(c) ? "–" : "+");
  }), rd("innerWidth", (K) => _(m, K, !0)), Q("click", C, () => _(c, !e(c))), y(n, D), Dt();
}
jt(["click", "input", "change"]);
function Nl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Ow(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Cw(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Lw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Nw = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Iw = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Dw = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Fw = /* @__PURE__ */ M("<h2> </h2>"), jw = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Bw = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Hw = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), qw = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), Ww = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Yw = /* @__PURE__ */ M("<!> <!> <!>", 1), Uw = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Kw = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Gw = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Xw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Vw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Jw = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Zw = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Qw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), $w = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), ey = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), ty = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), ny = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), ay = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function ry(n, t) {
  It(t, !0);
  const a = location.pathname === "/tune", r = new ip("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ B(() => r.current ? Cm : U1);
  let o = /* @__PURE__ */ Z("grid"), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Z(Wt([])), u = /* @__PURE__ */ Z(null), d = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(Wt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Z(null), g = /* @__PURE__ */ Z(null), k = /* @__PURE__ */ Z(null), b = /* @__PURE__ */ Z(null), p = /* @__PURE__ */ Z(null), x = /* @__PURE__ */ Z(!1), S = /* @__PURE__ */ Z(!1), R = /* @__PURE__ */ Z(!1), z = /* @__PURE__ */ Z(!1), D = /* @__PURE__ */ Z(Wt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ Z(null), E = /* @__PURE__ */ Z(null), C = /* @__PURE__ */ Z(null), L = /* @__PURE__ */ Z(0);
  function O() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let Y = /* @__PURE__ */ Z(null), K = /* @__PURE__ */ Z(Wt(O())), J = /* @__PURE__ */ Z("newest");
  const q = /* @__PURE__ */ B(() => e(J) === "newest" || e(J) === "oldest");
  let oe = /* @__PURE__ */ Z(Wt(
    Rp()
    // how much each style counts in Best photos, remembered too
  ));
  const G = /* @__PURE__ */ B(() => e(Y)?.mix?.sorts.includes(e(J)) ? e(Y).mix.groups : null);
  let te = /* @__PURE__ */ Z(Wt(
    uv()
    // "above" their days, "beside" them, or "off"
  )), le = /* @__PURE__ */ Z(Wt(Vb())), Me = /* @__PURE__ */ Z(Wt(
    g1()
    // how large the photographs are drawn, remembered too
  )), H = /* @__PURE__ */ Z(null), V = /* @__PURE__ */ Z(null), se = /* @__PURE__ */ Z(null), W = /* @__PURE__ */ Z(null), ye = /* @__PURE__ */ Z(Wt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ee = /* @__PURE__ */ B(() => e(se) ? e(W) : e(V)), de = /* @__PURE__ */ B(() => e(se) ? e(ye) : e(D)), he = /* @__PURE__ */ B(() => e(o) === "grid" && !e(se) && e(D).total === null ? e(E) : null);
  let me = /* @__PURE__ */ Z(null), Xe = /* @__PURE__ */ Z(!1), ge = /* @__PURE__ */ Z(Wt([])), Re = /* @__PURE__ */ Z(null), ce = null;
  const we = /* @__PURE__ */ B(() => hc[e(l)]), Ve = /* @__PURE__ */ B(() => e(we).table !== !1), it = /* @__PURE__ */ B(() => e(Ve) || e(we).tree === !0), Se = /* @__PURE__ */ B(() => e(we).sheet !== !1 && (e(d) !== null || !e(it))), ke = /* @__PURE__ */ B(() => ({
    sort: e(J),
    ...e(G) && { mix: mc(pc(e(oe), e(G))) },
    ...Object.fromEntries(Object.entries(e(K)).filter(([, P]) => P.length > 0))
  })), Ue = /* @__PURE__ */ B(() => ({ ...e(ke), ...Ll(e(le)) })), We = /* @__PURE__ */ B(() => e(K).kind?.length ? { kind: e(K).kind } : {}), ct = /* @__PURE__ */ B(() => ({ sort: "oldest", day: e(se)?.day, ...e(We) })), rt = /* @__PURE__ */ B(() => ({ ...e(ct), ...Ll(e(le)) })), Tt = /* @__PURE__ */ B(() => e(le).on ? "deck" : "plain"), Ie = /* @__PURE__ */ B(() => e(ge).map((P) => P.key)), Qe = /* @__PURE__ */ B(() => T_(e(ge))), fe = /* @__PURE__ */ B(() => qd(e(le)));
  Pt(() => {
    e(fe), _n(() => {
      _(ge, [], !0), e(
        C
        // it would bring back stacks that are gone
      )?.undo && _(C, null);
    });
  }), Pt(() => {
    e(Ue), _n(() => {
      _(Re, null);
    });
  });
  const _e = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Te = /* @__PURE__ */ B(() => _e(e(ke))), Be = /* @__PURE__ */ B(() => _e(e(Ue))), nt = /* @__PURE__ */ B(() => e(we).rule === !1 || e(m).size === 0 ? [] : e(c).filter((P) => e(m).has(P.key)).map((P) => e(we).toRule(P, e(i))).filter((P) => P && wd(e(g)?.rules ?? [], P) !== "exclude")), ot = /* @__PURE__ */ B(() => (e(g)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), xt = nv();
  function ne(P, ie = null) {
    const { text: Pe, again: vt, soon: Ot } = e0(P, yn);
    if (yn && ie && vt && e(o) === "grid" && !e(se) && e(D).total === null) {
      const $t = String(P).includes("/api/") ? "Your photos did not load" : Pe;
      _(
        E,
        {
          text: $t,
          soon: Ot,
          retries: new Set(e(E)?.retries).add(ie)
        },
        !0
      );
      return;
    }
    const rn = new Set(e(A)?.retries);
    ie && vt && rn.add(ie), _(A, { text: Pe, retries: rn }, !0);
  }
  function re() {
    const { retries: P } = e(A);
    _(A, null);
    for (const ie of P) ie();
  }
  function Ce() {
    for (const P of e(E).retries) P();
  }
  Pt(() => {
    if (!e(he)?.soon) return;
    const P = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(P);
  });
  async function De(P, ie = null) {
    try {
      return e(A)?.retries.size || _(A, null), await P();
    } catch (Pe) {
      return ne(Pe, ie), null;
    }
  }
  function gt(P, { undo: ie = null } = {}) {
    _(C, { text: P, undo: ie }, !0);
  }
  const yt = () => e(Ee)?.refresh();
  async function He(P) {
    const ie = await P;
    return e(A)?.retries.has(yt) && _(A, null), ie;
  }
  function Oe({ error: P, ...ie }) {
    return P && ne(P, yt), ie;
  }
  const ut = id(
    () => {
      _(S, !0), De(async () => {
        const P = e(d), ie = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Pe, value: vt } = await xt(() => Kt.counts(P, ie));
        Pe || (_(g, vt, !0), _(k, P, !0));
      }).finally(() => {
        _(S, !1);
      });
    },
    220
  );
  async function pt() {
    _(b, "loading");
    const P = await De(() => Kt.files());
    _(b, P, !0), _(x, !1), _(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function kt(P = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      _(c, [], !0);
      return;
    }
    _(z, !0);
    const ie = e(we).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (ie.live = "1");
    const Pe = await De(() => Kt.screen(e(we).name, ie));
    _(c, Pe?.rows ?? [], !0), _(z, !1);
  }
  let mt = !1;
  Pt(() => {
    e(l), e(o), _n(() => {
      _(u, null), _(d, null), _(i, null), bt(), e(o) === "triage" && (kt(), ut.now(), mt || (mt = !0, pt()));
    });
  }), Pt(() => {
    e(i), _n(() => {
      e(o) === "triage" && (bt(), kt());
    });
  });
  async function X() {
    await De(
      async () => {
        _(Y, await Kt.facets(), !0);
      },
      X
    );
  }
  bn(X), Pt(() => {
    if (!e(Y)) return;
    const P = e(Y).stacking?.levels ?? [];
    _n(() => {
      const ie = Jb(e(le), P);
      ie !== e(le) && _(le, nu(ie), !0);
    });
  });
  function be(P, ie) {
    _(K, { ...e(K), [P]: ie }, !0);
  }
  function je(P) {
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
  function $e(P, ie, Pe) {
    const vt = new Set(e(m)), Ot = !vt.has(P.key), rn = Pe && e(h) !== null ? e(c).findIndex((an) => an.key === e(h)) : -1, [$t, en] = rn < 0 ? [ie, ie] : rn < ie ? [rn, ie] : [ie, rn];
    for (let an = $t; an <= en; an++)
      Ot ? vt.add(e(c)[an].key) : vt.delete(e(c)[an].key);
    _(m, vt, !0), _(h, P.key, !0);
  }
  function bt() {
    _(m, /* @__PURE__ */ new Set(), !0), _(h, null);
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
    ), pi(L), await kt(), ut.now();
  }
  async function Le() {
    if (!e(d)) return;
    _(R, !0);
    const P = e(d).at === "end" ? void 0 : 0, ie = await De(() => Kt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      },
      P
    ));
    _(R, !1), ie && (_(d, null), _(u, null), await At());
  }
  async function ve() {
    const P = e(nt);
    if (!P.length) {
      bt();
      return;
    }
    _(R, !0);
    for (const ie of P)
      if (!await De(() => Kt.addRule({
        column: ie.column,
        op: ie.op,
        value: ie.value,
        decision: "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      }))) break;
    _(R, !1), bt(), _(d, null), _(u, null), await At();
  }
  async function Ae(P) {
    if (!P || Oi(e(ot), P)) return;
    _(R, !0);
    const ie = await De(() => Kt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(we).id} ${e(we).title}`
    }));
    _(R, !1), ie && await At();
  }
  const Ke = (P) => Ae(bd(P.p ?? "")), Ne = (P) => Ae(P.key);
  async function ft(P) {
    _(R, !0), await De(() => Kt.deleteRule(P.id)), _(R, !1), await At();
  }
  async function Et(P, ie) {
    _(R, !0), await De(() => Kt.moveRule(P.id, ie)), _(R, !1), await At();
  }
  async function lt() {
    await De(async () => {
      _(Y, await Kt.facets(), !0);
    });
  }
  async function st(P, ie) {
    const Pe = await De(() => Kt.override(P.s, ie));
    return Pe ? (_(x, !0), ut(), Pe.decision) : P.o ?? null;
  }
  let Rt = /* @__PURE__ */ Z(null);
  const ht = 15e3;
  let Ze = !1;
  const et = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Lt = yn && Jm() && (et || navigator.serviceWorker.controller) ? Zm({
    onState: (P) => _(Rt, P, !0),
    onSaid: Ft,
    views: Ut
  }) : null;
  function Ut() {
    const P = Ll(e(le)), ie = (Pe) => ({
      sort: Pe,
      ...e(Y)?.mix?.sorts.includes(Pe) && { mix: mc(pc(e(oe), e(Y).mix.groups)) }
    });
    return [
      () => Gl("/api/facets"),
      ...[
        { ...ie("newest"), ...P },
        { ...ie("oldest"), ...P },
        { ...ie("best"), ...P },
        ...e(le).on ? [ie("newest")] : []
      ].map((Pe) => (vt) => Gl("/api/photos", dn(Pe, vt)))
    ];
  }
  function Ft({ signedOut: P, released: ie, changed: Pe }) {
    P ? location.replace("/login") : ie && performance.now() < ht && !e(H) && !e(me) && !e(Xe) && !e(se) && !window.scrollY ? location.reload() : Pe && (Ze = !0, ln());
  }
  async function ln() {
    !Ze || e(H) || (Ze = !1, e(se) && e(V)?.refresh(), e(Ee)?.refresh(), _(Y, await Kt.facets().catch(() => null) ?? e(Y), !0));
  }
  Pt(() => {
    e(H) || _n(ln);
  });
  let un = !1;
  Pt(() => {
    un || !Lt || !e(Y) || e(D).total === null || (un = !0, Lt.start(et).catch(() => {
    }));
  });
  async function Jt() {
    const P = !!Lt?.halt();
    await De(() => Kt.signOut(P)) === null && Lt?.resume();
  }
  const dn = (P, ie) => ({ limit: ie ? 1e3 : 200, ...P, ...ie || {} });
  async function Rn(P) {
    if (e(o) !== "grid") return Kt.page(e(d), P);
    const ie = e(Be), Pe = await He(Kt.photos(dn(e(Ue), P)));
    return e(ge).length && ie === e(Be) && _(ge, M_(e(ge), Pe.photos.map(_s)), !0), Pe;
  }
  const fa = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function aa(P, ie, Pe, vt = !1) {
    if (e(o) === "grid") {
      if (e(Xe) && !e(se)) {
        if (vt && e(Re) !== null) {
          const Ot = e(V)?.itemsBetween(e(Re), Pe) ?? [];
          _(ge, Rl(e(ge), Ot.map(_s), !fn(P)), !0);
        } else
          _(ge, Oc(e(ge), _s(P)), !0);
        _(Re, Pe, !0);
        return;
      }
      xn(P, ie, Pe);
      return;
    }
    De(() => Kt.revealOrigin(P.id));
  }
  function xn(P, ie, Pe) {
    _(
      H,
      {
        name: P.k ?? null,
        frames: fa(P),
        cover: P.id,
        origin: ie && qb(ie),
        prints: ie ? Wb(ie) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const fn = (P) => e(ge).some((ie) => ie.key === Jo(P));
  function Pn(P, ie) {
    ce = {
      from: e(ge),
      adding: P === null || !fn(P)
    }, ie !== null && _(Re, ie, !0);
  }
  function qa(P) {
    _(ge, Rl(ce.from, P.map(_s), ce.adding), !0);
  }
  function sn() {
    ce = null;
  }
  function Vt() {
    _(ge, [], !0), _(Re, null);
  }
  function Zt() {
    const P = e(ge);
    Vt(), !(P.length < 2) && gt("Selection cleared", {
      undo: () => {
        _(Xe, !0), _(ge, P, !0);
      }
    });
  }
  function Zn(P, ie) {
    _(Xe, !0), _(ge, Oc(e(ge), _s(P)), !0), _(Re, ie, !0);
  }
  async function Qn(P, ie = !1) {
    const Pe = e(Be), { from: vt, items: Ot } = await e(V)?.dayAround(P) ?? { from: P, items: [] };
    !Ot.length || Pe !== e(Be) || (_(Xe, !0), _(ge, Rl(e(ge), Ot.map(_s), ie || !Ot.every(fn)), !0), _(Re, vt, !0));
  }
  function pn(P, ie) {
    e(Xe) ? Qn(ie) : P && St({ day: P }, ie);
  }
  const ra = /* @__PURE__ */ B(() => e(H) !== null && Nl(e(H).at, -1, e(de).count, e(de).exhausted) !== null), nr = /* @__PURE__ */ B(() => e(H) !== null && Nl(e(H).at, 1, e(de).count, e(de).exhausted) !== null), Un = 120;
  let Fe = !1, ha = 0;
  async function Fr(P, ie = !1) {
    const Pe = performance.now();
    if (!e(H) || Fe || ie && Pe - ha < Un) return;
    const vt = Nl(e(H).at, P, e(de).count, e(de).exhausted);
    if (vt !== null) {
      ha = Pe, Fe = !0;
      try {
        const Ot = await e(Ee)?.walkTo(vt);
        if (!Ot || !e(H)) return;
        xn(Ot.item, Ot.tile, vt), e(H).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  Pt(() => {
    const P = e(H)?.at;
    if (P === void 0 || yn && !e(H).still) return;
    const ie = setTimeout(
      () => {
        for (const Pe of [P + 1, P - 1]) {
          const vt = Pe >= 0 && Pe < e(de).count ? e(Ee)?.tileAt(Pe)?.item : null;
          vt && !(yn && vt.m) && (new Image().src = Yo(vt.s));
        }
      },
      200
    );
    return () => clearTimeout(ie);
  });
  async function jr() {
    const P = e(H)?.at ?? null;
    _(H, null), await Nr(), P !== null && e(Ee)?.focusTile(P);
  }
  function xr(P) {
    De(() => Kt.revealPhoto(P.id));
  }
  let sa = /* @__PURE__ */ Z(!1);
  const Br = (P) => kr(() => Kt.fixStack(P));
  async function kr(P) {
    if (e(sa)) return !1;
    _(sa, !0);
    try {
      return await De(async () => (await P(), !0)) ? (e(
        se
        // hidden, so it waits until it is shown
      ) && e(V)?.refresh(), await e(Ee)?.refresh(), !0) : !1;
    } finally {
      _(sa, !1);
    }
  }
  async function ar(P, ie) {
    const { frames: Pe, cover: vt, taken: Ot } = e(H), rn = P === "cover" ? m0(Pe, ie) : P === "remove" ? _0(ie) : b0(Pe, Ot);
    if (!await Br(rn)) return;
    gt(P === "reset" && Pe.length === 1 ? "Put back in its stack" : Hr[P]);
    const $t = P === "remove" ? Pe.filter((an) => an.id !== ie.id) : Pe, en = P === "cover" ? ie : $t.find((an) => an.id === vt) ?? $t[0];
    await vs(en) && (e(H).taken = P === "remove" ? [...Ot, ie.s] : P === "reset" ? [] : Ot);
  }
  async function vs(P) {
    if (!e(H)) return !1;
    const ie = P ? await e(Ee)?.indexOf(P.id) ?? -1 : -1;
    if (!e(H)) return !1;
    if (ie < 0)
      return _(H, null), !1;
    const { item: Pe, tile: vt } = e(Ee).tileAt(ie);
    return xn(Pe, vt, ie), e(H).still = !0, !0;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, qr = "out", rr = /* @__PURE__ */ B(() => e(K).kind?.includes(qr) ?? !1);
  async function Wr(P, ie) {
    if (!await kr(() => Kt.takeOut(P, ie))) return !1;
    gt(`${_t(P.length)} ${P.length === 1 ? "photo" : "photos"} ${ie ? "taken out" : "put back"}`, { undo: () => Wr(P, !ie) }), await X();
    const Pe = e(Y)?.dimensions.find((vt) => vt.name === "kind")?.options ?? [];
    return e(rr) && !Pe.some((vt) => vt.value === qr) && be("kind", []), !0;
  }
  async function Ws() {
    await Wr(e(ge).flatMap((P) => P.shas), !e(rr)) && Vt();
  }
  async function Yr(P) {
    const { frames: ie, cover: Pe } = e(H);
    if (!await Wr([P.s], !e(rr))) return;
    const vt = ie.filter((Ot) => Ot.id !== P.id);
    await vs(vt.find((Ot) => Ot.id === Pe) ?? vt[0]);
  }
  let Wa = /* @__PURE__ */ Z([]), ya = !1;
  const Ur = /* @__PURE__ */ B(() => Ow(e(ge).length ? e(Wa) : [], e(K)));
  Pt(() => {
    e(ge), yn || _n(oa);
  });
  async function oa() {
    if (ya) return;
    ya = !0;
    let P = null;
    try {
      for (; P !== e(ge); )
        P = e(ge), _(Wa, P.length ? (await Kt.whoIn(P.flatMap((ie) => ie.shas))).people : []);
    } catch {
      _(Wa, []);
    } finally {
      ya = !1;
    }
  }
  async function Sr({ id: P, name: ie }) {
    const Pe = e(ge).flatMap(($t) => $t.shas);
    let vt;
    if (!await kr(async () => vt = await Kt.notIn(P, Pe))) return;
    Vt(), gt(`${ie} taken off ${_t(vt.photos)} ${vt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(P, ie, Pe, vt) }), await X();
    const Ot = e(Y)?.dimensions.find(($t) => $t.name === "person")?.options ?? [], rn = Cw(e(K), Ot.map(($t) => $t.value));
    rn && be("person", rn);
  }
  async function Kr(P, ie, Pe, vt) {
    await kr(() => Kt.undoNotIn(vt.undo)) && (gt(`${ie} put back`), await De(async () => {
      let Ot = !1;
      for (; ; ) {
        const { people: rn, matching: $t } = await Kt.whoIn(Pe);
        if (!$t || rn.find((en) => en.id === P)?.photos >= vt.photos) break;
        Ot = !0, await new Promise((en) => setTimeout(en, 1e3));
      }
      Ot && await e(Ee)?.refresh();
    }), await X());
  }
  async function Gr() {
    const [P] = e(ge)[0].ids, { photos: ie } = e(Qe);
    if (!await Br(p0(e(ge)))) return;
    Vt(), gt(`Stacked ${_t(ie)} photos`);
    const Pe = await e(V)?.indexOf(P) ?? -1;
    Pe >= 0 && e(V).flash(Pe);
  }
  function Qt(P, ie, Pe, vt, Ot) {
    _(me, { item: P, tile: ie, at: Pe, x: vt, y: Ot }, !0);
  }
  function Ca() {
    const P = e(me)?.at ?? null;
    _(me, null), P !== null && e(Ee)?.focusTile(P);
  }
  function Vn({ item: P, tile: ie, at: Pe }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => xn(P, ie, Pe)
      },
      ...e(se) ? [] : [
        {
          label: "Same day",
          run: () => St({ photo: P.id }, Pe)
        }
      ],
      ...yn ? [] : [{ label: "Show in folder", run: () => xr(P) }],
      ...e(se) ? [] : [
        {
          label: fn(P) ? "Deselect" : "Select",
          run: () => Zn(P, Pe)
        }
      ],
      ...e(Xe) && !e(se) && e(q) && e(te) !== "off" ? [{ label: "Select whole day", run: () => Qn(Pe, !0) }] : []
    ];
  }
  const Ya = (P) => Kt.day({ photo: P, ...e(We) }).catch(() => null), $ = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ze(P, ie) {
    const Pe = await De(() => Kt.day({ ...P, ...e(We) }), ie);
    return Pe && !Pe.day && gt("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let qe = null;
  async function St(P, ie) {
    const Pe = await ze(P, () => St(P, ie));
    if (!Pe || e(se)) return;
    const vt = P.photo ?? null;
    _(H, null), qe = ie, e(
      V
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: vt, entered: !0 }, "", $(Pe.day)), _(se, { ...Pe, photo: vt }, !0);
  }
  async function Nt(P) {
    const ie = await ze({ day: P }, () => Nt(P));
    !ie || !e(se) || (history.replaceState({ ...history.state, photo: null }, "", $(ie.day)), _(se, { ...ie, photo: null }, !0));
  }
  function qt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", $(null)), cn();
  }
  async function cn() {
    _(H, null), _(me, null), e(se) && (_(se, null), await Nr(), qe !== null && e(V)?.flash(qe), qe = null);
  }
  async function In() {
    const P = new URLSearchParams(location.search).get("day"), ie = P ? await ze({ day: P }, In) : null;
    if (!ie) {
      cn();
      return;
    }
    _(H, null), _(me, null), _(se, { ...ie, photo: history.state?.photo ?? null }, !0);
  }
  bn(In), Pt(() => {
    const P = e(se)?.photo, ie = e(W);
    !P || !ie || _n(async () => {
      const Pe = await ie.indexOf(P);
      Pe < 0 || e(se)?.photo !== P || (await ie.walkTo(Pe), ie.flash(Pe));
    });
  });
  const sr = (P) => He(Kt.photos({ limit: 500, ...e(rt), ...P || {} }));
  async function Xr() {
    const { photos: P } = e(Qe);
    try {
      await navigator.clipboard.writeText(R_(
        {
          stacking: e(le),
          sort: e(J),
          filters: e(K)
        },
        e(ge)
      )), gt(`Copied the ${P === 1 ? "id" : "ids"} of ${_t(P)} ${P === 1 ? "photo" : "photos"}`);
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
    P.key !== "Escape" || e(o) !== "grid" || e(H) || e(me) || document.querySelector(".popover") || (e(se) ? qt() : e(ge).length ? Zt() : _(Xe, !1));
  }
  Pt(() => {
    document.title = e(se) ? `${pr(e(se).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var hn = ay();
  Ct("popstate", vn, In), Ct("keydown", vn, la, !0);
  var wn = Je(hn);
  {
    var Dn = (P) => {
      var ie = Iw(), Pe = f(ie);
      {
        var vt = ($t) => {
          var en = Lw();
          y($t, en);
        }, Ot = ($t) => {
          var en = Nw(), an = Je(en), on = f(an), Ua = v(an, 2);
          N(() => I(on, e(he).text)), Q("click", Ua, Ce), y($t, en);
        };
        U(Pe, ($t) => {
          e(he).soon ? $t(vt) : $t(Ot, -1);
        });
      }
      var rn = v(Pe, 2);
      Q("click", rn, Jt), y(P, ie);
    }, or = (P) => {
      var ie = ua(), Pe = Je(ie);
      {
        let vt = /* @__PURE__ */ B(() => e(q) ? e(te) : null), Ot = /* @__PURE__ */ B(() => !yn && e(le).on && e(ge).length > 1 ? Gr : null), rn = /* @__PURE__ */ B(() => nc ? Ws : null), $t = /* @__PURE__ */ B(() => yn ? Jt : null);
        Mh(Pe, () => e(s), (en, an) => {
          an(en, {
            get facets() {
              return e(Y);
            },
            get filters() {
              return e(K);
            },
            get sort() {
              return e(J);
            },
            get dates() {
              return e(vt);
            },
            get stacking() {
              return e(le);
            },
            get total() {
              return e(de).total;
            },
            get tiles() {
              return e(de).tiles;
            },
            get stacked() {
              return e(de).stacked;
            },
            get loading() {
              return e(de).loading;
            },
            get day() {
              return e(se);
            },
            onday: Nt,
            onleaveday: qt,
            get selecting() {
              return e(Xe);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: be,
            onsort: (on) => _(J, on, !0),
            get mixes() {
              return e(G);
            },
            get mix() {
              return e(oe);
            },
            onmix: (on) => _(oe, Pp(on), !0),
            ondates: (on) => _(te, dv(on), !0),
            onstack: (on) => _(le, nu(on), !0),
            get size() {
              return e(Me);
            },
            onzoom: (on) => _(Me, p1(on), !0),
            onclear: () => _(K, {}, !0),
            onselecting: (on) => {
              _(Xe, on, !0), on || Zt();
            },
            oncopy: Xr,
            get onstackthese() {
              return e(Ot);
            },
            get ontakeout() {
              return e(rn);
            },
            get seeingOut() {
              return e(rr);
            },
            get who() {
              return e(Ur);
            },
            onnot: Sr,
            get fixing() {
              return e(sa);
            },
            ondeselect: Zt,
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
      y(P, ie);
    };
    U(wn, (P) => {
      e(he) ? P(Dn) : e(o) === "grid" && P(or, 1);
    });
  }
  var Vr = v(wn, 2);
  {
    var Ys = (P) => {
      zw(P, {});
    };
    U(Vr, (P) => {
      a && P(Ys);
    });
  }
  var Mr = v(Vr, 2);
  let xa;
  var w = f(Mr);
  {
    var T = (P) => {
      var ie = Uw(), Pe = f(ie), vt = v(Pe, 4);
      Mt(vt, 21, () => hc, Ia, (kn, jn, Ga) => {
        var mn = Dw();
        let ia;
        var La = f(mn), lr = f(La), Bn = v(La, 1, !0);
        N(() => {
          ia = Ge(mn, 1, "nav svelte-1n46o8q", null, ia, { on: Ga === e(l) }), ue(mn, "aria-current", Ga === e(l) ? "page" : void 0), I(lr, e(jn).id), I(Bn, e(jn).title);
        }), Q("click", mn, () => _(l, Ga, !0)), y(kn, mn);
      });
      var Ot = v(vt, 2);
      {
        var rn = (kn) => {
          var jn = Fw(), Ga = f(jn);
          N(() => I(Ga, e(we).picker)), y(kn, jn);
        };
        U(Ot, (kn) => {
          e(we).picker && kn(rn);
        });
      }
      var $t = v(Ot, 2);
      {
        var en = (kn) => {
          var jn = Yw(), Ga = Je(jn);
          {
            var mn = (Bn) => {
              var $n = qw(), ea = f($n);
              {
                var Na = (Va) => {
                  var Ja = jw(), ta = Je(Ja), Za = /* @__PURE__ */ B(() => dt.bind(null, !0)), Gs = v(ta, 2), Xs = f(Gs);
                  N(() => I(Xs, `in ${e(i) ?? ""}`)), Q("click", ta, function(...Vs) {
                    e(Za)?.apply(this, Vs);
                  }), y(Va, Ja);
                }, Xa = (Va) => {
                  var Ja = Hw(), ta = Je(Ja), Za = f(ta), Gs = v(ta, 2);
                  {
                    var Xs = (Vs) => {
                      var Vd = Bw();
                      y(Vs, Vd);
                    };
                    U(Gs, (Vs) => {
                      e(c)[0]?.scope === "whole inventory" && Vs(Xs);
                    });
                  }
                  N(() => I(Za, e(we).relive)), Q("click", ta, () => kt(!0)), y(Va, Ja);
                };
                U(ea, (Va) => {
                  e(we).drill && e(i) ? Va(Na) : Va(Xa, -1);
                });
              }
              y(Bn, $n);
            };
            U(Ga, (Bn) => {
              (e(we).drill && e(i) || e(we).relive) && Bn(mn);
            });
          }
          var ia = v(Ga, 2);
          {
            var La = (Bn) => {
              var $n = Ww();
              y(Bn, $n);
            };
            U(ia, (Bn) => {
              e(z) && Bn(La);
            });
          }
          var lr = v(ia, 2);
          {
            let Bn = /* @__PURE__ */ B(() => e(g)?.rules ?? []);
            ow(lr, {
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
                return e(m);
              },
              get rules() {
                return e(Bn);
              },
              get picked() {
                return e(u);
              },
              onpick: je,
              oncheck: $e
            });
          }
          y(kn, jn);
        };
        U($t, (kn) => {
          e(Ve) && kn(en);
        });
      }
      var an = v($t, 2);
      {
        var on = (kn) => {
          xw(kn, {
            get root() {
              return Ds;
            },
            get version() {
              return e(L);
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
            onload: (jn) => De(() => Kt.tree(jn)),
            onpick: je,
            onexclude: Ne
          });
        };
        U(an, (kn) => {
          e(we).tree && kn(on);
        });
      }
      var Ua = v(an, 2);
      {
        let kn = /* @__PURE__ */ B(() => e(g)?.rules ?? []), jn = /* @__PURE__ */ B(() => e(g)?.unmatched ?? null);
        S_(Ua, {
          get rules() {
            return e(kn);
          },
          get unmatched() {
            return e(jn);
          },
          get busy() {
            return e(R);
          },
          ondelete: ft,
          onmove: Et
        });
      }
      var Ka = v(Ua, 2);
      g_(Ka, { oncomplete: lt }), Q("click", Pe, () => _(o, "grid")), y(P, ie);
    };
    U(w, (P) => {
      e(o) === "triage" && P(T);
    });
  }
  var F = v(w, 2), j = f(F);
  {
    var ee = (P) => {
      var ie = Zw(), Pe = Je(ie), vt = f(Pe), Ot = v(Pe, 2), rn = f(Ot), $t = v(Ot, 2);
      hp($t, {
        get counts() {
          return e(g);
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
        onfiles: pt
      });
      var en = v($t, 2);
      {
        var an = (mn) => {
          r_(mn, {});
        };
        U(en, (mn) => {
          e(we).name === "dimensions" && mn(an);
        });
      }
      var on = v(en, 2);
      {
        var Ua = (mn) => {
          var ia = Kw(), La = f(ia), lr = f(La), Bn = v(La, 2), $n = f(Bn);
          {
            var ea = (ta) => {
              var Za = gn("Already excluded.");
              y(ta, Za);
            }, Na = (ta) => {
              var Za = gn();
              N(
                (Gs, Xs) => I(Za, `Saves ${Gs ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Xs ?? ""}`),
                [
                  () => _t(e(nt).length),
                  () => e(nt).length < e(m).size ? ` ${_t(e(m).size - e(nt).length)} already excluded.` : ""
                ]
              ), y(ta, Za);
            };
            U($n, (ta) => {
              e(nt).length ? ta(Na, -1) : ta(ea);
            });
          }
          var Xa = v(Bn, 2), Va = f(Xa), Ja = v(Xa, 2);
          N(
            (ta, Za) => {
              I(lr, `${ta ?? ""} ticked`), Xa.disabled = e(R) || !e(nt).length, I(Va, Za), Ja.disabled = e(R);
            },
            [
              () => _t(e(m).size),
              () => e(R) ? "Saving…" : `Exclude ${_t(e(nt).length)}`
            ]
          ), Q("click", Xa, ve), Q("click", Ja, bt), y(mn, ia);
        };
        U(on, (mn) => {
          e(m).size && mn(Ua);
        });
      }
      var Ka = v(on, 2);
      {
        let mn = /* @__PURE__ */ B(() => e(k) === e(d) ? e(g) : null);
        b_(Ka, {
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
      var kn = v(Ka, 2);
      {
        var jn = (mn) => {
          var ia = Gw(), La = f(ia), lr = f(La);
          {
            var Bn = (ea) => {
              var Na = gn("No kept files match.");
              y(ea, Na);
            }, $n = (ea) => {
              var Na = gn();
              N((Xa) => I(Na, `${Xa ?? ""} files${e(D).loading ? " · loading…" : ""}`), [() => _t(e(D).total ?? e(D).count)]), y(ea, Na);
            };
            U(lr, (ea) => {
              e(D).exhausted && !e(D).count ? ea(Bn) : ea($n, -1);
            });
          }
          y(mn, ia);
        }, Ga = (mn) => {
          var ia = Jw(), La = f(ia);
          {
            var lr = ($n) => {
              var ea = Xw();
              y($n, ea);
            }, Bn = ($n) => {
              var ea = Vw(), Na = Je(ea), Xa = f(Na), Va = v(Na, 2), Ja = f(Va);
              N(() => {
                I(Xa, `${e(we).prompt ?? ""} on the left`), I(Ja, `Its files appear here${e(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y($n, ea);
            };
            U(La, ($n) => {
              e(we).sheet === !1 ? $n(lr) : $n(Bn, -1);
            });
          }
          y(mn, ia);
        };
        U(kn, (mn) => {
          e(Se) ? mn(jn) : mn(Ga, -1);
        });
      }
      N(() => {
        I(vt, e(we).title), I(rn, e(we).blurb);
      }), y(P, ie);
    };
    U(j, (P) => {
      e(o) === "triage" && P(ee);
    });
  }
  var pe = v(j, 2);
  {
    var xe = (P) => {
      var ie = ua(), Pe = Je(ie);
      fo(Pe, () => e(o), (vt) => {
        {
          let Ot = /* @__PURE__ */ B(() => e(o) === "grid" ? e(fe) : ""), rn = /* @__PURE__ */ B(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), $t = /* @__PURE__ */ B(() => e(o) === "triage"), en = /* @__PURE__ */ B(() => e(o) === "grid" && e(Xe)), an = /* @__PURE__ */ B(() => e(o) === "grid" ? e(Tt) : "plain"), on = /* @__PURE__ */ B(() => e(o) === "grid" ? e(Me) : void 0), Ua = /* @__PURE__ */ B(() => !e(se)), Ka = /* @__PURE__ */ B(() => e(o) === "grid" && e(q) ? e(J) : null), kn = /* @__PURE__ */ B(() => e(o) === "grid" ? Qt : null);
          Yn(
            eu(vt, {
              get key() {
                return e(Te);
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
                return e(Ua);
              },
              get dated() {
                return e(Ka);
              },
              get dates() {
                return e(te);
              },
              onDay: pn,
              get onMenu() {
                return e(kn);
              },
              onActivate: aa,
              onOverride: st,
              onExcludeFolder: Ke,
              onSweepStart: Pn,
              onSweepMove: qa,
              onSweepEnd: sn,
              onState: (jn) => _(D, { ...e(D), ...Oe(jn) }, !0)
            }),
            (jn) => _(V, jn, !0),
            () => e(V)
          );
        }
      }), y(P, ie);
    };
    U(pe, (P) => {
      (e(Se) || e(o) === "grid") && P(xe);
    });
  }
  var Ye = v(pe, 2);
  {
    var at = (P) => {
      var ie = ny(), Pe = f(ie);
      {
        var vt = (en) => {
          var an = Qw(), on = v(Je(an), 2);
          Q("click", on, qt), y(en, an);
        }, Ot = (en) => {
          var an = $w(), on = v(Je(an), 2);
          Q("click", on, () => _(K, {}, !0)), y(en, an);
        }, rn = /* @__PURE__ */ B(() => Object.values(e(K)).some((en) => en.length)), $t = (en) => {
          var an = ty(), on = v(Je(an), 2);
          {
            var Ua = (Ka) => {
              var kn = ey();
              Q("click", kn, () => location.assign("/add")), y(Ka, kn);
            };
            U(on, (Ka) => {
              yn || Ka(Ua);
            });
          }
          y(en, an);
        };
        U(Pe, (en) => {
          e(se) ? en(vt) : e(rn) ? en(Ot, 1) : en($t, -1);
        });
      }
      y(P, ie);
    };
    U(Ye, (P) => {
      e(o) === "grid" && e(de).total === 0 && !e(de).loading && P(at);
    });
  }
  var tt = v(Ye, 2);
  {
    var zt = (P) => {
      {
        let ie = /* @__PURE__ */ B(() => JSON.stringify(e(ct)));
        Yn(
          eu(P, {
            get key() {
              return e(ie);
            },
            get grouped() {
              return e(fe);
            },
            fetchPage: sr,
            get look() {
              return e(Tt);
            },
            get tall() {
              return e(Me);
            },
            onMenu: Qt,
            onActivate: aa,
            onState: (Pe) => _(ye, { ...e(ye), ...Oe(Pe) }, !0)
          }),
          (Pe) => _(W, Pe, !0),
          () => e(W)
        );
      }
    };
    U(tt, (P) => {
      e(se) && P(zt);
    });
  }
  var tn = v(Mr, 2);
  {
    var va = (P) => {
      {
        let ie = /* @__PURE__ */ B(() => yn ? null : e(H).name), Pe = /* @__PURE__ */ B(() => e(se) ? null : (rn) => St({ photo: rn }, e(H).at)), vt = /* @__PURE__ */ B(() => yn ? null : xr), Ot = /* @__PURE__ */ B(() => nc ? Yr : null);
        $0(P, {
          get frames() {
            return e(H).frames;
          },
          get cover() {
            return e(H).cover;
          },
          get origin() {
            return e(H).origin;
          },
          get prints() {
            return e(H).prints;
          },
          get name() {
            return e(ie);
          },
          get still() {
            return e(H).still;
          },
          get fixing() {
            return e(sa);
          },
          onfix: ar,
          caption: Ya,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(ra);
          },
          get forward() {
            return e(nr);
          },
          onstep: Fr,
          get onreveal() {
            return e(vt);
          },
          get ontakeout() {
            return e(Ot);
          },
          get seeingOut() {
            return e(rr);
          },
          onclose: jr
        });
      }
    };
    U(tn, (P) => {
      e(H) && P(va);
    });
  }
  var ga = v(tn, 2);
  {
    var nn = (P) => {
      {
        let ie = /* @__PURE__ */ B(() => Vn(e(me)));
        Ai(P, {
          get x() {
            return e(me).x;
          },
          get y() {
            return e(me).y;
          },
          get items() {
            return e(ie);
          },
          onclose: Ca
        });
      }
    };
    U(ga, (P) => {
      e(me) && P(nn);
    });
  }
  var Fn = v(ga, 2);
  let Us;
  var Ks = f(Fn);
  {
    var Kd = (P) => {
      {
        let ie = /* @__PURE__ */ B(() => e(A)?.text), Pe = /* @__PURE__ */ B(() => e(A)?.retries.size ? { label: "Try again", run: re } : null);
        au(P, {
          error: !0,
          get text() {
            return e(ie);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => _(A, null)
        });
      }
    };
    U(Ks, (P) => {
      e(A) && P(Kd);
    });
  }
  var Gd = v(Ks, 2);
  {
    var Xd = (P) => {
      var ie = ua(), Pe = Je(ie);
      fo(Pe, () => e(C), (vt) => {
        {
          let Ot = /* @__PURE__ */ B(() => e(C)?.text), rn = /* @__PURE__ */ B(() => e(C)?.undo ? { label: "Undo", run: e(C).undo } : null);
          au(vt, {
            get text() {
              return e(Ot);
            },
            get action() {
              return e(rn);
            },
            onclose: () => _(C, null)
          });
        }
      }), y(P, ie);
    };
    U(Gd, (P) => {
      e(C) && P(Xd);
    });
  }
  N(() => {
    xa = Ge(Mr, 1, "shell", null, xa, { bare: e(o) === "grid" }), Us = Ge(Fn, 1, "status", null, Us, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(H) || e(Xe) && !e(se))
    });
  }), y(n, hn), Dt();
}
jt(["click"]);
const Ro = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function ru(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function sy(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function su({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function oy(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const ly = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, ou = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var iy = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), cy = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), uy = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), dy = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), fy = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), hy = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), vy = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), gy = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), py = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), my = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), _y = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), by = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), wy = /* @__PURE__ */ M("<button><!> <!></button>"), yy = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), xy = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), ky = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), Sy = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), My = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), Ey = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), Ty = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function Ay(n, t) {
  It(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Z((() => {
    const fe = new URLSearchParams(location.search).get("list");
    return Ro.find((_e) => _e.list === fe) ?? Ro[0];
  })()), o = /* @__PURE__ */ Z([]), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(""), d = null, m = /* @__PURE__ */ Z(null), h = 0, g = /* @__PURE__ */ Z(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, b = /* @__PURE__ */ Z(!1), p = /* @__PURE__ */ Z(!1), x = /* @__PURE__ */ Z([]), S = /* @__PURE__ */ Z(""), R = /* @__PURE__ */ Z(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ B(() => e(p) || e(s).list === "rules");
  async function D(fe = !1) {
    if (fe && (e(c) || !e(l))) return;
    const _e = fe ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Te = await Kt.out({ list: e(s).list, ...fe ? e(l) : {} });
      if (_e !== h) return;
      _(o, fe ? [...e(o), ...Te.photos] : Te.photos), _(l, Te.next), Te.counts && _(i, Te.counts);
    } catch (Te) {
      _e === h && _(u, Te.message, !0);
    } finally {
      _e === h && _(c, !1);
    }
  }
  function A(fe) {
    history.replaceState(null, "", fe === Ro[0] ? "/out" : `/out?list=${fe.list}`), _(s, fe), _(o, []), _(l, null), d = null, _(x, []), K(), scrollTo(0, 0), D();
  }
  async function E(fe, _e) {
    K();
    const Te = fe.shiftKey ? d : null;
    if (e(z)) {
      _(x, sy(e(x), ru(e(o), _e, Te))), d = _e;
      return;
    }
    const Be = Te === null ? !e(o)[_e].hidden : e(o)[Te].hidden, nt = ru(e(o), _e, Te);
    d = _e;
    try {
      const ot = await Kt.hide(nt, Be);
      _(o, oy(e(o), ot.photos, ot.hidden)), _(i, { ...e(i), marked: ot.marked }), _(u, "");
    } catch (ot) {
      _(u, ot.message, !0);
    }
  }
  async function C(fe) {
    try {
      await navigator.clipboard.writeText(fe.join(`
`)), _(S, fe.length === 1 ? "ID copied" : `${_t(fe.length)} IDs copied`, !0), setTimeout(() => _(S, ""), 2e3);
    } catch (_e) {
      _(u, _e.message, !0);
    }
  }
  function L(fe) {
    _(p, fe, !0), _(x, []), d = null;
  }
  function O() {
    _(b, !1), K();
  }
  function Y(fe, _e) {
    if (fe.pointerType !== "mouse" || _e.hidden && !e(b) || !_e.th) return;
    const Te = fe.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Be = Te.right + 540 < document.documentElement.clientWidth;
        _(g, {
          src: su(_e, { large: !0, show: e(b) }),
          x: Be ? Te.right + 10 : Math.max(10, Te.left - 530),
          y: Math.max(10, Math.min(Te.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function K() {
    clearTimeout(k), _(g, null);
  }
  bn(() => (document.title = "Triaged out", D(), K)), Pt(() => {
    if (e(o), !e(m) || !e(l)) return;
    const fe = new IntersectionObserver(([_e]) => _e.isIntersecting && D(!0), { rootMargin: "1200px" });
    return fe.observe(e(m)), () => fe.disconnect();
  });
  var J = Ty();
  Ct("scroll", vn, K), Ct("blur", vn, O), Ct("visibilitychange", Iu, () => document.hidden && O());
  var q = Je(J);
  ul(q, { title: "Triaged out" });
  var oe = v(q, 2), G = f(oe), te = f(G);
  Mt(te, 17, () => Ro, (fe) => fe.list, (fe, _e) => {
    var Te = cy(), Be = f(Te), nt = v(Be);
    {
      var ot = (xt) => {
        var ne = iy(), re = f(ne);
        N((Ce) => I(re, Ce), [() => _t(e(i)[e(_e).list])]), y(xt, ne);
      };
      U(nt, (xt) => {
        e(i) && xt(ot);
      });
    }
    N(() => {
      ue(Te, "aria-pressed", e(_e) === e(s)), I(Be, e(_e).title);
    }), Q("click", Te, () => A(e(_e))), y(fe, Te);
  });
  var le = v(te, 2), Me = f(le);
  {
    var H = (fe) => {
      var _e = uy();
      N(() => ue(_e, "aria-pressed", e(p))), Q("click", _e, () => L(!e(p))), y(fe, _e);
    };
    U(Me, (fe) => {
      e(s).list !== "rules" && fe(H);
    });
  }
  var V = v(Me, 2), se = f(V), W = v(G, 2), ye = f(W), Ee = v(ye);
  {
    var de = (fe) => {
      var _e = gn();
      N((Te) => I(_e, `Another ${Te ?? ""} have no preview to show.`), [() => _t(e(i).no_preview)]), y(fe, _e);
    };
    U(Ee, (fe) => {
      e(s).list === "rules" && e(i)?.no_preview && fe(de);
    });
  }
  var he = v(W, 2);
  {
    var me = (fe) => {
      var _e = dy();
      y(fe, _e);
    }, Xe = (fe) => {
      var _e = fy();
      y(fe, _e);
    };
    U(he, (fe) => {
      e(z) ? fe(me) : e(s).list === "picked" && fe(Xe, 1);
    });
  }
  var ge = v(he, 2);
  {
    var Re = (fe) => {
      var _e = hy();
      y(fe, _e);
    };
    U(ge, (fe) => {
      e(b) && fe(Re);
    });
  }
  var ce = v(ge, 2);
  {
    var we = (fe) => {
      var _e = vy(), Te = f(_e);
      N(() => I(Te, `That did not work: ${e(u) ?? ""}`)), y(fe, _e);
    };
    U(ce, (fe) => {
      e(u) && fe(we);
    });
  }
  var Ve = v(ce, 2);
  Mt(Ve, 23, () => e(o), (fe) => fe.s, (fe, _e, Te) => {
    var Be = wy();
    let nt, ot;
    var xt = f(Be);
    {
      var ne = (He) => {
        var Oe = gy(), ut = v(f(Oe), 2);
        {
          var pt = (kt) => {
            var mt = gn("Hidden from Claude");
            y(kt, mt);
          };
          U(ut, (kt) => {
            e(s).list !== "rules" && kt(pt);
          });
        }
        y(He, Oe);
      }, re = (He) => {
        var Oe = my(), ut = Je(Oe), pt = v(ut, 2);
        {
          var kt = (mt) => {
            var X = py();
            y(mt, X);
          };
          U(pt, (mt) => {
            e(_e).hidden && e(s).list !== "rules" && mt(kt);
          });
        }
        N((mt) => ue(ut, "src", mt), [() => su(e(_e), { show: e(b) })]), y(He, Oe);
      }, Ce = (He) => {
        var Oe = _y(), ut = f(Oe);
        N(() => I(ut, e(_e).name ?? "No preview")), y(He, Oe);
      };
      U(xt, (He) => {
        e(_e).hidden && !e(b) ? He(ne) : e(_e).th ? He(re, 1) : He(Ce, -1);
      });
    }
    var De = v(xt, 2);
    {
      var gt = (He) => {
        var Oe = by(), ut = f(Oe);
        N((pt) => I(ut, pt), [() => ou(e(_e))]), y(He, Oe);
      }, yt = /* @__PURE__ */ B(() => ou(e(_e)));
      U(De, (He) => {
        e(yt) && He(gt);
      });
    }
    N(
      (He, Oe, ut) => {
        nt = Ge(Be, 1, "photo svelte-g686va", null, nt, He), ue(Be, "aria-pressed", Oe), ue(Be, "aria-label", `${e(_e).name ?? "Unnamed" ?? ""}${e(_e).hidden ? ", hidden from Claude" : ""}`), ue(Be, "title", e(_e).name), ot = Yt(Be, "", ot, ut);
      },
      [
        () => ({
          hidden: e(_e).hidden,
          selected: e(x).includes(e(_e).s)
        }),
        () => e(z) ? e(x).includes(e(_e).s) : e(_e).hidden,
        () => ({
          "--shape": ly(e(_e)),
          "background-image": e(_e).hidden && !e(b) && e(_e).th ? `url(${Ri(e(_e).th)})` : null
        })
      ]
    ), Q("click", Be, (He) => E(He, e(Te))), Ct("pointerenter", Be, (He) => Y(He, e(_e))), Ct("pointerleave", Be, K), Q("contextmenu", Be, (He) => {
      He.preventDefault(), K(), _(R, { x: He.clientX, y: He.clientY, s: e(_e).s });
    }), y(fe, Be);
  });
  var it = v(Ve, 2);
  {
    var Se = (fe) => {
      var _e = yy();
      y(fe, _e);
    }, ke = (fe) => {
      var _e = xy(), Te = f(_e);
      N(() => I(Te, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(fe, _e);
    };
    U(it, (fe) => {
      e(c) ? fe(Se) : !e(o).length && !e(u) && fe(ke, 1);
    });
  }
  var Ue = v(it, 2);
  Yn(Ue, (fe) => _(m, fe), () => e(m));
  var We = v(oe, 2);
  {
    var ct = (fe) => {
      var _e = ua(), Te = Je(_e);
      fo(Te, () => e(R), (Be) => {
        {
          let nt = /* @__PURE__ */ B(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ot) => () => C([ot]))(e(R).s)
            }
          ]);
          Ai(Be, {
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
      }), y(fe, _e);
    };
    U(We, (fe) => {
      e(R) && fe(ct);
    });
  }
  var rt = v(We, 2);
  {
    var Tt = (fe) => {
      var _e = My(), Te = f(_e);
      {
        var Be = (ot) => {
          var xt = ky(), ne = f(xt);
          N(() => I(ne, e(S))), y(ot, xt);
        }, nt = (ot) => {
          var xt = Sy(), ne = Je(xt), re = f(ne), Ce = v(ne, 2), De = f(Ce), gt = v(Ce, 2);
          N(
            (yt) => {
              I(re, `${yt ?? ""} selected`), I(De, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => _t(e(x).length)]
          ), Q("click", Ce, () => C(e(x))), Q("click", gt, () => _(x, [])), y(ot, xt);
        };
        U(Te, (ot) => {
          e(S) ? ot(Be) : ot(nt, -1);
        });
      }
      y(fe, _e);
    };
    U(rt, (fe) => {
      (e(x).length || e(S)) && fe(Tt);
    });
  }
  var Ie = v(rt, 2);
  {
    var Qe = (fe) => {
      var _e = Ey();
      let Te;
      N(() => {
        ue(_e, "src", e(g).src), Te = Yt(_e, "", Te, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), y(fe, _e);
    };
    U(Ie, (fe) => {
      e(g) && fe(Qe);
    });
  }
  N(() => {
    ue(V, "aria-pressed", e(b)), I(se, e(b) ? "Blur hidden photos" : "Show hidden photos"), I(ye, `${e(s).about ?? ""} `);
  }), Q("click", V, () => e(b) ? O() : _(b, !0)), y(n, J), Dt();
}
jt(["click", "contextmenu"]);
var Ry = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), Py = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), zy = /* @__PURE__ */ M("<div></div> <!>", 1);
function li(n, t) {
  It(t, !0);
  let a = ae(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ae(t, "onpress", 3, () => {
  }), s = ae(t, "word", 3, "marked"), o = ae(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ Z(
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
  var m = zy();
  Ct("scroll", vn, d);
  var h = Je(m);
  let g;
  Mt(h, 23, () => t.faces, (p) => p.id, (p, x, S) => {
    var R = Ry();
    let z;
    var D = f(R);
    N(
      (A, E, C) => {
        ue(R, "aria-pressed", A), ue(R, "aria-label", `Face ${e(S) + 1}${E ?? ""}`), z = Ge(R, 1, "svelte-1v0n1ex", null, z, C), ue(D, "src", `/f/${e(x).id ?? ""}`);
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
      var x = Py();
      let S;
      N(
        (R) => {
          ue(x, "src", R), S = Yt(x, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => ks(e(i).s)]
      ), y(p, x);
    };
    U(k, (p) => {
      e(i) && p(b);
    });
  }
  N(() => g = Ge(h, 1, "faces svelte-1v0n1ex", null, g, { good: o() })), y(n, m), Dt();
}
jt(["click"]);
const lu = 40;
function Oy(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Pr = (n) => n.trim().split(/\s+/).join(" ");
function Cy(n, t, a, r) {
  return r.size ? { action: "name", name: Pr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Pr(n), grp: t.grp };
}
const Ly = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Ny(n) {
  return Ly.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function iu(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function ii(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var Iy = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Dy = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Fy = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function cu(n, t) {
  It(t, !0);
  let a = ae(t, "busy", 3, !1), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Z(Wt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      _(s, null), _(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      _(s, (await Kt.faces({ grp: t.group.grp })).faces, !0);
    } catch (A) {
      t.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), Pr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Cy(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = Fy(), u = f(c);
  Mt(u, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, E) => {
    var C = Iy();
    N(() => ue(C, "src", `/f/${E ?? ""}`)), y(A, C);
  });
  var d = v(u, 2), m = f(d), h = v(m, 2), g = v(d, 2), k = f(g), b = f(k), p = v(k, 2), x = f(p), S = v(p, 2), R = f(S), z = v(g, 2);
  {
    var D = (A) => {
      var E = Dy(), C = f(E), L = f(C), O = v(C, 2);
      li(O, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (Y) => _(o, ii(e(o), Y.id), !0)
      }), N((Y) => I(L, Y), [
        () => e(o).size ? `${_t(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, E);
    };
    U(z, (A) => {
      e(s) && A(D);
    });
  }
  N(
    (A, E) => {
      ue(m, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ue(m, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = A, I(b, `${E ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ue(p, "aria-expanded", e(s) !== null), I(x, e(s) ? "Hide them" : "See them all"), S.disabled = a(), I(R, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Pr(e(r)),
      () => _t(t.group.photos)
    ]
  ), Ct("submit", d, i), ho(m, () => e(r), (A) => _(r, A)), Q("click", p, l), Q("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Dt();
}
jt(["click"]);
var jy = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), By = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Hy = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), qy = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), uu = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Wy = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), du = /* @__PURE__ */ M("<button> </button>"), Yy = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Uy = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Ky = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Gy = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function Xy(n, t) {
  It(t, !0);
  let a = ae(t, "busy", 3, !1), r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Z(Wt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Z(Wt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z(!1);
  Pt(() => {
    t.version;
    const q = t.person.id;
    let oe = !0;
    return Kt.faces({ person: q }).then(
      (G) => {
        oe && (_(r, G.faces), _(s, G.wrong), _(o, iu(e(o), e(r)), !0), _(l, iu(e(l), e(s)), !0));
      },
      (G) => oe && t.onfail(G)
    ), () => oe = !1;
  });
  const d = /* @__PURE__ */ B(() => Ny(e(r) ?? [])), m = (q) => _(o, ii(e(o), q.id), !0);
  async function h(q) {
    await t.onanswer(q) && (_(o, /* @__PURE__ */ new Set(), !0), _(i, ""));
  }
  async function g(q) {
    q.preventDefault();
    const oe = Pr(e(c));
    if (!oe || oe === t.person.name) return _(u, !1);
    const G = t.people.find((te) => te.id !== t.person.id && te.name.toLowerCase() === oe.toLowerCase());
    G && !confirm(`${G.name} is already here. Make ${t.person.name} and ${G.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: oe }) && _(u, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (q) => t.onanswer({ action: "yes", person: t.person.id, faces: q });
  var p = Gy(), x = Je(p), S = f(x);
  {
    var R = (q) => {
      var oe = jy(), G = f(oe);
      fi(G);
      var te = v(G, 2), le = v(te, 2);
      N(() => te.disabled = a()), Ct("submit", oe, g), ho(G, () => e(c), (Me) => _(c, Me)), Q("click", le, () => _(u, !1)), y(q, oe);
    }, z = (q) => {
      var oe = By(), G = Je(oe), te = f(G), le = v(G, 2), Me = f(le), H = v(le, 2), V = v(H, 2);
      N(
        (se) => {
          I(te, t.person.name), I(Me, `See ${se ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), V.disabled = a();
        },
        [() => _t(t.person.photos)]
      ), Q("click", le, () => location.assign(`/?person=${t.person.id}`)), Q("click", H, () => (_(c, t.person.name, !0), _(u, !0))), Q("click", V, k), y(q, oe);
    };
    U(S, (q) => {
      e(u) ? q(R) : q(z, -1);
    });
  }
  var D = v(x, 2);
  {
    var A = (q) => {
      var oe = Hy();
      y(q, oe);
    }, E = (q) => {
      var oe = qy(), G = f(oe);
      N(() => I(G, `No faces are ${t.person.name ?? ""}’s any more.`)), y(q, oe);
    }, C = (q) => {
      var oe = Wy(), G = Je(oe), te = f(G);
      Mt(te, 17, () => e(d), (se) => se.level, (se, W) => {
        var ye = uu(), Ee = f(ye), de = v(Ee), he = f(de);
        N(
          (me) => {
            I(Ee, `${e(W).title ?? ""} `), I(he, me);
          },
          [() => _t(e(W).faces.length)]
        ), Q("click", ye, () => document.getElementById(e(W).level)?.scrollIntoView({ behavior: "smooth" })), y(se, ye);
      });
      var le = v(te, 2);
      {
        var Me = (se) => {
          var W = uu(), ye = f(W), Ee = v(ye), de = f(Ee);
          N(
            (he) => {
              I(ye, `Not ${t.person.name ?? ""} `), I(de, he);
            },
            [() => _t(e(s).length)]
          ), Q("click", W, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), y(se, W);
        };
        U(le, (se) => {
          e(s).length && se(Me);
        });
      }
      var H = v(G, 2), V = f(H);
      N(() => I(V, `Press the ones that are not ${t.person.name ?? ""}.`)), y(q, oe);
    };
    U(D, (q) => {
      e(r) === null ? q(A) : e(d).length ? q(C, -1) : q(E, 1);
    });
  }
  var L = v(D, 2);
  Mt(L, 17, () => e(d), (q) => q.level, (q, oe) => {
    const G = /* @__PURE__ */ B(() => e(oe).faces.filter((de) => !e(o).has(de.id)).map((de) => de.id));
    var te = Yy(), le = f(te), Me = f(le), H = f(Me), V = v(Me, 2);
    {
      var se = (de) => {
        var he = du(), me = f(he);
        N(() => {
          he.disabled = a() || !e(G).length, I(me, e(G).length < e(oe).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Q("click", he, () => b(e(G))), y(de, he);
      };
      U(V, (de) => {
        e(oe).level !== "said" && de(se);
      });
    }
    var W = v(le, 2), ye = f(W), Ee = v(W, 2);
    li(Ee, {
      get faces() {
        return e(oe).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: m
    }), N(() => {
      ue(te, "id", e(oe).level), I(H, e(oe).title), I(ye, e(oe).about);
    }), y(q, te);
  });
  var O = v(L, 2);
  {
    var Y = (q) => {
      var oe = Uy(), G = f(oe), te = f(G), le = f(te), Me = v(te, 2);
      {
        var H = (ye) => {
          var Ee = du(), de = f(Ee);
          N(
            (he) => {
              Ee.disabled = a(), I(de, `${he ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${_t(e(l).size)} are`
            ]
          ), Q("click", Ee, () => b([...e(l)])), y(ye, Ee);
        };
        U(Me, (ye) => {
          e(l).size && ye(H);
        });
      }
      var V = v(G, 2), se = f(V), W = v(V, 2);
      li(W, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (ye) => _(l, ii(e(l), ye.id), !0)
      }), N(() => {
        I(le, `Not ${t.person.name ?? ""}`), I(se, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), y(q, oe);
    };
    U(O, (q) => {
      e(s).length && q(Y);
    });
  }
  var K = v(O, 2);
  {
    var J = (q) => {
      var oe = Ky(), G = f(oe), te = f(G), le = v(G, 2), Me = f(le), H = v(le, 2), V = v(H, 2), se = v(V, 2);
      N(
        (W, ye) => {
          I(te, W), le.disabled = a(), I(Me, `Not ${t.person.name ?? ""}`), V.disabled = ye;
        },
        [
          () => _t(e(o).size),
          () => a() || !Pr(e(i))
        ]
      ), Ct("submit", oe, (W) => {
        W.preventDefault(), Pr(e(i)) && h({
          action: "name",
          name: Pr(e(i)),
          faces: [...e(o)]
        });
      }), Q("click", le, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ho(H, () => e(i), (W) => _(i, W)), Q("click", se, () => _(o, /* @__PURE__ */ new Set(), !0)), y(q, oe);
    };
    U(K, (q) => {
      e(o).size && q(J);
    });
  }
  y(n, p), Dt();
}
jt(["click"]);
var Vy = /* @__PURE__ */ M("<option></option>"), Jy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), Zy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Qy = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), $y = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), e2 = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), t2 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), n2 = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), a2 = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), r2 = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), s2 = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), o2 = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), l2 = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), i2 = /* @__PURE__ */ M("<button>Show more</button>"), c2 = /* @__PURE__ */ M("<button> </button>"), u2 = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), d2 = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function f2(n, t) {
  It(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(""), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(Wt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Z(Wt(lu)), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(!1);
  const m = /* @__PURE__ */ B(() => e(r)?.people.find((G) => G.id === e(i)) ?? null), h = /* @__PURE__ */ B(() => Oy(e(r)?.groups ?? [])), g = /* @__PURE__ */ B(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = (G) => _(s, G.message, !0);
  let b = 0;
  async function p() {
    clearTimeout(b);
    try {
      _(r, await Kt.people()), pi(l);
    } catch (G) {
      k(G);
    }
    e(r)?.matching && (b = setTimeout(p, 1200));
  }
  async function x(G) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: te } = await Kt.name(G);
      return await p(), G.action === "rename" && S(te, !0), !0;
    } catch (te) {
      return k(te), !1;
    } finally {
      _(o, !1);
    }
  }
  function S(G, te = !1) {
    const le = G ? `/people?who=${G}` : "/people";
    te ? history.replaceState(null, "", le) : history.pushState(null, "", le), _(i, G, !0), scrollTo(0, 0);
  }
  bn(() => (p(), () => clearTimeout(b))), Pt(() => {
    document.title = e(m) ? `${e(m).name} · People` : "People";
  });
  var R = d2();
  Ct("popstate", vn, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = Je(R);
  ul(z, { title: "People" });
  var D = v(z, 2);
  Mt(D, 21, () => e(r)?.people ?? [], (G) => G.id, (G, te) => {
    var le = Vy(), Me = {};
    N(() => {
      Me !== (Me = e(te).name) && (le.value = (le.__value = e(te).name) ?? "");
    }), y(G, le);
  });
  var A = v(D, 2), E = f(A);
  {
    var C = (G) => {
      var te = Jy(), le = f(te);
      N(() => I(le, `That did not work: ${e(s) ?? ""}`)), y(G, te);
    };
    U(E, (G) => {
      e(s) && G(C);
    });
  }
  var L = v(E, 2);
  {
    var O = (G) => {
      var te = Zy();
      y(G, te);
    };
    U(L, (G) => {
      e(r)?.failed && G(O);
    });
  }
  var Y = v(L, 2);
  {
    var K = (G) => {
      var te = ua(), le = Je(te);
      {
        var Me = (H) => {
          var V = Qy();
          y(H, V);
        };
        U(le, (H) => {
          e(s) || H(Me);
        });
      }
      y(G, te);
    }, J = (G) => {
      var te = $y();
      y(G, te);
    }, q = (G) => {
      var te = e2(), le = Je(te), Me = v(le, 2);
      fo(Me, () => e(m).id, (H) => {
        Xy(H, {
          get person() {
            return e(m);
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
      }), Q("click", le, () => S(null)), y(G, te);
    }, oe = (G) => {
      var te = u2(), le = Je(te);
      {
        var Me = (Se) => {
          var ke = s2();
          Mt(ke, 21, () => e(r).people, (Ue) => Ue.id, (Ue, We) => {
            var ct = r2(), rt = f(ct);
            {
              var Tt = (ot) => {
                var xt = t2();
                N(() => ue(xt, "src", `/f/${e(We).face ?? ""}`)), y(ot, xt);
              }, Ie = (ot) => {
                var xt = n2();
                y(ot, xt);
              };
              U(rt, (ot) => {
                e(We).face ? ot(Tt) : ot(Ie, -1);
              });
            }
            var Qe = v(rt, 2), fe = f(Qe), _e = v(Qe, 2), Te = f(_e), Be = v(_e, 2);
            {
              var nt = (ot) => {
                var xt = a2(), ne = f(xt);
                N((re) => I(ne, `${re ?? ""} to check`), [() => _t(e(We).unsure)]), y(ot, xt);
              };
              U(Be, (ot) => {
                e(We).unsure && ot(nt);
              });
            }
            N(
              (ot) => {
                I(fe, e(We).name), I(Te, `${ot ?? ""} ${e(We).photos === 1 ? "photo" : "photos"}`);
              },
              [() => _t(e(We).photos)]
            ), Q("click", ct, () => S(e(We).id)), y(Ue, ct);
          }), y(Se, ke);
        };
        U(le, (Se) => {
          e(r).people.length && Se(Me);
        });
      }
      var H = v(le, 2);
      {
        var V = (Se) => {
          var ke = l2(), Ue = v(f(ke), 4);
          Mt(Ue, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (rt) => rt.grp, (rt, Tt) => {
            cu(rt, {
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
          var We = v(Ue, 2);
          {
            var ct = (rt) => {
              var Tt = o2(), Ie = f(Tt), Qe = f(Ie);
              N((fe) => I(Qe, `Show all ${fe ?? ""}`), [() => _t(e(h).pets.length)]), Q("click", Ie, () => _(d, !0)), y(rt, Tt);
            };
            U(We, (rt) => {
              e(h).pets.length > a && !e(d) && rt(ct);
            });
          }
          y(Se, ke);
        };
        U(H, (Se) => {
          e(h).pets.length && Se(V);
        });
      }
      var se = v(H, 2), W = f(se), ye = f(W), Ee = v(W, 2), de = f(Ee);
      {
        var he = (Se) => {
          var ke = gn("Finding more photos of the people you named…");
          y(Se, ke);
        }, me = (Se) => {
          var ke = gn();
          N((Ue) => I(ke, `${Ue ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => _t(e(h).likely.length)]), y(Se, ke);
        }, Xe = (Se) => {
          var ke = gn("Everybody you seem to know has a name.");
          y(Se, ke);
        };
        U(de, (Se) => {
          e(r).matching ? Se(he) : e(h).likely.length ? Se(me, 1) : Se(Xe, -1);
        });
      }
      var ge = v(Ee, 2);
      Mt(ge, 17, () => e(g).slice(0, e(c)), (Se) => Se.grp, (Se, ke) => {
        cu(Se, {
          get group() {
            return e(ke);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      });
      var Re = v(ge, 2), ce = f(Re);
      {
        var we = (Se) => {
          var ke = i2();
          Q("click", ke, () => _(c, e(c) + lu)), y(Se, ke);
        };
        U(ce, (Se) => {
          e(g).length > e(c) && Se(we);
        });
      }
      var Ve = v(ce, 2);
      {
        var it = (Se) => {
          var ke = c2(), Ue = f(ke);
          N((We) => I(Ue, `Include ${We ?? ""} who look like strangers`), [() => _t(e(h).others.length)]), Q("click", ke, () => _(u, !0)), y(Se, ke);
        };
        U(Ve, (Se) => {
          e(h).others.length && !e(u) && Se(it);
        });
      }
      N(() => I(ye, e(r).people.length ? "Who else is here" : "Who is here")), y(G, te);
    };
    U(Y, (G) => {
      e(r) === null ? G(K) : e(r).ready ? e(m) ? G(q, 2) : G(oe, -1) : G(J, 1);
    });
  }
  y(n, R), Dt();
}
jt(["click"]);
og();
Ei();
const h2 = { "/add": rp, "/people": f2, "/out": Ay };
_h(h2[location.pathname] ?? ry, { target: document.getElementById("app") });
