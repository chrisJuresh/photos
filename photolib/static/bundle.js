var tl = Array.isArray, Gd = Array.prototype.indexOf, jo = Array.prototype.includes, nl = Array.from, Xd = Object.defineProperty, Rr = Object.getOwnPropertyDescriptor, Vd = Object.getOwnPropertyDescriptors, fu = Object.prototype, Zd = Array.prototype, oi = Object.getPrototypeOf, ji = Object.isExtensible;
function bs(n) {
  return typeof n == "function";
}
const Xt = () => {
};
function Jd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function hu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function li(n, t, a = !1) {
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
const Wn = 2, Rs = 4, al = 8, vu = 1 << 24, Aa = 16, Pa = 32, mr = 64, Ll = 128, Ra = 512, Ln = 1024, Nn = 2048, Fa = 4096, ra = 8192, ba = 16384, ds = 32768, Nl = 1 << 25, _r = 65536, Fo = 1 << 17, Qd = 1 << 18, Ds = 1 << 19, $d = 1 << 20, Za = 1 << 25, is = 65536, Bo = 1 << 21, ks = 1 << 22, Pr = 1 << 23, zr = Symbol("$state"), gu = Symbol("legacy props"), ef = Symbol(""), pu = Symbol("attributes"), Il = Symbol("class"), Dl = Symbol("style"), jl = Symbol("text"), zo = Symbol("form reset"), go = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), tf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function mu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function nf() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function af(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function rf(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function sf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function of(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function lf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function cf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function uf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function df() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function ff() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function hf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const vf = 1, gf = 2, _u = 4, pf = 8, mf = 16, _f = 1, bf = 4, wf = 8, yf = 16, xf = 1, kf = 2, Sf = 4, bu = 1, Mf = 2, Cn = Symbol("uninitialized"), Ef = "http://www.w3.org/1999/xhtml";
function Tf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Af() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Rf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function wu(n) {
  return n === this.v;
}
function Pf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function yu(n) {
  return !Pf(n, this.v);
}
const zf = [];
function Fi(n, t = !1, a = !1) {
  return Oo(n, /* @__PURE__ */ new Map(), "", zf, null, a);
}
function Oo(n, t, a, r, s = null, o = !1) {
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
    if (tl(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var u = 0; u < n.length; u += 1) {
        var c = n[u];
        u in n && (i[u] = Oo(c, t, a, r, null, o));
      }
      return i;
    }
    if (oi(n) === fu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Oo(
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
      return Oo(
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
function Ps(n) {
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
      Wt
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
      qu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Gn = t.p, n ?? /** @type {T} */
  {};
}
function xu() {
  return !0;
}
let ns = [];
function ku() {
  var n = ns;
  ns = [], Jd(n);
}
function Ia(n) {
  if (ns.length === 0 && !oo) {
    var t = ns;
    queueMicrotask(() => {
      t === ns && ku();
    });
  }
  ns.push(n);
}
function Of() {
  for (; ns.length > 0; )
    ku();
}
function Su(n) {
  var t = Wt;
  if (t === null)
    return Gt.f |= Pr, n;
  if ((t.f & ds) === 0 && (t.f & Rs) === 0)
    throw n;
  Ar(n, t);
}
function Ar(n, t) {
  if (!(t !== null && (t.f & ba) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Ll) !== 0) {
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
const Cf = -7169;
function En(n, t) {
  n.f = n.f & Cf | t;
}
function ii(n) {
  (n.f & Ra) !== 0 || n.deps === null ? En(n, Ln) : En(n, Fa);
}
function Mu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Wn) === 0 || (t.f & is) === 0 || (t.f ^= is, Mu(
        /** @type {Derived} */
        t.deps
      ));
}
function Eu(n, t, a) {
  (n.f & Nn) !== 0 ? t.add(n) : (n.f & Fa) !== 0 && a.add(n), Mu(n.deps), En(n, Ln);
}
let ko = !1;
function Lf(n) {
  var t = ko;
  try {
    return ko = !1, [n(), ko];
  } finally {
    ko = t;
  }
}
function rl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Ia(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Bi = !1;
function Nf() {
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
            t[zo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function If(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  _o(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function er(n) {
  var t = Gt, a = Wt;
  za(null), $a(null);
  try {
    return n();
  } finally {
    za(t), $a(a);
  }
}
function Tu(n, t, a, r = a) {
  n.addEventListener(t, () => er(a));
  const s = (
    /** @type {any} */
    n[zo]
  );
  s ? n[zo] = () => {
    s(), r(!0);
  } : n[zo] = () => r(!0), Nf();
}
function Au(n) {
  let t = 0, a = cs(0), r;
  return () => {
    hi() && (e(a), bo(() => (t === 0 && (r = gn(() => n(() => lo(a)))), t += 1, () => {
      Ia(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, lo(a));
      });
    })));
  };
}
var Df = _r | Ds;
function jf(n, t, a, r) {
  new Ff(n, t, a, r);
}
class Ff {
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
  #_ = Au(() => (this.#d = cs(this.#g), () => {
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
        Wt
      );
      l.b = this, l.f |= Ll, r(o);
    }, this.parent = /** @type {Effect} */
    Wt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Fs(() => {
      this.#h();
    }, Df);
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
        Rf();
        return;
      }
      a = !0, r && hf(), this.#i !== null && os(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Ar(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Ea(() => t(this.#e)), Ia(() => {
      var a = this.#s = document.createDocumentFragment(), r = vr();
      a.append(r), this.#o = this.#v(() => Ea(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, os(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        qt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Ea(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        gi(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ea(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          qt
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
    var a = Wt, r = Gt, s = Gn;
    $a(this.#r), za(this.#r), Ps(this.#r.ctx);
    try {
      return Or.ensure(), t();
    } catch (o) {
      return Su(o), null;
    } finally {
      $a(a), za(r), Ps(s);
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
      this.#u = !1, this.#d && zs(this.#d, this.#g);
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
    qt?.is_fork ? (this.#o && qt.skip_effect(this.#o), this.#a && qt.skip_effect(this.#a), this.#i && qt.skip_effect(this.#i), qt.oncommit(() => {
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
          return Ea(() => {
            var i = (
              /** @type {Effect} */
              Wt
            );
            i.b = this, i.f |= Ll, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Ar(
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
        Ar(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Ar(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Bf(n, t, a, r) {
  const s = co;
  var o = n.filter((_) => !_.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Wt
  ), u = Hf(), c = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((_) => _.promise)) : null;
  function d(_) {
    if ((i.f & ba) === 0) {
      u();
      try {
        r([...l, ..._]);
      } catch (k) {
        Ar(k, i);
      }
      Ho();
    }
  }
  var p = Ru();
  if (a.length === 0) {
    c.then(() => d([])).finally(p);
    return;
  }
  function v() {
    Promise.all(a.map((_) => /* @__PURE__ */ qf(_))).then(d).catch((_) => Ar(_, i)).finally(p);
  }
  c ? c.then(() => {
    u(), v(), Ho();
  }) : v();
}
function Hf() {
  var n = (
    /** @type {Effect} */
    Wt
  ), t = Gt, a = Gn, r = (
    /** @type {Batch} */
    qt
  );
  return function(o = !0) {
    $a(n), za(t), Ps(a), o && (n.f & ba) === 0 && (r?.activate(), r?.apply());
  };
}
function Ho(n = !0) {
  $a(null), za(null), Ps(null), n && qt?.deactivate();
}
function Ru() {
  var n = (
    /** @type {Effect} */
    Wt
  ), t = n.b, a = (
    /** @type {Batch} */
    qt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function co(n) {
  var t = Wn | Nn;
  return Wt !== null && (Wt.f |= Ds), {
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
    parent: Wt,
    ac: null
  };
}
const $s = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function qf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Wt
  );
  r === null && nf();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = cs(
    /** @type {V} */
    Cn
  ), l = !Gt, i = /* @__PURE__ */ new Set();
  return ah(() => {
    var u = (
      /** @type {Effect} */
      Wt
    ), c = hu();
    s = c.promise;
    try {
      Promise.resolve(n()).then(c.resolve, (_) => {
        _ !== go && c.reject(_);
      }).finally(Ho);
    } catch (_) {
      c.reject(_), Ho();
    }
    var d = (
      /** @type {Batch} */
      qt
    );
    if (l) {
      if ((u.f & ds) !== 0)
        var p = Ru();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(u)?.reject($s);
      else
        for (const _ of i.values())
          _.reject($s);
      i.add(c), d.async_deriveds.set(u, c);
    }
    const v = (_, k = void 0) => {
      p?.(), i.delete(c), k !== $s && (d.activate(), k ? (o.f |= Pr, zs(o, k)) : ((o.f & Pr) !== 0 && (o.f ^= Pr), zs(o, _)), d.deactivate());
    };
    c.promise.then(v, (_) => v(null, _ || "unknown"));
  }), _o(() => {
    for (const u of i)
      u.reject($s);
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
function W(n) {
  const t = /* @__PURE__ */ co(n);
  return Gu(t), t;
}
// @__NO_SIDE_EFFECTS__
function po(n) {
  const t = /* @__PURE__ */ co(n);
  return t.equals = yu, t;
}
function Wf(n) {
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
  var t, a = Wt, r = n.parent;
  if (!br && r !== null && n.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ba | ra)) !== 0)
    return Tf(), n.v;
  $a(r);
  try {
    n.f &= ~is, Wf(n), t = Ju(n);
  } finally {
    $a(a);
  }
  return t;
}
function Pu(n) {
  var t = ci(n);
  if (!n.equals(t) && (n.wv = Vu(), (!qt?.is_fork || n.deps === null) && (qt !== null ? (qt.capture(n, t, !0), Fl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    En(n, Ln);
    return;
  }
  br || (Da !== null ? (hi() || qt?.is_fork) && Da.set(n, t) : ii(n));
}
function Yf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && er(() => {
        t.ac.abort(go), t.ac = null;
      }), t.fn !== null && (t.teardown = Xt), uo(t, 0), vi(t));
}
function zu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Os(t);
}
let fl = null, hs = null, qt = null, Fl = null, Da = null, Bl = null, oo = !1, hl = !1, ws = null, Co = null;
var Hi = 0;
let Uf = 1;
class Or {
  id = Uf++;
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
    hs === null ? fl = hs = this : (hs.#t = this, this.#n = hs), hs = this;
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
        En(s, Fa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Hi++ > 1e3 && (this.#v(), Gf());
    for (const u of this.#c)
      this.#u.delete(u), En(u, Nn), this.schedule(u);
    for (const u of this.#u)
      En(u, Fa), this.schedule(u);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ws = [], r = [], s = Co = [];
    for (const u of t)
      try {
        this.#y(u, a, r);
      } catch (c) {
        throw Lu(u), this.#_() || this.discard(), c;
      }
    if (qt = null, s.length > 0) {
      var o = Or.ensure();
      for (const u of s)
        o.schedule(u);
    }
    if (ws = null, Co = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [u, c] of this.#f)
        Cu(u, c);
      s.length > 0 && /** @type {unknown} */
      qt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const u of this.#l) u(this);
    this.#l.clear(), Fl = this, qi(r), qi(a), Fl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      qt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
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
    t.f ^= Ln;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Pa | mr)) !== 0, i = l && (o & Ln) !== 0, u = i || (o & ra) !== 0 || this.#f.has(s);
      if (!u && s.fn !== null) {
        l ? s.f ^= Ln : (o & Rs) !== 0 ? a.push(s) : wo(s) && ((o & Aa) !== 0 && this.#u.add(s), Os(s));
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
      if (s !== null && !((r.f & Wn) !== 0 && (r.f & (Nn | Fa)) === 0))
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
            o & (ks | Aa) && !this.async_deriveds.has(l) && (this.#u.delete(l), En(l, Nn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#v(), qt = this, this.#m();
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
    t.v !== Cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Pr) === 0 && (this.current.set(t, [a, r]), Da?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    qt = this;
  }
  deactivate() {
    qt = null, Da = null;
  }
  flush() {
    try {
      hl = !0, qt = this, this.#m();
    } finally {
      Hi = 0, Bl = null, ws = null, Co = null, hl = !1, qt = null, Da = null, ss.clear();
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
    for (let p = fl; p !== null; p = p.#t) {
      var t = p.id < this.id, a = [];
      for (const [v, [_, k]] of this.current) {
        if (p.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(v)[0]
          );
          if (t && _ !== r)
            p.current.set(v, [_, k]);
          else
            continue;
        }
        a.push(v);
      }
      if (t)
        for (const [v, _] of this.async_deriveds) {
          const k = p.async_deriveds.get(v);
          k && _.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...p.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        p.current.get(v)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && p.discard();
        else if (a.length > 0) {
          if (t)
            for (const v of this.#p)
              p.unskip_effect(v, (_) => {
                (_.f & (Aa | ks)) !== 0 ? p.schedule(_) : p.#h([_]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var u of a)
            Ou(u, o, l, i);
          i = /* @__PURE__ */ new Map();
          var c = [...p.current].filter(([v, _]) => {
            const k = this.current.get(v);
            return k ? k[0] !== _[0] || k[1] !== _[1] : !0;
          }).map(([v]) => v);
          if (c.length > 0)
            for (const v of this.#g)
              (v.f & (ba | ra | Fo)) === 0 && ui(v, c, i) && ((v.f & (ks | Aa)) !== 0 ? (En(v, Nn), p.schedule(v)) : p.#c.add(v));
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
    return (this.#i ??= hu()).promise;
  }
  static ensure() {
    if (qt === null) {
      const t = qt = new Or();
      !hl && !oo && Ia(() => {
        t.#e || t.flush();
      });
    }
    return qt;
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
    if (Bl = t, t.b?.is_pending && (t.f & (Rs | al | vu)) !== 0 && (t.f & ds) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ws !== null && a === Wt && (Gt === null || (Gt.f & Wn) === 0))
        return;
      if ((r & (mr | Pa)) !== 0) {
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
      t === null ? fl = a : t.#t = a, a === null ? hs = t : a.#n = t, this.linked = !1;
    }
  }
}
function Kf(n) {
  var t = oo;
  oo = !0;
  try {
    for (var a; ; ) {
      if (Of(), qt === null)
        return (
          /** @type {T} */
          a
        );
      qt.flush();
    }
  } finally {
    oo = t;
  }
}
function Gf() {
  try {
    lf();
  } catch (n) {
    Ar(n, Bl);
  }
}
let cr = null;
function qi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (ba | ra)) === 0 && wo(r) && (cr = /* @__PURE__ */ new Set(), Os(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Yu(r), cr?.size > 0)) {
        ss.clear();
        for (const s of cr) {
          if ((s.f & (ba | ra)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            cr.has(l) && (cr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const u = o[i];
            (u.f & (ba | ra)) === 0 && Os(u);
          }
        }
        cr.clear();
      }
    }
    cr = null;
  }
}
function Ou(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Wn) !== 0 ? Ou(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (ks | Aa)) !== 0 && (o & Nn) === 0 && ui(s, t, r) && (En(s, Nn), di(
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
      if (jo.call(t, s))
        return !0;
      if ((s.f & Wn) !== 0 && ui(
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
  qt.schedule(n);
}
function Cu(n, t) {
  if (!((n.f & Pa) !== 0 && (n.f & Ln) !== 0)) {
    (n.f & Nn) !== 0 ? t.d.push(n) : (n.f & Fa) !== 0 && t.m.push(n), En(n, Ln);
    for (var a = n.first; a !== null; )
      Cu(a, t), a = a.next;
  }
}
function Lu(n) {
  En(n, Ln);
  for (var t = n.first; t !== null; )
    Lu(t), t = t.next;
}
let qo = /* @__PURE__ */ new Set();
const ss = /* @__PURE__ */ new Map();
let Nu = !1;
function cs(n, t) {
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
  const a = cs(n);
  return Gu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Xf(n, t = !1, a = !0) {
  const r = cs(n);
  return t || (r.equals = yu), r;
}
function g(n, t, a = !1) {
  Gt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ja || (Gt.f & Fo) !== 0) && xu() && (Gt.f & (Wn | Aa | ks | Fo)) !== 0 && (Qa === null || !Qa.has(n)) && ff();
  let r = a ? Ft(t) : t;
  return zs(n, r, Co);
}
function zs(n, t, a = null) {
  if (!n.equals(t)) {
    ss.set(n, br ? t : n.v);
    var r = Or.ensure();
    if (r.capture(n, t), (n.f & Wn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Nn) !== 0 && ci(s), Da === null && ii(s);
    }
    n.wv = Vu(), Iu(n, Nn, a), Wt !== null && (Wt.f & Ln) !== 0 && (Wt.f & (Pa | mr)) === 0 && (Sa === null ? oh([n]) : Sa.push(n)), !r.is_fork && qo.size > 0 && !Nu && Vf();
  }
  return t;
}
function Vf() {
  Nu = !1;
  for (const n of qo) {
    (n.f & Ln) !== 0 && En(n, Fa);
    let t;
    try {
      t = wo(n);
    } catch {
      t = !0;
    }
    t && Os(n);
  }
  qo.clear();
}
function fi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return g(n, a), r;
}
function lo(n) {
  g(n, n.v + 1);
}
function Iu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, u = (i & Nn) === 0;
      if (u && En(l, t), (i & Fo) !== 0)
        qo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Wn) !== 0) {
        var c = (
          /** @type {Derived} */
          l
        );
        Da?.delete(c), (i & is) === 0 && (i & Ra && (Wt === null || (Wt.f & Bo) === 0) && (l.f |= is), Iu(c, Fa, a));
      } else if (u) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Aa) !== 0 && cr !== null && cr.add(d), a !== null ? a.push(d) : di(d);
      }
    }
}
function Ft(n) {
  if (typeof n != "object" || n === null || zr in n)
    return n;
  const t = oi(n);
  if (t !== fu && t !== Zd)
    return n;
  var a = /* @__PURE__ */ new Map(), r = tl(n), s = /* @__PURE__ */ Z(0), o = ls, l = (i) => {
    if (ls === o)
      return i();
    var u = Gt, c = ls;
    za(null), Ui(o);
    var d = i();
    return za(u), Ui(c), d;
  };
  return r && a.set("length", /* @__PURE__ */ Z(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && uf();
        var d = a.get(u);
        return d === void 0 ? l(() => {
          var p = /* @__PURE__ */ Z(c.value);
          return a.set(u, p), p;
        }) : g(d, c.value, !0), !0;
      },
      deleteProperty(i, u) {
        var c = a.get(u);
        if (c === void 0) {
          if (u in i) {
            const d = l(() => /* @__PURE__ */ Z(Cn));
            a.set(u, d), lo(s);
          }
        } else
          g(c, Cn), lo(s);
        return !0;
      },
      get(i, u, c) {
        if (u === zr)
          return n;
        var d = a.get(u), p = u in i;
        if (d === void 0 && (!p || Rr(i, u)?.writable) && (d = l(() => {
          var _ = Ft(p ? i[u] : Cn), k = /* @__PURE__ */ Z(_);
          return k;
        }), a.set(u, d)), d !== void 0) {
          var v = e(d);
          return v === Cn ? void 0 : v;
        }
        return Reflect.get(i, u, c);
      },
      getOwnPropertyDescriptor(i, u) {
        var c = Reflect.getOwnPropertyDescriptor(i, u);
        if (c && "value" in c) {
          var d = a.get(u);
          d && (c.value = e(d));
        } else if (c === void 0) {
          var p = a.get(u), v = p?.v;
          if (p !== void 0 && v !== Cn)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return c;
      },
      has(i, u) {
        if (u === zr)
          return !0;
        var c = a.get(u), d = c !== void 0 && c.v !== Cn || Reflect.has(i, u);
        if (c !== void 0 || Wt !== null && (!d || Rr(i, u)?.writable)) {
          c === void 0 && (c = l(() => {
            var v = d ? Ft(i[u]) : Cn, _ = /* @__PURE__ */ Z(v);
            return _;
          }), a.set(u, c));
          var p = e(c);
          if (p === Cn)
            return !1;
        }
        return d;
      },
      set(i, u, c, d) {
        var p = a.get(u), v = u in i;
        if (r && u === "length")
          for (var _ = c; _ < /** @type {Source<number>} */
          p.v; _ += 1) {
            var k = a.get(_ + "");
            k !== void 0 ? g(k, Cn) : _ in i && (k = l(() => /* @__PURE__ */ Z(Cn)), a.set(_ + "", k));
          }
        if (p === void 0)
          (!v || Rr(i, u)?.writable) && (p = l(() => /* @__PURE__ */ Z(void 0)), g(p, Ft(c)), a.set(u, p));
        else {
          v = p.v !== Cn;
          var w = l(() => Ft(c));
          g(p, w);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, u);
        if (m?.set && m.set.call(d, c), !v) {
          if (r && typeof u == "string") {
            var x = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(u);
            Number.isInteger(M) && M >= x.v && g(x, M + 1);
          }
          lo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var u = Reflect.ownKeys(i).filter((p) => {
          var v = a.get(p);
          return v === void 0 || v.v !== Cn;
        });
        for (var [c, d] of a)
          d.v !== Cn && !(c in i) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        df();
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
function Zf(n, t) {
  return Object.is(Wi(n), Wi(t));
}
var pn, Du, ju, Fu, Bu;
function Jf() {
  if (pn === void 0) {
    pn = window, Du = document, ju = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Fu = Rr(t, "firstChild").get, Bu = Rr(t, "nextSibling").get, ji(n) && (n[Il] = void 0, n[pu] = null, n[Dl] = void 0, n.__e = void 0), ji(a) && (a[jl] = void 0);
  }
}
function vr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function ur(n) {
  return (
    /** @type {TemplateNode | null} */
    Fu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function mo(n) {
  return (
    /** @type {TemplateNode | null} */
    Bu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ ur(n);
}
function Ze(n, t = !1) {
  {
    var a = /* @__PURE__ */ ur(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ mo(a) : a;
  }
}
function h(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ mo(r);
  return r;
}
function Qf(n) {
  n.textContent = "";
}
function Hu() {
  return !1;
}
function $f(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function eh(n) {
  Wt === null && (Gt === null && of(), sf()), br && rf();
}
function th(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function wr(n, t) {
  var a = Wt;
  a !== null && (a.f & ra) !== 0 && (n |= ra);
  var r = {
    ctx: Gn,
    deps: null,
    nodes: null,
    f: n | Nn | Ra,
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
  qt?.register_created_effect(r);
  var s = r;
  if ((n & Rs) !== 0)
    ws !== null ? ws.push(r) : Or.ensure().schedule(r);
  else if (t !== null) {
    try {
      Os(r);
    } catch (l) {
      throw ha(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ds) === 0 && (s = s.first, (n & Aa) !== 0 && (n & _r) !== 0 && s !== null && (s.f |= _r));
  }
  if (s !== null && (s.parent = a, a !== null && th(s, a), Gt !== null && (Gt.f & Wn) !== 0 && (n & mr) === 0)) {
    var o = (
      /** @type {Derived} */
      Gt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function hi() {
  return Gt !== null && !ja;
}
function _o(n) {
  const t = wr(al, null);
  return En(t, Ln), t.teardown = n, t;
}
function zt(n) {
  eh();
  var t = (
    /** @type {Effect} */
    Wt.f
  ), a = !Gt && (t & Pa) !== 0 && Gn !== null && !Gn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Gn
    );
    (r.e ??= []).push(n);
  } else
    return qu(n);
}
function qu(n) {
  return wr(Rs | $d, n);
}
function nh(n) {
  Or.ensure();
  const t = wr(mr | Ds, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? os(t, () => {
      ha(t), r(void 0);
    }) : (ha(t), r(void 0));
  });
}
function js(n) {
  return wr(Rs, n);
}
function ah(n) {
  return wr(ks | Ds, n);
}
function bo(n, t = 0) {
  return wr(al | t, n);
}
function L(n, t = [], a = [], r = []) {
  Bf(r, t, a, (s) => {
    wr(al, () => {
      n(...s.map(e));
    });
  });
}
function Fs(n, t = 0) {
  var a = wr(Aa | t, n);
  return a;
}
function Ea(n) {
  return wr(Pa | Ds, n);
}
function Wu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = br, r = Gt;
    Yi(!0), za(null);
    try {
      t.call(null);
    } finally {
      Yi(a), za(r);
    }
  }
}
function vi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && er(() => {
      s.abort(go);
    });
    var r = a.next;
    (a.f & mr) !== 0 ? a.parent = null : ha(a, t), a = r;
  }
}
function rh(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Pa) === 0 && ha(t), t = a;
  }
}
function ha(n, t = !0) {
  var a = !1;
  (t || (n.f & Qd) !== 0) && n.nodes !== null && n.nodes.end !== null && (sh(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Nl, vi(n, t && !a), uo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Wu(n), n.f ^= Nl, n.f |= ba;
  var s = n.parent;
  s !== null && s.first !== null && Yu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function sh(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ mo(n);
    n.remove(), n = a;
  }
}
function Yu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function os(n, t, a = !0) {
  var r = [];
  Uu(n, r, !0);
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
function Uu(n, t, a) {
  if ((n.f & ra) === 0) {
    n.f ^= ra;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & mr) === 0) {
        var l = (s.f & _r) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Pa) !== 0 && (n.f & Aa) !== 0;
        Uu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Wo(n) {
  Ku(n, !0);
}
function Ku(n, t) {
  if ((n.f & ra) !== 0) {
    n.f ^= ra, (n.f & Ln) === 0 && (En(n, Nn), Or.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & _r) !== 0 || (a.f & Pa) !== 0;
      Ku(a, s ? t : !1), a = r;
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
      var s = a === r ? null : /* @__PURE__ */ mo(a);
      t.append(a), a = s;
    }
}
let Lo = !1, br = !1;
function Yi(n) {
  br = n;
}
let Gt = null, ja = !1;
function za(n) {
  Gt = n;
}
let Wt = null;
function $a(n) {
  Wt = n;
}
let Qa = null;
function Gu(n) {
  Gt !== null && (Qa ??= /* @__PURE__ */ new Set()).add(n);
}
let fa = null, _a = 0, Sa = null;
function oh(n) {
  Sa = n;
}
let Xu = 1, as = 0, ls = as;
function Ui(n) {
  ls = n;
}
function Vu() {
  return ++Xu;
}
function wo(n) {
  var t = n.f;
  if ((t & Nn) !== 0)
    return !0;
  if (t & Wn && (n.f &= ~is), (t & Fa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (wo(
        /** @type {Derived} */
        o
      ) && Pu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Ra) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Da === null && En(n, Ln);
  }
  return !1;
}
function Zu(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Qa !== null && Qa.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Wn) !== 0 ? Zu(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? En(o, Nn) : (o.f & Ln) !== 0 && En(o, Fa), di(
        /** @type {Effect} */
        o
      ));
    }
}
function Ju(n) {
  var t = fa, a = _a, r = Sa, s = Gt, o = Qa, l = Gn, i = ja, u = ls, c = n.f;
  fa = /** @type {null | Value[]} */
  null, _a = 0, Sa = null, Gt = (c & (Pa | mr)) === 0 ? n : null, Qa = null, Ps(n.ctx), ja = !1, ls = ++as, n.ac !== null && (er(() => {
    n.ac.abort(go);
  }), n.ac = null);
  try {
    n.f |= Bo;
    var d = (
      /** @type {Function} */
      n.fn
    ), p = d();
    n.f |= ds;
    var v = n.deps, _ = qt?.is_fork;
    if (fa !== null) {
      var k;
      if (_ || uo(n, _a), v !== null && _a > 0)
        for (v.length = _a + fa.length, k = 0; k < fa.length; k++)
          v[_a + k] = fa[k];
      else
        n.deps = v = fa;
      if (hi() && (n.f & Ra) !== 0)
        for (k = _a; k < v.length; k++)
          (v[k].reactions ??= []).push(n);
    } else !_ && v !== null && _a < v.length && (uo(n, _a), v.length = _a);
    if (xu() && Sa !== null && !ja && v !== null && (n.f & (Wn | Fa | Nn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Sa.length; k++)
        Zu(
          Sa[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (as++, s.deps !== null)
        for (let w = 0; w < a; w += 1)
          s.deps[w].rv = as;
      if (t !== null)
        for (const w of t)
          w.rv = as;
      Sa !== null && (r === null ? r = Sa : r.push(.../** @type {Source[]} */
      Sa));
    }
    return (n.f & Pr) !== 0 && (n.f ^= Pr), p;
  } catch (w) {
    return Su(w);
  } finally {
    n.f ^= Bo, fa = t, _a = a, Sa = r, Gt = s, Qa = o, Ps(l), ja = i, ls = u;
  }
}
function lh(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Gd.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Wn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (fa === null || !jo.call(fa, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Ra) !== 0 && (o.f ^= Ra, o.f &= ~is), o.v !== Cn && ii(o), o.ac !== null && er(() => {
      o.ac.abort(go), o.ac = null, En(o, Nn);
    }), Yf(o), uo(o, 0);
  }
}
function uo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      lh(n, a[r]);
}
function Os(n) {
  var t = n.f;
  if ((t & ba) === 0) {
    En(n, Ln);
    var a = Wt, r = Lo;
    Wt = n, Lo = (t & (Pa | mr)) === 0;
    try {
      (t & (Aa | vu)) !== 0 ? rh(n) : vi(n), Wu(n);
      var s = Ju(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Xu;
      var o;
    } finally {
      Lo = r, Wt = a;
    }
  }
}
async function Cr() {
  await Promise.resolve(), Kf();
}
function e(n) {
  var t = n.f, a = (t & Wn) !== 0;
  if (Gt !== null && !ja) {
    var r = Wt !== null && (Wt.f & ba) !== 0;
    if (!r && (Qa === null || !Qa.has(n))) {
      var s = Gt.deps;
      if ((Gt.f & Bo) !== 0)
        n.rv < as && (n.rv = as, fa === null && s !== null && s[_a] === n ? _a++ : fa === null ? fa = [n] : fa.push(n));
      else {
        Gt.deps ??= [], jo.call(Gt.deps, n) || Gt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Gt] : jo.call(o, Gt) || o.push(Gt);
      }
    }
  }
  if (br && ss.has(n))
    return ss.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (br) {
      var i = l.v;
      return ((l.f & Ln) === 0 && l.reactions !== null || $u(l)) && (i = ci(l)), ss.set(l, i), i;
    }
    var u = (l.f & Ra) === 0 && !ja && Gt !== null && (Lo || (Gt.f & Ra) !== 0), c = (l.f & ds) === 0;
    wo(l) && (u && (l.f |= Ra), Pu(l)), u && !c && (zu(l), Qu(l));
  }
  if (Da?.has(n))
    return Da.get(n);
  if ((n.f & Pr) !== 0)
    throw n.v;
  return n.v;
}
function Qu(n) {
  if (n.f |= Ra, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Wn) !== 0 && (t.f & Ra) === 0 && (zu(
        /** @type {Derived} */
        t
      ), Qu(
        /** @type {Derived} */
        t
      ));
}
function $u(n) {
  if (n.v === Cn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (ss.has(t) || (t.f & Wn) !== 0 && $u(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function gn(n) {
  var t = ja;
  try {
    return ja = !0, n();
  } finally {
    ja = t;
  }
}
const ih = ["touchstart", "touchmove"];
function ch(n) {
  return ih.includes(n);
}
const eo = Symbol("events"), ed = /* @__PURE__ */ new Set(), Hl = /* @__PURE__ */ new Set();
function td(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || ql.call(t, o), !o.cancelBubble)
      return er(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ia(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function uh(n, t, a, r = {}) {
  var s = td(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ot(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = td(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && _o(() => {
    t.removeEventListener(n, l, o);
  });
}
function J(n, t, a) {
  (t[eo] ??= {})[n] = a;
}
function jt(n) {
  for (var t = 0; t < n.length; t++)
    ed.add(n[t]);
  for (var a of Hl)
    a(n);
}
let Ki = null;
function ql(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Ki = n;
  var l = 0, i = Ki === n && n[eo];
  if (i) {
    var u = s.indexOf(i);
    if (u !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[eo] = t;
      return;
    }
    var c = s.indexOf(t);
    if (c === -1)
      return;
    u <= c && (l = u);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Xd(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Gt, p = Wt;
    za(null), $a(null);
    try {
      for (var v, _ = []; o !== null && o !== t; ) {
        try {
          var k = o[eo]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (w) {
          v ? _.push(w) : v = w;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let w of _)
          queueMicrotask(() => {
            throw w;
          });
        throw v;
      }
    } finally {
      n[eo] = t, delete n.currentTarget, za(d), $a(p);
    }
  }
}
const dh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function fh(n) {
  return (
    /** @type {string} */
    dh?.createHTML(n) ?? n
  );
}
function nd(n) {
  var t = $f("template");
  return t.innerHTML = fh(n.replaceAll("<!>", "<!---->")), t.content;
}
function Cs(n, t) {
  var a = (
    /** @type {Effect} */
    Wt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function E(n, t) {
  var a = (t & bu) !== 0, r = (t & Mf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = nd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ur(s)));
    var l = (
      /** @type {TemplateNode} */
      r || ju ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ur(l)
      ), u = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Cs(i, u);
    } else
      Cs(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function hh(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & bu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        nd(o)
      ), u = (
        /** @type {Element} */
        /* @__PURE__ */ ur(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ ur(u); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ ur(u)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ ur(u);
    }
    var c = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ur(c)
      ), p = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      Cs(d, p);
    } else
      Cs(c, c);
    return c;
  };
}
// @__NO_SIDE_EFFECTS__
function Xn(n, t) {
  return /* @__PURE__ */ hh(n, t, "svg");
}
function fn(n = "") {
  {
    var t = vr(n + "");
    return Cs(t, t), t;
  }
}
function Zn() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = vr();
  return n.append(t, a), Cs(t, a), n;
}
function b(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Wl = !0;
function C(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[jl] ??= n.nodeValue) && (n[jl] = a, n.nodeValue = `${a}`);
}
function vh(n, t) {
  return gh(n, t);
}
const So = /* @__PURE__ */ new Map();
function gh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Jf();
  var u = void 0, c = nh(() => {
    var d = a ?? t.appendChild(vr());
    jf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (_) => {
        It({});
        var k = (
          /** @type {ComponentContext} */
          Gn
        );
        o && (k.c = o), s && (r.$$events = s), Wl = l, u = n(_, r) || {}, Wl = !0, Dt();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), v = (_) => {
      for (var k = 0; k < _.length; k++) {
        var w = _[k];
        if (!p.has(w)) {
          p.add(w);
          var m = ch(w);
          for (const R of [t, document]) {
            var x = So.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), So.set(R, x));
            var M = x.get(w);
            M === void 0 ? (R.addEventListener(w, ql, { passive: m }), x.set(w, 1)) : x.set(w, M + 1);
          }
        }
      }
    };
    return v(nl(ed)), Hl.add(v), () => {
      for (var _ of p)
        for (const m of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            So.get(m)
          ), w = (
            /** @type {number} */
            k.get(_)
          );
          --w == 0 ? (m.removeEventListener(_, ql), k.delete(_), k.size === 0 && So.delete(m)) : k.set(_, w);
        }
      Hl.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return ph.set(u, c), u;
}
let ph = /* @__PURE__ */ new WeakMap();
class sl {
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
        Wo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Wo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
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
            var c = document.createDocumentFragment();
            gi(l, c), c.append(vr()), this.#t.set(o, { effect: l, fragment: c });
          } else
            ha(l);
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
      qt
    ), s = Hu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = vr();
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
      for (const [i, u] of this.#n)
        i === t ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [i, u] of this.#t)
        i === t ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function G(n, t, a = !1) {
  var r = new sl(n), s = a ? _r : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Fs(() => {
    var l = !1;
    t((i, u = 0) => {
      l = !0, o(u, i);
    }), l || o(-1, null);
  }, s);
}
const mh = Symbol("NaN");
function fo(n, t, a) {
  var r = new sl(n);
  Fs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    mh), r.ensure(s, a);
  });
}
function Na(n, t) {
  return t;
}
function _h(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    os(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Yl(n, nl(o.done)), v.delete(o), v.size === 0 && (n.outrogroups = null);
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
      Qf(d), d.append(c), n.items.clear();
    }
    Yl(n, t, !u);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Yl(n, t, a = !0) {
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
function xt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), u = (t & _u) !== 0;
  if (u) {
    var c = (
      /** @type {Element} */
      n
    );
    l = c.appendChild(vr());
  }
  var d = null, p = /* @__PURE__ */ po(() => {
    var R = a();
    return (
      /** @type {V[]} */
      tl(R) ? R : R == null ? [] : nl(R)
    );
  }), v, _ = /* @__PURE__ */ new Map(), k = !0;
  function w(R) {
    (M.effect.f & ba) === 0 && (M.pending.delete(R), M.fallback = d, bh(M, v, l, t, r), d !== null && (v.length === 0 ? (d.f & Za) === 0 ? Wo(d) : (d.f ^= Za, to(d, null, l)) : os(d, () => {
      d = null;
    })));
  }
  function m(R) {
    M.pending.delete(R);
  }
  var x = Fs(() => {
    v = /** @type {V[]} */
    e(p);
    for (var R = v.length, O = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      qt
    ), A = Hu(), z = 0; z < R; z += 1) {
      var F = v[z], D = r(F, z), S = k ? null : i.get(D);
      S ? (S.v && zs(S.v, F), S.i && zs(S.i, z), A && I.unskip_effect(S.e)) : (S = wh(
        i,
        k ? l : Gi ??= vr(),
        F,
        D,
        z,
        s,
        t,
        a
      ), k || (S.e.f |= Za), i.set(D, S)), O.add(D);
    }
    if (R === 0 && o && !d && (k ? d = Ea(() => o(l)) : (d = Ea(() => o(Gi ??= vr())), d.f |= Za)), R > O.size && af(), !k)
      if (_.set(I, O), A) {
        for (const [N, H] of i)
          O.has(N) || I.skip_effect(H.e);
        I.oncommit(w), I.ondiscard(m);
      } else
        w(I);
    e(p);
  }), M = { effect: x, items: i, pending: _, outrogroups: null, fallback: d };
  k = !1;
}
function Xs(n) {
  for (; n !== null && (n.f & Pa) === 0; )
    n = n.next;
  return n;
}
function bh(n, t, a, r, s) {
  var o = (r & pf) !== 0, l = t.length, i = n.items, u = Xs(n.effect.first), c, d = null, p, v = [], _ = [], k, w, m, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], w = s(k, x), m = /** @type {EachItem} */
      i.get(w).e, (m.f & Za) === 0 && (m.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(m));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], w = s(k, x), m = /** @type {EachItem} */
    i.get(w).e, n.outrogroups !== null)
      for (const S of n.outrogroups)
        S.pending.delete(m), S.done.delete(m);
    if ((m.f & ra) !== 0 && (Wo(m), o && (m.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & Za) !== 0)
      if (m.f ^= Za, m === u)
        to(m, null, a);
      else {
        var M = d ? d.next : u;
        m === n.effect.last && (n.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Mr(n, d, m), Mr(n, m, M), to(m, M, a), d = m, v = [], _ = [], u = Xs(d.next);
        continue;
      }
    if (m !== u) {
      if (c !== void 0 && c.has(m)) {
        if (v.length < _.length) {
          var R = _[0], O;
          d = R.prev;
          var I = v[0], A = v[v.length - 1];
          for (O = 0; O < v.length; O += 1)
            to(v[O], R, a);
          for (O = 0; O < _.length; O += 1)
            c.delete(_[O]);
          Mr(n, I.prev, A.next), Mr(n, d, I), Mr(n, A, R), u = R, d = A, x -= 1, v = [], _ = [];
        } else
          c.delete(m), to(m, u, a), Mr(n, m.prev, m.next), Mr(n, m, d === null ? n.effect.first : d.next), Mr(n, d, m), d = m;
        continue;
      }
      for (v = [], _ = []; u !== null && u !== m; )
        (c ??= /* @__PURE__ */ new Set()).add(u), _.push(u), u = Xs(u.next);
      if (u === null)
        continue;
    }
    (m.f & Za) === 0 && v.push(m), d = m, u = Xs(m.next);
  }
  if (n.outrogroups !== null) {
    for (const S of n.outrogroups)
      S.pending.size === 0 && (Yl(n, nl(S.done)), n.outrogroups?.delete(S));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (u !== null || c !== void 0) {
    var z = [];
    if (c !== void 0)
      for (m of c)
        (m.f & ra) === 0 && z.push(m);
    for (; u !== null; )
      (u.f & ra) === 0 && u !== n.fallback && z.push(u), u = Xs(u.next);
    var F = z.length;
    if (F > 0) {
      var D = (r & _u) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < F; x += 1)
          z[x].nodes?.a?.measure();
        for (x = 0; x < F; x += 1)
          z[x].nodes?.a?.fix();
      }
      _h(n, z, D);
    }
  }
  o && Ia(() => {
    if (p !== void 0)
      for (m of p)
        m.nodes?.a?.apply();
  });
}
function wh(n, t, a, r, s, o, l, i) {
  var u = (l & vf) !== 0 ? (l & mf) === 0 ? /* @__PURE__ */ Xf(a, !1, !1) : cs(a) : null, c = (l & gf) !== 0 ? cs(s) : null;
  return {
    v: u,
    i: c,
    e: Ea(() => (o(t, u ?? a, c ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function to(n, t, a) {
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
function Mr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function yo(n, t, ...a) {
  var r = new sl(n);
  Fs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, _r);
}
function yh(n, t, a) {
  var r = new sl(n);
  Fs(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, _r);
}
const xh = () => performance.now(), dr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => xh(),
  tasks: /* @__PURE__ */ new Set()
};
function ad() {
  const n = dr.now();
  dr.tasks.forEach((t) => {
    t.c(n) || (dr.tasks.delete(t), t.f());
  }), dr.tasks.size !== 0 && dr.tick(ad);
}
function kh(n) {
  let t;
  return dr.tasks.size === 0 && dr.tick(ad), {
    promise: new Promise((a) => {
      dr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      dr.tasks.delete(t);
    }
  };
}
function Mo(n, t) {
  er(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Sh(n) {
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
    const l = Sh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Mh = (n) => n;
function Eh(n, t, a) {
  var r = (
    /** @type {Effect} */
    Wt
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
        i = Yo(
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
          var v = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          u = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = p;
          var _ = n.getBoundingClientRect();
          if (o.left !== _.left || o.top !== _.top) {
            var k = `translate(${o.left - _.left}px, ${o.top - _.top}px)`;
            v.transform = v.transform ? `${v.transform} ${k}` : k;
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
function wa(n, t, a, r) {
  var s = (n & xf) !== 0, o = (n & kf) !== 0, l = s && o, i = (n & Sf) !== 0, u = l ? "both" : s ? "in" : "out", c, d = t.inert, p = t.style.overflow, v, _;
  function k() {
    return er(() => c ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: u
    }));
  }
  var w = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        _?.abort(), _?.reset?.();
        return;
      }
      o || v?.abort(), v = Yo(
        t,
        k(),
        _,
        1,
        () => {
          Mo(t, "introstart");
        },
        () => {
          Mo(t, "introend"), v?.abort(), v = c = void 0, t.style.overflow = p;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), c = void 0;
        return;
      }
      t.inert = !0, _ = Yo(
        t,
        k(),
        v,
        0,
        () => {
          Mo(t, "outrostart");
        },
        () => {
          Mo(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      v?.abort(), _?.abort();
    }
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Wt
  );
  if ((m.nodes.t ??= []).push(w), s && Wl) {
    var x = i;
    if (!x) {
      for (var M = (
        /** @type {Effect | null} */
        m.parent
      ); M && (M.f & _r) !== 0; )
        for (; (M = M.parent) && (M.f & Aa) === 0; )
          ;
      x = !M || (M.f & ds) !== 0;
    }
    x && js(() => {
      gn(() => w.in());
    });
  }
}
function Yo(n, t, a, r, s, o) {
  var l = r === 1;
  if (bs(t)) {
    var i, u = !1;
    return Ia(() => {
      if (!u) {
        var x = t({ direction: l ? "in" : "out" });
        i = Yo(n, x, a, r, s, o);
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
      abort: Xt,
      deactivate: Xt,
      reset: Xt,
      t: () => r
    };
  const { delay: c = 0, css: d, tick: p, easing: v = Mh } = t;
  var _ = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var k = Xi(d(0, 1));
    _.push(k, k);
  }
  var w = () => 1 - r, m = n.animate(_, { duration: c, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - x, R = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), O = [];
    if (R > 0) {
      var I = !1;
      if (d)
        for (var A = Math.ceil(R / 16.666666666666668), z = 0; z <= A; z += 1) {
          var F = x + M * v(z / A), D = Xi(d(F, 1 - F));
          O.push(D), I ||= D.overflow === "hidden";
        }
      I && (n.style.overflow = "hidden"), w = () => {
        var S = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return x + M * v(S / R);
      }, p && kh(() => {
        if (m.playState !== "running") return !1;
        var S = w();
        return p(S, 1 - S), !0;
      });
    }
    m = n.animate(O, { duration: R, fill: "forwards" }), m.onfinish = () => {
      w = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = Xt);
    },
    deactivate: () => {
      o = Xt;
    },
    reset: () => {
      r === 0 && p?.(1, 0);
    },
    t: () => w()
  };
}
function Tn(n, t, a) {
  js(() => {
    var r = gn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function rd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = rd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Th() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = rd(n)) && (r && (r += " "), r += t);
  return r;
}
function ol(n) {
  return typeof n == "object" ? Th(n) : n ?? "";
}
const Vi = [...` 	
\r\f \v\uFEFF`];
function Ah(n, t, a) {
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
function Rh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Zi(r)), s && (a += Zi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ge(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Il]
  );
  if (l !== a || l === void 0) {
    var i = Ah(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Il] = a;
  } else if (o && s !== o)
    for (var u in o) {
      var c = !!o[u];
      (s == null || c !== !!s[u]) && n.classList.toggle(u, c);
    }
  return o;
}
function vl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Ut(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Dl]
  );
  if (s !== t) {
    var o = Rh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Dl] = t;
  } else r && (Array.isArray(r) ? (vl(n, a?.[0], r[0]), vl(n, a?.[1], r[1], "important")) : vl(n, a, r));
  return r;
}
function no(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!tl(t))
      return Af();
    for (var r of n.options)
      r.selected = t.includes(Ji(r));
    return;
  }
  for (r of n.options) {
    var s = Ji(r);
    if (Zf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Eo(n) {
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
  }), _o(() => {
    t.disconnect();
  });
}
function Ji(n) {
  return "__value" in n ? n.__value : n.value;
}
const Ph = Symbol("is custom element"), zh = Symbol("is html"), Oh = tf ? "progress" : "PROGRESS";
function fr(n, t) {
  var a = pi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Oh) || (n.value = t ?? "");
}
function Ch(n, t) {
  var a = pi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = pi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[ef] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Lh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function pi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[pu] ??= {
      [Ph]: n.nodeName.includes("-"),
      [zh]: n.namespaceURI === Ef
    }
  );
}
var Qi = /* @__PURE__ */ new Map();
function Lh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Qi.get(t);
  if (a) return a;
  Qi.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Vd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = oi(s);
  }
  return a;
}
function us(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Tu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = gl(n) ? pl(o) : o, a(o), qt !== null && r.add(qt), await Cr(), o !== (o = t())) {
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
  gn(t) == null && n.value && (a(gl(n) ? pl(n.value) : n.value), qt !== null && r.add(qt)), bo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        qt
      );
      if (r.has(o))
        return;
    }
    gl(n) && s === pl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function Nh(n, t, a = t) {
  Tu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  gn(t) == null && a(n.checked), bo(() => {
    var r = t();
    n.checked = !!r;
  });
}
function gl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function pl(n) {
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
var Ih = /* @__PURE__ */ new mi({
  box: "border-box"
});
function Lr(n, t, a) {
  var r = Ih.observe(n, () => a(n[t]));
  js(() => (gn(() => a(n[t])), r));
}
function ml(n, t) {
  return n === t || n?.[zr] === t;
}
function Yn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Gn.r
  ), o = (
    /** @type {Effect} */
    Wt
  );
  return js(() => {
    var l, i;
    return bo(() => {
      l = i, i = [], gn(() => {
        ml(a(...i), n) || (t(n, ...i), l && ml(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let u = o;
      for (; u !== s && u.parent !== null && u.parent.f & Nl; )
        u = u.parent;
      const c = () => {
        i && ml(a(...i), n) && t(null, ...i);
      }, d = u.teardown;
      u.teardown = () => {
        c(), d?.();
      };
    };
  }), n;
}
function Dh(n, t, a = t) {
  var r = n === "x", s = () => er(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, u = !0;
  bo(() => {
    var c = t();
    u ? u = !1 : !o && c != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, c), l = setTimeout(i, 100));
  }), js(s), _o(() => {
    removeEventListener("scroll", s);
  });
}
function sd(n, t) {
  If(window, ["resize"], () => er(() => t(window[n])));
}
const jh = {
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
    if (t === zr || t === gu) return !1;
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
function Fh(...n) {
  return new Proxy({ props: n }, jh);
}
function se(n, t, a, r) {
  var s = !0, o = (a & wf) !== 0, l = (a & yf) !== 0, i = (
    /** @type {V} */
    r
  ), u = !0, c = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (c ??= /* @__PURE__ */ co(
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
    var v = zr in n || gu in n;
    p = Rr(n, t)?.set ?? (v && t in n ? (O) => n[t] = O : void 0);
  }
  var _, k = !1;
  o ? [_, k] = Lf(() => (
    /** @type {V} */
    n[t]
  )) : _ = /** @type {V} */
  n[t], _ === void 0 && r !== void 0 && (_ = d(), p && (cf(), p(_)));
  var w;
  if (w = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (u = !0, O);
  }, (a & bf) === 0)
    return w;
  if (p) {
    var m = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, I) {
        return arguments.length > 0 ? ((!I || m || k) && p(I ? w() : O), O) : w();
      })
    );
  }
  var x = !1, M = ((a & _f) !== 0 ? co : po)(() => (x = !1, w()));
  o && e(M);
  var R = (
    /** @type {Effect} */
    Wt
  );
  return (
    /** @type {() => V} */
    (function(O, I) {
      if (arguments.length > 0) {
        const A = I ? e(M) : o ? Ft(O) : O;
        return g(M, A), x = !0, i !== void 0 && (i = A), O;
      }
      return br && x || (R.f & ba) !== 0 ? M.v : e(M);
    })
  );
}
function mn(n) {
  Gn === null && mu(), zt(() => {
    const t = gn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Bh(n) {
  Gn === null && mu(), mn(() => () => gn(n));
}
const Hh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Hh);
const Ul = "http://www.w3.org/2000/svg", $r = {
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
}, hr = {
  ...$r,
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
}, qh = [
  { dark: "tint", light: "tintLight", base: $r },
  { dark: "sheet", light: "sheetLight", base: hr },
  { dark: "control", light: "controlLight", base: hr },
  { dark: "ink", light: "inkLight", base: hr },
  { dark: "tally", light: "tallyLight", base: hr },
  { dark: "tallyInk", light: "tallyInkLight", base: hr }
], Kl = /* @__PURE__ */ new Set();
let Ta = { ...hr };
function Wh() {
  return Ta;
}
function _l(n) {
  Ta = Kh(n), _i();
  for (const t of Kl) t(Ta);
  return Ta;
}
function Yh(n) {
  return Kl.add(n), () => Kl.delete(n);
}
function ao(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function Uh(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Hn(ao(n.r, t.r), 0, 255),
    g: Hn(ao(n.g, t.g), 0, 255),
    b: Hn(ao(n.b, t.b), 0, 255),
    a: Hn(ao(n.a, t.a), 0, 1)
  };
}
function Kh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(hr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = Uh(t[r], s) : a[r] = ao(t[r], s);
  return a;
}
function ka({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Mn(r, 3)})`;
}
function Mn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function $i(n, t) {
  const a = 0.4 + Hn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Hn(t, 0, 100) / 100) };
}
function ec(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Hn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Hn(o ** (0.1 + Hn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Gh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Xh(n, t, a) {
  const r = Hn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, u = o - l, c = 8, d = [];
  for (let _ = 0; _ <= c; _++) {
    const k = _ / c * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const p = [], v = (_, k, w, m) => {
    let x = Math.atan2(_, -k);
    x < 0 && (x += Math.PI * 2);
    let M = Math.atan2(m, w);
    M < 0 && (M += Math.PI * 2);
    const R = Mn(ec(M, a), 3);
    p.push(`rgba(255, 255, 255, ${R}) ${Mn(x / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [_, k, w] of Gh)
    for (let m = 0; m <= c; m++) {
      const [x, M] = d[w ? c - m : m];
      v(_ * (i + x), k * (u + M), _ * x ** (r - 1), -k * M ** (r - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Mn(ec(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function _i() {
  const n = Ta, t = document.documentElement.style, a = $i(n.refFresnelRange, n.refFresnelHardness), r = $i(n.glareRange, n.glareHardness);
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
function Vh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, u = Math.max(l, 0), c = Math.max(i, 0), d = o === 2 ? Math.hypot(u, c) : (u ** o + c ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Zh = 0.75;
function Jh(n, t, a) {
  const r = n / 2, s = t / 2, o = Hn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), u = Math.max(1.0001, a.refFactor), c = (v, _) => Vh(v - r, _ - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const _ = 1 - v / d, k = Math.asin(Hn(_ * _, 0, 1)), w = Math.asin(Hn(Math.sin(k) / u, 0, 1));
    p[v] = Math.tan(k - w) * i;
  }
  return (v, _) => {
    const k = Math.max(-c(v, _), Zh);
    if (k >= i) return null;
    const w = p[Math.round(k / i * d)];
    if (w === 0) return null;
    const m = 0.75, x = c(v + m, _) - c(v - m, _), M = c(v, _ + m) - c(v, _ - m), R = Math.hypot(x, M);
    if (R === 0) return null;
    const O = -w / R;
    return { dx: x * O, dy: M * O };
  };
}
function Qh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), u = i.createImageData(s, o), c = u.data, d = s * o, p = new Float32Array(d), v = new Float32Array(d);
  let _ = 0;
  for (let w = 0; w < o; w++)
    for (let m = 0; m < s; m++) {
      const x = r((m + 0.5) / a, (w + 0.5) / a);
      if (!x) continue;
      const M = w * s + m;
      p[M] = x.dx, v[M] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > _ && (_ = R);
    }
  const k = _ > 0 ? 127 / _ : 0;
  for (let w = 0; w < d; w++) {
    const m = w * 4;
    c[m] = 128 + Hn(Math.round(p[w] * k), -127, 127), c[m + 1] = 128 + Hn(Math.round(v[w] * k), -127, 127), c[m + 2] = 128, c[m + 3] = 255;
  }
  return i.putImageData(u, 0, 0), { url: l.toDataURL(), scale: _ * 2 };
}
const bl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function wl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Mn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const $h = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let vs = null, ev = 0;
function tv() {
  if (vs) return vs;
  const n = document.createElementNS(Ul, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), vs = document.createElementNS(Ul, "defs"), n.appendChild(vs), document.body.appendChild(n), vs.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${$h}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, vs;
}
function An(n) {
  const t = `glass-refract-${++ev}`, a = document.createElementNS(Ul, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), tv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const u = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, d = "";
  const p = matchMedia("(pointer: coarse)").matches;
  function v() {
    n.style.setProperty("--glass-pre", Ta.blurEdge ? "" : d), n.style.setProperty("--glass-post", Ta.blurEdge ? d : "");
  }
  function _() {
    const I = getComputedStyle(n), A = I.borderTopLeftRadius, z = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...Ta,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : Ta.shapeRadius,
      shapeRoundness: z ? 2 ** z : Ta.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", Xh(r, s, _()));
  }
  function w() {
    if (r < 2 || s < 2) return;
    const I = _(), A = Qh(r, s, o, Jh(r, s, I)), z = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + wl(A.scale * (1 + z), bl[0], "r") + wl(A.scale, bl[1], "g") + wl(A.scale * (1 - z), bl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v();
    const F = getComputedStyle(n).backdropFilter.includes("url(");
    F || (d = "", v()), n.classList.toggle("bends", F), c = u.map((D) => Ta[D]).join(" ");
  }
  function m() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const x = new ResizeObserver(([I]) => {
    const A = I.borderBoxSize?.[0], z = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), m());
  });
  x.observe(n);
  let M = null;
  function R() {
    M?.removeEventListener("change", R), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", R), m();
  }
  R();
  const O = Yh(() => {
    k(), u.map((I) => Ta[I]).join(" ") !== c ? m() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), x.disconnect(), M.removeEventListener("change", R), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const od = "photos.theme", ld = "dark", nv = { dark: "#000000", light: "#ffffff" };
function id(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", nv[n]), n;
}
function bi() {
  return document.documentElement.dataset.theme === "light" ? "light" : ld;
}
function av() {
  const n = localStorage.getItem(od);
  return id(n === "dark" || n === "light" ? n : ld);
}
function wi(n) {
  return localStorage.setItem(od, n), id(n);
}
var rv = /* @__PURE__ */ Xn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), sv = /* @__PURE__ */ Xn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), ov = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Gl(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(Ft(bi()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = ov(), o = f(s), l = f(o);
  {
    var i = (c) => {
      var d = rv();
      b(c, d);
    }, u = (c) => {
      var d = sv();
      b(c, d);
    };
    G(l, (c) => {
      e(a) === "dark" ? c(i) : c(u, -1);
    });
  }
  L(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), J("click", s, () => g(a, wi(e(a) === "dark" ? "light" : "dark"), !0)), b(n, s), Dt();
}
jt(["click"]);
var lv = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), iv = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function xo(n, t) {
  It(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = iv();
  let i;
  var u = f(l), c = f(u), d = f(c), p = h(c, 2), v = f(p);
  {
    var _ = (x) => {
      var M = Zn(), R = Ze(M);
      yo(R, r), b(x, M);
    }, k = (x) => {
      var M = lv(), R = f(M);
      L(() => C(R, a())), b(x, M);
    };
    G(v, (x) => {
      r() ? x(_) : x(k, -1);
    });
  }
  var w = h(p, 2), m = f(w);
  Gl(m, {}), Tn(u, (x) => An?.(x)), js(() => Lr(u, "clientHeight", o)), L(() => i = Ge(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), J("click", d, () => location.assign("/")), b(n, l), Dt();
}
jt(["click"]);
const cv = "X-Keep", uv = "X-Stay", ll = 1 / 0, yi = (n) => n === ll ? "full" : String(n), dv = (n) => n === "full" ? ll : Number(n), fv = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function hv(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function vv(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function gv({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: ll, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function pv(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Ss = [768, 1536], cd = 0.9, yn = globalThis.document?.documentElement.dataset.hosted !== void 0, Uo = globalThis.document?.documentElement.dataset.hosted === "out", xi = /* @__PURE__ */ new Set();
function mv(n = []) {
  for (const t of n) xi.add(t);
}
const ki = (n, t) => `/${n}/${t}.webp${xi.has(t) ? "?hidden" : ""}`, ys = (n, t = yn) => t ? `/p/384/${n}` : ki("t", n), tc = (n, t = yn) => t ? `/p/160/${n}` : ki("t", n), es = (n) => Ss.find((t) => n * cd <= t) ?? Ss[Ss.length - 1], Ko = (n, t = 1 / 0, a = yn) => a ? `/p/${es(t)}/${n}` : ki(es(t) === Ss[0] ? "m" : "d", n), ud = Ss[Ss.length - 1], _v = (n) => n * cd > ud, bv = (n, t = yn) => t ? `/p/full/${n}` : `/x/${n}.avif${xi.has(n) ? "?hidden" : ""}`;
function wv(n) {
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
const Xl = (n, t = {}) => n + wv(t);
async function aa(n, t = {}) {
  const a = await fetch(Xl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && mv(r.hidden), r;
}
async function da(n, t) {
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
function nc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Ht = {
  // --- reads
  photos: (n) => aa("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => aa("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => aa("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => aa("/api/triage/counts", { ...nc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => aa("/api/triage/files"),
  screen: (n, t = {}) => aa("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => aa("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => aa("/api/triage/page", { ...nc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => aa("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => da("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => da("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => da("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => da("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => aa("/api/people"),
  faces: (n) => aa("/api/people/faces", n),
  name: (n) => da("/api/people", n),
  // The grid's: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => da("/api/people/photos", { action: "who", photos: n }),
  notIn: (n, t) => da("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => da("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => aa("/api/out", n),
  hide: (n, t) => da("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => da("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => da("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => aa("/api/accounts"),
  accountPhotos: (n) => aa("/api/accounts/count", { person: n }),
  account: (n) => da("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [uv]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => da("/api/reveal", { id: n }),
  revealOrigin: (n) => da("/api/reveal", { origin: n }),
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
  rebuildStatus: () => aa("/api/triage/rebuild")
};
function yv() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function dd(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const ac = ["B", "KB", "MB", "GB", "TB"];
function Jn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < ac.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ac[a]}`;
}
function gt(n) {
  return (Number(n) || 0).toLocaleString();
}
const xv = "bdfghjkmnprstvwz", kv = "aeiou", rc = 5;
function sc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => xv[r % 16] + kv[Math.floor(r / 16) % 5], a = Array.from(n(rc * 2), t);
  return Array.from({ length: rc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Sv(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Mv = (n, t) => `${n}
Password: ${t}`;
function oc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
const lc = 40;
function Ev(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Ja = (n) => n.trim().split(/\s+/).join(" ");
function Tv(n, t, a, r) {
  return r.size ? { action: "name", name: Ja(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Ja(n), grp: t.grp };
}
const Av = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Rv(n) {
  return Av.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function ic(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function Vl(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var Pv = /* @__PURE__ */ E('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), zv = /* @__PURE__ */ E(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), Ov = /* @__PURE__ */ E('<p class="failed svelte-1wjmhws" role="alert"> </p>'), Cv = /* @__PURE__ */ E('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function cc(n, t) {
  It(t, !0);
  let a = se(t, "account", 3, null), r = se(t, "busy", 3, !1), s = se(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ Z(Ft(o?.name ?? "")), i = /* @__PURE__ */ Z(Ft(o?.people.filter(($) => t.people.some((be) => be.id === $)) ?? [])), u = /* @__PURE__ */ Z(Ft(o?.unsure ?? !1)), c = /* @__PURE__ */ Z(Ft(o ? "" : sc())), d = /* @__PURE__ */ Z(
    null
    // how many photographs that is: `{sure, all}`
  );
  const p = /* @__PURE__ */ W(() => e(i).join(",")), v = /* @__PURE__ */ W(() => e(c) !== "" && e(c).length < t.shortest), _ = /* @__PURE__ */ W(() => Ja(e(l)) && e(i).length && !e(v) && (o || e(c))), k = ($) => `${gt($)} ${$ === 1 ? "photo" : "photos"}`;
  zt(() => {
    const $ = e(p);
    if (g(d, null), !$) return;
    let be = !0;
    return Ht.accountPhotos($).then(
      (ue) => be && g(d, ue),
      () => {
      }
      // the number is only not shown
    ), () => be = !1;
  });
  const w = ($) => g(
    i,
    e(i).includes($) ? e(i).filter((be) => be !== $) : [...e(i), $],
    !0
  );
  function m($) {
    $.preventDefault(), !(!e(_) || r()) && t.onsave({
      ...o && { id: o.id },
      name: Ja(e(l)),
      people: e(i),
      unsure: e(u),
      ...e(c) && { password: e(c) }
    });
  }
  var x = Cv(), M = f(x), R = h(f(M), 2);
  rl(R, !o);
  var O = h(M, 2), I = h(f(O), 2);
  xt(I, 21, () => t.people, ($) => $.id, ($, be) => {
    const ue = /* @__PURE__ */ W(() => e(i).includes(e(be).id));
    var we = Pv();
    let Xe;
    var rt = f(we), Ee = h(rt), Me = f(Ee);
    L(
      (We) => {
        ve(we, "aria-pressed", e(ue)), Xe = Ge(we, 1, "svelte-1wjmhws", null, Xe, { on: e(ue) }), C(rt, e(be).name), C(Me, We);
      },
      [
        () => gt(e(u) ? e(be).all : e(be).sure)
      ]
    ), J("click", we, () => w(e(be).id)), b($, we);
  });
  var A = h(I, 2), z = f(A), F = h(z, 2), D = f(F), S = h(A, 2), N = f(S);
  {
    var H = ($) => {
      var be = fn("Choose one or more people. A photo is shown if any of them is in it.");
      b($, be);
    }, X = ($) => {
      var be = zv(), ue = Ze(be), we = h(ue);
      L(
        (Xe) => {
          C(ue, `They will see ${Xe ?? ""}. `), ve(we, "href", `/?person=${e(p) ?? ""}`);
        },
        [
          () => k(e(u) ? e(d).all : e(d).sure)
        ]
      ), b($, be);
    }, j = ($) => {
      var be = fn(" ");
      b($, be);
    };
    G(N, ($) => {
      e(i).length ? e(d) ? $(X, 1) : $(j, -1) : $(H);
    });
  }
  var ee = h(O, 2), V = f(ee), oe = f(V), ae = h(V, 2), de = f(ae), q = h(de, 2), Y = h(ee, 2);
  let te;
  var U = f(Y), pe = h(Y, 2);
  {
    var Se = ($) => {
      var be = Ov(), ue = f(be);
      L(() => C(ue, s())), b($, be);
    };
    G(pe, ($) => {
      s() && $(Se);
    });
  }
  var ce = h(pe, 2), fe = f(ce), _e = f(fe), Ke = h(fe, 2);
  L(
    ($) => {
      C(D, `Include matches that are less sure${$ ?? ""} `), C(oe, o ? "New password" : "Password"), ve(de, "placeholder", o ? "Leave empty to keep the one they have" : ""), te = Ge(Y, 1, "svelte-1wjmhws", null, te, { failed: e(v) }), C(U, `At least ${t.shortest ?? ""} characters${o && e(c) ? ". It signs them out everywhere, until they use the new one" : ""}.`), fe.disabled = !e(_) || r(), C(_e, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${gt(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", x, m), us(R, () => e(l), ($) => g(l, $)), Nh(z, () => e(u), ($) => g(u, $)), us(de, () => e(c), ($) => g(c, $)), J("click", q, () => g(c, sc(), !0)), J("click", Ke, function(...$) {
    t.oncancel?.apply(this, $);
  }), b(n, x), Dt();
}
jt(["click"]);
var Lv = /* @__PURE__ */ E('<p class="failed svelte-9lrgvc" role="alert"> </p>'), Nv = /* @__PURE__ */ E('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), Iv = /* @__PURE__ */ E('<p class="svelte-9lrgvc">Loading…</p>'), Dv = /* @__PURE__ */ E('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), jv = /* @__PURE__ */ E("<button>New account</button>"), Fv = /* @__PURE__ */ E('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div>'), Bv = /* @__PURE__ */ E('<li class="svelte-9lrgvc"><!></li>'), Hv = /* @__PURE__ */ E('<li class="none svelte-9lrgvc">Only you, so far.</li>'), qv = /* @__PURE__ */ E('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!> <ul class="svelte-9lrgvc"></ul>', 1), Wv = /* @__PURE__ */ E('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Yv(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(!1), o = /* @__PURE__ */ Z(
    null
    // an account's id, or "new"
  ), l = /* @__PURE__ */ Z(
    null
    // `{name, password}`, just now: it is not to be had again
  ), i = /* @__PURE__ */ Z(!1);
  const u = (S) => `${gt(S)} ${S === 1 ? "photo" : "photos"}`, c = location.origin;
  mn(async () => {
    try {
      g(a, await Ht.accounts());
    } catch (S) {
      g(r, oc(S, 0), !0);
    }
  });
  async function d(S) {
    if (e(s)) return !1;
    g(s, !0), g(r, "");
    try {
      return g(a, await Ht.account(S)), !0;
    } catch (N) {
      return g(r, oc(N, e(a).shortest), !0), !1;
    } finally {
      g(s, !1);
    }
  }
  async function p(S) {
    await d({ action: "save", ...S }) && (g(o, null), g(i, !1), g(l, S.password ? { name: S.name, password: S.password } : null), scrollTo(0, 0));
  }
  function v(S) {
    g(r, ""), g(l, null), g(o, S, !0);
  }
  async function _(S) {
    confirm(`Remove ${S.name}? They are signed out and their password stops working.`) && (g(l, null), await d({ action: "remove", id: S.id }));
  }
  async function k() {
    try {
      await navigator.clipboard.writeText(Mv(c, e(l).password)), g(i, !0);
    } catch {
      g(r, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var w = Wv(), m = Ze(w);
  xo(m, { title: "Accounts" });
  var x = h(m, 2), M = f(x);
  {
    var R = (S) => {
      var N = Lv(), H = f(N);
      L(() => C(H, e(r))), b(S, N);
    };
    G(M, (S) => {
      e(r) && !e(o) && S(R);
    });
  }
  var O = h(M, 2);
  {
    var I = (S) => {
      var N = Nv(), H = f(N), X = f(H), j = h(H, 4), ee = h(f(j), 2), V = f(ee), oe = h(ee, 4), ae = f(oe), de = h(j, 2), q = f(de), Y = f(q), te = h(q, 2);
      L(() => {
        C(X, `${e(l).name ?? ""} can sign in now`), C(V, c), C(ae, e(l).password), C(Y, e(i) ? "Copied" : "Copy both");
      }), J("click", q, k), J("click", te, () => g(l, null)), b(S, N);
    };
    G(O, (S) => {
      e(l) && S(I);
    });
  }
  var A = h(O, 2);
  {
    var z = (S) => {
      var N = Zn(), H = Ze(N);
      {
        var X = (j) => {
          var ee = Iv();
          b(j, ee);
        };
        G(H, (j) => {
          e(r) || j(X);
        });
      }
      b(S, N);
    }, F = (S) => {
      var N = Dv();
      b(S, N);
    }, D = (S) => {
      var N = qv(), H = Ze(N), X = h(f(H), 2);
      {
        var j = (ae) => {
          var de = jv();
          J("click", de, () => v("new")), b(ae, de);
        };
        G(X, (ae) => {
          e(o) !== "new" && ae(j);
        });
      }
      var ee = h(H, 4);
      {
        var V = (ae) => {
          cc(ae, {
            get people() {
              return e(a).people;
            },
            get shortest() {
              return e(a).shortest;
            },
            get busy() {
              return e(s);
            },
            get failed() {
              return e(r);
            },
            onsave: p,
            oncancel: () => g(o, null)
          });
        };
        G(ee, (ae) => {
          e(o) === "new" && ae(V);
        });
      }
      var oe = h(ee, 2);
      xt(
        oe,
        21,
        () => e(a).accounts,
        (ae) => ae.id,
        (ae, de) => {
          var q = Bv(), Y = f(q);
          {
            var te = (pe) => {
              cc(pe, {
                get account() {
                  return e(de);
                },
                get people() {
                  return e(a).people;
                },
                get shortest() {
                  return e(a).shortest;
                },
                get busy() {
                  return e(s);
                },
                get failed() {
                  return e(r);
                },
                onsave: p,
                oncancel: () => g(o, null)
              });
            }, U = (pe) => {
              var Se = Fv(), ce = f(Se), fe = f(ce), _e = f(fe), Ke = h(fe, 2), $ = f(Ke), be = h(ce, 2), ue = h(be, 2);
              L(
                (we, Xe) => {
                  C(_e, e(de).name), C($, `${we ?? ""} · ${Xe ?? ""}`), be.disabled = e(s), ue.disabled = e(s);
                },
                [
                  () => Sv(e(de).people, e(a).people) || "Nobody who is still named",
                  () => u(e(de).photos)
                ]
              ), J("click", be, () => v(e(de).id)), J("click", ue, () => _(e(de))), b(pe, Se);
            };
            G(Y, (pe) => {
              e(o) === e(de).id ? pe(te) : pe(U, -1);
            });
          }
          b(ae, q);
        },
        (ae) => {
          var de = Zn(), q = Ze(de);
          {
            var Y = (te) => {
              var U = Hv();
              b(te, U);
            };
            G(q, (te) => {
              e(o) !== "new" && te(Y);
            });
          }
          b(ae, de);
        }
      ), b(S, N);
    };
    G(A, (S) => {
      e(a) === null ? S(z) : e(a).people.length ? S(D, -1) : S(F, 1);
    });
  }
  b(n, w), Dt();
}
jt(["click"]);
const [Uv, Kv] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function gr(n, t = "long") {
  return (t === "long" ? Uv : Kv).format(il(n));
}
const Gv = new Intl.DateTimeFormat(void 0, { month: "long" }), Si = new Intl.DateTimeFormat(void 0, { month: "short" }), Xv = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), fd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function il(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Vv(n) {
  return n ? { name: Si.format(il(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Zv(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = il(n);
  return {
    month: Si.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: fd.format(a)
  };
}
function Jv(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = il(n), s = n.slice(0, 4), o = Xv.format(r), l = fd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Gv : Si).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Mi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], hd = "photos.days";
function Qv() {
  const n = localStorage.getItem(hd);
  return Mi.some(({ value: t }) => t === n) ? n : "above";
}
function $v(n) {
  return localStorage.setItem(hd, n), n;
}
async function lr(n, t) {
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
const uc = 2e3, Ma = {
  status: () => lr(""),
  drives: () => lr("/drives"),
  shots: () => lr("/shots"),
  pick: () => lr("/pick", {}),
  scan: (n) => lr("/scan", n === void 0 ? {} : { source: n }),
  add: () => lr("/add", {}),
  stop: () => lr("/stop", {}),
  drop: () => lr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += uc)
      await lr("/choose", { [n]: t.slice(a, a + uc) });
  }
}, Zl = (n) => `/api/import/t/${n.s}.webp`, eg = (n) => `/api/import/p/${n.s}.webp`, tg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Go = (n) => tg[n.hint], vd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Jl = (n) => n ? gr(n) : "No reliable date";
function ng(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function cl(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Ql = (n, t, a = t + "s") => `${gt(n)} ${n === 1 ? t : a}`, $l = (n, t) => [n && Ql(n, "photo"), t && Ql(t, "video")].filter(Boolean).join(" and ");
var ag = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), rg = /* @__PURE__ */ E("<section><!> <!></section>");
function Ei(n, t) {
  let a = se(t, "title", 3, ""), r = se(t, "middle", 3, !1);
  var s = rg();
  let o;
  var l = f(s);
  {
    var i = (c) => {
      var d = ag(), p = f(d);
      L(() => C(p, a())), b(c, d);
    };
    G(l, (c) => {
      a() && c(i);
    });
  }
  var u = h(l, 2);
  yo(u, () => t.children), Tn(s, (c) => An?.(c)), L(() => o = Ge(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), b(n, s);
}
var sg = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), og = /* @__PURE__ */ Xn('<path d="m15 25 6.5 6.5L34 18"></path>'), lg = /* @__PURE__ */ Xn('<path d="M24 14v13M24 33.5v.1"></path>'), ig = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), cg = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), ug = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), dg = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), fg = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), hg = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), vg = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function gg(n, t) {
  It(t, !0);
  const a = (i) => {
    var u = sg(), c = f(u);
    L(
      (d) => {
        ve(u, "title", t.batch.source), C(c, d);
      },
      [() => cl(t.batch.source)]
    ), b(i, u);
  }, r = /* @__PURE__ */ W(() => t.batch.summary), s = /* @__PURE__ */ W(() => Object.values(e(r).other).reduce((i, u) => i + u, 0)), o = /* @__PURE__ */ W(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ W(() => [
    [
      "Added",
      $l(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Jn(e(r).bytes)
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
  Ei(n, {
    middle: !0,
    children: (i, u) => {
      var c = vg(), d = Ze(c);
      let p;
      var v = h(f(d));
      {
        var _ = (F) => {
          var D = og();
          b(F, D);
        }, k = (F) => {
          var D = lg();
          b(F, D);
        };
        G(v, (F) => {
          e(r).complete ? F(_) : F(k, -1);
        });
      }
      var w = h(d, 2);
      {
        var m = (F) => {
          var D = ig(), S = h(Ze(D), 2), N = h(f(S));
          a(N), b(F, D);
        }, x = (F) => {
          var D = cg(), S = h(Ze(D), 2), N = f(S);
          a(N), b(F, D);
        }, M = (F) => {
          var D = fg(), S = h(Ze(D), 2), N = f(S), H = h(N);
          a(H);
          var X = h(H), j = h(S, 2), ee = f(j);
          xt(ee, 17, () => e(r).problems, (ae) => ae.name + ae.why, (ae, de) => {
            var q = ug(), Y = f(q), te = f(Y), U = h(Y, 2), pe = f(U);
            L(() => {
              C(te, e(de).name), C(pe, e(de).why);
            }), b(ae, q);
          });
          var V = h(ee, 2);
          {
            var oe = (ae) => {
              var de = dg(), q = f(de);
              L((Y) => C(q, `and ${Y ?? ""} more`), [
                () => gt(e(r).problem_count - e(r).problems.length)
              ]), b(ae, de);
            };
            G(V, (ae) => {
              e(r).problem_count > e(r).problems.length && ae(oe);
            });
          }
          L(
            (ae) => {
              C(N, `${ae ?? ""} in `), C(X, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Ql(e(r).problem_count, "file")]
          ), b(F, D);
        };
        G(w, (F) => {
          e(r).complete ? F(m) : e(r).checked ? F(M, -1) : F(x, 1);
        });
      }
      var R = h(w, 2);
      xt(R, 21, () => e(l), ([F, D]) => F, (F, D) => {
        var S = /* @__PURE__ */ W(() => rs(e(D), 2));
        let N = () => e(S)[0], H = () => e(S)[1];
        var X = hg(), j = f(X), ee = f(j), V = h(j), oe = f(V);
        L(() => {
          C(ee, N()), C(oe, H());
        }), b(F, X);
      });
      var O = h(R, 2), I = f(O), A = h(I, 2), z = f(A);
      L(() => {
        p = Ge(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), C(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), J("click", I, function(...F) {
        t.onread?.apply(this, F);
      }), J("click", A, () => {
        t.onread(), location.assign("/");
      }), b(i, c);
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
const pg = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ul(n) {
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
  const o = Vs(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [u, c] = pg[n.key] ?? [];
    if (!u) return;
    const d = t.closest("[data-row]");
    if (d && u === "x") i = Vs(d)[Vs(d).indexOf(t) + c];
    else if (d) {
      const p = Vs(d);
      i = o[o.indexOf(c > 0 ? p[p.length - 1] : p[0]) + c];
    } else if (u === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + c];
    else {
      const p = [...a.querySelectorAll("[data-col]")], v = p[p.indexOf(s) + c], _ = v ? Vs(v) : [];
      i = _.find((k) => k.dataset.current === "true") ?? _[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Vs(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Xo(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Ls(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var mg = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), _g = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ti(n, t) {
  It(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Z(null), o = /* @__PURE__ */ Z(0), l = /* @__PURE__ */ Z(0);
  zt(() => {
    g(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), g(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), mn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), mn(() => ho(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var u = _g();
  Ot("pointerdown", pn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ot("scroll", pn, () => r()()), Ot("blur", pn, () => r()()), Ot("keydown", pn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let c;
  xt(u, 21, a, (d) => d.label, (d, p) => {
    var v = mg(), _ = f(v), k = f(_);
    L(() => C(k, e(p).label)), J("click", v, () => i(e(p))), b(d, v);
  }), Yn(u, (d) => g(s, d), () => e(s)), Tn(u, (d) => An?.(d)), L(() => c = Ut(u, "", c, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), J("keydown", u, function(...d) {
    ul?.apply(this, d);
  }), J("contextmenu", u, (d) => d.preventDefault()), wa(1, u, () => Xo, () => ({ duration: 140 })), wa(2, u, () => Xo, () => ({ duration: 90 })), b(n, u), Dt();
}
jt(["keydown", "contextmenu", "click"]);
var bg = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), wg = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function yl(n, t) {
  It(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ Z(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = wg(), l = f(o), i = f(l), u = f(i), c = h(i, 2);
  yo(c, () => t.children);
  var d = h(c, 2), p = f(d);
  {
    var v = (m) => {
      var x = bg(), M = f(x);
      L(() => C(M, a())), J("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), b(m, x);
    };
    G(p, (m) => {
      a() && m(v);
    });
  }
  var _ = h(p, 2);
  let k;
  var w = f(_);
  Tn(o, (m) => An?.(m)), Yn(o, (m) => g(s, m), () => e(s)), L(() => {
    ve(o, "aria-label", t.title), C(u, t.title), k = Ge(_, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), C(w, t.yes);
  }), Ot("cancel", o, (m) => {
    m.preventDefault(), t.onno();
  }), J("click", o, (m) => m.target === e(s) && t.onno()), J("keydown", o, (m) => m.stopPropagation()), J("click", _, function(...m) {
    t.onyes?.apply(this, m);
  }), b(n, o), Dt();
}
jt(["click", "keydown"]);
const Vr = 236, yg = 300, xs = 6, No = 8, ei = 12, xg = 42, dc = 58, gd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function pd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: vd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function kg(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = fc(a, s, r, t)), s = [];
  }, l = pd(n);
  for (const i of new Set(l.map((u) => u.day))) {
    const u = l.filter((d) => d.day === i), c = u.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    a.push({ day: i, top: r, height: dc, indices: c }), r += dc;
    for (const d of u) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Zr([p], t) < Vr * 0.8) {
        o();
        const k = [[]];
        for (const m of d.items)
          Zr([{ unit: d, items: k.at(-1) }], t) <= Vr && k.push([]), k.at(-1).push(m);
        const w = Zr([{ unit: d, items: k[0] }], t);
        k.forEach((m, x) => {
          const M = x === k.length - 1;
          r = fc(a, [{ unit: d, items: m, first: !x, last: M }], r, t, w);
        });
        continue;
      }
      const v = Zr(s, t), _ = Zr([...s, p], t);
      s.length && _ < Vr && Vr / _ > v / Vr && o(), s.push(p), Zr(s, t) <= Vr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ms = (n) => n.unit.items.length > 1;
function md(n, t) {
  return Ms(n) || Ms(t) ? ei : xs;
}
function Zr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= xs * (s.items.length - 1) + (Ms(s) ? No * 2 : 0), o && (a -= md(n[o - 1], s));
    for (const l of s.items) r += gd(l);
  }), r ? a / r : 1 / 0;
}
function fc(n, t, a, r, s = 0) {
  const o = Zr(t, r), l = s ? Math.min(o, s) : o <= yg ? o : Vr, i = Math.round(l), u = t.some(Ms), { first: c, last: d } = t[0], p = u && c ? xg : 0, v = d ? No : xs;
  u && n.at(-1)?.panels?.length === 0 && (a += ei - xs);
  const _ = [], k = [];
  let w = 0;
  t.forEach((x, M) => {
    M && (w += md(t[M - 1], x));
    const R = Math.round(w);
    if (Ms(x) && (w += No), x.items.forEach((O, I) => {
      I && (w += xs);
      const A = Math.round(w);
      w += gd(O) * l, _.push({ index: O.index, twin: O.twin, x: A, y: p, w: Math.round(w) - A, h: i });
    }), Ms(x)) {
      w += No;
      const { g: O, size: I } = x.unit, A = s ? r : Math.round(w) - R;
      k.push({ g: O, size: I, x: R, w: A, h: p + i + v, label: c, last: d });
    }
  });
  const m = p + i + (u ? v : 0);
  return n.push({ top: a, height: m, tiles: _, panels: k }), a + m + (u ? d ? ei : 0 : xs);
}
function Sg(n, t, a) {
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
function Mg(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function xl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Io = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function _d(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Eg = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function hc(n, t, a, r = _d(t)) {
  const s = t.filter((l) => Io[n].has(l, r, a)), o = pd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((u) => s[u.index] ?? []))
  );
}
function Tg(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((u) => Math.min(1, Math.max(0, u)));
  } catch {
    return null;
  }
}
function Ai(n) {
  try {
    const t = Uint8Array.from(atob(n), (H) => H.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, u = a >> 23, c = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, v = Math.max(3, p ? u ? 5 : 7 : r & 7), _ = Math.max(3, p ? r & 7 : u ? 5 : 7);
    let k = u ? 6 : 5, w = 0;
    const m = (H, X, j) => {
      const ee = [];
      for (let V = 0; V < X; V++)
        for (let oe = V ? 0 : 1; oe * X < H * (X - V); oe++) {
          const ae = t[k + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          ee.push((ae / 7.5 - 1) * j);
        }
      return ee;
    }, x = m(v, _, i), M = m(3, 3, c * 1.25), R = m(3, 3, d * 1.25), O = v / _, I = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), A = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = I, z.height = A;
    const F = z.getContext("2d", { willReadFrequently: !0 }), D = F.createImageData(I, A), S = [], N = [];
    for (let H = 0, X = 0; H < A; H++)
      for (let j = 0; j < I; j++, X += 4) {
        let ee = s, V = o, oe = l;
        for (let Y = 0; Y < v; Y++) S[Y] = Math.cos(Math.PI / I * (j + 0.5) * Y);
        for (let Y = 0; Y < _; Y++) N[Y] = Math.cos(Math.PI / A * (H + 0.5) * Y);
        for (let Y = 0, te = 0; Y < _; Y++)
          for (let U = Y ? 0 : 1; U * _ < v * (_ - Y); U++, te++)
            ee += x[te] * S[U] * N[Y] * 2;
        for (let Y = 0, te = 0; Y < 3; Y++)
          for (let U = Y ? 0 : 1; U < 3 - Y; U++, te++) {
            const pe = S[U] * N[Y] * 2;
            V += M[te] * pe, oe += R[te] * pe;
          }
        const ae = ee - 2 / 3 * V, de = (3 * ee - ae + oe) / 2, q = de - oe;
        D.data[X] = Math.max(0, Math.min(255, Math.round(255 * de))), D.data[X + 1] = Math.max(0, Math.min(255, Math.round(255 * q))), D.data[X + 2] = Math.max(0, Math.min(255, Math.round(255 * ae))), D.data[X + 3] = 255;
      }
    return F.putImageData(D, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Ag = /* @__PURE__ */ E("<span> </span>"), Rg = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Pg = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function zg(n, t) {
  It(t, !0);
  const a = /* @__PURE__ */ W(() => [
    t.best && "Best",
    Go(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Pg();
  let s, o;
  var l = f(r), i = f(l), u = h(l, 2);
  xt(u, 20, () => e(a), (_) => _, (_, k) => {
    var w = Ag();
    let m;
    var x = f(w);
    L(
      (M) => {
        m = Ge(w, 1, "svelte-1q5l86f", null, m, M), C(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Go(t.shot) })
      ]
    ), b(_, w);
  });
  var c = h(u, 2), d = f(c);
  {
    var p = (_) => {
      var k = fn("Discard");
      b(_, k);
    }, v = (_) => {
      var k = Rg(), w = Ze(k), m = f(w);
      L(() => C(m, t.shot.old ? "Turned down before" : "Discarded")), b(_, k);
    };
    G(d, (_) => {
      t.kept ? _(p) : _(v, -1);
    });
  }
  L(
    (_, k) => {
      s = Ge(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Ut(r, "", o, _), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", k), ve(c, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ai(t.shot.th)})` : null
      }),
      () => Zl(t.shot)
    ]
  ), J("contextmenu", r, function(..._) {
    t.onmenu?.apply(this, _);
  }), J("click", l, function(..._) {
    t.onopen?.apply(this, _);
  }), J("click", c, function(..._) {
    t.onflip?.apply(this, _);
  }), b(n, r), Dt();
}
jt(["contextmenu", "click"]);
var Og = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), Cg = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), Lg = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), Ng = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Ig = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Dg = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), jg = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), Fg = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Bg = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Hg(n, t) {
  It(t, !0);
  const a = 15, r = /* @__PURE__ */ W(() => t.members[t.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? t.group.find((ue) => ue.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const ue = t.members.findIndex((Ee) => Ee.g === e(r).g), we = t.members.filter((Ee) => Ee.g === e(r).g).length, Xe = we > a ? t.index : ue + Math.floor((we - 1) / 2), rt = Math.max(0, Math.min(Xe - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(rt, rt + a).map((Ee, Me) => ({ item: Ee, at: rt + Me }));
  }), l = /* @__PURE__ */ W(() => t.members.map((ue, we) => ({ item: ue, at: we })).filter(({ item: ue, at: we }) => Math.abs(we - t.index) < 2 || ue.g === e(r).g && Math.abs(we - t.index) < 12));
  let i = /* @__PURE__ */ Z(0), u = /* @__PURE__ */ Z(0);
  function c(ue) {
    if (!ue.w || !ue.h) return { w: e(i), h: e(u) };
    const we = Math.min(e(i) / ue.w, e(u) / ue.h);
    return { w: Math.round(ue.w * we), h: Math.round(ue.h * we) };
  }
  let d = /* @__PURE__ */ Z(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let p = /* @__PURE__ */ Z(null);
  zt(() => {
    t.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Bg(), _ = f(v), k = f(_), w = f(k), m = h(k, 2), x = f(m), M = h(m, 2);
  {
    var R = (ue) => {
      var we = Og(), Xe = f(we);
      L((rt) => C(Xe, rt), [() => Go(e(r))]), b(ue, we);
    }, O = /* @__PURE__ */ W(() => Go(e(r)));
    G(M, (ue) => {
      e(O) && ue(R);
    });
  }
  var I = h(M, 4), A = f(I), z = h(I, 2);
  Tn(z, (ue) => An?.(ue));
  var F = h(_, 2), D = f(F);
  Tn(D, (ue) => An?.(ue));
  var S = h(D, 2);
  let N;
  var H = f(S);
  xt(H, 21, () => e(l), ({ item: ue, at: we }) => ue.s, (ue, we) => {
    let Xe = () => e(we).item, rt = () => e(we).at;
    const Ee = /* @__PURE__ */ W(() => c(Xe()));
    var Me = Cg();
    let We, Ye;
    L(
      (ut, st) => {
        ve(Me, "src", ut), We = Ge(Me, 1, "svelte-nogjv9", null, We, { now: rt() === t.index }), Ye = Ut(Me, "", Ye, st);
      },
      [
        () => eg(Xe()),
        () => ({
          width: `${e(Ee).w ?? ""}px`,
          height: `${e(Ee).h ?? ""}px`,
          "background-image": `url(${Zl(Xe()) ?? ""})`
        })
      ]
    ), b(ue, Me);
  });
  var X = h(H, 2);
  {
    var j = (ue) => {
      var we = Lg();
      b(ue, we);
    };
    G(X, (ue) => {
      e(s) && ue(j);
    });
  }
  var ee = h(S, 2);
  {
    var V = (ue) => {
      const we = /* @__PURE__ */ W(() => c(e(s)));
      var Xe = Ng(), rt = f(Xe), Ee = f(rt);
      let Me;
      var We = h(rt, 2), Ye = f(We);
      L(
        (ut) => {
          ve(Ee, "src", `/d/${e(s).s ?? ""}.webp?now`), Me = Ut(Ee, "", Me, {
            width: `${e(we).w ?? ""}px`,
            height: `${e(we).h ?? ""}px`
          }), C(Ye, `Already in your library${ut ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Jl(e(s).t.slice(0, 10))}` : ""
        ]
      ), b(ue, Xe);
    };
    G(ee, (ue) => {
      e(s) && ue(V);
    });
  }
  var oe = h(ee, 2);
  Tn(oe, (ue) => An?.(ue));
  var ae = h(F, 2), de = f(ae);
  xt(de, 21, () => e(o), ({ item: ue, at: we }) => ue.s, (ue, we) => {
    let Xe = () => e(we).item, rt = () => e(we).at;
    var Ee = Ig();
    let Me;
    var We = f(Ee);
    L(
      (Ye) => {
        Me = Ge(Ee, 1, "small svelte-nogjv9", null, Me, {
          now: rt() === t.index,
          out: !t.kept[Xe().s],
          linked: rt() > 0 && t.members[rt() - 1].g === Xe().g
        }), ve(Ee, "aria-label", Xe().files[0]), ve(We, "src", Ye);
      },
      [() => Zl(Xe())]
    ), J("click", Ee, () => t.ongo(rt() - t.index)), b(ue, Ee);
  }), Yn(de, (ue) => g(p, ue), () => e(p));
  var q = h(de, 2), Y = f(q);
  {
    var te = (ue) => {
      var we = jg(), Xe = f(we);
      {
        var rt = (Me) => {
          var We = Dg(), Ye = h(Ze(We));
          L(() => C(Ye, ` of ${t.group.length ?? ""}`)), b(Me, We);
        }, Ee = (Me) => {
          var We = fn();
          L((Ye) => C(We, `${Ye ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), b(Me, We);
        };
        G(Xe, (Me) => {
          t.best ? Me(rt) : Me(Ee, -1);
        });
      }
      b(ue, we);
    };
    G(Y, (ue) => {
      t.group.length > 1 && ue(te);
    });
  }
  var U = h(Y, 2);
  let pe;
  var Se = f(U), ce = h(U, 2), fe = f(ce), _e = h(fe), Ke = f(_e), $ = h(ce, 2);
  {
    var be = (ue) => {
      var we = Fg();
      J("click", we, function(...Xe) {
        t.onbest?.apply(this, Xe);
      }), b(ue, we);
    };
    G($, (ue) => {
      t.group.length > 1 && ue(be);
    });
  }
  Tn(q, (ue) => An?.(ue)), Yn(v, (ue) => g(d, ue), () => e(d)), L(
    (ue, we, Xe, rt) => {
      ve(v, "aria-label", e(r).files[0]), C(w, ue), C(x, `${we ?? ""}${Xe ?? ""} · ${rt ?? ""}`), C(A, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, N = Ge(S, 1, "svelte-nogjv9", null, N, { out: !t.kept[e(r).s] }), oe.disabled = t.index === t.members.length - 1, pe = Ge(U, 1, "state svelte-nogjv9", null, pe, { gone: !t.kept[e(r).s] }), C(Se, t.kept[e(r).s] ? "Keeping" : "Discarded"), C(fe, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), C(Ke, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Jl(vd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Jn(e(r).bytes)
    ]
  ), Ot("cancel", v, (ue) => {
    ue.preventDefault(), t.onclose();
  }), Ot("wheel", v, (ue) => ue.preventDefault()), J("click", z, function(...ue) {
    t.onclose?.apply(this, ue);
  }), J("click", D, () => t.ongo(-1)), Lr(H, "clientWidth", (ue) => g(i, ue)), Lr(H, "clientHeight", (ue) => g(u, ue)), J("click", oe, () => t.ongo(1)), J("click", ce, function(...ue) {
    t.onflip?.apply(this, ue);
  }), b(n, v), Dt();
}
jt(["click"]);
var qg = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Wg = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Yg = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Ug = /* @__PURE__ */ E("<div><!></div>"), Kg = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Gg = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), Xg = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Vg = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), Zg = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Jg = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), vc = /* @__PURE__ */ E("<li> </li>"), Qg = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), $g = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), ep = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), tp = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), np = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), ap = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function rp(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Z([]), o = /* @__PURE__ */ Z(Ft({})), l = /* @__PURE__ */ Z(!1), i = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z("all"), c = /* @__PURE__ */ Z([]), d = /* @__PURE__ */ Z(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ Z(
    !1
    // drawn round it once a key has been used
  ), v = !1, _ = /* @__PURE__ */ Z(!1), k = /* @__PURE__ */ Z(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ Z([]), m = /* @__PURE__ */ Z(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ Z(0), M = /* @__PURE__ */ Z(0), R = /* @__PURE__ */ Z(800), O = /* @__PURE__ */ Z(56);
  const I = /* @__PURE__ */ W(() => _d(e(s))), A = /* @__PURE__ */ W(() => new Set([...e(I).values()].filter((le) => le.length > 1).map((le) => xl(le).s))), z = /* @__PURE__ */ W(() => kg(e(c), e(x))), F = /* @__PURE__ */ W(() => e(z).rows.filter((le) => le.top + le.height > e(M) - r && le.top < e(M) + e(R) + r)), D = /* @__PURE__ */ W(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ie of e(s))
      e(o)[ie.s] ? (le.keeping += 1, le.bytes += ie.bytes, ie.k === "video" && (le.videos += 1)) : ie.old || (le.discarding += 1);
    return le;
  }), S = /* @__PURE__ */ W(() => $l(e(D).keeping - e(D).videos, e(D).videos)), N = /* @__PURE__ */ W(() => Object.keys(Io).map((le) => [
    le,
    e(s).reduce((ie, Ce) => ie + (Io[le].has(Ce, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function H() {
    try {
      g(s, Eg((await Ma.shots()).shots)), g(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? g(c, hc(e(u), e(s), e(o))) : await V(j.view ?? e(u)), g(l, !0);
    } catch (le) {
      g(i, le.message, !0);
    }
  }
  const X = "photos.import.places";
  let j = {};
  const ee = () => {
    e(l) && (j = {
      ...j,
      of: t.batch.created_at,
      view: e(u),
      [e(u)]: scrollY
    }, sessionStorage.setItem(X, JSON.stringify(j)));
  };
  mn(() => {
    const le = JSON.parse(sessionStorage.getItem(X) ?? "{}");
    le.of === t.batch.created_at && (j = le), H();
  });
  async function V(le) {
    ee();
    const ie = le === e(u) && e(l) ? 0 : j[le] ?? 0;
    g(u, le, !0), g(c, hc(le, e(s), e(o), e(I))), g(d, 0), g(p, v = !1, !0), await Cr(), scrollTo(0, ie);
  }
  let oe = Promise.resolve();
  function ae(le) {
    for (const [ie, Ce] of le) e(o)[ie] = Ce;
    oe = oe.then(async () => {
      try {
        for (const ie of [!0, !1]) {
          const Ce = le.filter((De) => De[1] === ie).map((De) => De[0]);
          Ce.length && await Ma.choose(ie ? "keep" : "discard", Ce);
        }
        g(i, "");
      } catch (ie) {
        await H(), g(i, `That was not saved. ${ie.message}`);
      }
    });
  }
  function de(le) {
    const ie = le.filter(([Ce, De]) => e(o)[Ce.s] !== De).map(([Ce, De]) => [Ce.s, De]);
    return ie.length ? (g(w, [
      ...e(w),
      ie.map(([Ce, De]) => [Ce, !De])
    ]), ae(ie), !0) : !1;
  }
  function q() {
    const le = e(w).at(-1);
    if (!le) return;
    g(w, e(w).slice(0, -1)), ae(le);
    const ie = e(c).findIndex((Ce) => Ce.s === le[0][0]);
    ie >= 0 && Se(ie);
  }
  const Y = (le, ie) => de(e(I).get(le).map((Ce) => [Ce, ie]));
  function te(le) {
    const ie = xl(e(I).get(le));
    de(e(I).get(le).map((Ce) => [Ce, Ce === ie])), e(_) && e(c).includes(ie) && Se(e(c).indexOf(ie));
  }
  function U(le) {
    g(d, le, !0), v = g(_, !0);
  }
  function pe(le) {
    const ie = [
      { label: "Open", run: () => U(e(c).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => de([[le, !e(o)[le.s]]])
      }
    ];
    return e(I).get(le.g).length < 2 ? ie : [
      ...ie,
      {
        label: "Keep only the best alike",
        run: () => te(le.g)
      },
      { label: "Keep all alike", run: () => Y(le.g, !0) },
      { label: "Discard all alike", run: () => Y(le.g, !1) }
    ];
  }
  async function Se(le) {
    g(d, Math.min(Math.max(le, 0), e(c).length - 1), !0), g(p, v = !0, !0), e(
      _
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Cr();
    const ie = ce(e(d));
    if (!ie) return;
    const Ce = e(O) + 30;
    ie.top < scrollY ? scrollTo({ top: ie.top - 12 }) : ie.top + ie.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: ie.top + ie.height + Ce - innerHeight + 90 });
  }
  const ce = (le) => e(z).rows.find((ie) => ie.tiles?.some((Ce) => Ce.index === le));
  function fe() {
    const le = ce(e(d)), ie = le && le.top + e(O) + 30 - scrollY;
    return v && le && ie + le.height > e(O) && ie < innerHeight;
  }
  function _e(le) {
    if (!le.movementX && !le.movementY) return;
    const ie = le.target.closest("[data-shot]");
    ie && (g(d, Number(ie.dataset.at), !0), v = !0, g(p, !1));
  }
  function Ke(le) {
    if (e(k) || e(m) || !e(c).length || le.altKey || le.metaKey) return;
    const ie = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ce = e(c)[e(d)];
    if (le.ctrlKey) {
      if (ie !== "z") return;
      q();
    } else if (ie === "Escape") g(_, !1);
    else if (ie === "?") g(k, "keys");
    else if (ie === "u") q();
    else {
      if ((ie === "Enter" || ie === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if ($.has(ie)) {
        if (!e(_) && !fe()) Se(ue());
        else if (e(_) && (ie === "ArrowUp" || ie === "ArrowDown"))
          Se(Mg(e(c), e(d), ie === "ArrowDown" ? 1 : -1));
        else if (ie.startsWith("Arrow")) Se(Sg(e(z).rows, e(d), ie));
        else if (ie === "Enter" || ie === " ")
          g(_, !e(_)), g(p, !0);
        else if (ie === "a") Y(Ce.g, !0);
        else if (ie === "b") te(Ce.g);
        else if (ie === "k") de([[Ce, !0]]);
        else if ((ie === "x" || ie === "Delete") && le.shiftKey) Y(Ce.g, !1);
        else if (ie === "x" || ie === "Delete") {
          const De = e(o)[Ce.s];
          de([[Ce, !De]]), De && e(_) && Se(e(d) + 1);
        }
      } else return;
    }
    !e(_) && !le.ctrlKey && ie.length === 1 && g(p, v, !0), le.preventDefault();
  }
  const $ = /* @__PURE__ */ new Set([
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
    const ie = le.filter((Ce) => e(c)[Ce].k === "video").length;
    return $l(le.length - ie, ie);
  }
  function ue() {
    return e(z).rows.find((ie) => ie.tiles?.some((Ce) => Ce.index !== void 0) && ie.top >= scrollY)?.tiles.find((ie) => ie.index !== void 0).index ?? 0;
  }
  function we(le) {
    const ie = e(I).get(le.g), Ce = ie.filter((pt) => e(o)[pt.s]), De = le.size < ie.length ? `${le.size} of ${ie.length} alike` : `${ie.length} alike`;
    return {
      several: ie.length > 1,
      says: ie.length > 1 ? De : "Like one you have",
      twin: ie.length > 1 && ie.some((pt) => pt.twin) ? "and like one you have" : "",
      keeping: Ce.length < ie.length ? `keeping ${Ce.length ? gt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === xl(ie),
      all: Ce.length === ie.length,
      none: !Ce.length
    };
  }
  var Xe = ap();
  Ot("keydown", pn, Ke), Ot("pagehide", pn, ee);
  var rt = Ze(Xe);
  xo(rt, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(le) {
      g(O, le, !0);
    },
    children: (le, ie) => {
      var Ce = Zn(), De = Ze(Ce);
      xt(De, 17, () => e(N), ([pt, yt]) => pt, (pt, yt) => {
        var He = /* @__PURE__ */ W(() => rs(e(yt), 2));
        let Oe = () => e(He)[0], dt = () => e(He)[1];
        var mt = Zn(), St = Ze(mt);
        {
          var _t = (Q) => {
            var ke = qg();
            let Fe;
            var et = f(ke), bt = h(et), wt = f(bt);
            L(
              (ft) => {
                Fe = Ge(ke, 1, "menu", null, Fe, { on: e(u) === Oe() }), ve(ke, "aria-pressed", e(u) === Oe()), C(et, `${Io[Oe()].label ?? ""} `), C(wt, ft);
              },
              [() => gt(dt())]
            ), J("click", ke, () => V(Oe())), b(Q, ke);
          };
          G(St, (Q) => {
            (dt() || Oe() === "all" || Oe() === e(u)) && Q(_t);
          });
        }
        b(pt, mt);
      }), b(le, Ce);
    },
    $$slots: { default: !0 }
  });
  var Ee = h(rt, 2);
  let Me;
  var We = f(Ee);
  let Ye;
  xt(We, 21, () => e(F), (le) => le.top, (le, ie) => {
    var Ce = Zn(), De = Ze(Ce);
    {
      var pt = (He) => {
        var Oe = Gg();
        let dt;
        var mt = f(Oe);
        xt(mt, 17, () => e(ie).panels, (_t) => _t.x, (_t, Q) => {
          var ke = Ug();
          let Fe, et;
          var bt = f(ke);
          {
            var wt = (ft) => {
              const Rt = /* @__PURE__ */ W(() => we(e(Q)));
              var Le = Yg(), me = Ze(Le), Re = f(me), Ve = f(Re), Ne = h(Re, 2);
              {
                var ht = (ot) => {
                  var Et = fn();
                  L((ct) => C(Et, ct), [
                    () => [e(Rt).twin, e(Rt).keeping].filter(Boolean).join(", ")
                  ]), b(ot, Et);
                };
                G(Ne, (ot) => {
                  e(Q).w > 480 && ot(ht);
                });
              }
              var Tt = h(me, 2);
              {
                var it = (ot) => {
                  var Et = Wg(), ct = Ze(Et), Je = h(ct, 2), Qe = h(Je, 2);
                  L(() => {
                    ct.disabled = e(Rt).best, Je.disabled = e(Rt).all, Qe.disabled = e(Rt).none;
                  }), J("click", ct, () => te(e(Q).g)), J("click", Je, () => Y(e(Q).g, !0)), J("click", Qe, () => Y(e(Q).g, !1)), b(ot, Et);
                };
                G(Tt, (ot) => {
                  e(Rt).several && ot(it);
                });
              }
              L(() => C(Ve, e(Rt).says)), b(ft, Le);
            };
            G(bt, (ft) => {
              e(Q).label && ft(wt);
            });
          }
          L(() => {
            Fe = Ge(ke, 1, "panel svelte-1bn1j5r", null, Fe, { first: e(Q).label, last: e(Q).last }), et = Ut(ke, "", et, {
              left: `${e(Q).x ?? ""}px`,
              width: `${e(Q).w ?? ""}px`,
              height: `${e(Q).h ?? ""}px`
            });
          }), b(_t, ke);
        });
        var St = h(mt, 2);
        xt(St, 17, () => e(ie).tiles, (_t) => _t.twin ? `twin ${_t.x}` : e(c)[_t.index].s, (_t, Q) => {
          var ke = Zn(), Fe = Ze(ke);
          {
            var et = (wt) => {
              var ft = Kg();
              let Rt;
              var Le = f(ft);
              L(() => {
                Rt = Ut(ft, "", Rt, {
                  left: `${e(Q).x ?? ""}px`,
                  top: `${e(Q).y ?? ""}px`,
                  width: `${e(Q).w ?? ""}px`,
                  height: `${e(Q).h ?? ""}px`
                }), ve(Le, "src", `/t/${e(Q).twin.s ?? ""}.webp?now`);
              }), b(wt, ft);
            }, bt = (wt) => {
              const ft = /* @__PURE__ */ W(() => e(c)[e(Q).index]);
              {
                let Rt = /* @__PURE__ */ W(() => e(A).has(e(ft).s)), Le = /* @__PURE__ */ W(() => e(p) && e(d) === e(Q).index);
                zg(wt, {
                  get shot() {
                    return e(ft);
                  },
                  get box() {
                    return e(Q);
                  },
                  get kept() {
                    return e(o)[e(ft).s];
                  },
                  get best() {
                    return e(Rt);
                  },
                  get focused() {
                    return e(Le);
                  },
                  onopen: () => U(e(Q).index),
                  onflip: () => de([[e(ft), !e(o)[e(ft).s]]]),
                  onmenu: (me) => {
                    me.preventDefault(), g(d, e(Q).index, !0), g(m, { x: me.clientX, y: me.clientY, shot: e(ft) });
                  }
                });
              }
            };
            G(Fe, (wt) => {
              e(Q).twin ? wt(et) : wt(bt, -1);
            });
          }
          b(_t, ke);
        }), L(() => dt = Ut(Oe, "", dt, {
          top: `${e(ie).top ?? ""}px`,
          height: `${e(ie).height ?? ""}px`
        })), b(He, Oe);
      }, yt = (He) => {
        var Oe = Xg();
        let dt;
        var mt = f(Oe), St = h(mt), _t = f(St);
        L(
          (Q, ke) => {
            dt = Ut(Oe, "", dt, { top: `${e(ie).top ?? ""}px` }), C(mt, `${Q ?? ""} `), C(_t, ke);
          },
          [
            () => Jl(e(ie).day),
            () => be(e(ie).indices)
          ]
        ), b(He, Oe);
      };
      G(De, (He) => {
        e(ie).tiles ? He(pt) : He(yt, -1);
      });
    }
    b(le, Ce);
  });
  var ut = h(We, 2);
  {
    var st = (le) => {
      var ie = Vg(), Ce = f(ie);
      L(() => C(Ce, e(u) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), b(le, ie);
    };
    G(ut, (le) => {
      e(l) && !e(c).length && le(st);
    });
  }
  var At = h(Ee, 2);
  {
    var Ie = (le) => {
      var ie = Jg(), Ce = f(ie);
      {
        var De = (wt) => {
          var ft = Zg(), Rt = f(ft);
          L(() => C(Rt, e(i) || a())), b(wt, ft);
        };
        G(Ce, (wt) => {
          (e(i) || a()) && wt(De);
        });
      }
      var pt = h(Ce, 2), yt = f(pt);
      let He;
      var Oe = h(f(yt)), dt = f(Oe), mt = h(Oe, 4);
      let St;
      var _t = f(mt), Q = h(yt, 2), ke = h(Q, 2), Fe = h(ke, 2), et = h(Fe, 2), bt = f(et);
      Tn(pt, (wt) => An?.(wt)), L(
        (wt, ft, Rt) => {
          He = Ut(yt, "", He, wt), C(dt, ft), St = Ge(mt, 1, "svelte-1bn1j5r", null, St, { some: e(D).discarding }), C(_t, Rt), Fe.disabled = !e(w).length, et.disabled = !e(l), C(bt, e(S) ? `Add ${e(S)}` : "Finish");
        },
        [
          () => ({ "--digits": `${gt(e(s).length).length ?? ""}ch` }),
          () => gt(e(D).keeping),
          () => gt(e(D).discarding)
        ]
      ), J("click", Q, () => g(k, "cancel")), J("click", ke, () => g(k, "keys")), J("click", Fe, q), J("click", et, () => g(k, "add")), b(le, ie);
    };
    G(At, (le) => {
      (e(l) || e(i)) && le(Ie);
    });
  }
  var $e = h(At, 2);
  {
    var ge = (le) => {
      {
        let ie = /* @__PURE__ */ W(() => pe(e(m).shot));
        Ti(le, {
          get x() {
            return e(m).x;
          },
          get y() {
            return e(m).y;
          },
          get items() {
            return e(ie);
          },
          onclose: () => g(m, null)
        });
      }
    };
    G($e, (le) => {
      e(m) && le(ge);
    });
  }
  var xe = h($e, 2);
  {
    var Ae = (le) => {
      const ie = /* @__PURE__ */ W(() => e(I).get(e(c)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ W(() => e(A).has(e(c)[e(d)].s));
        Hg(le, {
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
            return e(ie);
          },
          ongo: (De) => Se(e(d) + De),
          onflip: () => de([
            [
              e(c)[e(d)],
              !e(o)[e(c)[e(d)].s]
            ]
          ]),
          onbest: () => te(e(c)[e(d)].g),
          onclose: () => g(_, !1)
        });
      }
    };
    G(xe, (le) => {
      e(_) && e(c)[e(d)] && le(Ae);
    });
  }
  var Be = h(xe, 2);
  {
    var nt = (le) => {
      {
        let ie = /* @__PURE__ */ W(() => e(S) ? `Add ${e(S)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ W(() => e(S) ? `Add ${e(S)}` : "Finish");
        yl(le, {
          get title() {
            return e(ie);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => g(k, ""),
          onyes: async () => {
            g(k, ""), await oe, t.onadd();
          },
          children: (De, pt) => {
            var yt = Qg(), He = f(yt);
            {
              var Oe = (ke) => {
                var Fe = vc(), et = f(Fe);
                L((bt) => C(et, `${bt ?? ""} will be copied into the library.`), [() => Jn(e(D).bytes)]), b(ke, Fe);
              };
              G(He, (ke) => {
                e(S) && ke(Oe);
              });
            }
            var dt = h(He, 2);
            {
              var mt = (ke) => {
                var Fe = vc(), et = f(Fe);
                L((bt) => C(et, `The ${bt ?? ""} discarded will be remembered as turned down.`), [() => gt(e(D).discarding)]), b(ke, Fe);
              };
              G(dt, (ke) => {
                e(D).discarding && ke(mt);
              });
            }
            var St = h(dt, 2), _t = h(f(St)), Q = f(_t);
            L(
              (ke) => {
                ve(_t, "title", t.batch.source), C(Q, ke);
              },
              [() => cl(t.batch.source)]
            ), b(De, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, lt = (le) => {
      yl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => g(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ie, Ce) => {
          var De = $g();
          b(ie, De);
        },
        $$slots: { default: !0 }
      });
    }, kt = (le) => {
      yl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => g(k, ""),
        onyes: () => g(k, ""),
        children: (ie, Ce) => {
          var De = np(), pt = Ze(De);
          xt(
            pt,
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
              var Oe = /* @__PURE__ */ W(() => rs(He, 2));
              let dt = () => e(Oe)[0], mt = () => e(Oe)[1];
              var St = tp(), _t = Ze(St);
              xt(_t, 20, () => dt().split(" "), (Fe) => Fe, (Fe, et) => {
                var bt = ep(), wt = f(bt);
                L(() => C(wt, et)), b(Fe, bt);
              });
              var Q = h(_t, 2), ke = f(Q);
              L(() => C(ke, mt())), b(yt, St);
            }
          ), b(ie, De);
        },
        $$slots: { default: !0 }
      });
    };
    G(Be, (le) => {
      e(k) === "add" ? le(nt) : e(k) === "cancel" ? le(lt, 1) : e(k) === "keys" && le(kt, 2);
    });
  }
  L(() => {
    Me = Ut(Ee, "", Me, { "padding-top": `${e(O) + 30}px` }), Ye = Ut(We, "", Ye, { height: `${e(z).height ?? ""}px` });
  }), Dh("y", () => e(M), (le) => g(M, le, !0)), sd("innerHeight", (le) => g(R, le, !0)), J("pointermove", We, _e), Lr(We, "clientWidth", (le) => g(x, le)), b(n, Xe), Dt();
}
jt(["click", "pointermove"]);
var sp = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), op = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), lp = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), ip = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function cp(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z(void 0);
  async function c() {
    g(s, (await Ma.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  mn(() => {
    c();
    const v = setInterval(c, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    g(o, !0), g(i, "");
    try {
      const v = (await Ma.pick()).path;
      v && (g(r, v, !0), await Cr(), e(
        u
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      g(i, v.message, !0);
    } finally {
      g(o, !1);
    }
  }
  async function p(v) {
    g(l, v, !0), g(i, ""), await t.onscan(v), g(l, "");
  }
  Ei(n, {
    title: "Where are the new photos?",
    children: (v, _) => {
      var k = ip(), w = h(Ze(k), 2);
      xt(
        w,
        17,
        () => e(s) ?? [],
        (S) => S.path,
        (S, N) => {
          var H = sp(), X = h(f(H), 2), j = f(X), ee = f(j), V = h(j, 2), oe = f(V), ae = h(X, 2), de = f(ae);
          L(
            (q, Y) => {
              H.disabled = !!e(l), ve(H, "title", e(N).path), C(ee, e(N).label || "Card"), C(oe, `${q ?? ""} · ${Y ?? ""} on it`), C(de, e(l) === e(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => cl(e(N).path, 40),
              () => Jn(e(N).used)
            ]
          ), J("click", H, () => p(e(N).path)), b(S, H);
        },
        (S) => {
          var N = op(), H = f(N);
          L(() => C(H, e(s) ? "Put a card in and it will show up here." : "")), b(S, N);
        }
      );
      var m = h(w, 2), x = h(f(m), 2), M = f(x);
      rl(M, !0);
      var R = h(M, 2), O = f(R), I = h(R, 2);
      let A;
      var z = f(I);
      Yn(I, (S) => g(u, S), () => e(u));
      var F = h(m, 2);
      {
        var D = (S) => {
          var N = lp(), H = f(N);
          L(() => C(H, e(i) || a())), b(S, N);
        };
        G(F, (S) => {
          (e(i) || a()) && S(D);
        });
      }
      L(
        (S, N) => {
          ve(M, "title", e(r)), R.disabled = e(o), C(O, e(o) ? "Choosing…" : "Choose…"), A = Ge(I, 1, "menu", null, A, S), I.disabled = N, C(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", m, (S) => {
        S.preventDefault(), p(e(r));
      }), us(M, () => e(r), (S) => g(r, S)), J("click", R, d), b(v, k);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
var up = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), dp = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), fp = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), hp = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), vp = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), gp = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), pp = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), mp = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), _p = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), bp = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function wp(n, t) {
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
  ], s = /* @__PURE__ */ W(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), u = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), c = (k) => e(u) ? Jn(k) : gt(k), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ W(() => e(d) > 0.05 ? ng(e(l).left) : ""), v = /* @__PURE__ */ W(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), _ = /* @__PURE__ */ W(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ W(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Ei(n, {
      get title() {
        return e(k);
      },
      children: (w, m) => {
        var x = bp(), M = Ze(x), R = f(M), O = h(M, 2);
        {
          var I = (A) => {
            var z = _p(), F = Ze(z);
            fo(F, () => e(i), (q) => {
              var Y = up();
              let te;
              var U = f(Y);
              let pe;
              L(
                (Se) => {
                  te = Ge(Y, 1, "track svelte-1p70u5a", null, te, { unknown: t.running && !e(d) }), ve(Y, "aria-label", a[e(o)[e(i)]]), ve(Y, "aria-valuenow", Se), pe = Ut(U, "", pe, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), b(q, Y);
            });
            var D = h(F, 2), S = f(D), N = f(S), H = h(S, 2), X = f(H), j = h(D, 2);
            xt(j, 22, () => e(o), (q) => q, (q, Y, te) => {
              var U = fp();
              let pe;
              var Se = f(U), ce = f(Se);
              {
                var fe = (Ke) => {
                  var $ = dp();
                  b(Ke, $);
                };
                G(ce, (Ke) => {
                  e(te) < e(i) && Ke(fe);
                });
              }
              var _e = h(Se);
              L(() => {
                ve(U, "aria-current", e(te) === e(i) ? "step" : void 0), pe = Ge(U, 1, "svelte-1p70u5a", null, pe, {
                  done: e(te) < e(i),
                  now: e(te) === e(i),
                  still: !t.running
                }), C(_e, ` ${a[Y] ?? ""}`);
              }), b(q, U);
            });
            var ee = h(j, 2);
            {
              var V = (q) => {
                var Y = vp(), te = f(Y), U = f(te), pe = f(U), Se = h(U), ce = f(Se), fe = h(te, 2);
                xt(fe, 17, () => e(v), ([_e, Ke]) => _e, (_e, Ke) => {
                  var $ = /* @__PURE__ */ W(() => rs(e(Ke), 2));
                  let be = () => e($)[0], ue = () => e($)[1];
                  var we = hp(), Xe = f(we), rt = f(Xe), Ee = h(Xe), Me = f(Ee);
                  L(
                    (We) => {
                      Ge(we, 1, ol(be()), "svelte-1p70u5a"), C(rt, We), C(Me, ue());
                    },
                    [
                      () => t.batch?.files ? gt(t.batch.counts[be()] ?? 0) : "–"
                    ]
                  ), b(_e, we);
                }), L(
                  (_e, Ke) => {
                    C(pe, _e), C(ce, `found${Ke ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? gt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Jn(t.batch.bytes)}` : ""
                  ]
                ), b(q, Y);
              };
              G(ee, (q) => {
                e(s) || q(V);
              });
            }
            var oe = h(ee, 2);
            {
              var ae = (q) => {
                var Y = gp(), te = h(f(Y), 2);
                J("click", te, function(...U) {
                  t.onstop?.apply(this, U);
                }), b(q, Y);
              }, de = (q) => {
                var Y = mp(), te = f(Y);
                let U;
                var pe = f(te), Se = h(te, 2);
                {
                  var ce = (_e) => {
                    var Ke = pp();
                    J("click", Ke, function(...$) {
                      t.oncancel?.apply(this, $);
                    }), b(_e, Ke);
                  };
                  G(Se, (_e) => {
                    e(s) || _e(ce);
                  });
                }
                var fe = h(Se, 2);
                L(
                  (_e) => {
                    U = Ge(te, 1, "svelte-1p70u5a", null, U, _e), C(pe, e(_));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(_)) })
                  ]
                ), J("click", fe, function(..._e) {
                  t.oncontinue?.apply(this, _e);
                }), b(q, Y);
              };
              G(oe, (q) => {
                t.running ? q(ae) : q(de, -1);
              });
            }
            L(
              (q) => {
                C(N, `${q ?? ""} `), C(X, t.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${c(e(l).done)} of ${c(e(l).total)}` : ""
              ]
            ), b(A, z);
          };
          G(O, (A) => {
            t.running !== "drop" && A(I);
          });
        }
        L(
          (A) => {
            ve(M, "title", t.batch?.source), C(R, `${A ?? ""} `);
          },
          [
            () => t.batch ? cl(t.batch.source, 72) : ""
          ]
        ), b(w, x);
      },
      $$slots: { default: !0 }
    });
  }
  Dt();
}
jt(["click"]);
var yp = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), xp = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), kp = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Sp(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Z(Ft(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function u() {
    try {
      g(a, await Ma.status(), !0), g(r, "");
    } catch (w) {
      g(r, w.message, !0);
    }
  }
  async function c(w) {
    try {
      await w(), await u();
    } catch (m) {
      await u(), g(r, m.message, !0);
    }
  }
  zt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], m = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = w ? `${w}…` : m ?? "Add photos";
  }), mn(() => {
    let w = 0;
    const m = async () => {
      (e(a) === null || e(a).running || !e(r)) && await u(), w = setTimeout(m, e(a)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(w);
  });
  function d() {
    g(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var p = Zn(), v = Ze(p);
  {
    var _ = (w) => {
      {
        let m = /* @__PURE__ */ W(() => e(a).error || e(r));
        rp(w, {
          get batch() {
            return e(l);
          },
          onadd: () => c(Ma.add),
          oncancel: () => c(Ma.drop),
          get error() {
            return e(m);
          }
        });
      }
    }, k = (w) => {
      var m = kp(), x = Ze(m);
      xo(x, {});
      var M = h(x, 2), R = f(M);
      {
        var O = (D) => {
          var S = yp(), N = f(S);
          L(() => C(N, e(r) || "Loading…")), b(D, S);
        }, I = (D) => {
          var S = xp();
          b(D, S);
        }, A = (D) => {
          {
            let S = /* @__PURE__ */ W(() => e(r) || e(a).error);
            cp(D, {
              onscan: (N) => c(() => Ma.scan(N)),
              get error() {
                return e(S);
              }
            });
          }
        }, z = (D) => {
          gg(D, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, F = (D) => {
          {
            let S = /* @__PURE__ */ W(() => e(i) === "start" ? null : e(l)), N = /* @__PURE__ */ W(() => e(r) || e(a).error);
            wp(D, {
              get batch() {
                return e(S);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(N);
              },
              onstop: () => c(Ma.stop),
              oncontinue: () => c(() => e(i) === "adding" ? Ma.add() : Ma.scan()),
              oncancel: () => c(Ma.drop)
            });
          }
        };
        G(R, (D) => {
          e(a) === null ? D(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? D(A, 2) : e(i) === "done" && !e(a).running ? D(z, 3) : D(F, -1) : D(I, 1);
        });
      }
      b(w, m);
    };
    G(v, (w) => {
      e(i) === "review" && !e(a).running ? w(_) : w(k, -1);
    });
  }
  b(n, p), Dt();
}
class Mp {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Au(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Ep = /\(.+\)/, Tp = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Ap extends Mp {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Ep.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Tp.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => uh(s, "change", o)
    );
  }
}
const Ns = "G:\\photos", gc = [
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
      value: t ? `${Ns}\\${t}\\${n.key}` : `${Ns}\\${n.key}`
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
  const a = n.slice(0, t), r = Ns.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ri(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function Rp(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const pc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Vo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in pc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${pc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Pp(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function wd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Pp(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const To = (n, t = Xt, a = Xt, r = Xt, s = Xt) => {
  var o = zp(), l = f(o), i = f(l), u = h(l, 2), c = f(u), d = f(c), p = h(c, 2), v = f(p);
  L(
    (_, k) => {
      Ge(l, 1, ol(t()), "svelte-1vgp6n7"), C(i, a()), C(d, _), C(v, k);
    },
    [
      () => r() === void 0 ? "…" : gt(r()),
      () => r() === void 0 ? "" : Jn(s())
    ]
  ), b(n, o);
};
var zp = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Op = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Cp(n, t) {
  It(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var u = Op(), c = f(u);
  let d;
  var p = h(f(c), 2), v = f(p);
  To(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var _ = h(v, 2);
  To(_, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = h(c, 2), w = h(f(k), 2), m = f(w);
  let x;
  var M = f(m);
  To(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = h(M, 2);
  To(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = h(m, 2), I = f(O), A = h(w, 2);
  let z;
  var F = f(A);
  {
    var D = (X) => {
      var j = fn("This can take half a minute.");
      b(X, j);
    }, S = (X) => {
      var j = fn("Rules changed since this count. Recounting can take half a minute.");
      b(X, j);
    }, N = (X) => {
      var j = fn();
      L(() => C(j, `Saved rules only, counted at ${s() ?? ""}.`)), b(X, j);
    }, H = (X) => {
      var j = fn("Not counted yet.");
      b(X, j);
    };
    G(F, (X) => {
      e(i) ? X(D) : o() ? X(S, 1) : r() ? X(N, 2) : X(H, -1);
    });
  }
  L(() => {
    d = Ge(c, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ge(m, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), O.disabled = e(i), C(I, e(i) ? "Counting…" : "Recount"), z = Ge(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), J("click", O, function(...X) {
    t.onfiles?.apply(this, X);
  }), b(n, u), Dt();
}
jt(["click"]);
function yd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Lp(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function Np(n, t, a) {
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
let mc = "";
var Ip = /* @__PURE__ */ E('<span class="badge"> </span>'), Dp = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), jp = /* @__PURE__ */ E('<button class="link">Name people</button>'), Fp = /* @__PURE__ */ E('<button class="link">Share</button>'), Bp = /* @__PURE__ */ E('<button class="link">Clear</button>'), Hp = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), qp = /* @__PURE__ */ E('<span class="n"> </span>'), Wp = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Yp = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), Up = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Kp = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function kd(n, t) {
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
    const [I, A] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return I !== void 0 && A !== void 0 && I !== A;
  };
  let u = /* @__PURE__ */ Z(Ft(mc)), c = /* @__PURE__ */ Z("");
  const d = (O) => r()[O] ?? [], p = /* @__PURE__ */ W(() => a().find((O) => O.name === e(u)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: I }) => !O && I.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ W(() => e(c).trim().toLowerCase().split(/\s+/)), _ = /* @__PURE__ */ W(() => (e(p)?.options ?? []).filter((O) => e(v).every((I) => O.label.toLowerCase().includes(I))));
  function k(O) {
    g(u, mc = O, !0), g(c, "");
  }
  function w(O) {
    O.key !== "Escape" || !e(c) || (O.preventDefault(), O.stopPropagation(), g(c, ""));
  }
  var m = Kp(), x = f(m);
  xt(x, 23, a, (O) => O.name, (O, I, A, z) => {
    const F = /* @__PURE__ */ W(() => d(e(I).name).length);
    var D = Dp();
    let S;
    var N = f(D), H = f(N), X = h(N, 2);
    {
      var j = (ee) => {
        var V = Ip(), oe = f(V);
        L(() => C(oe, e(F))), b(ee, V);
      };
      G(X, (ee) => {
        e(F) && ee(j);
      });
    }
    L(
      (ee) => {
        S = Ge(D, 1, "item kind svelte-19tg5h7", null, S, ee), ve(D, "aria-selected", e(I) === e(p)), ve(D, "data-current", e(I) === e(p)), C(H, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(p),
          starts: i(e(A))
        })
      ]
    ), J("click", D, () => k(e(I).name)), b(O, D);
  });
  var M = h(x, 2);
  {
    var R = (O) => {
      var I = Up(), A = f(I), z = f(A), F = f(z), D = h(z, 2);
      {
        var S = (ae) => {
          var de = jp();
          J("click", de, () => location.assign("/people")), b(ae, de);
        }, N = (ae) => {
          var de = Fp();
          J("click", de, () => location.assign("/accounts")), b(ae, de);
        };
        G(D, (ae) => {
          e(p).name === "person" && !yn ? ae(S) : e(p).name === "person" && Uo && ae(N, 1);
        });
      }
      var H = h(D, 2);
      {
        var X = (ae) => {
          var de = Bp();
          J("click", de, () => s()(e(p).name, [])), b(ae, de);
        }, j = /* @__PURE__ */ W(() => d(e(p).name).length);
        G(H, (ae) => {
          e(j) && ae(X);
        });
      }
      var ee = h(A, 2);
      {
        var V = (ae) => {
          var de = Hp();
          L(() => ve(de, "aria-label", `Search ${e(p).title ?? ""}`)), J("keydown", de, w), us(de, () => e(c), (q) => g(c, q)), b(ae, de);
        };
        G(ee, (ae) => {
          e(p).options.length > o && ae(V);
        });
      }
      var oe = h(ee, 2);
      xt(
        oe,
        21,
        () => e(_),
        (ae) => ae.value,
        (ae, de) => {
          const q = /* @__PURE__ */ W(() => Lp(e(p), r(), e(de).value));
          var Y = Wp();
          let te;
          var U = f(Y), pe = h(U, 2), Se = f(pe), ce = h(pe, 2);
          {
            var fe = (_e) => {
              var Ke = qp(), $ = f(Ke);
              L((be) => C($, be), [() => gt(e(de).count)]), b(_e, Ke);
            };
            G(ce, (_e) => {
              e(de).count !== null && _e(fe);
            });
          }
          L(() => {
            te = Ge(Y, 1, "item", null, te, { on: e(q) }), ve(Y, "role", e(p).one ? "radio" : "checkbox"), ve(Y, "aria-checked", e(q)), ve(Y, "title", e(de).label), Ge(U, 1, ol(e(p).one ? "tickmark" : "box")), C(Se, e(de).label);
          }), J("click", Y, () => s()(e(p).name, Np(e(p), r(), e(de).value))), b(ae, Y);
        },
        (ae) => {
          var de = Yp(), q = f(de);
          L((Y) => C(q, Y), [
            () => e(c) ? `Nothing matches “${e(c).trim()}”` : "Nothing here"
          ]), b(ae, de);
        }
      ), L(() => {
        ve(I, "aria-label", e(p).title), C(F, e(p).title), ve(oe, "role", e(p).one ? "radiogroup" : null), ve(oe, "aria-label", e(p).one ? e(p).title : null);
      }), b(O, I);
    };
    G(M, (O) => {
      e(p) && O(R);
    });
  }
  b(n, m), Dt();
}
jt(["click", "keydown"]);
const Sd = "photolib.mix";
function Gp(n, t) {
  return n[t.name] ?? t.start;
}
function Xp(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Md(n) {
  return Object.keys(n).length > 0;
}
function _c(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function bc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function Vp(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function Zp() {
  try {
    const n = JSON.parse(localStorage.getItem(Sd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Jp(n) {
  try {
    localStorage.setItem(Sd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var Qp = /* @__PURE__ */ E('<button class="link">Reset</button>'), $p = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), e1 = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), t1 = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Ed(n, t) {
  It(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Z(Ft({ ...r() }));
  const l = dd((x) => s()(x), 220);
  Bh(() => l.now(Fi(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((x) => x.sliders));
  function u(x, M) {
    g(o, Xp(e(o), x, M), !0), l(Fi(e(o)));
  }
  function c(x) {
    g(o, x, !0), l.now(x);
  }
  var d = t1(), p = f(d), v = h(f(p), 2), _ = h(v, 2);
  {
    var k = (x) => {
      var M = Qp();
      J("click", M, () => c({})), b(x, M);
    }, w = /* @__PURE__ */ W(() => Md(e(o)));
    G(_, (x) => {
      e(w) && x(k);
    });
  }
  var m = h(p, 2);
  xt(m, 21, a, (x) => x.title, (x, M) => {
    var R = e1(), O = f(R), I = f(O), A = h(O, 2);
    xt(A, 17, () => e(M).sliders, (z) => z.name, (z, F) => {
      const D = /* @__PURE__ */ W(() => Gp(e(o), e(F)));
      var S = $p();
      let N;
      var H = f(S), X = f(H), j = h(H, 2);
      let ee;
      var V = f(j);
      L(
        (oe) => {
          ve(S, "title", e(F).about), N = Ge(S, 1, "svelte-1t49skv", null, N, { moved: e(F).name in e(o) }), C(X, e(F).label), ee = Ut(j, "", ee, { "--at": (e(D) + 100) / 200 }), fr(V, e(D)), ve(V, "aria-label", e(F).label), ve(V, "aria-valuetext", oe);
        },
        [
          () => e(D) === 0 ? "Not counted" : `${Math.abs(e(D))}% ${e(D) < 0 ? "less" : "more"}`
        ]
      ), J("input", V, (oe) => u(e(F), oe.currentTarget.valueAsNumber)), J("dblclick", V, () => u(e(F), e(F).start)), b(z, S);
    }), L(() => C(I, e(M).title)), b(x, R);
  }), J("click", v, () => c(Vp(e(i)))), b(n, d), Dt();
}
jt(["click", "input", "dblclick"]);
var n1 = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Zs(n, t) {
  It(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ Z(null);
  mn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = n1();
  let o;
  var l = f(s);
  yo(l, () => t.children), Yn(s, (i) => g(r, i), () => e(r)), Tn(s, (i) => An?.(i)), L(() => {
    ve(s, "aria-label", t.label), o = Ut(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), J("keydown", s, function(...i) {
    ul?.apply(this, i);
  }), wa(1, s, () => Xo, () => ({ duration: 180 })), wa(2, s, () => Xo, () => ({ duration: 110 })), b(n, s), Dt();
}
jt(["keydown"]);
var a1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), r1 = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), s1 = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), o1 = /* @__PURE__ */ E("<!> <!>", 1), l1 = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), i1 = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Td(n, t) {
  It(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => t.stacking.level ?? a()?.default);
  let u = /* @__PURE__ */ Z(null);
  function c(R) {
    const O = { ...t.stacking, ...R };
    r().photos > 0 ? g(u, O, !0) : o()(O);
  }
  function d(R) {
    R !== e(i) && c({ level: R === a().default ? null : R });
  }
  var p = i1(), v = f(p), _ = h(f(v), 2);
  let k;
  var w = h(v, 2);
  {
    var m = (R) => {
      var O = o1(), I = Ze(O);
      {
        var A = (D) => {
          var S = r1(), N = h(f(S), 2);
          xt(N, 21, () => e(l), (j) => j.value, (j, ee) => {
            var V = a1();
            let oe;
            var ae = f(V);
            L(() => {
              oe = Ge(V, 1, "segment", null, oe, { on: e(ee).value === e(i) }), ve(V, "aria-checked", e(ee).value === e(i)), C(ae, e(ee).label);
            }), J("click", V, () => d(e(ee).value)), b(j, V);
          });
          var H = h(N, 2), X = f(H);
          L((j) => C(X, j), [
            () => e(l).find((j) => j.value === e(i))?.hint ?? ""
          ]), b(D, S);
        };
        G(I, (D) => {
          e(l).length && D(A);
        });
      }
      var z = h(I, 2);
      {
        var F = (D) => {
          var S = s1();
          b(D, S);
        };
        G(z, (D) => {
          s() && D(F);
        });
      }
      b(R, O);
    };
    G(w, (R) => {
      t.stacking.on && R(m);
    });
  }
  var x = h(w, 2);
  {
    var M = (R) => {
      var O = l1(), I = f(O), A = f(I), z = h(I, 2), F = f(z), D = h(F, 2);
      L(
        (S) => C(A, `This clears your selection of ${S ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => gt(r().photos)]
      ), J("click", F, () => g(u, null)), J("click", D, () => {
        const S = e(u);
        g(u, null), o()(S);
      }), b(R, O);
    };
    G(x, (R) => {
      e(u) && R(M);
    });
  }
  L(() => {
    ve(v, "aria-checked", t.stacking.on), k = Ge(_, 1, "switch", null, k, { on: t.stacking.on });
  }), J("click", v, () => c({ on: !t.stacking.on })), b(n, p), Dt();
}
jt(["click"]);
var c1 = /* @__PURE__ */ E('<button class="item svelte-ii3ogz" data-item=""><img alt="" draggable="false" class="svelte-ii3ogz"/> <span class="name"> </span> <span class="n"> </span></button>'), u1 = /* @__PURE__ */ E('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Ad(n, t) {
  It(t, !0);
  let a = se(t, "disabled", 3, !1);
  var r = u1(), s = h(f(r), 2);
  xt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = c1(), u = f(i), c = h(u, 2), d = f(c), p = h(c, 2), v = f(p);
    L(
      (_) => {
        i.disabled = a(), ve(u, "src", `/f/${e(l).face ?? ""}`), C(d, `Not ${e(l).name ?? ""}`), C(v, `${_ ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => gt(e(l).photos)]
    ), J("click", i, () => t.onnot(e(l))), b(o, i);
  }), b(n, r), Dt();
}
jt(["click"]);
var d1 = /* @__PURE__ */ E('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function f1(n, t) {
  It(t, !0);
  let a = se(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ Z(null);
  const o = /* @__PURE__ */ W(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  mn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = d1();
  let i;
  var u = f(l);
  Ad(u, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Yn(l, (c) => g(s, c), () => e(s)), Tn(l, (c) => An?.(c)), L(() => i = Ut(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), J("keydown", l, function(...c) {
    ul?.apply(this, c);
  }), wa(1, l, () => Ls, () => ({ duration: 160 })), wa(2, l, () => Ls, () => ({ duration: 100 })), b(n, l), Dt();
}
jt(["keydown"]);
const On = 4, Bs = 220, Rd = 380, Zo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, wc = 384, h1 = 0.9;
function v1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= wc ? !1 : Math.max(t, a) * r >= wc * h1;
}
const g1 = 3;
function Pd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Zo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function dl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Pi = 28, ti = 34, p1 = 24, Jo = 28, zd = 14, yc = 6, m1 = 2, _1 = 0.375, b1 = 0.95, w1 = 2e-3, y1 = 0.01, x1 = 0.12, k1 = 960, S1 = 0.02, M1 = 800, E1 = 640, T1 = 1.5, A1 = 3, R1 = [1, 0.9, 0.8, 0.7], Od = 76, xc = 48, qn = (n) => n.t ?? 0;
function ni(n, t, a) {
  return t === 0 || qn(n[t]) !== qn(n[t - 1]) ? !0 : Nr(n, t, a) !== Nr(n, t - 1, a);
}
const zi = 8;
function Nr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + zi && s < n.length && qn(n[s]) === qn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const kc = 2 ** 20;
function P1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), u = new Int32Array(l.length), c = t > 0 && t < n.length && qn(n[t]) !== qn(n[t - 1]);
  let d = s && t > 0 && !c ? Nr(n, t - 1, s) : void 0;
  for (let v = t; v < n.length; v++) {
    const _ = Math.round(dl(n[v]) * kc) / kc, k = s ? Nr(n, v, s) : d;
    l[v - t + 1] = l[v - t] + _, i[v - t + 1] = i[v - t] + _ * Pd(r, n[v]), u[v - t + 1] = u[v - t] + (k === d ? 0 : 1), d = k;
  }
  const p = (v, _) => u[_ - t] - u[v - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, _) => l[_ - t] - l[v - t],
    /** How many days start from `a` up to `b`. */
    started: p,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => p(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, _) {
      const k = p(v + 1, _), w = o ? (Jo + On) * p(v, _) + zd * k : (Pi - On) * k;
      return (a - On * (_ - v - 1) - w + i[_ - t] - i[v - t]) / (l[_ - t] - l[v - t]);
    }
  };
}
function z1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const u = t - n, c = new Uint8Array(u);
  for (let w = n, m; w < t; w = m) {
    for (m = w + 1; m < t && !l(m); ) m++;
    (s || !l(w) || o(w, m) < a * b1) && c.fill(1, w - n, m - n);
  }
  const d = (w) => w === n || w === t || l(w) || c[w - n] === 1, p = new Float64Array(u + 1).fill(1 / 0), v = new Int32Array(u + 1), _ = new Uint8Array(u + 1);
  p[0] = 0;
  for (let w = n + 1; w <= t; w++) {
    if (!d(w)) continue;
    const m = w === t ? r : l(w), x = c[w - 1 - n];
    for (let M = w - 1; M >= n && !(c[M - n] !== x || x && !s && i(M + 1, w)); M--) {
      if (!d(M)) continue;
      const R = o(M, w);
      let O = Math.log(R / a) ** 2;
      if (R < a && O >= p[w - n]) break;
      let I = 0;
      if (R > a) {
        const z = w1 + (m ? y1 : x1) * (1 - a / R);
        w === t && !r ? O = 0 : !s && z < O && ([O, I] = [z, 1]);
      }
      s && !l(M) && i(M + 1, w) && (O += S1);
      const A = p[M - n] + O;
      A < p[w - n] && (p[w - n] = A, v[w - n] = M, _[w - n] = I);
    }
  }
  const k = [];
  for (let w = t; w > n; w = k[0].from) {
    const m = v[w - n];
    k.unshift({ from: m, to: w, height: o(m, w), short: _[w - n] === 1 });
  }
  return k;
}
function O1(n, t, a, r, s, o, l, i, u) {
  const c = r || !l ? n.length : n.length - zi, d = P1(n, t, a, o, l, i), p = a <= E1 && u >= Rd, v = p ? a * T1 : u / (1 + _1 * u / a), _ = p ? a * A1 : M1, k = a <= k1;
  let w = t, m = t;
  for (; w < c; ) {
    for (; m < c && d.wide(w, m) * v < a * yc; ) m++;
    const x = d.wide(w, m) * v < a * yc;
    if (x && !r) break;
    const M = z1(w, m, v, x, k, d);
    x || (M.length = Math.max(1, M.length - m1));
    for (const R of M) {
      const O = R.short || R.height > _;
      s(R.from, R.to, Math.round(O ? v : R.height), O), w = R.to;
    }
  }
  return w;
}
function Do(n, t, a, r, s, o, l = null, i = !1, u = Bs) {
  for (; ; ) {
    const c = a < t.length ? qn(t[a]) : 0;
    let d = a;
    for (; d < t.length && qn(t[d]) === c; ) d++;
    const p = d < t.length, v = p ? t.slice(0, d) : t;
    if (a = C1(n, v, a, r, p || s, o, l, i, u * R1[c]), !p) return a;
  }
}
function C1(n, t, a, r, s, o, l, i, u) {
  const c = n[n.length - 1];
  let d = c ? c.top + c.height + On : 0;
  return O1(t, a, r, s, (v, _, k, w = !1) => {
    const m = [];
    for (let O = v; l && O < _; O++) {
      if (!ni(t, O, l)) continue;
      const I = Nr(t, O, l), z = O === 0 || qn(t[O]) !== qn(t[O - 1]) ? void 0 : Nr(t, O - 1, l);
      m.push({ at: O, day: I, month: z === void 0 || I?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const x = qn(t[v]), M = x > 0 && (v === 0 || qn(t[v - 1]) !== x), R = (m.length && !i ? ti + (v > 0 && !M ? p1 : 0) : 0) + (M ? Od : 0);
    n.push({ top: d + R, height: k, from: v, to: _, lead: R, loose: w, days: m, beside: i, part: M ? x : 0 }), d += R + k + On;
  }, o, l, i, u);
}
function pr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Jo + On + (l > n.from ? zd : 0) : l > n.from && (o += Pi - On));
    const i = Pd(r, t[l]), u = Math.round(dl(t[l]) * (n.height - i)), c = l === n.to - 1 && !n.loose && o + u > a * 0.8 ? a - o : u;
    s.push({ index: l, x: o, w: c, dy: i }), o += c + On;
  }
  return s;
}
function kl(n, t, a, r) {
  const s = L1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Od - xc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: xc }, ...s];
}
function L1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = pr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - On - Jo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Jo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], u = n.days[l + 1], c = u ? s[u.at - n.from].x - Pi / 2 : a;
    return { ...o, x: i.x, w: c - i.x, top: n.top - ti, height: ti };
  });
}
function N1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function ro(n, t) {
  return Zo[n] ? N1(t, Zo[n].steps.length) : [];
}
function Oi(n, t, a, r) {
  const { steps: s, lean: o } = Zo[n], l = Math.min(o, a * 0.1 / s.reduce((u, c) => u + c, 0));
  let i = 0;
  return s.slice(0, t).map((u, c) => {
    i += u;
    const d = 1 - 2 * i * l / a, p = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + g1 * (c + 1) / t) };
  });
}
function Sl(n, t, a, r, s) {
  const o = Kn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const u = n[i];
    if (!(u.top > r.bottom || u.top + u.height < r.top))
      for (const c of pr(u, t, a, s))
        u.top + c.dy > r.bottom || c.x <= r.right && c.x + c.w >= r.left && l.push(c.index);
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
const Is = [95, 125, 165, Bs, 290, Rd], Ci = Is.flatMap((n, t) => t ? [Math.round(Math.sqrt(Is[t - 1] * n)), n] : [n]);
function Es(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ci.reduce((a, r) => t(r) < t(a) ? r : a);
}
const vo = Is[0], Li = Is[Is.length - 1], Cd = "photos.zoom";
function io(n, t, a = Is) {
  const r = Es(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Ld(n) {
  return 100 * Math.log(n / vo) / Math.log(Li / vo);
}
function Nd(n) {
  return Math.round(vo * (Li / vo) ** (n / 100));
}
function I1() {
  const n = Number(localStorage.getItem(Cd));
  return n >= vo && n <= Li ? n : Bs;
}
function D1(n) {
  return localStorage.setItem(Cd, String(n)), n;
}
var j1 = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), F1 = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Sc(n, t) {
  It(t, !0);
  const a = (p, v = Xt, _ = Xt, k = Xt, w = Xt, m = Xt, x = Xt, M = Xt, R = Xt) => {
    const O = /* @__PURE__ */ W(() => io(t.size, v()));
    var I = j1(), A = f(I), z = f(A);
    L(() => {
      ve(I, "title", k()), ve(I, "aria-label", _()), ve(I, "aria-disabled", e(O) === null), ve(z, "x", w()), ve(z, "y", m()), ve(z, "width", x()), ve(z, "height", M()), ve(z, "rx", R());
    }), J("click", I, () => e(O) !== null && t.onzoom(e(O))), b(p, I);
  }, r = /* @__PURE__ */ W(() => Ld(t.size));
  function s(p) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!v) return;
    p.preventDefault();
    const _ = io(t.size, v, Ci);
    _ !== null && t.onzoom(_);
  }
  var o = F1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = h(l, 2);
  let u;
  var c = h(f(i), 6), d = h(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), L(
    (p) => {
      u = Ut(i, "", u, { "--at": e(r) / 100 }), ve(c, "aria-valuetext", `${p ?? ""} pixels tall`), fr(c, e(r));
    },
    [() => Es(t.size)]
  ), J("keydown", c, s), J("input", c, (p) => t.onzoom(Nd(p.currentTarget.valueAsNumber))), b(n, o), Dt();
}
jt(["click", "keydown", "input"]);
var B1 = /* @__PURE__ */ E('<span class="badge"> </span>'), H1 = /* @__PURE__ */ E("Filters<!>", 1), q1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), W1 = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Y1 = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), U1 = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), K1 = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), G1 = /* @__PURE__ */ E("<div><!> <!></div>"), X1 = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), V1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Z1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), J1 = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Q1 = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), $1 = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Accounts</span></button>'), em = /* @__PURE__ */ E('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), tm = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), nm = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), am = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), rm = /* @__PURE__ */ E("<button>Stack these</button>"), sm = /* @__PURE__ */ E('<button class="menu go"> </button>'), om = /* @__PURE__ */ E('<span class="in svelte-zne36e"> </span>'), lm = /* @__PURE__ */ E('<button><span class="name svelte-zne36e"> </span> <!></button>'), im = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), cm = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), um = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), dm = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), fm = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function hm(n, t) {
  It(t, !0);
  const a = (Le, me = Xt, Re) => {
    let Ve = /* @__PURE__ */ po(() => li(Re?.(), !1));
    var Ne = q1();
    let ht;
    var Tt = f(Ne);
    {
      var it = (Je) => {
        var Qe = fn();
        L(() => C(Qe, e(Ke))), b(Je, Qe);
      }, ot = (Je) => {
        var Qe = fn("Style");
        b(Je, Qe);
      }, Et = (Je) => {
        var Qe = H1(), Pt = h(Ze(Qe));
        {
          var Kt = (Bt) => {
            var ln = B1(), un = f(ln);
            L(() => C(un, e($))), b(Bt, ln);
          };
          G(Pt, (Bt) => {
            e($) && Bt(Kt);
          });
        }
        b(Je, Qe);
      }, ct = (Je) => {
        var Qe = fn();
        L(() => C(Qe, i().on ? "Stacks" : "Stacks off")), b(Je, Qe);
      };
      G(Tt, (Je) => {
        me() === "sort" ? Je(it) : me() === "mix" ? Je(ot, 1) : me() === "filters" ? Je(Et, 2) : Je(ct, -1);
      });
    }
    L(() => {
      ht = Ge(Ne, 1, "menu svelte-zne36e", null, ht, { open: e(Y) === me(), on: e(Ve) }), ve(Ne, "aria-expanded", e(Y) === me());
    }), J("click", Ne, (Je) => We(me(), Je)), b(Le, Ne);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), c = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), p = se(t, "loading", 3, !1), v = se(t, "day", 3, null), _ = se(t, "selecting", 3, !1), k = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = se(t, "onfilter", 3, () => {
  }), m = se(t, "onsort", 3, () => {
  }), x = se(t, "mixes", 3, null), M = se(t, "mix", 19, () => ({})), R = se(t, "onmix", 3, () => {
  }), O = se(t, "ondates", 3, () => {
  }), I = se(t, "onstack", 3, () => {
  }), A = se(t, "onzoom", 3, () => {
  }), z = se(t, "onclear", 3, () => {
  }), F = se(t, "onday", 3, () => {
  }), D = se(t, "onleaveday", 3, () => {
  }), S = se(t, "onselecting", 3, () => {
  }), N = se(t, "oncopy", 3, () => {
  }), H = se(t, "ondeselect", 3, () => {
  }), X = se(t, "onstackthese", 3, null), j = se(t, "ontakeout", 3, null), ee = se(t, "seeingOut", 3, !1), V = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), oe = se(t, "onnot", 3, () => {
  }), ae = se(t, "fixing", 3, !1), de = se(t, "ontriage", 3, () => {
  }), q = se(t, "onsignout", 3, null), Y = /* @__PURE__ */ Z(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), te = /* @__PURE__ */ Z(null), U = /* @__PURE__ */ Z(0), pe = /* @__PURE__ */ Z(null);
  const Se = /* @__PURE__ */ W(() => c() ?? u()), ce = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), fe = /* @__PURE__ */ W(() => yd(r(), s())), _e = /* @__PURE__ */ W(() => r()?.sorts ?? []), Ke = /* @__PURE__ */ W(() => e(_e).find((Le) => Le.value === o())?.label ?? o()), $ = /* @__PURE__ */ W(() => Object.values(s()).reduce((Le, me) => Le + me.length, 0)), be = /* @__PURE__ */ W(() => xd(e(fe), s()));
  function ue(Le) {
    w()(Le.dimension, s()[Le.dimension].filter((me) => me !== Le.value));
  }
  let we = /* @__PURE__ */ Z(!1);
  const Xe = /* @__PURE__ */ W(() => e(Y) === "filters" ? e(we) : e(be).length > 0), rt = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ee = /* @__PURE__ */ W(() => Math.min(rt[e(Y)] ?? 0, e(U))), Me = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(pe)?.offsetLeft ?? 0) - 13, e(U) - e(Ee))));
  function We(Le, me) {
    g(pe, me.currentTarget, !0), g(we, e(be).length > 0), g(Y, e(Y) === Le ? "" : Le, !0);
  }
  function Ye() {
    g(Y, ""), e(pe)?.focus({ preventScroll: !0 });
  }
  function ut(Le) {
    Le.key === "Escape" && e(Y) && Ye();
  }
  let st = /* @__PURE__ */ Z(
    0
    // of the button the list of who is selected stands over
  );
  function At(Le) {
    const { left: me, width: Re } = Le.currentTarget.getBoundingClientRect();
    g(st, me + Re / 2), We("who", Le);
  }
  function Ie(Le) {
    g(Y, ""), oe()(Le);
  }
  function $e(Le) {
    e(Y) && !Le.target.closest(".popover, [aria-haspopup]") && g(Y, "");
  }
  function ge(Le) {
    e(Y) && !Le.target.closest(".popover, [aria-haspopup]") && g(Y, "");
  }
  zt(() => {
    v()?.day, g(Y, "");
  }), mn(() => {
    const Le = new ResizeObserver(([me]) => {
      const Re = Math.round(me.borderBoxSize?.[0]?.blockSize ?? me.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Re + "px");
    });
    return Le.observe(e(te)), () => {
      Le.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var xe = fm();
  Ot("keydown", pn, ut), Ot("pointerdown", pn, $e), Ot("focusin", pn, ge);
  var Ae = Ze(xe), Be = f(Ae), nt = f(Be);
  let lt;
  var kt = f(nt), le = f(kt), ie = f(le), Ce = h(le, 2), De = f(Ce), pt = h(Ce, 2);
  {
    var yt = (Le) => {
      var me = W1(), Re = h(Ze(me), 2), Ve = f(Re), Ne = h(Re, 2), ht = f(Ne);
      L(
        (Tt) => {
          C(Ve, Tt), C(ht, e(ce) === 1 ? "stack" : "stacks");
        },
        [() => gt(e(ce))]
      ), b(Le, me);
    };
    G(pt, (Le) => {
      e(ce) && Le(yt);
    });
  }
  Tn(nt, (Le) => An?.(Le));
  var He = h(Be, 2), Oe = f(He);
  let dt;
  var mt = f(Oe);
  {
    var St = (Le) => {
      var me = Y1(), Re = Ze(me), Ve = f(Re), Ne = h(Re, 2), ht = f(Ne), Tt = h(ht, 2), it = f(Tt), ot = h(Tt, 2), Et = h(Ne, 2), ct = f(Et);
      a(ct, () => "stacks", () => !i().on);
      var Je = h(ct, 2);
      Sc(Je, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var Qe = h(Je, 2);
      Gl(Qe, {}), L(
        (Pt, Kt, Bt) => {
          ve(ht, "title", Pt), ht.disabled = !v().previous, C(it, Kt), ve(ot, "title", Bt), ot.disabled = !v().next;
        },
        [
          () => v().previous ? gr(v().previous) : "No earlier photos",
          () => gr(v().day),
          () => v().next ? gr(v().next) : "No later photos"
        ]
      ), J("click", Ve, () => D()()), J("click", ht, () => F()(v().previous)), J("click", ot, () => F()(v().next)), b(Le, me);
    }, _t = (Le) => {
      var me = X1(), Re = Ze(me), Ve = f(Re);
      a(Ve, () => "sort");
      var Ne = h(Ve, 2);
      {
        var ht = (un) => {
          {
            let Zt = /* @__PURE__ */ W(() => Md(M()));
            a(un, () => "mix", () => e(Zt));
          }
        };
        G(Ne, (un) => {
          x() && un(ht);
        });
      }
      var Tt = h(Ne, 2);
      a(Tt, () => "filters", () => e($) > 0);
      var it = h(Tt, 2);
      a(it, () => "stacks", () => !i().on);
      var ot = h(it, 2);
      let Et;
      var ct = h(ot, 2);
      {
        var Je = (un) => {
          var Zt = G1();
          let dn;
          var Rn = f(Zt);
          xt(Rn, 17, () => e(be), (xn) => xn.dimension + " " + xn.value, (xn, hn) => {
            var Pn = U1(), Ba = f(Pn), sn = f(Ba);
            L(() => {
              ve(Pn, "title", `${e(hn).title ?? ""}: ${e(hn).label ?? ""}`), ve(Pn, "aria-label", `Remove ${e(hn).title ?? ""}: ${e(hn).label ?? ""}`), C(sn, e(hn).label);
            }), J("click", Pn, () => ue(e(hn))), b(xn, Pn);
          });
          var va = h(Rn, 2);
          {
            var sa = (xn) => {
              var hn = K1();
              J("click", hn, () => z()()), b(xn, hn);
            };
            G(va, (xn) => {
              e(be).length > 1 && xn(sa);
            });
          }
          L(() => dn = Ge(Zt, 1, "chips svelte-zne36e", null, dn, { waiting: !e(Xe) })), b(un, Zt);
        };
        G(ct, (un) => {
          (e(be).length || e(Xe)) && un(Je);
        });
      }
      var Qe = h(Re, 2), Pt = f(Qe);
      Sc(Pt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var Kt = h(Pt, 2);
      Gl(Kt, {});
      var Bt = h(Kt, 2);
      let ln;
      L(() => {
        Et = Ge(ot, 1, "menu svelte-zne36e", null, Et, { on: _() }), ve(ot, "aria-checked", _()), ln = Ge(Bt, 1, "menu round svelte-zne36e", null, ln, { open: e(Y) === "more" }), ve(Bt, "aria-expanded", e(Y) === "more");
      }), J("click", ot, () => S()(!_())), J("click", Bt, (un) => We("more", un)), b(Le, me);
    };
    G(mt, (Le) => {
      v() ? Le(St) : Le(_t, -1);
    });
  }
  Tn(Oe, (Le) => An?.(Le));
  var Q = h(Oe, 2);
  {
    var ke = (Le) => {
      Zs(Le, {
        label: "Sort",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          var Ve = Q1(), Ne = Ze(Ve);
          xt(Ne, 23, () => e(_e), (it) => it.value, (it, ot, Et) => {
            var ct = V1();
            let Je;
            var Qe = f(ct), Pt = f(Qe);
            L(() => {
              Je = Ge(ct, 1, "item svelte-zne36e", null, Je, {
                pair: e(Et) > 0 && e(Et) % 2 === 0,
                on: e(ot).value === o()
              }), ve(ct, "aria-checked", e(ot).value === o()), ve(ct, "data-current", e(ot).value === o()), C(Pt, e(ot).label);
            }), J("click", ct, () => {
              m()(e(ot).value), Ye();
            }), b(it, ct);
          });
          var ht = h(Ne, 2);
          {
            var Tt = (it) => {
              var ot = J1(), Et = h(f(ot), 2);
              xt(Et, 21, () => Mi, (ct) => ct.value, (ct, Je) => {
                var Qe = Z1();
                let Pt;
                var Kt = f(Qe);
                L(() => {
                  Pt = Ge(Qe, 1, "segment", null, Pt, { on: e(Je).value === l() }), ve(Qe, "aria-checked", e(Je).value === l()), C(Kt, e(Je).label);
                }), J("click", Qe, () => O()(e(Je).value)), b(ct, Qe);
              }), b(it, ot);
            };
            G(ht, (it) => {
              l() !== null && it(Tt);
            });
          }
          b(me, Ve);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (Le) => {
      Zs(Le, {
        label: "Style",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          Ed(me, {
            get groups() {
              return x();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, et = (Le) => {
      Zs(Le, {
        label: "Filters",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          kd(me, {
            get dimensions() {
              return e(fe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return w();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, bt = (Le) => {
      Zs(Le, {
        label: "Stacks",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          {
            let Ve = /* @__PURE__ */ W(() => r()?.stacking), Ne = /* @__PURE__ */ W(() => !p() && u() !== null && u() === c());
            Td(me, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Ve);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(Ne);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, wt = (Le) => {
      Zs(Le, {
        label: "More",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          var Ve = nm(), Ne = f(Ve);
          {
            var ht = (it) => {
              var ot = em(), Et = Ze(ot);
              {
                var ct = (Qe) => {
                  var Pt = $1();
                  J("click", Pt, () => location.assign("/accounts")), b(Qe, Pt);
                };
                G(Et, (Qe) => {
                  Uo && Qe(ct);
                });
              }
              var Je = h(Et, 2);
              J("click", Je, () => q()()), b(it, ot);
            }, Tt = (it) => {
              var ot = tm(), Et = Ze(ot), ct = h(Et, 2), Je = h(ct, 2), Qe = h(Je, 2);
              J("click", Et, () => location.assign("/add")), J("click", ct, () => location.assign("/people")), J("click", Je, () => de()()), J("click", Qe, () => location.assign("/out")), b(it, ot);
            };
            G(Ne, (it) => {
              q() ? it(ht) : it(Tt, -1);
            });
          }
          b(me, Ve);
        },
        $$slots: { default: !0 }
      });
    };
    G(Q, (Le) => {
      e(Y) === "sort" ? Le(ke) : e(Y) === "mix" && x() ? Le(Fe, 1) : e(Y) === "filters" ? Le(et, 2) : e(Y) === "stacks" ? Le(bt, 3) : e(Y) === "more" && Le(wt, 4);
    });
  }
  Yn(Ae, (Le) => g(te, Le), () => e(te));
  var ft = h(Ae, 2);
  {
    var Rt = (Le) => {
      var me = dm(), Re = Ze(me), Ve = f(Re);
      {
        var Ne = (ot) => {
          var Et = cm(), ct = Ze(Et), Je = f(ct), Qe = f(Je), Pt = h(Je, 2), Kt = f(Pt), Bt = h(Pt, 2);
          {
            var ln = (sn) => {
              var Vt = am(), Jt = h(Ze(Vt), 2), Qn = f(Jt), $n = h(Jt, 2), _n = f($n);
              L(
                (oa) => {
                  C(Qn, oa), C(_n, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => gt(k().stacks)]
              ), b(sn, Vt);
            };
            G(Bt, (sn) => {
              k().stacks && sn(ln);
            });
          }
          var un = h(ct, 2);
          {
            var Zt = (sn) => {
              var Vt = rm();
              let Jt;
              L(() => {
                Jt = Ge(Vt, 1, "menu", null, Jt, { go: !V().theirs }), Vt.disabled = ae();
              }), J("click", Vt, () => X()()), b(sn, Vt);
            };
            G(un, (sn) => {
              X() && sn(Zt);
            });
          }
          var dn = h(un, 2);
          {
            var Rn = (sn) => {
              var Vt = sm(), Jt = f(Vt);
              L(() => {
                Vt.disabled = ae(), C(Jt, ee() ? "Put back" : "Take out");
              }), J("click", Vt, () => j()()), b(sn, Vt);
            };
            G(dn, (sn) => {
              j() && sn(Rn);
            });
          }
          var va = h(dn, 2);
          {
            var sa = (sn) => {
              const Vt = /* @__PURE__ */ W(() => {
                const { name: Un, photos: je } = V().one;
                return { name: Un, photos: je };
              });
              var Jt = lm();
              let Qn;
              var $n = f(Jt), _n = f($n), oa = h($n, 2);
              {
                var tr = (Un) => {
                  var je = om(), ga = f(je);
                  L((Ir) => C(ga, `in ${Ir ?? ""}`), [() => gt(e(Vt).photos)]), b(Un, je);
                };
                G(oa, (Un) => {
                  e(Vt).photos < k().photos && Un(tr);
                });
              }
              L(() => {
                Qn = Ge(Jt, 1, "menu not svelte-zne36e", null, Qn, { go: V().theirs }), Jt.disabled = ae(), ve(Jt, "title", `${e(Vt).name ?? ""} is in none of the selected photos`), C(_n, `Not ${e(Vt).name ?? ""}`);
              }), J("click", Jt, () => Ie(V().one)), b(sn, Jt);
            };
            G(va, (sn) => {
              V().one && sn(sa);
            });
          }
          var xn = h(va, 2);
          {
            var hn = (sn) => {
              var Vt = im();
              let Jt;
              var Qn = f(Vt);
              {
                var $n = (_n) => {
                  var oa = fn("Wrong person");
                  b(_n, oa);
                };
                G(Qn, (_n) => {
                  V().one || _n($n);
                });
              }
              L(() => {
                Jt = Ge(Vt, 1, "menu svelte-zne36e", null, Jt, { round: V().one, open: e(Y) === "who" }), Vt.disabled = ae(), ve(Vt, "aria-label", V().one ? "Somebody else who is not in these" : null), ve(Vt, "aria-expanded", e(Y) === "who");
              }), J("click", Vt, At), b(sn, Vt);
            };
            G(xn, (sn) => {
              V().all.length > 1 && sn(hn);
            });
          }
          var Pn = h(xn, 2), Ba = h(Pn, 2);
          L(
            (sn) => {
              C(Qe, sn), C(Kt, k().photos === 1 ? "photo" : "photos");
            },
            [() => gt(k().photos)]
          ), J("click", Pn, () => N()()), J("click", Ba, () => H()()), b(ot, Et);
        }, ht = (ot) => {
          var Et = um(), ct = h(Ze(Et), 2);
          J("click", ct, () => S()(!1)), b(ot, Et);
        };
        G(Ve, (ot) => {
          k().photos ? ot(Ne) : ot(ht, -1);
        });
      }
      Tn(Re, (ot) => An?.(ot));
      var Tt = h(Re, 2);
      {
        var it = (ot) => {
          f1(ot, {
            get x() {
              return e(st);
            },
            get people() {
              return V().all;
            },
            get disabled() {
              return ae();
            },
            onnot: Ie
          });
        };
        G(Tt, (ot) => {
          e(Y) === "who" && V().all.length && ot(it);
        });
      }
      wa(1, Re, () => Ls, () => ({ duration: 180 })), wa(2, Re, () => Ls, () => ({ duration: 120 })), b(Le, me);
    };
    G(ft, (Le) => {
      _() && !v() && Le(Rt);
    });
  }
  L(
    (Le) => {
      lt = Ge(nt, 1, "glass lifts tally svelte-zne36e", null, lt, { paired: i().on, loading: p() }), ve(nt, "aria-busy", p()), C(ie, Le), C(De, e(Se) === 1 ? "photo" : "photos"), dt = Ge(Oe, 1, "glass lifts bar svelte-zne36e", null, dt, { chipped: e(Xe) });
    },
    [() => e(Se) === null ? "…" : gt(e(Se))]
  ), Lr(He, "clientWidth", (Le) => g(U, Le)), b(n, xe), Dt();
}
jt(["click"]);
function vm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function gm(n, { delay: t = 0, duration: a = 400, easing: r = vm, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", u = parseFloat(o[i]), c = s === "y" ? ["top", "bottom"] : ["left", "right"], d = c.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), _ = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * u}px;padding-${c[0]}: ${x * p}px;padding-${c[1]}: ${x * v}px;margin-${c[0]}: ${x * _}px;margin-${c[1]}: ${x * k}px;border-${c[0]}-width: ${x * w}px;border-${c[1]}-width: ${x * m}px;min-${i}: 0`
  };
}
var pm = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Ts(n, t) {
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
  var r = pm(), s = f(r);
  L(() => ve(s, "d", a[t.name])), b(n, r);
}
var mm = /* @__PURE__ */ E('<span class="n"> </span>'), _m = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), bm = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), wm = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), ym = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function xm(n, t) {
  It(t, !0), mn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [ll]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ W(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((p) => {
      const [v, _] = a[p.edge] ?? [`Up to ${p.edge} pixels`, "To zoom in further"];
      return { ...p, name: v, hint: _ };
    })
  ]), s = /* @__PURE__ */ W(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ W(() => `${Jn(t.keeping.done)} of ${Jn(t.keeping.total)}`), l = /* @__PURE__ */ W(() => ({
    working: t.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var i = ym(), u = f(i);
  xt(u, 21, () => e(r), (p) => p.edge, (p, v) => {
    var _ = _m();
    let k;
    var w = f(_), m = f(w), x = h(m), M = f(x), R = h(w, 2);
    {
      var O = (I) => {
        var A = mm(), z = f(A);
        L((F) => C(z, F), [() => Jn(e(v).bytes)]), b(I, A);
      };
      G(R, (I) => {
        e(v).bytes && I(O);
      });
    }
    L(() => {
      k = Ge(_, 1, "item svelte-1rx2grp", null, k, { on: e(v).edge === t.keeping.level }), ve(_, "aria-checked", e(v).edge === t.keeping.level), C(m, e(v).name), C(M, e(v).hint);
    }), J("click", _, () => e(v).edge !== t.keeping.level && t.onkeep(e(v).edge)), b(p, _);
  });
  var c = h(u, 2);
  {
    var d = (p) => {
      var v = wm(), _ = f(v);
      {
        var k = (x) => {
          var M = bm(), R = f(M);
          let O;
          L(() => O = Ut(R, "", O, { width: `${e(s) * 100}%` })), b(x, M);
        };
        G(_, (x) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && x(k);
        });
      }
      var w = h(_, 2), m = f(w);
      L(() => C(m, e(l))), b(p, v);
    };
    G(c, (p) => {
      t.keeping.level && e(l) && p(d);
    });
  }
  b(n, i), Dt();
}
jt(["click"]);
var km = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function Xr(n, t) {
  It(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ Z(null);
  mn(() => e(r).focus({ preventScroll: !0 }));
  function s(u, { duration: c }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return u.style.transformOrigin = `${t.from - u.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : c,
      css: (p) => {
        const v = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = km();
  let l;
  var i = f(o);
  yo(i, () => t.children), Yn(o, (u) => g(r, u), () => e(r)), Tn(o, (u) => An?.(u)), L(() => {
    l = Ge(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), J("keydown", o, function(...u) {
    ul?.apply(this, u);
  }), wa(1, o, () => s, () => ({ duration: 240 })), wa(2, o, () => s, () => ({ duration: 120 })), b(n, o), Dt();
}
jt(["keydown"]);
var Sm = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Mm(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(!1);
  const r = /* @__PURE__ */ W(() => Ld(t.size) / 100);
  function s(w) {
    const m = io(t.size, w);
    m !== null && t.onzoom(m);
  }
  function o(w) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    m && (w.preventDefault(), w.stopPropagation(), s(m));
  }
  var l = Sm();
  let i, u;
  var c = f(l), d = f(c);
  Ts(d, { name: "smaller" });
  var p = h(c, 2), v = h(f(p), 4), _ = h(p, 2), k = f(_);
  Ts(k, { name: "larger" }), L(
    (w, m) => {
      i = Ge(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), u = Ut(l, "", u, { "--at": e(r) }), c.disabled = w, ve(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), fr(v, e(r) * 100), _.disabled = m;
    },
    [
      () => io(t.size, -1) === null,
      () => io(t.size, 1) === null
    ]
  ), J("click", c, () => s(-1)), J("input", v, (w) => t.onzoom(Nd(w.currentTarget.valueAsNumber))), J("keydown", v, o), J("pointerdown", v, () => g(a, !0)), J("pointerup", v, () => g(a, !1)), Ot("pointercancel", v, () => g(a, !1)), J("change", v, () => g(a, !1)), J("click", _, () => s(1)), b(n, l), Dt();
}
jt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const gs = (n, t = Xt, a = Xt, r = Xt, s) => {
  let o = /* @__PURE__ */ po(() => li(s?.(), !1));
  var l = Am(), i = f(l);
  Ts(i, {
    get name() {
      return t();
    }
  }), L(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), J("click", l, function(...u) {
    r()?.apply(this, u);
  }), b(n, l);
}, Mc = (n, t = Xt, a = Xt, r = Xt, s = Xt) => {
  var o = zm();
  xt(o, 21, a, (l) => l.value, (l, i) => {
    var u = Pm();
    let c;
    var d = f(u);
    L(() => {
      c = Ge(u, 1, "segment svelte-cmxzsd", null, c, { on: e(i).value === r() }), ve(u, "aria-checked", e(i).value === r()), C(d, e(i).label);
    }), J("click", u, () => s()(e(i).value)), b(l, u);
  }), L(() => ve(o, "aria-label", t())), b(n, o);
};
var Em = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), Tm = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), Am = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), Rm = /* @__PURE__ */ E("<!> <!> <!>", 1), Pm = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), zm = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), Om = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), Cm = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Lm = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Nm = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), Im = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), Dm = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), jm = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), Fm = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), Bm = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), Hm = /* @__PURE__ */ E('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), qm = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Wm = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), Ym = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), Um = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Km = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Gm = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Xm = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), Vm = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Zm = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Jm = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), Qm = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), $m = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), e0 = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function t0(n, t) {
  It(t, !0);
  const a = (me, Re = Xt, Ve = Xt, Ne = Xt, ht) => {
    let Tt = /* @__PURE__ */ po(() => li(ht?.(), 0));
    var it = Tm();
    let ot;
    var Et = f(it);
    Ts(Et, {
      get name() {
        return Ve();
      }
    });
    var ct = h(Et, 2);
    {
      var Je = (Qe) => {
        var Pt = Em(), Kt = f(Pt);
        L(() => C(Kt, e(Tt))), b(Qe, Pt);
      };
      G(ct, (Qe) => {
        e(Tt) && Qe(Je);
      });
    }
    L(() => {
      ot = Ge(it, 1, "tool svelte-cmxzsd", null, ot, { on: e(U) === Re() }), ve(it, "aria-label", Ne()), ve(it, "aria-expanded", e(U) === Re());
    }), J("click", it, (Qe) => st(Re(), Qe)), b(me, it);
  }, r = (me) => {
    var Re = Rm(), Ve = Ze(Re);
    a(Ve, () => "stacks", () => "stacks", () => "Stacks");
    var Ne = h(Ve, 2);
    a(Ne, () => "zoom", () => "zoom", () => "Zoom");
    var ht = h(Ne, 2);
    gs(ht, () => e(fe) === "dark" ? "sun" : "moon", () => e(fe) === "dark" ? "White background" : "Black background", () => () => g(fe, wi(e(fe) === "dark" ? "light" : "dark"), !0)), b(me, Re);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), u = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), d = se(t, "tiles", 3, null), p = se(t, "stacked", 3, null), v = se(t, "loading", 3, !1), _ = se(t, "day", 3, null), k = se(t, "selecting", 3, !1), w = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = se(t, "onfilter", 3, () => {
  }), x = se(t, "onsort", 3, () => {
  }), M = se(t, "mixes", 3, null), R = se(t, "mix", 19, () => ({})), O = se(t, "onmix", 3, () => {
  }), I = se(t, "ondates", 3, () => {
  }), A = se(t, "onstack", 3, () => {
  }), z = se(t, "onzoom", 3, () => {
  }), F = se(t, "onclear", 3, () => {
  }), D = se(t, "onday", 3, () => {
  }), S = se(t, "onleaveday", 3, () => {
  }), N = se(t, "onselecting", 3, () => {
  }), H = se(t, "oncopy", 3, () => {
  }), X = se(t, "onstackthese", 3, null), j = se(t, "ontakeout", 3, null), ee = se(t, "seeingOut", 3, !1), V = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), oe = se(t, "onnot", 3, () => {
  }), ae = se(t, "fixing", 3, !1), de = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), q = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), Y = se(t, "onkeep", 3, () => {
  }), te = se(t, "onlookkeep", 3, () => {
  }), U = /* @__PURE__ */ Z(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), pe = /* @__PURE__ */ Z(0), Se = null, ce = /* @__PURE__ */ Z(null), fe = /* @__PURE__ */ Z(Ft(bi())), _e = /* @__PURE__ */ Z(
    !1
    // the corner's icon has opened into its words
  );
  const Ke = /* @__PURE__ */ W(() => d() ?? c()), $ = /* @__PURE__ */ W(() => u().on ? p() ?? 0 : 0), be = /* @__PURE__ */ W(() => yd(s(), o())), ue = /* @__PURE__ */ W(() => xd(e(be), o())), we = /* @__PURE__ */ W(() => k() && !_()), Xe = (me, Re) => `${gt(me)} ${me === 1 ? Re : Re + "s"}`, rt = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ee = /* @__PURE__ */ W(() => s()?.sorts ?? []), Me = /* @__PURE__ */ W(() => e(Ee).flatMap((me, Re) => Re % 2 ? [] : [
    {
      name: rt[me.value] ?? me.label,
      ways: e(Ee).slice(Re, Re + 2)
    }
  ])), We = /* @__PURE__ */ W(() => e(Me).find(({ ways: me }) => me.some((Re) => Re.value === l()))), Ye = /* @__PURE__ */ W(() => e(Ee).find((me) => me.value === l())?.label ?? "");
  function ut(me) {
    m()(me.dimension, o()[me.dimension].filter((Re) => Re !== me.value));
  }
  function st(me, Re) {
    Se = Re.currentTarget;
    const { left: Ve, width: Ne } = Se.getBoundingClientRect();
    g(pe, Ve + Ne / 2), g(U, e(U) === me ? "" : me, !0);
  }
  zt(() => e(U) ? ho(() => g(U, "")) : void 0), zt(() => e(we) && !e(U) ? ho(() => N()(!1)) : void 0);
  function At(me) {
    me.key !== "Escape" || !e(U) || (g(U, ""), Se?.focus({ preventScroll: !0 }));
  }
  function Ie() {
    e(_e) && de()(), g(_e, !e(_e));
  }
  zt(() => {
    if (!e(_e)) return;
    const me = setTimeout(() => g(_e, !1), 5e3);
    return () => clearTimeout(me);
  });
  function $e(me) {
    me.target.closest(".out") || g(_e, !1), !(!e(U) || me.target.closest(".popover, .pill, .corner")) && (me.preventDefault(), me.stopPropagation(), g(U, ""));
  }
  zt(() => {
    _()?.day, e(we), g(U, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(U) ? "hidden" : "visible"));
  const ge = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  mn(() => {
    const me = document.documentElement.style, Re = new ResizeObserver(() => me.setProperty("--header-h", `calc(${e(ce).offsetHeight}px - var(--header-top))`));
    Re.observe(e(ce));
    for (const [Ve, Ne] of Object.entries(ge)) me.setProperty(Ve, Ne);
    return () => {
      Re.disconnect();
      for (const Ve in ge) me.removeProperty(Ve);
    };
  });
  var xe = e0();
  Ot("keydown", pn, At), Ot("click", pn, $e, !0);
  var Ae = Ze(xe), Be = f(Ae);
  let nt;
  var lt = f(Be), kt = h(Be, 2), le = f(kt), ie = h(kt, 2);
  {
    var Ce = (me) => {
      var Re = Om();
      let Ve;
      var Ne = f(Re);
      Ts(Ne, { name: "keep" }), L(() => {
        Ve = Ge(Re, 1, "corner svelte-cmxzsd", null, Ve, { away: e(_e) }), ve(Re, "aria-expanded", e(U) === "keep");
      }), J("click", Re, (ht) => st("keep", ht)), b(me, Re);
    };
    G(ie, (me) => {
      q() && !_() && me(Ce);
    });
  }
  var De = h(ie, 2);
  {
    var pt = (me) => {
      var Re = Cm();
      let Ve;
      var Ne = f(Re);
      Ts(Ne, { name: "out" }), L(() => {
        Ve = Ge(Re, 1, "out svelte-cmxzsd", null, Ve, { open: e(_e) }), ve(Re, "aria-expanded", e(_e));
      }), J("click", Re, Ie), b(me, Re);
    };
    G(De, (me) => {
      de() && !_() && me(pt);
    });
  }
  var yt = h(De, 2);
  {
    var He = (me) => {
      var Re = Nm();
      xt(Re, 21, () => e(ue), (Ve) => Ve.dimension + " " + Ve.value, (Ve, Ne) => {
        var ht = Lm(), Tt = f(ht), it = f(Tt);
        L(() => {
          ve(ht, "aria-label", `Remove ${e(Ne).title ?? ""}: ${e(Ne).label ?? ""}`), C(it, e(Ne).label);
        }), J("click", ht, () => ut(e(Ne))), b(Ve, ht);
      }), b(me, Re);
    };
    G(yt, (me) => {
      e(ue).length && !_() && me(He);
    });
  }
  Yn(Ae, (me) => g(ce, me), () => e(ce));
  var Oe = h(Ae, 2);
  let dt;
  var mt = f(Oe);
  {
    var St = (me) => {
      var Re = qm(), Ve = Ze(Re);
      gs(Ve, () => "close", () => "Stop selecting", () => () => N()(!1));
      var Ne = h(Ve, 2), ht = f(Ne);
      {
        var Tt = (ct) => {
          var Je = Dm(), Qe = Ze(Je), Pt = f(Qe), Kt = h(Qe, 2);
          {
            var Bt = (ln) => {
              var un = Im(), Zt = f(un);
              L((dn) => C(Zt, dn), [() => Xe(w().stacks, "stack")]), b(ln, un);
            };
            G(Kt, (ln) => {
              w().stacks && ln(Bt);
            });
          }
          L((ln) => C(Pt, ln), [() => Xe(w().photos, "photo")]), b(ct, Je);
        }, it = (ct) => {
          var Je = jm();
          b(ct, Je);
        };
        G(ht, (ct) => {
          w().photos ? ct(Tt) : ct(it, -1);
        });
      }
      var ot = h(Ne, 2);
      {
        var Et = (ct) => {
          var Je = Hm(), Qe = Ze(Je);
          {
            var Pt = (dn) => {
              a(dn, () => "who", () => "person", () => "Who is not in these photos");
            };
            G(Qe, (dn) => {
              V().all.length && dn(Pt);
            });
          }
          var Kt = h(Qe, 2), Bt = h(Kt, 2);
          {
            var ln = (dn) => {
              var Rn = Fm();
              L(() => Rn.disabled = ae()), J("click", Rn, () => X()()), b(dn, Rn);
            };
            G(Bt, (dn) => {
              X() && dn(ln);
            });
          }
          var un = h(Bt, 2);
          {
            var Zt = (dn) => {
              var Rn = Bm(), va = f(Rn);
              L(() => {
                Rn.disabled = ae(), C(va, ee() ? "Put back" : "Take out");
              }), J("click", Rn, () => j()()), b(dn, Rn);
            };
            G(un, (dn) => {
              j() && dn(Zt);
            });
          }
          J("click", Kt, () => H()()), b(ct, Je);
        };
        G(ot, (ct) => {
          w().photos && ct(Et);
        });
      }
      b(me, Re);
    }, _t = (me) => {
      var Re = Wm(), Ve = Ze(Re);
      gs(Ve, () => "close", () => "Back to all photos", () => () => S()());
      var Ne = h(Ve, 2);
      gs(Ne, () => "back", () => "Previous day", () => () => D()(_().previous), () => !_().previous);
      var ht = h(Ne, 2);
      gs(ht, () => "next", () => "Next day", () => () => D()(_().next), () => !_().next);
      var Tt = h(ht, 2);
      r(Tt), b(me, Re);
    }, Q = (me) => {
      var Re = Ym(), Ve = Ze(Re);
      a(Ve, () => "filters", () => "filter", () => "Filters", () => e(ue).length);
      var Ne = h(Ve, 2);
      a(Ne, () => "sort", () => "sort", () => "Sort");
      var ht = h(Ne, 2);
      {
        var Tt = (Et) => {
          a(Et, () => "mix", () => "mix", () => "Style");
        };
        G(ht, (Et) => {
          M() && Et(Tt);
        });
      }
      var it = h(ht, 2);
      r(it);
      var ot = h(it, 2);
      gs(ot, () => "select", () => "Select", () => () => N()(!0)), b(me, Re);
    };
    G(mt, (me) => {
      e(we) ? me(St) : _() ? me(_t, 1) : me(Q, -1);
    });
  }
  Tn(Oe, (me) => An?.(me));
  var ke = h(Oe, 2);
  {
    var Fe = (me) => {
      Xr(me, {
        label: "Filters",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = Km(), ht = Ze(Ne), Tt = h(f(ht), 2);
          {
            var it = (ct) => {
              var Je = Um(), Qe = Ze(Je), Pt = f(Qe), Kt = h(Qe, 2);
              L((Bt) => C(Pt, Bt), [
                () => e(Ke) === null ? "" : Xe(e(Ke), "photo")
              ]), J("click", Kt, () => F()()), b(ct, Je);
            };
            G(Tt, (ct) => {
              e(ue).length && ct(it);
            });
          }
          var ot = h(ht, 2), Et = f(ot);
          kd(Et, {
            get dimensions() {
              return e(be);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, et = (me) => {
      Xr(me, {
        label: "Sort",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = Zm(), ht = h(Ze(Ne), 2), Tt = f(ht);
          xt(Tt, 21, () => e(Me), (Je) => Je.name, (Je, Qe) => {
            var Pt = Gm();
            let Kt;
            var Bt = f(Pt), ln = f(Bt);
            L(() => {
              Kt = Ge(Pt, 1, "item svelte-cmxzsd", null, Kt, { on: e(Qe) === e(We) }), ve(Pt, "aria-checked", e(Qe) === e(We)), C(ln, e(Qe).name);
            }), J("click", Pt, () => e(Qe) !== e(We) && x()(e(Qe).ways[0].value)), b(Je, Pt);
          });
          var it = h(Tt, 2);
          {
            var ot = (Je) => {
              var Qe = Xm(), Pt = f(Qe);
              Mc(Pt, () => "Order", () => e(We).ways, l, x), b(Je, Qe);
            };
            G(it, (Je) => {
              e(We) && Je(ot);
            });
          }
          var Et = h(it, 2);
          {
            var ct = (Je) => {
              var Qe = Vm(), Pt = h(f(Qe), 2);
              Mc(Pt, () => "Dates", () => Mi, i, I), wa(3, Qe, () => gm, () => ({ duration: 200 })), b(Je, Qe);
            };
            G(Et, (Je) => {
              i() !== null && Je(ct);
            });
          }
          b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, bt = (me) => {
      Xr(me, {
        label: "Style",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = Jm(), ht = f(Ne);
          Ed(ht, {
            get groups() {
              return M();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return O();
            }
          }), b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, wt = (me) => {
      Xr(me, {
        label: "Stacks",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = Qm(), ht = f(Ne);
          {
            let Tt = /* @__PURE__ */ W(() => s()?.stacking), it = /* @__PURE__ */ W(() => !v() && c() !== null && c() === d());
            Td(ht, {
              get stacking() {
                return u();
              },
              get offered() {
                return e(Tt);
              },
              get selected() {
                return w();
              },
              get none() {
                return e(it);
              },
              get onstack() {
                return A();
              }
            });
          }
          b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, ft = (me) => {
      Xr(me, {
        label: "Keep on this phone",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = $m(), ht = h(Ze(Ne), 2);
          xm(ht, {
            get keeping() {
              return q();
            },
            get onkeep() {
              return Y();
            },
            get onlook() {
              return te();
            }
          }), b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (me) => {
      Xr(me, {
        label: "Who is not in these photos",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          Ad(Re, {
            get people() {
              return V().all;
            },
            get disabled() {
              return ae();
            },
            onnot: (Ne) => {
              g(U, ""), oe()(Ne);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Le = (me) => {
      Xr(me, {
        label: "Zoom",
        get from() {
          return e(pe);
        },
        slim: !0,
        children: (Re, Ve) => {
          Mm(Re, {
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
    G(ke, (me) => {
      e(U) === "filters" ? me(Fe) : e(U) === "sort" ? me(et, 1) : e(U) === "mix" && M() ? me(bt, 2) : e(U) === "stacks" ? me(wt, 3) : e(U) === "keep" && q() ? me(ft, 4) : e(U) === "who" && V().all.length ? me(Rt, 5) : e(U) === "zoom" && me(Le, 6);
    });
  }
  L(
    (me, Re) => {
      ve(Be, "aria-busy", v()), nt = Ge(Be, 1, "svelte-cmxzsd", null, nt, { loading: v() }), C(lt, me), C(le, Re), dt = Ge(Oe, 1, "glass pill svelte-cmxzsd", null, dt, { picking: e(we) });
    },
    [
      () => _() ? gr(_().day, "short") : e(Ke) === null ? "Photos" : Xe(e(Ke), "photo"),
      () => [
        _() ? e(Ke) !== null && Xe(e(Ke), "photo") : e(Ye),
        e($) > 0 && Xe(e($), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), b(n, xe), Dt();
}
jt(["click"]);
function n0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Ni = "index.json", a0 = /^pictures-(\d+|full)$/, Ii = () => navigator.storage.getDirectory();
async function r0() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Ii()).keys()
  ) {
    const a = a0.exec(t)?.[1];
    a && n.push(dv(a));
  }
  return n;
}
async function s0(n, { create: t = !1 } = {}) {
  const a = await (await Ii()).getDirectoryHandle(`pictures-${yi(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Ni)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const o0 = async (n) => (await Ii()).removeEntry(`pictures-${yi(n)}`, { recursive: !0 });
class Id extends Error {
}
async function Dd(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Id("could not be written", { cause: r });
  }
}
const l0 = Dd, Ec = (n, t) => Dd(n, Ni, JSON.stringify(t));
async function i0(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Ni && t.add(a);
  return t;
}
async function c0(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const jd = "photos.keep", Ml = "photos.keep.views", u0 = 4, d0 = 3e4, f0 = 5 * 6e4, h0 = 3e3, v0 = 3e7, Js = () => Math.max(0, Number(localStorage.getItem(jd)) || 0), g0 = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class Qs extends Error {
}
function p0({ onState: n, onSaid: t, views: a }) {
  const r = { level: Js(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, u = !1;
  const c = (S) => {
    Object.assign(r, S), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), p = () => navigator.serviceWorker.controller, v = () => p()?.postMessage({ kept: !0 });
  function _() {
    return new Promise((S) => {
      const { port1: N, port2: H } = new MessageChannel();
      N.onmessage = ({ data: X }) => S(X), p().postMessage({ ask: "check" }, [H]);
    });
  }
  async function k() {
    if (!p()) return;
    l = Date.now();
    const S = await _();
    if (t(S), !S.signedOut) {
      if (!S.offline) return m(S.mark);
      l = 0, Js() && r.state !== "kept" && c({ state: "offline" });
    }
  }
  async function w(S) {
    const N = await fetch("/api/pictures", { signal: S });
    if (!N.ok) throw new Error(`/api/pictures ${N.status}`);
    const H = gv(await N.json());
    return c({ offers: pv(H) }), H;
  }
  function m(S = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: N } = s;
    u = !1;
    const H = () => navigator.locks.request("keep", { signal: N }, () => x(N, S));
    return o = o.then(H).catch((X) => {
      if (N.aborted) return;
      const j = X instanceof Id;
      c({ state: j ? "full" : X instanceof Qs ? "wifi" : "offline" }), !j && !(X instanceof Qs) && (i = setTimeout(() => m(S), d0));
    }), o;
  }
  async function x(S, N) {
    if (S.aborted) return;
    const H = Js();
    c({ level: H });
    for (const Y of await r0()) Y > H && await o0(Y);
    if (v(), !H) return c({ state: "", done: 0, total: 0 });
    const X = await w(S), j = [];
    let ee = 0, V = 0;
    for (const { edge: Y, bytes: te, photos: U } of X) {
      if (Y > H || !U.length) continue;
      const { folder: pe, packs: Se } = await s0(Y, { create: !0 }), ce = await i0(pe), { good: fe, missing: _e } = vv(U, Se.filter(({ name: be }) => ce.has(be)));
      for (const { name: be } of fe) ce.delete(be);
      await c0(pe, ce), fe.length < Se.length && await Ec(pe, fe);
      const Ke = { folder: pe, packs: fe }, $ = te / U.length;
      V += te, ee += $ * (U.length - _e.length);
      for (const be of hv(_e, fv(Y))) j.push({ size: Ke, edge: Y, list: be, each: $ });
    }
    if (v(), S.aborted) return;
    const oe = V - ee, ae = new Set(j.map(({ size: Y }) => Y));
    let de = performance.now();
    if (c({ done: ee, total: V, state: j.length ? "working" : "kept" }), d()) {
      if (j.length) throw new Qs();
      u = A(N);
      return;
    }
    const q = oe > v0 ? await F() : null;
    try {
      await z(S, N);
      const Y = new AbortController(), te = AbortSignal.any([S, Y.signal]), U = async () => {
        for (let ce; !te.aborted && (ce = j.shift()); ) {
          if (d()) throw new Qs();
          if (Js() !== H) return void m();
          await O(ce, te), ee += ce.each * ce.list.length, te.aborted || c({ done: ee }), !(performance.now() - de < h0) && (de = performance.now(), await M(ce.size));
        }
      };
      let pe = null;
      const Se = (ce) => {
        pe ??= ce, Y.abort();
      };
      await Promise.all(Array.from({ length: u0 }, () => U().catch(Se)));
      for (const ce of ae) await M(ce).catch(() => {
      });
      if (pe) throw pe;
    } finally {
      q?.release().catch(() => {
      });
    }
    S.aborted || c({ state: "kept", done: V });
  }
  async function M({ folder: S, packs: N }) {
    await Ec(S, N), v();
  }
  let R = 0;
  async function O({ edge: S, size: N, list: H }, X) {
    const j = await fetch(`/many/${yi(S)}/${H.join(",")}`, { signal: X });
    if (!j.ok) throw new Error(`/many ${j.status}`);
    const ee = new Uint8Array(await j.arrayBuffer()), V = n0(ee);
    if (V.length !== H.length) throw new Error("/many was cut short");
    const oe = V.flatMap((de, q) => de ? [{ s: H[q], bytes: ee.subarray(...de) }] : []);
    if (!oe.length || X.aborted) return;
    const ae = `${Date.now().toString(36)}-${R++}`;
    await l0(N.folder, ae, new Blob(oe.map(({ bytes: de }) => de))), N.packs.push({ name: ae, ids: oe.map(({ s: de }) => de), sizes: oe.map(({ bytes: de }) => de.length) });
  }
  const I = (S) => `${S} ${JSON.stringify(a().map((N) => N(null)))}`, A = (S) => !!S && localStorage.getItem(Ml) !== I(S);
  async function z(S, N) {
    if (!A(N)) return;
    const H = I(N);
    for (const X of a())
      for (let j = null; ; ) {
        if (d()) throw new Qs();
        const ee = await fetch(X(j), { signal: S, priority: "low", headers: { [cv]: "1" } });
        if (!ee.ok) throw new Error(`the lists ${ee.status}`);
        if (j = (await ee.json()).next, !j) break;
      }
    localStorage.setItem(Ml, H);
  }
  async function F() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const D = () => {
    document.hidden || !navigator.onLine || (u || r.state === "offline" || r.state === "wifi" || Date.now() - l > f0) && k();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(S) {
      c({}), navigator.serviceWorker.addEventListener("message", ({ data: N }) => N.news ? k() : t(N)), document.addEventListener("visibilitychange", D), window.addEventListener("online", D), navigator.connection?.addEventListener?.("change", D), S && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, p() || await new Promise((N) => navigator.serviceWorker.addEventListener("controllerchange", N, { once: !0 })), await k();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : w().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(S) {
      return localStorage.setItem(jd, String(S)), localStorage.removeItem(Ml), S && navigator.storage?.persist?.(), c({ level: S, state: S ? "working" : "" }), p() && S ? k() : m();
    },
    /** After a sign-out that did not go through. */
    resume: k,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), Js() > 0 && !!p();
    }
  };
}
const m0 = [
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
], Tc = "That photo is no longer in the library.", Ac = "The file for that photo is not where it should be.", _0 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Tc,
  "/api/reveal 404": Tc,
  "/api/reveal 403": Ac,
  "/api/reveal 409": Ac
};
function b0(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = m0.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: _0[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function w0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function y0(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = w0 } = r, i = getComputedStyle(n), u = i.transform === "none" ? "" : i.transform, [c, d] = i.transformOrigin.split(" ").map(parseFloat);
  c /= n.clientWidth, d /= n.clientHeight;
  var p = x0(n), v = n.clientWidth / a.width / p, _ = n.clientHeight / a.height / p, k = t.left + t.width * c, w = t.top + t.height * d, m = a.left + a.width * c, x = a.top + a.height * d, M = (k - m) * v, R = (w - x) * _, O = t.width / a.width, I = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + R * R)) : o,
    easing: l,
    css: (A, z) => {
      var F = z * M, D = z * R, S = A + z * O, N = A + z * I;
      return `transform: ${u} translate(${F}px, ${D}px) scale(${S}, ${N});`;
    }
  };
}
function x0(n) {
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
const k0 = 0.92;
async function S0(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: u, value: c } = await i.read();
    if (u) break;
    o.push(c), l += c.length, t(s ? Math.min(1, l / s) * k0 : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const M0 = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, E0 = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, T0 = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var A0 = /* @__PURE__ */ Xn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), R0 = /* @__PURE__ */ Xn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), P0 = /* @__PURE__ */ Xn('<path d="M9 5.6v4M9 12.1v.1"></path>'), z0 = /* @__PURE__ */ E('<span class="n svelte-90l7ri"> </span>'), O0 = /* @__PURE__ */ E('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), C0 = /* @__PURE__ */ E('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function L0(n, t) {
  It(t, !0);
  let a = se(t, "state", 3, null), r = se(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = se(t, "pixels", 3, 0), o = se(t, "shown", 3, !1), l = se(t, "corner", 19, () => ({ x: 0, y: 0 })), i = se(t, "pinch", 3, 1);
  const u = 2 * Math.PI * 7, c = /* @__PURE__ */ W(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ W(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var p = C0();
  let v;
  var _ = f(p);
  let k;
  var w = f(_);
  {
    var m = (x) => {
      var M = O0(), R = Ze(M);
      let O;
      var I = h(f(R));
      {
        var A = (ee) => {
          var V = A0();
          ve(V, "stroke-dasharray", u);
          let oe;
          L(() => oe = Ut(V, "", oe, {
            "stroke-dashoffset": u * (1 - (e(c) ? 1 : r() ?? 0.25))
          })), b(ee, V);
        };
        G(I, (ee) => {
          a() !== "failed" && ee(A);
        });
      }
      var z = h(I);
      {
        var F = (ee) => {
          var V = R0();
          b(ee, V);
        };
        G(z, (ee) => {
          e(c) && ee(F);
        });
      }
      var D = h(z);
      {
        var S = (ee) => {
          var V = P0();
          b(ee, V);
        };
        G(D, (ee) => {
          a() === "failed" && ee(S);
        });
      }
      var N = h(R, 2), H = f(N), X = h(N, 2);
      {
        var j = (ee) => {
          var V = z0(), oe = f(V);
          L((ae) => C(oe, ae), [() => E0(s())]), b(ee, V);
        };
        G(X, (ee) => {
          a() === "full" && ee(j);
        });
      }
      L(() => {
        O = Ge(R, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), C(H, e(d));
      }), b(x, M);
    };
    G(w, (x) => {
      o() && x(m);
    });
  }
  Tn(_, (x) => An?.(x)), L(() => {
    v = Ut(p, "", v, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ge(_, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(c) });
  }), b(n, p), Dt();
}
function N0(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function I0(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function D0(n) {
  return { action: "remove", photos: [n.s] };
}
function j0(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function F0(n) {
  return n?.endsWith("-alone") ?? !1;
}
const B0 = 25;
function Rc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = dl(o) * a;
    s + On + l > t && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function Pc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(dl)));
  const o = (d) => {
    const p = Rc(n, t, d).length;
    return p * d + On * (p - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < B0 && r < s; d++) {
    const p = (r + s) / 2;
    o(p) ? r = p : s = p;
  }
  const l = Rc(n, t, r), i = (d) => d.reduce((p, v) => p + v, 0) + On * (d.length - 1), u = (t - Math.max(...l.map(i))) / 2, c = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let v = u;
    return d.map((_) => {
      const k = {
        x: Math.round(v),
        y: Math.round(c + p * (r + On)),
        w: Math.round(_),
        h: Math.round(r)
      };
      return v += _ + On, k;
    });
  });
}
function zc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function H0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Jr = { scale: 1, x: 0, y: 0 }, q0 = 8, W0 = 2, Y0 = 2e-3, U0 = 0.01, K0 = 33, G0 = (n, t, a) => Math.max(q0, W0 * t / (Math.max(n.w, n.h, 1) * a)), X0 = 2.5, V0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? K0 : 1) * (a && Math.abs(n) < 50 ? U0 : Y0));
function Oc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function so(n, t, a, r, s) {
  return n.scale <= 1 ? Jr : {
    scale: n.scale,
    x: Oc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Oc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Z0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, u = a.x - (r.x + r.w / 2), c = a.y - (r.y + r.h / 2);
  return so({ ...n, scale: l }, (u - n.x) * (1 - i), (c - n.y) * (1 - i), r, s);
}
const J0 = 8, Q0 = 300, $0 = 40, e_ = 60;
function t_({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, u = { x: 0, y: 0, at: 0 }, c = null;
  function d() {
    const [w, m] = [...s.values()];
    return m ? { x: (w.x + m.x) / 2, y: (w.y + m.y) / 2, gap: Math.max(1, Math.hypot(w.x - m.x, w.y - m.y)) } : w && { ...w, gap: 0 };
  }
  function p({ pointerId: w, clientX: m, clientY: x, timeStamp: M }) {
    s.set(w, { x: m, y: x }), i = s.size > 1, l = { x: m, y: x }, u = { x: 0, y: 0, at: M }, o = d();
  }
  function v({ pointerId: w, clientX: m, clientY: x, timeStamp: M }) {
    if (!s.has(w)) return;
    if (s.set(w, { x: m, y: x }), !i) {
      if (Math.hypot(m - l.x, x - l.y) < J0) return;
      i = !0, o = d(), u.at = M;
      return;
    }
    const R = d(), [O, I] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) n(R.gap / o.gap, o, O, I);
    else {
      const A = Math.max(1, M - u.at);
      u = { x: u.x * 0.3 + O / A * 0.7, y: u.y * 0.3 + I / A * 0.7, at: M }, t(O, I);
    }
    o = R;
  }
  function _({ pointerId: w, clientX: m, clientY: x, timeStamp: M }) {
    if (!s.delete(w)) return;
    if (o = d(), s.size) {
      u = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - u.at < e_ && (u.x || u.y) && a(u.x, u.y);
      return;
    }
    const R = c !== null && M - c.at < Q0 && Math.hypot(m - c.x, x - c.y) < $0;
    c = R ? null : { x: m, y: x, at: M }, r({ x: m, y: x }, R);
  }
  function k({ pointerId: w }) {
    s.delete(w), i = !0, o = d();
  }
  return { down: p, move: v, up: _, cancel: k, moved: () => i };
}
const El = (n) => {
  var t = n_();
  b(n, t);
};
var n_ = /* @__PURE__ */ Xn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), a_ = /* @__PURE__ */ E('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), r_ = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), s_ = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), o_ = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), l_ = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), i_ = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), c_ = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), u_ = /* @__PURE__ */ E("<div><!> <!></div>"), d_ = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), f_ = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), h_ = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), v_ = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), g_ = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), p_ = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), m_ = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function __(n, t) {
  It(t, !0);
  const a = (ne, ze = Xt, qe = Xt, Mt = Xt) => {
    var Nt = r_(), Yt = Ze(Nt), cn = h(Yt, 2);
    let In;
    var rr = h(cn, 2);
    {
      var Kr = (ca) => {
        var vn = a_();
        L(() => ve(vn, "src", e(Xe))), Ot("load", vn, (wn) => {
          const Dn = (
            /** @type {HTMLImageElement} */
            wn.currentTarget
          );
          Dn.classList.add("loaded"), g($, Math.max(Dn.naturalWidth, Dn.naturalHeight), !0), g(we, M0(Dn.naturalWidth, Dn.naturalHeight, ud));
        }), Ot("error", vn, Fe), b(ca, vn);
      };
      G(rr, (ca) => {
        ze().id === e(ue) && e(Xe) && e(rt) === e(ue) && ca(Kr);
      });
    }
    L(
      (ca, vn, wn) => {
        ve(Yt, "src", ca), ve(Yt, "decoding", yn && !Mt() ? "async" : "sync"), ve(cn, "src", vn), ve(cn, "decoding", e(q) >= 0 ? "sync" : "async"), In = Ge(cn, 1, "svelte-5g1i2z", null, In, wn);
      },
      [
        () => ys(ze().s),
        () => Ko(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(ee).has(ze().id) })
      ]
    ), Ot("load", cn, () => g(ee, new Set(e(ee)).add(ze().id), !0)), b(ne, Nt);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), u = se(t, "onsameday", 3, null), c = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), p = se(t, "fixing", 3, !1), v = se(t, "still", 3, !1), _ = se(t, "back", 3, !1), k = se(t, "forward", 3, !1), w = se(t, "onstep", 3, () => {
  }), m = se(t, "onreveal", 3, null), x = se(t, "ontakeout", 3, null), M = se(t, "seeingOut", 3, !1), R = se(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ Z(Ft(document.documentElement.clientWidth)), I = /* @__PURE__ */ Z(Ft(document.documentElement.clientHeight));
  const A = 84, z = 44, F = /* @__PURE__ */ W(() => e(O) < 640), D = /* @__PURE__ */ W(() => e(F) ? 64 : 28), S = /* @__PURE__ */ W(() => e(F) ? 12 : 72), N = /* @__PURE__ */ W(() => r().length > 1), H = /* @__PURE__ */ W(() => e(N) ? `${r().length} photos in this stack` : "One photo"), X = /* @__PURE__ */ W(() => r().findIndex((ne) => ne.id === s()));
  let j = /* @__PURE__ */ Z(null), ee = /* @__PURE__ */ Z(Ft(/* @__PURE__ */ new Set()));
  const V = /* @__PURE__ */ W(() => Math.max(0, e(O) - e(S) * 2)), oe = /* @__PURE__ */ W(() => Math.max(0, e(I) - e(D) - A)), ae = /* @__PURE__ */ W(() => Pc(r(), e(V), e(oe)));
  let de = /* @__PURE__ */ Z(null);
  const q = /* @__PURE__ */ W(() => H0(r(), e(de))), Y = /* @__PURE__ */ W(() => e(ae).map((ne, ze) => ze === e(q) ? Pc([r()[ze]], e(V), e(oe))[0] : ne)), te = /* @__PURE__ */ W(() => e(q) >= 0 ? `${e(q) + 1} of ${r().length}` : `${r().length} photos`), U = /* @__PURE__ */ W(() => r()[e(q) >= 0 ? e(q) : Math.max(0, e(X))]), pe = 200, Se = 500, ce = /* @__PURE__ */ W(() => e(N) ? e(q) : 0);
  let fe = /* @__PURE__ */ Z(Jr), _e = /* @__PURE__ */ Z(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ke = /* @__PURE__ */ Z(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), $ = /* @__PURE__ */ Z(
    0
    // the longer side of the photograph at its own size, once it is here
  ), be = /* @__PURE__ */ Z(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ue = /* @__PURE__ */ Z(null), we = /* @__PURE__ */ Z(
    { state: null }
    // what has become of that one, for `Detail`
  ), Xe = /* @__PURE__ */ Z(null), rt = /* @__PURE__ */ Z(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ee = /* @__PURE__ */ W(() => ({ w: e(O), h: e(I) })), Me = (ne) => ({
    ...e(Y)[ne],
    x: e(Y)[ne].x + e(S),
    y: e(Y)[ne].y + e(D)
  });
  function We(ne) {
    e(ce) < 0 || e(Zt) || (ne.preventDefault(), !e(be) && (it(), ln(), Ye(V0(ne), { x: ne.clientX, y: ne.clientY })));
  }
  function Ye(ne, ze) {
    const qe = Me(e(ce)), Mt = G0(qe, e(Oe) === e(ue) ? e($) : 0, devicePixelRatio);
    g(fe, Z0(e(fe), ne, ze, qe, e(Ee), Mt)), e(Oe) === e(ue) && e(we).state === "failed" && performance.now() - ke > _t && fi(Q);
  }
  const ut = 300, st = 300;
  let At = 1, Ie = null, $e = !1, ge = 0, xe = 0, Ae = 0, Be = !1, nt = !1, lt = /* @__PURE__ */ Z(
    !1
    // a double tap's change of size is seen to happen
  );
  const kt = t_({
    onpinch(ne, ze, qe, Mt) {
      if (e(Zt) || e(_e) > 1.01) return;
      if (e(ce) >= 0) {
        const cn = Me(e(ce)), In = Ie && {
          x: cn.x + cn.w / 2 + e(fe).x + Ie.x * cn.w * e(fe).scale,
          y: cn.y + cn.h / 2 + e(fe).y + Ie.y * cn.h * e(fe).scale
        };
        Ye(ne, In ?? ze), g(fe, so(e(fe), qe, Mt, cn, e(Ee)));
        return;
      }
      if (At *= ne, At < 1.06) return;
      const Nt = dt(ze), Yt = Me(Nt);
      Ie = {
        x: (ze.x - Yt.x) / Yt.w - 0.5,
        y: (ze.y - Yt.y) / Yt.h - 0.5
      }, ct(Nt, !1);
    },
    onpan(ne, ze) {
      e(ce) >= 0 && e(_e) <= 1.01 && g(fe, so(e(fe), ne, ze, Me(e(ce)), e(Ee)));
    },
    onthrow(ne, ze) {
      if (e(ce) < 0 || e(fe).scale <= 1 || Re()) return;
      let qe = performance.now();
      const Mt = (Nt) => {
        const Yt = Math.min(Math.max(Nt - qe, 0), 32);
        if (qe = Nt, Ae = 0, e(ce) < 0 || e(Zt)) return;
        const cn = e(fe);
        if (g(fe, so(e(fe), ne * Yt, ze * Yt, Me(e(ce)), e(Ee))), Yt && e(
          fe
          // at its edge
        ).x === cn.x && e(fe).y === cn.y) return;
        const In = Math.exp(-Yt / st);
        [ne, ze] = [ne * In, ze * In], Math.hypot(ne, ze) > 0.03 && (Ae = requestAnimationFrame(Mt));
      };
      Ae = requestAnimationFrame(Mt);
    },
    ontap(ne, ze) {
      if ($e) return hn();
      !ze || e(ce) < 0 || e(Zt) || e(_e) > 1.01 || (ge = performance.now() + ut, it(), g(lt, !Re()), e(fe).scale > 1 ? g(fe, Jr) : Ye(X0, ne));
    }
  });
  function le() {
    cancelAnimationFrame(Ae), Ae = 0, clearTimeout(xe);
  }
  function ie(ne) {
    ne.target.closest(".lane, .actions, .tools") || (Be = Ae !== 0, le(), g(lt, !1), At = 1, Ie = null, $e = !ne.target.closest(".frame"), kt.down(ne));
  }
  function Ce(ne) {
    if (ne.pointerType !== "touch") return He();
    kt.up(ne), (kt.moved() || Be) && (ge = performance.now() + ut);
  }
  function De(ne, ze) {
    performance.now() < ge || (ne !== e(q) ? ct(ne, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(xe), xe = setTimeout(() => e(q) >= 0 && !e(Zt) && Je(), ut)) : Je());
  }
  function pt(ne) {
    e(fe).scale <= 1 || g(be, { x: ne.clientX, y: ne.clientY, gone: !1 }, !0);
  }
  function yt(ne) {
    if (!e(be)) return;
    const [ze, qe] = [ne.clientX - e(be).x, ne.clientY - e(be).y];
    !e(be).gone && Math.hypot(ze, qe) < 4 || (g(fe, so(e(fe), ze, qe, Me(e(ce)), e(Ee))), g(be, { x: ne.clientX, y: ne.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(be)?.gone) {
      const ne = (ze) => ze.stopPropagation();
      window.addEventListener("click", ne, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ne, { capture: !0 }));
    }
    g(be, null);
  }
  const Oe = /* @__PURE__ */ W(() => r()[e(ce)]?.id);
  zt(() => {
    e(Oe), g(fe, Jr), g(be, null), g(lt, !1), le(), gn(() => e(we).state) === "loading" && g(ue, null);
  });
  function dt({ x: ne, y: ze }) {
    const qe = (Mt) => {
      const Nt = Me(Mt);
      return Math.hypot(Nt.x + Nt.w / 2 - ne, Nt.y + Nt.h / 2 - ze);
    };
    return r().reduce((Mt, Nt, Yt) => qe(Yt) < qe(Mt) ? Yt : Mt, 0);
  }
  const mt = () => !yn || T0(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), St = /* @__PURE__ */ W(() => {
    const ne = e(fe).scale * e(_e);
    if (e(Zt) || ne <= 1.01 && (e(ce) < 0 || !mt())) return null;
    const { x: ze, y: qe } = e(Ke), Mt = window.visualViewport, Nt = e(ce) < 0 ? dt({ x: ze + Mt.width / 2, y: qe + Mt.height / 2 }) : e(ce);
    return e(Y)[Nt] && _v(Math.max(e(Y)[Nt].w, e(Y)[Nt].h) * devicePixelRatio * ne) ? r()[Nt].id : null;
  });
  zt(() => {
    const ne = e(St) ?? (e(ce) >= 0 && !e(Zt) && mt() ? e(Oe) : null);
    if (!ne) return;
    const ze = setTimeout(() => g(ue, ne, !0), e(St) ? pe : Se);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(St) && g(rt, e(St), !0);
  });
  const _t = 1e3;
  let Q = /* @__PURE__ */ Z(0), ke = 0;
  function Fe() {
    ke = performance.now(), g(we, { state: "failed" });
  }
  zt(() => {
    e(Q);
    const ne = e(ue), ze = gn(() => r().find((Nt) => Nt.id === ne)?.s);
    if (g($, 0), g(we, { state: null }), !ze) return;
    const qe = new AbortController();
    let Mt = null;
    return g(we, { state: "loading", share: null }), S0(bv(ze), (Nt) => !qe.signal.aborted && g(we, { state: "loading", share: Nt }), qe.signal).then((Nt) => {
      qe.signal.aborted || (Nt ? g(Xe, Mt = URL.createObjectURL(Nt), !0) : g(we, { state: "most" }));
    }).catch(() => qe.signal.aborted || Fe()), () => {
      qe.abort(), g(Xe, null), Mt && URL.revokeObjectURL(Mt);
    };
  }), mn(() => {
    const ne = window.visualViewport, ze = () => {
      e(_e) !== ne.scale && ln(), g(_e, ne.scale, !0), g(Ke, { x: ne.offsetLeft, y: ne.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ne.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ne.removeEventListener(qe, ze);
    };
  });
  function et(ne, ze, qe) {
    const Mt = ne.id === s() || qe === e(q) ? o() : l().get(ne.id);
    return Mt ? zc(
      {
        x: Mt.left - e(S),
        y: Mt.top - e(wt) - e(D),
        w: Mt.width,
        h: Mt.height
      },
      ze
    ) : null;
  }
  let bt = window.scrollY, wt = /* @__PURE__ */ Z(0);
  zt(() => {
    o(), bt = window.scrollY;
  });
  let ft = /* @__PURE__ */ Z(null);
  const Rt = /* @__PURE__ */ W(() => e(U)?.id);
  zt(() => {
    const ne = e(Rt);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Mt = await i()(ne);
        ze && g(ft, Mt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Le = 220, me = 110, Re = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ve = /* @__PURE__ */ Z(null), Ne = null, ht = 0;
  const Tt = (ne) => e(j)?.querySelectorAll(".frame")[ne];
  function it() {
    Ne?.cancel(), Ne = null, g(Ve, null);
  }
  async function ot(ne, ze) {
    const qe = e(j).querySelector(".frames").getBoundingClientRect(), Mt = Tt(ne).getBoundingClientRect();
    if (it(), g(de, ze, !0), Re() || (g(Ve, r()[ne].id, !0), await Cr(), !e(
      j
      // closed meanwhile
    ))) return;
    const Nt = {
      x: Mt.left - qe.left,
      y: Mt.top - qe.top,
      w: Mt.width,
      h: Mt.height
    }, Yt = Tt(ne)?.animate({ transform: [zc(Nt, e(Y)[ne]) ?? "none", "none"] }, {
      duration: Le,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Yt) return it();
    Ne = Yt, Yt.onfinish = () => Ne === Yt && it();
  }
  let Et = !1;
  function ct(ne, ze) {
    e(Zt) || (Et = ze, ot(ne, { id: r()[ne].id, at: ne }), e(j).focus({ preventScroll: !0 }));
  }
  async function Je() {
    const ne = e(q);
    g(fe, Jr), await ot(ne, null), Et && e(j) && Tt(ne)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Qe(ne) {
    const ze = e(q) + ne;
    ze < 0 || ze >= r().length || (it(), g(de, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(q), r().length < 2 && g(de, null), Cr().then(() => {
      document.activeElement === document.body && e(j)?.focus({ preventScroll: !0 });
    });
  });
  const Pt = 1600;
  let Kt = /* @__PURE__ */ Z(!1), Bt = 0;
  function ln() {
    g(Kt, !1), clearTimeout(Bt), Bt = setTimeout(() => g(Kt, !0), Pt);
  }
  const un = 220;
  let Zt = /* @__PURE__ */ Z(!1), dn = 0;
  const Rn = 2400, va = /* @__PURE__ */ W(() => e(we).state !== null && e(we).state !== "loading");
  let sa = /* @__PURE__ */ Z(!1);
  zt(() => {
    if (!e(va)) return;
    g(sa, !0);
    const ne = setTimeout(() => g(sa, !1), Rn);
    return () => {
      clearTimeout(ne), g(sa, !1);
    };
  });
  const xn = /* @__PURE__ */ W(() => e(we).state !== null && e(fe).scale * e(_e) > 1.01 && !e(Zt) && (e(ce) < 0 || e(Oe) === e(ue)) && (!e(va) || e(sa) || !e(Kt)));
  function hn() {
    e(Zt) || (it(), g(fe, Jr), g(wt, window.scrollY - bt), g(Zt, !0), dn = setTimeout(R(), un));
  }
  function Pn(ne, ze = !1) {
    if (e(Zt)) return;
    if (e(q) < 0) {
      w()(ne, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - ht < me || (ht = qe, Qe(ne));
  }
  function Ba(ne) {
    const ze = [...e(j).querySelectorAll("button:not(:disabled)")].filter((Nt) => Nt.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Mt = qe >= 0 || document.activeElement === e(j);
    (ne.shiftKey ? qe > 0 : Mt && qe < ze.length - 1) || (ne.preventDefault(), ze.at(ne.shiftKey ? -1 : 0)?.focus());
  }
  function sn(ne) {
    if (!(ne.altKey || ne.ctrlKey || ne.metaKey)) {
      if (ne.key === "Tab") {
        Ba(ne);
        return;
      }
      if (ne.key === "Escape") {
        e(fe).scale > 1 ? g(fe, Jr) : e(q) >= 0 && !e(Zt) ? Je() : hn();
        return;
      }
      if ((ne.key === "Enter" || ne.key === " ") && ne.target === e(j)) {
        if (ne.preventDefault(), ne.repeat || !e(N)) return;
        e(q) >= 0 ? Je() : ct(Math.max(0, e(X)), !1);
        return;
      }
      ne.key !== "ArrowLeft" && ne.key !== "ArrowRight" || (ne.preventDefault(), Pn(ne.key === "ArrowLeft" ? -1 : 1, ne.repeat));
    }
  }
  function Vt(ne) {
    if (!(ne.button !== 0 || !e(j).contains(ne.target))) {
      if (nt = ne.pointerType === "touch", nt) return ie(ne);
      ne.target.closest(".frame.near") && pt(ne), ne.target.closest(".frame, .lane, .actions") || hn();
    }
  }
  mn(() => ho(hn)), zt(() => e(q) >= 0 ? ho(() => !e(Zt) && Je()) : void 0), mn(() => (e(j)?.focus(), ln(), () => {
    Ne?.cancel(), le(), clearTimeout(Bt), clearTimeout(dn);
  }));
  var Jt = m_();
  Ot("keydown", pn, sn), Ot("pointerdown", pn, Vt), Ot("pointermove", pn, (ne) => (ln(), ne.pointerType === "touch" ? kt.move(ne) : yt(ne))), Ot("pointerup", pn, Ce), Ot("pointercancel", pn, (ne) => (kt.cancel(ne), He()));
  let Qn, $n;
  var _n = f(Jt);
  let oa, tr;
  xt(_n, 31, r, (ne) => ne.id, (ne, ze, qe) => {
    var Mt = u_();
    let Nt, Yt;
    var cn = f(Mt);
    {
      var In = (vn) => {
        var wn = s_(), Dn = f(wn);
        a(Dn, () => e(ze), () => e(Y)[e(qe)], () => e(qe) === e(X)), L(() => ve(wn, "aria-label", e(qe) === e(q) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(X) ? ", the cover" : ""}`)), J("click", wn, (sr) => De(e(qe), sr)), b(vn, wn);
      }, rr = (vn) => {
        var wn = o_(), Dn = f(wn);
        a(Dn, () => e(ze), () => e(Y)[e(qe)], () => !0), b(vn, wn);
      };
      G(cn, (vn) => {
        e(N) ? vn(In) : vn(rr, -1);
      });
    }
    var Kr = h(cn, 2);
    {
      var ca = (vn) => {
        var wn = c_();
        let Dn;
        var sr = f(wn);
        {
          var Gr = (xa) => {
            var y = l_(), T = f(y);
            El(T), b(xa, y);
          }, qs = (xa) => {
            var y = i_(), T = f(y);
            El(T), J("click", y, () => d()("cover", e(ze))), b(xa, y);
          };
          G(sr, (xa) => {
            e(qe) === e(X) ? xa(Gr) : xa(qs, -1);
          });
        }
        var Sr = h(sr, 2);
        L(() => Dn = Ge(wn, 1, "tools svelte-5g1i2z", null, Dn, {
          small: e(Y)[e(qe)].w < 264,
          tiny: e(Y)[e(qe)].w < 130
        })), J("click", Sr, () => d()("remove", e(ze))), b(vn, wn);
      };
      G(Kr, (vn) => {
        e(N) && c() && vn(ca);
      });
    }
    L(
      (vn, wn) => {
        Nt = Ge(Mt, 1, "frame svelte-5g1i2z", null, Nt, vn), Yt = Ut(Mt, "", Yt, wn);
      },
      [
        () => ({
          cover: e(qe) === e(X),
          large: e(qe) === e(q),
          top: e(ze).id === e(Ve),
          near: e(qe) === e(ce) && e(fe).scale > 1,
          eased: e(qe) === e(ce) && e(lt),
          held: e(qe) === e(ce) && e(be) !== null,
          flies: e(qe) === e(X) || l().has(e(ze).id) || e(Zt) && e(qe) === e(q)
        }),
        () => ({
          left: `${e(Y)[e(qe)].x ?? ""}px`,
          top: `${e(Y)[e(qe)].y ?? ""}px`,
          width: `${e(Y)[e(qe)].w ?? ""}px`,
          height: `${e(Y)[e(qe)].h ?? ""}px`,
          "--flight": et(e(ze), e(Y)[e(qe)], e(qe)),
          scale: e(qe) === e(ce) && e(fe).scale > 1 ? e(fe).scale : null,
          translate: e(qe) === e(ce) && e(fe).scale > 1 ? `${e(fe).x}px ${e(fe).y}px` : null
        })
      ]
    ), Eh(Mt, () => y0, () => ({ duration: e(q) >= 0 || Re() ? 0 : 220 })), b(ne, Mt);
  });
  var Un = h(_n, 2);
  let je;
  var ga = f(Un);
  {
    var Ir = (ne) => {
      var ze = d_(), qe = f(ze);
      L(() => C(qe, e(te))), b(ne, ze);
    };
    G(ga, (ne) => {
      e(N) && ne(Ir);
    });
  }
  var Dr = h(ga, 2), yr = f(Dr), la = h(Dr, 2);
  {
    var jr = (ne) => {
      var ze = f_(), qe = Ze(ze);
      let Mt;
      var Nt = f(qe);
      El(Nt);
      var Yt = h(Nt, 1, !0), cn = h(qe, 2), In = f(cn);
      L(() => {
        Mt = Ge(qe, 1, "crown svelte-5g1i2z", null, Mt, { on: e(q) === e(X) }), ve(qe, "aria-disabled", e(q) === e(X)), C(Yt, e(q) === e(X) ? "Cover" : "Make cover"), C(In, e(F) ? "Take out" : "Take out of stack");
      }), J("click", qe, () => e(q) !== e(X) && d()("cover", e(U))), J("click", cn, () => d()("remove", e(U))), b(ne, ze);
    }, xr = (ne) => {
      var ze = h_(), qe = h(f(ze)), Mt = f(qe);
      L(
        (Nt) => {
          ze.disabled = !e(ft)?.day, C(Mt, Nt);
        },
        [() => e(ft)?.day ? gt(e(ft).count) : ""]
      ), J("click", ze, () => u()(s())), b(ne, ze);
    };
    G(la, (ne) => {
      e(q) >= 0 && c() ? ne(jr) : u() && ne(xr, 1);
    });
  }
  var nr = h(la, 2);
  {
    var fs = (ne) => {
      var ze = v_();
      L(() => ve(ze, "title", e(N) && e(q) < 0 ? "Show the cover in its folder" : null)), J("click", ze, () => m()(e(U))), b(ne, ze);
    };
    G(nr, (ne) => {
      m() && !(e(F) && e(q) >= 0) && ne(fs);
    });
  }
  var Fr = h(nr, 2);
  {
    var Br = (ne) => {
      var ze = g_(), qe = f(ze);
      L(() => C(qe, M() ? "Put back" : "Take out")), J("click", ze, () => x()(e(U))), b(ne, ze);
    };
    G(Fr, (ne) => {
      x() && (!e(N) || e(q) >= 0) && ne(Br);
    });
  }
  var ar = h(Fr, 2);
  {
    var Hr = (ne) => {
      var ze = p_(), qe = f(ze);
      L(() => C(qe, e(N) ? "Reset stack" : "Put back in stack")), J("click", ze, () => d()("reset")), b(ne, ze);
    }, Hs = /* @__PURE__ */ W(() => e(q) < 0 && c() && (e(N) || F0(c())));
    G(ar, (ne) => {
      e(Hs) && ne(Hr);
    });
  }
  Tn(Un, (ne) => An?.(ne));
  var qr = h(Un, 2);
  L0(qr, Fh(() => e(we), {
    get shown() {
      return e(xn);
    },
    get corner() {
      return e(Ke);
    },
    get pinch() {
      return e(_e);
    }
  }));
  var Ha = h(qr, 2);
  let ya, Wr;
  var ia = f(Ha);
  Tn(ia, (ne) => An?.(ne));
  var kr = h(Ha, 2);
  let Yr, Ur;
  var Qt = f(kr);
  Tn(Qt, (ne) => An?.(ne));
  var Oa = h(kr, 2);
  let Vn;
  var qa = f(Oa);
  Tn(qa, (ne) => An?.(ne)), Yn(Jt, (ne) => g(j, ne), () => e(j)), L(
    (ne) => {
      Qn = Ge(Jt, 1, "glass pane svelte-5g1i2z", null, Qn, {
        resting: e(Kt),
        leaving: e(Zt),
        still: v(),
        fixing: p()
      }), ve(Jt, "aria-label", e(H)), $n = Ut(Jt, "", $n, {
        "--leave": "220ms",
        "touch-action": e(_e) > 1.01 ? "auto" : "none"
      }), oa = Ge(_n, 1, "frames svelte-5g1i2z", null, oa, { one: e(q) >= 0, moving: e(Ve) !== null }), tr = Ut(_n, "", tr, { inset: `${e(D) ?? ""}px ${e(S) ?? ""}px 84px` }), je = Ge(Un, 1, "glass actions svelte-5g1i2z", null, je, { narrow: e(F) }), C(yr, ne), ya = Ge(Ha, 1, "lane svelte-5g1i2z", null, ya, { narrow: e(F) }), Wr = Ut(Ha, "", Wr, {
        width: "44px",
        left: `${(e(F) ? e(S) : (e(S) - z) / 2) ?? ""}px`
      }), ve(ia, "title", `${e(q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(ia, "aria-label", e(q) >= 0 ? "Previous in this stack" : "Previous"), ia.disabled = e(q) >= 0 ? e(q) === 0 : !_(), Yr = Ge(kr, 1, "lane svelte-5g1i2z", null, Yr, { narrow: e(F) }), Ur = Ut(kr, "", Ur, {
        width: "44px",
        right: `${(e(F) ? e(S) : (e(S) - z) / 2) ?? ""}px`
      }), ve(Qt, "title", `${e(q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(Qt, "aria-label", e(q) >= 0 ? "Next in this stack" : "Next"), Qt.disabled = e(q) >= 0 ? e(q) === r().length - 1 : !k(), Vn = Ut(Oa, "", Vn, {
        width: "44px",
        right: `${(e(F) ? e(S) : (e(S) - z) / 2) ?? ""}px`
      }), ve(qa, "title", e(q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(ft)?.day ? gr(e(ft).day, e(F) ? "short" : "long") : ""
    ]
  ), Ot("wheel", Jt, We), J("click", ia, () => Pn(-1)), J("click", Qt, () => Pn(1)), J("click", qa, hn), Lr(Jt, "clientWidth", (ne) => g(O, ne)), Lr(Jt, "clientHeight", (ne) => g(I, ne)), b(n, Jt), Dt();
}
jt(["click"]);
var b_ = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), w_ = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), y_ = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), x_ = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function k_(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z(!1), s = /* @__PURE__ */ Z(null);
  async function o() {
    g(r, !0), g(s, null);
    try {
      g(a, await Ht.probe(), !0);
    } catch (v) {
      g(s, String(v), !0);
    } finally {
      g(r, !1);
    }
  }
  var l = x_(), i = f(l), u = f(i), c = h(i, 2);
  {
    var d = (v) => {
      var _ = b_(), k = f(_);
      L(() => C(k, e(s))), b(v, _);
    }, p = (v) => {
      var _ = Zn(), k = Ze(_);
      {
        var w = (x) => {
          var M = w_(), R = f(M);
          L(
            (O) => C(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), b(x, M);
        }, m = (x) => {
          var M = y_(), R = f(M), O = f(R), I = h(R, 2), A = f(I);
          L(
            (z) => {
              C(O, z), C(A, e(a).command);
            },
            [() => gt(e(a).worklist)]
          ), b(x, M);
        };
        G(k, (x) => {
          e(a).worklist === 0 ? x(w) : x(m, -1);
        });
      }
      b(v, _);
    };
    G(c, (v) => {
      e(s) ? v(d) : e(a) && v(p, 1);
    });
  }
  L(() => {
    i.disabled = e(r), C(u, e(r) ? "Checking…" : "Check for unmeasured files");
  }), J("click", i, o), b(n, l), Dt();
}
jt(["click"]);
var S_ = /* @__PURE__ */ E("<button> </button>"), M_ = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), E_ = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), T_ = /* @__PURE__ */ Xn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), A_ = /* @__PURE__ */ Xn('<path d="m4 4 8 8M12 4l-8 8"></path>'), R_ = /* @__PURE__ */ Xn('<circle cx="8" cy="8"></circle>'), P_ = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), z_ = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), O_ = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), C_ = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function L_(n, t) {
  It(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(!1), o = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null);
  const u = /* @__PURE__ */ W(() => e(r)?.state === "running"), c = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((U) => U.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const U = await Ht.rebuildStatus();
      g(r, U, !0), g(o, null), U.state === "done" && U.started_at !== e(i) && (g(i, U.started_at, !0), t.oncomplete?.());
    } catch (U) {
      g(o, String(U), !0);
    }
  }
  mn(() => {
    p();
  }), zt(() => {
    if (!e(u)) return;
    const U = setInterval(p, 700);
    return () => clearInterval(U);
  });
  async function v() {
    g(s, !0), g(o, null);
    try {
      g(r, await Ht.rebuild(), !0);
    } catch (U) {
      g(o, String(U), !0);
    }
  }
  var _ = C_(), k = Ze(_), w = f(k), m = f(w), x = h(w, 2);
  {
    var M = (U) => {
      var pe = S_();
      let Se;
      var ce = f(pe);
      L(() => {
        Se = Ge(pe, 1, "link svelte-1xjbga", null, Se, { bad: e(r).state === "failed" }), C(ce, e(u) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), J("click", pe, () => g(s, !0)), b(U, pe);
    };
    G(x, (U) => {
      e(r) && e(r).state !== "idle" && U(M);
    });
  }
  var R = h(k, 2), O = f(R), I = f(O), A = f(I), z = h(I, 2);
  {
    var F = (U) => {
      var pe = M_(), Se = f(pe);
      L(() => C(Se, e(o))), b(U, pe);
    };
    G(z, (U) => {
      e(o) && U(F);
    });
  }
  var D = h(z, 2), S = f(D);
  {
    var N = (U) => {
      var pe = fn();
      L(() => C(pe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), b(U, pe);
    }, H = (U) => {
      var pe = fn("The grid now matches your rules.");
      b(U, pe);
    }, X = (U) => {
      var pe = fn("This can take a few minutes. You can close this and it carries on.");
      b(U, pe);
    };
    G(S, (U) => {
      e(r)?.state === "failed" ? U(N) : e(r)?.state === "done" ? U(H, 1) : e(u) && U(X, 2);
    });
  }
  var j = h(D, 2);
  {
    var ee = (U) => {
      var pe = E_(), Se = f(pe);
      L(() => C(Se, e(r).error)), b(U, pe);
    };
    G(j, (U) => {
      e(r)?.state === "failed" && U(ee);
    });
  }
  var V = h(j, 2);
  xt(V, 21, () => e(r)?.steps ?? [], Na, (U, pe) => {
    var Se = z_(), ce = f(Se), fe = f(ce), _e = f(fe);
    {
      var Ke = (ut) => {
        var st = T_();
        b(ut, st);
      }, $ = (ut) => {
        var st = A_();
        b(ut, st);
      }, be = (ut) => {
        var st = R_();
        L(() => ve(st, "r", e(pe).state === "running" ? 4 : 2)), b(ut, st);
      };
      G(_e, (ut) => {
        e(pe).state === "done" ? ut(Ke) : e(pe).state === "failed" ? ut($, 1) : ut(be, -1);
      });
    }
    var ue = h(ce, 2), we = f(ue), Xe = h(we), rt = f(Xe), Ee = h(ue, 2), Me = f(Ee), We = h(Ee, 2);
    {
      var Ye = (ut) => {
        var st = P_(), At = h(f(st), 2), Ie = f(At);
        L(
          ($e) => {
            st.open = e(pe).state === "failed", C(Ie, $e);
          },
          [() => e(pe).log.join(`
`)]
        ), b(ut, st);
      };
      G(We, (ut) => {
        e(pe).log.length && ut(Ye);
      });
    }
    L(() => {
      Ge(Se, 1, ol(e(pe).state), "svelte-1xjbga"), C(we, a[e(pe).name] ?? e(pe).name), C(rt, `, ${e(pe).state ?? ""}`), C(Me, e(pe).seconds === null ? "" : e(pe).seconds + " s");
    }), b(U, Se);
  });
  var oe = h(V, 2);
  {
    var ae = (U) => {
      var pe = O_(), Se = h(f(pe), 6), ce = f(Se);
      L(() => C(ce, `python -m photolib.restore_state ${e(c) ?? ""}`)), b(U, pe);
    };
    G(oe, (U) => {
      e(c) && U(ae);
    });
  }
  var de = h(oe, 2), q = f(de), Y = f(q), te = h(q, 2);
  rl(te, !0), Yn(R, (U) => g(l, U), () => e(l)), L(() => {
    w.disabled = e(u), C(m, e(u) ? "Applying…" : "Apply to grid"), C(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), C(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), J("click", w, v), Ot("close", R, () => g(s, !1)), J("click", R, (U) => U.target === e(l) && g(s, !1)), J("click", te, () => g(s, !1)), b(n, _), Dt();
}
jt(["click"]);
var N_ = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Cc = /* @__PURE__ */ E("<option> </option>"), I_ = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), D_ = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function j_(n, t) {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), _ = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(_) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, I = Jn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const A = `${gt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${I})`;
    return O > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function w(O, I) {
    const A = { ...a(), [O]: I };
    if (O === "column") {
      const z = i[I] ?? ["="];
      z.includes(A.op) || (A.op = z[0]), A.value = d.has(I) ? 0 : "";
    }
    O === "op" && I === "is null" && (A.value = null), O === "value" && d.has(A.column) && (A.value = Number(I) || 0), t.onedit(A);
  }
  var m = Zn(), x = Ze(m);
  {
    var M = (O) => {
      var I = N_(), A = f(I), z = f(A), F = h(A, 2);
      L((D) => C(z, `Showing ${D ?? ""}.`), [() => Vo(a()).toLowerCase()]), J("click", F, function(...D) {
        t.onclear?.apply(this, D);
      }), b(O, I);
    }, R = (O) => {
      var I = D_(), A = f(I), z = f(A), F = f(z);
      F.value = F.__value = "exclude";
      var D = h(F);
      D.value = D.__value = "include";
      var S;
      Eo(z);
      var N = h(z, 2);
      xt(N, 21, () => l, Na, ($, be) => {
        var ue = Cc(), we = f(ue), Xe = {};
        L(() => {
          C(we, u[e(be)]), Xe !== (Xe = e(be)) && (ue.value = (ue.__value = e(be)) ?? "");
        }), b($, ue);
      });
      var H;
      Eo(N);
      var X = h(N, 2);
      xt(X, 21, () => e(p), Na, ($, be) => {
        var ue = Cc(), we = f(ue), Xe = {};
        L(() => {
          C(we, c[e(be)]), Xe !== (Xe = e(be)) && (ue.value = (ue.__value = e(be)) ?? "");
        }), b($, ue);
      });
      var j;
      Eo(X);
      var ee = h(X, 2);
      {
        var V = ($) => {
          var be = I_();
          L(() => fr(be, a().value ?? "")), J("input", be, (ue) => w("value", ue.currentTarget.value)), b($, be);
        };
        G(ee, ($) => {
          e(v) && $(V);
        });
      }
      var oe = h(ee, 2), ae = f(oe);
      ae.value = ae.__value = "end";
      var de = h(ae);
      de.value = de.__value = "0";
      var q;
      Eo(oe);
      var Y = h(A, 2), te = f(Y), U = f(te), pe = f(U), Se = h(U, 2), ce = f(Se), fe = h(te, 2), _e = f(fe), Ke = h(fe, 2);
      L(
        ($, be, ue) => {
          S !== (S = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", no(z, a().decision ?? "exclude")), H !== (H = a().column) && (N.value = (N.__value = a().column) ?? "", no(N, a().column)), j !== (j = a().op) && (X.value = (X.__value = a().op) ?? "", no(X, a().op)), q !== (q = $) && (oe.value = (oe.__value = $) ?? "", no(oe, $)), C(pe, e(k)), ve(Se, "title", be), C(ce, ue), fe.disabled = r(), C(_e, r() ? "Saving…" : e(_) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Rp(a()),
          () => Vo(a())
        ]
      ), J("change", z, ($) => w("decision", $.currentTarget.value)), J("change", N, ($) => w("column", $.currentTarget.value)), J("change", X, ($) => w("op", $.currentTarget.value)), J("change", oe, ($) => w("at", $.currentTarget.value)), J("click", fe, function(...$) {
        t.onconfirm?.apply(this, $);
      }), J("click", Ke, function(...$) {
        t.onclear?.apply(this, $);
      }), b(O, I);
    };
    G(x, (O) => {
      a() && t.screen.rule === !1 ? O(M) : a() && O(R, 1);
    });
  }
  b(n, m), Dt();
}
jt(["click", "change", "input"]);
var F_ = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), B_ = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), H_ = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), q_ = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function W_(n, t) {
  It(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = q_(), l = f(o), i = h(f(l));
  {
    var u = (w) => {
      var m = F_(), x = f(m);
      L(() => C(x, a().length)), b(w, m);
    };
    G(i, (w) => {
      a().length && w(u);
    });
  }
  var c = h(l, 2), d = f(c), p = h(c, 2), v = f(p);
  xt(v, 19, a, (w) => w.id, (w, m, x) => {
    var M = B_(), R = f(M), O = f(R), I = h(R, 2), A = f(I), z = h(I, 2);
    let F;
    var D = f(z), S = h(z, 2), N = f(S), H = h(S, 2), X = f(H), j = h(X, 2), ee = h(j, 2);
    L(
      (V, oe, ae) => {
        C(O, e(x) + 1), ve(I, "title", e(m).predicate), C(A, V), F = Ge(z, 1, "dec svelte-aof9c2", null, F, { exclude: e(m).decision === "exclude" }), C(D, e(m).decision === "exclude" ? "Exclude" : "Keep"), C(N, `${oe ?? ""} files · ${ae ?? ""}`), X.disabled = s() || e(x) === 0, ve(X, "aria-label", `Move rule ${e(x) + 1} up`), j.disabled = s() || e(x) === a().length - 1, ve(j, "aria-label", `Move rule ${e(x) + 1} down`), ee.disabled = s(), ve(ee, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => Vo(e(m).term),
        () => gt(e(m).paths),
        () => Jn(e(m).bytes)
      ]
    ), J("click", X, () => t.onmove(e(m), e(x) - 1)), J("click", j, () => t.onmove(e(m), e(x) + 1)), J("click", ee, () => t.ondelete(e(m))), b(w, M);
  });
  var _ = h(v, 2);
  {
    var k = (w) => {
      var m = H_(), x = h(f(m), 6), M = f(x);
      L((R, O) => C(M, `${R ?? ""} files · ${O ?? ""}`), [
        () => gt(r().paths),
        () => Jn(r().bytes)
      ]), b(w, m);
    };
    G(_, (w) => {
      r() && w(k);
    });
  }
  L(() => C(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), b(n, o), Dt();
}
jt(["click"]);
function Qo(n) {
  return n.k ?? n.s;
}
function ps(n) {
  const t = n.m ?? [n];
  return {
    key: Qo(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function Y_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || U_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function U_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Lc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Tl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function K_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function G_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Fd(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Fd(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function X_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return G_(n) + `
` + a;
}
function V_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const u = (c) => qn(n[c.from]) !== qn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, d, p, v, _ = null, k = !1, w = Bs) {
      (!(d === r && p === s && _ === o && k === l && w === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = d, s = p, o = _, l = k, i = w), n = c, !(r <= 0) && (a = Do(t, n, a, r, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(c) {
      const d = Kn(t, c, c);
      if (!d) return;
      const p = t[d[0]];
      return u(p) ? null : Nr(n, p.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((c) => !u(c)).flatMap(
      (c) => (c.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Bd(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const d = Kn(t, c, c);
      if (!d) return -1;
      const p = t[d[0]];
      return (p.top < c ? t[d[0] + 1] ?? p : p).from;
    },
    step: (c, d, p, v) => Z_({ rows: t, items: n, width: r, look: s }, c, d, p, v)
  };
}
function Bd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function Z_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const u = n[n.length - 1].to - 1, c = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: u }[o];
  if (c !== void 0) return { at: Math.max(0, Math.min(u, c)), goal: null };
  const d = Bd(n, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, m(n[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, m(n[d].top + l));
  else return null;
  const v = pr(n[d], t, a, r)[s - n[d].from], _ = i ?? v.x + v.w / 2;
  if (p < 0 || p >= n.length) return { at: s, goal: _ };
  const k = (x) => Math.max(x.x - _, _ - x.x - x.w, 0);
  return { at: pr(n[p], t, a, r).reduce(
    (x, M) => k(M) < k(x) ? M : x
  ).index, goal: _ };
  function m(x) {
    return Kn(n, x, x)[0];
  }
}
function J_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: w, top: m }, x) => {
    if (!w) return;
    const M = w.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: w, top: m, end: Math.max(m, Math.min(t, n[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let u = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), c = Math.min(36, Math.floor((a - 12 * u) / i));
  const d = c >= 14;
  d || (u = 14, c = Math.min(36, a / i));
  const p = d ? s.find((w) => w.year === r) ?? s[0] : null, v = i * c + (d ? 12 * u : 0) - Math.max(0, c - u);
  let _ = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((w) => {
    const m = { year: w.year, y: _, tall: c + (w === p ? 12 * u : 0), slots: Array(12).fill(null) }, x = w === p ? u : Math.max(0, c - u) / 12;
    for (const M of w.held) {
      const R = Number(M.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      m.slots[O] = { ...M, y: _ + u + O * x, tall: x };
    }
    return _ += m.tall, m;
  }), pitch: u, named: d, newest: l };
}
function Al({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var Q_ = /* @__PURE__ */ E("<b> </b>"), $_ = /* @__PURE__ */ E("<div><span> </span> <!></div>"), eb = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function tb(n, t) {
  It(t, !0);
  let a = se(t, "months", 19, () => []), r = se(t, "hidden", 3, !1);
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
  ), u = /* @__PURE__ */ Z(!1), c = /* @__PURE__ */ Z(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Z(
    null
    // the year that is open
  );
  const p = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ W(() => J_(a(), e(p), e(l), e(d))), _ = /* @__PURE__ */ W(() => e(v).rungs), k = /* @__PURE__ */ W(() => e(i) === null || !e(_).length ? null : Al(e(v), e(i))), w = /* @__PURE__ */ W(() => {
    const N = Array.from({ length: 12 }, (H, X) => Vv(`2001-${String(X + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? N.reverse() : N;
  });
  zt(() => {
    const N = e(o)?.slice(0, 4);
    if (e(u) || !N) return;
    const H = setTimeout(() => g(d, N, !0), s);
    return () => clearTimeout(H);
  });
  let m = null;
  zt(() => {
    r() || !a().length || (m = null, gn(M));
  });
  function x({ day: N, top: H }) {
    window.scrollTo(0, H), m = { day: N, y: window.scrollY }, M();
  }
  function M() {
    m?.y !== window.scrollY && (m = null);
    const N = m ? m.day : t.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== e(o)?.slice(0, 7) && g(o, N, !0), e(o) && g(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const R = (N) => Math.max(0, Math.min(e(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function O(N) {
    N.button !== 0 || !e(_).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), g(u, !0), g(i, R(N), !0), x(Al(e(v), e(i))));
  }
  function I(N) {
    const H = e(i);
    g(i, R(N), !0), e(u) && e(i) !== H && x(Al(e(v), e(i)));
  }
  function A(N) {
    g(u, !1), g(i, null), N.pointerType !== "mouse" && g(c, !1);
  }
  function z() {
    e(u) || (g(c, !1), g(i, null));
  }
  var F = eb();
  let D, S;
  xt(F, 21, () => a().length > 1 ? e(_) : [], (N) => N.year, (N, H) => {
    const X = /* @__PURE__ */ W(() => e(o)?.startsWith(e(H).year));
    var j = $_();
    let ee, V;
    var oe = f(j);
    let ae;
    var de = f(oe), q = h(oe, 2);
    xt(q, 17, () => e(H).slots, Na, (Y, te, U) => {
      var pe = Q_();
      let Se;
      Ut(pe, "", {}, { "--slot": U + 1 });
      var ce = f(pe);
      L(
        (fe) => {
          Se = Ge(pe, 1, "svelte-13u5rpl", null, Se, fe), C(ce, e(te) ? e(w)[U] : "");
        },
        [
          () => ({
            none: !e(te),
            here: e(X) && e(te)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(te) && e(te).day === e(k)?.day
          })
        ]
      ), b(Y, pe);
    }), L(
      (Y, te) => {
        ee = Ge(j, 1, "rung svelte-13u5rpl", null, ee, { open: e(v).named && e(H).year === e(d) }), V = Ut(j, "", V, { "--y": `${e(H).y ?? ""}px` }), ae = Ge(oe, 1, "svelte-13u5rpl", null, ae, Y), C(de, te);
      },
      [
        () => ({
          here: e(X),
          aim: e(k)?.day.startsWith(e(H).year)
        }),
        () => e(H).year.slice(2)
      ]
    ), b(N, j);
  }), L(() => {
    D = Ge(F, 1, "edge svelte-13u5rpl", null, D, { using: e(c) }), ve(F, "hidden", r()), S = Ut(F, "", S, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), Ot("pointerenter", F, () => g(c, !0)), J("pointerdown", F, O), J("pointermove", F, I), J("pointerup", F, A), Ot("pointercancel", F, A), Ot("pointerleave", F, z), Lr(F, "clientHeight", (N) => g(l, N)), b(n, F), Dt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const ts = 640, nb = ts * ts / 2, ir = 32, Nc = 24, Ic = 8, ab = 3, rb = 15e3, sb = 2, ob = 4, lb = 80;
function ib(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), c = [], d = [];
  let p = [], v = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), w = 0, m = 0, x = 0, M = 0, R = !1, O = !1;
  function I(H) {
    if (!O) {
      p = H.slice(0, ir * (R ? s.length : Nc)), v = new Set(p);
      for (let X = p.length - 1; X >= 0; X--) {
        const j = o.get(p[X]);
        j !== void 0 && (o.delete(p[X]), o.set(p[X], j));
      }
      A();
    }
  }
  function A() {
    const H = performance.now();
    for (; !O && x < ab && c.length < Ic * 2; ) {
      const X = [];
      for (const j of p)
        if (!(o.has(j) || i.has(j) || H - (u.get(j) ?? -1 / 0) < rb) && X.push(j) === Ic)
          break;
      if (!X.length) return;
      for (const j of X) i.add(j);
      z(X);
    }
  }
  async function z(H) {
    x++;
    try {
      const X = await fetch("/g?l=" + H.join("."));
      if (!X.ok) throw new Error(String(X.status));
      const j = new Uint8Array(await X.arrayBuffer());
      let ee = H.length;
      H.forEach((V, oe) => {
        if (j[oe] !== 1) {
          u.set(V, performance.now()), i.delete(V);
          return;
        }
        c.push({ hash: V, data: j.subarray(ee, ee += nb) });
      });
    } catch {
      for (const X of H)
        u.set(X, performance.now()), i.delete(X);
    }
    x--, !O && (c.length && !M && (M = requestAnimationFrame(S)), A());
  }
  function F() {
    for (; !R; ) D();
    if (l.length) return l.pop();
    for (const [H, X] of o)
      if (!(v.has(H) || _.has(H)))
        return o.delete(H), X;
    return null;
  }
  function D() {
    const H = n.createTexture();
    if (n.bindTexture(r, H), n.texStorage3D(r, 1, t, ts, ts, ir), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(H), R = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const X = s.push(H) * ir - ir;
    for (let j = ir - 1; j >= 0; j--) l.push(X + j);
    R = s.length === Nc;
  }
  function S() {
    if (M = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const H = performance.now() + 2;
    for (; c.length && d.length < ob && performance.now() < H; ) {
      for (let X = 0; X < sb && c.length; ) {
        const { hash: j, data: ee } = c.shift();
        if (i.delete(j), !v.has(j)) continue;
        const V = F();
        if (V === null) {
          u.set(j, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(V / ir)]), n.compressedTexSubImage3D(r, 0, 0, 0, V % ir, ts, ts, 1, t, ee), o.set(j, V), k.add(j), X++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    c.length && (M = requestAnimationFrame(S)), k.size && !m && (m = setTimeout(N, Math.max(0, w + lb - performance.now()))), A();
  }
  function N() {
    m = 0, w = performance.now();
    const H = k;
    k = /* @__PURE__ */ new Set(), a(H);
  }
  return {
    SIDE: ts,
    want: I,
    /** Where a photograph's is, or null. */
    find(H) {
      const X = o.get(H);
      return X === void 0 ? null : { texture: s[Math.floor(X / ir)], layer: X % ir };
    },
    /** These stay where they are until something else is pinned. */
    pin(H) {
      _ = H;
    },
    stop() {
      O = !0, cancelAnimationFrame(M), clearTimeout(m), c.length = 0, o.clear();
    }
  };
}
const Tr = 256, Dc = Tr * Tr / 2, cb = 0.9, ms = 256, ub = 128, db = 64, jc = 2, fb = 2, hb = 5e3, vb = 8, gb = 16, pb = 4, mb = 5, Fc = 1, Bc = [4, 4, 4, 4, 3, 2], Rl = 21, Di = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, _b = 12, bb = `#version 300 es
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
}`, wb = `#version 300 es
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
function ai(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Hc(n, t, { x: a, y: r, w: s, h: o }) {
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
const ri = (n) => n > Tr * cb;
function yb(n, t, a, r, s) {
  const o = s ? a - t * (1 + Fc) : t * Fc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function xb(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, bb], [n.FRAGMENT_SHADER, wb]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function kb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? xb(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, u = r.getParameter(r.MAX_TEXTURE_SIZE), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), v = [];
  let _ = 0, k = !1, w = !1;
  r.useProgram(o);
  const m = (Ie) => r.getUniformLocation(o, Ie), x = m("size"), M = m("from"), R = m("to"), O = m("turn"), I = m("spread"), A = m("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of Bc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const F = ib(r, l, (Ie) => {
    for (const $e of Ie) _e.has($e) && ($ = !0);
    $ && t.arrived();
  }), D = [];
  let S = 0, N = !1, H = 0, X = 0;
  function j() {
    for (; !w && !k && !N && S < jc && S + D.length < jc + fb; ) {
      const Ie = t.next(db);
      if (!Ie.length) break;
      for (const $e of Ie) d.add($e);
      V(Ie);
    }
    w || S || D.length || (p.size && !k && !X && H < vb && (X = setTimeout(ee, hb * 2 ** Math.min(H++, 4))), t.idle());
  }
  function ee() {
    clearTimeout(X), X = 0, N = !1;
    for (const Ie of p) d.delete(Ie);
    p.clear(), j();
  }
  async function V(Ie) {
    S++;
    try {
      const $e = await fetch("/g?s=" + Ie.join("."));
      if (!$e.ok) throw new Error(String($e.status));
      const ge = new Uint8Array(await $e.arrayBuffer()), xe = Ie.filter((Ae, Be) => ge[Be] === 1);
      xe.length && (D.push({ hashes: xe, data: ge.subarray(Ie.length) }), H = 0), Ie.forEach((Ae, Be) => ge[Be] === 1 || p.add(Ae));
    } catch {
      for (const $e of Ie) p.add($e);
      N = !0;
    }
    S--, !w && (D.length && de(), j());
  }
  const oe = [];
  let ae = 0;
  function de() {
    !ae && !w && (ae = requestAnimationFrame(q));
  }
  function q() {
    if (ae = 0, w) return;
    for (; oe.length && r.getSyncParameter(oe[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(oe.shift());
    const Ie = performance.now() + 2;
    let $e = !1;
    for (; D.length && !k && oe.length < pb && performance.now() < Ie; ) {
      const ge = D[0], xe = _ % ms;
      if (xe === 0 && !Y()) break;
      const Ae = Math.min(gb, ge.hashes.length, ms - xe);
      r.bindTexture(i, v[Math.floor(_ / ms)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        Tr,
        Tr,
        Ae,
        l,
        ge.data.subarray(0, Ae * Dc)
      );
      for (const Be of ge.hashes.splice(0, Ae))
        c.set(Be, _++), fe.has(Be) && ($ = !0);
      ge.data = ge.data.subarray(Ae * Dc), ge.hashes.length || D.shift(), oe.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), $e = !0;
    }
    k && (D.length = 0), $e && t.arrived(), D.length && de(), j();
  }
  function Y() {
    if (v.length >= ub)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Tr, Tr, ms), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ie), !0);
  }
  let te = 0, U = 0, pe = 0, Se = 0, ce = !0;
  const fe = /* @__PURE__ */ new Set(), _e = /* @__PURE__ */ new Set();
  let Ke = /* @__PURE__ */ new Set(), $ = !1, be = "";
  function ue() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === be && !ce) return !1;
    be = Ie;
    const { rim: $e, ink: ge, drops: xe, shine: Ae, dim: Be } = Di[be];
    return r.uniform1f(m("px"), Se), r.uniform4fv(m("rim"), $e), r.uniform3fv(m("shadow"), ge), r.uniform3fv(m("drops"), xe), r.uniform1f(m("shine"), Ae), r.uniform1f(m("dim"), Be), !0;
  }
  function we(Ie, $e, ge) {
    $e === U && Ie === pe && ge === Se || (U = $e, pe = Ie, Se = ge, a.width = Math.round(Ie * ge), a.height = Math.round($e * ge), a.style.width = Ie + "px", a.style.height = $e + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), ce = !0);
  }
  function Xe({ rows: Ie, items: $e, width: ge, look: xe, top: Ae, upward: Be, vh: nt, whole: lt, between: kt }) {
    if (w || ge <= 0) return;
    const le = window.devicePixelRatio || 1, ie = Math.min(nt * mb, Math.ceil(lt), Math.floor(u / le));
    if (a.hidden = ie <= 0, a.hidden) return;
    we(ge, ie, le), ue() && (ce = !0);
    const Ce = yb(Ae, nt, U, lt, Be), De = Ae - te < nt * (Be ? 2 : 0.25) && te > 0 || te + U - Ae - nt < nt * (Be ? 0.25 : 2) && te + U < lt;
    if (!ce && (!De || Ce === te)) return;
    ce = !1, te = Ce, a.style.transform = "translateY(" + te + "px)";
    const pt = [], yt = kt(te, te + U);
    for (let Oe = yt ? yt[0] : 0; yt && Oe <= yt[1]; Oe++) {
      const { top: dt, height: mt } = Ie[Oe];
      for (const { index: St, x: _t, w: Q, dy: ke } of pr(Ie[Oe], $e, ge, xe)) {
        const Fe = { x: _t, y: dt + ke, w: Q, h: mt - ke };
        pt.push({ index: St, a: Fe, b: Fe, fade: 0 });
      }
    }
    const He = rt(pt, $e, xe, te, te);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Ee(He);
  }
  function rt(Ie, $e, ge, xe, Ae) {
    const Be = Se;
    fe.clear(), _e.clear(), Ke = /* @__PURE__ */ new Set(), $ = !1;
    const nt = [[], []];
    let lt = 0;
    const kt = (De, pt, yt, He, Oe, dt, mt) => {
      let St = c.get(De.s);
      St === void 0 && (fe.add(De.s), St = c.get(pt.s), De = pt);
      let _t = St === void 0 ? null : v[Math.floor(St / ms)], Q = St === void 0 ? -1 : St % ms;
      const ke = ri(Math.max(He.w, He.h, Oe.w, Oe.h) * Be);
      if (dt <= 0 && (ke || St === void 0)) {
        const Le = F.find(De.s);
        Le && ({ texture: _t, layer: Q } = Le), ke && (Le ? Ke : _e).add(De.s);
      }
      const [Fe, et] = ai(De, He.w, He.h), [bt, wt] = He === Oe ? [Fe, et] : ai(De, Oe.w, Oe.h), ft = nt[mt ? 0 : 1][Math.max(0, dt)] ??= /* @__PURE__ */ new Map();
      let Rt = ft.get(_t);
      Rt || ft.set(_t, Rt = []), Rt.push(
        He.x * Be,
        (He.y - xe) * Be,
        He.w * Be,
        He.h * Be,
        Oe.x * Be,
        (Oe.y - Ae) * Be,
        Oe.w * Be,
        Oe.h * Be,
        Fe,
        et,
        bt,
        wt,
        Q,
        (dt < 0 ? 3 : 5) * Be,
        dt,
        mt,
        yt[0],
        yt[1],
        yt[2],
        Math.min(He.shown ?? He.h, He.h) * Be,
        Math.min(Oe.shown ?? Oe.h, Oe.h) * Be
      ), lt++;
    };
    for (const { index: De, a: pt, b: yt, fade: He } of Ie) {
      const Oe = $e[De], dt = c.has(Oe.s) ? [0, 0, 0] : t.colour(Oe);
      if (!dt) {
        fe.add(Oe.s);
        continue;
      }
      const mt = ro(ge, Oe);
      if (kt(Oe, Oe, dt, pt, yt, mt.length ? 0 : -1, He), !mt.length) continue;
      const St = Hc(ge, mt.length, pt), _t = pt === yt ? St : Hc(ge, mt.length, yt);
      mt.forEach((Q, ke) => kt(Q, Oe, dt, St[ke], _t[ke], ke + 1, He));
    }
    for (const De of nt) De.reverse();
    const le = new Float32Array(lt * Rl);
    let ie = 0;
    for (const De of nt.flat())
      for (const pt of De?.values() ?? [])
        le.set(pt, ie), ie += pt.length;
    const Ce = nt.map(
      (De) => De.filter(Boolean).map(
        (pt) => [...pt].map(([yt, He]) => ({ texture: yt, floats: He.length }))
      )
    );
    return { data: le, passes: Ce };
  }
  function Ee({ passes: Ie }) {
    let $e = 0;
    for (const ge of Ie)
      for (const xe of ge) {
        ge.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, _b * Se), Me($e, xe.reduce((Ae, { floats: Be }) => Ae + Be, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Ae, floats: Be } of xe)
          r.bindTexture(i, Ae), r.uniform1f(A, v.includes(Ae) ? Tr : F.SIDE), Me($e, Be), $e += Be;
      }
  }
  function Me(Ie, $e) {
    let ge = Ie * 4;
    Bc.forEach((xe, Ae) => {
      r.vertexAttribPointer(Ae, xe, r.FLOAT, !1, Rl * 4, ge), ge += xe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, $e / Rl);
  }
  const We = r.createBuffer();
  let Ye = null;
  function ut(Ie, $e, ge, { width: xe, top: Ae, vh: Be }) {
    if (w) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, we(xe, Math.max(U, Be), nt), (Ae < te || Ae + Be > te + U) && (te = Ae < te ? Ae : Ae + Be - U, a.style.transform = "translateY(" + te + "px)"), ue(), ce = !0, r.bindBuffer(r.ARRAY_BUFFER, We), (Ye?.near !== Ie.near || $) && (Ye = { near: Ie.near, set: rt(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ye.set.data, r.STATIC_DRAW), F.pin(Ke)), r.uniform1f(M, ($e[0] + Ae - te) * nt), r.uniform1f(R, ($e[1] + Ae - te) * nt), r.uniform1f(O, ge), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((te + U - Ae - Be) * nt), a.width, Math.ceil(Be * nt) + 1), Ee(Ye.set), r.disable(r.SCISSOR_TEST);
  }
  function st() {
    Ye = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(O, 0), ce = !0;
  }
  function At() {
    w = !0, clearTimeout(X), cancelAnimationFrame(ae), D.length = 0, c.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    w || (At(), t.lost());
  }), n.prepend(a), {
    paint: Xe,
    glide: ut,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: st,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => c.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Ke.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      H = 0, N ? ee() : j();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ce = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return $ && (ce = !0), $;
    },
    destroy() {
      At(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const zn = 8, Qr = 18, Er = 5, $o = 24, Sb = 3, Mb = 380, qc = 50, Eb = 16, Hd = (n, t, a) => n + (t - n) * a;
function Pl(n, t, a, r, s = () => 0) {
  return Oi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const u = Hd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: u + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const As = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Wc = /* @__PURE__ */ new Map();
function Tb(n, t) {
  const a = `${n} ${t}`;
  let r = Wc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Di[n];
  r = document.createElement("canvas"), r.width = Math.round(($o * 2 + 1) * t), r.height = Math.round((zn * 2 + Qr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const u = (c) => {
    i.beginPath(), i.roundRect(zn - c, zn - c, $o * 2 + 1 - (zn - c) * 2, 200, Er + c);
  };
  u(0), i.fillStyle = As(o);
  for (const [c, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = As(o, p), i.shadowOffsetY = c * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", u(1), i.fillStyle = As(s, s[3]), i.fill(), Wc.set(a, r), r;
}
function Ab({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, u = !1;
  const c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let v = 0;
  function _(A) {
    A && c.add(A), v ||= requestAnimationFrame((z) => {
      v = 0;
      for (const S of d) S.draw(z);
      const F = performance.now() + Sb, D = [...c].map((S) => ({ one: S, near: a(S.el) }));
      D.sort((S, N) => Number(N.near) - Number(S.near));
      for (const { one: S, near: N } of D) {
        if (!N && performance.now() > F) break;
        c.delete(S), S.draw(z);
      }
      (c.size || d.size) && _();
    });
  }
  function k(A, z) {
    s.set(A, z), s.size > r && s.delete(s.keys().next().value);
  }
  function w(A) {
    const z = o.get(A);
    o.delete(A);
    for (const F of z ?? []) F.came(A);
  }
  function m() {
    if (i || u || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return u = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [z, F] of A)
        F ? k(z, F) : o.has(z) && x(z), s.has(z) && w(z);
    }, i.onerror = () => {
      u = !0, i = null;
      for (const A of [...o.keys()])
        x(A), s.has(A) && w(A);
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
    const F = (D) => {
      l.get(A) === z && (l.delete(A), D && k(A, z), w(A));
    };
    z.decode().then(() => F(!0), () => F(!1));
  }
  function M(A) {
    const z = s.get(A);
    return z ? (s.delete(A), s.set(A, z), !0) : !1;
  }
  function R(A, z, F = null) {
    let D = A.filter((N) => !M(N));
    const S = D.length && F ? m() : null;
    S || D.forEach(x), D = D.filter((N) => !s.has(N));
    for (const N of D)
      o.has(N) || o.set(N, /* @__PURE__ */ new Set()), o.get(N).add(z);
    return S && S.postMessage({ need: D, list: F() }), D;
  }
  function O(A, z) {
    const F = o.get(A);
    F?.delete(z), !(!F || F.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function I() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const z = A.getContext("2d", { willReadFrequently: !0 }), F = /* @__PURE__ */ new Set();
    let D = null, S = !1, N = 0, H = 0, X = [], j = [];
    const ee = { el: A, came: V, draw: oe };
    function V(q) {
      F.delete(q), F.size || _(ee);
    }
    function oe(q, Y = !1) {
      if (!D) return;
      const { frames: te, w: U, h: pe, look: Se, tint: ce } = D;
      let fe = !1;
      j = te.map((Me, We) => {
        const Ye = Math.min(1, Math.max(0, (q - H - qc - (We + 1) * Eb) / Mb));
        return fe ||= Ye < 1 && X[We] !== N, Hd(X[We] ?? 0, N, 1 - (1 - Ye) ** 3);
      }), fe ? d.add(ee) : d.delete(ee);
      const _e = window.devicePixelRatio || 1, Ke = Pl(Se, te.length, U, pe, () => 1), $ = Math.ceil(zn - Ke[Ke.length - 1].y), be = Math.round((U + zn * 2) * _e), ue = Math.round(($ + Qr) * _e);
      (A.width !== be || A.height !== ue) && (A.width = be, A.height = ue, A.style.width = U + zn * 2 + "px", A.style.height = $ + Qr + "px", A.style.top = -$ + "px", A.style.left = -zn + "px");
      const we = document.documentElement.dataset.theme === "light" ? "light" : "dark", Xe = S ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, be, ue), z.setTransform(_e, 0, 0, _e, zn * _e, $ * _e);
      const rt = Pl(Se, te.length, U, pe, (Me) => j[Me]);
      for (let Me = rt.length - 1; Me >= 0; Me--)
        ae(rt[Me], te[Me], ce, Me + 1, we, _e, Xe, Y);
      if (Y) return;
      const Ee = z.createLinearGradient(0, Er - 1, 0, Qr);
      Ee.addColorStop(0, "rgb(0 0 0 / 0)"), Ee.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ee, z.fillRect(-zn, Er - 1, U + zn * 2, Qr), z.globalCompositeOperation = "source-over";
    }
    function ae({ x: q, y: Y, w: te, h: U }, pe, Se, ce, fe, _e, Ke, $) {
      const { shine: be, dim: ue, rim: we } = Di[fe];
      if ($) {
        const ut = (st, At) => {
          z.beginPath(), z.roundRect(q - st, Y - st, te + st * 2, Qr - Y + Er * 2, Er + st), z.fillStyle = At, z.fill();
        };
        ut(1, As(we, we[3])), ut(0, As(Se.map((st) => st * (1 - ue * ce))));
        return;
      }
      const Xe = Tb(fe, _e), rt = Math.min($o, te / 2 + zn) * _e, Ee = Math.min(U, Qr - Y), Me = (ut, st, At, Ie, $e) => z.drawImage(Xe, ut, 0, st, $e * _e, At, Y - zn, Ie, $e);
      Me(0, rt, q - zn, rt / _e, zn + Ee), Me($o * _e, _e, q - zn + rt / _e, te + zn * 2 - rt * 2 / _e, zn + 1), Me(Xe.width - rt, rt, q + te + zn - rt / _e, rt / _e, zn + Ee);
      const We = (ut = 0) => z.roundRect(q, Y + ut, te, Ee + Er, [Er, Er, 0, 0]);
      z.save(), z.beginPath(), We(), z.fillStyle = As(Se), z.fill(), z.clip();
      const Ye = s.get(pe.s);
      if (Ye) {
        const [ut, st] = ai({ w: Ye.width, h: Ye.height }, te, U), [At, Ie] = [Ye.width * ut, Ye.height * st], [$e, ge] = [(Ye.width - At) / 2, (Ye.height - Ie) / 2];
        z.drawImage(Ye, $e, ge, At, Ie * Ee / U, q, Y, te, Ee);
      }
      z.globalAlpha = Ke ? 0.5 : ue * ce, z.fillStyle = Ke || "#000", z.fillRect(q, Y, te, Ee), be && (z.beginPath(), We(), We(1), z.globalAlpha = be, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function de() {
      for (const q of F) O(q, ee);
      F.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(q, Y, te, U, pe, Se = null) {
        de(), D = { frames: q, w: Y, h: te, look: U, tint: pe ?? [0.12, 0.12, 0.14] }, A.hidden = !1, p.add(ee), [N, H, X] = [0, 0, q.map(() => 0)];
        for (const ce of R(q.map(({ s: fe }) => fe), ee, Se)) F.add(ce);
        oe(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(q, Y) {
        D && (Object.assign(D, { w: q, h: Y }), oe(performance.now()));
      },
      hide() {
        D && (de(), D = null, S = !1, A.hidden = !0, p.delete(ee), c.delete(ee), d.delete(ee));
      },
      /** Pointed at, or not any more. */
      open(q) {
        !D || N === Number(q) || ([X, N, H] = [j, Number(q), performance.now()], q || (H -= qc), d.add(ee), _(ee));
      },
      /** Selected, or not any more. */
      wash(q) {
        S !== q && (S = q, D && _(ee));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!D) return /* @__PURE__ */ new Map();
        const q = Pl(D.look, D.frames.length, D.w, D.h, (Y) => j[Y]);
        return new Map(D.frames.map(({ id: Y }, te) => [Y, q[te]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, z = !1) {
      if (!A.length && !i) return;
      const D = A.flatMap((S) => S.close ? S.list : []).slice(0, r / 2).reverse().filter((S) => !M(S)).reverse();
      m()?.postMessage({ lists: A.map(({ list: S }) => S), needs: D, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((z) => {
        const F = /* @__PURE__ */ new Set(), D = {
          came(S) {
            F.delete(S), F.size || z();
          }
        };
        for (const S of R(A, D)) F.add(S);
        F.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of p) _(A);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const Rb = 1.35, Pb = 1.55, zb = 1.1, Ob = 25, Cb = 15;
function Lb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Ob : Cb, l = r / 1e3, i = Math.log(n / a), u = (t + o * i) * l, c = Math.exp(-o * l), d = (i + u) * c, p = (t - o * u) * c;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: p };
}
function Yc(n, t, a = null) {
  const r = t > n, s = (i, u) => r ? i / u : u / i, o = Ci.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Pb : Rb));
  return a ? l.find((i) => s(a(i), a(n)) >= zb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Uc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Nb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Ib({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Db(n, t, a, r) {
  const s = (w, m) => {
    const x = w.rows[m];
    return pr(x, w.items, w.width, w.look).map(({ index: M, x: R, w: O, dy: I }) => ({
      index: M,
      x: R,
      y: x.top + I,
      w: O,
      h: x.height - I,
      top: x.top
    }));
  }, o = Kn(n.rows, ...a), l = Kn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), u = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: c, ofB: d } = Fb(n.rows, t.rows, i, u, n.middle, a[1] - a[0]), p = [], v = ({ x: w, w: m }) => w + m <= 0 || w >= n.width, _ = (w, [m, x]) => w.top + w.height >= m && w.top <= x;
  for (const [w, m] of c) {
    if (!_(n.rows[w], a) && !_(t.rows[m], r)) continue;
    const x = s(n, w), M = s(t, m), R = Math.max(x[0].index, M[0].index), O = Math.min(x[x.length - 1].index, M[M.length - 1].index), I = (A, z) => A[z - A[0].index];
    for (const A of x) {
      const { index: z } = A, F = z >= R && z <= O, D = z < R ? R : O, S = F ? I(M, z) : Kc(A, I(x, D), I(M, D));
      p.push({ index: z, a: A, b: S, only: F ? 0 : -1, fade: F || v(S) ? 0 : -1 });
    }
    for (const A of M) {
      const { index: z } = A;
      if (z >= R && z <= O) continue;
      const F = z < R ? R : O, D = Kc(A, I(M, F), I(x, F));
      p.push({ index: z, a: D, b: A, only: 1, fade: v(D) ? 0 : 1 });
    }
  }
  const k = (w, m, x, M, R) => {
    const [O, I] = el(w.rows, i, u);
    for (let A = O; A <= I; A++) {
      if (M.has(A) || !_(w.rows[A], x)) continue;
      const z = Bb(w, m, M, A);
      for (const F of s(w, A)) {
        const D = z(F);
        p.push({ index: F.index, a: R < 0 ? F : D, b: R < 0 ? D : F, only: R, fade: R });
      }
    }
  };
  return k(n, t, a, c, -1), k(t, n, r, d, 1), p;
}
function el(n, t, a) {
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
function jb(n, t, a) {
  let [r] = el(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Fb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = el(n, a, r), [u, c] = el(t, a, r), d = [];
  for (let _ = l, k = u; _ <= i && k <= c; ) {
    const w = Math.min(n[_].to, t[k].to) - Math.max(n[_].from, t[k].from), m = Math.abs(n[_].top + n[_].height / 2 - s);
    w > 0 && d.push({ i: _, j: k, worth: w / (1 + 2 * m / o) }), n[_].to < t[k].to ? _++ : k++;
  }
  d.sort((_, k) => k.worth - _.worth);
  const p = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: _, j: k } of d)
    p.has(_) || v.has(k) || (p.set(_, k), v.set(k, _));
  return { ofA: p, ofB: v };
}
function Kc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Bb(n, t, a, r) {
  const s = t.size / n.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let _ = r + v; n.rows[_] && Math.abs(_ - r) < 12; _ += v)
      if (a.has(_)) return { here: o(n.rows[_]), there: o(t.rows[a.get(_)]) };
    return null;
  }, i = o(n.rows[r]), u = l(-1), c = l(1), d = u ?? c ?? { here: n.middle, there: t.middle }, p = u && c ? u.there + (c.there - u.there) * (i - u.here) / (c.here - u.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + p - i, top: v.top + p - i });
}
const Gc = 2500, Hb = 6e4, qb = 1500, Xc = 2, Wb = 200, Vc = 0.5, Yb = 2, Ub = 2, Kb = 3e3, Gb = 4, Zc = 1, zl = 2, Jc = 4, Xb = 3e7, Ao = 1.2, Ro = 110, Vb = 40, Zb = 2200, Qc = 120, Jb = 450, Qb = 4, $b = 80, $c = 150, ew = 900, tw = 4, nw = 400, _s = 8, aw = 12, rw = 4, sw = 48, eu = 4, tu = 1, ow = 200, Sn = /* @__PURE__ */ new WeakMap();
function lw(n) {
  return Sn.get(n).photo.getBoundingClientRect();
}
function iw(n) {
  const { cards: t, photo: a, deck: r } = Sn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: u, w: c, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + u, c, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function cw(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], u = [], c = [];
  let d = null;
  const p = Ab({
    address: tc,
    online: yn,
    seen: (y) => ft.has(Number(y.parentElement?.dataset.index)),
    most: yn ? 1200 : 400
  });
  let v = 0;
  const _ = [];
  let k = 0, w = null, m = a.look ?? "plain", x = m, M = a.order ?? null, R = a.beside ?? !1, O = a.tall ?? Bs, I = Es(O), A = 0, z = null, F = null, D = null, S = null, N = !1, H = !1, X = 0, j = 0, ee = 0, V = a.onState || (() => {
  }), oe = !0, ae = 0, de = !1, q = !1, Y = null, te = !1;
  const U = () => N || _.length > 0;
  function pe(y) {
    y.length && !r.length && (k = Math.max(k, qn(y[0])));
    for (const T of y) (qn(T) <= k ? r : _).push(T);
    a.folded?.(_.length ? qn(_[0]) : null, w);
  }
  function Se(y) {
    if (X <= 0) return;
    const T = s.length, B = je ? je.began : I;
    if (v = Do(s, r, v, X, y, m, M, R, B), s.length > T) {
      const K = s[s.length - 1];
      A = K.top + K.height + On;
      for (const re of s.slice(T)) o.push(...kl(re, r, X, m));
    }
    fe();
  }
  function ce() {
    const y = w ? w.reduce((re, ye) => re + (ye.t <= k ? ye.tiles : 0), 0) : F;
    if (y === null || U() || X <= 0 || v >= y) return 0;
    const T = s.length ? v / s.length : Math.max(1, X / I), B = s.length ? A / s.length : I + On, K = Math.round((y - v) / T * B);
    return Math.max(0, Math.min(K, Xb - A));
  }
  function fe() {
    n.style.height = A + ce() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function _e() {
    return window.scrollY - n.offsetTop;
  }
  function Ke(y) {
    for (const re of [u, i])
      for (let ye = re.length - 1; ye >= 0; ye--)
        if (re[ye].classList.contains("stacked") === y) return re.splice(ye, 1)[0];
    const T = document.createElement("div");
    T.className = y ? "tile stacked" : "tile", T.tabIndex = -1;
    const B = document.createElement("div");
    B.className = "tile-photo";
    const K = document.createElement("img");
    return K.decoding = "async", K.draggable = !1, K.addEventListener("load", () => {
      Sn.get(T).thumbed = !0, $e(T);
    }), K.addEventListener("error", () => T.classList.add("missing")), B.appendChild(K), T.appendChild(B), Sn.set(T, { img: K, photo: B, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function $(y, T, B = !1) {
    const K = Sn.get(T);
    for (const re of [K.img, ...K.cards.map((ye) => ye.firstChild)])
      re.complete || re.removeAttribute("src");
    if (Ie(K), K.deck?.hide(), K.asked = K.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), K.photo.style.backgroundImage = "", l.delete(y), wt.delete(y), K.kept = B && !T.contains(document.activeElement), K.kept) {
      u.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function be(y) {
    const T = Sn.get(y);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((K) => K.firstChild.complete) && y.classList.add("dealt");
  }
  function ue(y, T) {
    const B = Sn.get(y);
    for (!d && !B.deck && (B.deck = p.create(), y.insertBefore(B.deck.el, B.photo)); d && B.cards.length < T; ) {
      const K = document.createElement("div");
      K.className = "print", K.hidden = !0;
      const re = document.createElement("img");
      re.decoding = "async", re.draggable = !1, re.fetchPriority = "low", re.addEventListener("load", () => {
        K.classList.add("in"), be(y);
      }), re.addEventListener("error", () => be(y)), K.appendChild(re), y.insertBefore(K, y.firstChild), K.style.setProperty("--deep", String(B.cards.length + 1)), B.cards.push(K);
    }
    B.tally || (B.tally = document.createElement("span"), B.tally.className = "tally-chip", B.tally.textContent = "0", B.photo.appendChild(B.tally));
  }
  function we(y, T, B, K, re, ye) {
    const Te = Sn.get(y);
    B.length && ue(y, B.length), y.classList.remove("dealt"), Te.frames = d ? B : [], Te.w = K, Te.h = re, !d && B.length && Te.deck.show(B, K, re, m, He(T), ye && !ie ? null : () => it(Number(y.dataset.index)));
    for (const Ue of Te.cards)
      Ue.hidden || (Ue.hidden = !0, Ue.className = "print");
    Te.tally && (Te.tally.firstChild.data = String(T.n));
  }
  function Xe(y, T) {
    const B = Oi(m, y.frames.length, y.w, y.h);
    y.frames.forEach((K, re) => {
      const ye = y.cards[re];
      ye.dataset.id = String(K.id), ye.className = T ? "print" : "print prompt", ye.style.setProperty("--rest", Be(B[re].rest)), ye.style.setProperty("--open", Be(B[re].open)), ye.hidden = !1, ye.firstChild.src = tc(K.s);
    });
  }
  const rt = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Map();
  let Me = 0;
  const We = (y, T) => a.sharp && !rt.has(y.s) && v1(y, T.w, T.h, devicePixelRatio);
  function Ye(y = _e(), T = window.innerHeight) {
    if (!a.sharp || !oe || je || d && ie >= Ao) return;
    const B = d ? 0 : Math.min(T, ie * $c) * (de ? -1 : 1), K = [];
    for (const [re, ye] of l) {
      const Te = Sn.get(ye), Ue = r[re];
      if (!Te.edge && !We(Ue, Te)) continue;
      const at = Te.y + Te.h / 2 - y - T / 2, tt = Math.abs(at - B) - Te.h / 2, Ct = Math.max(Te.w, Te.h) * devicePixelRatio;
      Te.edge && tt > T * 2 ? (Ie(Te), $e(ye)) : es(Ct) > Te.edge && tt < T && K.push({ el: ye, item: Ue, away: tt, long: Ct });
    }
    K.sort((re, ye) => re.away - ye.away);
    for (const { el: re, item: ye, long: Te } of K.slice(0, Qb - Me)) ut(re, ye.s, Te);
  }
  async function ut(y, T, B) {
    const K = Sn.get(y), re = new Image();
    At(K), K.coming = re;
    const ye = new Promise((Te, Ue) => K.halt = Ue);
    K.edge = es(B), re.alt = "", re.draggable = !1, re.src = Ko(T, B), Me++;
    try {
      const Te = re.decode().catch((Ue) => {
        if (K.coming !== re || yn || K.edge === es(1 / 0)) throw Ue;
        return K.edge = es(1 / 0), re.src = Ko(T), re.decode();
      });
      await Promise.race([Te, ye]), K.coming === re && st(K, T, re);
    } catch {
      K.coming === re && (K.coming = null, K.sharp || (K.edge = 0, rt.add(T)));
    }
    $e(y), Me--, Ye(Ce.top, Ce.vh);
  }
  function st(y, T, B) {
    y.sharp?.remove(), y.sharp = B, y.coming = null, y.img.after(B), Ee.delete(T), Ee.set(T, { img: B, edge: y.edge }), Ee.size > $b && Ee.delete(Ee.keys().next().value);
  }
  function At(y) {
    y.coming?.removeAttribute("src"), y.coming = null, y.halt?.();
  }
  function Ie(y) {
    y.sharp?.remove(), At(y), y.sharp = null, y.edge = 0;
  }
  function $e(y) {
    const T = Sn.get(y), B = r[Number(y.dataset.index)];
    if (!B || !T.thumbed) return;
    const K = !T.sharp && y.classList.contains("backed") && d?.clear(B.s) && We(B, T);
    y.classList.toggle("loaded", !K);
  }
  let ge = null, xe = 0;
  function Ae(y, T) {
    if (!d) return;
    const B = ie === 0;
    if (clearTimeout(xe), B || (xe = setTimeout(() => {
      !oe || je || (ie = 0, Ae(_e(), window.innerHeight));
    }, Ro)), ge && ge.tall === I && ge.still === B && ge.count === s.length && Math.abs(ge.top - y) < T / 4) return;
    ge = { top: y, tall: I, still: B, count: s.length };
    const re = de ? -1 : 1, ye = y + T / 2 + ie * $c * re, [Te, Ue] = de ? [eu, tu] : [tu, eu], at = Kn(s, ye - T * (0.5 + Te), ye + T * (0.5 + Ue));
    if (!at) return d.want([]);
    const tt = [];
    for (let tn = at[0]; tn <= at[1]; tn++) {
      const pa = s[tn], ma = (pa.top + pa.height / 2 - ye) * re;
      tt.push({ row: pa, away: ma < 0 ? -ma * 2 : ma });
    }
    tt.sort((tn, pa) => tn.away - pa.away);
    const Ct = [];
    for (const { row: tn } of tt)
      for (const { index: pa, w: ma } of pr(tn, r, X, m))
        (ri(Math.max(ma, tn.height) * devicePixelRatio) || B && Ct.length < ow) && Ct.push(r[pa].s);
    d.want(Ct);
  }
  const Be = ({ y, s: T }) => `translateY(${y.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let nt = 0;
  function lt(y = _e()) {
    if (clearTimeout(nt), nt = 0, m === "plain" || !oe || !d) return;
    const T = window.innerHeight, B = y - T / 2, K = Kn(s, B, B + T * 2);
    if (K)
      for (let re = s[K[0]].from; re < s[K[1]].to; re++) {
        const ye = Sn.get(l.get(re));
        if (!ye || ye.asked || (ye.asked = !0, !ye.frames.length)) continue;
        const Te = l.get(re).classList.contains("backed");
        Xe(ye, ie === 0 && !ye.kept && !Te && ft.has(re));
      }
  }
  let kt = 0, le = 0, ie = 0, Ce = { top: 0, vh: window.innerHeight };
  function De({ top: y, vh: T }) {
    ie < Ao ? (lt(y), Ye(y, T)) : (d || Ye(y, T), clearTimeout(nt), nt = setTimeout(() => {
      ie = 0, lt(), Ye();
    }, Ro));
  }
  function pt(y, T, B, K, re, ye) {
    let Te = l.get(y);
    const Ue = r[y];
    if (wt.delete(y)) {
      const at = Sn.get(Te);
      at.w = K, at.h = re, at.deck?.resize(K, re), Te.classList.contains("loaded") || c.push(y);
    }
    if (!Te) {
      const at = ro(m, Ue);
      Te = Ke(at.length > 0), Te.dataset.index = String(y);
      const tt = Sn.get(Te).img;
      we(Te, Ue, at, K, re, ye), tt.fetchPriority = ye ? "high" : "low", Te.classList.remove("loaded", "missing"), tt.src = ys(Ue.s), tt.complete && tt.naturalWidth && (Sn.get(Te).thumbed = !0, Te.classList.add("loaded"));
      const Ct = d?.has(Ue.s) ?? !1;
      Te.classList.toggle("backed", Ct);
      const tn = We(Ue, Sn.get(Te)) ? Ee.get(Ue.s) : null;
      tn && !tn.img.isConnected && tn.edge >= es(Math.max(K, re) * devicePixelRatio) && (Sn.get(Te).edge = tn.edge, st(Sn.get(Te), Ue.s, tn.img)), Ct || c.push(y), a.fill && a.fill(Te, Ue), yt(Te), Te.isConnected || n.appendChild(Te), l.set(y, Te);
    }
    Sn.get(Te).y = B, Te.style.width = K + "px", Te.style.height = re + "px", Te.style.transform = "translate(" + T + "px," + B + "px)";
  }
  function yt(y) {
    Sn.get(y).deck?.wash(y.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Oe(y, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (Sn.get(y).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function dt() {
    ee = 0;
    const y = performance.now() + Gb, T = [];
    for (const K of c) {
      const re = l.get(K);
      re && !re.classList.contains("loaded") && T.push(K);
    }
    T.sort((K, re) => Number(ft.has(re)) - Number(ft.has(K)));
    let B = 0;
    for (; B < T.length && performance.now() < y; ) {
      const K = T[B++];
      Oe(l.get(K), r[K]);
    }
    c.length = 0;
    for (const K of T.slice(B)) c.push(K);
    c.length && (ee = requestAnimationFrame(dt));
  }
  const mt = /* @__PURE__ */ new Map(), St = [];
  let _t = "";
  function Q(y, T) {
    const B = o.length ? Kn(o, y - T, y + T * 2) : null, K = B ? B.join() : "";
    if (K !== _t) {
      _t = K;
      for (const [re, ye] of mt)
        B && re >= B[0] && re <= B[1] || (mt.delete(re), ye.remove(), St.push(ye));
      for (let re = B?.[0] ?? 0; B && re <= B[1]; re++) {
        if (mt.has(re)) continue;
        const ye = o[re], Te = St.pop() ?? a.makeHead();
        Te.dataset.head = String(re), ke(Te, ye), n.appendChild(Te), mt.set(re, Te);
      }
    }
  }
  function ke(y, T) {
    y.style.width = T.w + "px", y.style.height = T.height + "px", y.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(y, T, T.part ? [] : et(T.at));
  }
  function Fe() {
    for (const y of mt.values())
      y.remove(), St.push(y);
    mt.clear(), o.length = 0, _t = "";
  }
  function et(y) {
    let T = y + 1;
    for (; T < r.length && !ni(r, T, M); ) T++;
    return r.slice(y, T);
  }
  let bt = 0;
  const wt = /* @__PURE__ */ new Set(), ft = /* @__PURE__ */ new Set();
  let Rt = 0, Le = 0;
  function me(y, T, B) {
    cancelAnimationFrame(Rt), Rt = 0;
    const K = B ? 1 / 0 : performance.now() + Ub, re = s[y[0]].from, ye = s[y[1]].to, Te = [];
    for (const nn of l.keys()) (nn < re || nn >= ye) && Te.push(nn);
    const Ue = [];
    for (let nn = y[0]; nn <= y[1]; nn++) Ue.push(nn);
    const at = window.innerHeight, tt = (nn) => nn.top < T + at && nn.top + nn.height > T, Ct = (nn) => tt(nn) ? 0 : nn.top < T === de ? 1 : 2;
    Ue.sort((nn, jn) => Ct(s[nn]) - Ct(s[jn]) || (de ? jn - nn : nn - jn)), ft.clear();
    for (const nn of Ue) {
      if (!tt(s[nn])) break;
      for (let jn = s[nn].from; jn < s[nn].to; jn++) ft.add(jn);
    }
    let tn = !1, pa = 0;
    const ma = !Et(T, at);
    for (const nn of Ue) {
      const jn = s[nn];
      if (!(!wt.size && l.has(jn.from) && l.has(jn.to - 1))) {
        if (!(ma && tt(jn)) && K < 1 / 0 && (tn = pa++ >= Yb || performance.now() > K))
          break;
        for (let Ws = jn.from; Ws < jn.to && Te.length; Ws++) {
          const Ys = Te.pop();
          $(Ys, l.get(Ys), !0);
        }
        Re(jn, tt(jn));
      }
    }
    for (const nn of u) nn.remove();
    for (i.push(...u.splice(0)); Te.length && !(tn ||= performance.now() > K); ) {
      const nn = Te.pop();
      $(nn, l.get(nn));
    }
    tn && (Rt = requestAnimationFrame(() => Ve())), c.length && !ee && (ee = requestAnimationFrame(dt));
  }
  function Re(y, T) {
    for (const B of pr(y, r, X, m))
      pt(B.index, B.x, y.top + B.dy, B.w, y.height - B.dy, T);
  }
  function Ve(y = !1) {
    if (!oe || je) return;
    const T = window.innerHeight, B = window.scrollY, K = B - n.offsetTop, re = performance.now();
    if (Ce = { top: K, vh: T }, B !== kt) {
      de = B > 0 && B < kt;
      const tt = Math.max(1, re - le);
      ie += (Math.abs(B - kt) / tt - ie) * (1 - Math.exp(-tt / Vb)), kt = ae = B, le = re;
    } else re - le >= Ro && (ie = 0);
    d?.paint({
      rows: s,
      items: r,
      width: X,
      look: m,
      top: K,
      upward: de,
      vh: T,
      whole: A,
      between: (tt, Ct) => Kn(s, tt, Ct)
    }), Ae(K, T), Q(K, T);
    const ye = Et(K, T), Te = ye ? Vc : de ? zl : Zc, Ue = ye ? Vc : de ? Zc : zl, at = Kn(s, K - T * Te, K + T * (1 + Ue));
    if (at) {
      if (B !== bt && (bt = B, Pn = de ? Math.max(0, s[at[0]].from - Wb) : s[at[0]].from), clearTimeout(Le), !y && ie >= Ao && ye) {
        clearTimeout(nt), Le = setTimeout(Ve, Ro);
        return;
      }
      ie && ot(at, T), me(at, K, y), ht(at, T), ie || ot(at, T), De(Ce);
    }
  }
  const Ne = /* @__PURE__ */ new Map();
  function ht(y, T) {
    if (d || !a.readAhead || ie < Ao) return;
    const B = de ? -1 : 1, K = Math.min(ie * ew, T * tw), re = s[de ? y[0] : y[1]];
    for (let ye = (de ? y[0] : y[1]) + B; s[ye] && !(Math.abs(s[ye].top - re.top) > K); ye += B)
      for (let Te = s[ye].from; Te < s[ye].to; Te++) {
        const { s: Ue } = r[Te];
        if (Ne.has(Ue)) continue;
        const at = new Image();
        at.fetchPriority = "low", at.src = ys(Ue), Ne.set(Ue, at);
      }
    for (const [ye, Te] of Ne) {
      if (Ne.size <= nw) break;
      Te.complete || Te.removeAttribute("src"), Ne.delete(ye);
    }
  }
  let Tt = -1;
  function it(y) {
    const T = y - y % _s;
    return r.slice(T, T + _s).flatMap((B) => ro(m, B).map(({ s: K }) => K));
  }
  function ot(y, T) {
    if (d || !a.readAhead || m === "plain") return;
    const B = de ? y[0] : y[1];
    if (B === Tt) return;
    Tt = B;
    const K = (tt) => {
      const [Ct, tn] = Kn(s, Ce.top - T * tt, Ce.top + T * (1 + tt)) ?? y;
      return [Math.floor(s[Ct].from / _s), Math.ceil(s[tn].to / _s)];
    }, [re, ye] = K(aw), Te = K(rw), Ue = Math.floor(s[B].from / _s), at = [];
    for (let tt = re; tt < ye; tt++) {
      const Ct = (tt - Ue) * (de ? -1 : 1);
      at.push({ k: tt, away: Ct < 0 ? -Ct * 2 : Ct, close: tt >= Te[0] && tt < Te[1] });
    }
    at.sort((tt, Ct) => tt.away - Ct.away), at.length = Math.min(at.length, sw), p.ahead(at.map(({ k: tt, close: Ct }) => ({ list: it(tt * _s), close: Ct })), ie > 0);
  }
  function Et(y, T) {
    const B = d && Kn(s, y, y + T);
    if (!B) return !1;
    const K = s[B[0]].from, re = s[B[1]].to;
    let ye = 0;
    for (let Te = K; Te < re; Te++) d.has(r[Te].s) || ye++;
    return ye <= (re - K) * 0.1;
  }
  function ct(y = _e()) {
    return X <= 0 || !oe ? !1 : A - (y + window.innerHeight) < Gc;
  }
  function Je() {
    return a.readAhead && oe && X > 0 && !U() && r.length < Hb;
  }
  function Qe() {
    Je() ? Bt(!0) : d ? d.load() : Pt();
  }
  function Pt() {
    for (let y = 0; y < Xc; y++) Jt();
  }
  let Kt = Promise.resolve();
  function Bt(y = !1) {
    return H || U() || te || (H = !0, Kt = va(y)), Kt;
  }
  function ln(y) {
    typeof y.stacks == "number" ? (F = y.stacks, D = typeof y.total == "number" ? y.total : null, S = y.stacked ?? null) : typeof y.total == "number" && (F = y.total);
  }
  function un(y, T) {
    z === null && (w = y.parts ?? null), pe(y.photos), z = y.next, N = z === null, ln(y), Se(U()), d?.spoil(), Ve(), d?.load(), V({ loading: !T, count: r.length, exhausted: U(), total: F, tiles: D, stacked: S });
  }
  async function Zt() {
    const y = j, T = Y;
    let B = !1;
    V({ loading: !0, exhausted: !1 });
    try {
      const K = await a.fetchPage(null);
      if (y !== j) return;
      const re = [];
      Do(re, K.photos, 0, X, K.next === null, m, T.order, T.beside, I);
      const ye = re.findIndex((Ue) => Ue.top > window.innerHeight - n.offsetTop), Te = K.photos.slice(0, re[ye < 0 ? re.length - 1 : ye]?.to ?? 0);
      if (await dn(Te, T.pictures), y !== j) return;
      Rn(T.order, T.beside), un(K, !1);
    } catch (K) {
      if (B = !0, y !== j) return;
      Rn(T.order, T.beside), V({ error: String(K) });
    } finally {
      y === j && (H = !1, V({ loading: !1, count: r.length, exhausted: U(), total: F, tiles: D, stacked: S }), !B && !U() && ct() ? Bt() : B || Qe());
    }
  }
  function dn(y, T) {
    const B = y.filter(({ s: K }) => !d?.has(K)).map(({ s: K }) => {
      const re = new Image();
      return T.push(re), re.fetchPriority = "high", re.src = ys(K), re.decode().catch(() => {
      });
    });
    return d || B.push(p.ready(y.flatMap((K) => ro(m, K).map(({ s: re }) => re)))), Promise.race([Promise.all(B), new Promise((K) => setTimeout(K, qb))]);
  }
  function Rn(y, T) {
    Y = null, ya(), M = y, R = T;
    for (const [B, K] of Array.from(l)) $(B, K);
    p.ahead([]), Tt = -1, r.length = 0, _.length = 0, k = 0, w = null, a.folded?.(null, null), s.length = 0, Fe(), c.length = 0, v = 0, A = 0, _n = ga = null, z = null, F = null, D = null, S = null, N = !1, n.style.height = "0px", d?.spoil(), ae = 0, oe && window.scrollTo(0, 0);
  }
  async function va(y) {
    const T = j;
    let B = !1;
    V({ loading: !y, count: r.length, exhausted: U(), total: F, tiles: D, stacked: S });
    try {
      do {
        const K = await a.fetchPage(z);
        if (T !== j) return;
        un(K, y);
      } while (!U() && ct());
    } catch (K) {
      B = !0, T === j && V({ error: String(K) });
    } finally {
      T === j && (H = !1, V({ loading: !1, count: r.length, exhausted: U(), total: F, tiles: D, stacked: S }), B || Qe());
    }
  }
  function sa() {
    _.length && (ia(), k = qn(_[0]), pe(_.splice(0)), Se(U()), d?.spoil(), Ve(), V({ count: r.length, exhausted: U() }), ct() ? Bt() : Qe());
  }
  const xn = /* @__PURE__ */ new Set();
  let hn = 0, Pn = 0;
  function Ba(y) {
    for (let T = 0; T < r.length; T++) {
      Pn >= r.length && (Pn = 0);
      const B = y(r[Pn]);
      if (B) return B;
      Pn++;
    }
    return null;
  }
  const sn = () => Ba(({ s: y }) => xn.has(y) || d?.has(y) ? null : y);
  function Vt(y) {
    const T = /* @__PURE__ */ new Set(), B = ({ s: ye }) => !T.has(ye) && !d.asked(ye), K = (ye) => B(ye) ? ye.s : null, re = (ye) => ro(m, ye).find(B)?.s;
    for (const ye of [K, re])
      for (let Te; T.size < y && (Te = Ba(ye)); ) T.add(Te);
    return [...T];
  }
  async function Jt() {
    if (!a.readAhead || a.sparing || hn >= Xc) return;
    hn++;
    let y = 0;
    for (let T; oe && !H && y < 3 && (T = sn()) !== null; ) {
      xn.add(T);
      try {
        await (await fetch(ys(T), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, xn.delete(T), await new Promise((B) => setTimeout(B, 1e3));
      }
    }
    hn--;
  }
  let Qn = 0;
  function $n() {
    oe && (ae = window.scrollY, !Qn && (Qn = requestAnimationFrame(() => {
      Qn = 0;
      const y = _e();
      Ve(), Qt && qe(), ct(y) && Bt();
    })));
  }
  let _n = null;
  function oa() {
    const y = Kn(s, _e(), _e() + window.innerHeight), T = [];
    if (y)
      for (const B of s.slice(y[0], y[1] + 1))
        for (let K = B.from; K < B.to; K++)
          T.push({ id: r[K].id, at: K, offset: B.top - _e() });
    return T;
  }
  function tr() {
    if (_n?.y === window.scrollY) return [_n.anchor];
    const y = oa(), T = y.filter((B) => B.offset >= n.offsetTop);
    return T.length ? T : y;
  }
  function Un(y, T = null) {
    ya(), ga = ge = null;
    const B = T ?? oa(), K = !d && !y && m === x;
    x = m;
    for (const [Ue, at] of Array.from(l))
      K && !at.classList.contains("backed") ? wt.add(Ue) : $(Ue, at);
    s.length = 0, Fe(), c.length = 0, v = 0, A = 0, d?.spoil();
    const re = B.find((Ue) => Ue.offset >= n.offsetTop) ?? B[0];
    let ye = _n && _n.y === window.scrollY ? _n.anchor : re;
    if (y) {
      y();
      const Ue = new Map(r.flatMap((tt, Ct) => (tt.m ?? [tt]).map((tn) => [tn.id, Ct]))), at = B.filter((tt) => Ue.has(tt.id)).map((tt) => ({ ...tt, at: Ue.get(tt.id), by: Math.abs(Ue.get(tt.id) - tt.at) }));
      ye = at.reduce((tt, Ct) => Ct.by < tt.by ? Ct : tt, at[0]);
    }
    Se(U());
    const Te = ye && s.find((Ue) => Ue.to > ye.at);
    Te && window.scrollY > 0 ? (window.scrollTo(0, Te.top + n.offsetTop - ye.offset), _n = { anchor: ye, y: window.scrollY }) : _n = null, Ve(!0);
    for (const Ue of wt) $(Ue, l.get(Ue));
    a.laid?.(), ct() && Bt();
  }
  let je = null, ga = null;
  const Ir = () => oe && d !== null && Et(_e(), window.innerHeight);
  function Dr(y, T) {
    const B = y.rows.find((K) => K.to > T.at) ?? y.rows[y.rows.length - 1];
    return y.middle = T.at < 0 ? 0 : B.top + B.height / 2, y;
  }
  function yr(y) {
    const T = -nr(y), B = Kn(y.rows, T, T + window.innerHeight) ?? [0, 0], { from: K } = y.rows[B[0]], { to: re } = y.rows[B[1]];
    return (ye) => jb(la(ye).rows, K, re);
  }
  function la(y) {
    let T = je.views.get(y);
    if (T) return T;
    T = y === je.began ? { rows: s, packed: v } : { rows: [] }, T.packed ??= Do(T.rows, r, 0, X, U(), m, M, R, y);
    const B = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: y, items: r, width: X, look: m, whole: B.top + B.height + On }), je.views.set(y, Dr(T, je.anchor)), T;
  }
  function jr() {
    const y = window.scrollY;
    if (!je && ga?.y === y) return ga.anchor;
    if (y <= 0) return { at: -1, y: n.offsetTop };
    const T = (n.offsetTop + window.innerHeight) / 2, [B] = Kn(s, _e() + T, _e() + T), K = (ye) => Math.abs(ye.x + ye.w / 2 - X / 2), { index: re } = pr(s[B], r, X, m).reduce((ye, Te) => K(Te) < K(ye) ? Te : ye);
    return { at: re, y: s[B].top + s[B].height / 2 - _e() };
  }
  function xr(y) {
    const T = performance.now();
    if (!je) {
      const B = jr(), K = n.offsetTop;
      je = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: B,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: K,
        foot: document.documentElement.scrollHeight - K - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Fr)
      }, je.a = la(I), clearTimeout(Le), clearTimeout(nt), cancelAnimationFrame(Rt);
    }
    je.dragged = T - je.since < Qc, je.since = T, O = y, I = Es(y);
  }
  const nr = (y) => Ib({
    middle: y.middle,
    y: je.anchor.y,
    whole: y.whole,
    head: je.head,
    foot: U() ? je.foot : 1 / 0,
    vh: window.innerHeight
  });
  function fs(y) {
    const T = je.dragged && y - je.since < Qc;
    let B = T ? O : I;
    if (je.b && !T) {
      const { a: { size: K }, b: { size: re } } = je;
      if (B > Math.min(K, re) && B < Math.max(K, re)) {
        const ye = yr(je.a);
        B = Uc(ye(I), ye(K), ye(re)) < 0.5 ? K : re;
      }
    }
    for (Object.assign(je, Lb(je, B, Math.min(40, y - je.then), T), { then: y }); ; ) {
      if (!je.b) {
        const { size: re, a: ye } = je;
        if (re === ye.size) return 0;
        const Te = re > ye.size ? Math.max(re, B) : Math.min(re, B), Ue = Yc(ye.size, Te, T ? yr(ye) : null);
        if (Ue === null) return 0;
        je.b = la(Ue);
      }
      const K = Uc(je.size, je.a.size, je.b.size);
      if (K > 0 && K < 1) return K;
      K >= 1 && (je.a = je.b), je.b = null;
    }
  }
  function Fr() {
    const y = performance.now(), T = window.innerHeight, B = window.scrollY;
    if (Math.abs(B - je.y) > T) {
      je.anchor = jr();
      for (const Ct of je.views.values()) Dr(Ct, je.anchor);
      je.near = je.ahead = null;
    } else B !== je.y && (je.anchor = { ...je.anchor, y: je.anchor.y - (B - je.y) });
    je.y = B;
    const K = fs(y), { a: re } = je, ye = je.b ?? re, Te = [re, ye].map(nr), Ue = (Ct) => Ct?.a === re && Ct.b === ye && Ct.spans.every(([tn, pa], ma) => -Te[ma] >= tn && T - Te[ma] <= pa);
    Ue(je.near) ? je.b && Hr(T) : (je.near = Ue(je.ahead) ? je.ahead : Br(re, ye, T), je.ahead = null, ar(je.near, T), Hs());
    const { near: at } = je, tt = B - je.head;
    n.classList.add("zooming"), d.glide(at, Te.map((Ct, tn) => Ct + at.down[tn]), K, { width: X, top: tt, vh: T }), Ha(Te, K, tt), !je.b && je.size === I && y - je.since > Jb ? Wr() : je.frame = requestAnimationFrame(Fr);
  }
  function Br(y, T, B) {
    const K = B * 0.4, re = [y, T].map(nr).map((Ue) => [-Ue - K, B - Ue + K]), ye = Db(y, T, re[0], re[1]), Te = qr(T, 1, ye);
    return y !== T && Te.push(...qr(y, 0, ye)), { a: y, b: T, near: ye, items: r, look: m, down: re.map(([Ue]) => Ue), spans: re, signs: Te };
  }
  function ar(y, T) {
    const [{ down: B }, K] = [y, T / 2 + T * 0.4], re = [];
    for (const { index: ye, a: Te, b: Ue } of y.near)
      ri(Math.max(Te.w, Te.h, Ue.w, Ue.h) * devicePixelRatio) && re.push({ s: r[ye].s, away: Math.abs(Ue.y + Ue.h / 2 - B[1] - K) });
    ge = null, d.want(re.sort((ye, Te) => ye.away - Te.away).map(({ s: ye }) => ye));
  }
  function Hr(y) {
    if (je.ahead) return;
    const { a: T, b: B } = je, K = B.size > T.size ? 1 / 0 : 0;
    let re = !1;
    const ye = yr(B), Te = Yc(B.size, K, (Ue) => je.views.has(Ue) ? ye(Ue) : re ? K : (re = !0, ye(Ue)));
    Te !== null && !re && (je.ahead = Br(B, la(Te), y));
  }
  function Hs() {
    for (const { el: y } of je.signs) y.remove();
    je.signs = je.near.signs, n.append(...je.signs.map(({ el: y }) => y));
  }
  function qr(y, T, B) {
    const K = /* @__PURE__ */ new Map();
    for (const at of B)
      (T ? at.only >= 0 : at.only < 0) && K.set(at.index, at);
    const re = [];
    if (!K.size) return re;
    const ye = Math.max(...K.keys()), Te = Math.min(...K.keys()), Ue = y.rows.filter((at) => at.to > Te && at.from <= ye);
    for (const at of Ue.flatMap((tt) => kl(tt, r, X, m))) {
      const tt = K.get(at.at);
      if (!tt) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), ke(Ct, at);
      const tn = T ? tt.b : tt.a;
      at.part && (Ct.style.width = at.w + "px"), re.push({ el: Ct, box: tt, right: at.x - tn.x, down: at.top - tn.top });
    }
    return re;
  }
  function Ha(y, T, B) {
    for (const { el: K, box: re, right: ye, down: Te } of je.signs) {
      const Ue = re.a.top + y[0], at = re.a.x + (re.b.x - re.a.x) * T + ye, tt = Ue + (re.b.top + y[1] - Ue) * T + Te + B;
      K.style.transform = "translate(" + at.toFixed(2) + "px," + tt.toFixed(2) + "px)", re.only && (K.style.opacity = Nb(re.only, T).toFixed(3));
    }
  }
  function ya() {
    if (je) {
      cancelAnimationFrame(je.frame);
      for (const { el: y } of je.signs) y.remove();
      je = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Wr() {
    const { a: y, anchor: T } = je, B = Math.round(je.head - nr(y));
    if (ya(), y.rows !== s) {
      for (const [K, re] of Array.from(l)) $(K, re);
      Fe(), c.length = 0, s.length = 0;
      for (const K of y.rows) {
        s.push(K);
        for (const re of kl(K, r, X, m)) o.push(re);
      }
      v = y.packed, A = y.whole, Se(U());
    }
    if (_n = null, !oe) {
      ae = B;
      return;
    }
    window.scrollY !== B && window.scrollTo(0, B), kt = ae = window.scrollY, le = performance.now(), ie = 0, ga = { anchor: T, y: window.scrollY }, Ve(), a.laid?.(), ct() && Bt();
  }
  function ia() {
    je && (je.a = la(I), Wr());
  }
  async function kr() {
    const y = ++j;
    H = !0, V({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const Ue = Kn(s, _e(), _e() + window.innerHeight * (1 + zl));
      return Ue ? s[Ue[1]].to : 0;
    }, B = [], K = /* @__PURE__ */ new Map(), re = () => {
      if (!te || window.scrollY <= 0) return B.length >= T();
      const Ue = tr(), at = Ue.filter((tt) => K.has(tt.id)).map((tt) => K.get(tt.id));
      return at.length * 2 > Ue.length && B.length >= Math.max(...at) + 2 * oa().length;
    };
    let ye = null, Te = !1;
    try {
      do {
        const at = await a.fetchPage(ye);
        if (y !== j) return;
        ye === null && (w = at.parts ?? null);
        for (const tt of at.photos) {
          if (te) for (const Ct of tt.m ?? [tt]) K.set(Ct.id, B.length);
          B.push(tt);
        }
        ye = at.next, ln(at);
      } while (ye !== null && !re());
      const Ue = te ? tr() : null;
      te = !1, H = !1, z = ye, N = ye === null, Un(() => {
        r.length = 0, _.length = 0, pe(B);
      }, Ue);
    } catch (Ue) {
      Te = !0, y === j && V({ error: String(Ue) });
    } finally {
      y === j && (Te && (H = !1), V({ loading: !1, count: r.length, exhausted: U(), total: F, tiles: D, stacked: S }), Te || Qe());
    }
  }
  function Yr() {
    if (!oe) return;
    const y = n.clientWidth;
    y === X || y <= 0 || (X = y, Un());
  }
  let Ur = !1, Qt = null, Oa = 0, Vn = null, qa = !1;
  function ne(y, T) {
    const B = n.getBoundingClientRect();
    return { x: y - B.left, y: T - B.top };
  }
  function ze(y) {
    Vn || (Vn = document.createElement("div"), Vn.className = "marquee", n.appendChild(Vn)), Vn.hidden = !1, Vn.style.width = y.right - y.left + "px", Vn.style.height = y.bottom - y.top + "px", Vn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function qe() {
    if (!Qt) return;
    const { x: y, y: T } = ne(Qt.cx, Qt.cy);
    if (!Qt.live) {
      if (Math.abs(y - Qt.ax) < Jc && Math.abs(T - Qt.ay) < Jc) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const B = {
      left: Math.min(Qt.ax, y),
      right: Math.max(Qt.ax, y),
      top: Math.min(Qt.ay, T),
      bottom: Math.max(Qt.ay, T)
    };
    ze(B), a.sweepMove(Sl(s, r, X, B, m).map((K) => r[K]));
  }
  function Mt(y) {
    if (ia(), qa = !1, !Ur || y.button !== 0 || y.shiftKey) return;
    const { x: T, y: B } = ne(y.clientX, y.clientY), re = Sl(s, r, X, { left: T, top: B, right: T, bottom: B }, m);
    Qt = {
      ax: T,
      ay: B,
      cx: y.clientX,
      cy: y.clientY,
      index: re.length ? re[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Nt), window.addEventListener("pointerup", Yt), window.addEventListener("pointercancel", Yt);
  }
  function Nt(y) {
    Qt && (Qt.cx = y.clientX, Qt.cy = y.clientY, !Oa && (Oa = requestAnimationFrame(() => {
      Oa = 0, qe();
    })));
  }
  function Yt(y) {
    if (!Qt) return;
    window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", Yt), window.removeEventListener("pointercancel", Yt), cancelAnimationFrame(Oa), Oa = 0, Qt.cx = y.clientX, Qt.cy = y.clientY, qe();
    const T = Qt.live;
    Qt = null, Vn && (Vn.hidden = !0), T && (qa = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Mt);
  function cn(y) {
    const T = y.target.closest(".tile");
    if (T || !d) return T;
    const { x: B, y: K } = ne(y.clientX, y.clientY), [re] = Sl(s, r, X, { left: B, top: K, right: B, bottom: K }, m);
    return re === void 0 ? null : (Ve(!0), l.get(re) ?? null);
  }
  function In(y) {
    if (qa) {
      qa = !1;
      return;
    }
    const T = y.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], y);
      return;
    }
    const B = cn(y);
    if (!B || !n.contains(B)) return;
    const K = Number(B.dataset.index), re = r[K];
    re && a.activate && a.activate(re, y, B, K);
  }
  n.addEventListener("click", In);
  let rr = null;
  const Kr = matchMedia("(prefers-reduced-motion: reduce)");
  function ca(y) {
    const T = Sn.get(y.target.closest(".tile"));
    for (const K of T?.cards ?? []) K.classList.remove("prompt");
    const B = y.type === "pointerover" && y.pointerType === "mouse" && !Kr.matches ? T?.deck : null;
    B !== rr && (rr?.open(!1), B?.open(!0), rr = B);
  }
  n.addEventListener("pointerover", ca), n.addEventListener("pointerleave", ca);
  const vn = new MutationObserver(p.redraw);
  vn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function wn(y) {
    const T = a.menu && cn(y);
    if (!T) return;
    const B = Number(T.dataset.index);
    r[B] && a.menu(r[B], y, T, B);
  }
  n.addEventListener("contextmenu", wn), window.addEventListener("scroll", $n, { passive: !0 });
  let Dn = 0;
  const sr = new ResizeObserver(() => {
    clearTimeout(Dn), Dn = setTimeout(Yr, 100);
  });
  sr.observe(n);
  const Gr = new IntersectionObserver(
    (y) => {
      oe && y.some((T) => T.isIntersecting) && Bt();
    },
    { rootMargin: "0px 0px " + Gc + "px 0px" }
  );
  Gr.observe(t);
  let qs = 3, Sr = 0;
  function xa() {
    !a.readAhead || a.sparing || qs-- <= 0 || (ge = null, d = kb(n, {
      next: (y) => oe ? Vt(y) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Ve();
      },
      idle: Pt,
      lost: () => {
        d = null, ya(), Un(), Qe(), Sr = setTimeout(() => {
          xa(), Qe();
        }, Kb);
      }
    }));
  }
  return X = n.clientWidth, Bt(), xa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, T = !1) {
      j++, te = !1;
      for (const B of Y?.pictures ?? []) B.complete || B.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: y, beside: T, pictures: [] }, H = !0, Kt = Zt();
        return;
      }
      H = !1, Rn(y, T), Ve(), Bt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const T = typeof y == "number" ? y : null;
      T !== F && (F = T, fe(), V({ total: F }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, T] of mt) a.fillHead(T, o[y], et(o[y].at));
      if (a.fill)
        for (const [y, T] of l)
          a.fill(T, r[y]), yt(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, T = O, B = M, K = R) {
      Y && (Object.assign(Y, { order: B, beside: K }), [B, K] = [M, R]);
      const re = y === m && B === M && K === R;
      if (!(re && T === O)) {
        if (re && (je || Ir())) {
          xr(T);
          return;
        }
        m = y, O = T, I = Es(T), M = B, R = K, X = n.clientWidth, Un(), Qe();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== oe && (oe = y, ia(), clearTimeout(nt), y && (window.scrollTo(0, ae), Yr(), Ve(!0), q ? this.refresh() : ct() ? Bt() : Qe()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return q = !oe, q ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Kt = kr(), Kt);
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
      const T = (K) => K.id === y || K.m?.some((re) => re.id === y);
      let B = 0;
      for (; ; ) {
        for (; B < r.length; B++) if (T(r[B])) return B;
        if (_.length) {
          sa();
          continue;
        }
        if (N) return -1;
        const K = r.length;
        if (await Bt(), r.length === K) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      je && (ia(), Ve(!0));
      const T = l.get(y);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), Zb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (ia(); y >= v && !U(); ) {
        const re = v;
        if (await Bt(), v === re) break;
      }
      const T = s.find((re) => re.to > y);
      if (!T) return null;
      const B = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + T.top - B)), Ve(!0);
      const K = l.get(y);
      return K ? { item: r[y], tile: K } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ia,
    unfold: sa,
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
      const T = j, B = Nr(r, y, M);
      let K = y;
      for (; !ni(r, K, M); ) K--;
      for (; ; ) {
        const re = et(K), ye = r.length;
        if (U() || K + re.length < ye - zi) return { from: K, day: B, items: re };
        if (await Bt(), T !== j || r.length === ye) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, T) {
      return r.slice(Math.min(y, T), Math.max(y, T) + 1);
    },
    destroy() {
      j++, oe = !1, n.removeEventListener("click", In), n.removeEventListener("pointerover", ca), n.removeEventListener("pointerleave", ca), vn.disconnect(), p.destroy(), n.removeEventListener("contextmenu", wn), clearTimeout(nt), n.removeEventListener("pointerdown", Mt), window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", Yt), window.removeEventListener("pointercancel", Yt), window.removeEventListener("scroll", $n), sr.disconnect(), Gr.disconnect(), clearTimeout(Dn), clearTimeout(Le), clearTimeout(Sr), cancelAnimationFrame(Rt), cancelAnimationFrame(ee), ya(), d?.destroy(), cancelAnimationFrame(Oa), Vn?.remove();
    }
  };
}
var uw = /* @__PURE__ */ E("<small> </small>"), dw = /* @__PURE__ */ E('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), fw = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function nu(n, t) {
  It(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, Bs), u = se(t, "active", 3, !0), c = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), p = se(t, "excludedDirs", 19, () => []), v = se(t, "selecting", 3, !1), _ = se(t, "selectedKeys", 19, () => []), k = se(t, "onActivate", 3, () => {
  }), w = se(t, "onMenu", 3, null), m = se(t, "onDay", 3, () => {
  }), x = se(t, "onOverride", 3, async () => null), M = se(t, "onExcludeFolder", 3, () => {
  }), R = se(t, "onState", 3, () => {
  }), O = se(t, "onSweepStart", 3, () => {
  }), I = se(t, "onSweepMove", 3, () => {
  }), A = se(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ Z(null), F = /* @__PURE__ */ Z(null), D = /* @__PURE__ */ Z(null), S = null, N = "", H = "";
  const X = /* @__PURE__ */ W(() => new Set(_())), j = { null: "exclude", exclude: "include", include: "clear" };
  function ee(Q) {
    const ke = Q.toLowerCase().startsWith(Ns.toLowerCase()) ? Q.slice(Ns.length + 1) : Q;
    return ke.length > 64 ? "…" + ke.slice(-64) : ke;
  }
  function V(Q) {
    const ke = document.createElement("div");
    ke.className = "tile-path", Q.appendChild(ke);
    const Fe = document.createElement("button");
    Fe.className = "chip", Fe.type = "button", Q.appendChild(Fe);
    const et = document.createElement("button");
    et.className = "dirchip", et.type = "button", et.textContent = "Exclude folder", Q.appendChild(et);
  }
  function oe(Q, ke) {
    const Fe = Q.querySelector(".tile-path");
    Fe && (Fe.textContent = ke.p ? ee(ke.p) : "");
    const et = Q.querySelector(".dirchip");
    if (et) {
      const wt = bd(ke.p ?? ""), ft = wt !== "" && Ri(p(), wt);
      et.hidden = wt === "", et.disabled = ft, et.dataset.state = ft ? "exclude" : "none", et.title = ft ? `Already excluded: ${wt}` : `Exclude everything in ${wt}, subfolders too`;
    }
    const bt = Q.querySelector(".chip");
    bt && (bt.dataset.state = ke.o || "none", bt.textContent = ke.o === "exclude" ? "Excluded" : ke.o === "include" ? "Kept" : "Exclude this file", bt.title = ke.o === "exclude" ? "You excluded this file. Click to keep it" : ke.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ae = /* @__PURE__ */ W(() => d() === "off" ? null : c()), de = /* @__PURE__ */ W(() => d() === "beside"), q = V_();
  let Y = !0, te = !1;
  function U() {
    if (Y && e(z).clientWidth > 0) {
      const Q = Es(i());
      q.update(S.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), te, e(ae), e(de), Q), Y = !1;
    }
    return q;
  }
  const pe = (Q) => u() ? U().dayAt(Q) : void 0;
  let Se = /* @__PURE__ */ Z(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ce() {
    Y = !0, e(ae) && requestIdleCallback(() => {
      e(z) && e(ae) && g(Se, U() && te ? q.months() : []);
    });
  }
  let fe = null;
  function _e(Q) {
    const ke = Q.target.closest(".tile");
    if (!ke || Q.ctrlKey || Q.altKey || Q.metaKey) return;
    const Fe = Number(ke.dataset.index);
    if (Q.key === "Tab" && Q.shiftKey) {
      e(D).tabIndex = -1, setTimeout(() => e(D).tabIndex = 0);
      return;
    }
    if (Q.key === "Enter" || Q.key === " " && v()) {
      Q.preventDefault(), Q.repeat || k()(S.at(Fe).item, ke, Fe, Q.shiftKey);
      return;
    }
    const et = U().step(Fe, Q.key, window.innerHeight - e(z).offsetTop, fe);
    et && (Q.preventDefault(), fe = et.goal, et.at !== Fe && Ke(et.at));
  }
  async function Ke(Q) {
    $(Q), S.at(Q).tile || await S.walkTo(Q), S.focus(Q);
  }
  function $(Q) {
    const { top: ke, height: Fe, lead: et } = q.rowOf(Q), bt = ke - et, wt = Fe + et, ft = v() ? 78 : 14, Rt = bt + wt + e(z).offsetTop + ft - window.innerHeight;
    window.scrollY > bt ? window.scrollTo(0, bt) : window.scrollY < Rt && window.scrollTo(0, Rt);
  }
  function be() {
    S.finishZoom();
    const Q = U().firstBelow(window.scrollY);
    Q >= 0 && Ke(Q);
  }
  function ue(Q) {
    const ke = Q.target.closest(".tile"), Fe = ke && S.at(Number(ke.dataset.index)).item;
    if (!Fe) return;
    const et = Fe.d ? gr(Fe.d) : "No date";
    ke.setAttribute("role", "button"), ke.setAttribute("aria-label", Fe.n > 1 ? `${et}, stack of ${Fe.n}` : et);
  }
  function we() {
    e(D).tabIndex = 0, e(D).addEventListener("focus", be), e(z).addEventListener("keydown", _e), e(z).addEventListener("pointerdown", () => fe = null), e(z).addEventListener("focusin", ue);
  }
  function Xe(Q) {
    const ke = document.createElement("span");
    ke.className = "tick", Q.appendChild(ke);
  }
  function rt(Q, ke) {
    Q.dataset.selected = e(X).has(Qo(ke)) ? "on" : "off";
  }
  function Ee() {
    const Q = document.createElement("div");
    Q.className = "day", Q.setAttribute("role", "heading"), Q.setAttribute("aria-level", "2");
    const ke = document.createElement("button");
    ke.type = "button", ke.className = "day-name", ke.tabIndex = -1;
    const Fe = document.createElement("button");
    return Fe.type = "button", Fe.className = "day-all", Fe.tabIndex = -1, Q.append(ke, Fe), Q;
  }
  function Me(Q, ke, Fe, et) {
    const bt = Zv(ke, Fe);
    Q.replaceChildren(...["date", "weekday", "month", "year"].map((wt) => {
      const ft = document.createElement("span");
      return ft.className = wt, ft.textContent = bt[wt], ft;
    })), Q.classList.toggle("first", Fe), Q.classList.toggle("leads", et);
  }
  let We = /* @__PURE__ */ Z(
    null
    // the next part that is folded away
  ), Ye = /* @__PURE__ */ Z(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ut(Q, ke) {
    const Fe = e(Ye).find((wt) => wt.t === ke), et = document.createElement("strong");
    et.textContent = Fe?.title ?? "";
    const bt = document.createElement("span");
    bt.textContent = Fe?.about ?? "", Q.replaceChildren(et, ` ${Fe?.photos.toLocaleString() ?? ""}`, bt), Q.title = "";
  }
  function st(Q, { day: ke, month: Fe, w: et, beside: bt, leads: wt, part: ft = 0 }, Rt) {
    Q.classList.toggle("beside", bt === !0), Q.classList.toggle("part", ft > 0);
    const [Le, me] = Q.children;
    if (Le.disabled = ft > 0, ft) return ut(Le, ft);
    bt ? Me(Le, ke, Fe, wt) : Le.replaceChildren(...Jv(ke, Fe, et).flatMap(([ht, Tt], it) => {
      const ot = document.createElement("strong");
      return ot.textContent = ht, [it ? " · " : "", ot, Tt && " " + Tt];
    }));
    const Re = ke ? gr(ke) : "No date";
    Le.title = v() || !ke ? "" : `See only ${Re}`;
    const Ve = v() ? Rt.filter((ht) => e(X).has(Qo(ht))).length : 0, Ne = Ve ? Ve === Rt.length ? "all" : "some" : "none";
    me.dataset.state = Ne, me.title = Ne === "all" ? "Deselect the whole day" : "Select the whole day", me.setAttribute("aria-label", `Select the whole day, ${Re}`), me.setAttribute("aria-pressed", Ne === "some" ? "mixed" : String(Ne === "all"));
  }
  mn(() => (S = cw(e(z), e(F), {
    fetchPage: (Q) => t.fetchPage(Q),
    thumbHash: Ai,
    average: Tg,
    readAhead: !o(),
    sparing: yn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? V : Xe,
    fill: o() ? oe : rt,
    look: gn(() => l()),
    tall: gn(() => i()),
    order: gn(() => e(ae)),
    beside: gn(() => e(de)),
    folded: (Q, ke) => {
      g(We, Q, !0), g(Ye, ke ?? []);
    },
    makeHead: Ee,
    fillHead: st,
    head: ({ day: Q, at: ke, part: Fe }, et) => {
      !Fe && et.target.closest(".day-all, .day-name") && m()(Q, ke);
    },
    laid: ce,
    menu: w() ? (Q, ke, Fe, et) => {
      ke.preventDefault(), w()(Q, Fe, et, ke.clientX, ke.clientY);
    } : null,
    onState: (Q) => {
      te = Q.exhausted ?? te, ce(), R()(Q);
    },
    sweepStart: (Q, ke) => O()(Q, ke),
    sweepMove: (Q) => I()(Q),
    sweepEnd: () => A()(),
    activate: async (Q, ke, Fe, et) => {
      if (ke.target.closest(".dirchip")) {
        M()(Q);
        return;
      }
      if (!ke.target.closest(".chip")) {
        k()(Q, Fe, et, ke.shiftKey);
        return;
      }
      const bt = j[Q.o ?? "null"];
      Q.o = await x()(Q, bt), oe(Fe, Q);
    }
  }), N = a(), H = r(), S.setSweeping(v()), S.setActive(u()), o() || we(), () => S?.destroy())), zt(() => {
    S?.setSweeping(v());
  }), zt(() => {
    const Q = a(), ke = r(), Fe = s(), et = u(), bt = l(), wt = i(), ft = e(ae), Rt = e(de);
    S && (S.setActive(et), et && (Y = !0, Q !== N ? (N = Q, g(Se, []), S.setLook(bt, wt), S.reset(ft, Rt)) : (S.setLook(bt, wt, ft, Rt), ke !== H && S.regroup()), H = ke, Fe !== null && S.setTotal(Fe)));
  });
  function At() {
    S?.finishZoom();
  }
  function Ie(Q) {
    return S?.walkTo(Q);
  }
  function $e() {
    return S?.refresh();
  }
  function ge(Q) {
    return S?.at(Q);
  }
  function xe(Q) {
    S?.focus(Q);
  }
  async function Ae(Q) {
    return await S?.indexOf(Q) ?? -1;
  }
  function Be(Q) {
    S?.flash(Q);
  }
  function nt(Q, ke) {
    return S?.itemsBetween(Q, ke) ?? [];
  }
  async function lt(Q) {
    return await S?.dayAround(Q) ?? { from: Q, day: null, items: [] };
  }
  let kt = "";
  zt(() => {
    const Q = p().join(`
`);
    !S || Q === kt || (kt = Q, S.refill());
  });
  let le = null, ie = !1;
  zt(() => {
    const Q = _(), ke = v();
    !S || Q === le && ke === ie || (le = Q, ie = ke, S.refill());
  });
  var Ce = {
    finishZoom: At,
    walkTo: Ie,
    refresh: $e,
    tileAt: ge,
    focusTile: xe,
    indexOf: Ae,
    flash: Be,
    itemsBetween: nt,
    dayAround: lt
  }, De = fw();
  Ot("resize", pn, () => Y = !0);
  var pt = Ze(De);
  {
    var yt = (Q) => {
      {
        let ke = /* @__PURE__ */ W(() => !u());
        tb(Q, {
          dayAt: pe,
          get months() {
            return e(Se);
          },
          get hidden() {
            return e(ke);
          }
        });
      }
    };
    G(pt, (Q) => {
      e(ae) && Q(yt);
    });
  }
  var He = h(pt, 2);
  Yn(He, (Q) => g(D, Q), () => e(D));
  var Oe = h(He, 2);
  let dt;
  var mt = f(Oe);
  Yn(mt, (Q) => g(F, Q), () => e(F)), Yn(Oe, (Q) => g(z, Q), () => e(z));
  var St = h(Oe, 2);
  {
    var _t = (Q) => {
      const ke = /* @__PURE__ */ W(() => e(Ye).find((Ne) => Ne.t === e(We))), Fe = /* @__PURE__ */ W(() => e(Ye).filter((Ne) => Ne.t > e(We)));
      var et = dw(), bt = f(et), wt = f(bt), ft = h(wt), Rt = f(ft), Le = h(bt, 2), me = f(Le), Re = h(Le, 2);
      {
        var Ve = (Ne) => {
          var ht = uw(), Tt = f(ht);
          L((it) => C(Tt, `Then ${it ?? ""}`), [
            () => e(Fe).map((it) => `${it.photos.toLocaleString()} ${it.title.toLowerCase()}`).join(", ")
          ]), b(Ne, ht);
        };
        G(Re, (Ne) => {
          e(Fe).length && Ne(Ve);
        });
      }
      L(
        (Ne, ht) => {
          C(wt, `Show ${Ne ?? ""} more: `), C(Rt, ht), C(me, e(ke)?.about);
        },
        [
          () => e(ke)?.photos.toLocaleString(),
          () => e(ke)?.title.toLowerCase()
        ]
      ), J("click", bt, () => S.unfold()), b(Q, et);
    };
    G(St, (Q) => {
      e(We) !== null && u() && Q(_t);
    });
  }
  return L(() => {
    ve(He, "hidden", !u()), dt = Ge(Oe, 1, "canvas", null, dt, { selecting: v() }), ve(Oe, "hidden", !u());
  }), b(n, De), Dt(Ce);
}
jt(["click"]);
const qd = "photos.stack", au = { on: !0, level: null };
function hw(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...au };
  }
  return t === null || typeof t != "object" ? { ...au } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function vw() {
  return hw(localStorage.getItem(qd));
}
function ru({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(qd, JSON.stringify(a)), a;
}
function gw(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Ol(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var pw = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), mw = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), _w = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), bw = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), ww = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), yw = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), xw = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), kw = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Sw = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Mw(n, t) {
  It(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => t.screen.rule !== !1);
  function u(k) {
    const w = t.screen.id === 0 && r().find((m) => m.predicate === k.key)?.term;
    return w ? Vo(w) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const c = /* @__PURE__ */ W(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : wd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = Zn(), v = Ze(p);
  {
    var _ = (k) => {
      var w = Sw(), m = f(w), x = f(m), M = f(x);
      {
        var R = (D) => {
          var S = pw();
          b(D, S);
        };
        G(M, (D) => {
          e(i) && D(R);
        });
      }
      var O = h(M), I = f(O), A = h(O, 3);
      {
        var z = (D) => {
          var S = mw(), N = f(S);
          L(() => C(N, t.screen.heading[1])), b(D, S);
        };
        G(A, (D) => {
          t.screen.heading[1] && D(z);
        });
      }
      var F = h(m);
      xt(F, 21, a, Na, (D, S, N) => {
        const H = /* @__PURE__ */ W(() => e(c).get(e(S).key));
        var X = kw();
        let j;
        var ee = f(X);
        {
          var V = ($) => {
            const be = /* @__PURE__ */ W(() => l().has(e(S).key));
            var ue = bw(), we = f(ue);
            let Xe;
            var rt = f(we);
            {
              var Ee = (Me) => {
                var We = _w();
                b(Me, We);
              };
              G(rt, (Me) => {
                e(be) && Me(Ee);
              });
            }
            L(
              (Me) => {
                Xe = Ge(we, 1, "check svelte-1v3p82v", null, Xe, { on: e(be) }), ve(we, "aria-checked", e(be)), ve(we, "aria-label", `Tick ${Me ?? ""}`);
              },
              [() => u(e(S))]
            ), J("click", we, (Me) => {
              Me.stopPropagation(), t.oncheck(e(S), N, Me.shiftKey);
            }), b($, ue);
          };
          G(ee, ($) => {
            e(i) && $(V);
          });
        }
        var oe = h(ee), ae = f(oe), de = f(ae);
        {
          var q = ($) => {
            var be = ww(), ue = f(be);
            L(() => {
              ve(be, "aria-label", d[e(H)]), ve(ue, "d", e(H) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), b($, be);
          };
          G(de, ($) => {
            e(H) && $(q);
          });
        }
        var Y = h(ae, 2);
        {
          var te = ($) => {
            var be = yw(), ue = f(be);
            L(
              (we) => {
                ve(be, "aria-pressed", o() === e(S).key), C(ue, we);
              },
              [() => u(e(S))]
            ), b($, be);
          }, U = ($) => {
            var be = fn();
            L((ue) => C(be, ue), [() => u(e(S))]), b($, be);
          };
          G(Y, ($) => {
            t.screen.sheet !== !1 ? $(te) : $(U, -1);
          });
        }
        var pe = h(oe), Se = f(pe), ce = h(pe), fe = f(ce), _e = h(ce);
        {
          var Ke = ($) => {
            var be = xw(), ue = f(be);
            L(() => C(ue, e(S).detail ?? "")), b($, be);
          };
          G(_e, ($) => {
            t.screen.heading[1] && $(Ke);
          });
        }
        L(
          ($, be) => {
            j = Ge(X, 1, "svelte-1v3p82v", null, j, {
              picked: o() === e(S).key,
              clickable: t.screen.sheet !== !1
            }), Ge(ae, 1, `mark ${e(H) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(ae, "title", d[e(H)] ?? ""), C(Se, $), C(fe, be);
          },
          [() => gt(e(S).paths), () => Jn(e(S).bytes)]
        ), J("click", X, () => t.onpick(e(S))), b(D, X);
      }), L(() => C(I, t.screen.heading[0] ?? "")), b(k, w);
    };
    G(v, (k) => {
      a().length && k(_);
    });
  }
  b(n, p), Dt();
}
jt(["click"]);
var Ew = /* @__PURE__ */ Xn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Tw = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), Aw = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Rw = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function su(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, !1), r = se(t, "action", 3, null), s = se(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function u() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  mn(() => (u(), i));
  var c = Rw();
  let d;
  var p = f(c);
  {
    var v = (R) => {
      var O = Ew();
      b(R, O);
    };
    G(p, (R) => {
      a() && R(v);
    });
  }
  var _ = h(p, 2), k = f(_), w = h(_, 2);
  {
    var m = (R) => {
      var O = Tw(), I = f(O);
      L(() => C(I, r().label)), J("click", O, () => {
        r().run(), s()();
      }), b(R, O);
    };
    G(w, (R) => {
      r() && R(m);
    });
  }
  var x = h(w, 2);
  {
    var M = (R) => {
      var O = Aw();
      J("click", O, () => s()()), b(R, O);
    };
    G(x, (R) => {
      a() && R(M);
    });
  }
  Tn(c, (R) => An?.(R)), L(() => {
    d = Ge(c, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), C(k, t.text);
  }), Ot("pointerenter", c, i), Ot("pointerleave", c, u), J("focusin", c, i), J("focusout", c, u), wa(1, c, () => Ls, () => ({ duration: 180 })), wa(2, c, () => Ls, () => ({ duration: 120 })), b(n, c), Dt();
}
jt(["focusin", "focusout", "click"]);
var Pw = /* @__PURE__ */ Xn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), zw = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), Ow = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), Cw = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), Lw = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), Nw = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Iw = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Dw = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), jw = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Fw = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Bw = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Hw(n, t) {
  It(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ Z(Ft(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Z(Ft(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Z(Ft(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Z(Ft(/* @__PURE__ */ new Set()));
  async function d(x) {
    g(u, new Set(e(u)).add(x), !0);
    const M = await t.onload(x), R = new Map(e(l)), O = new Set(e(c));
    M ? (R.set(x, M), O.delete(x)) : O.add(x), g(l, R, !0), g(c, O, !0), g(u, new Set([...e(u)].filter((I) => I !== x)), !0);
  }
  function p(x) {
    if (e(i).has(x)) {
      g(i, new Set([...e(i)].filter((M) => M !== x)), !0);
      return;
    }
    g(i, new Set(e(i)).add(x), !0), e(l).has(x) || d(x);
  }
  let v = -1;
  zt(() => {
    const x = a();
    if (x !== v) {
      v = x, e(i).has(t.root) || g(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const _ = /* @__PURE__ */ W(() => {
    const x = [], M = (A, z, F, D, S, N) => {
      const H = e(l).get(A), X = e(i).has(A);
      if (x.push({
        key: A,
        name: z,
        depth: F,
        paths: D,
        bytes: S,
        deeper: N,
        expanded: X,
        here: H?.here ?? null,
        truncated: !!H?.truncated,
        loading: e(u).has(A),
        failed: e(c).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ri(r(), A)
      }), !(!X || !H))
        for (const j of H.children)
          M(j.path, j.name, F + 1, j.paths, j.bytes, j.deeper);
    }, R = e(l).get(t.root), O = R ? R.children.reduce((A, z) => A + z.paths, 0) + R.here.paths : 0, I = R ? R.children.reduce((A, z) => A + z.bytes, 0) + R.here.bytes : 0;
    return M(t.root, t.root, 0, O, I, !0), x;
  }), k = 8;
  var w = Bw(), m = h(f(w), 2);
  xt(m, 17, () => e(_), (x) => x.key, (x, M) => {
    var R = Fw(), O = Ze(R);
    let I;
    var A = f(O);
    let z;
    var F = h(A, 2);
    {
      var D = (ce) => {
        var fe = zw(), _e = f(fe);
        {
          var Ke = (be) => {
            var ue = fn("…");
            b(be, ue);
          }, $ = (be) => {
            var ue = Pw(), we = f(ue);
            L(() => ve(we, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), b(be, ue);
          };
          G(_e, (be) => {
            e(M).loading ? be(Ke) : be($, -1);
          });
        }
        L(() => {
          ve(fe, "aria-expanded", e(M).expanded), ve(fe, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ve(fe, "title", e(M).expanded ? "Close" : "Open");
        }), J("click", fe, () => p(e(M).key)), b(ce, fe);
      }, S = (ce) => {
        var fe = Ow();
        b(ce, fe);
      };
      G(F, (ce) => {
        e(M).deeper ? ce(D) : ce(S, -1);
      });
    }
    var N = h(F, 2);
    {
      var H = (ce) => {
        var fe = Cw(), _e = f(fe);
        L(() => C(_e, e(M).key)), b(ce, fe);
      }, X = (ce) => {
        var fe = Lw(), _e = f(fe);
        L(() => {
          ve(fe, "title", `Show the kept files in ${e(M).key ?? ""}`), C(_e, e(M).name);
        }), J("click", fe, () => t.onpick(e(M))), b(ce, fe);
      };
      G(N, (ce) => {
        e(M).depth === 0 ? ce(H) : ce(X, -1);
      });
    }
    var j = h(N, 2), ee = f(j), V = h(j, 2), oe = f(V), ae = h(V, 2), de = f(ae);
    {
      var q = (ce) => {
        var fe = Nw();
        L(() => {
          fe.disabled = o() || e(M).excluded, ve(fe, "aria-label", `Exclude ${e(M).name ?? ""}`), ve(fe, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), J("click", fe, () => t.onexclude(e(M))), b(ce, fe);
      };
      G(de, (ce) => {
        e(M).depth > 0 && ce(q);
      });
    }
    var Y = h(O, 2);
    {
      var te = (ce) => {
        var fe = Iw();
        let _e;
        L((Ke) => _e = Ut(fe, "", _e, Ke), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), b(ce, fe);
      }, U = (ce) => {
        var fe = Dw();
        let _e;
        var Ke = f(fe);
        L(
          ($, be, ue) => {
            _e = Ut(fe, "", _e, $), C(Ke, `${be ?? ""} files directly inside · ${ue ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
            }),
            () => gt(e(M).here.paths),
            () => Jn(e(M).here.bytes)
          ]
        ), b(ce, fe);
      };
      G(Y, (ce) => {
        e(M).expanded && e(M).failed ? ce(te) : e(M).expanded && e(M).here && e(M).here.paths > 0 && ce(U, 1);
      });
    }
    var pe = h(Y, 2);
    {
      var Se = (ce) => {
        var fe = jw();
        let _e;
        L((Ke) => _e = Ut(fe, "", _e, Ke), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), b(ce, fe);
      };
      G(pe, (ce) => {
        e(M).truncated && ce(Se);
      });
    }
    L(
      (ce, fe, _e) => {
        I = Ge(O, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), z = Ut(A, "", z, ce), C(ee, fe), C(oe, _e);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, k) * 11}px` }),
        () => gt(e(M).paths),
        () => Jn(e(M).bytes)
      ]
    ), b(x, R);
  }), b(n, w), Dt();
}
jt(["click"]);
var qw = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), Ww = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Yw = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Uw = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Kw = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Gw = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), Xw = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Vw = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Zw(n, t) {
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
        ["headerSide", "Sides", 0, (H) => Math.floor(H / 2), 1],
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
  let i = /* @__PURE__ */ Z(Ft(Wh())), u = /* @__PURE__ */ Z(!0), c = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(Ft(bi())), p = /* @__PURE__ */ Z(Ft(window.innerWidth));
  const v = (H) => e(d) === "light" ? H.light : H.dark, _ = (H) => H in $r ? $r : hr, k = (H) => `rgba(${H.r}, ${H.g}, ${H.b}, ${H.a})`, w = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  mn(() => {
    const H = localStorage.getItem(a);
    if (H)
      try {
        g(i, _l(JSON.parse(H)), !0);
        return;
      } catch {
      }
    _i();
  });
  function m(H) {
    g(i, _l({ ...e(i), ...H }), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(c, !1);
  }
  function x(H) {
    g(i, _l(H), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(c, !1);
  }
  function M(H) {
    m({ [H]: _(H)[H] });
  }
  function R() {
    g(d, wi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(w)), g(c, !0);
  }
  var I = Vw();
  let A;
  var z = f(I), F = h(f(z), 4), D = f(F), S = h(z, 2);
  {
    var N = (H) => {
      var X = Xw();
      {
        const Xe = (Ee, Me = Xt, We = Xt, Ye = Xt) => {
          var ut = qw();
          let st;
          L(() => {
            st = Ge(ut, 1, "undo svelte-1hh0fwb", null, st, { idle: !We() }), ve(ut, "aria-label", `Reset ${Me() ?? ""}`);
          }), J("click", ut, function(...At) {
            Ye()?.apply(this, At);
          }), b(Ee, ut);
        };
        var j = h(f(X), 2);
        xt(j, 17, () => r, Na, (Ee, Me) => {
          var We = Yw(), Ye = f(We), ut = f(Ye), st = h(Ye, 2), At = f(st), Ie = h(st, 2);
          xt(Ie, 17, () => e(Me).rows, Na, ($e, ge) => {
            var xe = /* @__PURE__ */ W(() => rs(e(ge), 5));
            let Ae = () => e(xe)[0], Be = () => e(xe)[1], nt = () => e(xe)[2], lt = () => e(xe)[3], kt = () => e(xe)[4];
            const le = /* @__PURE__ */ W(() => e(i)[Ae()] !== _(Ae())[Ae()]), ie = /* @__PURE__ */ W(() => typeof lt() == "function" ? lt()(e(p)) : lt());
            var Ce = Ww();
            let De;
            var pt = f(Ce), yt = f(pt), He = h(pt, 2), Oe = h(He, 2), dt = h(Oe, 2);
            Xe(dt, Be, () => e(le), () => () => M(Ae())), L(() => {
              De = Ge(Ce, 1, "row svelte-1hh0fwb", null, De, { moved: e(le) }), C(yt, Be()), ve(He, "min", nt()), ve(He, "max", e(ie)), ve(He, "step", kt()), ve(He, "aria-label", Be()), fr(He, e(i)[Ae()]), ve(Oe, "min", nt()), ve(Oe, "max", e(ie)), ve(Oe, "step", kt()), ve(Oe, "aria-label", `${Be() ?? ""} value`), fr(Oe, e(i)[Ae()]);
            }), J("input", He, (mt) => m({ [Ae()]: Number(mt.currentTarget.value) })), J("input", Oe, (mt) => m({ [Ae()]: Number(mt.currentTarget.value) })), b($e, Ce);
          }), L(() => {
            C(ut, e(Me).title), C(At, e(Me).note);
          }), b(Ee, We);
        });
        var ee = h(j, 2), V = f(ee), oe = h(ee, 2), ae = f(oe), de = h(oe, 2);
        xt(de, 17, () => qh, Na, (Ee, Me) => {
          const We = /* @__PURE__ */ W(() => v(e(Me))), Ye = /* @__PURE__ */ W(() => e(i)[e(We)]), ut = /* @__PURE__ */ W(() => e(Me).base[e(We)]);
          var st = Kw(), At = f(st), Ie = f(At), $e = h(Ie), ge = f($e), xe = h(At, 2), Ae = f(xe), Be = h(xe, 2);
          xt(Be, 17, () => o, Na, (le, ie) => {
            var Ce = /* @__PURE__ */ W(() => rs(e(ie), 3));
            let De = () => e(Ce)[0], pt = () => e(Ce)[1], yt = () => e(Ce)[2];
            const He = /* @__PURE__ */ W(() => e(Ye)[De()] !== e(ut)[De()]);
            var Oe = Uw();
            let dt;
            var mt = f(Oe), St = f(mt), _t = h(mt, 2), Q = h(_t, 2), ke = h(Q, 2);
            Xe(ke, pt, () => e(He), () => () => m({
              [e(We)]: { ...e(Ye), [De()]: e(ut)[De()] }
            })), L(() => {
              dt = Ge(Oe, 1, "row svelte-1hh0fwb", null, dt, { moved: e(He) }), C(St, pt()), ve(_t, "max", yt()), ve(_t, "step", yt() === 1 ? 0.01 : 1), ve(_t, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${pt() ?? ""}`), fr(_t, e(Ye)[De()]), ve(Q, "max", yt()), ve(Q, "step", yt() === 1 ? 0.01 : 1), ve(Q, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${pt() ?? ""} value`), fr(Q, e(Ye)[De()]);
            }), J("input", _t, (Fe) => m({
              [e(We)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), J("input", Q, (Fe) => m({
              [e(We)]: {
                ...e(Ye),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), b(le, Oe);
          });
          var nt = h(Be, 2);
          let lt;
          var kt = f(nt);
          L(
            (le, ie) => {
              C(Ie, `${s[e(Me).dark].title ?? ""} `), C(ge, e(d)), C(Ae, s[e(Me).dark].note), lt = Ut(nt, "", lt, le), C(kt, ie);
            },
            [
              () => ({ background: k(e(Ye)) }),
              () => k(e(Ye))
            ]
          ), b(Ee, st);
        });
        var q = h(de, 2), Y = h(f(q), 4);
        let rt;
        var te = f(Y), U = f(te), pe = h(te, 2);
        Xe(pe, () => "Blur at the edge", () => e(i).blurEdge !== $r.blurEdge, () => () => M("blurEdge"));
        var Se = h(q, 2), ce = h(f(Se), 4);
        xt(ce, 21, () => l, Na, (Ee, Me) => {
          var We = /* @__PURE__ */ W(() => rs(e(Me), 2));
          let Ye = () => e(We)[0], ut = () => e(We)[1];
          var st = Gw(), At = f(st), Ie = f(At), $e = h(At);
          L(() => {
            C(Ie, Ye()), C($e, ` — ${ut() ?? ""}`);
          }), b(Ee, st);
        });
        var fe = h(Se, 2), _e = h(f(fe), 4), Ke = f(_e), $ = h(Ke, 2), be = h($, 2), ue = f(be), we = h(_e, 2);
        L(() => {
          C(V, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), C(ae, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), rt = Ge(Y, 1, "row toggle svelte-1hh0fwb", null, rt, { moved: e(i).blurEdge !== $r.blurEdge }), Ch(U, e(i).blurEdge), C(ue, e(c) ? "Copied" : "Copy"), fr(we, e(w));
        }), J("click", oe, R), J("change", U, (Ee) => m({ blurEdge: Ee.currentTarget.checked })), J("click", Ke, () => x(hr)), J("click", $, () => x($r)), J("click", be, O);
      }
      b(H, X);
    };
    G(S, (H) => {
      e(u) && H(N);
    });
  }
  L(() => {
    A = Ge(I, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(u) }), ve(F, "title", e(u) ? "Fold away" : "Open"), C(D, e(u) ? "–" : "+");
  }), sd("innerWidth", (H) => g(p, H, !0)), J("click", F, () => g(u, !e(u))), b(n, I), Dt();
}
jt(["click", "input", "change"]);
function Cl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Jw(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Qw(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var $w = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), ey = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), ty = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), ny = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), ay = /* @__PURE__ */ E("<h2> </h2>"), ry = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), sy = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), oy = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), ly = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), iy = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), cy = /* @__PURE__ */ E("<!> <!> <!>", 1), uy = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), dy = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), fy = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), hy = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), vy = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), gy = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), py = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), my = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), _y = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), by = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), wy = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), yy = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), xy = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function ky(n, t) {
  It(t, !0);
  const a = location.pathname === "/tune", r = new Ap("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? t0 : hm);
  let o = /* @__PURE__ */ Z("grid"), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(
    null
    // screen 6's drill-down
  ), u = /* @__PURE__ */ Z(Ft([])), c = /* @__PURE__ */ Z(null), d = /* @__PURE__ */ Z(null), p = /* @__PURE__ */ Z(Ft(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ Z(null), _ = /* @__PURE__ */ Z(null), k = /* @__PURE__ */ Z(null), w = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(null), x = /* @__PURE__ */ Z(!1), M = /* @__PURE__ */ Z(!1), R = /* @__PURE__ */ Z(!1), O = /* @__PURE__ */ Z(!1), I = /* @__PURE__ */ Z(Ft({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ Z(null), z = /* @__PURE__ */ Z(null), F = /* @__PURE__ */ Z(null), D = /* @__PURE__ */ Z(0);
  function S() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let N = /* @__PURE__ */ Z(null), H = /* @__PURE__ */ Z(Ft(S())), X = /* @__PURE__ */ Z("newest");
  const j = /* @__PURE__ */ W(() => e(X) === "newest" || e(X) === "oldest");
  let ee = /* @__PURE__ */ Z(Ft(
    Zp()
    // how much each style counts in Best photos, remembered too
  ));
  const V = /* @__PURE__ */ W(() => e(N)?.mix?.sorts.includes(e(X)) ? e(N).mix.groups : null);
  let oe = /* @__PURE__ */ Z(Ft(
    Qv()
    // "above" their days, "beside" them, or "off"
  )), ae = /* @__PURE__ */ Z(Ft(vw())), de = /* @__PURE__ */ Z(Ft(
    I1()
    // how large the photographs are drawn, remembered too
  )), q = /* @__PURE__ */ Z(null), Y = /* @__PURE__ */ Z(null), te = /* @__PURE__ */ Z(null), U = /* @__PURE__ */ Z(null), pe = /* @__PURE__ */ Z(Ft({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ W(() => e(te) ? e(U) : e(Y)), ce = /* @__PURE__ */ W(() => e(te) ? e(pe) : e(I)), fe = /* @__PURE__ */ W(() => e(o) === "grid" && !e(te) && e(I).total === null ? e(z) : null);
  let _e = /* @__PURE__ */ Z(null), Ke = /* @__PURE__ */ Z(!1), $ = /* @__PURE__ */ Z(Ft([])), be = /* @__PURE__ */ Z(null), ue = null;
  const we = /* @__PURE__ */ W(() => gc[e(l)]), Xe = /* @__PURE__ */ W(() => e(we).table !== !1), rt = /* @__PURE__ */ W(() => e(Xe) || e(we).tree === !0), Ee = /* @__PURE__ */ W(() => e(we).sheet !== !1 && (e(d) !== null || !e(rt))), Me = /* @__PURE__ */ W(() => ({
    sort: e(X),
    ...e(V) && { mix: bc(_c(e(ee), e(V))) },
    ...Object.fromEntries(Object.entries(e(H)).filter(([, P]) => P.length > 0))
  })), We = /* @__PURE__ */ W(() => ({ ...e(Me), ...Ol(e(ae)) })), Ye = /* @__PURE__ */ W(() => e(H).kind?.length ? { kind: e(H).kind } : {}), ut = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e(te)?.day, ...e(Ye) })), st = /* @__PURE__ */ W(() => ({ ...e(ut), ...Ol(e(ae)) })), At = /* @__PURE__ */ W(() => e(ae).on ? "deck" : "plain"), Ie = /* @__PURE__ */ W(() => e($).map((P) => P.key)), $e = /* @__PURE__ */ W(() => K_(e($))), ge = /* @__PURE__ */ W(() => Fd(e(ae)));
  zt(() => {
    e(ge), gn(() => {
      g($, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && g(F, null);
    });
  }), zt(() => {
    e(We), gn(() => {
      g(be, null);
    });
  });
  const xe = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ae = /* @__PURE__ */ W(() => xe(e(Me))), Be = /* @__PURE__ */ W(() => xe(e(We))), nt = /* @__PURE__ */ W(() => e(we).rule === !1 || e(p).size === 0 ? [] : e(u).filter((P) => e(p).has(P.key)).map((P) => e(we).toRule(P, e(i))).filter((P) => P && wd(e(_)?.rules ?? [], P) !== "exclude")), lt = /* @__PURE__ */ W(() => (e(_)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), kt = yv();
  function le(P, he = null) {
    const { text: Pe, again: vt, soon: Lt } = b0(P, yn);
    if (yn && he && vt && e(o) === "grid" && !e(te) && e(I).total === null) {
      const $t = String(P).includes("/api/") ? "Your photos did not load" : Pe;
      g(
        z,
        {
          text: $t,
          soon: Lt,
          retries: new Set(e(z)?.retries).add(he)
        },
        !0
      );
      return;
    }
    const rn = new Set(e(A)?.retries);
    he && vt && rn.add(he), g(A, { text: Pe, retries: rn }, !0);
  }
  function ie() {
    const { retries: P } = e(A);
    g(A, null);
    for (const he of P) he();
  }
  function Ce() {
    for (const P of e(z).retries) P();
  }
  zt(() => {
    if (!e(fe)?.soon) return;
    const P = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(P);
  });
  async function De(P, he = null) {
    try {
      return e(A)?.retries.size || g(A, null), await P();
    } catch (Pe) {
      return le(Pe, he), null;
    }
  }
  function pt(P, { undo: he = null } = {}) {
    g(F, { text: P, undo: he }, !0);
  }
  const yt = () => e(Se)?.refresh();
  async function He(P) {
    const he = await P;
    return e(A)?.retries.has(yt) && g(A, null), he;
  }
  function Oe({ error: P, ...he }) {
    return P && le(P, yt), he;
  }
  const dt = dd(
    () => {
      g(M, !0), De(async () => {
        const P = e(d), he = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Pe, value: vt } = await kt(() => Ht.counts(P, he));
        Pe || (g(_, vt, !0), g(k, P, !0));
      }).finally(() => {
        g(M, !1);
      });
    },
    220
  );
  async function mt() {
    g(w, "loading");
    const P = await De(() => Ht.files());
    g(w, P, !0), g(x, !1), g(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function St(P = !1) {
    if (e(o) !== "triage" || !e(Xe)) {
      g(u, [], !0);
      return;
    }
    g(O, !0);
    const he = e(we).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (he.live = "1");
    const Pe = await De(() => Ht.screen(e(we).name, he));
    g(u, Pe?.rows ?? [], !0), g(O, !1);
  }
  let _t = !1;
  zt(() => {
    e(l), e(o), gn(() => {
      g(c, null), g(d, null), g(i, null), bt(), e(o) === "triage" && (St(), dt.now(), _t || (_t = !0, mt()));
    });
  }), zt(() => {
    e(i), gn(() => {
      e(o) === "triage" && (bt(), St());
    });
  });
  async function Q() {
    await De(
      async () => {
        g(N, await Ht.facets(), !0);
      },
      Q
    );
  }
  mn(Q), zt(() => {
    if (!e(N)) return;
    const P = e(N).stacking?.levels ?? [];
    gn(() => {
      const he = gw(e(ae), P);
      he !== e(ae) && g(ae, ru(he), !0);
    });
  });
  function ke(P, he) {
    g(H, { ...e(H), [P]: he }, !0);
  }
  function Fe(P) {
    if (e(we).sheet !== !1) {
      if (e(we).drill && !e(i)) {
        g(c, P.key, !0), g(
          d,
          {
            ...e(we).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), g(i, P.key, !0), dt();
        return;
      }
      g(c, P.key, !0), g(
        d,
        {
          ...e(we).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), dt();
    }
  }
  function et(P, he, Pe) {
    const vt = new Set(e(p)), Lt = !vt.has(P.key), rn = Pe && e(v) !== null ? e(u).findIndex((an) => an.key === e(v)) : -1, [$t, en] = rn < 0 ? [he, he] : rn < he ? [rn, he] : [he, rn];
    for (let an = $t; an <= en; an++)
      Lt ? vt.add(e(u)[an].key) : vt.delete(e(u)[an].key);
    g(p, vt, !0), g(v, P.key, !0);
  }
  function bt() {
    g(p, /* @__PURE__ */ new Set(), !0), g(v, null);
  }
  function wt(P) {
    g(d, P, !0), g(
      c,
      null
      // it no longer corresponds to a row
    ), dt();
  }
  function ft(P = !1) {
    g(d, null), g(c, null), P && g(i, null), dt.now();
  }
  async function Rt() {
    g(
      x,
      !0
      // the distinct-content number now says so on its face
    ), fi(D), await St(), dt.now();
  }
  async function Le() {
    if (!e(d)) return;
    g(R, !0);
    const P = e(d).at === "end" ? void 0 : 0, he = await De(() => Ht.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      },
      P
    ));
    g(R, !1), he && (g(d, null), g(c, null), await Rt());
  }
  async function me() {
    const P = e(nt);
    if (!P.length) {
      bt();
      return;
    }
    g(R, !0);
    for (const he of P)
      if (!await De(() => Ht.addRule({
        column: he.column,
        op: he.op,
        value: he.value,
        decision: "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      }))) break;
    g(R, !1), bt(), g(d, null), g(c, null), await Rt();
  }
  async function Re(P) {
    if (!P || Ri(e(lt), P)) return;
    g(R, !0);
    const he = await De(() => Ht.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(we).id} ${e(we).title}`
    }));
    g(R, !1), he && await Rt();
  }
  const Ve = (P) => Re(bd(P.p ?? "")), Ne = (P) => Re(P.key);
  async function ht(P) {
    g(R, !0), await De(() => Ht.deleteRule(P.id)), g(R, !1), await Rt();
  }
  async function Tt(P, he) {
    g(R, !0), await De(() => Ht.moveRule(P.id, he)), g(R, !1), await Rt();
  }
  async function it() {
    await De(async () => {
      g(N, await Ht.facets(), !0);
    });
  }
  async function ot(P, he) {
    const Pe = await De(() => Ht.override(P.s, he));
    return Pe ? (g(x, !0), dt(), Pe.decision) : P.o ?? null;
  }
  let Et = /* @__PURE__ */ Z(null);
  const ct = 15e3;
  let Je = !1;
  const Qe = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Pt = yn && g0() && (Qe || navigator.serviceWorker.controller) ? p0({
    onState: (P) => g(Et, P, !0),
    onSaid: Bt,
    views: Kt
  }) : null;
  function Kt() {
    const P = Ol(e(ae)), he = (Pe) => ({
      sort: Pe,
      ...e(N)?.mix?.sorts.includes(Pe) && { mix: bc(_c(e(ee), e(N).mix.groups)) }
    });
    return [
      () => Xl("/api/facets"),
      ...[
        { ...he("newest"), ...P },
        { ...he("oldest"), ...P },
        { ...he("best"), ...P },
        ...e(ae).on ? [he("newest")] : []
      ].map((Pe) => (vt) => Xl("/api/photos", dn(Pe, vt)))
    ];
  }
  function Bt({ signedOut: P, released: he, changed: Pe }) {
    P ? location.replace("/login") : he && performance.now() < ct && !e(q) && !e(_e) && !e(Ke) && !e(te) && !window.scrollY ? location.reload() : Pe && (Je = !0, ln());
  }
  async function ln() {
    !Je || e(q) || (Je = !1, e(te) && e(Y)?.refresh(), e(Se)?.refresh(), g(N, await Ht.facets().catch(() => null) ?? e(N), !0));
  }
  zt(() => {
    e(q) || gn(ln);
  });
  let un = !1;
  zt(() => {
    un || !Pt || !e(N) || e(I).total === null || (un = !0, Pt.start(Qe).catch(() => {
    }));
  });
  async function Zt() {
    const P = !!Pt?.halt();
    await De(() => Ht.signOut(P)) === null && Pt?.resume();
  }
  const dn = (P, he) => ({ limit: he ? 1e3 : 200, ...P, ...he || {} });
  async function Rn(P) {
    if (e(o) !== "grid") return Ht.page(e(d), P);
    const he = e(Be), Pe = await He(Ht.photos(dn(e(We), P)));
    return e($).length && he === e(Be) && g($, Y_(e($), Pe.photos.map(ps)), !0), Pe;
  }
  const va = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function sa(P, he, Pe, vt = !1) {
    if (e(o) === "grid") {
      if (e(Ke) && !e(te)) {
        if (vt && e(be) !== null) {
          const Lt = e(Y)?.itemsBetween(e(be), Pe) ?? [];
          g($, Tl(e($), Lt.map(ps), !hn(P)), !0);
        } else
          g($, Lc(e($), ps(P)), !0);
        g(be, Pe, !0);
        return;
      }
      xn(P, he, Pe);
      return;
    }
    De(() => Ht.revealOrigin(P.id));
  }
  function xn(P, he, Pe) {
    g(
      q,
      {
        name: P.k ?? null,
        frames: va(P),
        cover: P.id,
        origin: he && lw(he),
        prints: he ? iw(he) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const hn = (P) => e($).some((he) => he.key === Qo(P));
  function Pn(P, he) {
    ue = {
      from: e($),
      adding: P === null || !hn(P)
    }, he !== null && g(be, he, !0);
  }
  function Ba(P) {
    g($, Tl(ue.from, P.map(ps), ue.adding), !0);
  }
  function sn() {
    ue = null;
  }
  function Vt() {
    g($, [], !0), g(be, null);
  }
  function Jt() {
    const P = e($);
    Vt(), !(P.length < 2) && pt("Selection cleared", {
      undo: () => {
        g(Ke, !0), g($, P, !0);
      }
    });
  }
  function Qn(P, he) {
    g(Ke, !0), g($, Lc(e($), ps(P)), !0), g(be, he, !0);
  }
  async function $n(P, he = !1) {
    const Pe = e(Be), { from: vt, items: Lt } = await e(Y)?.dayAround(P) ?? { from: P, items: [] };
    !Lt.length || Pe !== e(Be) || (g(Ke, !0), g($, Tl(e($), Lt.map(ps), he || !Lt.every(hn)), !0), g(be, vt, !0));
  }
  function _n(P, he) {
    e(Ke) ? $n(he) : P && Mt({ day: P }, he);
  }
  const oa = /* @__PURE__ */ W(() => e(q) !== null && Cl(e(q).at, -1, e(ce).count, e(ce).exhausted) !== null), tr = /* @__PURE__ */ W(() => e(q) !== null && Cl(e(q).at, 1, e(ce).count, e(ce).exhausted) !== null), Un = 120;
  let je = !1, ga = 0;
  async function Ir(P, he = !1) {
    const Pe = performance.now();
    if (!e(q) || je || he && Pe - ga < Un) return;
    const vt = Cl(e(q).at, P, e(ce).count, e(ce).exhausted);
    if (vt !== null) {
      ga = Pe, je = !0;
      try {
        const Lt = await e(Se)?.walkTo(vt);
        if (!Lt || !e(q)) return;
        xn(Lt.item, Lt.tile, vt), e(q).still = !0;
      } finally {
        je = !1;
      }
    }
  }
  zt(() => {
    const P = e(q)?.at;
    if (P === void 0 || yn && !e(q).still) return;
    const he = setTimeout(
      () => {
        for (const Pe of [P + 1, P - 1]) {
          const vt = Pe >= 0 && Pe < e(ce).count ? e(Se)?.tileAt(Pe)?.item : null;
          vt && !(yn && vt.m) && (new Image().src = Ko(vt.s));
        }
      },
      200
    );
    return () => clearTimeout(he);
  });
  async function Dr() {
    const P = e(q)?.at ?? null;
    g(q, null), await Cr(), P !== null && e(Se)?.focusTile(P);
  }
  function yr(P) {
    De(() => Ht.revealPhoto(P.id));
  }
  let la = /* @__PURE__ */ Z(!1);
  const jr = (P) => xr(() => Ht.fixStack(P));
  async function xr(P) {
    if (e(la)) return !1;
    g(la, !0);
    try {
      return await De(async () => (await P(), !0)) ? (e(
        te
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(Se)?.refresh(), !0) : !1;
    } finally {
      g(la, !1);
    }
  }
  async function nr(P, he) {
    const { frames: Pe, cover: vt, taken: Lt } = e(q), rn = P === "cover" ? I0(Pe, he) : P === "remove" ? D0(he) : j0(Pe, Lt);
    if (!await jr(rn)) return;
    pt(P === "reset" && Pe.length === 1 ? "Put back in its stack" : Fr[P]);
    const $t = P === "remove" ? Pe.filter((an) => an.id !== he.id) : Pe, en = P === "cover" ? he : $t.find((an) => an.id === vt) ?? $t[0];
    await fs(en) && (e(q).taken = P === "remove" ? [...Lt, he.s] : P === "reset" ? [] : Lt);
  }
  async function fs(P) {
    if (!e(q)) return !1;
    const he = P ? await e(Se)?.indexOf(P.id) ?? -1 : -1;
    if (!e(q)) return !1;
    if (he < 0)
      return g(q, null), !1;
    const { item: Pe, tile: vt } = e(Se).tileAt(he);
    return xn(Pe, vt, he), e(q).still = !0, !0;
  }
  const Fr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Br = "out", ar = /* @__PURE__ */ W(() => e(H).kind?.includes(Br) ?? !1);
  async function Hr(P, he) {
    if (!await xr(() => Ht.takeOut(P, he))) return !1;
    pt(`${gt(P.length)} ${P.length === 1 ? "photo" : "photos"} ${he ? "taken out" : "put back"}`, { undo: () => Hr(P, !he) }), await Q();
    const Pe = e(N)?.dimensions.find((vt) => vt.name === "kind")?.options ?? [];
    return e(ar) && !Pe.some((vt) => vt.value === Br) && ke("kind", []), !0;
  }
  async function Hs() {
    await Hr(e($).flatMap((P) => P.shas), !e(ar)) && Vt();
  }
  async function qr(P) {
    const { frames: he, cover: Pe } = e(q);
    if (!await Hr([P.s], !e(ar))) return;
    const vt = he.filter((Lt) => Lt.id !== P.id);
    await fs(vt.find((Lt) => Lt.id === Pe) ?? vt[0]);
  }
  let Ha = /* @__PURE__ */ Z([]), ya = !1;
  const Wr = /* @__PURE__ */ W(() => Jw(e($).length ? e(Ha) : [], e(H)));
  zt(() => {
    e($), yn || gn(ia);
  });
  async function ia() {
    if (ya) return;
    ya = !0;
    let P = null;
    try {
      for (; P !== e($); )
        P = e($), g(Ha, P.length ? (await Ht.whoIn(P.flatMap((he) => he.shas))).people : []);
    } catch {
      g(Ha, []);
    } finally {
      ya = !1;
    }
  }
  async function kr({ id: P, name: he }) {
    const Pe = e($).flatMap(($t) => $t.shas);
    let vt;
    if (!await xr(async () => vt = await Ht.notIn(P, Pe))) return;
    Vt(), pt(`${he} taken off ${gt(vt.photos)} ${vt.photos === 1 ? "photo" : "photos"}`, { undo: () => Yr(P, he, Pe, vt) }), await Q();
    const Lt = e(N)?.dimensions.find(($t) => $t.name === "person")?.options ?? [], rn = Qw(e(H), Lt.map(($t) => $t.value));
    rn && ke("person", rn);
  }
  async function Yr(P, he, Pe, vt) {
    await xr(() => Ht.undoNotIn(vt.undo)) && (pt(`${he} put back`), await De(async () => {
      let Lt = !1;
      for (; ; ) {
        const { people: rn, matching: $t } = await Ht.whoIn(Pe);
        if (!$t || rn.find((en) => en.id === P)?.photos >= vt.photos) break;
        Lt = !0, await new Promise((en) => setTimeout(en, 1e3));
      }
      Lt && await e(Se)?.refresh();
    }), await Q());
  }
  async function Ur() {
    const [P] = e($)[0].ids, { photos: he } = e($e);
    if (!await jr(N0(e($)))) return;
    Vt(), pt(`Stacked ${gt(he)} photos`);
    const Pe = await e(Y)?.indexOf(P) ?? -1;
    Pe >= 0 && e(Y).flash(Pe);
  }
  function Qt(P, he, Pe, vt, Lt) {
    g(_e, { item: P, tile: he, at: Pe, x: vt, y: Lt }, !0);
  }
  function Oa() {
    const P = e(_e)?.at ?? null;
    g(_e, null), P !== null && e(Se)?.focusTile(P);
  }
  function Vn({ item: P, tile: he, at: Pe }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => xn(P, he, Pe)
      },
      ...e(te) ? [] : [
        {
          label: "Same day",
          run: () => Mt({ photo: P.id }, Pe)
        }
      ],
      ...yn ? [] : [{ label: "Show in folder", run: () => yr(P) }],
      ...e(te) ? [] : [
        {
          label: hn(P) ? "Deselect" : "Select",
          run: () => Qn(P, Pe)
        }
      ],
      ...e(Ke) && !e(te) && e(j) && e(oe) !== "off" ? [{ label: "Select whole day", run: () => $n(Pe, !0) }] : []
    ];
  }
  const qa = (P) => Ht.day({ photo: P, ...e(Ye) }).catch(() => null), ne = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ze(P, he) {
    const Pe = await De(() => Ht.day({ ...P, ...e(Ye) }), he);
    return Pe && !Pe.day && pt("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let qe = null;
  async function Mt(P, he) {
    const Pe = await ze(P, () => Mt(P, he));
    if (!Pe || e(te)) return;
    const vt = P.photo ?? null;
    g(q, null), qe = he, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: vt, entered: !0 }, "", ne(Pe.day)), g(te, { ...Pe, photo: vt }, !0);
  }
  async function Nt(P) {
    const he = await ze({ day: P }, () => Nt(P));
    !he || !e(te) || (history.replaceState({ ...history.state, photo: null }, "", ne(he.day)), g(te, { ...he, photo: null }, !0));
  }
  function Yt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ne(null)), cn();
  }
  async function cn() {
    g(q, null), g(_e, null), e(te) && (g(te, null), await Cr(), qe !== null && e(Y)?.flash(qe), qe = null);
  }
  async function In() {
    const P = new URLSearchParams(location.search).get("day"), he = P ? await ze({ day: P }, In) : null;
    if (!he) {
      cn();
      return;
    }
    g(q, null), g(_e, null), g(te, { ...he, photo: history.state?.photo ?? null }, !0);
  }
  mn(In), zt(() => {
    const P = e(te)?.photo, he = e(U);
    !P || !he || gn(async () => {
      const Pe = await he.indexOf(P);
      Pe < 0 || e(te)?.photo !== P || (await he.walkTo(Pe), he.flash(Pe));
    });
  });
  const rr = (P) => He(Ht.photos({ limit: 500, ...e(st), ...P || {} }));
  async function Kr() {
    const { photos: P } = e($e);
    try {
      await navigator.clipboard.writeText(X_(
        {
          stacking: e(ae),
          sort: e(X),
          filters: e(H)
        },
        e($)
      )), pt(`Copied the ${P === 1 ? "id" : "ids"} of ${gt(P)} ${P === 1 ? "photo" : "photos"}`);
    } catch {
      g(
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
    P.key !== "Escape" || e(o) !== "grid" || e(q) || e(_e) || document.querySelector(".popover") || (e(te) ? Yt() : e($).length ? Jt() : g(Ke, !1));
  }
  zt(() => {
    document.title = e(te) ? `${gr(e(te).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var vn = xy();
  Ot("popstate", pn, In), Ot("keydown", pn, ca, !0);
  var wn = Ze(vn);
  {
    var Dn = (P) => {
      var he = ty(), Pe = f(he);
      {
        var vt = ($t) => {
          var en = $w();
          b($t, en);
        }, Lt = ($t) => {
          var en = ey(), an = Ze(en), on = f(an), Wa = h(an, 2);
          L(() => C(on, e(fe).text)), J("click", Wa, Ce), b($t, en);
        };
        G(Pe, ($t) => {
          e(fe).soon ? $t(vt) : $t(Lt, -1);
        });
      }
      var rn = h(Pe, 2);
      J("click", rn, Zt), b(P, he);
    }, sr = (P) => {
      var he = Zn(), Pe = Ze(he);
      {
        let vt = /* @__PURE__ */ W(() => e(j) ? e(oe) : null), Lt = /* @__PURE__ */ W(() => !yn && e(ae).on && e($).length > 1 ? Ur : null), rn = /* @__PURE__ */ W(() => Uo ? Hs : null), $t = /* @__PURE__ */ W(() => yn ? Zt : null);
        yh(Pe, () => e(s), (en, an) => {
          an(en, {
            get facets() {
              return e(N);
            },
            get filters() {
              return e(H);
            },
            get sort() {
              return e(X);
            },
            get dates() {
              return e(vt);
            },
            get stacking() {
              return e(ae);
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
              return e(te);
            },
            onday: Nt,
            onleaveday: Yt,
            get selecting() {
              return e(Ke);
            },
            get selectedTally() {
              return e($e);
            },
            onfilter: ke,
            onsort: (on) => g(X, on, !0),
            get mixes() {
              return e(V);
            },
            get mix() {
              return e(ee);
            },
            onmix: (on) => g(ee, Jp(on), !0),
            ondates: (on) => g(oe, $v(on), !0),
            onstack: (on) => g(ae, ru(on), !0),
            get size() {
              return e(de);
            },
            onzoom: (on) => g(de, D1(on), !0),
            onclear: () => g(H, {}, !0),
            onselecting: (on) => {
              g(Ke, on, !0), on || Jt();
            },
            oncopy: Kr,
            get onstackthese() {
              return e(Lt);
            },
            get ontakeout() {
              return e(rn);
            },
            get seeingOut() {
              return e(ar);
            },
            get who() {
              return e(Wr);
            },
            onnot: kr,
            get fixing() {
              return e(la);
            },
            ondeselect: Jt,
            ontriage: () => g(o, "triage"),
            get onsignout() {
              return e($t);
            },
            get keeping() {
              return e(Et);
            },
            onkeep: (on) => Pt.keep(on),
            onlookkeep: () => Pt.look()
          });
        });
      }
      b(P, he);
    };
    G(wn, (P) => {
      e(fe) ? P(Dn) : e(o) === "grid" && P(sr, 1);
    });
  }
  var Gr = h(wn, 2);
  {
    var qs = (P) => {
      Zw(P, {});
    };
    G(Gr, (P) => {
      a && P(qs);
    });
  }
  var Sr = h(Gr, 2);
  let xa;
  var y = f(Sr);
  {
    var T = (P) => {
      var he = uy(), Pe = f(he), vt = h(Pe, 4);
      xt(vt, 21, () => gc, Na, (kn, Fn, Ua) => {
        var bn = ny();
        let ua;
        var Ca = f(bn), or = f(Ca), Bn = h(Ca, 1, !0);
        L(() => {
          ua = Ge(bn, 1, "nav svelte-1n46o8q", null, ua, { on: Ua === e(l) }), ve(bn, "aria-current", Ua === e(l) ? "page" : void 0), C(or, e(Fn).id), C(Bn, e(Fn).title);
        }), J("click", bn, () => g(l, Ua, !0)), b(kn, bn);
      });
      var Lt = h(vt, 2);
      {
        var rn = (kn) => {
          var Fn = ay(), Ua = f(Fn);
          L(() => C(Ua, e(we).picker)), b(kn, Fn);
        };
        G(Lt, (kn) => {
          e(we).picker && kn(rn);
        });
      }
      var $t = h(Lt, 2);
      {
        var en = (kn) => {
          var Fn = cy(), Ua = Ze(Fn);
          {
            var bn = (Bn) => {
              var ea = ly(), ta = f(ea);
              {
                var La = (Ga) => {
                  var Xa = ry(), na = Ze(Xa), Va = /* @__PURE__ */ W(() => ft.bind(null, !0)), Us = h(na, 2), Ks = f(Us);
                  L(() => C(Ks, `in ${e(i) ?? ""}`)), J("click", na, function(...Gs) {
                    e(Va)?.apply(this, Gs);
                  }), b(Ga, Xa);
                }, Ka = (Ga) => {
                  var Xa = oy(), na = Ze(Xa), Va = f(na), Us = h(na, 2);
                  {
                    var Ks = (Gs) => {
                      var Kd = sy();
                      b(Gs, Kd);
                    };
                    G(Us, (Gs) => {
                      e(u)[0]?.scope === "whole inventory" && Gs(Ks);
                    });
                  }
                  L(() => C(Va, e(we).relive)), J("click", na, () => St(!0)), b(Ga, Xa);
                };
                G(ta, (Ga) => {
                  e(we).drill && e(i) ? Ga(La) : Ga(Ka, -1);
                });
              }
              b(Bn, ea);
            };
            G(Ua, (Bn) => {
              (e(we).drill && e(i) || e(we).relive) && Bn(bn);
            });
          }
          var ua = h(Ua, 2);
          {
            var Ca = (Bn) => {
              var ea = iy();
              b(Bn, ea);
            };
            G(ua, (Bn) => {
              e(O) && Bn(Ca);
            });
          }
          var or = h(ua, 2);
          {
            let Bn = /* @__PURE__ */ W(() => e(_)?.rules ?? []);
            Mw(or, {
              get rows() {
                return e(u);
              },
              get screen() {
                return e(we);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(p);
              },
              get rules() {
                return e(Bn);
              },
              get picked() {
                return e(c);
              },
              onpick: Fe,
              oncheck: et
            });
          }
          b(kn, Fn);
        };
        G($t, (kn) => {
          e(Xe) && kn(en);
        });
      }
      var an = h($t, 2);
      {
        var on = (kn) => {
          Hw(kn, {
            get root() {
              return Ns;
            },
            get version() {
              return e(D);
            },
            get excludedDirs() {
              return e(lt);
            },
            get picked() {
              return e(c);
            },
            get busy() {
              return e(R);
            },
            onload: (Fn) => De(() => Ht.tree(Fn)),
            onpick: Fe,
            onexclude: Ne
          });
        };
        G(an, (kn) => {
          e(we).tree && kn(on);
        });
      }
      var Wa = h(an, 2);
      {
        let kn = /* @__PURE__ */ W(() => e(_)?.rules ?? []), Fn = /* @__PURE__ */ W(() => e(_)?.unmatched ?? null);
        W_(Wa, {
          get rules() {
            return e(kn);
          },
          get unmatched() {
            return e(Fn);
          },
          get busy() {
            return e(R);
          },
          ondelete: ht,
          onmove: Tt
        });
      }
      var Ya = h(Wa, 2);
      L_(Ya, { oncomplete: it }), J("click", Pe, () => g(o, "grid")), b(P, he);
    };
    G(y, (P) => {
      e(o) === "triage" && P(T);
    });
  }
  var B = h(y, 2), K = f(B);
  {
    var re = (P) => {
      var he = py(), Pe = Ze(he), vt = f(Pe), Lt = h(Pe, 2), rn = f(Lt), $t = h(Lt, 2);
      Cp($t, {
        get counts() {
          return e(_);
        },
        get files() {
          return e(w);
        },
        get filesAt() {
          return e(m);
        },
        get stale() {
          return e(x);
        },
        get busy() {
          return e(M);
        },
        onfiles: mt
      });
      var en = h($t, 2);
      {
        var an = (bn) => {
          k_(bn, {});
        };
        G(en, (bn) => {
          e(we).name === "dimensions" && bn(an);
        });
      }
      var on = h(en, 2);
      {
        var Wa = (bn) => {
          var ua = dy(), Ca = f(ua), or = f(Ca), Bn = h(Ca, 2), ea = f(Bn);
          {
            var ta = (na) => {
              var Va = fn("Already excluded.");
              b(na, Va);
            }, La = (na) => {
              var Va = fn();
              L(
                (Us, Ks) => C(Va, `Saves ${Us ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ks ?? ""}`),
                [
                  () => gt(e(nt).length),
                  () => e(nt).length < e(p).size ? ` ${gt(e(p).size - e(nt).length)} already excluded.` : ""
                ]
              ), b(na, Va);
            };
            G(ea, (na) => {
              e(nt).length ? na(La, -1) : na(ta);
            });
          }
          var Ka = h(Bn, 2), Ga = f(Ka), Xa = h(Ka, 2);
          L(
            (na, Va) => {
              C(or, `${na ?? ""} ticked`), Ka.disabled = e(R) || !e(nt).length, C(Ga, Va), Xa.disabled = e(R);
            },
            [
              () => gt(e(p).size),
              () => e(R) ? "Saving…" : `Exclude ${gt(e(nt).length)}`
            ]
          ), J("click", Ka, me), J("click", Xa, bt), b(bn, ua);
        };
        G(on, (bn) => {
          e(p).size && bn(Wa);
        });
      }
      var Ya = h(on, 2);
      {
        let bn = /* @__PURE__ */ W(() => e(k) === e(d) ? e(_) : null);
        j_(Ya, {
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
            return e(bn);
          },
          get busy() {
            return e(M);
          },
          onedit: wt,
          onconfirm: Le,
          onclear: ft
        });
      }
      var kn = h(Ya, 2);
      {
        var Fn = (bn) => {
          var ua = fy(), Ca = f(ua), or = f(Ca);
          {
            var Bn = (ta) => {
              var La = fn("No kept files match.");
              b(ta, La);
            }, ea = (ta) => {
              var La = fn();
              L((Ka) => C(La, `${Ka ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => gt(e(I).total ?? e(I).count)]), b(ta, La);
            };
            G(or, (ta) => {
              e(I).exhausted && !e(I).count ? ta(Bn) : ta(ea, -1);
            });
          }
          b(bn, ua);
        }, Ua = (bn) => {
          var ua = gy(), Ca = f(ua);
          {
            var or = (ea) => {
              var ta = hy();
              b(ea, ta);
            }, Bn = (ea) => {
              var ta = vy(), La = Ze(ta), Ka = f(La), Ga = h(La, 2), Xa = f(Ga);
              L(() => {
                C(Ka, `${e(we).prompt ?? ""} on the left`), C(Xa, `Its files appear here${e(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), b(ea, ta);
            };
            G(Ca, (ea) => {
              e(we).sheet === !1 ? ea(or) : ea(Bn, -1);
            });
          }
          b(bn, ua);
        };
        G(kn, (bn) => {
          e(Ee) ? bn(Fn) : bn(Ua, -1);
        });
      }
      L(() => {
        C(vt, e(we).title), C(rn, e(we).blurb);
      }), b(P, he);
    };
    G(K, (P) => {
      e(o) === "triage" && P(re);
    });
  }
  var ye = h(K, 2);
  {
    var Te = (P) => {
      var he = Zn(), Pe = Ze(he);
      fo(Pe, () => e(o), (vt) => {
        {
          let Lt = /* @__PURE__ */ W(() => e(o) === "grid" ? e(ge) : ""), rn = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(_)?.page_paths ?? null), $t = /* @__PURE__ */ W(() => e(o) === "triage"), en = /* @__PURE__ */ W(() => e(o) === "grid" && e(Ke)), an = /* @__PURE__ */ W(() => e(o) === "grid" ? e(At) : "plain"), on = /* @__PURE__ */ W(() => e(o) === "grid" ? e(de) : void 0), Wa = /* @__PURE__ */ W(() => !e(te)), Ya = /* @__PURE__ */ W(() => e(o) === "grid" && e(j) ? e(X) : null), kn = /* @__PURE__ */ W(() => e(o) === "grid" ? Qt : null);
          Yn(
            nu(vt, {
              get key() {
                return e(Ae);
              },
              get grouped() {
                return e(Lt);
              },
              fetchPage: Rn,
              get total() {
                return e(rn);
              },
              get triage() {
                return e($t);
              },
              get excludedDirs() {
                return e(lt);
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
                return e(Wa);
              },
              get dated() {
                return e(Ya);
              },
              get dates() {
                return e(oe);
              },
              onDay: _n,
              get onMenu() {
                return e(kn);
              },
              onActivate: sa,
              onOverride: ot,
              onExcludeFolder: Ve,
              onSweepStart: Pn,
              onSweepMove: Ba,
              onSweepEnd: sn,
              onState: (Fn) => g(I, { ...e(I), ...Oe(Fn) }, !0)
            }),
            (Fn) => g(Y, Fn, !0),
            () => e(Y)
          );
        }
      }), b(P, he);
    };
    G(ye, (P) => {
      (e(Ee) || e(o) === "grid") && P(Te);
    });
  }
  var Ue = h(ye, 2);
  {
    var at = (P) => {
      var he = yy(), Pe = f(he);
      {
        var vt = (en) => {
          var an = my(), on = h(Ze(an), 2);
          J("click", on, Yt), b(en, an);
        }, Lt = (en) => {
          var an = _y(), on = h(Ze(an), 2);
          J("click", on, () => g(H, {}, !0)), b(en, an);
        }, rn = /* @__PURE__ */ W(() => Object.values(e(H)).some((en) => en.length)), $t = (en) => {
          var an = wy(), on = h(Ze(an), 2);
          {
            var Wa = (Ya) => {
              var kn = by();
              J("click", kn, () => location.assign("/add")), b(Ya, kn);
            };
            G(on, (Ya) => {
              yn || Ya(Wa);
            });
          }
          b(en, an);
        };
        G(Pe, (en) => {
          e(te) ? en(vt) : e(rn) ? en(Lt, 1) : en($t, -1);
        });
      }
      b(P, he);
    };
    G(Ue, (P) => {
      e(o) === "grid" && e(ce).total === 0 && !e(ce).loading && P(at);
    });
  }
  var tt = h(Ue, 2);
  {
    var Ct = (P) => {
      {
        let he = /* @__PURE__ */ W(() => JSON.stringify(e(ut)));
        Yn(
          nu(P, {
            get key() {
              return e(he);
            },
            get grouped() {
              return e(ge);
            },
            fetchPage: rr,
            get look() {
              return e(At);
            },
            get tall() {
              return e(de);
            },
            onMenu: Qt,
            onActivate: sa,
            onState: (Pe) => g(pe, { ...e(pe), ...Oe(Pe) }, !0)
          }),
          (Pe) => g(U, Pe, !0),
          () => e(U)
        );
      }
    };
    G(tt, (P) => {
      e(te) && P(Ct);
    });
  }
  var tn = h(Sr, 2);
  {
    var pa = (P) => {
      {
        let he = /* @__PURE__ */ W(() => yn ? null : e(q).name), Pe = /* @__PURE__ */ W(() => e(te) ? null : (rn) => Mt({ photo: rn }, e(q).at)), vt = /* @__PURE__ */ W(() => yn ? null : yr), Lt = /* @__PURE__ */ W(() => Uo ? qr : null);
        __(P, {
          get frames() {
            return e(q).frames;
          },
          get cover() {
            return e(q).cover;
          },
          get origin() {
            return e(q).origin;
          },
          get prints() {
            return e(q).prints;
          },
          get name() {
            return e(he);
          },
          get still() {
            return e(q).still;
          },
          get fixing() {
            return e(la);
          },
          onfix: nr,
          caption: qa,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(oa);
          },
          get forward() {
            return e(tr);
          },
          onstep: Ir,
          get onreveal() {
            return e(vt);
          },
          get ontakeout() {
            return e(Lt);
          },
          get seeingOut() {
            return e(ar);
          },
          onclose: Dr
        });
      }
    };
    G(tn, (P) => {
      e(q) && P(pa);
    });
  }
  var ma = h(tn, 2);
  {
    var nn = (P) => {
      {
        let he = /* @__PURE__ */ W(() => Vn(e(_e)));
        Ti(P, {
          get x() {
            return e(_e).x;
          },
          get y() {
            return e(_e).y;
          },
          get items() {
            return e(he);
          },
          onclose: Oa
        });
      }
    };
    G(ma, (P) => {
      e(_e) && P(nn);
    });
  }
  var jn = h(ma, 2);
  let Ws;
  var Ys = f(jn);
  {
    var Wd = (P) => {
      {
        let he = /* @__PURE__ */ W(() => e(A)?.text), Pe = /* @__PURE__ */ W(() => e(A)?.retries.size ? { label: "Try again", run: ie } : null);
        su(P, {
          error: !0,
          get text() {
            return e(he);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => g(A, null)
        });
      }
    };
    G(Ys, (P) => {
      e(A) && P(Wd);
    });
  }
  var Yd = h(Ys, 2);
  {
    var Ud = (P) => {
      var he = Zn(), Pe = Ze(he);
      fo(Pe, () => e(F), (vt) => {
        {
          let Lt = /* @__PURE__ */ W(() => e(F)?.text), rn = /* @__PURE__ */ W(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          su(vt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(rn);
            },
            onclose: () => g(F, null)
          });
        }
      }), b(P, he);
    };
    G(Yd, (P) => {
      e(F) && P(Ud);
    });
  }
  L(() => {
    xa = Ge(Sr, 1, "shell", null, xa, { bare: e(o) === "grid" }), Ws = Ge(jn, 1, "status", null, Ws, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(q) || e(Ke) && !e(te))
    });
  }), b(n, vn), Dt();
}
jt(["click"]);
const Po = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function ou(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Sy(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function lu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function My(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Ey = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, iu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var Ty = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), Ay = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), Ry = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), Py = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), zy = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Oy = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Cy = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), Ly = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Ny = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), Iy = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Dy = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), jy = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), Fy = /* @__PURE__ */ E("<button><!> <!></button>"), By = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), Hy = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), qy = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), Wy = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Yy = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), Uy = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), Ky = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function Gy(n, t) {
  It(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Z((() => {
    const ge = new URLSearchParams(location.search).get("list");
    return Po.find((xe) => xe.list === ge) ?? Po[0];
  })()), o = /* @__PURE__ */ Z([]), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null), u = /* @__PURE__ */ Z(!1), c = /* @__PURE__ */ Z(""), d = null, p = /* @__PURE__ */ Z(null), v = 0, _ = /* @__PURE__ */ Z(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, w = /* @__PURE__ */ Z(!1), m = /* @__PURE__ */ Z(!1), x = /* @__PURE__ */ Z([]), M = /* @__PURE__ */ Z(""), R = /* @__PURE__ */ Z(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ W(() => e(m) || e(s).list === "rules");
  async function I(ge = !1) {
    if (ge && (e(u) || !e(l))) return;
    const xe = ge ? v : ++v;
    g(u, !0), g(c, "");
    try {
      const Ae = await Ht.out({ list: e(s).list, ...ge ? e(l) : {} });
      if (xe !== v) return;
      g(o, ge ? [...e(o), ...Ae.photos] : Ae.photos), g(l, Ae.next), Ae.counts && g(i, Ae.counts);
    } catch (Ae) {
      xe === v && g(c, Ae.message, !0);
    } finally {
      xe === v && g(u, !1);
    }
  }
  function A(ge) {
    history.replaceState(null, "", ge === Po[0] ? "/out" : `/out?list=${ge.list}`), g(s, ge), g(o, []), g(l, null), d = null, g(x, []), H(), scrollTo(0, 0), I();
  }
  async function z(ge, xe) {
    H();
    const Ae = ge.shiftKey ? d : null;
    if (e(O)) {
      g(x, Sy(e(x), ou(e(o), xe, Ae))), d = xe;
      return;
    }
    const Be = Ae === null ? !e(o)[xe].hidden : e(o)[Ae].hidden, nt = ou(e(o), xe, Ae);
    d = xe;
    try {
      const lt = await Ht.hide(nt, Be);
      g(o, My(e(o), lt.photos, lt.hidden)), g(i, { ...e(i), marked: lt.marked }), g(c, "");
    } catch (lt) {
      g(c, lt.message, !0);
    }
  }
  async function F(ge) {
    try {
      await navigator.clipboard.writeText(ge.join(`
`)), g(M, ge.length === 1 ? "ID copied" : `${gt(ge.length)} IDs copied`, !0), setTimeout(() => g(M, ""), 2e3);
    } catch (xe) {
      g(c, xe.message, !0);
    }
  }
  function D(ge) {
    g(m, ge, !0), g(x, []), d = null;
  }
  function S() {
    g(w, !1), H();
  }
  function N(ge, xe) {
    if (ge.pointerType !== "mouse" || xe.hidden && !e(w) || !xe.th) return;
    const Ae = ge.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Be = Ae.right + 540 < document.documentElement.clientWidth;
        g(_, {
          src: lu(xe, { large: !0, show: e(w) }),
          x: Be ? Ae.right + 10 : Math.max(10, Ae.left - 530),
          y: Math.max(10, Math.min(Ae.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function H() {
    clearTimeout(k), g(_, null);
  }
  mn(() => (document.title = "Triaged out", I(), H)), zt(() => {
    if (e(o), !e(p) || !e(l)) return;
    const ge = new IntersectionObserver(([xe]) => xe.isIntersecting && I(!0), { rootMargin: "1200px" });
    return ge.observe(e(p)), () => ge.disconnect();
  });
  var X = Ky();
  Ot("scroll", pn, H), Ot("blur", pn, S), Ot("visibilitychange", Du, () => document.hidden && S());
  var j = Ze(X);
  xo(j, { title: "Triaged out" });
  var ee = h(j, 2), V = f(ee), oe = f(V);
  xt(oe, 17, () => Po, (ge) => ge.list, (ge, xe) => {
    var Ae = Ay(), Be = f(Ae), nt = h(Be);
    {
      var lt = (kt) => {
        var le = Ty(), ie = f(le);
        L((Ce) => C(ie, Ce), [() => gt(e(i)[e(xe).list])]), b(kt, le);
      };
      G(nt, (kt) => {
        e(i) && kt(lt);
      });
    }
    L(() => {
      ve(Ae, "aria-pressed", e(xe) === e(s)), C(Be, e(xe).title);
    }), J("click", Ae, () => A(e(xe))), b(ge, Ae);
  });
  var ae = h(oe, 2), de = f(ae);
  {
    var q = (ge) => {
      var xe = Ry();
      L(() => ve(xe, "aria-pressed", e(m))), J("click", xe, () => D(!e(m))), b(ge, xe);
    };
    G(de, (ge) => {
      e(s).list !== "rules" && ge(q);
    });
  }
  var Y = h(de, 2), te = f(Y), U = h(V, 2), pe = f(U), Se = h(pe);
  {
    var ce = (ge) => {
      var xe = fn();
      L((Ae) => C(xe, `Another ${Ae ?? ""} have no preview to show.`), [() => gt(e(i).no_preview)]), b(ge, xe);
    };
    G(Se, (ge) => {
      e(s).list === "rules" && e(i)?.no_preview && ge(ce);
    });
  }
  var fe = h(U, 2);
  {
    var _e = (ge) => {
      var xe = Py();
      b(ge, xe);
    }, Ke = (ge) => {
      var xe = zy();
      b(ge, xe);
    };
    G(fe, (ge) => {
      e(O) ? ge(_e) : e(s).list === "picked" && ge(Ke, 1);
    });
  }
  var $ = h(fe, 2);
  {
    var be = (ge) => {
      var xe = Oy();
      b(ge, xe);
    };
    G($, (ge) => {
      e(w) && ge(be);
    });
  }
  var ue = h($, 2);
  {
    var we = (ge) => {
      var xe = Cy(), Ae = f(xe);
      L(() => C(Ae, `That did not work: ${e(c) ?? ""}`)), b(ge, xe);
    };
    G(ue, (ge) => {
      e(c) && ge(we);
    });
  }
  var Xe = h(ue, 2);
  xt(Xe, 23, () => e(o), (ge) => ge.s, (ge, xe, Ae) => {
    var Be = Fy();
    let nt, lt;
    var kt = f(Be);
    {
      var le = (He) => {
        var Oe = Ly(), dt = h(f(Oe), 2);
        {
          var mt = (St) => {
            var _t = fn("Hidden from Claude");
            b(St, _t);
          };
          G(dt, (St) => {
            e(s).list !== "rules" && St(mt);
          });
        }
        b(He, Oe);
      }, ie = (He) => {
        var Oe = Iy(), dt = Ze(Oe), mt = h(dt, 2);
        {
          var St = (_t) => {
            var Q = Ny();
            b(_t, Q);
          };
          G(mt, (_t) => {
            e(xe).hidden && e(s).list !== "rules" && _t(St);
          });
        }
        L((_t) => ve(dt, "src", _t), [() => lu(e(xe), { show: e(w) })]), b(He, Oe);
      }, Ce = (He) => {
        var Oe = Dy(), dt = f(Oe);
        L(() => C(dt, e(xe).name ?? "No preview")), b(He, Oe);
      };
      G(kt, (He) => {
        e(xe).hidden && !e(w) ? He(le) : e(xe).th ? He(ie, 1) : He(Ce, -1);
      });
    }
    var De = h(kt, 2);
    {
      var pt = (He) => {
        var Oe = jy(), dt = f(Oe);
        L((mt) => C(dt, mt), [() => iu(e(xe))]), b(He, Oe);
      }, yt = /* @__PURE__ */ W(() => iu(e(xe)));
      G(De, (He) => {
        e(yt) && He(pt);
      });
    }
    L(
      (He, Oe, dt) => {
        nt = Ge(Be, 1, "photo svelte-g686va", null, nt, He), ve(Be, "aria-pressed", Oe), ve(Be, "aria-label", `${e(xe).name ?? "Unnamed" ?? ""}${e(xe).hidden ? ", hidden from Claude" : ""}`), ve(Be, "title", e(xe).name), lt = Ut(Be, "", lt, dt);
      },
      [
        () => ({
          hidden: e(xe).hidden,
          selected: e(x).includes(e(xe).s)
        }),
        () => e(O) ? e(x).includes(e(xe).s) : e(xe).hidden,
        () => ({
          "--shape": Ey(e(xe)),
          "background-image": e(xe).hidden && !e(w) && e(xe).th ? `url(${Ai(e(xe).th)})` : null
        })
      ]
    ), J("click", Be, (He) => z(He, e(Ae))), Ot("pointerenter", Be, (He) => N(He, e(xe))), Ot("pointerleave", Be, H), J("contextmenu", Be, (He) => {
      He.preventDefault(), H(), g(R, { x: He.clientX, y: He.clientY, s: e(xe).s });
    }), b(ge, Be);
  });
  var rt = h(Xe, 2);
  {
    var Ee = (ge) => {
      var xe = By();
      b(ge, xe);
    }, Me = (ge) => {
      var xe = Hy(), Ae = f(xe);
      L(() => C(Ae, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), b(ge, xe);
    };
    G(rt, (ge) => {
      e(u) ? ge(Ee) : !e(o).length && !e(c) && ge(Me, 1);
    });
  }
  var We = h(rt, 2);
  Yn(We, (ge) => g(p, ge), () => e(p));
  var Ye = h(ee, 2);
  {
    var ut = (ge) => {
      var xe = Zn(), Ae = Ze(xe);
      fo(Ae, () => e(R), (Be) => {
        {
          let nt = /* @__PURE__ */ W(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((lt) => () => F([lt]))(e(R).s)
            }
          ]);
          Ti(Be, {
            get x() {
              return e(R).x;
            },
            get y() {
              return e(R).y;
            },
            get items() {
              return e(nt);
            },
            onclose: () => g(R, null)
          });
        }
      }), b(ge, xe);
    };
    G(Ye, (ge) => {
      e(R) && ge(ut);
    });
  }
  var st = h(Ye, 2);
  {
    var At = (ge) => {
      var xe = Yy(), Ae = f(xe);
      {
        var Be = (lt) => {
          var kt = qy(), le = f(kt);
          L(() => C(le, e(M))), b(lt, kt);
        }, nt = (lt) => {
          var kt = Wy(), le = Ze(kt), ie = f(le), Ce = h(le, 2), De = f(Ce), pt = h(Ce, 2);
          L(
            (yt) => {
              C(ie, `${yt ?? ""} selected`), C(De, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => gt(e(x).length)]
          ), J("click", Ce, () => F(e(x))), J("click", pt, () => g(x, [])), b(lt, kt);
        };
        G(Ae, (lt) => {
          e(M) ? lt(Be) : lt(nt, -1);
        });
      }
      b(ge, xe);
    };
    G(st, (ge) => {
      (e(x).length || e(M)) && ge(At);
    });
  }
  var Ie = h(st, 2);
  {
    var $e = (ge) => {
      var xe = Uy();
      let Ae;
      L(() => {
        ve(xe, "src", e(_).src), Ae = Ut(xe, "", Ae, {
          left: `${e(_).x ?? ""}px`,
          top: `${e(_).y ?? ""}px`
        });
      }), b(ge, xe);
    };
    G(Ie, (ge) => {
      e(_) && ge($e);
    });
  }
  L(() => {
    ve(Y, "aria-pressed", e(w)), C(te, e(w) ? "Blur hidden photos" : "Show hidden photos"), C(pe, `${e(s).about ?? ""} `);
  }), J("click", Y, () => e(w) ? S() : g(w, !0)), b(n, X), Dt();
}
jt(["click", "contextmenu"]);
var Xy = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), Vy = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), Zy = /* @__PURE__ */ E("<div></div> <!>", 1);
function si(n, t) {
  It(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked"), o = se(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ Z(
    null
    // `{s, x, y}`
  ), u = 0;
  function c(m, x) {
    if (m.pointerType !== "mouse") return;
    const M = m.currentTarget.getBoundingClientRect();
    clearTimeout(u), u = setTimeout(
      () => {
        const R = M.right + 340 < document.documentElement.clientWidth;
        g(
          i,
          {
            s: x.s,
            x: R ? M.right + 10 : M.left - 330,
            y: Math.max(10, Math.min(M.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(u), g(i, null);
  }
  zt(() => () => clearTimeout(u));
  var p = Zy();
  Ot("scroll", pn, d);
  var v = Ze(p);
  let _;
  xt(v, 23, () => t.faces, (m) => m.id, (m, x, M) => {
    var R = Xy();
    let O;
    var I = f(R);
    L(
      (A, z, F) => {
        ve(R, "aria-pressed", A), ve(R, "aria-label", `Face ${e(M) + 1}${z ?? ""}`), O = Ge(R, 1, "svelte-1v0n1ex", null, O, F), ve(I, "src", `/f/${e(x).id ?? ""}`);
      },
      [
        () => a().has(e(x).id),
        () => a().has(e(x).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(x).id) })
      ]
    ), J("click", R, () => r()(e(x))), Ot("pointerenter", R, (A) => c(A, e(x))), Ot("pointerleave", R, d), b(m, R);
  });
  var k = h(v, 2);
  {
    var w = (m) => {
      var x = Vy();
      let M;
      L(
        (R) => {
          ve(x, "src", R), M = Ut(x, "", M, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => ys(e(i).s)]
      ), b(m, x);
    };
    G(k, (m) => {
      e(i) && m(w);
    });
  }
  L(() => _ = Ge(v, 1, "faces svelte-1v0n1ex", null, _, { good: o() })), b(n, p), Dt();
}
jt(["click"]);
var Jy = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Qy = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), $y = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function cu(n, t) {
  It(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Z(Ft(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      g(s, null), g(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      g(s, (await Ht.faces({ grp: t.group.grp })).faces, !0);
    } catch (A) {
      t.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), Ja(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Tv(e(r), t.group, e(s) ?? [], e(o)));
  }
  var u = $y(), c = f(u);
  xt(c, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var F = Jy();
    L(() => ve(F, "src", `/f/${z ?? ""}`)), b(A, F);
  });
  var d = h(c, 2), p = f(d), v = h(p, 2), _ = h(d, 2), k = f(_), w = f(k), m = h(k, 2), x = f(m), M = h(m, 2), R = f(M), O = h(_, 2);
  {
    var I = (A) => {
      var z = Qy(), F = f(z), D = f(F), S = h(F, 2);
      si(S, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (N) => g(o, Vl(e(o), N.id), !0)
      }), L((N) => C(D, N), [
        () => e(o).size ? `${gt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), b(A, z);
    };
    G(O, (A) => {
      e(s) && A(I);
    });
  }
  L(
    (A, z) => {
      ve(p, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(p, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), v.disabled = A, C(w, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(m, "aria-expanded", e(s) !== null), C(x, e(s) ? "Hide them" : "See them all"), M.disabled = a(), C(R, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Ja(e(r)),
      () => gt(t.group.photos)
    ]
  ), Ot("submit", d, i), us(p, () => e(r), (A) => g(r, A)), J("click", m, l), J("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), b(n, u), Dt();
}
jt(["click"]);
var e2 = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), t2 = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), n2 = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), a2 = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), uu = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), r2 = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), du = /* @__PURE__ */ E("<button> </button>"), s2 = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), o2 = /* @__PURE__ */ E('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), l2 = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), i2 = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function c2(n, t) {
  It(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Z(Ft(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Z(Ft(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(!1);
  zt(() => {
    t.version;
    const j = t.person.id;
    let ee = !0;
    return Ht.faces({ person: j }).then(
      (V) => {
        ee && (g(r, V.faces), g(s, V.wrong), g(o, ic(e(o), e(r)), !0), g(l, ic(e(l), e(s)), !0));
      },
      (V) => ee && t.onfail(V)
    ), () => ee = !1;
  });
  const d = /* @__PURE__ */ W(() => Rv(e(r) ?? [])), p = (j) => g(o, Vl(e(o), j.id), !0);
  async function v(j) {
    await t.onanswer(j) && (g(o, /* @__PURE__ */ new Set(), !0), g(i, ""));
  }
  async function _(j) {
    j.preventDefault();
    const ee = Ja(e(u));
    if (!ee || ee === t.person.name) return g(c, !1);
    const V = t.people.find((oe) => oe.id !== t.person.id && oe.name.toLowerCase() === ee.toLowerCase());
    V && !confirm(`${V.name} is already here. Make ${t.person.name} and ${V.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ee }) && g(c, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const w = (j) => t.onanswer({ action: "yes", person: t.person.id, faces: j });
  var m = i2(), x = Ze(m), M = f(x);
  {
    var R = (j) => {
      var ee = e2(), V = f(ee);
      rl(V, !0);
      var oe = h(V, 2), ae = h(oe, 2);
      L(() => oe.disabled = a()), Ot("submit", ee, _), us(V, () => e(u), (de) => g(u, de)), J("click", ae, () => g(c, !1)), b(j, ee);
    }, O = (j) => {
      var ee = t2(), V = Ze(ee), oe = f(V), ae = h(V, 2), de = f(ae), q = h(ae, 2), Y = h(q, 2);
      L(
        (te) => {
          C(oe, t.person.name), C(de, `See ${te ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => gt(t.person.photos)]
      ), J("click", ae, () => location.assign(`/?person=${t.person.id}`)), J("click", q, () => (g(u, t.person.name, !0), g(c, !0))), J("click", Y, k), b(j, ee);
    };
    G(M, (j) => {
      e(c) ? j(R) : j(O, -1);
    });
  }
  var I = h(x, 2);
  {
    var A = (j) => {
      var ee = n2();
      b(j, ee);
    }, z = (j) => {
      var ee = a2(), V = f(ee);
      L(() => C(V, `No faces are ${t.person.name ?? ""}’s any more.`)), b(j, ee);
    }, F = (j) => {
      var ee = r2(), V = Ze(ee), oe = f(V);
      xt(oe, 17, () => e(d), (te) => te.level, (te, U) => {
        var pe = uu(), Se = f(pe), ce = h(Se), fe = f(ce);
        L(
          (_e) => {
            C(Se, `${e(U).title ?? ""} `), C(fe, _e);
          },
          [() => gt(e(U).faces.length)]
        ), J("click", pe, () => document.getElementById(e(U).level)?.scrollIntoView({ behavior: "smooth" })), b(te, pe);
      });
      var ae = h(oe, 2);
      {
        var de = (te) => {
          var U = uu(), pe = f(U), Se = h(pe), ce = f(Se);
          L(
            (fe) => {
              C(pe, `Not ${t.person.name ?? ""} `), C(ce, fe);
            },
            [() => gt(e(s).length)]
          ), J("click", U, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), b(te, U);
        };
        G(ae, (te) => {
          e(s).length && te(de);
        });
      }
      var q = h(V, 2), Y = f(q);
      L(() => C(Y, `Press the ones that are not ${t.person.name ?? ""}.`)), b(j, ee);
    };
    G(I, (j) => {
      e(r) === null ? j(A) : e(d).length ? j(F, -1) : j(z, 1);
    });
  }
  var D = h(I, 2);
  xt(D, 17, () => e(d), (j) => j.level, (j, ee) => {
    const V = /* @__PURE__ */ W(() => e(ee).faces.filter((ce) => !e(o).has(ce.id)).map((ce) => ce.id));
    var oe = s2(), ae = f(oe), de = f(ae), q = f(de), Y = h(de, 2);
    {
      var te = (ce) => {
        var fe = du(), _e = f(fe);
        L(() => {
          fe.disabled = a() || !e(V).length, C(_e, e(V).length < e(ee).faces.length ? "The unmarked ones are right" : "These are all right");
        }), J("click", fe, () => w(e(V))), b(ce, fe);
      };
      G(Y, (ce) => {
        e(ee).level !== "said" && ce(te);
      });
    }
    var U = h(ae, 2), pe = f(U), Se = h(U, 2);
    si(Se, {
      get faces() {
        return e(ee).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: p
    }), L(() => {
      ve(oe, "id", e(ee).level), C(q, e(ee).title), C(pe, e(ee).about);
    }), b(j, oe);
  });
  var S = h(D, 2);
  {
    var N = (j) => {
      var ee = o2(), V = f(ee), oe = f(V), ae = f(oe), de = h(oe, 2);
      {
        var q = (pe) => {
          var Se = du(), ce = f(Se);
          L(
            (fe) => {
              Se.disabled = a(), C(ce, `${fe ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${gt(e(l).size)} are`
            ]
          ), J("click", Se, () => w([...e(l)])), b(pe, Se);
        };
        G(de, (pe) => {
          e(l).size && pe(q);
        });
      }
      var Y = h(V, 2), te = f(Y), U = h(Y, 2);
      si(U, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (pe) => g(l, Vl(e(l), pe.id), !0)
      }), L(() => {
        C(ae, `Not ${t.person.name ?? ""}`), C(te, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), b(j, ee);
    };
    G(S, (j) => {
      e(s).length && j(N);
    });
  }
  var H = h(S, 2);
  {
    var X = (j) => {
      var ee = l2(), V = f(ee), oe = f(V), ae = h(V, 2), de = f(ae), q = h(ae, 2), Y = h(q, 2), te = h(Y, 2);
      L(
        (U, pe) => {
          C(oe, U), ae.disabled = a(), C(de, `Not ${t.person.name ?? ""}`), Y.disabled = pe;
        },
        [
          () => gt(e(o).size),
          () => a() || !Ja(e(i))
        ]
      ), Ot("submit", ee, (U) => {
        U.preventDefault(), Ja(e(i)) && v({
          action: "name",
          name: Ja(e(i)),
          faces: [...e(o)]
        });
      }), J("click", ae, () => v({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), us(q, () => e(i), (U) => g(i, U)), J("click", te, () => g(o, /* @__PURE__ */ new Set(), !0)), b(j, ee);
    };
    G(H, (j) => {
      e(o).size && j(X);
    });
  }
  b(n, m), Dt();
}
jt(["click"]);
var u2 = /* @__PURE__ */ E("<option></option>"), d2 = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), f2 = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), h2 = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), v2 = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), g2 = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), p2 = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), m2 = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), _2 = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), b2 = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), w2 = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), y2 = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), x2 = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), k2 = /* @__PURE__ */ E("<button>Show more</button>"), S2 = /* @__PURE__ */ E("<button> </button>"), M2 = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), E2 = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function T2(n, t) {
  It(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(""), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(Ft(Number(new URLSearchParams(location.search).get("who")) || null)), u = /* @__PURE__ */ Z(Ft(lc)), c = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(!1);
  const p = /* @__PURE__ */ W(() => e(r)?.people.find((V) => V.id === e(i)) ?? null), v = /* @__PURE__ */ W(() => Ev(e(r)?.groups ?? [])), _ = /* @__PURE__ */ W(() => e(c) ? [...e(v).likely, ...e(v).others] : e(v).likely), k = (V) => g(s, V.message, !0);
  let w = 0;
  async function m() {
    clearTimeout(w);
    try {
      g(r, await Ht.people()), fi(l);
    } catch (V) {
      k(V);
    }
    e(r)?.matching && (w = setTimeout(m, 1200));
  }
  async function x(V) {
    if (e(o)) return !1;
    g(o, !0), g(s, "");
    try {
      const { person: oe } = await Ht.name(V);
      return await m(), V.action === "rename" && M(oe, !0), !0;
    } catch (oe) {
      return k(oe), !1;
    } finally {
      g(o, !1);
    }
  }
  function M(V, oe = !1) {
    const ae = V ? `/people?who=${V}` : "/people";
    oe ? history.replaceState(null, "", ae) : history.pushState(null, "", ae), g(i, V, !0), scrollTo(0, 0);
  }
  mn(() => (m(), () => clearTimeout(w))), zt(() => {
    document.title = e(p) ? `${e(p).name} · People` : "People";
  });
  var R = E2();
  Ot("popstate", pn, () => g(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Ze(R);
  xo(O, { title: "People" });
  var I = h(O, 2);
  xt(I, 21, () => e(r)?.people ?? [], (V) => V.id, (V, oe) => {
    var ae = u2(), de = {};
    L(() => {
      de !== (de = e(oe).name) && (ae.value = (ae.__value = e(oe).name) ?? "");
    }), b(V, ae);
  });
  var A = h(I, 2), z = f(A);
  {
    var F = (V) => {
      var oe = d2(), ae = f(oe);
      L(() => C(ae, `That did not work: ${e(s) ?? ""}`)), b(V, oe);
    };
    G(z, (V) => {
      e(s) && V(F);
    });
  }
  var D = h(z, 2);
  {
    var S = (V) => {
      var oe = f2();
      b(V, oe);
    };
    G(D, (V) => {
      e(r)?.failed && V(S);
    });
  }
  var N = h(D, 2);
  {
    var H = (V) => {
      var oe = Zn(), ae = Ze(oe);
      {
        var de = (q) => {
          var Y = h2();
          b(q, Y);
        };
        G(ae, (q) => {
          e(s) || q(de);
        });
      }
      b(V, oe);
    }, X = (V) => {
      var oe = v2();
      b(V, oe);
    }, j = (V) => {
      var oe = g2(), ae = Ze(oe), de = h(ae, 2);
      fo(de, () => e(p).id, (q) => {
        c2(q, {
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
          onanswer: x,
          onfail: k
        });
      }), J("click", ae, () => M(null)), b(V, oe);
    }, ee = (V) => {
      var oe = M2(), ae = Ze(oe);
      {
        var de = (Ee) => {
          var Me = w2();
          xt(Me, 21, () => e(r).people, (We) => We.id, (We, Ye) => {
            var ut = b2(), st = f(ut);
            {
              var At = (lt) => {
                var kt = p2();
                L(() => ve(kt, "src", `/f/${e(Ye).face ?? ""}`)), b(lt, kt);
              }, Ie = (lt) => {
                var kt = m2();
                b(lt, kt);
              };
              G(st, (lt) => {
                e(Ye).face ? lt(At) : lt(Ie, -1);
              });
            }
            var $e = h(st, 2), ge = f($e), xe = h($e, 2), Ae = f(xe), Be = h(xe, 2);
            {
              var nt = (lt) => {
                var kt = _2(), le = f(kt);
                L((ie) => C(le, `${ie ?? ""} to check`), [() => gt(e(Ye).unsure)]), b(lt, kt);
              };
              G(Be, (lt) => {
                e(Ye).unsure && lt(nt);
              });
            }
            L(
              (lt) => {
                C(ge, e(Ye).name), C(Ae, `${lt ?? ""} ${e(Ye).photos === 1 ? "photo" : "photos"}`);
              },
              [() => gt(e(Ye).photos)]
            ), J("click", ut, () => M(e(Ye).id)), b(We, ut);
          }), b(Ee, Me);
        };
        G(ae, (Ee) => {
          e(r).people.length && Ee(de);
        });
      }
      var q = h(ae, 2);
      {
        var Y = (Ee) => {
          var Me = x2(), We = h(f(Me), 4);
          xt(We, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (st) => st.grp, (st, At) => {
            cu(st, {
              get group() {
                return e(At);
              },
              get busy() {
                return e(o);
              },
              onanswer: x,
              onfail: k
            });
          });
          var Ye = h(We, 2);
          {
            var ut = (st) => {
              var At = y2(), Ie = f(At), $e = f(Ie);
              L((ge) => C($e, `Show all ${ge ?? ""}`), [() => gt(e(v).pets.length)]), J("click", Ie, () => g(d, !0)), b(st, At);
            };
            G(Ye, (st) => {
              e(v).pets.length > a && !e(d) && st(ut);
            });
          }
          b(Ee, Me);
        };
        G(q, (Ee) => {
          e(v).pets.length && Ee(Y);
        });
      }
      var te = h(q, 2), U = f(te), pe = f(U), Se = h(U, 2), ce = f(Se);
      {
        var fe = (Ee) => {
          var Me = fn("Finding more photos of the people you named…");
          b(Ee, Me);
        }, _e = (Ee) => {
          var Me = fn();
          L((We) => C(Me, `${We ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => gt(e(v).likely.length)]), b(Ee, Me);
        }, Ke = (Ee) => {
          var Me = fn("Everybody you seem to know has a name.");
          b(Ee, Me);
        };
        G(ce, (Ee) => {
          e(r).matching ? Ee(fe) : e(v).likely.length ? Ee(_e, 1) : Ee(Ke, -1);
        });
      }
      var $ = h(Se, 2);
      xt($, 17, () => e(_).slice(0, e(u)), (Ee) => Ee.grp, (Ee, Me) => {
        cu(Ee, {
          get group() {
            return e(Me);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      });
      var be = h($, 2), ue = f(be);
      {
        var we = (Ee) => {
          var Me = k2();
          J("click", Me, () => g(u, e(u) + lc)), b(Ee, Me);
        };
        G(ue, (Ee) => {
          e(_).length > e(u) && Ee(we);
        });
      }
      var Xe = h(ue, 2);
      {
        var rt = (Ee) => {
          var Me = S2(), We = f(Me);
          L((Ye) => C(We, `Include ${Ye ?? ""} who look like strangers`), [() => gt(e(v).others.length)]), J("click", Me, () => g(c, !0)), b(Ee, Me);
        };
        G(Xe, (Ee) => {
          e(v).others.length && !e(c) && Ee(rt);
        });
      }
      L(() => C(pe, e(r).people.length ? "Who else is here" : "Who is here")), b(V, oe);
    };
    G(N, (V) => {
      e(r) === null ? V(H) : e(r).ready ? e(p) ? V(j, 2) : V(ee, -1) : V(X, 1);
    });
  }
  b(n, R), Dt();
}
jt(["click"]);
av();
_i();
const A2 = { "/accounts": Yv, "/add": Sp, "/people": T2, "/out": Gy };
vh(A2[location.pathname] ?? ky, { target: document.getElementById("app") });
