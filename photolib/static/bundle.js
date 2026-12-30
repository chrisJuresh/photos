var tl = Array.isArray, Xd = Array.prototype.indexOf, Fo = Array.prototype.includes, nl = Array.from, Vd = Object.defineProperty, Pr = Object.getOwnPropertyDescriptor, Jd = Object.getOwnPropertyDescriptors, hu = Object.prototype, Zd = Array.prototype, li = Object.getPrototypeOf, ji = Object.isExtensible;
function xs(n) {
  return typeof n == "function";
}
const Xt = () => {
};
function Qd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function vu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function ii(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function os(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Wn = 2, Os = 4, al = 8, gu = 1 << 24, Ra = 16, za = 32, mr = 64, Nl = 128, Pa = 512, Nn = 1024, In = 2048, Ba = 4096, aa = 8192, wa = 16384, fs = 32768, Il = 1 << 25, _r = 65536, jo = 1 << 17, $d = 1 << 18, Bs = 1 << 19, ef = 1 << 20, Za = 1 << 25, us = 65536, Bo = 1 << 21, Es = 1 << 22, zr = 1 << 23, Or = Symbol("$state"), pu = Symbol("legacy props"), tf = Symbol(""), mu = Symbol("attributes"), Dl = Symbol("class"), Fl = Symbol("style"), jl = Symbol("text"), zo = Symbol("form reset"), mo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), nf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function _u(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function af() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function rf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function sf(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function of() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function lf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function cf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function uf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function df() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ff() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function hf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function vf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const gf = 1, pf = 2, bu = 4, mf = 8, _f = 16, bf = 1, wf = 4, yf = 8, xf = 16, kf = 1, Sf = 2, Mf = 4, wu = 1, Ef = 2, Ln = Symbol("uninitialized"), Tf = "http://www.w3.org/1999/xhtml";
function Af() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Rf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Pf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function yu(n) {
  return n === this.v;
}
function zf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function xu(n) {
  return !zf(n, this.v);
}
const Of = [];
function Bi(n, t = !1, a = !1) {
  return Oo(n, /* @__PURE__ */ new Map(), "", Of, null, a);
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
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Oo(u, t, a, r, null, o));
      }
      return i;
    }
    if (li(n) === hu) {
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
let Xn = null;
function Cs(n) {
  Xn = n;
}
function It(n, t = !1, a) {
  Xn = {
    p: Xn,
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
    Xn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      qu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Xn = t.p, n ?? /** @type {T} */
  {};
}
function ku() {
  return !0;
}
let rs = [];
function Su() {
  var n = rs;
  rs = [], Qd(n);
}
function Da(n) {
  if (rs.length === 0 && !lo) {
    var t = rs;
    queueMicrotask(() => {
      t === rs && Su();
    });
  }
  rs.push(n);
}
function Cf() {
  for (; rs.length > 0; )
    Su();
}
function Mu(n) {
  var t = Ht;
  if (t === null)
    return Gt.f |= zr, n;
  if ((t.f & fs) === 0 && (t.f & Os) === 0)
    throw n;
  Ar(n, t);
}
function Ar(n, t) {
  if (!(t !== null && (t.f & wa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Nl) !== 0) {
        if ((t.f & fs) === 0)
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
const Lf = -7169;
function En(n, t) {
  n.f = n.f & Lf | t;
}
function ci(n) {
  (n.f & Pa) !== 0 || n.deps === null ? En(n, Nn) : En(n, Ba);
}
function Eu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Wn) === 0 || (t.f & us) === 0 || (t.f ^= us, Eu(
        /** @type {Derived} */
        t.deps
      ));
}
function Tu(n, t, a) {
  (n.f & In) !== 0 ? t.add(n) : (n.f & Ba) !== 0 && a.add(n), Eu(n.deps), En(n, Nn);
}
let ko = !1;
function Nf(n) {
  var t = ko;
  try {
    return ko = !1, [n(), ko];
  } finally {
    ko = t;
  }
}
function ui(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, Da(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Hi = !1;
function If() {
  Hi || (Hi = !0, document.addEventListener(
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
function Df(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  wo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function er(n) {
  var t = Gt, a = Ht;
  Oa(null), $a(null);
  try {
    return n();
  } finally {
    Oa(t), $a(a);
  }
}
function Ff(n, t, a, r = a) {
  n.addEventListener(t, () => er(a));
  const s = (
    /** @type {any} */
    n[zo]
  );
  s ? n[zo] = () => {
    s(), r(!0);
  } : n[zo] = () => r(!0), If();
}
function Au(n) {
  let t = 0, a = ds(0), r;
  return () => {
    gi() && (e(a), rl(() => (t === 0 && (r = _n(() => n(() => io(a)))), t += 1, () => {
      Da(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, io(a));
      });
    })));
  };
}
var jf = _r | Bs;
function Bf(n, t, a, r) {
  new Hf(n, t, a, r);
}
class Hf {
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
  #_ = Au(() => (this.#d = ds(this.#g), () => {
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
      l.b = this, l.f |= Nl, r(o);
    }, this.parent = /** @type {Effect} */
    Ht.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = qs(() => {
      this.#h();
    }, jf);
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
        Pf();
        return;
      }
      a = !0, r && vf(), this.#i !== null && is(this.#i, () => {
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
    t && (this.is_pending = !0, this.#a = Ta(() => t(this.#e)), Da(() => {
      var a = this.#s = document.createDocumentFragment(), r = vr();
      a.append(r), this.#o = this.#v(() => Ta(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, is(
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
        mi(this.#o, t);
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
    Tu(t, this.#f, this.#p);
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
    var a = Ht, r = Gt, s = Xn;
    $a(this.#r), Oa(this.#r), Cs(this.#r.ctx);
    try {
      return Cr.ensure(), t();
    } catch (o) {
      return Mu(o), null;
    } finally {
      $a(a), Oa(r), Cs(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && is(this.#a, () => {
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
      this.#u = !1, this.#d && Ls(this.#d, this.#g);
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
    this.#o && (fa(this.#o), this.#o = null), this.#a && (fa(this.#a), this.#a = null), this.#i && (fa(this.#i), this.#i = null);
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
            i.b = this, i.f |= Nl, a(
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
    Da(() => {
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
function qf(n, t, a, r) {
  const s = uo;
  var o = n.filter((p) => !p.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ht
  ), c = Yf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & wa) === 0) {
      c();
      try {
        r([...l, ...p]);
      } catch (x) {
        Ar(x, i);
      }
      Ho();
    }
  }
  var m = Ru();
  if (a.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function h() {
    Promise.all(a.map((p) => /* @__PURE__ */ Wf(p))).then(d).catch((p) => Ar(p, i)).finally(m);
  }
  u ? u.then(() => {
    c(), h(), Ho();
  }) : h();
}
function Yf() {
  var n = (
    /** @type {Effect} */
    Ht
  ), t = Gt, a = Xn, r = (
    /** @type {Batch} */
    Bt
  );
  return function(o = !0) {
    $a(n), Oa(t), Cs(a), o && (n.f & wa) === 0 && (r?.activate(), r?.apply());
  };
}
function Ho(n = !0) {
  $a(null), Oa(null), Cs(null), n && Bt?.deactivate();
}
function Ru() {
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
function uo(n) {
  var t = Wn | In;
  return Ht !== null && (Ht.f |= Bs), {
    ctx: Xn,
    deps: null,
    effects: null,
    equals: yu,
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
const eo = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Wf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ht
  );
  r === null && af();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ds(
    /** @type {V} */
    Ln
  ), l = !Gt, i = /* @__PURE__ */ new Set();
  return sh(() => {
    var c = (
      /** @type {Effect} */
      Ht
    ), u = vu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (p) => {
        p !== mo && u.reject(p);
      }).finally(Ho);
    } catch (p) {
      u.reject(p), Ho();
    }
    var d = (
      /** @type {Batch} */
      Bt
    );
    if (l) {
      if ((c.f & fs) !== 0)
        var m = Ru();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(eo);
      else
        for (const p of i.values())
          p.reject(eo);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (p, x = void 0) => {
      m?.(), i.delete(u), x !== eo && (d.activate(), x ? (o.f |= zr, Ls(o, x)) : ((o.f & zr) !== 0 && (o.f ^= zr), Ls(o, p)), d.deactivate());
    };
    u.promise.then(h, (p) => h(null, p || "unknown"));
  }), wo(() => {
    for (const c of i)
      c.reject(eo);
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
function W(n) {
  const t = /* @__PURE__ */ uo(n);
  return Gu(t), t;
}
// @__NO_SIDE_EFFECTS__
function _o(n) {
  const t = /* @__PURE__ */ uo(n);
  return t.equals = xu, t;
}
function Uf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      fa(
        /** @type {Effect} */
        t[a]
      );
  }
}
function di(n) {
  var t, a = Ht, r = n.parent;
  if (!br && r !== null && n.v !== Ln && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (wa | aa)) !== 0)
    return Af(), n.v;
  $a(r);
  try {
    n.f &= ~us, Uf(n), t = Zu(n);
  } finally {
    $a(a);
  }
  return t;
}
function Pu(n) {
  var t = di(n);
  if (!n.equals(t) && (n.wv = Vu(), (!Bt?.is_fork || n.deps === null) && (Bt !== null ? (Bt.capture(n, t, !0), Bl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    En(n, Nn);
    return;
  }
  br || (Fa !== null ? (gi() || Bt?.is_fork) && Fa.set(n, t) : ci(n));
}
function Kf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && er(() => {
        t.ac.abort(mo), t.ac = null;
      }), t.fn !== null && (t.teardown = Xt), fo(t, 0), pi(t));
}
function zu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Ns(t);
}
let hl = null, vs = null, Bt = null, Bl = null, Fa = null, Hl = null, lo = !1, vl = !1, ks = null, Co = null;
var qi = 0;
let Gf = 1;
class Cr {
  id = Gf++;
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
    vs === null ? hl = vs = this : (vs.#t = this, this.#n = vs), vs = this;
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
        En(s, Ba), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, qi++ > 1e3 && (this.#v(), Vf());
    for (const c of this.#c)
      this.#u.delete(c), En(c, In), this.schedule(c);
    for (const c of this.#u)
      En(c, Ba), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = ks = [], r = [], s = Co = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Lu(c), this.#_() || this.discard(), u;
      }
    if (Bt = null, s.length > 0) {
      var o = Cr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ks = null, Co = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Cu(c, u);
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
    this.#l.clear(), Bl = this, Yi(r), Yi(a), Bl = null, this.#i?.resolve();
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
      var o = s.f, l = (o & (za | mr)) !== 0, i = l && (o & Nn) !== 0, c = i || (o & aa) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Nn : (o & Os) !== 0 ? a.push(s) : yo(s) && ((o & Ra) !== 0 && this.#u.add(s), Ns(s));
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
      if (s !== null && !((r.f & Wn) !== 0 && (r.f & (In | Ba)) === 0))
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
            o & (Es | Ra) && !this.async_deriveds.has(l) && (this.#u.delete(l), En(l, In), this.schedule(l));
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
      Tu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Ln && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & zr) === 0 && (this.current.set(t, [a, r]), Fa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Bt = this;
  }
  deactivate() {
    Bt = null, Fa = null;
  }
  flush() {
    try {
      vl = !0, Bt = this, this.#m();
    } finally {
      qi = 0, Hl = null, ks = null, Co = null, vl = !1, Bt = null, Fa = null, ls.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(eo);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let m = hl; m !== null; m = m.#t) {
      var t = m.id < this.id, a = [];
      for (const [h, [p, x]] of this.current) {
        if (m.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            m.current.get(h)[0]
          );
          if (t && p !== r)
            m.current.set(h, [p, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, p] of this.async_deriveds) {
          const x = m.async_deriveds.get(h);
          x && p.promise.then(x.resolve).catch(x.reject);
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
              m.unskip_effect(h, (p) => {
                (p.f & (Ra | Es)) !== 0 ? m.schedule(p) : m.#h([p]);
              });
          m.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Ou(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([h, p]) => {
            const x = this.current.get(h);
            return x ? x[0] !== p[0] || x[1] !== p[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (wa | aa | jo)) === 0 && fi(h, u, i) && ((h.f & (Es | Ra)) !== 0 ? (En(h, In), m.schedule(h)) : m.#c.add(h));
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
    return (this.#i ??= vu()).promise;
  }
  static ensure() {
    if (Bt === null) {
      const t = Bt = new Cr();
      !vl && !lo && Da(() => {
        t.#e || t.flush();
      });
    }
    return Bt;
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
    if (Hl = t, t.b?.is_pending && (t.f & (Os | al | gu)) !== 0 && (t.f & fs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (ks !== null && a === Ht && (Gt === null || (Gt.f & Wn) === 0))
        return;
      if ((r & (mr | za)) !== 0) {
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
      t === null ? hl = a : t.#t = a, a === null ? vs = t : a.#n = t, this.linked = !1;
    }
  }
}
function Xf(n) {
  var t = lo;
  lo = !0;
  try {
    for (var a; ; ) {
      if (Cf(), Bt === null)
        return (
          /** @type {T} */
          a
        );
      Bt.flush();
    }
  } finally {
    lo = t;
  }
}
function Vf() {
  try {
    cf();
  } catch (n) {
    Ar(n, Hl);
  }
}
let cr = null;
function Yi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (wa | aa)) === 0 && yo(r) && (cr = /* @__PURE__ */ new Set(), Ns(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Wu(r), cr?.size > 0)) {
        ls.clear();
        for (const s of cr) {
          if ((s.f & (wa | aa)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            cr.has(l) && (cr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (wa | aa)) === 0 && Ns(c);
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
      ) : (o & (Es | Ra)) !== 0 && (o & In) === 0 && fi(s, t, r) && (En(s, In), hi(
        /** @type {Effect} */
        s
      ));
    }
}
function fi(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Fo.call(t, s))
        return !0;
      if ((s.f & Wn) !== 0 && fi(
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
function hi(n) {
  Bt.schedule(n);
}
function Cu(n, t) {
  if (!((n.f & za) !== 0 && (n.f & Nn) !== 0)) {
    (n.f & In) !== 0 ? t.d.push(n) : (n.f & Ba) !== 0 && t.m.push(n), En(n, Nn);
    for (var a = n.first; a !== null; )
      Cu(a, t), a = a.next;
  }
}
function Lu(n) {
  En(n, Nn);
  for (var t = n.first; t !== null; )
    Lu(t), t = t.next;
}
let qo = /* @__PURE__ */ new Set();
const ls = /* @__PURE__ */ new Map();
let Nu = !1;
function ds(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: yu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function Z(n, t) {
  const a = ds(n);
  return Gu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Jf(n, t = !1, a = !0) {
  const r = ds(n);
  return t || (r.equals = xu), r;
}
function _(n, t, a = !1) {
  Gt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ja || (Gt.f & jo) !== 0) && ku() && (Gt.f & (Wn | Ra | Es | jo)) !== 0 && (Qa === null || !Qa.has(n)) && hf();
  let r = a ? Yt(t) : t;
  return Ls(n, r, Co);
}
function Ls(n, t, a = null) {
  if (!n.equals(t)) {
    ls.set(n, br ? t : n.v);
    var r = Cr.ensure();
    if (r.capture(n, t), (n.f & Wn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & In) !== 0 && di(s), Fa === null && ci(s);
    }
    n.wv = Vu(), Iu(n, In, a), Ht !== null && (Ht.f & Nn) !== 0 && (Ht.f & (za | mr)) === 0 && (Ma === null ? ih([n]) : Ma.push(n)), !r.is_fork && qo.size > 0 && !Nu && Zf();
  }
  return t;
}
function Zf() {
  Nu = !1;
  for (const n of qo) {
    (n.f & Nn) !== 0 && En(n, Ba);
    let t;
    try {
      t = yo(n);
    } catch {
      t = !0;
    }
    t && Ns(n);
  }
  qo.clear();
}
function vi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return _(n, a), r;
}
function io(n) {
  _(n, n.v + 1);
}
function Iu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & In) === 0;
      if (c && En(l, t), (i & jo) !== 0)
        qo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Wn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Fa?.delete(u), (i & us) === 0 && (i & Pa && (Ht === null || (Ht.f & Bo) === 0) && (l.f |= us), Iu(u, Ba, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Ra) !== 0 && cr !== null && cr.add(d), a !== null ? a.push(d) : hi(d);
      }
    }
}
function Yt(n) {
  if (typeof n != "object" || n === null || Or in n)
    return n;
  const t = li(n);
  if (t !== hu && t !== Zd)
    return n;
  var a = /* @__PURE__ */ new Map(), r = tl(n), s = /* @__PURE__ */ Z(0), o = cs, l = (i) => {
    if (cs === o)
      return i();
    var c = Gt, u = cs;
    Oa(null), Ki(o);
    var d = i();
    return Oa(c), Ki(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ Z(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && df();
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
            const d = l(() => /* @__PURE__ */ Z(Ln));
            a.set(c, d), io(s);
          }
        } else
          _(u, Ln), io(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Or)
          return n;
        var d = a.get(c), m = c in i;
        if (d === void 0 && (!m || Pr(i, c)?.writable) && (d = l(() => {
          var p = Yt(m ? i[c] : Ln), x = /* @__PURE__ */ Z(p);
          return x;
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
          var m = a.get(c), h = m?.v;
          if (m !== void 0 && h !== Ln)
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
        if (c === Or)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Ln || Reflect.has(i, c);
        if (u !== void 0 || Ht !== null && (!d || Pr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Yt(i[c]) : Ln, p = /* @__PURE__ */ Z(h);
            return p;
          }), a.set(c, u));
          var m = e(u);
          if (m === Ln)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var m = a.get(c), h = c in i;
        if (r && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          m.v; p += 1) {
            var x = a.get(p + "");
            x !== void 0 ? _(x, Ln) : p in i && (x = l(() => /* @__PURE__ */ Z(Ln)), a.set(p + "", x));
          }
        if (m === void 0)
          (!h || Pr(i, c)?.writable) && (m = l(() => /* @__PURE__ */ Z(void 0)), _(m, Yt(u)), a.set(c, m));
        else {
          h = m.v !== Ln;
          var b = l(() => Yt(u));
          _(m, b);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && _(k, S + 1);
          }
          io(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((m) => {
          var h = a.get(m);
          return h === void 0 || h.v !== Ln;
        });
        for (var [u, d] of a)
          d.v !== Ln && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        ff();
      }
    }
  );
}
function Wi(n) {
  try {
    if (n !== null && typeof n == "object" && Or in n)
      return n[Or];
  } catch {
  }
  return n;
}
function Qf(n, t) {
  return Object.is(Wi(n), Wi(t));
}
var vn, Du, Fu, ju, Bu;
function $f() {
  if (vn === void 0) {
    vn = window, Du = document, Fu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    ju = Pr(t, "firstChild").get, Bu = Pr(t, "nextSibling").get, ji(n) && (n[Dl] = void 0, n[mu] = null, n[Fl] = void 0, n.__e = void 0), ji(a) && (a[jl] = void 0);
  }
}
function vr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function ur(n) {
  return (
    /** @type {TemplateNode | null} */
    ju.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  return (
    /** @type {TemplateNode | null} */
    Bu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ ur(n);
}
function Je(n, t = !1) {
  {
    var a = /* @__PURE__ */ ur(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ bo(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ bo(r);
  return r;
}
function eh(n) {
  n.textContent = "";
}
function Hu() {
  return !1;
}
function th(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function nh(n) {
  Ht === null && (Gt === null && lf(), of()), br && sf();
}
function ah(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function wr(n, t) {
  var a = Ht;
  a !== null && (a.f & aa) !== 0 && (n |= aa);
  var r = {
    ctx: Xn,
    deps: null,
    nodes: null,
    f: n | In | Pa,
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
  if ((n & Os) !== 0)
    ks !== null ? ks.push(r) : Cr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ns(r);
    } catch (l) {
      throw fa(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Bs) === 0 && (s = s.first, (n & Ra) !== 0 && (n & _r) !== 0 && s !== null && (s.f |= _r));
  }
  if (s !== null && (s.parent = a, a !== null && ah(s, a), Gt !== null && (Gt.f & Wn) !== 0 && (n & mr) === 0)) {
    var o = (
      /** @type {Derived} */
      Gt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function gi() {
  return Gt !== null && !ja;
}
function wo(n) {
  const t = wr(al, null);
  return En(t, Nn), t.teardown = n, t;
}
function Pt(n) {
  nh();
  var t = (
    /** @type {Effect} */
    Ht.f
  ), a = !Gt && (t & za) !== 0 && Xn !== null && !Xn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Xn
    );
    (r.e ??= []).push(n);
  } else
    return qu(n);
}
function qu(n) {
  return wr(Os | ef, n);
}
function rh(n) {
  Cr.ensure();
  const t = wr(mr | Bs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? is(t, () => {
      fa(t), r(void 0);
    }) : (fa(t), r(void 0));
  });
}
function Hs(n) {
  return wr(Os, n);
}
function sh(n) {
  return wr(Es | Bs, n);
}
function rl(n, t = 0) {
  return wr(al | t, n);
}
function C(n, t = [], a = [], r = []) {
  qf(r, t, a, (s) => {
    wr(al, () => {
      n(...s.map(e));
    });
  });
}
function qs(n, t = 0) {
  var a = wr(Ra | t, n);
  return a;
}
function Ta(n) {
  return wr(za | Bs, n);
}
function Yu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = br, r = Gt;
    Ui(!0), Oa(null);
    try {
      t.call(null);
    } finally {
      Ui(a), Oa(r);
    }
  }
}
function pi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && er(() => {
      s.abort(mo);
    });
    var r = a.next;
    (a.f & mr) !== 0 ? a.parent = null : fa(a, t), a = r;
  }
}
function oh(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & za) === 0 && fa(t), t = a;
  }
}
function fa(n, t = !0) {
  var a = !1;
  (t || (n.f & $d) !== 0) && n.nodes !== null && n.nodes.end !== null && (lh(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Il, pi(n, t && !a), fo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Yu(n), n.f ^= Il, n.f |= wa;
  var s = n.parent;
  s !== null && s.first !== null && Wu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function lh(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ bo(n);
    n.remove(), n = a;
  }
}
function Wu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function is(n, t, a = !0) {
  var r = [];
  Uu(n, r, !0);
  var s = () => {
    a && fa(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Uu(n, t, a) {
  if ((n.f & aa) === 0) {
    n.f ^= aa;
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
        (s.f & za) !== 0 && (n.f & Ra) !== 0;
        Uu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Yo(n) {
  Ku(n, !0);
}
function Ku(n, t) {
  if ((n.f & aa) !== 0) {
    n.f ^= aa, (n.f & Nn) === 0 && (En(n, In), Cr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & _r) !== 0 || (a.f & za) !== 0;
      Ku(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function mi(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ bo(a);
      t.append(a), a = s;
    }
}
let Lo = !1, br = !1;
function Ui(n) {
  br = n;
}
let Gt = null, ja = !1;
function Oa(n) {
  Gt = n;
}
let Ht = null;
function $a(n) {
  Ht = n;
}
let Qa = null;
function Gu(n) {
  Gt !== null && (Qa ??= /* @__PURE__ */ new Set()).add(n);
}
let ua = null, ba = 0, Ma = null;
function ih(n) {
  Ma = n;
}
let Xu = 1, ss = 0, cs = ss;
function Ki(n) {
  cs = n;
}
function Vu() {
  return ++Xu;
}
function yo(n) {
  var t = n.f;
  if ((t & In) !== 0)
    return !0;
  if (t & Wn && (n.f &= ~us), (t & Ba) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (yo(
        /** @type {Derived} */
        o
      ) && Pu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Pa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Fa === null && En(n, Nn);
  }
  return !1;
}
function Ju(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Qa !== null && Qa.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Wn) !== 0 ? Ju(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? En(o, In) : (o.f & Nn) !== 0 && En(o, Ba), hi(
        /** @type {Effect} */
        o
      ));
    }
}
function Zu(n) {
  var t = ua, a = ba, r = Ma, s = Gt, o = Qa, l = Xn, i = ja, c = cs, u = n.f;
  ua = /** @type {null | Value[]} */
  null, ba = 0, Ma = null, Gt = (u & (za | mr)) === 0 ? n : null, Qa = null, Cs(n.ctx), ja = !1, cs = ++ss, n.ac !== null && (er(() => {
    n.ac.abort(mo);
  }), n.ac = null);
  try {
    n.f |= Bo;
    var d = (
      /** @type {Function} */
      n.fn
    ), m = d();
    n.f |= fs;
    var h = n.deps, p = Bt?.is_fork;
    if (ua !== null) {
      var x;
      if (p || fo(n, ba), h !== null && ba > 0)
        for (h.length = ba + ua.length, x = 0; x < ua.length; x++)
          h[ba + x] = ua[x];
      else
        n.deps = h = ua;
      if (gi() && (n.f & Pa) !== 0)
        for (x = ba; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !p && h !== null && ba < h.length && (fo(n, ba), h.length = ba);
    if (ku() && Ma !== null && !ja && h !== null && (n.f & (Wn | Ba | In)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Ma.length; x++)
        Ju(
          Ma[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (ss++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = ss;
      if (t !== null)
        for (const b of t)
          b.rv = ss;
      Ma !== null && (r === null ? r = Ma : r.push(.../** @type {Source[]} */
      Ma));
    }
    return (n.f & zr) !== 0 && (n.f ^= zr), m;
  } catch (b) {
    return Mu(b);
  } finally {
    n.f ^= Bo, ua = t, ba = a, Ma = r, Gt = s, Qa = o, Cs(l), ja = i, cs = c;
  }
}
function ch(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Xd.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Wn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ua === null || !Fo.call(ua, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Pa) !== 0 && (o.f ^= Pa, o.f &= ~us), o.v !== Ln && ci(o), o.ac !== null && er(() => {
      o.ac.abort(mo), o.ac = null, En(o, In);
    }), Kf(o), fo(o, 0);
  }
}
function fo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      ch(n, a[r]);
}
function Ns(n) {
  var t = n.f;
  if ((t & wa) === 0) {
    En(n, Nn);
    var a = Ht, r = Lo;
    Ht = n, Lo = (t & (za | mr)) === 0;
    try {
      (t & (Ra | gu)) !== 0 ? oh(n) : pi(n), Yu(n);
      var s = Zu(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Xu;
      var o;
    } finally {
      Lo = r, Ht = a;
    }
  }
}
async function Lr() {
  await Promise.resolve(), Xf();
}
function e(n) {
  var t = n.f, a = (t & Wn) !== 0;
  if (Gt !== null && !ja) {
    var r = Ht !== null && (Ht.f & wa) !== 0;
    if (!r && (Qa === null || !Qa.has(n))) {
      var s = Gt.deps;
      if ((Gt.f & Bo) !== 0)
        n.rv < ss && (n.rv = ss, ua === null && s !== null && s[ba] === n ? ba++ : ua === null ? ua = [n] : ua.push(n));
      else {
        Gt.deps ??= [], Fo.call(Gt.deps, n) || Gt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Gt] : Fo.call(o, Gt) || o.push(Gt);
      }
    }
  }
  if (br && ls.has(n))
    return ls.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (br) {
      var i = l.v;
      return ((l.f & Nn) === 0 && l.reactions !== null || $u(l)) && (i = di(l)), ls.set(l, i), i;
    }
    var c = (l.f & Pa) === 0 && !ja && Gt !== null && (Lo || (Gt.f & Pa) !== 0), u = (l.f & fs) === 0;
    yo(l) && (c && (l.f |= Pa), Pu(l)), c && !u && (zu(l), Qu(l));
  }
  if (Fa?.has(n))
    return Fa.get(n);
  if ((n.f & zr) !== 0)
    throw n.v;
  return n.v;
}
function Qu(n) {
  if (n.f |= Pa, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Wn) !== 0 && (t.f & Pa) === 0 && (zu(
        /** @type {Derived} */
        t
      ), Qu(
        /** @type {Derived} */
        t
      ));
}
function $u(n) {
  if (n.v === Ln) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (ls.has(t) || (t.f & Wn) !== 0 && $u(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function _n(n) {
  var t = ja;
  try {
    return ja = !0, n();
  } finally {
    ja = t;
  }
}
const uh = ["touchstart", "touchmove"];
function dh(n) {
  return uh.includes(n);
}
const to = Symbol("events"), ed = /* @__PURE__ */ new Set(), ql = /* @__PURE__ */ new Set();
function td(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Yl.call(t, o), !o.cancelBubble)
      return er(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Da(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function fh(n, t, a, r = {}) {
  var s = td(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ct(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = td(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && wo(() => {
    t.removeEventListener(n, l, o);
  });
}
function Q(n, t, a) {
  (t[to] ??= {})[n] = a;
}
function jt(n) {
  for (var t = 0; t < n.length; t++)
    ed.add(n[t]);
  for (var a of ql)
    a(n);
}
let Gi = null;
function Yl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Gi = n;
  var l = 0, i = Gi === n && n[to];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[to] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Vd(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Gt, m = Ht;
    Oa(null), $a(null);
    try {
      for (var h, p = []; o !== null && o !== t; ) {
        try {
          var x = o[to]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (b) {
          h ? p.push(b) : h = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of p)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      n[to] = t, delete n.currentTarget, Oa(d), $a(m);
    }
  }
}
const hh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function vh(n) {
  return (
    /** @type {string} */
    hh?.createHTML(n) ?? n
  );
}
function nd(n) {
  var t = th("template");
  return t.innerHTML = vh(n.replaceAll("<!>", "<!---->")), t.content;
}
function Is(n, t) {
  var a = (
    /** @type {Effect} */
    Ht
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & wu) !== 0, r = (t & Ef) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = nd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ ur(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Fu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ur(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Is(i, c);
    } else
      Is(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function gh(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & wu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        nd(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ ur(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ ur(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ ur(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ ur(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ur(u)
      ), m = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Is(d, m);
    } else
      Is(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Vn(n, t) {
  return /* @__PURE__ */ gh(n, t, "svg");
}
function gn(n = "") {
  {
    var t = vr(n + "");
    return Is(t, t), t;
  }
}
function da() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = vr();
  return n.append(t, a), Is(t, a), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Wl = !0;
function L(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[jl] ??= n.nodeValue) && (n[jl] = a, n.nodeValue = `${a}`);
}
function ph(n, t) {
  return mh(n, t);
}
const So = /* @__PURE__ */ new Map();
function mh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  $f();
  var c = void 0, u = rh(() => {
    var d = a ?? t.appendChild(vr());
    Bf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        It({});
        var x = (
          /** @type {ComponentContext} */
          Xn
        );
        o && (x.c = o), s && (r.$$events = s), Wl = l, c = n(p, r) || {}, Wl = !0, Dt();
      },
      i
    );
    var m = /* @__PURE__ */ new Set(), h = (p) => {
      for (var x = 0; x < p.length; x++) {
        var b = p[x];
        if (!m.has(b)) {
          m.add(b);
          var g = dh(b);
          for (const A of [t, document]) {
            var k = So.get(A);
            k === void 0 && (k = /* @__PURE__ */ new Map(), So.set(A, k));
            var S = k.get(b);
            S === void 0 ? (A.addEventListener(b, Yl, { passive: g }), k.set(b, 1)) : k.set(b, S + 1);
          }
        }
      }
    };
    return h(nl(ed)), ql.add(h), () => {
      for (var p of m)
        for (const g of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            So.get(g)
          ), b = (
            /** @type {number} */
            x.get(p)
          );
          --b == 0 ? (g.removeEventListener(p, Yl), x.delete(p), x.size === 0 && So.delete(g)) : x.set(p, b);
        }
      ql.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return _h.set(c, u), c;
}
let _h = /* @__PURE__ */ new WeakMap();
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
        Yo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Yo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (fa(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            mi(l, u), u.append(vr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            fa(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), is(l, i, !1)) : i();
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
      a.includes(r) || (fa(s.effect), this.#t.delete(r));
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
    ), s = Hu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = vr();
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
function X(n, t, a = !1) {
  var r = new sl(n), s = a ? _r : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  qs(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const bh = Symbol("NaN");
function ho(n, t, a) {
  var r = new sl(n);
  qs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    bh), r.ensure(s, a);
  });
}
function Ia(n, t) {
  return t;
}
function wh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let m = t[i];
    is(
      m,
      () => {
        if (o) {
          if (o.pending.delete(m), o.done.add(m), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Ul(n, nl(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      eh(d), d.append(u), n.items.clear();
    }
    Ul(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Ul(n, t, a = !0) {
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
      mi(o, l);
    } else
      fa(t[s], a);
  }
}
var Xi;
function Mt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & bu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(vr());
  }
  var d = null, m = /* @__PURE__ */ _o(() => {
    var A = a();
    return (
      /** @type {V[]} */
      tl(A) ? A : A == null ? [] : nl(A)
    );
  }), h, p = /* @__PURE__ */ new Map(), x = !0;
  function b(A) {
    (S.effect.f & wa) === 0 && (S.pending.delete(A), S.fallback = d, yh(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Za) === 0 ? Yo(d) : (d.f ^= Za, no(d, null, l)) : is(d, () => {
      d = null;
    })));
  }
  function g(A) {
    S.pending.delete(A);
  }
  var k = qs(() => {
    h = /** @type {V[]} */
    e(m);
    for (var A = h.length, z = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Bt
    ), T = Hu(), P = 0; P < A; P += 1) {
      var j = h[P], D = r(j, P), O = x ? null : i.get(D);
      O ? (O.v && Ls(O.v, j), O.i && Ls(O.i, P), T && I.unskip_effect(O.e)) : (O = xh(
        i,
        x ? l : Xi ??= vr(),
        j,
        D,
        P,
        s,
        t,
        a
      ), x || (O.e.f |= Za), i.set(D, O)), z.add(D);
    }
    if (A === 0 && o && !d && (x ? d = Ta(() => o(l)) : (d = Ta(() => o(Xi ??= vr())), d.f |= Za)), A > z.size && rf(), !x)
      if (p.set(I, z), T) {
        for (const [N, B] of i)
          z.has(N) || I.skip_effect(B.e);
        I.oncommit(b), I.ondiscard(g);
      } else
        b(I);
    e(m);
  }), S = { effect: k, items: i, pending: p, outrogroups: null, fallback: d };
  x = !1;
}
function Zs(n) {
  for (; n !== null && (n.f & za) === 0; )
    n = n.next;
  return n;
}
function yh(n, t, a, r, s) {
  var o = (r & mf) !== 0, l = t.length, i = n.items, c = Zs(n.effect.first), u, d = null, m, h = [], p = [], x, b, g, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], b = s(x, k), g = /** @type {EachItem} */
      i.get(b).e, (g.f & Za) === 0 && (g.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(g));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], b = s(x, k), g = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const O of n.outrogroups)
        O.pending.delete(g), O.done.delete(g);
    if ((g.f & aa) !== 0 && (Yo(g), o && (g.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Za) !== 0)
      if (g.f ^= Za, g === c)
        no(g, null, a);
      else {
        var S = d ? d.next : c;
        g === n.effect.last && (n.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Mr(n, d, g), Mr(n, g, S), no(g, S, a), d = g, h = [], p = [], c = Zs(d.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (h.length < p.length) {
          var A = p[0], z;
          d = A.prev;
          var I = h[0], T = h[h.length - 1];
          for (z = 0; z < h.length; z += 1)
            no(h[z], A, a);
          for (z = 0; z < p.length; z += 1)
            u.delete(p[z]);
          Mr(n, I.prev, T.next), Mr(n, d, I), Mr(n, T, A), c = A, d = T, k -= 1, h = [], p = [];
        } else
          u.delete(g), no(g, c, a), Mr(n, g.prev, g.next), Mr(n, g, d === null ? n.effect.first : d.next), Mr(n, d, g), d = g;
        continue;
      }
      for (h = [], p = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = Zs(c.next);
      if (c === null)
        continue;
    }
    (g.f & Za) === 0 && h.push(g), d = g, c = Zs(g.next);
  }
  if (n.outrogroups !== null) {
    for (const O of n.outrogroups)
      O.pending.size === 0 && (Ul(n, nl(O.done)), n.outrogroups?.delete(O));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (g of u)
        (g.f & aa) === 0 && P.push(g);
    for (; c !== null; )
      (c.f & aa) === 0 && c !== n.fallback && P.push(c), c = Zs(c.next);
    var j = P.length;
    if (j > 0) {
      var D = (r & bu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < j; k += 1)
          P[k].nodes?.a?.measure();
        for (k = 0; k < j; k += 1)
          P[k].nodes?.a?.fix();
      }
      wh(n, P, D);
    }
  }
  o && Da(() => {
    if (m !== void 0)
      for (g of m)
        g.nodes?.a?.apply();
  });
}
function xh(n, t, a, r, s, o, l, i) {
  var c = (l & gf) !== 0 ? (l & _f) === 0 ? /* @__PURE__ */ Jf(a, !1, !1) : ds(a) : null, u = (l & pf) !== 0 ? ds(s) : null;
  return {
    v: c,
    i: u,
    e: Ta(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function no(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Za) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ bo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Mr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function xo(n, t, ...a) {
  var r = new sl(n);
  qs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, _r);
}
function kh(n, t, a) {
  var r = new sl(n);
  qs(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, _r);
}
const Sh = () => performance.now(), dr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Sh(),
  tasks: /* @__PURE__ */ new Set()
};
function ad() {
  const n = dr.now();
  dr.tasks.forEach((t) => {
    t.c(n) || (dr.tasks.delete(t), t.f());
  }), dr.tasks.size !== 0 && dr.tick(ad);
}
function Mh(n) {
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
function Eh(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Vi(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Eh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Th = (n) => n;
function Ah(n, t, a) {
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
          var p = n.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var x = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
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
  var s = (n & kf) !== 0, o = (n & Sf) !== 0, l = s && o, i = (n & Mf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, m = t.style.overflow, h, p;
  function x() {
    return er(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || h?.abort(), h = Wo(
        t,
        x(),
        p,
        1,
        () => {
          Mo(t, "introstart");
        },
        () => {
          Mo(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = m;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, p = Wo(
        t,
        x(),
        h,
        0,
        () => {
          Mo(t, "outrostart");
        },
        () => {
          Mo(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      h?.abort(), p?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ht
  );
  if ((g.nodes.t ??= []).push(b), s && Wl) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        g.parent
      ); S && (S.f & _r) !== 0; )
        for (; (S = S.parent) && (S.f & Ra) === 0; )
          ;
      k = !S || (S.f & fs) !== 0;
    }
    k && Hs(() => {
      _n(() => b.in());
    });
  }
}
function Wo(n, t, a, r, s, o) {
  var l = r === 1;
  if (xs(t)) {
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
      abort: Xt,
      deactivate: Xt,
      reset: Xt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: m, easing: h = Th } = t;
  var p = [];
  if (l && a === void 0 && (m && m(0, 1), d)) {
    var x = Vi(d(0, 1));
    p.push(x, x);
  }
  var b = () => 1 - r, g = n.animate(p, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - k, A = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), z = [];
    if (A > 0) {
      var I = !1;
      if (d)
        for (var T = Math.ceil(A / 16.666666666666668), P = 0; P <= T; P += 1) {
          var j = k + S * h(P / T), D = Vi(d(j, 1 - j));
          z.push(D), I ||= D.overflow === "hidden";
        }
      I && (n.style.overflow = "hidden"), b = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return k + S * h(O / A);
      }, m && Mh(() => {
        if (g.playState !== "running") return !1;
        var O = b();
        return m(O, 1 - O), !0;
      });
    }
    g = n.animate(z, { duration: A, fill: "forwards" }), g.onfinish = () => {
      b = () => r, m?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = Xt);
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
  Hs(() => {
    var r = _n(() => t(n, a?.()) || {});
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
function Rh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = rd(n)) && (r && (r += " "), r += t);
  return r;
}
function ol(n) {
  return typeof n == "object" ? Rh(n) : n ?? "";
}
const Ji = [...` 	
\r\f \v\uFEFF`];
function Ph(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Ji.includes(r[l - 1])) && (i === r.length || Ji.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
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
function zh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Zi(r)), s && (a += Zi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ge(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Dl]
  );
  if (l !== a || l === void 0) {
    var i = Ph(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Dl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function gl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Wt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Fl]
  );
  if (s !== t) {
    var o = zh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Fl] = t;
  } else r && (Array.isArray(r) ? (gl(n, a?.[0], r[0]), gl(n, a?.[1], r[1], "important")) : gl(n, a, r));
  return r;
}
function ao(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!tl(t))
      return Rf();
    for (var r of n.options)
      r.selected = t.includes(Qi(r));
    return;
  }
  for (r of n.options) {
    var s = Qi(r);
    if (Qf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Eo(n) {
  var t = new MutationObserver(() => {
    "__value" in n && ao(n, n.__value);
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
  }), wo(() => {
    t.disconnect();
  });
}
function Qi(n) {
  return "__value" in n ? n.__value : n.value;
}
const Oh = Symbol("is custom element"), Ch = Symbol("is html"), Lh = nf ? "progress" : "PROGRESS";
function fr(n, t) {
  var a = _i(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Lh) || (n.value = t ?? "");
}
function Nh(n, t) {
  var a = _i(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function fe(n, t, a, r) {
  var s = _i(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[tf] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Ih(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function _i(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[mu] ??= {
      [Oh]: n.nodeName.includes("-"),
      [Ch]: n.namespaceURI === Tf
    }
  );
}
var $i = /* @__PURE__ */ new Map();
function Ih(n) {
  var t = n.getAttribute("is") || n.nodeName, a = $i.get(t);
  if (a) return a;
  $i.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Jd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = li(s);
  }
  return a;
}
function vo(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Ff(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = pl(n) ? ml(o) : o, a(o), Bt !== null && r.add(Bt), await Lr(), o !== (o = t())) {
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
  _n(t) == null && n.value && (a(pl(n) ? ml(n.value) : n.value), Bt !== null && r.add(Bt)), rl(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Bt
      );
      if (r.has(o))
        return;
    }
    pl(n) && s === ml(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function pl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function ml(n) {
  return n === "" ? null : +n;
}
class bi {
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
          bi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Dh = /* @__PURE__ */ new bi({
  box: "border-box"
});
function Nr(n, t, a) {
  var r = Dh.observe(n, () => a(n[t]));
  Hs(() => (_n(() => a(n[t])), r));
}
function _l(n, t) {
  return n === t || n?.[Or] === t;
}
function Un(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Xn.r
  ), o = (
    /** @type {Effect} */
    Ht
  );
  return Hs(() => {
    var l, i;
    return rl(() => {
      l = i, i = [], _n(() => {
        _l(a(...i), n) || (t(n, ...i), l && _l(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Il; )
        c = c.parent;
      const u = () => {
        i && _l(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function Fh(n, t, a = t) {
  var r = n === "x", s = () => er(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  rl(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Hs(s), wo(() => {
    removeEventListener("scroll", s);
  });
}
function sd(n, t) {
  Df(window, ["resize"], () => er(() => t(window[n])));
}
const jh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (xs(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      xs(s) && (s = s());
      const o = Pr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (xs(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Pr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Or || t === pu) return !1;
    for (let a of n.props)
      if (xs(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (xs(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Bh(...n) {
  return new Proxy({ props: n }, jh);
}
function se(n, t, a, r) {
  var s = !0, o = (a & yf) !== 0, l = (a & xf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ uo(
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
    var h = Or in n || pu in n;
    m = Pr(n, t)?.set ?? (h && t in n ? (z) => n[t] = z : void 0);
  }
  var p, x = !1;
  o ? [p, x] = Nf(() => (
    /** @type {V} */
    n[t]
  )) : p = /** @type {V} */
  n[t], p === void 0 && r !== void 0 && (p = d(), m && (uf(), m(p)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (c = !0, z);
  }, (a & wf) === 0)
    return b;
  if (m) {
    var g = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, I) {
        return arguments.length > 0 ? ((!I || g || x) && m(I ? b() : z), z) : b();
      })
    );
  }
  var k = !1, S = ((a & bf) !== 0 ? uo : _o)(() => (k = !1, b()));
  o && e(S);
  var A = (
    /** @type {Effect} */
    Ht
  );
  return (
    /** @type {() => V} */
    (function(z, I) {
      if (arguments.length > 0) {
        const T = I ? e(S) : o ? Yt(z) : z;
        return _(S, T), k = !0, i !== void 0 && (i = T), z;
      }
      return br && k || (A.f & wa) !== 0 ? S.v : e(S);
    })
  );
}
function bn(n) {
  Xn === null && _u(), Pt(() => {
    const t = _n(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Hh(n) {
  Xn === null && _u(), bn(() => () => _n(n));
}
const qh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(qh);
const Yh = "X-Keep", Wh = "X-Stay", ll = 1 / 0, Uo = (n) => n === ll ? "full" : String(n), od = (n) => n === "full" ? ll : Number(n), Uh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Kh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Gh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Xh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: ll, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Vh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Ts = [768, 1536], ld = 0.9, yn = globalThis.document?.documentElement.dataset.hosted !== void 0, ec = globalThis.document?.documentElement.dataset.hosted === "out", wi = /* @__PURE__ */ new Set();
function Jh(n = []) {
  for (const t of n) wi.add(t);
}
const yi = (n, t) => `/${n}/${t}.webp${wi.has(t) ? "?hidden" : ""}`, Ss = (n, t = yn) => t ? `/p/384/${n}` : yi("t", n), tc = (n, t = yn) => t ? `/p/160/${n}` : yi("t", n), es = (n) => Ts.find((t) => n * ld <= t) ?? Ts[Ts.length - 1], Ko = (n, t = 1 / 0, a = yn) => a ? `/p/${es(t)}/${n}` : yi(es(t) === Ts[0] ? "m" : "d", n), id = Ts[Ts.length - 1], Zh = (n) => n * ld > id, Qh = (n, t = yn) => t ? `/p/full/${n}` : `/x/${n}.avif${wi.has(n) ? "?hidden" : ""}`;
function $h(n) {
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
const Kl = (n, t = {}) => n + $h(t);
async function ma(n, t = {}) {
  const a = await fetch(Kl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Jh(r.hidden), r;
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
function nc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Kt = {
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
  counts: (n, t) => ma("/api/triage/counts", { ...nc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ma("/api/triage/files"),
  screen: (n, t = {}) => ma("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ma("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ma("/api/triage/page", { ...nc(n), limit: a, ...t || {} }),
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
  // The grid's: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => _a("/api/people/photos", { action: "who", photos: n }),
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
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Wh]: "1" } : {} });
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
function ev() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function cd(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const ac = ["B", "KB", "MB", "GB", "TB"];
function Zn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < ac.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ac[a]}`;
}
function _t(n) {
  return (Number(n) || 0).toLocaleString();
}
const [tv, nv] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function gr(n, t = "long") {
  return (t === "long" ? tv : nv).format(il(n));
}
const av = new Intl.DateTimeFormat(void 0, { month: "long" }), xi = new Intl.DateTimeFormat(void 0, { month: "short" }), rv = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), ud = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function il(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function sv(n) {
  return n ? { name: xi.format(il(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function ov(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = il(n);
  return {
    month: xi.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: ud.format(a)
  };
}
function lv(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = il(n), s = n.slice(0, 4), o = rv.format(r), l = ud.format(r);
  return t && a >= 164 ? [[(a >= 202 ? av : xi).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const ki = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], dd = "photos.days";
function iv() {
  const n = localStorage.getItem(dd);
  return ki.some(({ value: t }) => t === n) ? n : "above";
}
function cv(n) {
  return localStorage.setItem(dd, n), n;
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
const rc = 2e3, Ea = {
  status: () => lr(""),
  drives: () => lr("/drives"),
  shots: () => lr("/shots"),
  pick: () => lr("/pick", {}),
  scan: (n) => lr("/scan", n === void 0 ? {} : { source: n }),
  add: () => lr("/add", {}),
  stop: () => lr("/stop", {}),
  drop: () => lr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += rc)
      await lr("/choose", { [n]: t.slice(a, a + rc) });
  }
}, Gl = (n) => `/api/import/t/${n.s}.webp`, uv = (n) => `/api/import/p/${n.s}.webp`, dv = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Go = (n) => dv[n.hint], fd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Xl = (n) => n ? gr(n) : "No reliable date";
function fv(n) {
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
const Vl = (n, t, a = t + "s") => `${_t(n)} ${n === 1 ? t : a}`, Jl = (n, t) => [n && Vl(n, "photo"), t && Vl(t, "video")].filter(Boolean).join(" and "), Zl = "http://www.w3.org/2000/svg", ts = {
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
  ...ts,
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
}, hv = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: hr },
  { dark: "control", light: "controlLight", base: hr },
  { dark: "ink", light: "inkLight", base: hr },
  { dark: "tally", light: "tallyLight", base: hr },
  { dark: "tallyInk", light: "tallyInkLight", base: hr }
], Ql = /* @__PURE__ */ new Set();
let Aa = { ...hr };
function vv() {
  return Aa;
}
function bl(n) {
  Aa = mv(n), Si();
  for (const t of Ql) t(Aa);
  return Aa;
}
function gv(n) {
  return Ql.add(n), () => Ql.delete(n);
}
function ro(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function pv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: qn(ro(n.r, t.r), 0, 255),
    g: qn(ro(n.g, t.g), 0, 255),
    b: qn(ro(n.b, t.b), 0, 255),
    a: qn(ro(n.a, t.a), 0, 1)
  };
}
function mv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(hr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = pv(t[r], s) : a[r] = ro(t[r], s);
  return a;
}
function Sa({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Mn(r, 3)})`;
}
function Mn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function sc(n, t) {
  const a = 0.4 + qn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - qn(t, 0, 100) / 100) };
}
function oc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? qn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return qn(o ** (0.1 + qn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const _v = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function bv(n, t, a) {
  const r = qn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const x = p / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const m = [], h = (p, x, b, g) => {
    let k = Math.atan2(p, -x);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(g, b);
    S < 0 && (S += Math.PI * 2);
    const A = Mn(oc(S, a), 3);
    m.push(`rgba(255, 255, 255, ${A}) ${Mn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [p, x, b] of _v)
    for (let g = 0; g <= u; g++) {
      const [k, S] = d[b ? u - g : g];
      h(p * (i + k), x * (c + S), p * k ** (r - 1), -x * S ** (r - 1));
    }
  return m.push(`rgba(255, 255, 255, ${Mn(oc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function Si() {
  const n = Aa, t = document.documentElement.style, a = sc(n.refFresnelRange, n.refFresnelHardness), r = sc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Mn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Mn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Sa(n.tint)), t.setProperty("--glass-tint-light", Sa(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Sa(n.sheet)), t.setProperty("--glass-tint-sheet-light", Sa(n.sheetLight)), t.setProperty("--glass-ctl-dark", Sa(n.control)), t.setProperty("--glass-ctl-light", Sa(n.controlLight)), t.setProperty("--glass-text-dark", Sa(n.ink)), t.setProperty("--glass-text-light", Sa(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Sa(n.tally)), t.setProperty("--glass-tint-tally-light", Sa(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Sa(n.tallyInk)), t.setProperty("--glass-text-tally-light", Sa(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Mn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Mn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Mn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Mn(Math.max(n.pageTop, 0))}px`), t.setProperty(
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
function wv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const yv = 0.75;
function xv(n, t, a) {
  const r = n / 2, s = t / 2, o = qn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, p) => wv(h - r, p - s, r, s, l, o), d = 256, m = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const p = 1 - h / d, x = Math.asin(qn(p * p, 0, 1)), b = Math.asin(qn(Math.sin(x) / c, 0, 1));
    m[h] = Math.tan(x - b) * i;
  }
  return (h, p) => {
    const x = Math.max(-u(h, p), yv);
    if (x >= i) return null;
    const b = m[Math.round(x / i * d)];
    if (b === 0) return null;
    const g = 0.75, k = u(h + g, p) - u(h - g, p), S = u(h, p + g) - u(h, p - g), A = Math.hypot(k, S);
    if (A === 0) return null;
    const z = -b / A;
    return { dx: k * z, dy: S * z };
  };
}
function kv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, m = new Float32Array(d), h = new Float32Array(d);
  let p = 0;
  for (let b = 0; b < o; b++)
    for (let g = 0; g < s; g++) {
      const k = r((g + 0.5) / a, (b + 0.5) / a);
      if (!k) continue;
      const S = b * s + g;
      m[S] = k.dx, h[S] = k.dy;
      const A = Math.hypot(k.dx, k.dy);
      A > p && (p = A);
    }
  const x = p > 0 ? 127 / p : 0;
  for (let b = 0; b < d; b++) {
    const g = b * 4;
    u[g] = 128 + qn(Math.round(m[b] * x), -127, 127), u[g + 1] = 128 + qn(Math.round(h[b] * x), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const wl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function yl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Mn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Sv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let gs = null, Mv = 0;
function Ev() {
  if (gs) return gs;
  const n = document.createElementNS(Zl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), gs = document.createElementNS(Zl, "defs"), n.appendChild(gs), document.body.appendChild(n), gs.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Sv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, gs;
}
function An(n) {
  const t = `glass-refract-${++Mv}`, a = document.createElementNS(Zl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Ev().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const m = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Aa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Aa.blurEdge ? d : "");
  }
  function p() {
    const I = getComputedStyle(n), T = I.borderTopLeftRadius, P = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...Aa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Aa.shapeRadius,
      shapeRoundness: P ? 2 ** P : Aa.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", bv(r, s, p()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = p(), T = kv(r, s, o, xv(r, s, I)), P = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + yl(T.scale * (1 + P), wl[0], "r") + yl(T.scale, wl[1], "g") + yl(T.scale * (1 - P), wl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const j = getComputedStyle(n).backdropFilter.includes("url(");
    j || (d = "", h()), n.classList.toggle("bends", j), u = c.map((D) => Aa[D]).join(" ");
  }
  function g() {
    m || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const k = new ResizeObserver(([I]) => {
    const T = I.borderBoxSize?.[0], P = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, x(), g());
  });
  k.observe(n);
  let S = null;
  function A() {
    S?.removeEventListener("change", A), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", A), g();
  }
  A();
  const z = gv(() => {
    x(), c.map((I) => Aa[I]).join(" ") !== u ? g() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), k.disconnect(), S.removeEventListener("change", A), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var Tv = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Av = /* @__PURE__ */ M("<section><!> <!></section>");
function Mi(n, t) {
  let a = se(t, "title", 3, ""), r = se(t, "middle", 3, !1);
  var s = Av();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Tv(), m = f(d);
      C(() => L(m, a())), y(u, d);
    };
    X(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  xo(c, () => t.children), Tn(s, (u) => An?.(u)), C(() => o = Ge(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var Rv = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Pv = /* @__PURE__ */ Vn('<path d="m15 25 6.5 6.5L34 18"></path>'), zv = /* @__PURE__ */ Vn('<path d="M24 14v13M24 33.5v.1"></path>'), Ov = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Cv = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Lv = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Nv = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Iv = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Dv = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Fv = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function jv(n, t) {
  It(t, !0);
  const a = (i) => {
    var c = Rv(), u = f(c);
    C(
      (d) => {
        fe(c, "title", t.batch.source), L(u, d);
      },
      [() => cl(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ W(() => t.batch.summary), s = /* @__PURE__ */ W(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ W(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ W(() => [
    [
      "Added",
      Jl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Zn(e(r).bytes)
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
  Mi(n, {
    middle: !0,
    children: (i, c) => {
      var u = Fv(), d = Je(u);
      let m;
      var h = v(f(d));
      {
        var p = (j) => {
          var D = Pv();
          y(j, D);
        }, x = (j) => {
          var D = zv();
          y(j, D);
        };
        X(h, (j) => {
          e(r).complete ? j(p) : j(x, -1);
        });
      }
      var b = v(d, 2);
      {
        var g = (j) => {
          var D = Ov(), O = v(Je(D), 2), N = v(f(O));
          a(N), y(j, D);
        }, k = (j) => {
          var D = Cv(), O = v(Je(D), 2), N = f(O);
          a(N), y(j, D);
        }, S = (j) => {
          var D = Iv(), O = v(Je(D), 2), N = f(O), B = v(N);
          a(B);
          var K = v(B), q = v(O, 2), ne = f(q);
          Mt(ne, 17, () => e(r).problems, (le) => le.name + le.why, (le, Se) => {
            var H = Lv(), V = f(H), ee = f(V), U = v(V, 2), _e = f(U);
            C(() => {
              L(ee, e(Se).name), L(_e, e(Se).why);
            }), y(le, H);
          });
          var G = v(ne, 2);
          {
            var $ = (le) => {
              var Se = Nv(), H = f(Se);
              C((V) => L(H, `and ${V ?? ""} more`), [
                () => _t(e(r).problem_count - e(r).problems.length)
              ]), y(le, Se);
            };
            X(G, (le) => {
              e(r).problem_count > e(r).problems.length && le($);
            });
          }
          C(
            (le) => {
              L(N, `${le ?? ""} in `), L(K, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Vl(e(r).problem_count, "file")]
          ), y(j, D);
        };
        X(b, (j) => {
          e(r).complete ? j(g) : e(r).checked ? j(S, -1) : j(k, 1);
        });
      }
      var A = v(b, 2);
      Mt(A, 21, () => e(l), ([j, D]) => j, (j, D) => {
        var O = /* @__PURE__ */ W(() => os(e(D), 2));
        let N = () => e(O)[0], B = () => e(O)[1];
        var K = Dv(), q = f(K), ne = f(q), G = v(q), $ = f(G);
        C(() => {
          L(ne, N()), L($, B());
        }), y(j, K);
      });
      var z = v(A, 2), I = f(z), T = v(I, 2), P = f(T);
      C(() => {
        m = Ge(d, 0, "mark svelte-7wjaef", null, m, { bad: !e(r).complete }), L(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), Q("click", I, function(...j) {
        t.onread?.apply(this, j);
      }), Q("click", T, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
const Pn = (
  /** @type {any} */
  globalThis.photosApp ?? null
), ns = [];
Pn && addEventListener("photosback", () => {
  const n = ns.pop();
  Pn.over(ns.length), n?.();
});
function Bv(n) {
  const t = () => n();
  return ns.push(t), Pn.over(ns.length), () => {
    const a = ns.indexOf(t);
    a < 0 || (ns.splice(a, 1), Pn.over(ns.length));
  };
}
function go(n) {
  if (Pn) return Bv(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Hv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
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
  const o = Qs(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Hv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = Qs(d)[Qs(d).indexOf(t) + u];
    else if (d) {
      const m = Qs(d);
      i = o[o.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const m = [...a.querySelectorAll("[data-col]")], h = m[m.indexOf(s) + u], p = h ? Qs(h) : [];
      i = p.find((x) => x.dataset.current === "true") ?? p[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Qs(n) {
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
function Ds(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var qv = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Yv = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ei(n, t) {
  It(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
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
  }), bn(() => go(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Yv();
  Ct("pointerdown", vn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ct("scroll", vn, () => r()()), Ct("blur", vn, () => r()()), Ct("keydown", vn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  Mt(c, 21, a, (d) => d.label, (d, m) => {
    var h = qv(), p = f(h), x = f(p);
    C(() => L(x, e(m).label)), Q("click", h, () => i(e(m))), y(d, h);
  }), Un(c, (d) => _(s, d), () => e(s)), Tn(c, (d) => An?.(d)), C(() => u = Wt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), Q("keydown", c, function(...d) {
    ul?.apply(this, d);
  }), Q("contextmenu", c, (d) => d.preventDefault()), ya(1, c, () => Xo, () => ({ duration: 140 })), ya(2, c, () => Xo, () => ({ duration: 90 })), y(n, c), Dt();
}
jt(["keydown", "contextmenu", "click"]);
var Wv = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), Uv = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function xl(n, t) {
  It(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ Z(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Uv(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  xo(u, () => t.children);
  var d = v(u, 2), m = f(d);
  {
    var h = (g) => {
      var k = Wv(), S = f(k);
      C(() => L(S, a())), Q("click", k, function(...A) {
        t.onno?.apply(this, A);
      }), y(g, k);
    };
    X(m, (g) => {
      a() && g(h);
    });
  }
  var p = v(m, 2);
  let x;
  var b = f(p);
  Tn(o, (g) => An?.(g)), Un(o, (g) => _(s, g), () => e(s)), C(() => {
    fe(o, "aria-label", t.title), L(c, t.title), x = Ge(p, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), L(b, t.yes);
  }), Ct("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), Q("click", o, (g) => g.target === e(s) && t.onno()), Q("keydown", o, (g) => g.stopPropagation()), Q("click", p, function(...g) {
    t.onyes?.apply(this, g);
  }), y(n, o), Dt();
}
jt(["click", "keydown"]);
const Jr = 236, Kv = 300, Ms = 6, No = 8, $l = 12, Gv = 42, lc = 58, hd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function vd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: fd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Xv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = ic(a, s, r, t)), s = [];
  }, l = vd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((m) => m.index ?? []));
    a.push({ day: i, top: r, height: lc, indices: u }), r += lc;
    for (const d of c) {
      const m = { unit: d, items: d.items, first: !0, last: !0 };
      if (Zr([m], t) < Jr * 0.8) {
        o();
        const x = [[]];
        for (const g of d.items)
          Zr([{ unit: d, items: x.at(-1) }], t) <= Jr && x.push([]), x.at(-1).push(g);
        const b = Zr([{ unit: d, items: x[0] }], t);
        x.forEach((g, k) => {
          const S = k === x.length - 1;
          r = ic(a, [{ unit: d, items: g, first: !k, last: S }], r, t, b);
        });
        continue;
      }
      const h = Zr(s, t), p = Zr([...s, m], t);
      s.length && p < Jr && Jr / p > h / Jr && o(), s.push(m), Zr(s, t) <= Jr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const As = (n) => n.unit.items.length > 1;
function gd(n, t) {
  return As(n) || As(t) ? $l : Ms;
}
function Zr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ms * (s.items.length - 1) + (As(s) ? No * 2 : 0), o && (a -= gd(n[o - 1], s));
    for (const l of s.items) r += hd(l);
  }), r ? a / r : 1 / 0;
}
function ic(n, t, a, r, s = 0) {
  const o = Zr(t, r), l = s ? Math.min(o, s) : o <= Kv ? o : Jr, i = Math.round(l), c = t.some(As), { first: u, last: d } = t[0], m = c && u ? Gv : 0, h = d ? No : Ms;
  c && n.at(-1)?.panels?.length === 0 && (a += $l - Ms);
  const p = [], x = [];
  let b = 0;
  t.forEach((k, S) => {
    S && (b += gd(t[S - 1], k));
    const A = Math.round(b);
    if (As(k) && (b += No), k.items.forEach((z, I) => {
      I && (b += Ms);
      const T = Math.round(b);
      b += hd(z) * l, p.push({ index: z.index, twin: z.twin, x: T, y: m, w: Math.round(b) - T, h: i });
    }), As(k)) {
      b += No;
      const { g: z, size: I } = k.unit, T = s ? r : Math.round(b) - A;
      x.push({ g: z, size: I, x: A, w: T, h: m + i + h, label: u, last: d });
    }
  });
  const g = m + i + (c ? h : 0);
  return n.push({ top: a, height: g, tiles: p, panels: x }), a + g + (c ? d ? $l : 0 : Ms);
}
function Vv(n, t, a) {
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
function Jv(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function kl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Io = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function pd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Zv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function cc(n, t, a, r = pd(t)) {
  const s = t.filter((l) => Io[n].has(l, r, a)), o = vd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Qv(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Ti(n) {
  try {
    const t = Uint8Array.from(atob(n), (B) => B.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, m = r >> 15, h = Math.max(3, m ? c ? 5 : 7 : r & 7), p = Math.max(3, m ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, b = 0;
    const g = (B, K, q) => {
      const ne = [];
      for (let G = 0; G < K; G++)
        for (let $ = G ? 0 : 1; $ * K < B * (K - G); $++) {
          const le = t[x + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          ne.push((le / 7.5 - 1) * q);
        }
      return ne;
    }, k = g(h, p, i), S = g(3, 3, u * 1.25), A = g(3, 3, d * 1.25), z = h / p, I = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), T = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), P = document.createElement("canvas");
    P.width = I, P.height = T;
    const j = P.getContext("2d", { willReadFrequently: !0 }), D = j.createImageData(I, T), O = [], N = [];
    for (let B = 0, K = 0; B < T; B++)
      for (let q = 0; q < I; q++, K += 4) {
        let ne = s, G = o, $ = l;
        for (let V = 0; V < h; V++) O[V] = Math.cos(Math.PI / I * (q + 0.5) * V);
        for (let V = 0; V < p; V++) N[V] = Math.cos(Math.PI / T * (B + 0.5) * V);
        for (let V = 0, ee = 0; V < p; V++)
          for (let U = V ? 0 : 1; U * p < h * (p - V); U++, ee++)
            ne += k[ee] * O[U] * N[V] * 2;
        for (let V = 0, ee = 0; V < 3; V++)
          for (let U = V ? 0 : 1; U < 3 - V; U++, ee++) {
            const _e = O[U] * N[V] * 2;
            G += S[ee] * _e, $ += A[ee] * _e;
          }
        const le = ne - 2 / 3 * G, Se = (3 * ne - le + $) / 2, H = Se - $;
        D.data[K] = Math.max(0, Math.min(255, Math.round(255 * Se))), D.data[K + 1] = Math.max(0, Math.min(255, Math.round(255 * H))), D.data[K + 2] = Math.max(0, Math.min(255, Math.round(255 * le))), D.data[K + 3] = 255;
      }
    return j.putImageData(D, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var $v = /* @__PURE__ */ M("<span> </span>"), eg = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), tg = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function ng(n, t) {
  It(t, !0);
  const a = /* @__PURE__ */ W(() => [
    t.best && "Best",
    Go(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = tg();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  Mt(c, 20, () => e(a), (p) => p, (p, x) => {
    var b = $v();
    let g;
    var k = f(b);
    C(
      (S) => {
        g = Ge(b, 1, "svelte-1q5l86f", null, g, S), L(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Go(t.shot) })
      ]
    ), y(p, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var m = (p) => {
      var x = gn("Discard");
      y(p, x);
    }, h = (p) => {
      var x = eg(), b = Je(x), g = f(b);
      C(() => L(g, t.shot.old ? "Turned down before" : "Discarded")), y(p, x);
    };
    X(d, (p) => {
      t.kept ? p(m) : p(h, -1);
    });
  }
  C(
    (p, x) => {
      s = Ge(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), fe(r, "data-shot", t.shot.s), fe(r, "data-at", t.box.index), o = Wt(r, "", o, p), fe(l, "aria-label", t.shot.files[0]), fe(i, "src", x), fe(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Ti(t.shot.th)})` : null
      }),
      () => Gl(t.shot)
    ]
  ), Q("contextmenu", r, function(...p) {
    t.onmenu?.apply(this, p);
  }), Q("click", l, function(...p) {
    t.onopen?.apply(this, p);
  }), Q("click", u, function(...p) {
    t.onflip?.apply(this, p);
  }), y(n, r), Dt();
}
jt(["contextmenu", "click"]);
const md = "photos.theme", _d = "dark", ag = { dark: "#000000", light: "#ffffff" };
function bd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", ag[n]), n;
}
function Ai() {
  return document.documentElement.dataset.theme === "light" ? "light" : _d;
}
function rg() {
  const n = localStorage.getItem(md);
  return bd(n === "dark" || n === "light" ? n : _d);
}
function Ri(n) {
  return localStorage.setItem(md, n), bd(n);
}
var sg = /* @__PURE__ */ Vn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), og = /* @__PURE__ */ Vn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), lg = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ei(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(Yt(Ai()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = lg(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = sg();
      y(u, d);
    }, c = (u) => {
      var d = og();
      y(u, d);
    };
    X(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  C(() => {
    fe(s, "title", e(r)), fe(s, "aria-label", e(r));
  }), Q("click", s, () => _(a, Ri(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Dt();
}
jt(["click"]);
var ig = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), cg = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function dl(n, t) {
  It(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = cg();
  let i;
  var c = f(l), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  {
    var p = (k) => {
      var S = da(), A = Je(S);
      xo(A, r), y(k, S);
    }, x = (k) => {
      var S = ig(), A = f(S);
      C(() => L(A, a())), y(k, S);
    };
    X(h, (k) => {
      r() ? k(p) : k(x, -1);
    });
  }
  var b = v(m, 2), g = f(b);
  ei(g, {}), Tn(c, (k) => An?.(k)), Hs(() => Nr(c, "clientHeight", o)), C(() => i = Ge(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Q("click", d, () => location.assign("/")), y(n, l), Dt();
}
jt(["click"]);
var ug = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), dg = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), fg = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), hg = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), vg = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), gg = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), pg = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), mg = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), _g = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function bg(n, t) {
  It(t, !0);
  const a = 15, r = /* @__PURE__ */ W(() => t.members[t.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const ce = t.members.findIndex((Ee) => Ee.g === e(r).g), ye = t.members.filter((Ee) => Ee.g === e(r).g).length, Ve = ye > a ? t.index : ce + Math.floor((ye - 1) / 2), it = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(it, it + a).map((Ee, Me) => ({ item: Ee, at: it + Me }));
  }), l = /* @__PURE__ */ W(() => t.members.map((ce, ye) => ({ item: ce, at: ye })).filter(({ item: ce, at: ye }) => Math.abs(ye - t.index) < 2 || ce.g === e(r).g && Math.abs(ye - t.index) < 12));
  let i = /* @__PURE__ */ Z(0), c = /* @__PURE__ */ Z(0);
  function u(ce) {
    if (!ce.w || !ce.h) return { w: e(i), h: e(c) };
    const ye = Math.min(e(i) / ce.w, e(c) / ce.h);
    return { w: Math.round(ce.w * ye), h: Math.round(ce.h * ye) };
  }
  let d = /* @__PURE__ */ Z(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let m = /* @__PURE__ */ Z(null);
  Pt(() => {
    t.index, e(m)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = _g(), p = f(h), x = f(p), b = f(x), g = v(x, 2), k = f(g), S = v(g, 2);
  {
    var A = (ce) => {
      var ye = ug(), Ve = f(ye);
      C((it) => L(Ve, it), [() => Go(e(r))]), y(ce, ye);
    }, z = /* @__PURE__ */ W(() => Go(e(r)));
    X(S, (ce) => {
      e(z) && ce(A);
    });
  }
  var I = v(S, 4), T = f(I), P = v(I, 2);
  Tn(P, (ce) => An?.(ce));
  var j = v(p, 2), D = f(j);
  Tn(D, (ce) => An?.(ce));
  var O = v(D, 2);
  let N;
  var B = f(O);
  Mt(B, 21, () => e(l), ({ item: ce, at: ye }) => ce.s, (ce, ye) => {
    let Ve = () => e(ye).item, it = () => e(ye).at;
    const Ee = /* @__PURE__ */ W(() => u(Ve()));
    var Me = dg();
    let Ue, Ye;
    C(
      (ct, rt) => {
        fe(Me, "src", ct), Ue = Ge(Me, 1, "svelte-nogjv9", null, Ue, { now: it() === t.index }), Ye = Wt(Me, "", Ye, rt);
      },
      [
        () => uv(Ve()),
        () => ({
          width: `${e(Ee).w ?? ""}px`,
          height: `${e(Ee).h ?? ""}px`,
          "background-image": `url(${Gl(Ve()) ?? ""})`
        })
      ]
    ), y(ce, Me);
  });
  var K = v(B, 2);
  {
    var q = (ce) => {
      var ye = fg();
      y(ce, ye);
    };
    X(K, (ce) => {
      e(s) && ce(q);
    });
  }
  var ne = v(O, 2);
  {
    var G = (ce) => {
      const ye = /* @__PURE__ */ W(() => u(e(s)));
      var Ve = hg(), it = f(Ve), Ee = f(it);
      let Me;
      var Ue = v(it, 2), Ye = f(Ue);
      C(
        (ct) => {
          fe(Ee, "src", `/d/${e(s).s ?? ""}.webp?now`), Me = Wt(Ee, "", Me, {
            width: `${e(ye).w ?? ""}px`,
            height: `${e(ye).h ?? ""}px`
          }), L(Ye, `Already in your library${ct ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Xl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(ce, Ve);
    };
    X(ne, (ce) => {
      e(s) && ce(G);
    });
  }
  var $ = v(ne, 2);
  Tn($, (ce) => An?.(ce));
  var le = v(j, 2), Se = f(le);
  Mt(Se, 21, () => e(o), ({ item: ce, at: ye }) => ce.s, (ce, ye) => {
    let Ve = () => e(ye).item, it = () => e(ye).at;
    var Ee = vg();
    let Me;
    var Ue = f(Ee);
    C(
      (Ye) => {
        Me = Ge(Ee, 1, "small svelte-nogjv9", null, Me, {
          now: it() === t.index,
          out: !t.kept[Ve().s],
          linked: it() > 0 && t.members[it() - 1].g === Ve().g
        }), fe(Ee, "aria-label", Ve().files[0]), fe(Ue, "src", Ye);
      },
      [() => Gl(Ve())]
    ), Q("click", Ee, () => t.ongo(it() - t.index)), y(ce, Ee);
  }), Un(Se, (ce) => _(m, ce), () => e(m));
  var H = v(Se, 2), V = f(H);
  {
    var ee = (ce) => {
      var ye = pg(), Ve = f(ye);
      {
        var it = (Me) => {
          var Ue = gg(), Ye = v(Je(Ue));
          C(() => L(Ye, ` of ${t.group.length ?? ""}`)), y(Me, Ue);
        }, Ee = (Me) => {
          var Ue = gn();
          C((Ye) => L(Ue, `${Ye ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Me, Ue);
        };
        X(Ve, (Me) => {
          t.best ? Me(it) : Me(Ee, -1);
        });
      }
      y(ce, ye);
    };
    X(V, (ce) => {
      t.group.length > 1 && ce(ee);
    });
  }
  var U = v(V, 2);
  let _e;
  var xe = f(U), de = v(U, 2), ie = f(de), pe = v(ie), Xe = f(pe), ge = v(de, 2);
  {
    var Te = (ce) => {
      var ye = mg();
      Q("click", ye, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), y(ce, ye);
    };
    X(ge, (ce) => {
      t.group.length > 1 && ce(Te);
    });
  }
  Tn(H, (ce) => An?.(ce)), Un(h, (ce) => _(d, ce), () => e(d)), C(
    (ce, ye, Ve, it) => {
      fe(h, "aria-label", e(r).files[0]), L(b, ce), L(k, `${ye ?? ""}${Ve ?? ""} · ${it ?? ""}`), L(T, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, N = Ge(O, 1, "svelte-nogjv9", null, N, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, _e = Ge(U, 1, "state svelte-nogjv9", null, _e, { gone: !t.kept[e(r).s] }), L(xe, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(ie, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Xe, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Xl(fd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Zn(e(r).bytes)
    ]
  ), Ct("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), Ct("wheel", h, (ce) => ce.preventDefault()), Q("click", P, function(...ce) {
    t.onclose?.apply(this, ce);
  }), Q("click", D, () => t.ongo(-1)), Nr(B, "clientWidth", (ce) => _(i, ce)), Nr(B, "clientHeight", (ce) => _(c, ce)), Q("click", $, () => t.ongo(1)), Q("click", de, function(...ce) {
    t.onflip?.apply(this, ce);
  }), y(n, h), Dt();
}
jt(["click"]);
var wg = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), yg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), xg = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), kg = /* @__PURE__ */ M("<div><!></div>"), Sg = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Mg = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Eg = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Tg = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Ag = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Rg = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), uc = /* @__PURE__ */ M("<li> </li>"), Pg = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), zg = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Og = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Cg = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Lg = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Ng = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Ig(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Z([]), o = /* @__PURE__ */ Z(Yt({})), l = /* @__PURE__ */ Z(!1), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z("all"), u = /* @__PURE__ */ Z([]), d = /* @__PURE__ */ Z(
    0
    // what a key acts on
  ), m = /* @__PURE__ */ Z(
    !1
    // drawn round it once a key has been used
  ), h = !1, p = /* @__PURE__ */ Z(!1), x = /* @__PURE__ */ Z(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ Z([]), g = /* @__PURE__ */ Z(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ Z(0), S = /* @__PURE__ */ Z(0), A = /* @__PURE__ */ Z(800), z = /* @__PURE__ */ Z(56);
  const I = /* @__PURE__ */ W(() => pd(e(s))), T = /* @__PURE__ */ W(() => new Set([...e(I).values()].filter((re) => re.length > 1).map((re) => kl(re).s))), P = /* @__PURE__ */ W(() => Xv(e(u), e(k))), j = /* @__PURE__ */ W(() => e(P).rows.filter((re) => re.top + re.height > e(S) - r && re.top < e(S) + e(A) + r)), D = /* @__PURE__ */ W(() => {
    const re = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const oe of e(s))
      e(o)[oe.s] ? (re.keeping += 1, re.bytes += oe.bytes, oe.k === "video" && (re.videos += 1)) : oe.old || (re.discarding += 1);
    return re;
  }), O = /* @__PURE__ */ W(() => Jl(e(D).keeping - e(D).videos, e(D).videos)), N = /* @__PURE__ */ W(() => Object.keys(Io).map((re) => [
    re,
    e(s).reduce((oe, Ce) => oe + (Io[re].has(Ce, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function B() {
    try {
      _(s, Zv((await Ea.shots()).shots)), _(o, Object.fromEntries(e(s).map((re) => [re.s, re.keep])), !0), e(l) ? _(u, cc(e(c), e(s), e(o))) : await G(q.view ?? e(c)), _(l, !0);
    } catch (re) {
      _(i, re.message, !0);
    }
  }
  const K = "photos.import.places";
  let q = {};
  const ne = () => {
    e(l) && (q = {
      ...q,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(K, JSON.stringify(q)));
  };
  bn(() => {
    const re = JSON.parse(sessionStorage.getItem(K) ?? "{}");
    re.of === t.batch.created_at && (q = re), B();
  });
  async function G(re) {
    ne();
    const oe = re === e(c) && e(l) ? 0 : q[re] ?? 0;
    _(c, re, !0), _(u, cc(re, e(s), e(o), e(I))), _(d, 0), _(m, h = !1, !0), await Lr(), scrollTo(0, oe);
  }
  let $ = Promise.resolve();
  function le(re) {
    for (const [oe, Ce] of re) e(o)[oe] = Ce;
    $ = $.then(async () => {
      try {
        for (const oe of [!0, !1]) {
          const Ce = re.filter((De) => De[1] === oe).map((De) => De[0]);
          Ce.length && await Ea.choose(oe ? "keep" : "discard", Ce);
        }
        _(i, "");
      } catch (oe) {
        await B(), _(i, `That was not saved. ${oe.message}`);
      }
    });
  }
  function Se(re) {
    const oe = re.filter(([Ce, De]) => e(o)[Ce.s] !== De).map(([Ce, De]) => [Ce.s, De]);
    return oe.length ? (_(b, [
      ...e(b),
      oe.map(([Ce, De]) => [Ce, !De])
    ]), le(oe), !0) : !1;
  }
  function H() {
    const re = e(b).at(-1);
    if (!re) return;
    _(b, e(b).slice(0, -1)), le(re);
    const oe = e(u).findIndex((Ce) => Ce.s === re[0][0]);
    oe >= 0 && xe(oe);
  }
  const V = (re, oe) => Se(e(I).get(re).map((Ce) => [Ce, oe]));
  function ee(re) {
    const oe = kl(e(I).get(re));
    Se(e(I).get(re).map((Ce) => [Ce, Ce === oe])), e(p) && e(u).includes(oe) && xe(e(u).indexOf(oe));
  }
  function U(re) {
    _(d, re, !0), h = _(p, !0);
  }
  function _e(re) {
    const oe = [
      { label: "Open", run: () => U(e(u).indexOf(re)) },
      {
        label: e(o)[re.s] ? "Discard" : "Keep",
        run: () => Se([[re, !e(o)[re.s]]])
      }
    ];
    return e(I).get(re.g).length < 2 ? oe : [
      ...oe,
      {
        label: "Keep only the best alike",
        run: () => ee(re.g)
      },
      { label: "Keep all alike", run: () => V(re.g, !0) },
      { label: "Discard all alike", run: () => V(re.g, !1) }
    ];
  }
  async function xe(re) {
    _(d, Math.min(Math.max(re, 0), e(u).length - 1), !0), _(m, h = !0, !0), e(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Lr();
    const oe = de(e(d));
    if (!oe) return;
    const Ce = e(z) + 30;
    oe.top < scrollY ? scrollTo({ top: oe.top - 12 }) : oe.top + oe.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: oe.top + oe.height + Ce - innerHeight + 90 });
  }
  const de = (re) => e(P).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index === re));
  function ie() {
    const re = de(e(d)), oe = re && re.top + e(z) + 30 - scrollY;
    return h && re && oe + re.height > e(z) && oe < innerHeight;
  }
  function pe(re) {
    if (!re.movementX && !re.movementY) return;
    const oe = re.target.closest("[data-shot]");
    oe && (_(d, Number(oe.dataset.at), !0), h = !0, _(m, !1));
  }
  function Xe(re) {
    if (e(x) || e(g) || !e(u).length || re.altKey || re.metaKey) return;
    const oe = re.key.length === 1 ? re.key.toLowerCase() : re.key, Ce = e(u)[e(d)];
    if (re.ctrlKey) {
      if (oe !== "z") return;
      H();
    } else if (oe === "Escape") _(p, !1);
    else if (oe === "?") _(x, "keys");
    else if (oe === "u") H();
    else {
      if ((oe === "Enter" || oe === " ") && re.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ge.has(oe)) {
        if (!e(p) && !ie()) xe(ce());
        else if (e(p) && (oe === "ArrowUp" || oe === "ArrowDown"))
          xe(Jv(e(u), e(d), oe === "ArrowDown" ? 1 : -1));
        else if (oe.startsWith("Arrow")) xe(Vv(e(P).rows, e(d), oe));
        else if (oe === "Enter" || oe === " ")
          _(p, !e(p)), _(m, !0);
        else if (oe === "a") V(Ce.g, !0);
        else if (oe === "b") ee(Ce.g);
        else if (oe === "k") Se([[Ce, !0]]);
        else if ((oe === "x" || oe === "Delete") && re.shiftKey) V(Ce.g, !1);
        else if (oe === "x" || oe === "Delete") {
          const De = e(o)[Ce.s];
          Se([[Ce, !De]]), De && e(p) && xe(e(d) + 1);
        }
      } else return;
    }
    !e(p) && !re.ctrlKey && oe.length === 1 && _(m, h, !0), re.preventDefault();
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
    return Jl(re.length - oe, oe);
  }
  function ce() {
    return e(P).rows.find((oe) => oe.tiles?.some((Ce) => Ce.index !== void 0) && oe.top >= scrollY)?.tiles.find((oe) => oe.index !== void 0).index ?? 0;
  }
  function ye(re) {
    const oe = e(I).get(re.g), Ce = oe.filter((gt) => e(o)[gt.s]), De = re.size < oe.length ? `${re.size} of ${oe.length} alike` : `${oe.length} alike`;
    return {
      several: oe.length > 1,
      says: oe.length > 1 ? De : "Like one you have",
      twin: oe.length > 1 && oe.some((gt) => gt.twin) ? "and like one you have" : "",
      keeping: Ce.length < oe.length ? `keeping ${Ce.length ? _t(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === kl(oe),
      all: Ce.length === oe.length,
      none: !Ce.length
    };
  }
  var Ve = Ng();
  Ct("keydown", vn, Xe), Ct("pagehide", vn, ne);
  var it = Je(Ve);
  dl(it, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(re) {
      _(z, re, !0);
    },
    children: (re, oe) => {
      var Ce = da(), De = Je(Ce);
      Mt(De, 17, () => e(N), ([gt, yt]) => gt, (gt, yt) => {
        var He = /* @__PURE__ */ W(() => os(e(yt), 2));
        let Oe = () => e(He)[0], ut = () => e(He)[1];
        var pt = da(), kt = Je(pt);
        {
          var mt = (J) => {
            var we = wg();
            let je;
            var $e = f(we), bt = v($e), wt = f(bt);
            C(
              (dt) => {
                je = Ge(we, 1, "menu", null, je, { on: e(c) === Oe() }), fe(we, "aria-pressed", e(c) === Oe()), L($e, `${Io[Oe()].label ?? ""} `), L(wt, dt);
              },
              [() => _t(ut())]
            ), Q("click", we, () => G(Oe())), y(J, we);
          };
          X(kt, (J) => {
            (ut() || Oe() === "all" || Oe() === e(c)) && J(mt);
          });
        }
        y(gt, pt);
      }), y(re, Ce);
    },
    $$slots: { default: !0 }
  });
  var Ee = v(it, 2);
  let Me;
  var Ue = f(Ee);
  let Ye;
  Mt(Ue, 21, () => e(j), (re) => re.top, (re, oe) => {
    var Ce = da(), De = Je(Ce);
    {
      var gt = (He) => {
        var Oe = Mg();
        let ut;
        var pt = f(Oe);
        Mt(pt, 17, () => e(oe).panels, (mt) => mt.x, (mt, J) => {
          var we = kg();
          let je, $e;
          var bt = f(we);
          {
            var wt = (dt) => {
              const At = /* @__PURE__ */ W(() => ye(e(J)));
              var Le = xg(), ve = Je(Le), Re = f(ve), Ke = f(Re), Ne = v(Re, 2);
              {
                var ft = (st) => {
                  var Rt = gn();
                  C((ht) => L(Rt, ht), [
                    () => [e(At).twin, e(At).keeping].filter(Boolean).join(", ")
                  ]), y(st, Rt);
                };
                X(Ne, (st) => {
                  e(J).w > 480 && st(ft);
                });
              }
              var Et = v(ve, 2);
              {
                var lt = (st) => {
                  var Rt = yg(), ht = Je(Rt), Ze = v(ht, 2), et = v(Ze, 2);
                  C(() => {
                    ht.disabled = e(At).best, Ze.disabled = e(At).all, et.disabled = e(At).none;
                  }), Q("click", ht, () => ee(e(J).g)), Q("click", Ze, () => V(e(J).g, !0)), Q("click", et, () => V(e(J).g, !1)), y(st, Rt);
                };
                X(Et, (st) => {
                  e(At).several && st(lt);
                });
              }
              C(() => L(Ke, e(At).says)), y(dt, Le);
            };
            X(bt, (dt) => {
              e(J).label && dt(wt);
            });
          }
          C(() => {
            je = Ge(we, 1, "panel svelte-1bn1j5r", null, je, { first: e(J).label, last: e(J).last }), $e = Wt(we, "", $e, {
              left: `${e(J).x ?? ""}px`,
              width: `${e(J).w ?? ""}px`,
              height: `${e(J).h ?? ""}px`
            });
          }), y(mt, we);
        });
        var kt = v(pt, 2);
        Mt(kt, 17, () => e(oe).tiles, (mt) => mt.twin ? `twin ${mt.x}` : e(u)[mt.index].s, (mt, J) => {
          var we = da(), je = Je(we);
          {
            var $e = (wt) => {
              var dt = Sg();
              let At;
              var Le = f(dt);
              C(() => {
                At = Wt(dt, "", At, {
                  left: `${e(J).x ?? ""}px`,
                  top: `${e(J).y ?? ""}px`,
                  width: `${e(J).w ?? ""}px`,
                  height: `${e(J).h ?? ""}px`
                }), fe(Le, "src", `/t/${e(J).twin.s ?? ""}.webp?now`);
              }), y(wt, dt);
            }, bt = (wt) => {
              const dt = /* @__PURE__ */ W(() => e(u)[e(J).index]);
              {
                let At = /* @__PURE__ */ W(() => e(T).has(e(dt).s)), Le = /* @__PURE__ */ W(() => e(m) && e(d) === e(J).index);
                ng(wt, {
                  get shot() {
                    return e(dt);
                  },
                  get box() {
                    return e(J);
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
                  onopen: () => U(e(J).index),
                  onflip: () => Se([[e(dt), !e(o)[e(dt).s]]]),
                  onmenu: (ve) => {
                    ve.preventDefault(), _(d, e(J).index, !0), _(g, { x: ve.clientX, y: ve.clientY, shot: e(dt) });
                  }
                });
              }
            };
            X(je, (wt) => {
              e(J).twin ? wt($e) : wt(bt, -1);
            });
          }
          y(mt, we);
        }), C(() => ut = Wt(Oe, "", ut, {
          top: `${e(oe).top ?? ""}px`,
          height: `${e(oe).height ?? ""}px`
        })), y(He, Oe);
      }, yt = (He) => {
        var Oe = Eg();
        let ut;
        var pt = f(Oe), kt = v(pt), mt = f(kt);
        C(
          (J, we) => {
            ut = Wt(Oe, "", ut, { top: `${e(oe).top ?? ""}px` }), L(pt, `${J ?? ""} `), L(mt, we);
          },
          [
            () => Xl(e(oe).day),
            () => Te(e(oe).indices)
          ]
        ), y(He, Oe);
      };
      X(De, (He) => {
        e(oe).tiles ? He(gt) : He(yt, -1);
      });
    }
    y(re, Ce);
  });
  var ct = v(Ue, 2);
  {
    var rt = (re) => {
      var oe = Tg(), Ce = f(oe);
      C(() => L(Ce, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(re, oe);
    };
    X(ct, (re) => {
      e(l) && !e(u).length && re(rt);
    });
  }
  var Tt = v(Ee, 2);
  {
    var Ie = (re) => {
      var oe = Rg(), Ce = f(oe);
      {
        var De = (wt) => {
          var dt = Ag(), At = f(dt);
          C(() => L(At, e(i) || a())), y(wt, dt);
        };
        X(Ce, (wt) => {
          (e(i) || a()) && wt(De);
        });
      }
      var gt = v(Ce, 2), yt = f(gt);
      let He;
      var Oe = v(f(yt)), ut = f(Oe), pt = v(Oe, 4);
      let kt;
      var mt = f(pt), J = v(yt, 2), we = v(J, 2), je = v(we, 2), $e = v(je, 2), bt = f($e);
      Tn(gt, (wt) => An?.(wt)), C(
        (wt, dt, At) => {
          He = Wt(yt, "", He, wt), L(ut, dt), kt = Ge(pt, 1, "svelte-1bn1j5r", null, kt, { some: e(D).discarding }), L(mt, At), je.disabled = !e(b).length, $e.disabled = !e(l), L(bt, e(O) ? `Add ${e(O)}` : "Finish");
        },
        [
          () => ({ "--digits": `${_t(e(s).length).length ?? ""}ch` }),
          () => _t(e(D).keeping),
          () => _t(e(D).discarding)
        ]
      ), Q("click", J, () => _(x, "cancel")), Q("click", we, () => _(x, "keys")), Q("click", je, H), Q("click", $e, () => _(x, "add")), y(re, oe);
    };
    X(Tt, (re) => {
      (e(l) || e(i)) && re(Ie);
    });
  }
  var Qe = v(Tt, 2);
  {
    var he = (re) => {
      {
        let oe = /* @__PURE__ */ W(() => _e(e(g).shot));
        Ei(re, {
          get x() {
            return e(g).x;
          },
          get y() {
            return e(g).y;
          },
          get items() {
            return e(oe);
          },
          onclose: () => _(g, null)
        });
      }
    };
    X(Qe, (re) => {
      e(g) && re(he);
    });
  }
  var be = v(Qe, 2);
  {
    var Ae = (re) => {
      const oe = /* @__PURE__ */ W(() => e(I).get(e(u)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ W(() => e(T).has(e(u)[e(d)].s));
        bg(re, {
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
          ongo: (De) => xe(e(d) + De),
          onflip: () => Se([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ee(e(u)[e(d)].g),
          onclose: () => _(p, !1)
        });
      }
    };
    X(be, (re) => {
      e(p) && e(u)[e(d)] && re(Ae);
    });
  }
  var Be = v(be, 2);
  {
    var nt = (re) => {
      {
        let oe = /* @__PURE__ */ W(() => e(O) ? `Add ${e(O)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ W(() => e(O) ? `Add ${e(O)}` : "Finish");
        xl(re, {
          get title() {
            return e(oe);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => _(x, ""),
          onyes: async () => {
            _(x, ""), await $, t.onadd();
          },
          children: (De, gt) => {
            var yt = Pg(), He = f(yt);
            {
              var Oe = (we) => {
                var je = uc(), $e = f(je);
                C((bt) => L($e, `${bt ?? ""} will be copied into the library.`), [() => Zn(e(D).bytes)]), y(we, je);
              };
              X(He, (we) => {
                e(O) && we(Oe);
              });
            }
            var ut = v(He, 2);
            {
              var pt = (we) => {
                var je = uc(), $e = f(je);
                C((bt) => L($e, `The ${bt ?? ""} discarded will be remembered as turned down.`), [() => _t(e(D).discarding)]), y(we, je);
              };
              X(ut, (we) => {
                e(D).discarding && we(pt);
              });
            }
            var kt = v(ut, 2), mt = v(f(kt)), J = f(mt);
            C(
              (we) => {
                fe(mt, "title", t.batch.source), L(J, we);
              },
              [() => cl(t.batch.source)]
            ), y(De, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ot = (re) => {
      xl(re, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => _(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (oe, Ce) => {
          var De = zg();
          y(oe, De);
        },
        $$slots: { default: !0 }
      });
    }, xt = (re) => {
      xl(re, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => _(x, ""),
        onyes: () => _(x, ""),
        children: (oe, Ce) => {
          var De = Lg(), gt = Je(De);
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
              var Oe = /* @__PURE__ */ W(() => os(He, 2));
              let ut = () => e(Oe)[0], pt = () => e(Oe)[1];
              var kt = Cg(), mt = Je(kt);
              Mt(mt, 20, () => ut().split(" "), (je) => je, (je, $e) => {
                var bt = Og(), wt = f(bt);
                C(() => L(wt, $e)), y(je, bt);
              });
              var J = v(mt, 2), we = f(J);
              C(() => L(we, pt())), y(yt, kt);
            }
          ), y(oe, De);
        },
        $$slots: { default: !0 }
      });
    };
    X(Be, (re) => {
      e(x) === "add" ? re(nt) : e(x) === "cancel" ? re(ot, 1) : e(x) === "keys" && re(xt, 2);
    });
  }
  C(() => {
    Me = Wt(Ee, "", Me, { "padding-top": `${e(z) + 30}px` }), Ye = Wt(Ue, "", Ye, { height: `${e(P).height ?? ""}px` });
  }), Fh("y", () => e(S), (re) => _(S, re, !0)), sd("innerHeight", (re) => _(A, re, !0)), Q("pointermove", Ue, pe), Nr(Ue, "clientWidth", (re) => _(k, re)), y(n, Ve), Dt();
}
jt(["click", "pointermove"]);
var Dg = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Fg = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), jg = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Bg = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Hg(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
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
      h && (_(r, h, !0), await Lr(), e(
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
  Mi(n, {
    title: "Where are the new photos?",
    children: (h, p) => {
      var x = Bg(), b = v(Je(x), 2);
      Mt(
        b,
        17,
        () => e(s) ?? [],
        (O) => O.path,
        (O, N) => {
          var B = Dg(), K = v(f(B), 2), q = f(K), ne = f(q), G = v(q, 2), $ = f(G), le = v(K, 2), Se = f(le);
          C(
            (H, V) => {
              B.disabled = !!e(l), fe(B, "title", e(N).path), L(ne, e(N).label || "Card"), L($, `${H ?? ""} · ${V ?? ""} on it`), L(Se, e(l) === e(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => cl(e(N).path, 40),
              () => Zn(e(N).used)
            ]
          ), Q("click", B, () => m(e(N).path)), y(O, B);
        },
        (O) => {
          var N = Fg(), B = f(N);
          C(() => L(B, e(s) ? "Put a card in and it will show up here." : "")), y(O, N);
        }
      );
      var g = v(b, 2), k = v(f(g), 2), S = f(k);
      ui(S);
      var A = v(S, 2), z = f(A), I = v(A, 2);
      let T;
      var P = f(I);
      Un(I, (O) => _(c, O), () => e(c));
      var j = v(g, 2);
      {
        var D = (O) => {
          var N = jg(), B = f(N);
          C(() => L(B, e(i) || a())), y(O, N);
        };
        X(j, (O) => {
          (e(i) || a()) && O(D);
        });
      }
      C(
        (O, N) => {
          fe(S, "title", e(r)), A.disabled = e(o), L(z, e(o) ? "Choosing…" : "Choose…"), T = Ge(I, 1, "menu", null, T, O), I.disabled = N, L(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ct("submit", g, (O) => {
        O.preventDefault(), m(e(r));
      }), vo(S, () => e(r), (O) => _(r, O)), Q("click", A, d), y(h, x);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
var qg = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Yg = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Wg = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Ug = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Kg = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Gg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Xg = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Vg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Jg = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Zg = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Qg(n, t) {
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
  ], s = /* @__PURE__ */ W(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Zn(x) : _t(x), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), m = /* @__PURE__ */ W(() => e(d) > 0.05 ? fv(e(l).left) : ""), h = /* @__PURE__ */ W(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), p = /* @__PURE__ */ W(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ W(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Mi(n, {
      get title() {
        return e(x);
      },
      children: (b, g) => {
        var k = Zg(), S = Je(k), A = f(S), z = v(S, 2);
        {
          var I = (T) => {
            var P = Jg(), j = Je(P);
            ho(j, () => e(i), (H) => {
              var V = qg();
              let ee;
              var U = f(V);
              let _e;
              C(
                (xe) => {
                  ee = Ge(V, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !e(d) }), fe(V, "aria-label", a[e(o)[e(i)]]), fe(V, "aria-valuenow", xe), _e = Wt(U, "", _e, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(H, V);
            });
            var D = v(j, 2), O = f(D), N = f(O), B = v(O, 2), K = f(B), q = v(D, 2);
            Mt(q, 22, () => e(o), (H) => H, (H, V, ee) => {
              var U = Wg();
              let _e;
              var xe = f(U), de = f(xe);
              {
                var ie = (Xe) => {
                  var ge = Yg();
                  y(Xe, ge);
                };
                X(de, (Xe) => {
                  e(ee) < e(i) && Xe(ie);
                });
              }
              var pe = v(xe);
              C(() => {
                fe(U, "aria-current", e(ee) === e(i) ? "step" : void 0), _e = Ge(U, 1, "svelte-1p70u5a", null, _e, {
                  done: e(ee) < e(i),
                  now: e(ee) === e(i),
                  still: !t.running
                }), L(pe, ` ${a[V] ?? ""}`);
              }), y(H, U);
            });
            var ne = v(q, 2);
            {
              var G = (H) => {
                var V = Kg(), ee = f(V), U = f(ee), _e = f(U), xe = v(U), de = f(xe), ie = v(ee, 2);
                Mt(ie, 17, () => e(h), ([pe, Xe]) => pe, (pe, Xe) => {
                  var ge = /* @__PURE__ */ W(() => os(e(Xe), 2));
                  let Te = () => e(ge)[0], ce = () => e(ge)[1];
                  var ye = Ug(), Ve = f(ye), it = f(Ve), Ee = v(Ve), Me = f(Ee);
                  C(
                    (Ue) => {
                      Ge(ye, 1, ol(Te()), "svelte-1p70u5a"), L(it, Ue), L(Me, ce());
                    },
                    [
                      () => t.batch?.files ? _t(t.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), y(pe, ye);
                }), C(
                  (pe, Xe) => {
                    L(_e, pe), L(de, `found${Xe ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? _t(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Zn(t.batch.bytes)}` : ""
                  ]
                ), y(H, V);
              };
              X(ne, (H) => {
                e(s) || H(G);
              });
            }
            var $ = v(ne, 2);
            {
              var le = (H) => {
                var V = Gg(), ee = v(f(V), 2);
                Q("click", ee, function(...U) {
                  t.onstop?.apply(this, U);
                }), y(H, V);
              }, Se = (H) => {
                var V = Vg(), ee = f(V);
                let U;
                var _e = f(ee), xe = v(ee, 2);
                {
                  var de = (pe) => {
                    var Xe = Xg();
                    Q("click", Xe, function(...ge) {
                      t.oncancel?.apply(this, ge);
                    }), y(pe, Xe);
                  };
                  X(xe, (pe) => {
                    e(s) || pe(de);
                  });
                }
                var ie = v(xe, 2);
                C(
                  (pe) => {
                    U = Ge(ee, 1, "svelte-1p70u5a", null, U, pe), L(_e, e(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(p)) })
                  ]
                ), Q("click", ie, function(...pe) {
                  t.oncontinue?.apply(this, pe);
                }), y(H, V);
              };
              X($, (H) => {
                t.running ? H(le) : H(Se, -1);
              });
            }
            C(
              (H) => {
                L(N, `${H ?? ""} `), L(K, t.running ? e(m) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(T, P);
          };
          X(z, (T) => {
            t.running !== "drop" && T(I);
          });
        }
        C(
          (T) => {
            fe(S, "title", t.batch?.source), L(A, `${T ?? ""} `);
          },
          [
            () => t.batch ? cl(t.batch.source, 72) : ""
          ]
        ), y(b, k);
      },
      $$slots: { default: !0 }
    });
  }
  Dt();
}
jt(["click"]);
var $g = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), ep = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), tp = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function np(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Z(Yt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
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
    } catch (g) {
      await c(), _(r, g.message, !0);
    }
  }
  Pt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], g = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : g ?? "Add photos";
  }), bn(() => {
    let b = 0;
    const g = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(g, e(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(b);
  });
  function d() {
    _(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var m = da(), h = Je(m);
  {
    var p = (b) => {
      {
        let g = /* @__PURE__ */ W(() => e(a).error || e(r));
        Ig(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Ea.add),
          oncancel: () => u(Ea.drop),
          get error() {
            return e(g);
          }
        });
      }
    }, x = (b) => {
      var g = tp(), k = Je(g);
      dl(k, {});
      var S = v(k, 2), A = f(S);
      {
        var z = (D) => {
          var O = $g(), N = f(O);
          C(() => L(N, e(r) || "Loading…")), y(D, O);
        }, I = (D) => {
          var O = ep();
          y(D, O);
        }, T = (D) => {
          {
            let O = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Hg(D, {
              onscan: (N) => u(() => Ea.scan(N)),
              get error() {
                return e(O);
              }
            });
          }
        }, P = (D) => {
          jv(D, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, j = (D) => {
          {
            let O = /* @__PURE__ */ W(() => e(i) === "start" ? null : e(l)), N = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Qg(D, {
              get batch() {
                return e(O);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(N);
              },
              onstop: () => u(Ea.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Ea.add() : Ea.scan()),
              oncancel: () => u(Ea.drop)
            });
          }
        };
        X(A, (D) => {
          e(a) === null ? D(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? D(T, 2) : e(i) === "done" && !e(a).running ? D(P, 3) : D(j, -1) : D(I, 1);
        });
      }
      y(b, g);
    };
    X(h, (b) => {
      e(i) === "review" && !e(a).running ? b(p) : b(x, -1);
    });
  }
  y(n, m), Dt();
}
class ap {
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
const rp = /\(.+\)/, sp = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class op extends ap {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = rp.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => sp.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => fh(s, "change", o)
    );
  }
}
const Fs = "G:\\photos", dc = [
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
      value: t ? `${Fs}\\${t}\\${n.key}` : `${Fs}\\${n.key}`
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
function wd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Fs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Pi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function lp(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const fc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Vo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in fc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${fc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function ip(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function yd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && ip(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const To = (n, t = Xt, a = Xt, r = Xt, s = Xt) => {
  var o = cp(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), m = v(u, 2), h = f(m);
  C(
    (p, x) => {
      Ge(l, 1, ol(t()), "svelte-1vgp6n7"), L(i, a()), L(d, p), L(h, x);
    },
    [
      () => r() === void 0 ? "…" : _t(r()),
      () => r() === void 0 ? "" : Zn(s())
    ]
  ), y(n, o);
};
var cp = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), up = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function dp(n, t) {
  It(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var c = up(), u = f(c);
  let d;
  var m = v(f(u), 2), h = f(m);
  To(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var p = v(h, 2);
  To(p, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), b = v(f(x), 2), g = f(b);
  let k;
  var S = f(g);
  To(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var A = v(S, 2);
  To(A, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = v(g, 2), I = f(z), T = v(b, 2);
  let P;
  var j = f(T);
  {
    var D = (K) => {
      var q = gn("This can take half a minute.");
      y(K, q);
    }, O = (K) => {
      var q = gn("Rules changed since this count. Recounting can take half a minute.");
      y(K, q);
    }, N = (K) => {
      var q = gn();
      C(() => L(q, `Saved rules only, counted at ${s() ?? ""}.`)), y(K, q);
    }, B = (K) => {
      var q = gn("Not counted yet.");
      y(K, q);
    };
    X(j, (K) => {
      e(i) ? K(D) : o() ? K(O, 1) : r() ? K(N, 2) : K(B, -1);
    });
  }
  C(() => {
    d = Ge(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ge(g, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), z.disabled = e(i), L(I, e(i) ? "Counting…" : "Recount"), P = Ge(T, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), Q("click", z, function(...K) {
    t.onfiles?.apply(this, K);
  }), y(n, c), Dt();
}
jt(["click"]);
function xd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function fp(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function hp(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function kd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let hc = "";
var vp = /* @__PURE__ */ M('<span class="badge"> </span>'), gp = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), pp = /* @__PURE__ */ M('<button class="link">Name people</button>'), mp = /* @__PURE__ */ M('<button class="link">Clear</button>'), _p = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), bp = /* @__PURE__ */ M('<span class="n"> </span>'), wp = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), yp = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), xp = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), kp = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Sd(n, t) {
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
  }, i = (z) => {
    const [I, T] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return I !== void 0 && T !== void 0 && I !== T;
  };
  let c = /* @__PURE__ */ Z(Yt(hc)), u = /* @__PURE__ */ Z("");
  const d = (z) => r()[z] ?? [], m = /* @__PURE__ */ W(() => a().find((z) => z.name === e(c)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: I }) => !z && I.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ W(() => e(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ W(() => (e(m)?.options ?? []).filter((z) => e(h).every((I) => z.label.toLowerCase().includes(I))));
  function x(z) {
    _(c, hc = z, !0), _(u, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(u) || (z.preventDefault(), z.stopPropagation(), _(u, ""));
  }
  var g = kp(), k = f(g);
  Mt(k, 23, a, (z) => z.name, (z, I, T, P) => {
    const j = /* @__PURE__ */ W(() => d(e(I).name).length);
    var D = gp();
    let O;
    var N = f(D), B = f(N), K = v(N, 2);
    {
      var q = (ne) => {
        var G = vp(), $ = f(G);
        C(() => L($, e(j))), y(ne, G);
      };
      X(K, (ne) => {
        e(j) && ne(q);
      });
    }
    C(
      (ne) => {
        O = Ge(D, 1, "item kind svelte-19tg5h7", null, O, ne), fe(D, "aria-selected", e(I) === e(m)), fe(D, "data-current", e(I) === e(m)), L(B, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(m),
          starts: i(e(T))
        })
      ]
    ), Q("click", D, () => x(e(I).name)), y(z, D);
  });
  var S = v(k, 2);
  {
    var A = (z) => {
      var I = xp(), T = f(I), P = f(T), j = f(P), D = v(P, 2);
      {
        var O = ($) => {
          var le = pp();
          Q("click", le, () => location.assign("/people")), y($, le);
        };
        X(D, ($) => {
          e(m).name === "person" && !yn && $(O);
        });
      }
      var N = v(D, 2);
      {
        var B = ($) => {
          var le = mp();
          Q("click", le, () => s()(e(m).name, [])), y($, le);
        }, K = /* @__PURE__ */ W(() => d(e(m).name).length);
        X(N, ($) => {
          e(K) && $(B);
        });
      }
      var q = v(T, 2);
      {
        var ne = ($) => {
          var le = _p();
          C(() => fe(le, "aria-label", `Search ${e(m).title ?? ""}`)), Q("keydown", le, b), vo(le, () => e(u), (Se) => _(u, Se)), y($, le);
        };
        X(q, ($) => {
          e(m).options.length > o && $(ne);
        });
      }
      var G = v(q, 2);
      Mt(
        G,
        21,
        () => e(p),
        ($) => $.value,
        ($, le) => {
          const Se = /* @__PURE__ */ W(() => fp(e(m), r(), e(le).value));
          var H = wp();
          let V;
          var ee = f(H), U = v(ee, 2), _e = f(U), xe = v(U, 2);
          {
            var de = (ie) => {
              var pe = bp(), Xe = f(pe);
              C((ge) => L(Xe, ge), [() => _t(e(le).count)]), y(ie, pe);
            };
            X(xe, (ie) => {
              e(le).count !== null && ie(de);
            });
          }
          C(() => {
            V = Ge(H, 1, "item", null, V, { on: e(Se) }), fe(H, "role", e(m).one ? "radio" : "checkbox"), fe(H, "aria-checked", e(Se)), fe(H, "title", e(le).label), Ge(ee, 1, ol(e(m).one ? "tickmark" : "box")), L(_e, e(le).label);
          }), Q("click", H, () => s()(e(m).name, hp(e(m), r(), e(le).value))), y($, H);
        },
        ($) => {
          var le = yp(), Se = f(le);
          C((H) => L(Se, H), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y($, le);
        }
      ), C(() => {
        fe(I, "aria-label", e(m).title), L(j, e(m).title), fe(G, "role", e(m).one ? "radiogroup" : null), fe(G, "aria-label", e(m).one ? e(m).title : null);
      }), y(z, I);
    };
    X(S, (z) => {
      e(m) && z(A);
    });
  }
  y(n, g), Dt();
}
jt(["click", "keydown"]);
const Md = "photolib.mix";
function Sp(n, t) {
  return n[t.name] ?? t.start;
}
function Mp(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Ed(n) {
  return Object.keys(n).length > 0;
}
function vc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function gc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function Ep(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function Tp() {
  try {
    const n = JSON.parse(localStorage.getItem(Md) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Ap(n) {
  try {
    localStorage.setItem(Md, JSON.stringify(n));
  } catch {
  }
  return n;
}
var Rp = /* @__PURE__ */ M('<button class="link">Reset</button>'), Pp = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), zp = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Op = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Td(n, t) {
  It(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Z(Yt({ ...r() }));
  const l = cd((k) => s()(k), 220);
  Hh(() => l.now(Bi(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((k) => k.sliders));
  function c(k, S) {
    _(o, Mp(e(o), k, S), !0), l(Bi(e(o)));
  }
  function u(k) {
    _(o, k, !0), l.now(k);
  }
  var d = Op(), m = f(d), h = v(f(m), 2), p = v(h, 2);
  {
    var x = (k) => {
      var S = Rp();
      Q("click", S, () => u({})), y(k, S);
    }, b = /* @__PURE__ */ W(() => Ed(e(o)));
    X(p, (k) => {
      e(b) && k(x);
    });
  }
  var g = v(m, 2);
  Mt(g, 21, a, (k) => k.title, (k, S) => {
    var A = zp(), z = f(A), I = f(z), T = v(z, 2);
    Mt(T, 17, () => e(S).sliders, (P) => P.name, (P, j) => {
      const D = /* @__PURE__ */ W(() => Sp(e(o), e(j)));
      var O = Pp();
      let N;
      var B = f(O), K = f(B), q = v(B, 2);
      let ne;
      var G = f(q);
      C(
        ($) => {
          fe(O, "title", e(j).about), N = Ge(O, 1, "svelte-1t49skv", null, N, { moved: e(j).name in e(o) }), L(K, e(j).label), ne = Wt(q, "", ne, { "--at": (e(D) + 100) / 200 }), fr(G, e(D)), fe(G, "aria-label", e(j).label), fe(G, "aria-valuetext", $);
        },
        [
          () => e(D) === 0 ? "Not counted" : `${Math.abs(e(D))}% ${e(D) < 0 ? "less" : "more"}`
        ]
      ), Q("input", G, ($) => c(e(j), $.currentTarget.valueAsNumber)), Q("dblclick", G, () => c(e(j), e(j).start)), y(P, O);
    }), C(() => L(I, e(S).title)), y(k, A);
  }), Q("click", h, () => u(Ep(e(i)))), y(n, d), Dt();
}
jt(["click", "input", "dblclick"]);
var Cp = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function $s(n, t) {
  It(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ Z(null);
  bn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Cp();
  let o;
  var l = f(s);
  xo(l, () => t.children), Un(s, (i) => _(r, i), () => e(r)), Tn(s, (i) => An?.(i)), C(() => {
    fe(s, "aria-label", t.label), o = Wt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Q("keydown", s, function(...i) {
    ul?.apply(this, i);
  }), ya(1, s, () => Xo, () => ({ duration: 180 })), ya(2, s, () => Xo, () => ({ duration: 110 })), y(n, s), Dt();
}
jt(["keydown"]);
var Lp = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Np = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Ip = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Dp = /* @__PURE__ */ M("<!> <!>", 1), Fp = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), jp = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Ad(n, t) {
  It(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Z(null);
  function u(A) {
    const z = { ...t.stacking, ...A };
    r().photos > 0 ? _(c, z, !0) : o()(z);
  }
  function d(A) {
    A !== e(i) && u({ level: A === a().default ? null : A });
  }
  var m = jp(), h = f(m), p = v(f(h), 2);
  let x;
  var b = v(h, 2);
  {
    var g = (A) => {
      var z = Dp(), I = Je(z);
      {
        var T = (D) => {
          var O = Np(), N = v(f(O), 2);
          Mt(N, 21, () => e(l), (q) => q.value, (q, ne) => {
            var G = Lp();
            let $;
            var le = f(G);
            C(() => {
              $ = Ge(G, 1, "segment", null, $, { on: e(ne).value === e(i) }), fe(G, "aria-checked", e(ne).value === e(i)), L(le, e(ne).label);
            }), Q("click", G, () => d(e(ne).value)), y(q, G);
          });
          var B = v(N, 2), K = f(B);
          C((q) => L(K, q), [
            () => e(l).find((q) => q.value === e(i))?.hint ?? ""
          ]), y(D, O);
        };
        X(I, (D) => {
          e(l).length && D(T);
        });
      }
      var P = v(I, 2);
      {
        var j = (D) => {
          var O = Ip();
          y(D, O);
        };
        X(P, (D) => {
          s() && D(j);
        });
      }
      y(A, z);
    };
    X(b, (A) => {
      t.stacking.on && A(g);
    });
  }
  var k = v(b, 2);
  {
    var S = (A) => {
      var z = Fp(), I = f(z), T = f(I), P = v(I, 2), j = f(P), D = v(j, 2);
      C(
        (O) => L(T, `This clears your selection of ${O ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => _t(r().photos)]
      ), Q("click", j, () => _(c, null)), Q("click", D, () => {
        const O = e(c);
        _(c, null), o()(O);
      }), y(A, z);
    };
    X(k, (A) => {
      e(c) && A(S);
    });
  }
  C(() => {
    fe(h, "aria-checked", t.stacking.on), x = Ge(p, 1, "switch", null, x, { on: t.stacking.on });
  }), Q("click", h, () => u({ on: !t.stacking.on })), y(n, m), Dt();
}
jt(["click"]);
var Bp = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><img alt="" draggable="false" class="svelte-ii3ogz"/> <span class="name"> </span> <span class="n"> </span></button>'), Hp = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Rd(n, t) {
  It(t, !0);
  let a = se(t, "disabled", 3, !1);
  var r = Hp(), s = v(f(r), 2);
  Mt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = Bp(), c = f(i), u = v(c, 2), d = f(u), m = v(u, 2), h = f(m);
    C(
      (p) => {
        i.disabled = a(), fe(c, "src", `/f/${e(l).face ?? ""}`), L(d, `Not ${e(l).name ?? ""}`), L(h, `${p ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => _t(e(l).photos)]
    ), Q("click", i, () => t.onnot(e(l))), y(o, i);
  }), y(n, r), Dt();
}
jt(["click"]);
var qp = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function Yp(n, t) {
  It(t, !0);
  let a = se(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ Z(null);
  const o = /* @__PURE__ */ W(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  bn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = qp();
  let i;
  var c = f(l);
  Rd(c, {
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
    ul?.apply(this, u);
  }), ya(1, l, () => Ds, () => ({ duration: 160 })), ya(2, l, () => Ds, () => ({ duration: 100 })), y(n, l), Dt();
}
jt(["keydown"]);
const Cn = 4, Ys = 220, Pd = 380, Jo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, pc = 384, Wp = 0.9;
function Up(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= pc ? !1 : Math.max(t, a) * r >= pc * Wp;
}
const Kp = 3;
function zd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Jo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function fl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const zi = 28, ti = 34, Gp = 24, Zo = 28, Od = 14, mc = 6, Xp = 2, Vp = 0.375, Jp = 0.95, Zp = 2e-3, Qp = 0.01, $p = 0.12, e1 = 960, t1 = 0.02, n1 = 800, a1 = 640, r1 = 1.5, s1 = 3, o1 = [1, 0.9, 0.8, 0.7], Cd = 76, _c = 48, Yn = (n) => n.t ?? 0;
function ni(n, t, a) {
  return t === 0 || Yn(n[t]) !== Yn(n[t - 1]) ? !0 : Ir(n, t, a) !== Ir(n, t - 1, a);
}
const Oi = 8;
function Ir(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Oi && s < n.length && Yn(n[s]) === Yn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const bc = 2 ** 20;
function l1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Yn(n[t]) !== Yn(n[t - 1]);
  let d = s && t > 0 && !u ? Ir(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const p = Math.round(fl(n[h]) * bc) / bc, x = s ? Ir(n, h, s) : d;
    l[h - t + 1] = l[h - t] + p, i[h - t + 1] = i[h - t] + p * zd(r, n[h]), c[h - t + 1] = c[h - t] + (x === d ? 0 : 1), d = x;
  }
  const m = (h, p) => c[p - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, p) => l[p - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: m,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => m(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, p) {
      const x = m(h + 1, p), b = o ? (Zo + Cn) * m(h, p) + Od * x : (zi - Cn) * x;
      return (a - Cn * (p - h - 1) - b + i[p - t] - i[h - t]) / (l[p - t] - l[h - t]);
    }
  };
}
function i1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, g; b < t; b = g) {
    for (g = b + 1; g < t && !l(g); ) g++;
    (s || !l(b) || o(b, g) < a * Jp) && u.fill(1, b - n, g - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, m = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), p = new Uint8Array(c + 1);
  m[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const g = b === t ? r : l(b), k = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== k || k && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const A = o(S, b);
      let z = Math.log(A / a) ** 2;
      if (A < a && z >= m[b - n]) break;
      let I = 0;
      if (A > a) {
        const P = Zp + (g ? Qp : $p) * (1 - a / A);
        b === t && !r ? z = 0 : !s && P < z && ([z, I] = [P, 1]);
      }
      s && !l(S) && i(S + 1, b) && (z += t1);
      const T = m[S - n] + z;
      T < m[b - n] && (m[b - n] = T, h[b - n] = S, p[b - n] = I);
    }
  }
  const x = [];
  for (let b = t; b > n; b = x[0].from) {
    const g = h[b - n];
    x.unshift({ from: g, to: b, height: o(g, b), short: p[b - n] === 1 });
  }
  return x;
}
function c1(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Oi, d = l1(n, t, a, o, l, i), m = a <= a1 && c >= Pd, h = m ? a * r1 : c / (1 + Vp * c / a), p = m ? a * s1 : n1, x = a <= e1;
  let b = t, g = t;
  for (; b < u; ) {
    for (; g < u && d.wide(b, g) * h < a * mc; ) g++;
    const k = d.wide(b, g) * h < a * mc;
    if (k && !r) break;
    const S = i1(b, g, h, k, x, d);
    k || (S.length = Math.max(1, S.length - Xp));
    for (const A of S) {
      const z = A.short || A.height > p;
      s(A.from, A.to, Math.round(z ? h : A.height), z), b = A.to;
    }
  }
  return b;
}
function Do(n, t, a, r, s, o, l = null, i = !1, c = Ys) {
  for (; ; ) {
    const u = a < t.length ? Yn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Yn(t[d]) === u; ) d++;
    const m = d < t.length, h = m ? t.slice(0, d) : t;
    if (a = u1(n, h, a, r, m || s, o, l, i, c * o1[u]), !m) return a;
  }
}
function u1(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + Cn : 0;
  return c1(t, a, r, s, (h, p, x, b = !1) => {
    const g = [];
    for (let z = h; l && z < p; z++) {
      if (!ni(t, z, l)) continue;
      const I = Ir(t, z, l), P = z === 0 || Yn(t[z]) !== Yn(t[z - 1]) ? void 0 : Ir(t, z - 1, l);
      g.push({ at: z, day: I, month: P === void 0 || I?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const k = Yn(t[h]), S = k > 0 && (h === 0 || Yn(t[h - 1]) !== k), A = (g.length && !i ? ti + (h > 0 && !S ? Gp : 0) : 0) + (S ? Cd : 0);
    n.push({ top: d + A, height: x, from: h, to: p, lead: A, loose: b, days: g, beside: i, part: S ? k : 0 }), d += A + x + Cn;
  }, o, l, i, c);
}
function pr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Zo + Cn + (l > n.from ? Od : 0) : l > n.from && (o += zi - Cn));
    const i = zd(r, t[l]), c = Math.round(fl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Cn;
  }
  return s;
}
function Sl(n, t, a, r) {
  const s = d1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Cd - _c;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: _c }, ...s];
}
function d1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = pr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Cn - Zo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Zo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - zi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - ti, height: ti };
  });
}
function f1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function so(n, t) {
  return Jo[n] ? f1(t, Jo[n].steps.length) : [];
}
function Ci(n, t, a, r) {
  const { steps: s, lean: o } = Jo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, m = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: m(i), open: m(i + Kp * (u + 1) / t) };
  });
}
function Ml(n, t, a, r, s) {
  const o = Gn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of pr(c, t, a, s))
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
const js = [95, 125, 165, Ys, 290, Pd], Li = js.flatMap((n, t) => t ? [Math.round(Math.sqrt(js[t - 1] * n)), n] : [n]);
function Rs(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Li.reduce((a, r) => t(r) < t(a) ? r : a);
}
const po = js[0], Ni = js[js.length - 1], Ld = "photos.zoom";
function co(n, t, a = js) {
  const r = Rs(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Nd(n) {
  return 100 * Math.log(n / po) / Math.log(Ni / po);
}
function Id(n) {
  return Math.round(po * (Ni / po) ** (n / 100));
}
function h1() {
  const n = Number(localStorage.getItem(Ld));
  return n >= po && n <= Ni ? n : Ys;
}
function v1(n) {
  return localStorage.setItem(Ld, String(n)), n;
}
var g1 = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), p1 = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function wc(n, t) {
  It(t, !0);
  const a = (m, h = Xt, p = Xt, x = Xt, b = Xt, g = Xt, k = Xt, S = Xt, A = Xt) => {
    const z = /* @__PURE__ */ W(() => co(t.size, h()));
    var I = g1(), T = f(I), P = f(T);
    C(() => {
      fe(I, "title", x()), fe(I, "aria-label", p()), fe(I, "aria-disabled", e(z) === null), fe(P, "x", b()), fe(P, "y", g()), fe(P, "width", k()), fe(P, "height", S()), fe(P, "rx", A());
    }), Q("click", I, () => e(z) !== null && t.onzoom(e(z))), y(m, I);
  }, r = /* @__PURE__ */ W(() => Nd(t.size));
  function s(m) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[m.key];
    if (!h) return;
    m.preventDefault();
    const p = co(t.size, h, Li);
    p !== null && t.onzoom(p);
  }
  var o = p1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), C(
    (m) => {
      c = Wt(i, "", c, { "--at": e(r) / 100 }), fe(u, "aria-valuetext", `${m ?? ""} pixels tall`), fr(u, e(r));
    },
    [() => Rs(t.size)]
  ), Q("keydown", u, s), Q("input", u, (m) => t.onzoom(Id(m.currentTarget.valueAsNumber))), y(n, o), Dt();
}
jt(["click", "keydown", "input"]);
var m1 = /* @__PURE__ */ M('<span class="badge"> </span>'), _1 = /* @__PURE__ */ M("Filters<!>", 1), b1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), w1 = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), y1 = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), x1 = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), k1 = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), S1 = /* @__PURE__ */ M("<div><!> <!></div>"), M1 = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), E1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), T1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), A1 = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), R1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), P1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Sign out</span></button>'), z1 = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), O1 = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), C1 = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), L1 = /* @__PURE__ */ M("<button>Stack these</button>"), N1 = /* @__PURE__ */ M('<button class="menu go"> </button>'), I1 = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), D1 = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), F1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), j1 = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), B1 = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), H1 = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), q1 = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Y1(n, t) {
  It(t, !0);
  const a = (Le, ve = Xt, Re) => {
    let Ke = /* @__PURE__ */ _o(() => ii(Re?.(), !1));
    var Ne = b1();
    let ft;
    var Et = f(Ne);
    {
      var lt = (Ze) => {
        var et = gn();
        C(() => L(et, e(Xe))), y(Ze, et);
      }, st = (Ze) => {
        var et = gn("Style");
        y(Ze, et);
      }, Rt = (Ze) => {
        var et = _1(), Lt = v(Je(et));
        {
          var Ut = (Ft) => {
            var ln = m1(), un = f(ln);
            C(() => L(un, e(ge))), y(Ft, ln);
          };
          X(Lt, (Ft) => {
            e(ge) && Ft(Ut);
          });
        }
        y(Ze, et);
      }, ht = (Ze) => {
        var et = gn();
        C(() => L(et, i().on ? "Stacks" : "Stacks off")), y(Ze, et);
      };
      X(Et, (Ze) => {
        ve() === "sort" ? Ze(lt) : ve() === "mix" ? Ze(st, 1) : ve() === "filters" ? Ze(Rt, 2) : Ze(ht, -1);
      });
    }
    C(() => {
      ft = Ge(Ne, 1, "menu svelte-zne36e", null, ft, { open: e(V) === ve(), on: e(Ke) }), fe(Ne, "aria-expanded", e(V) === ve());
    }), Q("click", Ne, (Ze) => Ue(ve(), Ze)), y(Le, Ne);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), u = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), m = se(t, "loading", 3, !1), h = se(t, "day", 3, null), p = se(t, "selecting", 3, !1), x = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = se(t, "onfilter", 3, () => {
  }), g = se(t, "onsort", 3, () => {
  }), k = se(t, "mixes", 3, null), S = se(t, "mix", 19, () => ({})), A = se(t, "onmix", 3, () => {
  }), z = se(t, "ondates", 3, () => {
  }), I = se(t, "onstack", 3, () => {
  }), T = se(t, "onzoom", 3, () => {
  }), P = se(t, "onclear", 3, () => {
  }), j = se(t, "onday", 3, () => {
  }), D = se(t, "onleaveday", 3, () => {
  }), O = se(t, "onselecting", 3, () => {
  }), N = se(t, "oncopy", 3, () => {
  }), B = se(t, "ondeselect", 3, () => {
  }), K = se(t, "onstackthese", 3, null), q = se(t, "ontakeout", 3, null), ne = se(t, "seeingOut", 3, !1), G = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = se(t, "onnot", 3, () => {
  }), le = se(t, "fixing", 3, !1), Se = se(t, "ontriage", 3, () => {
  }), H = se(t, "onsignout", 3, null), V = /* @__PURE__ */ Z(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ee = /* @__PURE__ */ Z(null), U = /* @__PURE__ */ Z(0), _e = /* @__PURE__ */ Z(null);
  const xe = /* @__PURE__ */ W(() => u() ?? c()), de = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), ie = /* @__PURE__ */ W(() => xd(r(), s())), pe = /* @__PURE__ */ W(() => r()?.sorts ?? []), Xe = /* @__PURE__ */ W(() => e(pe).find((Le) => Le.value === o())?.label ?? o()), ge = /* @__PURE__ */ W(() => Object.values(s()).reduce((Le, ve) => Le + ve.length, 0)), Te = /* @__PURE__ */ W(() => kd(e(ie), s()));
  function ce(Le) {
    b()(Le.dimension, s()[Le.dimension].filter((ve) => ve !== Le.value));
  }
  let ye = /* @__PURE__ */ Z(!1);
  const Ve = /* @__PURE__ */ W(() => e(V) === "filters" ? e(ye) : e(Te).length > 0), it = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ee = /* @__PURE__ */ W(() => Math.min(it[e(V)] ?? 0, e(U))), Me = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(_e)?.offsetLeft ?? 0) - 13, e(U) - e(Ee))));
  function Ue(Le, ve) {
    _(_e, ve.currentTarget, !0), _(ye, e(Te).length > 0), _(V, e(V) === Le ? "" : Le, !0);
  }
  function Ye() {
    _(V, ""), e(_e)?.focus({ preventScroll: !0 });
  }
  function ct(Le) {
    Le.key === "Escape" && e(V) && Ye();
  }
  let rt = /* @__PURE__ */ Z(
    0
    // of the button the list of who is selected stands over
  );
  function Tt(Le) {
    const { left: ve, width: Re } = Le.currentTarget.getBoundingClientRect();
    _(rt, ve + Re / 2), Ue("who", Le);
  }
  function Ie(Le) {
    _(V, ""), $()(Le);
  }
  function Qe(Le) {
    e(V) && !Le.target.closest(".popover, [aria-haspopup]") && _(V, "");
  }
  function he(Le) {
    e(V) && !Le.target.closest(".popover, [aria-haspopup]") && _(V, "");
  }
  Pt(() => {
    h()?.day, _(V, "");
  }), bn(() => {
    const Le = new ResizeObserver(([ve]) => {
      const Re = Math.round(ve.borderBoxSize?.[0]?.blockSize ?? ve.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Re + "px");
    });
    return Le.observe(e(ee)), () => {
      Le.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var be = q1();
  Ct("keydown", vn, ct), Ct("pointerdown", vn, Qe), Ct("focusin", vn, he);
  var Ae = Je(be), Be = f(Ae), nt = f(Be);
  let ot;
  var xt = f(nt), re = f(xt), oe = f(re), Ce = v(re, 2), De = f(Ce), gt = v(Ce, 2);
  {
    var yt = (Le) => {
      var ve = w1(), Re = v(Je(ve), 2), Ke = f(Re), Ne = v(Re, 2), ft = f(Ne);
      C(
        (Et) => {
          L(Ke, Et), L(ft, e(de) === 1 ? "stack" : "stacks");
        },
        [() => _t(e(de))]
      ), y(Le, ve);
    };
    X(gt, (Le) => {
      e(de) && Le(yt);
    });
  }
  Tn(nt, (Le) => An?.(Le));
  var He = v(Be, 2), Oe = f(He);
  let ut;
  var pt = f(Oe);
  {
    var kt = (Le) => {
      var ve = y1(), Re = Je(ve), Ke = f(Re), Ne = v(Re, 2), ft = f(Ne), Et = v(ft, 2), lt = f(Et), st = v(Et, 2), Rt = v(Ne, 2), ht = f(Rt);
      a(ht, () => "stacks", () => !i().on);
      var Ze = v(ht, 2);
      wc(Ze, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var et = v(Ze, 2);
      ei(et, {}), C(
        (Lt, Ut, Ft) => {
          fe(ft, "title", Lt), ft.disabled = !h().previous, L(lt, Ut), fe(st, "title", Ft), st.disabled = !h().next;
        },
        [
          () => h().previous ? gr(h().previous) : "No earlier photos",
          () => gr(h().day),
          () => h().next ? gr(h().next) : "No later photos"
        ]
      ), Q("click", Ke, () => D()()), Q("click", ft, () => j()(h().previous)), Q("click", st, () => j()(h().next)), y(Le, ve);
    }, mt = (Le) => {
      var ve = M1(), Re = Je(ve), Ke = f(Re);
      a(Ke, () => "sort");
      var Ne = v(Ke, 2);
      {
        var ft = (un) => {
          {
            let Jt = /* @__PURE__ */ W(() => Ed(S()));
            a(un, () => "mix", () => e(Jt));
          }
        };
        X(Ne, (un) => {
          k() && un(ft);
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
          var Jt = S1();
          let dn;
          var Rn = f(Jt);
          Mt(Rn, 17, () => e(Te), (xn) => xn.dimension + " " + xn.value, (xn, fn) => {
            var zn = x1(), Ha = f(zn), sn = f(Ha);
            C(() => {
              fe(zn, "title", `${e(fn).title ?? ""}: ${e(fn).label ?? ""}`), fe(zn, "aria-label", `Remove ${e(fn).title ?? ""}: ${e(fn).label ?? ""}`), L(sn, e(fn).label);
            }), Q("click", zn, () => ce(e(fn))), y(xn, zn);
          });
          var ha = v(Rn, 2);
          {
            var ra = (xn) => {
              var fn = k1();
              Q("click", fn, () => P()()), y(xn, fn);
            };
            X(ha, (xn) => {
              e(Te).length > 1 && xn(ra);
            });
          }
          C(() => dn = Ge(Jt, 1, "chips svelte-zne36e", null, dn, { waiting: !e(Ve) })), y(un, Jt);
        };
        X(ht, (un) => {
          (e(Te).length || e(Ve)) && un(Ze);
        });
      }
      var et = v(Re, 2), Lt = f(et);
      wc(Lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Ut = v(Lt, 2);
      ei(Ut, {});
      var Ft = v(Ut, 2);
      let ln;
      C(() => {
        Rt = Ge(st, 1, "menu svelte-zne36e", null, Rt, { on: p() }), fe(st, "aria-checked", p()), ln = Ge(Ft, 1, "menu round svelte-zne36e", null, ln, { open: e(V) === "more" }), fe(Ft, "aria-expanded", e(V) === "more");
      }), Q("click", st, () => O()(!p())), Q("click", Ft, (un) => Ue("more", un)), y(Le, ve);
    };
    X(pt, (Le) => {
      h() ? Le(kt) : Le(mt, -1);
    });
  }
  Tn(Oe, (Le) => An?.(Le));
  var J = v(Oe, 2);
  {
    var we = (Le) => {
      $s(Le, {
        label: "Sort",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (ve, Re) => {
          var Ke = R1(), Ne = Je(Ke);
          Mt(Ne, 23, () => e(pe), (lt) => lt.value, (lt, st, Rt) => {
            var ht = E1();
            let Ze;
            var et = f(ht), Lt = f(et);
            C(() => {
              Ze = Ge(ht, 1, "item svelte-zne36e", null, Ze, {
                pair: e(Rt) > 0 && e(Rt) % 2 === 0,
                on: e(st).value === o()
              }), fe(ht, "aria-checked", e(st).value === o()), fe(ht, "data-current", e(st).value === o()), L(Lt, e(st).label);
            }), Q("click", ht, () => {
              g()(e(st).value), Ye();
            }), y(lt, ht);
          });
          var ft = v(Ne, 2);
          {
            var Et = (lt) => {
              var st = A1(), Rt = v(f(st), 2);
              Mt(Rt, 21, () => ki, (ht) => ht.value, (ht, Ze) => {
                var et = T1();
                let Lt;
                var Ut = f(et);
                C(() => {
                  Lt = Ge(et, 1, "segment", null, Lt, { on: e(Ze).value === l() }), fe(et, "aria-checked", e(Ze).value === l()), L(Ut, e(Ze).label);
                }), Q("click", et, () => z()(e(Ze).value)), y(ht, et);
              }), y(lt, st);
            };
            X(ft, (lt) => {
              l() !== null && lt(Et);
            });
          }
          y(ve, Ke);
        },
        $$slots: { default: !0 }
      });
    }, je = (Le) => {
      $s(Le, {
        label: "Style",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (ve, Re) => {
          Td(ve, {
            get groups() {
              return k();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, $e = (Le) => {
      $s(Le, {
        label: "Filters",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (ve, Re) => {
          Sd(ve, {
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
    }, bt = (Le) => {
      $s(Le, {
        label: "Stacks",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (ve, Re) => {
          {
            let Ke = /* @__PURE__ */ W(() => r()?.stacking), Ne = /* @__PURE__ */ W(() => !m() && c() !== null && c() === u());
            Ad(ve, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Ke);
              },
              get selected() {
                return x();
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
      $s(Le, {
        label: "More",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (ve, Re) => {
          var Ke = O1(), Ne = f(Ke);
          {
            var ft = (lt) => {
              var st = P1();
              Q("click", st, () => H()()), y(lt, st);
            }, Et = (lt) => {
              var st = z1(), Rt = Je(st), ht = v(Rt, 2), Ze = v(ht, 2), et = v(Ze, 2);
              Q("click", Rt, () => location.assign("/add")), Q("click", ht, () => location.assign("/people")), Q("click", Ze, () => Se()()), Q("click", et, () => location.assign("/out")), y(lt, st);
            };
            X(Ne, (lt) => {
              H() ? lt(ft) : lt(Et, -1);
            });
          }
          y(ve, Ke);
        },
        $$slots: { default: !0 }
      });
    };
    X(J, (Le) => {
      e(V) === "sort" ? Le(we) : e(V) === "mix" && k() ? Le(je, 1) : e(V) === "filters" ? Le($e, 2) : e(V) === "stacks" ? Le(bt, 3) : e(V) === "more" && Le(wt, 4);
    });
  }
  Un(Ae, (Le) => _(ee, Le), () => e(ee));
  var dt = v(Ae, 2);
  {
    var At = (Le) => {
      var ve = H1(), Re = Je(ve), Ke = f(Re);
      {
        var Ne = (st) => {
          var Rt = j1(), ht = Je(Rt), Ze = f(ht), et = f(Ze), Lt = v(Ze, 2), Ut = f(Lt), Ft = v(Lt, 2);
          {
            var ln = (sn) => {
              var Vt = C1(), Zt = v(Je(Vt), 2), Qn = f(Zt), $n = v(Zt, 2), pn = f($n);
              C(
                (sa) => {
                  L(Qn, sa), L(pn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => _t(x().stacks)]
              ), y(sn, Vt);
            };
            X(Ft, (sn) => {
              x().stacks && sn(ln);
            });
          }
          var un = v(ht, 2);
          {
            var Jt = (sn) => {
              var Vt = L1();
              let Zt;
              C(() => {
                Zt = Ge(Vt, 1, "menu", null, Zt, { go: !G().theirs }), Vt.disabled = le();
              }), Q("click", Vt, () => K()()), y(sn, Vt);
            };
            X(un, (sn) => {
              K() && sn(Jt);
            });
          }
          var dn = v(un, 2);
          {
            var Rn = (sn) => {
              var Vt = N1(), Zt = f(Vt);
              C(() => {
                Vt.disabled = le(), L(Zt, ne() ? "Put back" : "Take out");
              }), Q("click", Vt, () => q()()), y(sn, Vt);
            };
            X(dn, (sn) => {
              q() && sn(Rn);
            });
          }
          var ha = v(dn, 2);
          {
            var ra = (sn) => {
              const Vt = /* @__PURE__ */ W(() => {
                const { name: Kn, photos: Fe } = G().one;
                return { name: Kn, photos: Fe };
              });
              var Zt = D1();
              let Qn;
              var $n = f(Zt), pn = f($n), sa = v($n, 2);
              {
                var tr = (Kn) => {
                  var Fe = I1(), va = f(Fe);
                  C((Dr) => L(va, `in ${Dr ?? ""}`), [() => _t(e(Vt).photos)]), y(Kn, Fe);
                };
                X(sa, (Kn) => {
                  e(Vt).photos < x().photos && Kn(tr);
                });
              }
              C(() => {
                Qn = Ge(Zt, 1, "menu not svelte-zne36e", null, Qn, { go: G().theirs }), Zt.disabled = le(), fe(Zt, "title", `${e(Vt).name ?? ""} is in none of the selected photos`), L(pn, `Not ${e(Vt).name ?? ""}`);
              }), Q("click", Zt, () => Ie(G().one)), y(sn, Zt);
            };
            X(ha, (sn) => {
              G().one && sn(ra);
            });
          }
          var xn = v(ha, 2);
          {
            var fn = (sn) => {
              var Vt = F1();
              let Zt;
              var Qn = f(Vt);
              {
                var $n = (pn) => {
                  var sa = gn("Wrong person");
                  y(pn, sa);
                };
                X(Qn, (pn) => {
                  G().one || pn($n);
                });
              }
              C(() => {
                Zt = Ge(Vt, 1, "menu svelte-zne36e", null, Zt, { round: G().one, open: e(V) === "who" }), Vt.disabled = le(), fe(Vt, "aria-label", G().one ? "Somebody else who is not in these" : null), fe(Vt, "aria-expanded", e(V) === "who");
              }), Q("click", Vt, Tt), y(sn, Vt);
            };
            X(xn, (sn) => {
              G().all.length > 1 && sn(fn);
            });
          }
          var zn = v(xn, 2), Ha = v(zn, 2);
          C(
            (sn) => {
              L(et, sn), L(Ut, x().photos === 1 ? "photo" : "photos");
            },
            [() => _t(x().photos)]
          ), Q("click", zn, () => N()()), Q("click", Ha, () => B()()), y(st, Rt);
        }, ft = (st) => {
          var Rt = B1(), ht = v(Je(Rt), 2);
          Q("click", ht, () => O()(!1)), y(st, Rt);
        };
        X(Ke, (st) => {
          x().photos ? st(Ne) : st(ft, -1);
        });
      }
      Tn(Re, (st) => An?.(st));
      var Et = v(Re, 2);
      {
        var lt = (st) => {
          Yp(st, {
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
        X(Et, (st) => {
          e(V) === "who" && G().all.length && st(lt);
        });
      }
      ya(1, Re, () => Ds, () => ({ duration: 180 })), ya(2, Re, () => Ds, () => ({ duration: 120 })), y(Le, ve);
    };
    X(dt, (Le) => {
      p() && !h() && Le(At);
    });
  }
  C(
    (Le) => {
      ot = Ge(nt, 1, "glass lifts tally svelte-zne36e", null, ot, { paired: i().on, loading: m() }), fe(nt, "aria-busy", m()), L(oe, Le), L(De, e(xe) === 1 ? "photo" : "photos"), ut = Ge(Oe, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ve) });
    },
    [() => e(xe) === null ? "…" : _t(e(xe))]
  ), Nr(He, "clientWidth", (Le) => _(U, Le)), y(n, be), Dt();
}
jt(["click"]);
function W1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function U1(n, { delay: t = 0, duration: a = 400, easing: r = W1, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), m = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * m}px;padding-${u[1]}: ${k * h}px;margin-${u[0]}: ${k * p}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * b}px;border-${u[1]}-width: ${k * g}px;min-${i}: 0`
  };
}
var K1 = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Ps(n, t) {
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
  var r = K1(), s = f(r);
  C(() => fe(s, "d", a[t.name])), y(n, r);
}
var G1 = /* @__PURE__ */ M('<span class="n"> </span>'), X1 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), V1 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), J1 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), Z1 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function Q1(n, t) {
  It(t, !0), bn(() => t.onlook());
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
    ...(t.keeping.offers ?? []).map((h) => {
      const [p, x] = a[h.edge] ?? [`Up to ${h.edge} pixels`, "To zoom in further"];
      return { ...h, name: p, hint: x };
    })
  ]), s = /* @__PURE__ */ W(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ W(() => `${Zn(t.keeping.done)} of ${Zn(t.keeping.total)}`), l = /* @__PURE__ */ W(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ W(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = Z1(), u = f(c);
  Mt(u, 21, () => e(r), (h) => h.edge, (h, p) => {
    var x = X1();
    let b;
    var g = f(x), k = f(g), S = v(k), A = f(S), z = v(g, 2);
    {
      var I = (T) => {
        var P = G1(), j = f(P);
        C((D) => L(j, D), [() => Zn(e(p).bytes)]), y(T, P);
      };
      X(z, (T) => {
        e(p).bytes && T(I);
      });
    }
    C(() => {
      b = Ge(x, 1, "item svelte-1rx2grp", null, b, { on: e(p).edge === t.keeping.level }), fe(x, "aria-checked", e(p).edge === t.keeping.level), L(k, e(p).name), L(A, e(p).hint);
    }), Q("click", x, () => e(p).edge !== t.keeping.level && t.onkeep(e(p).edge)), y(h, x);
  });
  var d = v(u, 2);
  {
    var m = (h) => {
      var p = J1(), x = f(p);
      {
        var b = (S) => {
          var A = V1(), z = f(A);
          let I;
          C(() => I = Wt(z, "", I, { width: `${e(s) * 100}%` })), y(S, A);
        };
        X(x, (S) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && S(b);
        });
      }
      var g = v(x, 2), k = f(g);
      C(() => L(k, e(i))), y(h, p);
    };
    X(d, (h) => {
      t.keeping.level && e(i) && h(m);
    });
  }
  y(n, c), Dt();
}
jt(["click"]);
var $1 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Vr(n, t) {
  It(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ Z(null);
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
  var o = $1();
  let l;
  var i = f(o);
  xo(i, () => t.children), Un(o, (c) => _(r, c), () => e(r)), Tn(o, (c) => An?.(c)), C(() => {
    l = Ge(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), fe(o, "aria-label", t.label);
  }), Q("keydown", o, function(...c) {
    ul?.apply(this, c);
  }), ya(1, o, () => s, () => ({ duration: 240 })), ya(2, o, () => s, () => ({ duration: 120 })), y(n, o), Dt();
}
jt(["keydown"]);
var em = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function tm(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ Z(!1);
  const r = /* @__PURE__ */ W(() => Nd(t.size) / 100);
  function s(b) {
    const g = co(t.size, b);
    g !== null && t.onzoom(g);
  }
  function o(b) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    g && (b.preventDefault(), b.stopPropagation(), s(g));
  }
  var l = em();
  let i, c;
  var u = f(l), d = f(u);
  Ps(d, { name: "smaller" });
  var m = v(u, 2), h = v(f(m), 4), p = v(m, 2), x = f(p);
  Ps(x, { name: "larger" }), C(
    (b, g) => {
      i = Ge(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Wt(l, "", c, { "--at": e(r) }), u.disabled = b, fe(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), fr(h, e(r) * 100), p.disabled = g;
    },
    [
      () => co(t.size, -1) === null,
      () => co(t.size, 1) === null
    ]
  ), Q("click", u, () => s(-1)), Q("input", h, (b) => t.onzoom(Id(b.currentTarget.valueAsNumber))), Q("keydown", h, o), Q("pointerdown", h, () => _(a, !0)), Q("pointerup", h, () => _(a, !1)), Ct("pointercancel", h, () => _(a, !1)), Q("change", h, () => _(a, !1)), Q("click", p, () => s(1)), y(n, l), Dt();
}
jt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ps = (n, t = Xt, a = Xt, r = Xt, s) => {
  let o = /* @__PURE__ */ _o(() => ii(s?.(), !1));
  var l = rm(), i = f(l);
  Ps(i, {
    get name() {
      return t();
    }
  }), C(() => {
    fe(l, "aria-label", a()), l.disabled = e(o);
  }), Q("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, yc = (n, t = Xt, a = Xt, r = Xt, s = Xt) => {
  var o = lm();
  Mt(o, 21, a, (l) => l.value, (l, i) => {
    var c = om();
    let u;
    var d = f(c);
    C(() => {
      u = Ge(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), fe(c, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), Q("click", c, () => s()(e(i).value)), y(l, c);
  }), C(() => fe(o, "aria-label", t())), y(n, o);
};
var nm = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), am = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), rm = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), sm = /* @__PURE__ */ M("<!> <!> <!>", 1), om = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), lm = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), im = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), cm = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), um = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), dm = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), fm = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), hm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), vm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), gm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), pm = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), mm = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), _m = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), bm = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), wm = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), ym = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), xm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), km = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Sm = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), Mm = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Em = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Tm = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), Am = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), Rm = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), Pm = /* @__PURE__ */ M('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function zm(n, t) {
  It(t, !0);
  const a = (ve, Re = Xt, Ke = Xt, Ne = Xt, ft) => {
    let Et = /* @__PURE__ */ _o(() => ii(ft?.(), 0));
    var lt = am();
    let st;
    var Rt = f(lt);
    Ps(Rt, {
      get name() {
        return Ke();
      }
    });
    var ht = v(Rt, 2);
    {
      var Ze = (et) => {
        var Lt = nm(), Ut = f(Lt);
        C(() => L(Ut, e(Et))), y(et, Lt);
      };
      X(ht, (et) => {
        e(Et) && et(Ze);
      });
    }
    C(() => {
      st = Ge(lt, 1, "tool svelte-cmxzsd", null, st, { on: e(U) === Re() }), fe(lt, "aria-label", Ne()), fe(lt, "aria-expanded", e(U) === Re());
    }), Q("click", lt, (et) => rt(Re(), et)), y(ve, lt);
  }, r = (ve) => {
    var Re = sm(), Ke = Je(Re);
    a(Ke, () => "stacks", () => "stacks", () => "Stacks");
    var Ne = v(Ke, 2);
    a(Ne, () => "zoom", () => "zoom", () => "Zoom");
    var ft = v(Ne, 2);
    ps(ft, () => e(ie) === "dark" ? "sun" : "moon", () => e(ie) === "dark" ? "White background" : "Black background", () => () => _(ie, Ri(e(ie) === "dark" ? "light" : "dark"), !0)), y(ve, Re);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), c = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), d = se(t, "tiles", 3, null), m = se(t, "stacked", 3, null), h = se(t, "loading", 3, !1), p = se(t, "day", 3, null), x = se(t, "selecting", 3, !1), b = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = se(t, "onfilter", 3, () => {
  }), k = se(t, "onsort", 3, () => {
  }), S = se(t, "mixes", 3, null), A = se(t, "mix", 19, () => ({})), z = se(t, "onmix", 3, () => {
  }), I = se(t, "ondates", 3, () => {
  }), T = se(t, "onstack", 3, () => {
  }), P = se(t, "onzoom", 3, () => {
  }), j = se(t, "onclear", 3, () => {
  }), D = se(t, "onday", 3, () => {
  }), O = se(t, "onleaveday", 3, () => {
  }), N = se(t, "onselecting", 3, () => {
  }), B = se(t, "oncopy", 3, () => {
  }), K = se(t, "onstackthese", 3, null), q = se(t, "ontakeout", 3, null), ne = se(t, "seeingOut", 3, !1), G = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = se(t, "onnot", 3, () => {
  }), le = se(t, "fixing", 3, !1), Se = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), H = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), V = se(t, "onkeep", 3, () => {
  }), ee = se(t, "onlookkeep", 3, () => {
  }), U = /* @__PURE__ */ Z(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), _e = /* @__PURE__ */ Z(0), xe = null, de = /* @__PURE__ */ Z(null), ie = /* @__PURE__ */ Z(Yt(Ai())), pe = /* @__PURE__ */ Z(
    !1
    // the corner's icon has opened into its words
  );
  const Xe = /* @__PURE__ */ W(() => d() ?? u()), ge = /* @__PURE__ */ W(() => c().on ? m() ?? 0 : 0), Te = /* @__PURE__ */ W(() => xd(s(), o())), ce = /* @__PURE__ */ W(() => kd(e(Te), o())), ye = /* @__PURE__ */ W(() => x() && !p()), Ve = (ve, Re) => `${_t(ve)} ${ve === 1 ? Re : Re + "s"}`, it = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ee = /* @__PURE__ */ W(() => s()?.sorts ?? []), Me = /* @__PURE__ */ W(() => e(Ee).flatMap((ve, Re) => Re % 2 ? [] : [
    {
      name: it[ve.value] ?? ve.label,
      ways: e(Ee).slice(Re, Re + 2)
    }
  ])), Ue = /* @__PURE__ */ W(() => e(Me).find(({ ways: ve }) => ve.some((Re) => Re.value === l()))), Ye = /* @__PURE__ */ W(() => e(Ee).find((ve) => ve.value === l())?.label ?? "");
  function ct(ve) {
    g()(ve.dimension, o()[ve.dimension].filter((Re) => Re !== ve.value));
  }
  function rt(ve, Re) {
    xe = Re.currentTarget;
    const { left: Ke, width: Ne } = xe.getBoundingClientRect();
    _(_e, Ke + Ne / 2), _(U, e(U) === ve ? "" : ve, !0);
  }
  Pt(() => e(U) ? go(() => _(U, "")) : void 0), Pt(() => e(ye) && !e(U) ? go(() => N()(!1)) : void 0);
  function Tt(ve) {
    ve.key !== "Escape" || !e(U) || (_(U, ""), xe?.focus({ preventScroll: !0 }));
  }
  function Ie() {
    e(pe) && Se()(), _(pe, !e(pe));
  }
  Pt(() => {
    if (!e(pe)) return;
    const ve = setTimeout(() => _(pe, !1), 5e3);
    return () => clearTimeout(ve);
  });
  function Qe(ve) {
    ve.target.closest(".out") || _(pe, !1), !(!e(U) || ve.target.closest(".popover, .pill, .corner")) && (ve.preventDefault(), ve.stopPropagation(), _(U, ""));
  }
  Pt(() => {
    p()?.day, e(ye), _(U, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(U) || e(pe) ? "hidden" : "visible"));
  const he = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const ve = document.documentElement.style, Re = new ResizeObserver(() => ve.setProperty("--header-h", `calc(${e(de).offsetHeight}px - var(--header-top))`));
    Re.observe(e(de));
    for (const [Ke, Ne] of Object.entries(he)) ve.setProperty(Ke, Ne);
    return () => {
      Re.disconnect();
      for (const Ke in he) ve.removeProperty(Ke);
    };
  });
  var be = Pm();
  Ct("keydown", vn, Tt), Ct("click", vn, Qe, !0);
  var Ae = Je(be), Be = f(Ae);
  let nt;
  var ot = f(Be), xt = v(Be, 2), re = f(xt), oe = v(xt, 2);
  {
    var Ce = (ve) => {
      var Re = im();
      let Ke;
      var Ne = f(Re);
      Ps(Ne, { name: "keep" }), C(() => {
        Ke = Ge(Re, 1, "corner svelte-cmxzsd", null, Ke, { away: e(pe) }), fe(Re, "aria-expanded", e(U) === "keep");
      }), Q("click", Re, (ft) => rt("keep", ft)), y(ve, Re);
    };
    X(oe, (ve) => {
      H() && !p() && ve(Ce);
    });
  }
  var De = v(oe, 2);
  {
    var gt = (ve) => {
      var Re = cm();
      let Ke;
      var Ne = f(Re);
      Ps(Ne, { name: "out" }), C(() => {
        Ke = Ge(Re, 1, "out svelte-cmxzsd", null, Ke, { open: e(pe) }), fe(Re, "aria-expanded", e(pe));
      }), Q("click", Re, Ie), y(ve, Re);
    };
    X(De, (ve) => {
      Se() && !p() && ve(gt);
    });
  }
  var yt = v(De, 2);
  {
    var He = (ve) => {
      var Re = dm();
      Mt(Re, 21, () => e(ce), (Ke) => Ke.dimension + " " + Ke.value, (Ke, Ne) => {
        var ft = um(), Et = f(ft), lt = f(Et);
        C(() => {
          fe(ft, "aria-label", `Remove ${e(Ne).title ?? ""}: ${e(Ne).label ?? ""}`), L(lt, e(Ne).label);
        }), Q("click", ft, () => ct(e(Ne))), y(Ke, ft);
      }), y(ve, Re);
    };
    X(yt, (ve) => {
      e(ce).length && !p() && ve(He);
    });
  }
  Un(Ae, (ve) => _(de, ve), () => e(de));
  var Oe = v(Ae, 2);
  let ut;
  var pt = f(Oe);
  {
    var kt = (ve) => {
      var Re = _m(), Ke = Je(Re);
      ps(Ke, () => "close", () => "Stop selecting", () => () => N()(!1));
      var Ne = v(Ke, 2), ft = f(Ne);
      {
        var Et = (ht) => {
          var Ze = hm(), et = Je(Ze), Lt = f(et), Ut = v(et, 2);
          {
            var Ft = (ln) => {
              var un = fm(), Jt = f(un);
              C((dn) => L(Jt, dn), [() => Ve(b().stacks, "stack")]), y(ln, un);
            };
            X(Ut, (ln) => {
              b().stacks && ln(Ft);
            });
          }
          C((ln) => L(Lt, ln), [() => Ve(b().photos, "photo")]), y(ht, Ze);
        }, lt = (ht) => {
          var Ze = vm();
          y(ht, Ze);
        };
        X(ft, (ht) => {
          b().photos ? ht(Et) : ht(lt, -1);
        });
      }
      var st = v(Ne, 2);
      {
        var Rt = (ht) => {
          var Ze = mm(), et = Je(Ze);
          {
            var Lt = (dn) => {
              a(dn, () => "who", () => "person", () => "Who is not in these photos");
            };
            X(et, (dn) => {
              G().all.length && dn(Lt);
            });
          }
          var Ut = v(et, 2), Ft = v(Ut, 2);
          {
            var ln = (dn) => {
              var Rn = gm();
              C(() => Rn.disabled = le()), Q("click", Rn, () => K()()), y(dn, Rn);
            };
            X(Ft, (dn) => {
              K() && dn(ln);
            });
          }
          var un = v(Ft, 2);
          {
            var Jt = (dn) => {
              var Rn = pm(), ha = f(Rn);
              C(() => {
                Rn.disabled = le(), L(ha, ne() ? "Put back" : "Take out");
              }), Q("click", Rn, () => q()()), y(dn, Rn);
            };
            X(un, (dn) => {
              q() && dn(Jt);
            });
          }
          Q("click", Ut, () => B()()), y(ht, Ze);
        };
        X(st, (ht) => {
          b().photos && ht(Rt);
        });
      }
      y(ve, Re);
    }, mt = (ve) => {
      var Re = bm(), Ke = Je(Re);
      ps(Ke, () => "close", () => "Back to all photos", () => () => O()());
      var Ne = v(Ke, 2);
      ps(Ne, () => "back", () => "Previous day", () => () => D()(p().previous), () => !p().previous);
      var ft = v(Ne, 2);
      ps(ft, () => "next", () => "Next day", () => () => D()(p().next), () => !p().next);
      var Et = v(ft, 2);
      r(Et), y(ve, Re);
    }, J = (ve) => {
      var Re = wm(), Ke = Je(Re);
      a(Ke, () => "filters", () => "filter", () => "Filters", () => e(ce).length);
      var Ne = v(Ke, 2);
      a(Ne, () => "sort", () => "sort", () => "Sort");
      var ft = v(Ne, 2);
      {
        var Et = (Rt) => {
          a(Rt, () => "mix", () => "mix", () => "Style");
        };
        X(ft, (Rt) => {
          S() && Rt(Et);
        });
      }
      var lt = v(ft, 2);
      r(lt);
      var st = v(lt, 2);
      ps(st, () => "select", () => "Select", () => () => N()(!0)), y(ve, Re);
    };
    X(pt, (ve) => {
      e(ye) ? ve(kt) : p() ? ve(mt, 1) : ve(J, -1);
    });
  }
  Tn(Oe, (ve) => An?.(ve));
  var we = v(Oe, 2);
  {
    var je = (ve) => {
      Vr(ve, {
        label: "Filters",
        get from() {
          return e(_e);
        },
        children: (Re, Ke) => {
          var Ne = xm(), ft = Je(Ne), Et = v(f(ft), 2);
          {
            var lt = (ht) => {
              var Ze = ym(), et = Je(Ze), Lt = f(et), Ut = v(et, 2);
              C((Ft) => L(Lt, Ft), [
                () => e(Xe) === null ? "" : Ve(e(Xe), "photo")
              ]), Q("click", Ut, () => j()()), y(ht, Ze);
            };
            X(Et, (ht) => {
              e(ce).length && ht(lt);
            });
          }
          var st = v(ft, 2), Rt = f(st);
          Sd(Rt, {
            get dimensions() {
              return e(Te);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, $e = (ve) => {
      Vr(ve, {
        label: "Sort",
        get from() {
          return e(_e);
        },
        children: (Re, Ke) => {
          var Ne = Em(), ft = v(Je(Ne), 2), Et = f(ft);
          Mt(Et, 21, () => e(Me), (Ze) => Ze.name, (Ze, et) => {
            var Lt = km();
            let Ut;
            var Ft = f(Lt), ln = f(Ft);
            C(() => {
              Ut = Ge(Lt, 1, "item svelte-cmxzsd", null, Ut, { on: e(et) === e(Ue) }), fe(Lt, "aria-checked", e(et) === e(Ue)), L(ln, e(et).name);
            }), Q("click", Lt, () => e(et) !== e(Ue) && k()(e(et).ways[0].value)), y(Ze, Lt);
          });
          var lt = v(Et, 2);
          {
            var st = (Ze) => {
              var et = Sm(), Lt = f(et);
              yc(Lt, () => "Order", () => e(Ue).ways, l, k), y(Ze, et);
            };
            X(lt, (Ze) => {
              e(Ue) && Ze(st);
            });
          }
          var Rt = v(lt, 2);
          {
            var ht = (Ze) => {
              var et = Mm(), Lt = v(f(et), 2);
              yc(Lt, () => "Dates", () => ki, i, I), ya(3, et, () => U1, () => ({ duration: 200 })), y(Ze, et);
            };
            X(Rt, (Ze) => {
              i() !== null && Ze(ht);
            });
          }
          y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, bt = (ve) => {
      Vr(ve, {
        label: "Style",
        get from() {
          return e(_e);
        },
        children: (Re, Ke) => {
          var Ne = Tm(), ft = f(Ne);
          Td(ft, {
            get groups() {
              return S();
            },
            get mix() {
              return A();
            },
            get onmix() {
              return z();
            }
          }), y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, wt = (ve) => {
      Vr(ve, {
        label: "Stacks",
        get from() {
          return e(_e);
        },
        children: (Re, Ke) => {
          var Ne = Am(), ft = f(Ne);
          {
            let Et = /* @__PURE__ */ W(() => s()?.stacking), lt = /* @__PURE__ */ W(() => !h() && u() !== null && u() === d());
            Ad(ft, {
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
                return T();
              }
            });
          }
          y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, dt = (ve) => {
      Vr(ve, {
        label: "Keep on this phone",
        get from() {
          return e(_e);
        },
        children: (Re, Ke) => {
          var Ne = Rm(), ft = v(Je(Ne), 2);
          Q1(ft, {
            get keeping() {
              return H();
            },
            get onkeep() {
              return V();
            },
            get onlook() {
              return ee();
            }
          }), y(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, At = (ve) => {
      Vr(ve, {
        label: "Who is not in these photos",
        get from() {
          return e(_e);
        },
        children: (Re, Ke) => {
          Rd(Re, {
            get people() {
              return G().all;
            },
            get disabled() {
              return le();
            },
            onnot: (Ne) => {
              _(U, ""), $()(Ne);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Le = (ve) => {
      Vr(ve, {
        label: "Zoom",
        get from() {
          return e(_e);
        },
        slim: !0,
        children: (Re, Ke) => {
          tm(Re, {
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
    X(we, (ve) => {
      e(U) === "filters" ? ve(je) : e(U) === "sort" ? ve($e, 1) : e(U) === "mix" && S() ? ve(bt, 2) : e(U) === "stacks" ? ve(wt, 3) : e(U) === "keep" && H() ? ve(dt, 4) : e(U) === "who" && G().all.length ? ve(At, 5) : e(U) === "zoom" && ve(Le, 6);
    });
  }
  C(
    (ve, Re) => {
      fe(Be, "aria-busy", h()), nt = Ge(Be, 1, "svelte-cmxzsd", null, nt, { loading: h() }), L(ot, ve), L(re, Re), ut = Ge(Oe, 1, "glass pill svelte-cmxzsd", null, ut, { picking: e(ye) });
    },
    [
      () => p() ? gr(p().day, "short") : e(Xe) === null ? "Photos" : Ve(e(Xe), "photo"),
      () => [
        p() ? e(Xe) !== null && Ve(e(Xe), "photo") : e(Ye),
        e(ge) > 0 && Ve(e(ge), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, be), Dt();
}
jt(["click"]);
function Om(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Ii = "index.json", Cm = /^pictures-(\d+|full)$/, Di = () => navigator.storage.getDirectory();
async function xc() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Di()).keys()
  ) {
    const a = Cm.exec(t)?.[1];
    a && n.push(od(a));
  }
  return n;
}
async function Lm(n, { create: t = !1 } = {}) {
  const a = await (await Di()).getDirectoryHandle(`pictures-${Uo(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Ii)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const kc = async (n) => (await Di()).removeEntry(`pictures-${Uo(n)}`, { recursive: !0 });
class Dd extends Error {
}
async function Fd(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Dd("could not be written", { cause: r });
  }
}
const Nm = Fd, Sc = (n, t) => Fd(n, Ii, JSON.stringify(t));
async function Im(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Ii && t.add(a);
  return t;
}
async function Dm(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const jd = "photos.keep", El = "photos.keep.views", Fm = 4, Mc = 3e4, jm = 5 * 6e4, Bm = 3e3, Hm = 3e7, ms = () => Pn ? od(Pn.level()) : Math.max(0, Number(localStorage.getItem(jd)) || 0), qm = () => "serviceWorker" in navigator && "caches" in window && (Pn !== null || "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}));
class _s extends Error {
}
function Ym({ onState: n, onSaid: t, views: a }) {
  const r = { level: ms(), offers: null, state: "", done: 0, total: 0, closed: Pn !== null };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (N) => {
    Object.assign(r, N), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), m = () => navigator.serviceWorker.controller, h = () => m()?.postMessage({ kept: !0 });
  function p() {
    return new Promise((N) => {
      const { port1: B, port2: K } = new MessageChannel();
      B.onmessage = ({ data: q }) => N(q), m().postMessage({ ask: "check" }, [K]);
    });
  }
  async function x() {
    if (!m()) return;
    l = Date.now();
    const N = await p();
    if (t(N), !N.signedOut) {
      if (!N.offline) return g(N.mark);
      l = 0, !Pn && ms() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function b(N) {
    const B = await fetch("/api/pictures", { signal: N });
    if (!B.ok) throw new Error(`/api/pictures ${B.status}`);
    const K = Xh(await B.json());
    return u({ offers: Vh(K) }), K;
  }
  function g(N = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: B } = s;
    c = !1;
    const K = () => navigator.locks.request("keep", { signal: B }, () => (Pn ? k : S)(B, N));
    return o = o.then(K).catch((q) => {
      if (B.aborted) return;
      if (Pn) return void (q instanceof _s ? c = !0 : i = setTimeout(() => g(N), Mc));
      const ne = q instanceof Dd;
      u({ state: ne ? "full" : q instanceof _s ? "wifi" : "offline" }), !ne && !(q instanceof _s) && (i = setTimeout(() => g(N), Mc));
    }), o;
  }
  async function k(N, B) {
    if (!N.aborted) {
      Pn.sync();
      for (const K of await xc()) await kc(K);
      ms() && await j(N, B);
    }
  }
  async function S(N, B) {
    if (N.aborted) return;
    const K = ms();
    u({ level: K });
    for (const ee of await xc()) ee > K && await kc(ee);
    if (h(), !K) return u({ state: "", done: 0, total: 0 });
    const q = await b(N), ne = [];
    let G = 0, $ = 0;
    for (const { edge: ee, bytes: U, photos: _e } of q) {
      if (ee > K || !_e.length) continue;
      const { folder: xe, packs: de } = await Lm(ee, { create: !0 }), ie = await Im(xe), { good: pe, missing: Xe } = Gh(_e, de.filter(({ name: ce }) => ie.has(ce)));
      for (const { name: ce } of pe) ie.delete(ce);
      await Dm(xe, ie), pe.length < de.length && await Sc(xe, pe);
      const ge = { folder: xe, packs: pe }, Te = U / _e.length;
      $ += U, G += Te * (_e.length - Xe.length);
      for (const ce of Kh(Xe, Uh(ee))) ne.push({ size: ge, edge: ee, list: ce, each: Te });
    }
    if (h(), N.aborted) return;
    const le = $ - G, Se = new Set(ne.map(({ size: ee }) => ee));
    let H = performance.now();
    if (u({ done: G, total: $, state: ne.length ? "working" : "kept" }), d()) {
      if (ne.length) throw new _s();
      c = P(B);
      return;
    }
    const V = le > Hm ? await D() : null;
    try {
      await j(N, B);
      const ee = new AbortController(), U = AbortSignal.any([N, ee.signal]), _e = async () => {
        for (let ie; !U.aborted && (ie = ne.shift()); ) {
          if (d()) throw new _s();
          if (ms() !== K) return void g();
          await I(ie, U), G += ie.each * ie.list.length, U.aborted || u({ done: G }), !(performance.now() - H < Bm) && (H = performance.now(), await A(ie.size));
        }
      };
      let xe = null;
      const de = (ie) => {
        xe ??= ie, ee.abort();
      };
      await Promise.all(Array.from({ length: Fm }, () => _e().catch(de)));
      for (const ie of Se) await A(ie).catch(() => {
      });
      if (xe) throw xe;
    } finally {
      V?.release().catch(() => {
      });
    }
    N.aborted || u({ state: "kept", done: $ });
  }
  async function A({ folder: N, packs: B }) {
    await Sc(N, B), h();
  }
  let z = 0;
  async function I({ edge: N, size: B, list: K }, q) {
    const ne = await fetch(`/many/${Uo(N)}/${K.join(",")}`, { signal: q });
    if (!ne.ok) throw new Error(`/many ${ne.status}`);
    const G = new Uint8Array(await ne.arrayBuffer()), $ = Om(G);
    if ($.length !== K.length) throw new Error("/many was cut short");
    const le = $.flatMap((H, V) => H ? [{ s: K[V], bytes: G.subarray(...H) }] : []);
    if (!le.length || q.aborted) return;
    const Se = `${Date.now().toString(36)}-${z++}`;
    await Nm(B.folder, Se, new Blob(le.map(({ bytes: H }) => H))), B.packs.push({ name: Se, ids: le.map(({ s: H }) => H), sizes: le.map(({ bytes: H }) => H.length) });
  }
  const T = (N) => `${N} ${JSON.stringify(a().map((B) => B(null)))}`, P = (N) => !!N && localStorage.getItem(El) !== T(N);
  async function j(N, B) {
    if (!P(B)) return;
    const K = T(B);
    for (const q of a())
      for (let ne = null; ; ) {
        if (d()) throw new _s();
        const G = await fetch(q(ne), { signal: N, priority: "low", headers: { [Yh]: "1" } });
        if (!G.ok) throw new Error(`the lists ${G.status}`);
        if (ne = (await G.json()).next, !ne) break;
      }
    localStorage.setItem(El, K);
  }
  async function D() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const O = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > jm) && x();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(N) {
      Pn && window.addEventListener("photosapp", (B) => u(
        /** @type {CustomEvent} */
        B.detail
      )), u(Pn ? JSON.parse(Pn.told()) : {}), navigator.serviceWorker.addEventListener("message", ({ data: B }) => B.news ? x() : t(B)), document.addEventListener("visibilitychange", O), window.addEventListener("online", O), navigator.connection?.addEventListener?.("change", O), N && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, m() || await new Promise((B) => navigator.serviceWorker.addEventListener("controllerchange", B, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : b().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(N) {
      return Pn ? Pn.keep(Uo(N)) : localStorage.setItem(jd, String(N)), localStorage.removeItem(El), N && !Pn && navigator.storage?.persist?.(), u({ level: N, ...!Pn && { state: N ? "working" : "" } }), m() && N ? x() : g();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), navigator.onLine && Pn?.lock(), ms() > 0 && !!m();
    }
  };
}
const Wm = [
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
], Ec = "That photo is no longer in the library.", Tc = "The file for that photo is not where it should be.", Um = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Ec,
  "/api/reveal 404": Ec,
  "/api/reveal 403": Tc,
  "/api/reveal 409": Tc
};
function Km(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = Wm.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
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
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = Gm } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var m = Vm(n), h = n.clientWidth / a.width / m, p = n.clientHeight / a.height / m, x = t.left + t.width * u, b = t.top + t.height * d, g = a.left + a.width * u, k = a.top + a.height * d, S = (x - g) * h, A = (b - k) * p, z = t.width / a.width, I = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + A * A)) : o,
    easing: l,
    css: (T, P) => {
      var j = P * S, D = P * A, O = T + P * z, N = T + P * I;
      return `transform: ${c} translate(${j}px, ${D}px) scale(${O}, ${N});`;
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
const Jm = 0.92;
async function Zm(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * Jm : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const Qm = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, $m = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, e0 = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var t0 = /* @__PURE__ */ Vn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), n0 = /* @__PURE__ */ Vn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), a0 = /* @__PURE__ */ Vn('<path d="M9 5.6v4M9 12.1v.1"></path>'), r0 = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), s0 = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), o0 = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function l0(n, t) {
  It(t, !0);
  let a = se(t, "state", 3, null), r = se(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = se(t, "pixels", 3, 0), o = se(t, "shown", 3, !1), l = se(t, "corner", 19, () => ({ x: 0, y: 0 })), i = se(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ W(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ W(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var m = o0();
  let h;
  var p = f(m);
  let x;
  var b = f(p);
  {
    var g = (k) => {
      var S = s0(), A = Je(S);
      let z;
      var I = v(f(A));
      {
        var T = (ne) => {
          var G = t0();
          fe(G, "stroke-dasharray", c);
          let $;
          C(() => $ = Wt(G, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), y(ne, G);
        };
        X(I, (ne) => {
          a() !== "failed" && ne(T);
        });
      }
      var P = v(I);
      {
        var j = (ne) => {
          var G = n0();
          y(ne, G);
        };
        X(P, (ne) => {
          e(u) && ne(j);
        });
      }
      var D = v(P);
      {
        var O = (ne) => {
          var G = a0();
          y(ne, G);
        };
        X(D, (ne) => {
          a() === "failed" && ne(O);
        });
      }
      var N = v(A, 2), B = f(N), K = v(N, 2);
      {
        var q = (ne) => {
          var G = r0(), $ = f(G);
          C((le) => L($, le), [() => $m(s())]), y(ne, G);
        };
        X(K, (ne) => {
          a() === "full" && ne(q);
        });
      }
      C(() => {
        z = Ge(A, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), L(B, e(d));
      }), y(k, S);
    };
    X(b, (k) => {
      o() && k(g);
    });
  }
  Tn(p, (k) => An?.(k)), C(() => {
    h = Wt(m, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ge(p, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), y(n, m), Dt();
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
function Ac(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = fl(o) * a;
    s + Cn + l > t && (r.push([]), s = -Cn), r.at(-1).push(l), s += Cn + l;
  }
  return r;
}
function Rc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(fl)));
  const o = (d) => {
    const m = Ac(n, t, d).length;
    return m * d + Cn * (m - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < h0 && r < s; d++) {
    const m = (r + s) / 2;
    o(m) ? r = m : s = m;
  }
  const l = Ac(n, t, r), i = (d) => d.reduce((m, h) => m + h, 0) + Cn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - Cn * (l.length - 1)) / 2;
  return l.flatMap((d, m) => {
    let h = c;
    return d.map((p) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + m * (r + Cn)),
        w: Math.round(p),
        h: Math.round(r)
      };
      return h += p + Cn, x;
    });
  });
}
function Pc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function v0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Qr = { scale: 1, x: 0, y: 0 }, g0 = 8, p0 = 2, m0 = 2e-3, _0 = 0.01, b0 = 33, w0 = (n, t, a) => Math.max(g0, p0 * t / (Math.max(n.w, n.h, 1) * a)), y0 = 2.5, x0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? b0 : 1) * (a && Math.abs(n) < 50 ? _0 : m0));
function zc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function oo(n, t, a, r, s) {
  return n.scale <= 1 ? Qr : {
    scale: n.scale,
    x: zc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: zc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function k0(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return oo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const S0 = 8, M0 = 300, E0 = 40, T0 = 60;
function A0({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, g] = [...s.values()];
    return g ? { x: (b.x + g.x) / 2, y: (b.y + g.y) / 2, gap: Math.max(1, Math.hypot(b.x - g.x, b.y - g.y)) } : b && { ...b, gap: 0 };
  }
  function m({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    s.set(b, { x: g, y: k }), i = s.size > 1, l = { x: g, y: k }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: g, y: k }), !i) {
      if (Math.hypot(g - l.x, k - l.y) < S0) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const A = d(), [z, I] = [A.x - o.x, A.y - o.y];
    if (s.size > 1) n(A.gap / o.gap, o, z, I);
    else {
      const T = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + z / T * 0.7, y: c.y * 0.3 + I / T * 0.7, at: S }, t(z, I);
    }
    o = A;
  }
  function p({ pointerId: b, clientX: g, clientY: k, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < T0 && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const A = u !== null && S - u.at < M0 && Math.hypot(g - u.x, k - u.y) < E0;
    u = A ? null : { x: g, y: k, at: S }, r({ x: g, y: k }, A);
  }
  function x({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: m, move: h, up: p, cancel: x, moved: () => i };
}
const Tl = (n) => {
  var t = R0();
  y(n, t);
};
var R0 = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), P0 = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), z0 = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), O0 = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), C0 = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), L0 = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), N0 = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), I0 = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), D0 = /* @__PURE__ */ M("<div><!> <!></div>"), F0 = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), j0 = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), B0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), H0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), q0 = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), Y0 = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), W0 = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function U0(n, t) {
  It(t, !0);
  const a = (te, ze = Xt, qe = Xt, St = Xt) => {
    var Nt = z0(), qt = Je(Nt), cn = v(qt, 2);
    let Dn;
    var rr = v(cn, 2);
    {
      var Gr = (ia) => {
        var hn = P0();
        C(() => fe(hn, "src", e(Ve))), Ct("load", hn, (wn) => {
          const Fn = (
            /** @type {HTMLImageElement} */
            wn.currentTarget
          );
          Fn.classList.add("loaded"), _(ge, Math.max(Fn.naturalWidth, Fn.naturalHeight), !0), _(ye, Qm(Fn.naturalWidth, Fn.naturalHeight, id));
        }), Ct("error", hn, je), y(ia, hn);
      };
      X(rr, (ia) => {
        ze().id === e(ce) && e(Ve) && e(it) === e(ce) && ia(Gr);
      });
    }
    C(
      (ia, hn, wn) => {
        fe(qt, "src", ia), fe(qt, "decoding", yn && !St() ? "async" : "sync"), fe(cn, "src", hn), fe(cn, "decoding", e(H) >= 0 ? "sync" : "async"), Dn = Ge(cn, 1, "svelte-5g1i2z", null, Dn, wn);
      },
      [
        () => Ss(ze().s),
        () => Ko(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(ne).has(ze().id) })
      ]
    ), Ct("load", cn, () => _(ne, new Set(e(ne)).add(ze().id), !0)), y(te, Nt);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), c = se(t, "onsameday", 3, null), u = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), m = se(t, "fixing", 3, !1), h = se(t, "still", 3, !1), p = se(t, "back", 3, !1), x = se(t, "forward", 3, !1), b = se(t, "onstep", 3, () => {
  }), g = se(t, "onreveal", 3, null), k = se(t, "ontakeout", 3, null), S = se(t, "seeingOut", 3, !1), A = se(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ Z(Yt(document.documentElement.clientWidth)), I = /* @__PURE__ */ Z(Yt(document.documentElement.clientHeight));
  const T = 84, P = 44, j = /* @__PURE__ */ W(() => e(z) < 640), D = /* @__PURE__ */ W(() => e(j) ? 64 : 28), O = /* @__PURE__ */ W(() => e(j) ? 12 : 72), N = /* @__PURE__ */ W(() => r().length > 1), B = /* @__PURE__ */ W(() => e(N) ? `${r().length} photos in this stack` : "One photo"), K = /* @__PURE__ */ W(() => r().findIndex((te) => te.id === s()));
  let q = /* @__PURE__ */ Z(null), ne = /* @__PURE__ */ Z(Yt(/* @__PURE__ */ new Set()));
  const G = /* @__PURE__ */ W(() => Math.max(0, e(z) - e(O) * 2)), $ = /* @__PURE__ */ W(() => Math.max(0, e(I) - e(D) - T)), le = /* @__PURE__ */ W(() => Rc(r(), e(G), e($)));
  let Se = /* @__PURE__ */ Z(null);
  const H = /* @__PURE__ */ W(() => v0(r(), e(Se))), V = /* @__PURE__ */ W(() => e(le).map((te, ze) => ze === e(H) ? Rc([r()[ze]], e(G), e($))[0] : te)), ee = /* @__PURE__ */ W(() => e(H) >= 0 ? `${e(H) + 1} of ${r().length}` : `${r().length} photos`), U = /* @__PURE__ */ W(() => r()[e(H) >= 0 ? e(H) : Math.max(0, e(K))]), _e = 200, xe = 500, de = /* @__PURE__ */ W(() => e(N) ? e(H) : 0);
  let ie = /* @__PURE__ */ Z(Qr), pe = /* @__PURE__ */ Z(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Xe = /* @__PURE__ */ Z(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), ge = /* @__PURE__ */ Z(
    0
    // the longer side of the photograph at its own size, once it is here
  ), Te = /* @__PURE__ */ Z(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ce = /* @__PURE__ */ Z(null), ye = /* @__PURE__ */ Z(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ve = /* @__PURE__ */ Z(null), it = /* @__PURE__ */ Z(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ee = /* @__PURE__ */ W(() => ({ w: e(z), h: e(I) })), Me = (te) => ({
    ...e(V)[te],
    x: e(V)[te].x + e(O),
    y: e(V)[te].y + e(D)
  });
  function Ue(te) {
    e(de) < 0 || e(Jt) || (te.preventDefault(), !e(Te) && (lt(), ln(), Ye(x0(te), { x: te.clientX, y: te.clientY })));
  }
  function Ye(te, ze) {
    const qe = Me(e(de)), St = w0(qe, e(Oe) === e(ce) ? e(ge) : 0, devicePixelRatio);
    _(ie, k0(e(ie), te, ze, qe, e(Ee), St)), e(Oe) === e(ce) && e(ye).state === "failed" && performance.now() - we > mt && vi(J);
  }
  const ct = 300, rt = 300;
  let Tt = 1, Ie = null, Qe = !1, he = 0, be = 0, Ae = 0, Be = !1, nt = !1, ot = /* @__PURE__ */ Z(
    !1
    // a double tap's change of size is seen to happen
  );
  const xt = A0({
    onpinch(te, ze, qe, St) {
      if (e(Jt) || e(pe) > 1.01) return;
      if (e(de) >= 0) {
        const cn = Me(e(de)), Dn = Ie && {
          x: cn.x + cn.w / 2 + e(ie).x + Ie.x * cn.w * e(ie).scale,
          y: cn.y + cn.h / 2 + e(ie).y + Ie.y * cn.h * e(ie).scale
        };
        Ye(te, Dn ?? ze), _(ie, oo(e(ie), qe, St, cn, e(Ee)));
        return;
      }
      if (Tt *= te, Tt < 1.06) return;
      const Nt = ut(ze), qt = Me(Nt);
      Ie = {
        x: (ze.x - qt.x) / qt.w - 0.5,
        y: (ze.y - qt.y) / qt.h - 0.5
      }, ht(Nt, !1);
    },
    onpan(te, ze) {
      e(de) >= 0 && e(pe) <= 1.01 && _(ie, oo(e(ie), te, ze, Me(e(de)), e(Ee)));
    },
    onthrow(te, ze) {
      if (e(de) < 0 || e(ie).scale <= 1 || Re()) return;
      let qe = performance.now();
      const St = (Nt) => {
        const qt = Math.min(Math.max(Nt - qe, 0), 32);
        if (qe = Nt, Ae = 0, e(de) < 0 || e(Jt)) return;
        const cn = e(ie);
        if (_(ie, oo(e(ie), te * qt, ze * qt, Me(e(de)), e(Ee))), qt && e(
          ie
          // at its edge
        ).x === cn.x && e(ie).y === cn.y) return;
        const Dn = Math.exp(-qt / rt);
        [te, ze] = [te * Dn, ze * Dn], Math.hypot(te, ze) > 0.03 && (Ae = requestAnimationFrame(St));
      };
      Ae = requestAnimationFrame(St);
    },
    ontap(te, ze) {
      if (Qe) return fn();
      !ze || e(de) < 0 || e(Jt) || e(pe) > 1.01 || (he = performance.now() + ct, lt(), _(ot, !Re()), e(ie).scale > 1 ? _(ie, Qr) : Ye(y0, te));
    }
  });
  function re() {
    cancelAnimationFrame(Ae), Ae = 0, clearTimeout(be);
  }
  function oe(te) {
    te.target.closest(".lane, .actions, .tools") || (Be = Ae !== 0, re(), _(ot, !1), Tt = 1, Ie = null, Qe = !te.target.closest(".frame"), xt.down(te));
  }
  function Ce(te) {
    if (te.pointerType !== "touch") return He();
    xt.up(te), (xt.moved() || Be) && (he = performance.now() + ct);
  }
  function De(te, ze) {
    performance.now() < he || (te !== e(H) ? ht(te, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(H) >= 0 && !e(Jt) && Ze(), ct)) : Ze());
  }
  function gt(te) {
    e(ie).scale <= 1 || _(Te, { x: te.clientX, y: te.clientY, gone: !1 }, !0);
  }
  function yt(te) {
    if (!e(Te)) return;
    const [ze, qe] = [te.clientX - e(Te).x, te.clientY - e(Te).y];
    !e(Te).gone && Math.hypot(ze, qe) < 4 || (_(ie, oo(e(ie), ze, qe, Me(e(de)), e(Ee))), _(Te, { x: te.clientX, y: te.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(Te)?.gone) {
      const te = (ze) => ze.stopPropagation();
      window.addEventListener("click", te, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", te, { capture: !0 }));
    }
    _(Te, null);
  }
  const Oe = /* @__PURE__ */ W(() => r()[e(de)]?.id);
  Pt(() => {
    e(Oe), _(ie, Qr), _(Te, null), _(ot, !1), re(), _n(() => e(ye).state) === "loading" && _(ce, null);
  });
  function ut({ x: te, y: ze }) {
    const qe = (St) => {
      const Nt = Me(St);
      return Math.hypot(Nt.x + Nt.w / 2 - te, Nt.y + Nt.h / 2 - ze);
    };
    return r().reduce((St, Nt, qt) => qe(qt) < qe(St) ? qt : St, 0);
  }
  const pt = () => !yn || e0(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), kt = /* @__PURE__ */ W(() => {
    const te = e(ie).scale * e(pe);
    if (e(Jt) || te <= 1.01 && (e(de) < 0 || !pt())) return null;
    const { x: ze, y: qe } = e(Xe), St = window.visualViewport, Nt = e(de) < 0 ? ut({ x: ze + St.width / 2, y: qe + St.height / 2 }) : e(de);
    return e(V)[Nt] && Zh(Math.max(e(V)[Nt].w, e(V)[Nt].h) * devicePixelRatio * te) ? r()[Nt].id : null;
  });
  Pt(() => {
    const te = e(kt) ?? (e(de) >= 0 && !e(Jt) && pt() ? e(Oe) : null);
    if (!te) return;
    const ze = setTimeout(() => _(ce, te, !0), e(kt) ? _e : xe);
    return () => clearTimeout(ze);
  }), Pt(() => {
    e(kt) && _(it, e(kt), !0);
  });
  const mt = 1e3;
  let J = /* @__PURE__ */ Z(0), we = 0;
  function je() {
    we = performance.now(), _(ye, { state: "failed" });
  }
  Pt(() => {
    e(J);
    const te = e(ce), ze = _n(() => r().find((Nt) => Nt.id === te)?.s);
    if (_(ge, 0), _(ye, { state: null }), !ze) return;
    const qe = new AbortController();
    let St = null;
    return _(ye, { state: "loading", share: null }), Zm(Qh(ze), (Nt) => !qe.signal.aborted && _(ye, { state: "loading", share: Nt }), qe.signal).then((Nt) => {
      qe.signal.aborted || (Nt ? _(Ve, St = URL.createObjectURL(Nt), !0) : _(ye, { state: "most" }));
    }).catch(() => qe.signal.aborted || je()), () => {
      qe.abort(), _(Ve, null), St && URL.revokeObjectURL(St);
    };
  }), bn(() => {
    const te = window.visualViewport, ze = () => {
      e(pe) !== te.scale && ln(), _(pe, te.scale, !0), _(Xe, { x: te.offsetLeft, y: te.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) te.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) te.removeEventListener(qe, ze);
    };
  });
  function $e(te, ze, qe) {
    const St = te.id === s() || qe === e(H) ? o() : l().get(te.id);
    return St ? Pc(
      {
        x: St.left - e(O),
        y: St.top - e(wt) - e(D),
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
  const At = /* @__PURE__ */ W(() => e(U)?.id);
  Pt(() => {
    const te = e(At);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const St = await i()(te);
        ze && _(dt, St, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Le = 220, ve = 110, Re = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ke = /* @__PURE__ */ Z(null), Ne = null, ft = 0;
  const Et = (te) => e(q)?.querySelectorAll(".frame")[te];
  function lt() {
    Ne?.cancel(), Ne = null, _(Ke, null);
  }
  async function st(te, ze) {
    const qe = e(q).querySelector(".frames").getBoundingClientRect(), St = Et(te).getBoundingClientRect();
    if (lt(), _(Se, ze, !0), Re() || (_(Ke, r()[te].id, !0), await Lr(), !e(
      q
      // closed meanwhile
    ))) return;
    const Nt = {
      x: St.left - qe.left,
      y: St.top - qe.top,
      w: St.width,
      h: St.height
    }, qt = Et(te)?.animate({ transform: [Pc(Nt, e(V)[te]) ?? "none", "none"] }, {
      duration: Le,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!qt) return lt();
    Ne = qt, qt.onfinish = () => Ne === qt && lt();
  }
  let Rt = !1;
  function ht(te, ze) {
    e(Jt) || (Rt = ze, st(te, { id: r()[te].id, at: te }), e(q).focus({ preventScroll: !0 }));
  }
  async function Ze() {
    const te = e(H);
    _(ie, Qr), await st(te, null), Rt && e(q) && Et(te)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function et(te) {
    const ze = e(H) + te;
    ze < 0 || ze >= r().length || (lt(), _(Se, { id: r()[ze].id, at: ze }, !0));
  }
  Pt(() => {
    e(H), r().length < 2 && _(Se, null), Lr().then(() => {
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
  const Rn = 2400, ha = /* @__PURE__ */ W(() => e(ye).state !== null && e(ye).state !== "loading");
  let ra = /* @__PURE__ */ Z(!1);
  Pt(() => {
    if (!e(ha)) return;
    _(ra, !0);
    const te = setTimeout(() => _(ra, !1), Rn);
    return () => {
      clearTimeout(te), _(ra, !1);
    };
  });
  const xn = /* @__PURE__ */ W(() => e(ye).state !== null && e(ie).scale * e(pe) > 1.01 && !e(Jt) && (e(de) < 0 || e(Oe) === e(ce)) && (!e(ha) || e(ra) || !e(Ut)));
  function fn() {
    e(Jt) || (lt(), _(ie, Qr), _(wt, window.scrollY - bt), _(Jt, !0), dn = setTimeout(A(), un));
  }
  function zn(te, ze = !1) {
    if (e(Jt)) return;
    if (e(H) < 0) {
      b()(te, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - ft < ve || (ft = qe, et(te));
  }
  function Ha(te) {
    const ze = [...e(q).querySelectorAll("button:not(:disabled)")].filter((Nt) => Nt.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), St = qe >= 0 || document.activeElement === e(q);
    (te.shiftKey ? qe > 0 : St && qe < ze.length - 1) || (te.preventDefault(), ze.at(te.shiftKey ? -1 : 0)?.focus());
  }
  function sn(te) {
    if (!(te.altKey || te.ctrlKey || te.metaKey)) {
      if (te.key === "Tab") {
        Ha(te);
        return;
      }
      if (te.key === "Escape") {
        e(ie).scale > 1 ? _(ie, Qr) : e(H) >= 0 && !e(Jt) ? Ze() : fn();
        return;
      }
      if ((te.key === "Enter" || te.key === " ") && te.target === e(q)) {
        if (te.preventDefault(), te.repeat || !e(N)) return;
        e(H) >= 0 ? Ze() : ht(Math.max(0, e(K)), !1);
        return;
      }
      te.key !== "ArrowLeft" && te.key !== "ArrowRight" || (te.preventDefault(), zn(te.key === "ArrowLeft" ? -1 : 1, te.repeat));
    }
  }
  function Vt(te) {
    if (!(te.button !== 0 || !e(q).contains(te.target))) {
      if (nt = te.pointerType === "touch", nt) return oe(te);
      te.target.closest(".frame.near") && gt(te), te.target.closest(".frame, .lane, .actions") || fn();
    }
  }
  bn(() => go(fn)), Pt(() => e(H) >= 0 ? go(() => !e(Jt) && Ze()) : void 0), bn(() => (e(q)?.focus(), ln(), () => {
    Ne?.cancel(), re(), clearTimeout(Ft), clearTimeout(dn);
  }));
  var Zt = W0();
  Ct("keydown", vn, sn), Ct("pointerdown", vn, Vt), Ct("pointermove", vn, (te) => (ln(), te.pointerType === "touch" ? xt.move(te) : yt(te))), Ct("pointerup", vn, Ce), Ct("pointercancel", vn, (te) => (xt.cancel(te), He()));
  let Qn, $n;
  var pn = f(Zt);
  let sa, tr;
  Mt(pn, 31, r, (te) => te.id, (te, ze, qe) => {
    var St = D0();
    let Nt, qt;
    var cn = f(St);
    {
      var Dn = (hn) => {
        var wn = O0(), Fn = f(wn);
        a(Fn, () => e(ze), () => e(V)[e(qe)], () => e(qe) === e(K)), C(() => fe(wn, "aria-label", e(qe) === e(H) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(K) ? ", the cover" : ""}`)), Q("click", wn, (sr) => De(e(qe), sr)), y(hn, wn);
      }, rr = (hn) => {
        var wn = C0(), Fn = f(wn);
        a(Fn, () => e(ze), () => e(V)[e(qe)], () => !0), y(hn, wn);
      };
      X(cn, (hn) => {
        e(N) ? hn(Dn) : hn(rr, -1);
      });
    }
    var Gr = v(cn, 2);
    {
      var ia = (hn) => {
        var wn = I0();
        let Fn;
        var sr = f(wn);
        {
          var Xr = (ka) => {
            var w = L0(), E = f(w);
            Tl(E), y(ka, w);
          }, Us = (ka) => {
            var w = N0(), E = f(w);
            Tl(E), Q("click", w, () => d()("cover", e(ze))), y(ka, w);
          };
          X(sr, (ka) => {
            e(qe) === e(K) ? ka(Xr) : ka(Us, -1);
          });
        }
        var Sr = v(sr, 2);
        C(() => Fn = Ge(wn, 1, "tools svelte-5g1i2z", null, Fn, {
          small: e(V)[e(qe)].w < 264,
          tiny: e(V)[e(qe)].w < 130
        })), Q("click", Sr, () => d()("remove", e(ze))), y(hn, wn);
      };
      X(Gr, (hn) => {
        e(N) && u() && hn(ia);
      });
    }
    C(
      (hn, wn) => {
        Nt = Ge(St, 1, "frame svelte-5g1i2z", null, Nt, hn), qt = Wt(St, "", qt, wn);
      },
      [
        () => ({
          cover: e(qe) === e(K),
          large: e(qe) === e(H),
          top: e(ze).id === e(Ke),
          near: e(qe) === e(de) && e(ie).scale > 1,
          eased: e(qe) === e(de) && e(ot),
          held: e(qe) === e(de) && e(Te) !== null,
          flies: e(qe) === e(K) || l().has(e(ze).id) || e(Jt) && e(qe) === e(H)
        }),
        () => ({
          left: `${e(V)[e(qe)].x ?? ""}px`,
          top: `${e(V)[e(qe)].y ?? ""}px`,
          width: `${e(V)[e(qe)].w ?? ""}px`,
          height: `${e(V)[e(qe)].h ?? ""}px`,
          "--flight": $e(e(ze), e(V)[e(qe)], e(qe)),
          scale: e(qe) === e(de) && e(ie).scale > 1 ? e(ie).scale : null,
          translate: e(qe) === e(de) && e(ie).scale > 1 ? `${e(ie).x}px ${e(ie).y}px` : null
        })
      ]
    ), Ah(St, () => Xm, () => ({ duration: e(H) >= 0 || Re() ? 0 : 220 })), y(te, St);
  });
  var Kn = v(pn, 2);
  let Fe;
  var va = f(Kn);
  {
    var Dr = (te) => {
      var ze = F0(), qe = f(ze);
      C(() => L(qe, e(ee))), y(te, ze);
    };
    X(va, (te) => {
      e(N) && te(Dr);
    });
  }
  var Fr = v(va, 2), yr = f(Fr), oa = v(Fr, 2);
  {
    var jr = (te) => {
      var ze = j0(), qe = Je(ze);
      let St;
      var Nt = f(qe);
      Tl(Nt);
      var qt = v(Nt, 1, !0), cn = v(qe, 2), Dn = f(cn);
      C(() => {
        St = Ge(qe, 1, "crown svelte-5g1i2z", null, St, { on: e(H) === e(K) }), fe(qe, "aria-disabled", e(H) === e(K)), L(qt, e(H) === e(K) ? "Cover" : "Make cover"), L(Dn, e(j) ? "Take out" : "Take out of stack");
      }), Q("click", qe, () => e(H) !== e(K) && d()("cover", e(U))), Q("click", cn, () => d()("remove", e(U))), y(te, ze);
    }, xr = (te) => {
      var ze = B0(), qe = v(f(ze)), St = f(qe);
      C(
        (Nt) => {
          ze.disabled = !e(dt)?.day, L(St, Nt);
        },
        [() => e(dt)?.day ? _t(e(dt).count) : ""]
      ), Q("click", ze, () => c()(s())), y(te, ze);
    };
    X(oa, (te) => {
      e(H) >= 0 && u() ? te(jr) : c() && te(xr, 1);
    });
  }
  var nr = v(oa, 2);
  {
    var hs = (te) => {
      var ze = H0();
      C(() => fe(ze, "title", e(N) && e(H) < 0 ? "Show the cover in its folder" : null)), Q("click", ze, () => g()(e(U))), y(te, ze);
    };
    X(nr, (te) => {
      g() && !(e(j) && e(H) >= 0) && te(hs);
    });
  }
  var Br = v(nr, 2);
  {
    var Hr = (te) => {
      var ze = q0(), qe = f(ze);
      C(() => L(qe, S() ? "Put back" : "Take out")), Q("click", ze, () => k()(e(U))), y(te, ze);
    };
    X(Br, (te) => {
      k() && (!e(N) || e(H) >= 0) && te(Hr);
    });
  }
  var ar = v(Br, 2);
  {
    var qr = (te) => {
      var ze = Y0(), qe = f(ze);
      C(() => L(qe, e(N) ? "Reset stack" : "Put back in stack")), Q("click", ze, () => d()("reset")), y(te, ze);
    }, Ws = /* @__PURE__ */ W(() => e(H) < 0 && u() && (e(N) || f0(u())));
    X(ar, (te) => {
      e(Ws) && te(qr);
    });
  }
  Tn(Kn, (te) => An?.(te));
  var Yr = v(Kn, 2);
  l0(Yr, Bh(() => e(ye), {
    get shown() {
      return e(xn);
    },
    get corner() {
      return e(Xe);
    },
    get pinch() {
      return e(pe);
    }
  }));
  var qa = v(Yr, 2);
  let xa, Wr;
  var la = f(qa);
  Tn(la, (te) => An?.(te));
  var kr = v(qa, 2);
  let Ur, Kr;
  var Qt = f(kr);
  Tn(Qt, (te) => An?.(te));
  var Ca = v(kr, 2);
  let Jn;
  var Ya = f(Ca);
  Tn(Ya, (te) => An?.(te)), Un(Zt, (te) => _(q, te), () => e(q)), C(
    (te) => {
      Qn = Ge(Zt, 1, "glass pane svelte-5g1i2z", null, Qn, {
        resting: e(Ut),
        leaving: e(Jt),
        still: h(),
        fixing: m()
      }), fe(Zt, "aria-label", e(B)), $n = Wt(Zt, "", $n, {
        "--leave": "220ms",
        "touch-action": e(pe) > 1.01 ? "auto" : "none"
      }), sa = Ge(pn, 1, "frames svelte-5g1i2z", null, sa, { one: e(H) >= 0, moving: e(Ke) !== null }), tr = Wt(pn, "", tr, { inset: `${e(D) ?? ""}px ${e(O) ?? ""}px 84px` }), Fe = Ge(Kn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(j) }), L(yr, te), xa = Ge(qa, 1, "lane svelte-5g1i2z", null, xa, { narrow: e(j) }), Wr = Wt(qa, "", Wr, {
        width: "44px",
        left: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), fe(la, "title", `${e(H) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), fe(la, "aria-label", e(H) >= 0 ? "Previous in this stack" : "Previous"), la.disabled = e(H) >= 0 ? e(H) === 0 : !p(), Ur = Ge(kr, 1, "lane svelte-5g1i2z", null, Ur, { narrow: e(j) }), Kr = Wt(kr, "", Kr, {
        width: "44px",
        right: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), fe(Qt, "title", `${e(H) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), fe(Qt, "aria-label", e(H) >= 0 ? "Next in this stack" : "Next"), Qt.disabled = e(H) >= 0 ? e(H) === r().length - 1 : !x(), Jn = Wt(Ca, "", Jn, {
        width: "44px",
        right: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), fe(Ya, "title", e(H) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(dt)?.day ? gr(e(dt).day, e(j) ? "short" : "long") : ""
    ]
  ), Ct("wheel", Zt, Ue), Q("click", la, () => zn(-1)), Q("click", Qt, () => zn(1)), Q("click", Ya, fn), Nr(Zt, "clientWidth", (te) => _(z, te)), Nr(Zt, "clientHeight", (te) => _(I, te)), y(n, Zt), Dt();
}
jt(["click"]);
var K0 = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), G0 = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), X0 = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), V0 = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function J0(n, t) {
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
  var l = V0(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var p = K0(), x = f(p);
      C(() => L(x, e(s))), y(h, p);
    }, m = (h) => {
      var p = da(), x = Je(p);
      {
        var b = (k) => {
          var S = G0(), A = f(S);
          C(
            (z) => L(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, S);
        }, g = (k) => {
          var S = X0(), A = f(S), z = f(A), I = v(A, 2), T = f(I);
          C(
            (P) => {
              L(z, P), L(T, e(a).command);
            },
            [() => _t(e(a).worklist)]
          ), y(k, S);
        };
        X(x, (k) => {
          e(a).worklist === 0 ? k(b) : k(g, -1);
        });
      }
      y(h, p);
    };
    X(u, (h) => {
      e(s) ? h(d) : e(a) && h(m, 1);
    });
  }
  C(() => {
    i.disabled = e(r), L(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), Q("click", i, o), y(n, l), Dt();
}
jt(["click"]);
var Z0 = /* @__PURE__ */ M("<button> </button>"), Q0 = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), $0 = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), e_ = /* @__PURE__ */ Vn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), t_ = /* @__PURE__ */ Vn('<path d="m4 4 8 8M12 4l-8 8"></path>'), n_ = /* @__PURE__ */ Vn('<circle cx="8" cy="8"></circle>'), a_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), r_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), s_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), o_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function l_(n, t) {
  It(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(!1), o = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null);
  const c = /* @__PURE__ */ W(() => e(r)?.state === "running"), u = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((U) => U.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function m() {
    try {
      const U = await Kt.rebuildStatus();
      _(r, U, !0), _(o, null), U.state === "done" && U.started_at !== e(i) && (_(i, U.started_at, !0), t.oncomplete?.());
    } catch (U) {
      _(o, String(U), !0);
    }
  }
  bn(() => {
    m();
  }), Pt(() => {
    if (!e(c)) return;
    const U = setInterval(m, 700);
    return () => clearInterval(U);
  });
  async function h() {
    _(s, !0), _(o, null);
    try {
      _(r, await Kt.rebuild(), !0);
    } catch (U) {
      _(o, String(U), !0);
    }
  }
  var p = o_(), x = Je(p), b = f(x), g = f(b), k = v(b, 2);
  {
    var S = (U) => {
      var _e = Z0();
      let xe;
      var de = f(_e);
      C(() => {
        xe = Ge(_e, 1, "link svelte-1xjbga", null, xe, { bad: e(r).state === "failed" }), L(de, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), Q("click", _e, () => _(s, !0)), y(U, _e);
    };
    X(k, (U) => {
      e(r) && e(r).state !== "idle" && U(S);
    });
  }
  var A = v(x, 2), z = f(A), I = f(z), T = f(I), P = v(I, 2);
  {
    var j = (U) => {
      var _e = Q0(), xe = f(_e);
      C(() => L(xe, e(o))), y(U, _e);
    };
    X(P, (U) => {
      e(o) && U(j);
    });
  }
  var D = v(P, 2), O = f(D);
  {
    var N = (U) => {
      var _e = gn();
      C(() => L(_e, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(U, _e);
    }, B = (U) => {
      var _e = gn("The grid now matches your rules.");
      y(U, _e);
    }, K = (U) => {
      var _e = gn("This can take a few minutes. You can close this and it carries on.");
      y(U, _e);
    };
    X(O, (U) => {
      e(r)?.state === "failed" ? U(N) : e(r)?.state === "done" ? U(B, 1) : e(c) && U(K, 2);
    });
  }
  var q = v(D, 2);
  {
    var ne = (U) => {
      var _e = $0(), xe = f(_e);
      C(() => L(xe, e(r).error)), y(U, _e);
    };
    X(q, (U) => {
      e(r)?.state === "failed" && U(ne);
    });
  }
  var G = v(q, 2);
  Mt(G, 21, () => e(r)?.steps ?? [], Ia, (U, _e) => {
    var xe = r_(), de = f(xe), ie = f(de), pe = f(ie);
    {
      var Xe = (ct) => {
        var rt = e_();
        y(ct, rt);
      }, ge = (ct) => {
        var rt = t_();
        y(ct, rt);
      }, Te = (ct) => {
        var rt = n_();
        C(() => fe(rt, "r", e(_e).state === "running" ? 4 : 2)), y(ct, rt);
      };
      X(pe, (ct) => {
        e(_e).state === "done" ? ct(Xe) : e(_e).state === "failed" ? ct(ge, 1) : ct(Te, -1);
      });
    }
    var ce = v(de, 2), ye = f(ce), Ve = v(ye), it = f(Ve), Ee = v(ce, 2), Me = f(Ee), Ue = v(Ee, 2);
    {
      var Ye = (ct) => {
        var rt = a_(), Tt = v(f(rt), 2), Ie = f(Tt);
        C(
          (Qe) => {
            rt.open = e(_e).state === "failed", L(Ie, Qe);
          },
          [() => e(_e).log.join(`
`)]
        ), y(ct, rt);
      };
      X(Ue, (ct) => {
        e(_e).log.length && ct(Ye);
      });
    }
    C(() => {
      Ge(xe, 1, ol(e(_e).state), "svelte-1xjbga"), L(ye, a[e(_e).name] ?? e(_e).name), L(it, `, ${e(_e).state ?? ""}`), L(Me, e(_e).seconds === null ? "" : e(_e).seconds + " s");
    }), y(U, xe);
  });
  var $ = v(G, 2);
  {
    var le = (U) => {
      var _e = s_(), xe = v(f(_e), 6), de = f(xe);
      C(() => L(de, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(U, _e);
    };
    X($, (U) => {
      e(u) && U(le);
    });
  }
  var Se = v($, 2), H = f(Se), V = f(H), ee = v(H, 2);
  ui(ee), Un(A, (U) => _(l, U), () => e(l)), C(() => {
    b.disabled = e(c), L(g, e(c) ? "Applying…" : "Apply to grid"), L(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(V, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), Q("click", b, h), Ct("close", A, () => _(s, !1)), Q("click", A, (U) => U.target === e(l) && _(s, !1)), Q("click", ee, () => _(s, !1)), y(n, p), Dt();
}
jt(["click"]);
var i_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Oc = /* @__PURE__ */ M("<option> </option>"), c_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), u_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function d_(n, t) {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), m = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), p = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(p) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, I = Zn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const T = `${_t(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${I})`;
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
  var g = da(), k = Je(g);
  {
    var S = (z) => {
      var I = i_(), T = f(I), P = f(T), j = v(T, 2);
      C((D) => L(P, `Showing ${D ?? ""}.`), [() => Vo(a()).toLowerCase()]), Q("click", j, function(...D) {
        t.onclear?.apply(this, D);
      }), y(z, I);
    }, A = (z) => {
      var I = u_(), T = f(I), P = f(T), j = f(P);
      j.value = j.__value = "exclude";
      var D = v(j);
      D.value = D.__value = "include";
      var O;
      Eo(P);
      var N = v(P, 2);
      Mt(N, 21, () => l, Ia, (ge, Te) => {
        var ce = Oc(), ye = f(ce), Ve = {};
        C(() => {
          L(ye, c[e(Te)]), Ve !== (Ve = e(Te)) && (ce.value = (ce.__value = e(Te)) ?? "");
        }), y(ge, ce);
      });
      var B;
      Eo(N);
      var K = v(N, 2);
      Mt(K, 21, () => e(m), Ia, (ge, Te) => {
        var ce = Oc(), ye = f(ce), Ve = {};
        C(() => {
          L(ye, u[e(Te)]), Ve !== (Ve = e(Te)) && (ce.value = (ce.__value = e(Te)) ?? "");
        }), y(ge, ce);
      });
      var q;
      Eo(K);
      var ne = v(K, 2);
      {
        var G = (ge) => {
          var Te = c_();
          C(() => fr(Te, a().value ?? "")), Q("input", Te, (ce) => b("value", ce.currentTarget.value)), y(ge, Te);
        };
        X(ne, (ge) => {
          e(h) && ge(G);
        });
      }
      var $ = v(ne, 2), le = f($);
      le.value = le.__value = "end";
      var Se = v(le);
      Se.value = Se.__value = "0";
      var H;
      Eo($);
      var V = v(T, 2), ee = f(V), U = f(ee), _e = f(U), xe = v(U, 2), de = f(xe), ie = v(ee, 2), pe = f(ie), Xe = v(ie, 2);
      C(
        (ge, Te, ce) => {
          O !== (O = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", ao(P, a().decision ?? "exclude")), B !== (B = a().column) && (N.value = (N.__value = a().column) ?? "", ao(N, a().column)), q !== (q = a().op) && (K.value = (K.__value = a().op) ?? "", ao(K, a().op)), H !== (H = ge) && ($.value = ($.__value = ge) ?? "", ao($, ge)), L(_e, e(x)), fe(xe, "title", Te), L(de, ce), ie.disabled = r(), L(pe, r() ? "Saving…" : e(p) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => lp(a()),
          () => Vo(a())
        ]
      ), Q("change", P, (ge) => b("decision", ge.currentTarget.value)), Q("change", N, (ge) => b("column", ge.currentTarget.value)), Q("change", K, (ge) => b("op", ge.currentTarget.value)), Q("change", $, (ge) => b("at", ge.currentTarget.value)), Q("click", ie, function(...ge) {
        t.onconfirm?.apply(this, ge);
      }), Q("click", Xe, function(...ge) {
        t.onclear?.apply(this, ge);
      }), y(z, I);
    };
    X(k, (z) => {
      a() && t.screen.rule === !1 ? z(S) : a() && z(A, 1);
    });
  }
  y(n, g), Dt();
}
jt(["click", "change", "input"]);
var f_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), h_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), v_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), g_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function p_(n, t) {
  It(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = g_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var g = f_(), k = f(g);
      C(() => L(k, a().length)), y(b, g);
    };
    X(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), m = v(u, 2), h = f(m);
  Mt(h, 19, a, (b) => b.id, (b, g, k) => {
    var S = h_(), A = f(S), z = f(A), I = v(A, 2), T = f(I), P = v(I, 2);
    let j;
    var D = f(P), O = v(P, 2), N = f(O), B = v(O, 2), K = f(B), q = v(K, 2), ne = v(q, 2);
    C(
      (G, $, le) => {
        L(z, e(k) + 1), fe(I, "title", e(g).predicate), L(T, G), j = Ge(P, 1, "dec svelte-aof9c2", null, j, { exclude: e(g).decision === "exclude" }), L(D, e(g).decision === "exclude" ? "Exclude" : "Keep"), L(N, `${$ ?? ""} files · ${le ?? ""}`), K.disabled = s() || e(k) === 0, fe(K, "aria-label", `Move rule ${e(k) + 1} up`), q.disabled = s() || e(k) === a().length - 1, fe(q, "aria-label", `Move rule ${e(k) + 1} down`), ne.disabled = s(), fe(ne, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => Vo(e(g).term),
        () => _t(e(g).paths),
        () => Zn(e(g).bytes)
      ]
    ), Q("click", K, () => t.onmove(e(g), e(k) - 1)), Q("click", q, () => t.onmove(e(g), e(k) + 1)), Q("click", ne, () => t.ondelete(e(g))), y(b, S);
  });
  var p = v(h, 2);
  {
    var x = (b) => {
      var g = v_(), k = v(f(g), 6), S = f(k);
      C((A, z) => L(S, `${A ?? ""} files · ${z ?? ""}`), [
        () => _t(r().paths),
        () => Zn(r().bytes)
      ]), y(b, g);
    };
    X(p, (b) => {
      r() && b(x);
    });
  }
  C(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Dt();
}
jt(["click"]);
function Qo(n) {
  return n.k ?? n.s;
}
function bs(n) {
  const t = n.m ?? [n];
  return {
    key: Qo(n),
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
function Cc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Al(n, t, a) {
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
  return `stack=${Bd(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Bd(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function y_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return w_(n) + `
` + a;
}
function x_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Yn(n[u.from]) !== Yn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, m, h, p = null, x = !1, b = Ys) {
      (!(d === r && m === s && p === o && x === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = m, o = p, l = x, i = b), n = u, !(r <= 0) && (a = Do(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Gn(t, u, u);
      if (!d) return;
      const m = t[d[0]];
      return c(m) ? null : Ir(n, m.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[Hd(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Gn(t, u, u);
      if (!d) return -1;
      const m = t[d[0]];
      return (m.top < u ? t[d[0] + 1] ?? m : m).from;
    },
    step: (u, d, m, h) => k_({ rows: t, items: n, width: r, look: s }, u, d, m, h)
  };
}
function Hd(n, t) {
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
  const d = Hd(n, s);
  let m;
  if (o === "ArrowUp") m = d - 1;
  else if (o === "ArrowDown") m = d + 1;
  else if (o === "PageUp") m = Math.min(d - 1, g(n[d].top - l));
  else if (o === "PageDown") m = Math.max(d + 1, g(n[d].top + l));
  else return null;
  const h = pr(n[d], t, a, r)[s - n[d].from], p = i ?? h.x + h.w / 2;
  if (m < 0 || m >= n.length) return { at: s, goal: p };
  const x = (k) => Math.max(k.x - p, p - k.x - k.w, 0);
  return { at: pr(n[m], t, a, r).reduce(
    (k, S) => x(S) < x(k) ? S : k
  ).index, goal: p };
  function g(k) {
    return Gn(n, k, k)[0];
  }
}
function S_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: g }, k) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: g, end: Math.max(g, Math.min(t, n[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const m = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const g = { year: b.year, y: p, tall: u + (b === m ? 12 * c : 0), slots: Array(12).fill(null) }, k = b === m ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const A = Number(S.day.slice(5, 7)) - 1, z = l ? 11 - A : A;
      g.slots[z] = { ...S, y: p + c + z * k, tall: k };
    }
    return p += g.tall, g;
  }), pitch: c, named: d, newest: l };
}
function Rl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var M_ = /* @__PURE__ */ M("<b> </b>"), E_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), T_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function A_(n, t) {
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
  ), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Z(
    null
    // the year that is open
  );
  const m = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ W(() => S_(a(), e(m), e(l), e(d))), p = /* @__PURE__ */ W(() => e(h).rungs), x = /* @__PURE__ */ W(() => e(i) === null || !e(p).length ? null : Rl(e(h), e(i))), b = /* @__PURE__ */ W(() => {
    const N = Array.from({ length: 12 }, (B, K) => sv(`2001-${String(K + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? N.reverse() : N;
  });
  Pt(() => {
    const N = e(o)?.slice(0, 4);
    if (e(c) || !N) return;
    const B = setTimeout(() => _(d, N, !0), s);
    return () => clearTimeout(B);
  });
  let g = null;
  Pt(() => {
    r() || !a().length || (g = null, _n(S));
  });
  function k({ day: N, top: B }) {
    window.scrollTo(0, B), g = { day: N, y: window.scrollY }, S();
  }
  function S() {
    g?.y !== window.scrollY && (g = null);
    const N = g ? g.day : t.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== e(o)?.slice(0, 7) && _(o, N, !0), e(o) && _(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const A = (N) => Math.max(0, Math.min(e(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function z(N) {
    N.button !== 0 || !e(p).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), _(c, !0), _(i, A(N), !0), k(Rl(e(h), e(i))));
  }
  function I(N) {
    const B = e(i);
    _(i, A(N), !0), e(c) && e(i) !== B && k(Rl(e(h), e(i)));
  }
  function T(N) {
    _(c, !1), _(i, null), N.pointerType !== "mouse" && _(u, !1);
  }
  function P() {
    e(c) || (_(u, !1), _(i, null));
  }
  var j = T_();
  let D, O;
  Mt(j, 21, () => a().length > 1 ? e(p) : [], (N) => N.year, (N, B) => {
    const K = /* @__PURE__ */ W(() => e(o)?.startsWith(e(B).year));
    var q = E_();
    let ne, G;
    var $ = f(q);
    let le;
    var Se = f($), H = v($, 2);
    Mt(H, 17, () => e(B).slots, Ia, (V, ee, U) => {
      var _e = M_();
      let xe;
      Wt(_e, "", {}, { "--slot": U + 1 });
      var de = f(_e);
      C(
        (ie) => {
          xe = Ge(_e, 1, "svelte-13u5rpl", null, xe, ie), L(de, e(ee) ? e(b)[U] : "");
        },
        [
          () => ({
            none: !e(ee),
            here: e(K) && e(ee)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ee) && e(ee).day === e(x)?.day
          })
        ]
      ), y(V, _e);
    }), C(
      (V, ee) => {
        ne = Ge(q, 1, "rung svelte-13u5rpl", null, ne, { open: e(h).named && e(B).year === e(d) }), G = Wt(q, "", G, { "--y": `${e(B).y ?? ""}px` }), le = Ge($, 1, "svelte-13u5rpl", null, le, V), L(Se, ee);
      },
      [
        () => ({
          here: e(K),
          aim: e(x)?.day.startsWith(e(B).year)
        }),
        () => e(B).year.slice(2)
      ]
    ), y(N, q);
  }), C(() => {
    D = Ge(j, 1, "edge svelte-13u5rpl", null, D, { using: e(u) }), fe(j, "hidden", r()), O = Wt(j, "", O, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ct("pointerenter", j, () => _(u, !0)), Q("pointerdown", j, z), Q("pointermove", j, I), Q("pointerup", j, T), Ct("pointercancel", j, T), Ct("pointerleave", j, P), Nr(j, "clientHeight", (N) => _(l, N)), y(n, j), Dt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const as = 640, R_ = as * as / 2, ir = 32, Lc = 24, Nc = 8, P_ = 3, z_ = 15e3, O_ = 2, C_ = 4, L_ = 80;
function N_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let m = [], h = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), b = 0, g = 0, k = 0, S = 0, A = !1, z = !1;
  function I(B) {
    if (!z) {
      m = B.slice(0, ir * (A ? s.length : Lc)), h = new Set(m);
      for (let K = m.length - 1; K >= 0; K--) {
        const q = o.get(m[K]);
        q !== void 0 && (o.delete(m[K]), o.set(m[K], q));
      }
      T();
    }
  }
  function T() {
    const B = performance.now();
    for (; !z && k < P_ && u.length < Nc * 2; ) {
      const K = [];
      for (const q of m)
        if (!(o.has(q) || i.has(q) || B - (c.get(q) ?? -1 / 0) < z_) && K.push(q) === Nc)
          break;
      if (!K.length) return;
      for (const q of K) i.add(q);
      P(K);
    }
  }
  async function P(B) {
    k++;
    try {
      const K = await fetch("/g?l=" + B.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const q = new Uint8Array(await K.arrayBuffer());
      let ne = B.length;
      B.forEach((G, $) => {
        if (q[$] !== 1) {
          c.set(G, performance.now()), i.delete(G);
          return;
        }
        u.push({ hash: G, data: q.subarray(ne, ne += R_) });
      });
    } catch {
      for (const K of B)
        c.set(K, performance.now()), i.delete(K);
    }
    k--, !z && (u.length && !S && (S = requestAnimationFrame(O)), T());
  }
  function j() {
    for (; !A; ) D();
    if (l.length) return l.pop();
    for (const [B, K] of o)
      if (!(h.has(B) || p.has(B)))
        return o.delete(B), K;
    return null;
  }
  function D() {
    const B = n.createTexture();
    if (n.bindTexture(r, B), n.texStorage3D(r, 1, t, as, as, ir), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(B), A = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const K = s.push(B) * ir - ir;
    for (let q = ir - 1; q >= 0; q--) l.push(K + q);
    A = s.length === Lc;
  }
  function O() {
    if (S = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const B = performance.now() + 2;
    for (; u.length && d.length < C_ && performance.now() < B; ) {
      for (let K = 0; K < O_ && u.length; ) {
        const { hash: q, data: ne } = u.shift();
        if (i.delete(q), !h.has(q)) continue;
        const G = j();
        if (G === null) {
          c.set(q, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(G / ir)]), n.compressedTexSubImage3D(r, 0, 0, 0, G % ir, as, as, 1, t, ne), o.set(q, G), x.add(q), K++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(O)), x.size && !g && (g = setTimeout(N, Math.max(0, b + L_ - performance.now()))), T();
  }
  function N() {
    g = 0, b = performance.now();
    const B = x;
    x = /* @__PURE__ */ new Set(), a(B);
  }
  return {
    SIDE: as,
    want: I,
    /** Where a photograph's is, or null. */
    find(B) {
      const K = o.get(B);
      return K === void 0 ? null : { texture: s[Math.floor(K / ir)], layer: K % ir };
    },
    /** These stay where they are until something else is pinned. */
    pin(B) {
      p = B;
    },
    stop() {
      z = !0, cancelAnimationFrame(S), clearTimeout(g), u.length = 0, o.clear();
    }
  };
}
const Tr = 256, Ic = Tr * Tr / 2, I_ = 0.9, ws = 256, D_ = 128, F_ = 64, Dc = 2, j_ = 2, B_ = 5e3, H_ = 8, q_ = 16, Y_ = 4, W_ = 5, Fc = 1, jc = [4, 4, 4, 4, 3, 2], Pl = 21, Fi = {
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
function ai(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Bc(n, t, { x: a, y: r, w: s, h: o }) {
  return Ci(n, t, s, o).map(({ rest: l }) => {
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
const ri = (n) => n > Tr * I_;
function X_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Fc) : t * Fc;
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
function J_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? V_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), h = [];
  let p = 0, x = !1, b = !1;
  r.useProgram(o);
  const g = (Ie) => r.getUniformLocation(o, Ie), k = g("size"), S = g("from"), A = g("to"), z = g("turn"), I = g("spread"), T = g("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ie of jc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const j = N_(r, l, (Ie) => {
    for (const Qe of Ie) pe.has(Qe) && (ge = !0);
    ge && t.arrived();
  }), D = [];
  let O = 0, N = !1, B = 0, K = 0;
  function q() {
    for (; !b && !x && !N && O < Dc && O + D.length < Dc + j_; ) {
      const Ie = t.next(F_);
      if (!Ie.length) break;
      for (const Qe of Ie) d.add(Qe);
      G(Ie);
    }
    b || O || D.length || (m.size && !x && !K && B < H_ && (K = setTimeout(ne, B_ * 2 ** Math.min(B++, 4))), t.idle());
  }
  function ne() {
    clearTimeout(K), K = 0, N = !1;
    for (const Ie of m) d.delete(Ie);
    m.clear(), q();
  }
  async function G(Ie) {
    O++;
    try {
      const Qe = await fetch("/g?s=" + Ie.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const he = new Uint8Array(await Qe.arrayBuffer()), be = Ie.filter((Ae, Be) => he[Be] === 1);
      be.length && (D.push({ hashes: be, data: he.subarray(Ie.length) }), B = 0), Ie.forEach((Ae, Be) => he[Be] === 1 || m.add(Ae));
    } catch {
      for (const Qe of Ie) m.add(Qe);
      N = !0;
    }
    O--, !b && (D.length && Se(), q());
  }
  const $ = [];
  let le = 0;
  function Se() {
    !le && !b && (le = requestAnimationFrame(H));
  }
  function H() {
    if (le = 0, b) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ie = performance.now() + 2;
    let Qe = !1;
    for (; D.length && !x && $.length < Y_ && performance.now() < Ie; ) {
      const he = D[0], be = p % ws;
      if (be === 0 && !V()) break;
      const Ae = Math.min(q_, he.hashes.length, ws - be);
      r.bindTexture(i, h[Math.floor(p / ws)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        be,
        Tr,
        Tr,
        Ae,
        l,
        he.data.subarray(0, Ae * Ic)
      );
      for (const Be of he.hashes.splice(0, Ae))
        u.set(Be, p++), ie.has(Be) && (ge = !0);
      he.data = he.data.subarray(Ae * Ic), he.hashes.length || D.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    x && (D.length = 0), Qe && t.arrived(), D.length && Se(), q();
  }
  function V() {
    if (h.length >= D_)
      return x = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Tr, Tr, ws), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ee = 0, U = 0, _e = 0, xe = 0, de = !0;
  const ie = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set();
  let Xe = /* @__PURE__ */ new Set(), ge = !1, Te = "";
  function ce() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === Te && !de) return !1;
    Te = Ie;
    const { rim: Qe, ink: he, drops: be, shine: Ae, dim: Be } = Fi[Te];
    return r.uniform1f(g("px"), xe), r.uniform4fv(g("rim"), Qe), r.uniform3fv(g("shadow"), he), r.uniform3fv(g("drops"), be), r.uniform1f(g("shine"), Ae), r.uniform1f(g("dim"), Be), !0;
  }
  function ye(Ie, Qe, he) {
    Qe === U && Ie === _e && he === xe || (U = Qe, _e = Ie, xe = he, a.width = Math.round(Ie * he), a.height = Math.round(Qe * he), a.style.width = Ie + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), de = !0);
  }
  function Ve({ rows: Ie, items: Qe, width: he, look: be, top: Ae, upward: Be, vh: nt, whole: ot, between: xt }) {
    if (b || he <= 0) return;
    const re = window.devicePixelRatio || 1, oe = Math.min(nt * W_, Math.ceil(ot), Math.floor(c / re));
    if (a.hidden = oe <= 0, a.hidden) return;
    ye(he, oe, re), ce() && (de = !0);
    const Ce = X_(Ae, nt, U, ot, Be), De = Ae - ee < nt * (Be ? 2 : 0.25) && ee > 0 || ee + U - Ae - nt < nt * (Be ? 0.25 : 2) && ee + U < ot;
    if (!de && (!De || Ce === ee)) return;
    de = !1, ee = Ce, a.style.transform = "translateY(" + ee + "px)";
    const gt = [], yt = xt(ee, ee + U);
    for (let Oe = yt ? yt[0] : 0; yt && Oe <= yt[1]; Oe++) {
      const { top: ut, height: pt } = Ie[Oe];
      for (const { index: kt, x: mt, w: J, dy: we } of pr(Ie[Oe], Qe, he, be)) {
        const je = { x: mt, y: ut + we, w: J, h: pt - we };
        gt.push({ index: kt, a: je, b: je, fade: 0 });
      }
    }
    const He = it(gt, Qe, be, ee, ee);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Ee(He);
  }
  function it(Ie, Qe, he, be, Ae) {
    const Be = xe;
    ie.clear(), pe.clear(), Xe = /* @__PURE__ */ new Set(), ge = !1;
    const nt = [[], []];
    let ot = 0;
    const xt = (De, gt, yt, He, Oe, ut, pt) => {
      let kt = u.get(De.s);
      kt === void 0 && (ie.add(De.s), kt = u.get(gt.s), De = gt);
      let mt = kt === void 0 ? null : h[Math.floor(kt / ws)], J = kt === void 0 ? -1 : kt % ws;
      const we = ri(Math.max(He.w, He.h, Oe.w, Oe.h) * Be);
      if (ut <= 0 && (we || kt === void 0)) {
        const Le = j.find(De.s);
        Le && ({ texture: mt, layer: J } = Le), we && (Le ? Xe : pe).add(De.s);
      }
      const [je, $e] = ai(De, He.w, He.h), [bt, wt] = He === Oe ? [je, $e] : ai(De, Oe.w, Oe.h), dt = nt[pt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let At = dt.get(mt);
      At || dt.set(mt, At = []), At.push(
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
        J,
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
        ie.add(Oe.s);
        continue;
      }
      const pt = so(he, Oe);
      if (xt(Oe, Oe, ut, gt, yt, pt.length ? 0 : -1, He), !pt.length) continue;
      const kt = Bc(he, pt.length, gt), mt = gt === yt ? kt : Bc(he, pt.length, yt);
      pt.forEach((J, we) => xt(J, Oe, ut, kt[we], mt[we], we + 1, He));
    }
    for (const De of nt) De.reverse();
    const re = new Float32Array(ot * Pl);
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
  function Ee({ passes: Ie }) {
    let Qe = 0;
    for (const he of Ie)
      for (const be of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, U_ * xe), Me(Qe, be.reduce((Ae, { floats: Be }) => Ae + Be, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Ae, floats: Be } of be)
          r.bindTexture(i, Ae), r.uniform1f(T, h.includes(Ae) ? Tr : j.SIDE), Me(Qe, Be), Qe += Be;
      }
  }
  function Me(Ie, Qe) {
    let he = Ie * 4;
    jc.forEach((be, Ae) => {
      r.vertexAttribPointer(Ae, be, r.FLOAT, !1, Pl * 4, he), he += be * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Pl);
  }
  const Ue = r.createBuffer();
  let Ye = null;
  function ct(Ie, Qe, he, { width: be, top: Ae, vh: Be }) {
    if (b) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, ye(be, Math.max(U, Be), nt), (Ae < ee || Ae + Be > ee + U) && (ee = Ae < ee ? Ae : Ae + Be - U, a.style.transform = "translateY(" + ee + "px)"), ce(), de = !0, r.bindBuffer(r.ARRAY_BUFFER, Ue), (Ye?.near !== Ie.near || ge) && (Ye = { near: Ie.near, set: it(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ye.set.data, r.STATIC_DRAW), j.pin(Xe)), r.uniform1f(S, (Qe[0] + Ae - ee) * nt), r.uniform1f(A, (Qe[1] + Ae - ee) * nt), r.uniform1f(z, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ee + U - Ae - Be) * nt), a.width, Math.ceil(Be * nt) + 1), Ee(Ye.set), r.disable(r.SCISSOR_TEST);
  }
  function rt() {
    Ye = null, j.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(z, 0), de = !0;
  }
  function Tt() {
    b = !0, clearTimeout(K), cancelAnimationFrame(le), D.length = 0, u.clear(), j.stop(), a.remove();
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
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Xe.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      B = 0, N ? ne() : q();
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
const On = 8, $r = 18, Er = 5, $o = 24, Z_ = 3, Q_ = 380, Hc = 50, $_ = 16, qd = (n, t, a) => n + (t - n) * a;
function zl(n, t, a, r, s = () => 0) {
  return Ci(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = qd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const zs = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, qc = /* @__PURE__ */ new Map();
function eb(n, t) {
  const a = `${n} ${t}`;
  let r = qc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Fi[n];
  r = document.createElement("canvas"), r.width = Math.round(($o * 2 + 1) * t), r.height = Math.round((On * 2 + $r + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(On - u, On - u, $o * 2 + 1 - (On - u) * 2, 200, Er + u);
  };
  c(0), i.fillStyle = zs(o);
  for (const [u, d, m] of [l.slice(3), l.slice(0, 3)])
    m && (i.shadowColor = zs(o, m), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = zs(s, s[3]), i.fill(), qc.set(a, r), r;
}
function tb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let h = 0;
  function p(T) {
    T && u.add(T), h ||= requestAnimationFrame((P) => {
      h = 0;
      for (const O of d) O.draw(P);
      const j = performance.now() + Z_, D = [...u].map((O) => ({ one: O, near: a(O.el) }));
      D.sort((O, N) => Number(N.near) - Number(O.near));
      for (const { one: O, near: N } of D) {
        if (!N && performance.now() > j) break;
        u.delete(O), O.draw(P);
      }
      (u.size || d.size) && p();
    });
  }
  function x(T, P) {
    s.set(T, P), s.size > r && s.delete(s.keys().next().value);
  }
  function b(T) {
    const P = o.get(T);
    o.delete(T);
    for (const j of P ?? []) j.came(T);
  }
  function g() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [P, j] of T)
        j ? x(P, j) : o.has(P) && k(P), s.has(P) && b(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        k(T), s.has(T) && b(T);
    }, i;
  }
  function k(T) {
    if (l.has(T)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = n(T), P.complete && P.naturalWidth) {
      x(T, P);
      return;
    }
    l.set(T, P);
    const j = (D) => {
      l.get(T) === P && (l.delete(T), D && x(T, P), b(T));
    };
    P.decode().then(() => j(!0), () => j(!1));
  }
  function S(T) {
    const P = s.get(T);
    return P ? (s.delete(T), s.set(T, P), !0) : !1;
  }
  function A(T, P, j = null) {
    let D = T.filter((N) => !S(N));
    const O = D.length && j ? g() : null;
    O || D.forEach(k), D = D.filter((N) => !s.has(N));
    for (const N of D)
      o.has(N) || o.set(N, /* @__PURE__ */ new Set()), o.get(N).add(P);
    return O && O.postMessage({ need: D, list: j() }), D;
  }
  function z(T, P) {
    const j = o.get(T);
    j?.delete(P), !(!j || j.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function I() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const P = T.getContext("2d", { willReadFrequently: !0 }), j = /* @__PURE__ */ new Set();
    let D = null, O = !1, N = 0, B = 0, K = [], q = [];
    const ne = { el: T, came: G, draw: $ };
    function G(H) {
      j.delete(H), j.size || p(ne);
    }
    function $(H, V = !1) {
      if (!D) return;
      const { frames: ee, w: U, h: _e, look: xe, tint: de } = D;
      let ie = !1;
      q = ee.map((Me, Ue) => {
        const Ye = Math.min(1, Math.max(0, (H - B - Hc - (Ue + 1) * $_) / Q_));
        return ie ||= Ye < 1 && K[Ue] !== N, qd(K[Ue] ?? 0, N, 1 - (1 - Ye) ** 3);
      }), ie ? d.add(ne) : d.delete(ne);
      const pe = window.devicePixelRatio || 1, Xe = zl(xe, ee.length, U, _e, () => 1), ge = Math.ceil(On - Xe[Xe.length - 1].y), Te = Math.round((U + On * 2) * pe), ce = Math.round((ge + $r) * pe);
      (T.width !== Te || T.height !== ce) && (T.width = Te, T.height = ce, T.style.width = U + On * 2 + "px", T.style.height = ge + $r + "px", T.style.top = -ge + "px", T.style.left = -On + "px");
      const ye = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = O ? getComputedStyle(T).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, Te, ce), P.setTransform(pe, 0, 0, pe, On * pe, ge * pe);
      const it = zl(xe, ee.length, U, _e, (Me) => q[Me]);
      for (let Me = it.length - 1; Me >= 0; Me--)
        le(it[Me], ee[Me], de, Me + 1, ye, pe, Ve, V);
      if (V) return;
      const Ee = P.createLinearGradient(0, Er - 1, 0, $r);
      Ee.addColorStop(0, "rgb(0 0 0 / 0)"), Ee.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = Ee, P.fillRect(-On, Er - 1, U + On * 2, $r), P.globalCompositeOperation = "source-over";
    }
    function le({ x: H, y: V, w: ee, h: U }, _e, xe, de, ie, pe, Xe, ge) {
      const { shine: Te, dim: ce, rim: ye } = Fi[ie];
      if (ge) {
        const ct = (rt, Tt) => {
          P.beginPath(), P.roundRect(H - rt, V - rt, ee + rt * 2, $r - V + Er * 2, Er + rt), P.fillStyle = Tt, P.fill();
        };
        ct(1, zs(ye, ye[3])), ct(0, zs(xe.map((rt) => rt * (1 - ce * de))));
        return;
      }
      const Ve = eb(ie, pe), it = Math.min($o, ee / 2 + On) * pe, Ee = Math.min(U, $r - V), Me = (ct, rt, Tt, Ie, Qe) => P.drawImage(Ve, ct, 0, rt, Qe * pe, Tt, V - On, Ie, Qe);
      Me(0, it, H - On, it / pe, On + Ee), Me($o * pe, pe, H - On + it / pe, ee + On * 2 - it * 2 / pe, On + 1), Me(Ve.width - it, it, H + ee + On - it / pe, it / pe, On + Ee);
      const Ue = (ct = 0) => P.roundRect(H, V + ct, ee, Ee + Er, [Er, Er, 0, 0]);
      P.save(), P.beginPath(), Ue(), P.fillStyle = zs(xe), P.fill(), P.clip();
      const Ye = s.get(_e.s);
      if (Ye) {
        const [ct, rt] = ai({ w: Ye.width, h: Ye.height }, ee, U), [Tt, Ie] = [Ye.width * ct, Ye.height * rt], [Qe, he] = [(Ye.width - Tt) / 2, (Ye.height - Ie) / 2];
        P.drawImage(Ye, Qe, he, Tt, Ie * Ee / U, H, V, ee, Ee);
      }
      P.globalAlpha = Xe ? 0.5 : ce * de, P.fillStyle = Xe || "#000", P.fillRect(H, V, ee, Ee), Te && (P.beginPath(), Ue(), Ue(1), P.globalAlpha = Te, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function Se() {
      for (const H of j) z(H, ne);
      j.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(H, V, ee, U, _e, xe = null) {
        Se(), D = { frames: H, w: V, h: ee, look: U, tint: _e ?? [0.12, 0.12, 0.14] }, T.hidden = !1, m.add(ne), [N, B, K] = [0, 0, H.map(() => 0)];
        for (const de of A(H.map(({ s: ie }) => ie), ne, xe)) j.add(de);
        $(performance.now(), j.size > 0);
      },
      /** The cover is another size. */
      resize(H, V) {
        D && (Object.assign(D, { w: H, h: V }), $(performance.now()));
      },
      hide() {
        D && (Se(), D = null, O = !1, T.hidden = !0, m.delete(ne), u.delete(ne), d.delete(ne));
      },
      /** Pointed at, or not any more. */
      open(H) {
        !D || N === Number(H) || ([K, N, B] = [q, Number(H), performance.now()], H || (B -= Hc), d.add(ne), p(ne));
      },
      /** Selected, or not any more. */
      wash(H) {
        O !== H && (O = H, D && p(ne));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!D) return /* @__PURE__ */ new Map();
        const H = zl(D.look, D.frames.length, D.w, D.h, (V) => q[V]);
        return new Map(D.frames.map(({ id: V }, ee) => [V, H[ee]]));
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
      const D = T.flatMap((O) => O.close ? O.list : []).slice(0, r / 2).reverse().filter((O) => !S(O)).reverse();
      g()?.postMessage({ lists: T.map(({ list: O }) => O), needs: D, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((P) => {
        const j = /* @__PURE__ */ new Set(), D = {
          came(O) {
            j.delete(O), j.size || P();
          }
        };
        for (const O of A(T, D)) j.add(O);
        j.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of m) p(T);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const nb = 1.35, ab = 1.55, rb = 1.1, sb = 25, ob = 15;
function lb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? sb : ob, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, m = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(m) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: m };
}
function Yc(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Li.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? ab : nb));
  return a ? l.find((i) => s(a(i), a(n)) >= rb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Wc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function ib(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function cb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function ub(n, t, a, r) {
  const s = (b, g) => {
    const k = b.rows[g];
    return pr(k, b.items, b.width, b.look).map(({ index: S, x: A, w: z, dy: I }) => ({
      index: S,
      x: A,
      y: k.top + I,
      w: z,
      h: k.height - I,
      top: k.top
    }));
  }, o = Gn(n.rows, ...a), l = Gn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = fb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), m = [], h = ({ x: b, w: g }) => b + g <= 0 || b >= n.width, p = (b, [g, k]) => b.top + b.height >= g && b.top <= k;
  for (const [b, g] of u) {
    if (!p(n.rows[b], a) && !p(t.rows[g], r)) continue;
    const k = s(n, b), S = s(t, g), A = Math.max(k[0].index, S[0].index), z = Math.min(k[k.length - 1].index, S[S.length - 1].index), I = (T, P) => T[P - T[0].index];
    for (const T of k) {
      const { index: P } = T, j = P >= A && P <= z, D = P < A ? A : z, O = j ? I(S, P) : Uc(T, I(k, D), I(S, D));
      m.push({ index: P, a: T, b: O, only: j ? 0 : -1, fade: j || h(O) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: P } = T;
      if (P >= A && P <= z) continue;
      const j = P < A ? A : z, D = Uc(T, I(S, j), I(k, j));
      m.push({ index: P, a: D, b: T, only: 1, fade: h(D) ? 0 : 1 });
    }
  }
  const x = (b, g, k, S, A) => {
    const [z, I] = el(b.rows, i, c);
    for (let T = z; T <= I; T++) {
      if (S.has(T) || !p(b.rows[T], k)) continue;
      const P = hb(b, g, S, T);
      for (const j of s(b, T)) {
        const D = P(j);
        m.push({ index: j.index, a: A < 0 ? j : D, b: A < 0 ? D : j, only: A, fade: A });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), m;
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
function db(n, t, a) {
  let [r] = el(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function fb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = el(n, a, r), [c, u] = el(t, a, r), d = [];
  for (let p = l, x = c; p <= i && x <= u; ) {
    const b = Math.min(n[p].to, t[x].to) - Math.max(n[p].from, t[x].from), g = Math.abs(n[p].top + n[p].height / 2 - s);
    b > 0 && d.push({ i: p, j: x, worth: b / (1 + 2 * g / o) }), n[p].to < t[x].to ? p++ : x++;
  }
  d.sort((p, x) => x.worth - p.worth);
  const m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: p, j: x } of d)
    m.has(p) || h.has(x) || (m.set(p, x), h.set(x, p));
  return { ofA: m, ofB: h };
}
function Uc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function hb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let p = r + h; n.rows[p] && Math.abs(p - r) < 12; p += h)
      if (a.has(p)) return { here: o(n.rows[p]), there: o(t.rows[a.get(p)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, m = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + m - i, top: h.top + m - i });
}
const Kc = 2500, vb = 6e4, gb = 1500, Gc = 2, pb = 200, Xc = 0.5, mb = 2, _b = 2, bb = 3e3, wb = 4, Vc = 1, Ol = 2, Jc = 4, yb = 3e7, Ao = 1.2, Ro = 110, xb = 40, kb = 2200, Zc = 120, Sb = 450, Mb = 4, Eb = 80, Qc = 150, Tb = 900, Ab = 4, Rb = 400, ys = 8, Pb = 12, zb = 4, Ob = 48, $c = 4, eu = 1, Cb = 200, Sn = /* @__PURE__ */ new WeakMap();
function Lb(n) {
  return Sn.get(n).photo.getBoundingClientRect();
}
function Nb(n) {
  const { cards: t, photo: a, deck: r } = Sn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Ib(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const m = tb({
    address: tc,
    online: yn,
    seen: (w) => dt.has(Number(w.parentElement?.dataset.index)),
    most: yn ? 1200 : 400
  });
  let h = 0;
  const p = [];
  let x = 0, b = null, g = a.look ?? "plain", k = g, S = a.order ?? null, A = a.beside ?? !1, z = a.tall ?? Ys, I = Rs(z), T = 0, P = null, j = null, D = null, O = null, N = !1, B = !1, K = 0, q = 0, ne = 0, G = a.onState || (() => {
  }), $ = !0, le = 0, Se = !1, H = !1, V = null, ee = !1;
  const U = () => N || p.length > 0;
  function _e(w) {
    w.length && !r.length && (x = Math.max(x, Yn(w[0])));
    for (const E of w) (Yn(E) <= x ? r : p).push(E);
    a.folded?.(p.length ? Yn(p[0]) : null, b);
  }
  function xe(w) {
    if (K <= 0) return;
    const E = s.length, F = Fe ? Fe.began : I;
    if (h = Do(s, r, h, K, w, g, S, A, F), s.length > E) {
      const Y = s[s.length - 1];
      T = Y.top + Y.height + Cn;
      for (const ae of s.slice(E)) o.push(...Sl(ae, r, K, g));
    }
    ie();
  }
  function de() {
    const w = b ? b.reduce((ae, me) => ae + (me.t <= x ? me.tiles : 0), 0) : j;
    if (w === null || U() || K <= 0 || h >= w) return 0;
    const E = s.length ? h / s.length : Math.max(1, K / I), F = s.length ? T / s.length : I + Cn, Y = Math.round((w - h) / E * F);
    return Math.max(0, Math.min(Y, yb - T));
  }
  function ie() {
    n.style.height = T + de() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function pe() {
    return window.scrollY - n.offsetTop;
  }
  function Xe(w) {
    for (const ae of [c, i])
      for (let me = ae.length - 1; me >= 0; me--)
        if (ae[me].classList.contains("stacked") === w) return ae.splice(me, 1)[0];
    const E = document.createElement("div");
    E.className = w ? "tile stacked" : "tile", E.tabIndex = -1;
    const F = document.createElement("div");
    F.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => {
      Sn.get(E).thumbed = !0, Qe(E);
    }), Y.addEventListener("error", () => E.classList.add("missing")), F.appendChild(Y), E.appendChild(F), Sn.set(E, { img: Y, photo: F, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(E), E;
  }
  function ge(w, E, F = !1) {
    const Y = Sn.get(E);
    for (const ae of [Y.img, ...Y.cards.map((me) => me.firstChild)])
      ae.complete || ae.removeAttribute("src");
    if (Ie(Y), Y.deck?.hide(), Y.asked = Y.thumbed = !1, E.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", l.delete(w), wt.delete(w), Y.kept = F && !E.contains(document.activeElement), Y.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function Te(w) {
    const E = Sn.get(w);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((Y) => Y.firstChild.complete) && w.classList.add("dealt");
  }
  function ce(w, E) {
    const F = Sn.get(w);
    for (!d && !F.deck && (F.deck = m.create(), w.insertBefore(F.deck.el, F.photo)); d && F.cards.length < E; ) {
      const Y = document.createElement("div");
      Y.className = "print", Y.hidden = !0;
      const ae = document.createElement("img");
      ae.decoding = "async", ae.draggable = !1, ae.fetchPriority = "low", ae.addEventListener("load", () => {
        Y.classList.add("in"), Te(w);
      }), ae.addEventListener("error", () => Te(w)), Y.appendChild(ae), w.insertBefore(Y, w.firstChild), Y.style.setProperty("--deep", String(F.cards.length + 1)), F.cards.push(Y);
    }
    F.tally || (F.tally = document.createElement("span"), F.tally.className = "tally-chip", F.tally.textContent = "0", F.photo.appendChild(F.tally));
  }
  function ye(w, E, F, Y, ae, me) {
    const ke = Sn.get(w);
    F.length && ce(w, F.length), w.classList.remove("dealt"), ke.frames = d ? F : [], ke.w = Y, ke.h = ae, !d && F.length && ke.deck.show(F, Y, ae, g, He(E), me && !oe ? null : () => lt(Number(w.dataset.index)));
    for (const We of ke.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    ke.tally && (ke.tally.firstChild.data = String(E.n));
  }
  function Ve(w, E) {
    const F = Ci(g, w.frames.length, w.w, w.h);
    w.frames.forEach((Y, ae) => {
      const me = w.cards[ae];
      me.dataset.id = String(Y.id), me.className = E ? "print" : "print prompt", me.style.setProperty("--rest", Be(F[ae].rest)), me.style.setProperty("--open", Be(F[ae].open)), me.hidden = !1, me.firstChild.src = tc(Y.s);
    });
  }
  const it = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Map();
  let Me = 0;
  const Ue = (w, E) => a.sharp && !it.has(w.s) && Up(w, E.w, E.h, devicePixelRatio);
  function Ye(w = pe(), E = window.innerHeight) {
    if (!a.sharp || !$ || Fe || d && oe >= Ao) return;
    const F = d ? 0 : Math.min(E, oe * Qc) * (Se ? -1 : 1), Y = [];
    for (const [ae, me] of l) {
      const ke = Sn.get(me), We = r[ae];
      if (!ke.edge && !Ue(We, ke)) continue;
      const at = ke.y + ke.h / 2 - w - E / 2, tt = Math.abs(at - F) - ke.h / 2, zt = Math.max(ke.w, ke.h) * devicePixelRatio;
      ke.edge && tt > E * 2 ? (Ie(ke), Qe(me)) : es(zt) > ke.edge && tt < E && Y.push({ el: me, item: We, away: tt, long: zt });
    }
    Y.sort((ae, me) => ae.away - me.away);
    for (const { el: ae, item: me, long: ke } of Y.slice(0, Mb - Me)) ct(ae, me.s, ke);
  }
  async function ct(w, E, F) {
    const Y = Sn.get(w), ae = new Image();
    Tt(Y), Y.coming = ae;
    const me = new Promise((ke, We) => Y.halt = We);
    Y.edge = es(F), ae.alt = "", ae.draggable = !1, ae.src = Ko(E, F), Me++;
    try {
      const ke = ae.decode().catch((We) => {
        if (Y.coming !== ae || yn || Y.edge === es(1 / 0)) throw We;
        return Y.edge = es(1 / 0), ae.src = Ko(E), ae.decode();
      });
      await Promise.race([ke, me]), Y.coming === ae && rt(Y, E, ae);
    } catch {
      Y.coming === ae && (Y.coming = null, Y.sharp || (Y.edge = 0, it.add(E)));
    }
    Qe(w), Me--, Ye(Ce.top, Ce.vh);
  }
  function rt(w, E, F) {
    w.sharp?.remove(), w.sharp = F, w.coming = null, w.img.after(F), Ee.delete(E), Ee.set(E, { img: F, edge: w.edge }), Ee.size > Eb && Ee.delete(Ee.keys().next().value);
  }
  function Tt(w) {
    w.coming?.removeAttribute("src"), w.coming = null, w.halt?.();
  }
  function Ie(w) {
    w.sharp?.remove(), Tt(w), w.sharp = null, w.edge = 0;
  }
  function Qe(w) {
    const E = Sn.get(w), F = r[Number(w.dataset.index)];
    if (!F || !E.thumbed) return;
    const Y = !E.sharp && w.classList.contains("backed") && d?.clear(F.s) && Ue(F, E);
    w.classList.toggle("loaded", !Y);
  }
  let he = null, be = 0;
  function Ae(w, E) {
    if (!d) return;
    const F = oe === 0;
    if (clearTimeout(be), F || (be = setTimeout(() => {
      !$ || Fe || (oe = 0, Ae(pe(), window.innerHeight));
    }, Ro)), he && he.tall === I && he.still === F && he.count === s.length && Math.abs(he.top - w) < E / 4) return;
    he = { top: w, tall: I, still: F, count: s.length };
    const ae = Se ? -1 : 1, me = w + E / 2 + oe * Qc * ae, [ke, We] = Se ? [$c, eu] : [eu, $c], at = Gn(s, me - E * (0.5 + ke), me + E * (0.5 + We));
    if (!at) return d.want([]);
    const tt = [];
    for (let tn = at[0]; tn <= at[1]; tn++) {
      const ga = s[tn], pa = (ga.top + ga.height / 2 - me) * ae;
      tt.push({ row: ga, away: pa < 0 ? -pa * 2 : pa });
    }
    tt.sort((tn, ga) => tn.away - ga.away);
    const zt = [];
    for (const { row: tn } of tt)
      for (const { index: ga, w: pa } of pr(tn, r, K, g))
        (ri(Math.max(pa, tn.height) * devicePixelRatio) || F && zt.length < Cb) && zt.push(r[ga].s);
    d.want(zt);
  }
  const Be = ({ y: w, s: E }) => `translateY(${w.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let nt = 0;
  function ot(w = pe()) {
    if (clearTimeout(nt), nt = 0, g === "plain" || !$ || !d) return;
    const E = window.innerHeight, F = w - E / 2, Y = Gn(s, F, F + E * 2);
    if (Y)
      for (let ae = s[Y[0]].from; ae < s[Y[1]].to; ae++) {
        const me = Sn.get(l.get(ae));
        if (!me || me.asked || (me.asked = !0, !me.frames.length)) continue;
        const ke = l.get(ae).classList.contains("backed");
        Ve(me, oe === 0 && !me.kept && !ke && dt.has(ae));
      }
  }
  let xt = 0, re = 0, oe = 0, Ce = { top: 0, vh: window.innerHeight };
  function De({ top: w, vh: E }) {
    oe < Ao ? (ot(w), Ye(w, E)) : (d || Ye(w, E), clearTimeout(nt), nt = setTimeout(() => {
      oe = 0, ot(), Ye();
    }, Ro));
  }
  function gt(w, E, F, Y, ae, me) {
    let ke = l.get(w);
    const We = r[w];
    if (wt.delete(w)) {
      const at = Sn.get(ke);
      at.w = Y, at.h = ae, at.deck?.resize(Y, ae), ke.classList.contains("loaded") || u.push(w);
    }
    if (!ke) {
      const at = so(g, We);
      ke = Xe(at.length > 0), ke.dataset.index = String(w);
      const tt = Sn.get(ke).img;
      ye(ke, We, at, Y, ae, me), tt.fetchPriority = me ? "high" : "low", ke.classList.remove("loaded", "missing"), tt.src = Ss(We.s), tt.complete && tt.naturalWidth && (Sn.get(ke).thumbed = !0, ke.classList.add("loaded"));
      const zt = d?.has(We.s) ?? !1;
      ke.classList.toggle("backed", zt);
      const tn = Ue(We, Sn.get(ke)) ? Ee.get(We.s) : null;
      tn && !tn.img.isConnected && tn.edge >= es(Math.max(Y, ae) * devicePixelRatio) && (Sn.get(ke).edge = tn.edge, rt(Sn.get(ke), We.s, tn.img)), zt || u.push(w), a.fill && a.fill(ke, We), yt(ke), ke.isConnected || n.appendChild(ke), l.set(w, ke);
    }
    Sn.get(ke).y = F, ke.style.width = Y + "px", ke.style.height = ae + "px", ke.style.transform = "translate(" + E + "px," + F + "px)";
  }
  function yt(w) {
    Sn.get(w).deck?.wash(w.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(w) {
    return w.tint === void 0 && (w.tint = w.th ? a.average(w.th) : null), w.tint;
  }
  function Oe(w, E) {
    E.th && (E.url === void 0 && (E.url = a.thumbHash(E.th)), E.url && (Sn.get(w).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function ut() {
    ne = 0;
    const w = performance.now() + wb, E = [];
    for (const Y of u) {
      const ae = l.get(Y);
      ae && !ae.classList.contains("loaded") && E.push(Y);
    }
    E.sort((Y, ae) => Number(dt.has(ae)) - Number(dt.has(Y)));
    let F = 0;
    for (; F < E.length && performance.now() < w; ) {
      const Y = E[F++];
      Oe(l.get(Y), r[Y]);
    }
    u.length = 0;
    for (const Y of E.slice(F)) u.push(Y);
    u.length && (ne = requestAnimationFrame(ut));
  }
  const pt = /* @__PURE__ */ new Map(), kt = [];
  let mt = "";
  function J(w, E) {
    const F = o.length ? Gn(o, w - E, w + E * 2) : null, Y = F ? F.join() : "";
    if (Y !== mt) {
      mt = Y;
      for (const [ae, me] of pt)
        F && ae >= F[0] && ae <= F[1] || (pt.delete(ae), me.remove(), kt.push(me));
      for (let ae = F?.[0] ?? 0; F && ae <= F[1]; ae++) {
        if (pt.has(ae)) continue;
        const me = o[ae], ke = kt.pop() ?? a.makeHead();
        ke.dataset.head = String(ae), we(ke, me), n.appendChild(ke), pt.set(ae, ke);
      }
    }
  }
  function we(w, E) {
    w.style.width = E.w + "px", w.style.height = E.height + "px", w.style.transform = "translate(" + E.x + "px," + E.top + "px)", a.fillHead(w, E, E.part ? [] : $e(E.at));
  }
  function je() {
    for (const w of pt.values())
      w.remove(), kt.push(w);
    pt.clear(), o.length = 0, mt = "";
  }
  function $e(w) {
    let E = w + 1;
    for (; E < r.length && !ni(r, E, S); ) E++;
    return r.slice(w, E);
  }
  let bt = 0;
  const wt = /* @__PURE__ */ new Set(), dt = /* @__PURE__ */ new Set();
  let At = 0, Le = 0;
  function ve(w, E, F) {
    cancelAnimationFrame(At), At = 0;
    const Y = F ? 1 / 0 : performance.now() + _b, ae = s[w[0]].from, me = s[w[1]].to, ke = [];
    for (const nn of l.keys()) (nn < ae || nn >= me) && ke.push(nn);
    const We = [];
    for (let nn = w[0]; nn <= w[1]; nn++) We.push(nn);
    const at = window.innerHeight, tt = (nn) => nn.top < E + at && nn.top + nn.height > E, zt = (nn) => tt(nn) ? 0 : nn.top < E === Se ? 1 : 2;
    We.sort((nn, jn) => zt(s[nn]) - zt(s[jn]) || (Se ? jn - nn : nn - jn)), dt.clear();
    for (const nn of We) {
      if (!tt(s[nn])) break;
      for (let jn = s[nn].from; jn < s[nn].to; jn++) dt.add(jn);
    }
    let tn = !1, ga = 0;
    const pa = !Rt(E, at);
    for (const nn of We) {
      const jn = s[nn];
      if (!(!wt.size && l.has(jn.from) && l.has(jn.to - 1))) {
        if (!(pa && tt(jn)) && Y < 1 / 0 && (tn = ga++ >= mb || performance.now() > Y))
          break;
        for (let Ks = jn.from; Ks < jn.to && ke.length; Ks++) {
          const Gs = ke.pop();
          ge(Gs, l.get(Gs), !0);
        }
        Re(jn, tt(jn));
      }
    }
    for (const nn of c) nn.remove();
    for (i.push(...c.splice(0)); ke.length && !(tn ||= performance.now() > Y); ) {
      const nn = ke.pop();
      ge(nn, l.get(nn));
    }
    tn && (At = requestAnimationFrame(() => Ke())), u.length && !ne && (ne = requestAnimationFrame(ut));
  }
  function Re(w, E) {
    for (const F of pr(w, r, K, g))
      gt(F.index, F.x, w.top + F.dy, F.w, w.height - F.dy, E);
  }
  function Ke(w = !1) {
    if (!$ || Fe) return;
    const E = window.innerHeight, F = window.scrollY, Y = F - n.offsetTop, ae = performance.now();
    if (Ce = { top: Y, vh: E }, F !== xt) {
      Se = F > 0 && F < xt;
      const tt = Math.max(1, ae - re);
      oe += (Math.abs(F - xt) / tt - oe) * (1 - Math.exp(-tt / xb)), xt = le = F, re = ae;
    } else ae - re >= Ro && (oe = 0);
    d?.paint({
      rows: s,
      items: r,
      width: K,
      look: g,
      top: Y,
      upward: Se,
      vh: E,
      whole: T,
      between: (tt, zt) => Gn(s, tt, zt)
    }), Ae(Y, E), J(Y, E);
    const me = Rt(Y, E), ke = me ? Xc : Se ? Ol : Vc, We = me ? Xc : Se ? Vc : Ol, at = Gn(s, Y - E * ke, Y + E * (1 + We));
    if (at) {
      if (F !== bt && (bt = F, zn = Se ? Math.max(0, s[at[0]].from - pb) : s[at[0]].from), clearTimeout(Le), !w && oe >= Ao && me) {
        clearTimeout(nt), Le = setTimeout(Ke, Ro);
        return;
      }
      oe && st(at, E), ve(at, Y, w), ft(at, E), oe || st(at, E), De(Ce);
    }
  }
  const Ne = /* @__PURE__ */ new Map();
  function ft(w, E) {
    if (d || !a.readAhead || oe < Ao) return;
    const F = Se ? -1 : 1, Y = Math.min(oe * Tb, E * Ab), ae = s[Se ? w[0] : w[1]];
    for (let me = (Se ? w[0] : w[1]) + F; s[me] && !(Math.abs(s[me].top - ae.top) > Y); me += F)
      for (let ke = s[me].from; ke < s[me].to; ke++) {
        const { s: We } = r[ke];
        if (Ne.has(We)) continue;
        const at = new Image();
        at.fetchPriority = "low", at.src = Ss(We), Ne.set(We, at);
      }
    for (const [me, ke] of Ne) {
      if (Ne.size <= Rb) break;
      ke.complete || ke.removeAttribute("src"), Ne.delete(me);
    }
  }
  let Et = -1;
  function lt(w) {
    const E = w - w % ys;
    return r.slice(E, E + ys).flatMap((F) => so(g, F).map(({ s: Y }) => Y));
  }
  function st(w, E) {
    if (d || !a.readAhead || g === "plain") return;
    const F = Se ? w[0] : w[1];
    if (F === Et) return;
    Et = F;
    const Y = (tt) => {
      const [zt, tn] = Gn(s, Ce.top - E * tt, Ce.top + E * (1 + tt)) ?? w;
      return [Math.floor(s[zt].from / ys), Math.ceil(s[tn].to / ys)];
    }, [ae, me] = Y(Pb), ke = Y(zb), We = Math.floor(s[F].from / ys), at = [];
    for (let tt = ae; tt < me; tt++) {
      const zt = (tt - We) * (Se ? -1 : 1);
      at.push({ k: tt, away: zt < 0 ? -zt * 2 : zt, close: tt >= ke[0] && tt < ke[1] });
    }
    at.sort((tt, zt) => tt.away - zt.away), at.length = Math.min(at.length, Ob), m.ahead(at.map(({ k: tt, close: zt }) => ({ list: lt(tt * ys), close: zt })), oe > 0);
  }
  function Rt(w, E) {
    const F = d && Gn(s, w, w + E);
    if (!F) return !1;
    const Y = s[F[0]].from, ae = s[F[1]].to;
    let me = 0;
    for (let ke = Y; ke < ae; ke++) d.has(r[ke].s) || me++;
    return me <= (ae - Y) * 0.1;
  }
  function ht(w = pe()) {
    return K <= 0 || !$ ? !1 : T - (w + window.innerHeight) < Kc;
  }
  function Ze() {
    return a.readAhead && $ && K > 0 && !U() && r.length < vb;
  }
  function et() {
    Ze() ? Ft(!0) : d ? d.load() : Lt();
  }
  function Lt() {
    for (let w = 0; w < Gc; w++) Zt();
  }
  let Ut = Promise.resolve();
  function Ft(w = !1) {
    return B || U() || ee || (B = !0, Ut = ha(w)), Ut;
  }
  function ln(w) {
    typeof w.stacks == "number" ? (j = w.stacks, D = typeof w.total == "number" ? w.total : null, O = w.stacked ?? null) : typeof w.total == "number" && (j = w.total);
  }
  function un(w, E) {
    P === null && (b = w.parts ?? null), _e(w.photos), P = w.next, N = P === null, ln(w), xe(U()), d?.spoil(), Ke(), d?.load(), G({ loading: !E, count: r.length, exhausted: U(), total: j, tiles: D, stacked: O });
  }
  async function Jt() {
    const w = q, E = V;
    let F = !1;
    G({ loading: !0, exhausted: !1 });
    try {
      const Y = await a.fetchPage(null);
      if (w !== q) return;
      const ae = [];
      Do(ae, Y.photos, 0, K, Y.next === null, g, E.order, E.beside, I);
      const me = ae.findIndex((We) => We.top > window.innerHeight - n.offsetTop), ke = Y.photos.slice(0, ae[me < 0 ? ae.length - 1 : me]?.to ?? 0);
      if (await dn(ke, E.pictures), w !== q) return;
      Rn(E.order, E.beside), un(Y, !1);
    } catch (Y) {
      if (F = !0, w !== q) return;
      Rn(E.order, E.beside), G({ error: String(Y) });
    } finally {
      w === q && (B = !1, G({ loading: !1, count: r.length, exhausted: U(), total: j, tiles: D, stacked: O }), !F && !U() && ht() ? Ft() : F || et());
    }
  }
  function dn(w, E) {
    const F = w.filter(({ s: Y }) => !d?.has(Y)).map(({ s: Y }) => {
      const ae = new Image();
      return E.push(ae), ae.fetchPriority = "high", ae.src = Ss(Y), ae.decode().catch(() => {
      });
    });
    return d || F.push(m.ready(w.flatMap((Y) => so(g, Y).map(({ s: ae }) => ae)))), Promise.race([Promise.all(F), new Promise((Y) => setTimeout(Y, gb))]);
  }
  function Rn(w, E) {
    V = null, xa(), S = w, A = E;
    for (const [F, Y] of Array.from(l)) ge(F, Y);
    m.ahead([]), Et = -1, r.length = 0, p.length = 0, x = 0, b = null, a.folded?.(null, null), s.length = 0, je(), u.length = 0, h = 0, T = 0, pn = va = null, P = null, j = null, D = null, O = null, N = !1, n.style.height = "0px", d?.spoil(), le = 0, $ && window.scrollTo(0, 0);
  }
  async function ha(w) {
    const E = q;
    let F = !1;
    G({ loading: !w, count: r.length, exhausted: U(), total: j, tiles: D, stacked: O });
    try {
      do {
        const Y = await a.fetchPage(P);
        if (E !== q) return;
        un(Y, w);
      } while (!U() && ht());
    } catch (Y) {
      F = !0, E === q && G({ error: String(Y) });
    } finally {
      E === q && (B = !1, G({ loading: !1, count: r.length, exhausted: U(), total: j, tiles: D, stacked: O }), F || et());
    }
  }
  function ra() {
    p.length && (la(), x = Yn(p[0]), _e(p.splice(0)), xe(U()), d?.spoil(), Ke(), G({ count: r.length, exhausted: U() }), ht() ? Ft() : et());
  }
  const xn = /* @__PURE__ */ new Set();
  let fn = 0, zn = 0;
  function Ha(w) {
    for (let E = 0; E < r.length; E++) {
      zn >= r.length && (zn = 0);
      const F = w(r[zn]);
      if (F) return F;
      zn++;
    }
    return null;
  }
  const sn = () => Ha(({ s: w }) => xn.has(w) || d?.has(w) ? null : w);
  function Vt(w) {
    const E = /* @__PURE__ */ new Set(), F = ({ s: me }) => !E.has(me) && !d.asked(me), Y = (me) => F(me) ? me.s : null, ae = (me) => so(g, me).find(F)?.s;
    for (const me of [Y, ae])
      for (let ke; E.size < w && (ke = Ha(me)); ) E.add(ke);
    return [...E];
  }
  async function Zt() {
    if (!a.readAhead || a.sparing || fn >= Gc) return;
    fn++;
    let w = 0;
    for (let E; $ && !B && w < 3 && (E = sn()) !== null; ) {
      xn.add(E);
      try {
        await (await fetch(Ss(E), { priority: "low" })).arrayBuffer(), w = 0;
      } catch {
        w++, xn.delete(E), await new Promise((F) => setTimeout(F, 1e3));
      }
    }
    fn--;
  }
  let Qn = 0;
  function $n() {
    $ && (le = window.scrollY, !Qn && (Qn = requestAnimationFrame(() => {
      Qn = 0;
      const w = pe();
      Ke(), Qt && qe(), ht(w) && Ft();
    })));
  }
  let pn = null;
  function sa() {
    const w = Gn(s, pe(), pe() + window.innerHeight), E = [];
    if (w)
      for (const F of s.slice(w[0], w[1] + 1))
        for (let Y = F.from; Y < F.to; Y++)
          E.push({ id: r[Y].id, at: Y, offset: F.top - pe() });
    return E;
  }
  function tr() {
    if (pn?.y === window.scrollY) return [pn.anchor];
    const w = sa(), E = w.filter((F) => F.offset >= n.offsetTop);
    return E.length ? E : w;
  }
  function Kn(w, E = null) {
    xa(), va = he = null;
    const F = E ?? sa(), Y = !d && !w && g === k;
    k = g;
    for (const [We, at] of Array.from(l))
      Y && !at.classList.contains("backed") ? wt.add(We) : ge(We, at);
    s.length = 0, je(), u.length = 0, h = 0, T = 0, d?.spoil();
    const ae = F.find((We) => We.offset >= n.offsetTop) ?? F[0];
    let me = pn && pn.y === window.scrollY ? pn.anchor : ae;
    if (w) {
      w();
      const We = new Map(r.flatMap((tt, zt) => (tt.m ?? [tt]).map((tn) => [tn.id, zt]))), at = F.filter((tt) => We.has(tt.id)).map((tt) => ({ ...tt, at: We.get(tt.id), by: Math.abs(We.get(tt.id) - tt.at) }));
      me = at.reduce((tt, zt) => zt.by < tt.by ? zt : tt, at[0]);
    }
    xe(U());
    const ke = me && s.find((We) => We.to > me.at);
    ke && window.scrollY > 0 ? (window.scrollTo(0, ke.top + n.offsetTop - me.offset), pn = { anchor: me, y: window.scrollY }) : pn = null, Ke(!0);
    for (const We of wt) ge(We, l.get(We));
    a.laid?.(), ht() && Ft();
  }
  let Fe = null, va = null;
  const Dr = () => $ && d !== null && Rt(pe(), window.innerHeight);
  function Fr(w, E) {
    const F = w.rows.find((Y) => Y.to > E.at) ?? w.rows[w.rows.length - 1];
    return w.middle = E.at < 0 ? 0 : F.top + F.height / 2, w;
  }
  function yr(w) {
    const E = -nr(w), F = Gn(w.rows, E, E + window.innerHeight) ?? [0, 0], { from: Y } = w.rows[F[0]], { to: ae } = w.rows[F[1]];
    return (me) => db(oa(me).rows, Y, ae);
  }
  function oa(w) {
    let E = Fe.views.get(w);
    if (E) return E;
    E = w === Fe.began ? { rows: s, packed: h } : { rows: [] }, E.packed ??= Do(E.rows, r, 0, K, U(), g, S, A, w);
    const F = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: w, items: r, width: K, look: g, whole: F.top + F.height + Cn }), Fe.views.set(w, Fr(E, Fe.anchor)), E;
  }
  function jr() {
    const w = window.scrollY;
    if (!Fe && va?.y === w) return va.anchor;
    if (w <= 0) return { at: -1, y: n.offsetTop };
    const E = (n.offsetTop + window.innerHeight) / 2, [F] = Gn(s, pe() + E, pe() + E), Y = (me) => Math.abs(me.x + me.w / 2 - K / 2), { index: ae } = pr(s[F], r, K, g).reduce((me, ke) => Y(ke) < Y(me) ? ke : me);
    return { at: ae, y: s[F].top + s[F].height / 2 - pe() };
  }
  function xr(w) {
    const E = performance.now();
    if (!Fe) {
      const F = jr(), Y = n.offsetTop;
      Fe = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: F,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: Y,
        foot: document.documentElement.scrollHeight - Y - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Br)
      }, Fe.a = oa(I), clearTimeout(Le), clearTimeout(nt), cancelAnimationFrame(At);
    }
    Fe.dragged = E - Fe.since < Zc, Fe.since = E, z = w, I = Rs(w);
  }
  const nr = (w) => cb({
    middle: w.middle,
    y: Fe.anchor.y,
    whole: w.whole,
    head: Fe.head,
    foot: U() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function hs(w) {
    const E = Fe.dragged && w - Fe.since < Zc;
    let F = E ? z : I;
    if (Fe.b && !E) {
      const { a: { size: Y }, b: { size: ae } } = Fe;
      if (F > Math.min(Y, ae) && F < Math.max(Y, ae)) {
        const me = yr(Fe.a);
        F = Wc(me(I), me(Y), me(ae)) < 0.5 ? Y : ae;
      }
    }
    for (Object.assign(Fe, lb(Fe, F, Math.min(40, w - Fe.then), E), { then: w }); ; ) {
      if (!Fe.b) {
        const { size: ae, a: me } = Fe;
        if (ae === me.size) return 0;
        const ke = ae > me.size ? Math.max(ae, F) : Math.min(ae, F), We = Yc(me.size, ke, E ? yr(me) : null);
        if (We === null) return 0;
        Fe.b = oa(We);
      }
      const Y = Wc(Fe.size, Fe.a.size, Fe.b.size);
      if (Y > 0 && Y < 1) return Y;
      Y >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function Br() {
    const w = performance.now(), E = window.innerHeight, F = window.scrollY;
    if (Math.abs(F - Fe.y) > E) {
      Fe.anchor = jr();
      for (const zt of Fe.views.values()) Fr(zt, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else F !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (F - Fe.y) });
    Fe.y = F;
    const Y = hs(w), { a: ae } = Fe, me = Fe.b ?? ae, ke = [ae, me].map(nr), We = (zt) => zt?.a === ae && zt.b === me && zt.spans.every(([tn, ga], pa) => -ke[pa] >= tn && E - ke[pa] <= ga);
    We(Fe.near) ? Fe.b && qr(E) : (Fe.near = We(Fe.ahead) ? Fe.ahead : Hr(ae, me, E), Fe.ahead = null, ar(Fe.near, E), Ws());
    const { near: at } = Fe, tt = F - Fe.head;
    n.classList.add("zooming"), d.glide(at, ke.map((zt, tn) => zt + at.down[tn]), Y, { width: K, top: tt, vh: E }), qa(ke, Y, tt), !Fe.b && Fe.size === I && w - Fe.since > Sb ? Wr() : Fe.frame = requestAnimationFrame(Br);
  }
  function Hr(w, E, F) {
    const Y = F * 0.4, ae = [w, E].map(nr).map((We) => [-We - Y, F - We + Y]), me = ub(w, E, ae[0], ae[1]), ke = Yr(E, 1, me);
    return w !== E && ke.push(...Yr(w, 0, me)), { a: w, b: E, near: me, items: r, look: g, down: ae.map(([We]) => We), spans: ae, signs: ke };
  }
  function ar(w, E) {
    const [{ down: F }, Y] = [w, E / 2 + E * 0.4], ae = [];
    for (const { index: me, a: ke, b: We } of w.near)
      ri(Math.max(ke.w, ke.h, We.w, We.h) * devicePixelRatio) && ae.push({ s: r[me].s, away: Math.abs(We.y + We.h / 2 - F[1] - Y) });
    he = null, d.want(ae.sort((me, ke) => me.away - ke.away).map(({ s: me }) => me));
  }
  function qr(w) {
    if (Fe.ahead) return;
    const { a: E, b: F } = Fe, Y = F.size > E.size ? 1 / 0 : 0;
    let ae = !1;
    const me = yr(F), ke = Yc(F.size, Y, (We) => Fe.views.has(We) ? me(We) : ae ? Y : (ae = !0, me(We)));
    ke !== null && !ae && (Fe.ahead = Hr(F, oa(ke), w));
  }
  function Ws() {
    for (const { el: w } of Fe.signs) w.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: w }) => w));
  }
  function Yr(w, E, F) {
    const Y = /* @__PURE__ */ new Map();
    for (const at of F)
      (E ? at.only >= 0 : at.only < 0) && Y.set(at.index, at);
    const ae = [];
    if (!Y.size) return ae;
    const me = Math.max(...Y.keys()), ke = Math.min(...Y.keys()), We = w.rows.filter((at) => at.to > ke && at.from <= me);
    for (const at of We.flatMap((tt) => Sl(tt, r, K, g))) {
      const tt = Y.get(at.at);
      if (!tt) continue;
      const zt = a.makeHead();
      zt.classList.add("adrift"), we(zt, at);
      const tn = E ? tt.b : tt.a;
      at.part && (zt.style.width = at.w + "px"), ae.push({ el: zt, box: tt, right: at.x - tn.x, down: at.top - tn.top });
    }
    return ae;
  }
  function qa(w, E, F) {
    for (const { el: Y, box: ae, right: me, down: ke } of Fe.signs) {
      const We = ae.a.top + w[0], at = ae.a.x + (ae.b.x - ae.a.x) * E + me, tt = We + (ae.b.top + w[1] - We) * E + ke + F;
      Y.style.transform = "translate(" + at.toFixed(2) + "px," + tt.toFixed(2) + "px)", ae.only && (Y.style.opacity = ib(ae.only, E).toFixed(3));
    }
  }
  function xa() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: w } of Fe.signs) w.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Wr() {
    const { a: w, anchor: E } = Fe, F = Math.round(Fe.head - nr(w));
    if (xa(), w.rows !== s) {
      for (const [Y, ae] of Array.from(l)) ge(Y, ae);
      je(), u.length = 0, s.length = 0;
      for (const Y of w.rows) {
        s.push(Y);
        for (const ae of Sl(Y, r, K, g)) o.push(ae);
      }
      h = w.packed, T = w.whole, xe(U());
    }
    if (pn = null, !$) {
      le = F;
      return;
    }
    window.scrollY !== F && window.scrollTo(0, F), xt = le = window.scrollY, re = performance.now(), oe = 0, va = { anchor: E, y: window.scrollY }, Ke(), a.laid?.(), ht() && Ft();
  }
  function la() {
    Fe && (Fe.a = oa(I), Wr());
  }
  async function kr() {
    const w = ++q;
    B = !0, G({ loading: !0 });
    const E = () => {
      if (!a.readAhead) return r.length;
      const We = Gn(s, pe(), pe() + window.innerHeight * (1 + Ol));
      return We ? s[We[1]].to : 0;
    }, F = [], Y = /* @__PURE__ */ new Map(), ae = () => {
      if (!ee || window.scrollY <= 0) return F.length >= E();
      const We = tr(), at = We.filter((tt) => Y.has(tt.id)).map((tt) => Y.get(tt.id));
      return at.length * 2 > We.length && F.length >= Math.max(...at) + 2 * sa().length;
    };
    let me = null, ke = !1;
    try {
      do {
        const at = await a.fetchPage(me);
        if (w !== q) return;
        me === null && (b = at.parts ?? null);
        for (const tt of at.photos) {
          if (ee) for (const zt of tt.m ?? [tt]) Y.set(zt.id, F.length);
          F.push(tt);
        }
        me = at.next, ln(at);
      } while (me !== null && !ae());
      const We = ee ? tr() : null;
      ee = !1, B = !1, P = me, N = me === null, Kn(() => {
        r.length = 0, p.length = 0, _e(F);
      }, We);
    } catch (We) {
      ke = !0, w === q && G({ error: String(We) });
    } finally {
      w === q && (ke && (B = !1), G({ loading: !1, count: r.length, exhausted: U(), total: j, tiles: D, stacked: O }), ke || et());
    }
  }
  function Ur() {
    if (!$) return;
    const w = n.clientWidth;
    w === K || w <= 0 || (K = w, Kn());
  }
  let Kr = !1, Qt = null, Ca = 0, Jn = null, Ya = !1;
  function te(w, E) {
    const F = n.getBoundingClientRect();
    return { x: w - F.left, y: E - F.top };
  }
  function ze(w) {
    Jn || (Jn = document.createElement("div"), Jn.className = "marquee", n.appendChild(Jn)), Jn.hidden = !1, Jn.style.width = w.right - w.left + "px", Jn.style.height = w.bottom - w.top + "px", Jn.style.transform = "translate(" + w.left + "px," + w.top + "px)";
  }
  function qe() {
    if (!Qt) return;
    const { x: w, y: E } = te(Qt.cx, Qt.cy);
    if (!Qt.live) {
      if (Math.abs(w - Qt.ax) < Jc && Math.abs(E - Qt.ay) < Jc) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const F = {
      left: Math.min(Qt.ax, w),
      right: Math.max(Qt.ax, w),
      top: Math.min(Qt.ay, E),
      bottom: Math.max(Qt.ay, E)
    };
    ze(F), a.sweepMove(Ml(s, r, K, F, g).map((Y) => r[Y]));
  }
  function St(w) {
    if (la(), Ya = !1, !Kr || w.button !== 0 || w.shiftKey) return;
    const { x: E, y: F } = te(w.clientX, w.clientY), ae = Ml(s, r, K, { left: E, top: F, right: E, bottom: F }, g);
    Qt = {
      ax: E,
      ay: F,
      cx: w.clientX,
      cy: w.clientY,
      index: ae.length ? ae[0] : null,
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
    const E = Qt.live;
    Qt = null, Jn && (Jn.hidden = !0), E && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", St);
  function cn(w) {
    const E = w.target.closest(".tile");
    if (E || !d) return E;
    const { x: F, y: Y } = te(w.clientX, w.clientY), [ae] = Ml(s, r, K, { left: F, top: Y, right: F, bottom: Y }, g);
    return ae === void 0 ? null : (Ke(!0), l.get(ae) ?? null);
  }
  function Dn(w) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const E = w.target.closest(".day");
    if (E) {
      a.head(o[Number(E.dataset.head)], w);
      return;
    }
    const F = cn(w);
    if (!F || !n.contains(F)) return;
    const Y = Number(F.dataset.index), ae = r[Y];
    ae && a.activate && a.activate(ae, w, F, Y);
  }
  n.addEventListener("click", Dn);
  let rr = null;
  const Gr = matchMedia("(prefers-reduced-motion: reduce)");
  function ia(w) {
    const E = Sn.get(w.target.closest(".tile"));
    for (const Y of E?.cards ?? []) Y.classList.remove("prompt");
    const F = w.type === "pointerover" && w.pointerType === "mouse" && !Gr.matches ? E?.deck : null;
    F !== rr && (rr?.open(!1), F?.open(!0), rr = F);
  }
  n.addEventListener("pointerover", ia), n.addEventListener("pointerleave", ia);
  const hn = new MutationObserver(m.redraw);
  hn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function wn(w) {
    const E = a.menu && cn(w);
    if (!E) return;
    const F = Number(E.dataset.index);
    r[F] && a.menu(r[F], w, E, F);
  }
  n.addEventListener("contextmenu", wn), window.addEventListener("scroll", $n, { passive: !0 });
  let Fn = 0;
  const sr = new ResizeObserver(() => {
    clearTimeout(Fn), Fn = setTimeout(Ur, 100);
  });
  sr.observe(n);
  const Xr = new IntersectionObserver(
    (w) => {
      $ && w.some((E) => E.isIntersecting) && Ft();
    },
    { rootMargin: "0px 0px " + Kc + "px 0px" }
  );
  Xr.observe(t);
  let Us = 3, Sr = 0;
  function ka() {
    !a.readAhead || a.sparing || Us-- <= 0 || (he = null, d = J_(n, {
      next: (w) => $ ? Vt(w) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Ke();
      },
      idle: Lt,
      lost: () => {
        d = null, xa(), Kn(), et(), Sr = setTimeout(() => {
          ka(), et();
        }, bb);
      }
    }));
  }
  return K = n.clientWidth, Ft(), ka(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(w = null, E = !1) {
      q++, ee = !1;
      for (const F of V?.pictures ?? []) F.complete || F.removeAttribute("src");
      if (a.readAhead && r.length) {
        V = { order: w, beside: E, pictures: [] }, B = !0, Ut = Jt();
        return;
      }
      B = !1, Rn(w, E), Ke(), Ft();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(w) {
      const E = typeof w == "number" ? w : null;
      E !== j && (j = E, ie(), G({ total: j }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [w, E] of pt) a.fillHead(E, o[w], $e(o[w].at));
      if (a.fill)
        for (const [w, E] of l)
          a.fill(E, r[w]), yt(E);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(w, E = z, F = S, Y = A) {
      V && (Object.assign(V, { order: F, beside: Y }), [F, Y] = [S, A]);
      const ae = w === g && F === S && Y === A;
      if (!(ae && E === z)) {
        if (ae && (Fe || Dr())) {
          xr(E);
          return;
        }
        g = w, z = E, I = Rs(E), S = F, A = Y, K = n.clientWidth, Kn(), et();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(w) {
      w !== $ && ($ = w, la(), clearTimeout(nt), w && (window.scrollTo(0, le), Ur(), Ke(!0), H ? this.refresh() : ht() ? Ft() : et()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return H = !$, H ? Promise.resolve() : (V ? this.reset(V.order, V.beside) : Ut = kr(), Ut);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ee = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(w) {
      return { item: r[w], tile: l.get(w) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(w) {
      const E = (Y) => Y.id === w || Y.m?.some((ae) => ae.id === w);
      let F = 0;
      for (; ; ) {
        for (; F < r.length; F++) if (E(r[F])) return F;
        if (p.length) {
          ra();
          continue;
        }
        if (N) return -1;
        const Y = r.length;
        if (await Ft(), r.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(w) {
      Fe && (la(), Ke(!0));
      const E = l.get(w);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), kb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(w) {
      for (la(); w >= h && !U(); ) {
        const ae = h;
        if (await Ft(), h === ae) break;
      }
      const E = s.find((ae) => ae.to > w);
      if (!E) return null;
      const F = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + E.top - F)), Ke(!0);
      const Y = l.get(w);
      return Y ? { item: r[w], tile: Y } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: la,
    unfold: ra,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(w) {
      l.get(w)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(w) {
      Kr = w;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(w) {
      const E = q, F = Ir(r, w, S);
      let Y = w;
      for (; !ni(r, Y, S); ) Y--;
      for (; ; ) {
        const ae = $e(Y), me = r.length;
        if (U() || Y + ae.length < me - Oi) return { from: Y, day: F, items: ae };
        if (await Ft(), E !== q || r.length === me) return { from: w, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(w, E) {
      return r.slice(Math.min(w, E), Math.max(w, E) + 1);
    },
    destroy() {
      q++, $ = !1, n.removeEventListener("click", Dn), n.removeEventListener("pointerover", ia), n.removeEventListener("pointerleave", ia), hn.disconnect(), m.destroy(), n.removeEventListener("contextmenu", wn), clearTimeout(nt), n.removeEventListener("pointerdown", St), window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", qt), window.removeEventListener("pointercancel", qt), window.removeEventListener("scroll", $n), sr.disconnect(), Xr.disconnect(), clearTimeout(Fn), clearTimeout(Le), clearTimeout(Sr), cancelAnimationFrame(At), cancelAnimationFrame(ne), xa(), d?.destroy(), cancelAnimationFrame(Ca), Jn?.remove();
    }
  };
}
var Db = /* @__PURE__ */ M("<small> </small>"), Fb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), jb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function tu(n, t) {
  It(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, Ys), c = se(t, "active", 3, !0), u = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), m = se(t, "excludedDirs", 19, () => []), h = se(t, "selecting", 3, !1), p = se(t, "selectedKeys", 19, () => []), x = se(t, "onActivate", 3, () => {
  }), b = se(t, "onMenu", 3, null), g = se(t, "onDay", 3, () => {
  }), k = se(t, "onOverride", 3, async () => null), S = se(t, "onExcludeFolder", 3, () => {
  }), A = se(t, "onState", 3, () => {
  }), z = se(t, "onSweepStart", 3, () => {
  }), I = se(t, "onSweepMove", 3, () => {
  }), T = se(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ Z(null), j = /* @__PURE__ */ Z(null), D = /* @__PURE__ */ Z(null), O = null, N = "", B = "";
  const K = /* @__PURE__ */ W(() => new Set(p())), q = { null: "exclude", exclude: "include", include: "clear" };
  function ne(J) {
    const we = J.toLowerCase().startsWith(Fs.toLowerCase()) ? J.slice(Fs.length + 1) : J;
    return we.length > 64 ? "…" + we.slice(-64) : we;
  }
  function G(J) {
    const we = document.createElement("div");
    we.className = "tile-path", J.appendChild(we);
    const je = document.createElement("button");
    je.className = "chip", je.type = "button", J.appendChild(je);
    const $e = document.createElement("button");
    $e.className = "dirchip", $e.type = "button", $e.textContent = "Exclude folder", J.appendChild($e);
  }
  function $(J, we) {
    const je = J.querySelector(".tile-path");
    je && (je.textContent = we.p ? ne(we.p) : "");
    const $e = J.querySelector(".dirchip");
    if ($e) {
      const wt = wd(we.p ?? ""), dt = wt !== "" && Pi(m(), wt);
      $e.hidden = wt === "", $e.disabled = dt, $e.dataset.state = dt ? "exclude" : "none", $e.title = dt ? `Already excluded: ${wt}` : `Exclude everything in ${wt}, subfolders too`;
    }
    const bt = J.querySelector(".chip");
    bt && (bt.dataset.state = we.o || "none", bt.textContent = we.o === "exclude" ? "Excluded" : we.o === "include" ? "Kept" : "Exclude this file", bt.title = we.o === "exclude" ? "You excluded this file. Click to keep it" : we.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const le = /* @__PURE__ */ W(() => d() === "off" ? null : u()), Se = /* @__PURE__ */ W(() => d() === "beside"), H = x_();
  let V = !0, ee = !1;
  function U() {
    if (V && e(P).clientWidth > 0) {
      const J = Rs(i());
      H.update(O.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), ee, e(le), e(Se), J), V = !1;
    }
    return H;
  }
  const _e = (J) => c() ? U().dayAt(J) : void 0;
  let xe = /* @__PURE__ */ Z(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    V = !0, e(le) && requestIdleCallback(() => {
      e(P) && e(le) && _(xe, U() && ee ? H.months() : []);
    });
  }
  let ie = null;
  function pe(J) {
    const we = J.target.closest(".tile");
    if (!we || J.ctrlKey || J.altKey || J.metaKey) return;
    const je = Number(we.dataset.index);
    if (J.key === "Tab" && J.shiftKey) {
      e(D).tabIndex = -1, setTimeout(() => e(D).tabIndex = 0);
      return;
    }
    if (J.key === "Enter" || J.key === " " && h()) {
      J.preventDefault(), J.repeat || x()(O.at(je).item, we, je, J.shiftKey);
      return;
    }
    const $e = U().step(je, J.key, window.innerHeight - e(P).offsetTop, ie);
    $e && (J.preventDefault(), ie = $e.goal, $e.at !== je && Xe($e.at));
  }
  async function Xe(J) {
    ge(J), O.at(J).tile || await O.walkTo(J), O.focus(J);
  }
  function ge(J) {
    const { top: we, height: je, lead: $e } = H.rowOf(J), bt = we - $e, wt = je + $e, dt = h() ? 78 : 14, At = bt + wt + e(P).offsetTop + dt - window.innerHeight;
    window.scrollY > bt ? window.scrollTo(0, bt) : window.scrollY < At && window.scrollTo(0, At);
  }
  function Te() {
    O.finishZoom();
    const J = U().firstBelow(window.scrollY);
    J >= 0 && Xe(J);
  }
  function ce(J) {
    const we = J.target.closest(".tile"), je = we && O.at(Number(we.dataset.index)).item;
    if (!je) return;
    const $e = je.d ? gr(je.d) : "No date";
    we.setAttribute("role", "button"), we.setAttribute("aria-label", je.n > 1 ? `${$e}, stack of ${je.n}` : $e);
  }
  function ye() {
    e(D).tabIndex = 0, e(D).addEventListener("focus", Te), e(P).addEventListener("keydown", pe), e(P).addEventListener("pointerdown", () => ie = null), e(P).addEventListener("focusin", ce);
  }
  function Ve(J) {
    const we = document.createElement("span");
    we.className = "tick", J.appendChild(we);
  }
  function it(J, we) {
    J.dataset.selected = e(K).has(Qo(we)) ? "on" : "off";
  }
  function Ee() {
    const J = document.createElement("div");
    J.className = "day", J.setAttribute("role", "heading"), J.setAttribute("aria-level", "2");
    const we = document.createElement("button");
    we.type = "button", we.className = "day-name", we.tabIndex = -1;
    const je = document.createElement("button");
    return je.type = "button", je.className = "day-all", je.tabIndex = -1, J.append(we, je), J;
  }
  function Me(J, we, je, $e) {
    const bt = ov(we, je);
    J.replaceChildren(...["date", "weekday", "month", "year"].map((wt) => {
      const dt = document.createElement("span");
      return dt.className = wt, dt.textContent = bt[wt], dt;
    })), J.classList.toggle("first", je), J.classList.toggle("leads", $e);
  }
  let Ue = /* @__PURE__ */ Z(
    null
    // the next part that is folded away
  ), Ye = /* @__PURE__ */ Z(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ct(J, we) {
    const je = e(Ye).find((wt) => wt.t === we), $e = document.createElement("strong");
    $e.textContent = je?.title ?? "";
    const bt = document.createElement("span");
    bt.textContent = je?.about ?? "", J.replaceChildren($e, ` ${je?.photos.toLocaleString() ?? ""}`, bt), J.title = "";
  }
  function rt(J, { day: we, month: je, w: $e, beside: bt, leads: wt, part: dt = 0 }, At) {
    J.classList.toggle("beside", bt === !0), J.classList.toggle("part", dt > 0);
    const [Le, ve] = J.children;
    if (Le.disabled = dt > 0, dt) return ct(Le, dt);
    bt ? Me(Le, we, je, wt) : Le.replaceChildren(...lv(we, je, $e).flatMap(([ft, Et], lt) => {
      const st = document.createElement("strong");
      return st.textContent = ft, [lt ? " · " : "", st, Et && " " + Et];
    }));
    const Re = we ? gr(we) : "No date";
    Le.title = h() || !we ? "" : `See only ${Re}`;
    const Ke = h() ? At.filter((ft) => e(K).has(Qo(ft))).length : 0, Ne = Ke ? Ke === At.length ? "all" : "some" : "none";
    ve.dataset.state = Ne, ve.title = Ne === "all" ? "Deselect the whole day" : "Select the whole day", ve.setAttribute("aria-label", `Select the whole day, ${Re}`), ve.setAttribute("aria-pressed", Ne === "some" ? "mixed" : String(Ne === "all"));
  }
  bn(() => (O = Ib(e(P), e(j), {
    fetchPage: (J) => t.fetchPage(J),
    thumbHash: Ti,
    average: Qv,
    readAhead: !o(),
    sparing: yn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? G : Ve,
    fill: o() ? $ : it,
    look: _n(() => l()),
    tall: _n(() => i()),
    order: _n(() => e(le)),
    beside: _n(() => e(Se)),
    folded: (J, we) => {
      _(Ue, J, !0), _(Ye, we ?? []);
    },
    makeHead: Ee,
    fillHead: rt,
    head: ({ day: J, at: we, part: je }, $e) => {
      !je && $e.target.closest(".day-all, .day-name") && g()(J, we);
    },
    laid: de,
    menu: b() ? (J, we, je, $e) => {
      we.preventDefault(), b()(J, je, $e, we.clientX, we.clientY);
    } : null,
    onState: (J) => {
      ee = J.exhausted ?? ee, de(), A()(J);
    },
    sweepStart: (J, we) => z()(J, we),
    sweepMove: (J) => I()(J),
    sweepEnd: () => T()(),
    activate: async (J, we, je, $e) => {
      if (we.target.closest(".dirchip")) {
        S()(J);
        return;
      }
      if (!we.target.closest(".chip")) {
        x()(J, je, $e, we.shiftKey);
        return;
      }
      const bt = q[J.o ?? "null"];
      J.o = await k()(J, bt), $(je, J);
    }
  }), N = a(), B = r(), O.setSweeping(h()), O.setActive(c()), o() || ye(), () => O?.destroy())), Pt(() => {
    O?.setSweeping(h());
  }), Pt(() => {
    const J = a(), we = r(), je = s(), $e = c(), bt = l(), wt = i(), dt = e(le), At = e(Se);
    O && (O.setActive($e), $e && (V = !0, J !== N ? (N = J, _(xe, []), O.setLook(bt, wt), O.reset(dt, At)) : (O.setLook(bt, wt, dt, At), we !== B && O.regroup()), B = we, je !== null && O.setTotal(je)));
  });
  function Tt() {
    O?.finishZoom();
  }
  function Ie(J) {
    return O?.walkTo(J);
  }
  function Qe() {
    return O?.refresh();
  }
  function he(J) {
    return O?.at(J);
  }
  function be(J) {
    O?.focus(J);
  }
  async function Ae(J) {
    return await O?.indexOf(J) ?? -1;
  }
  function Be(J) {
    O?.flash(J);
  }
  function nt(J, we) {
    return O?.itemsBetween(J, we) ?? [];
  }
  async function ot(J) {
    return await O?.dayAround(J) ?? { from: J, day: null, items: [] };
  }
  let xt = "";
  Pt(() => {
    const J = m().join(`
`);
    !O || J === xt || (xt = J, O.refill());
  });
  let re = null, oe = !1;
  Pt(() => {
    const J = p(), we = h();
    !O || J === re && we === oe || (re = J, oe = we, O.refill());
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
  }, De = jb();
  Ct("resize", vn, () => V = !0);
  var gt = Je(De);
  {
    var yt = (J) => {
      {
        let we = /* @__PURE__ */ W(() => !c());
        A_(J, {
          dayAt: _e,
          get months() {
            return e(xe);
          },
          get hidden() {
            return e(we);
          }
        });
      }
    };
    X(gt, (J) => {
      e(le) && J(yt);
    });
  }
  var He = v(gt, 2);
  Un(He, (J) => _(D, J), () => e(D));
  var Oe = v(He, 2);
  let ut;
  var pt = f(Oe);
  Un(pt, (J) => _(j, J), () => e(j)), Un(Oe, (J) => _(P, J), () => e(P));
  var kt = v(Oe, 2);
  {
    var mt = (J) => {
      const we = /* @__PURE__ */ W(() => e(Ye).find((Ne) => Ne.t === e(Ue))), je = /* @__PURE__ */ W(() => e(Ye).filter((Ne) => Ne.t > e(Ue)));
      var $e = Fb(), bt = f($e), wt = f(bt), dt = v(wt), At = f(dt), Le = v(bt, 2), ve = f(Le), Re = v(Le, 2);
      {
        var Ke = (Ne) => {
          var ft = Db(), Et = f(ft);
          C((lt) => L(Et, `Then ${lt ?? ""}`), [
            () => e(je).map((lt) => `${lt.photos.toLocaleString()} ${lt.title.toLowerCase()}`).join(", ")
          ]), y(Ne, ft);
        };
        X(Re, (Ne) => {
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
      ), Q("click", bt, () => O.unfold()), y(J, $e);
    };
    X(kt, (J) => {
      e(Ue) !== null && c() && J(mt);
    });
  }
  return C(() => {
    fe(He, "hidden", !c()), ut = Ge(Oe, 1, "canvas", null, ut, { selecting: h() }), fe(Oe, "hidden", !c());
  }), y(n, De), Dt(Ce);
}
jt(["click"]);
const Yd = "photos.stack", nu = { on: !0, level: null };
function Bb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...nu };
  }
  return t === null || typeof t != "object" ? { ...nu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Hb() {
  return Bb(localStorage.getItem(Yd));
}
function au({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Yd, JSON.stringify(a)), a;
}
function qb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Cl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Yb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Wb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Ub = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Kb = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Gb = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Xb = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Vb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Jb = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Zb = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Qb(n, t) {
  It(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => t.screen.rule !== !1);
  function c(x) {
    const b = t.screen.id === 0 && r().find((g) => g.predicate === x.key)?.term;
    return b ? Vo(b) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ W(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : yd(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var m = da(), h = Je(m);
  {
    var p = (x) => {
      var b = Zb(), g = f(b), k = f(g), S = f(k);
      {
        var A = (D) => {
          var O = Yb();
          y(D, O);
        };
        X(S, (D) => {
          e(i) && D(A);
        });
      }
      var z = v(S), I = f(z), T = v(z, 3);
      {
        var P = (D) => {
          var O = Wb(), N = f(O);
          C(() => L(N, t.screen.heading[1])), y(D, O);
        };
        X(T, (D) => {
          t.screen.heading[1] && D(P);
        });
      }
      var j = v(g);
      Mt(j, 21, a, Ia, (D, O, N) => {
        const B = /* @__PURE__ */ W(() => e(u).get(e(O).key));
        var K = Jb();
        let q;
        var ne = f(K);
        {
          var G = (ge) => {
            const Te = /* @__PURE__ */ W(() => l().has(e(O).key));
            var ce = Kb(), ye = f(ce);
            let Ve;
            var it = f(ye);
            {
              var Ee = (Me) => {
                var Ue = Ub();
                y(Me, Ue);
              };
              X(it, (Me) => {
                e(Te) && Me(Ee);
              });
            }
            C(
              (Me) => {
                Ve = Ge(ye, 1, "check svelte-1v3p82v", null, Ve, { on: e(Te) }), fe(ye, "aria-checked", e(Te)), fe(ye, "aria-label", `Tick ${Me ?? ""}`);
              },
              [() => c(e(O))]
            ), Q("click", ye, (Me) => {
              Me.stopPropagation(), t.oncheck(e(O), N, Me.shiftKey);
            }), y(ge, ce);
          };
          X(ne, (ge) => {
            e(i) && ge(G);
          });
        }
        var $ = v(ne), le = f($), Se = f(le);
        {
          var H = (ge) => {
            var Te = Gb(), ce = f(Te);
            C(() => {
              fe(Te, "aria-label", d[e(B)]), fe(ce, "d", e(B) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ge, Te);
          };
          X(Se, (ge) => {
            e(B) && ge(H);
          });
        }
        var V = v(le, 2);
        {
          var ee = (ge) => {
            var Te = Xb(), ce = f(Te);
            C(
              (ye) => {
                fe(Te, "aria-pressed", o() === e(O).key), L(ce, ye);
              },
              [() => c(e(O))]
            ), y(ge, Te);
          }, U = (ge) => {
            var Te = gn();
            C((ce) => L(Te, ce), [() => c(e(O))]), y(ge, Te);
          };
          X(V, (ge) => {
            t.screen.sheet !== !1 ? ge(ee) : ge(U, -1);
          });
        }
        var _e = v($), xe = f(_e), de = v(_e), ie = f(de), pe = v(de);
        {
          var Xe = (ge) => {
            var Te = Vb(), ce = f(Te);
            C(() => L(ce, e(O).detail ?? "")), y(ge, Te);
          };
          X(pe, (ge) => {
            t.screen.heading[1] && ge(Xe);
          });
        }
        C(
          (ge, Te) => {
            q = Ge(K, 1, "svelte-1v3p82v", null, q, {
              picked: o() === e(O).key,
              clickable: t.screen.sheet !== !1
            }), Ge(le, 1, `mark ${e(B) ?? "" ?? ""}`, "svelte-1v3p82v"), fe(le, "title", d[e(B)] ?? ""), L(xe, ge), L(ie, Te);
          },
          [() => _t(e(O).paths), () => Zn(e(O).bytes)]
        ), Q("click", K, () => t.onpick(e(O))), y(D, K);
      }), C(() => L(I, t.screen.heading[0] ?? "")), y(x, b);
    };
    X(h, (x) => {
      a().length && x(p);
    });
  }
  y(n, m), Dt();
}
jt(["click"]);
var $b = /* @__PURE__ */ Vn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), ew = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), tw = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), nw = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ru(n, t) {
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
  var u = nw();
  let d;
  var m = f(u);
  {
    var h = (A) => {
      var z = $b();
      y(A, z);
    };
    X(m, (A) => {
      a() && A(h);
    });
  }
  var p = v(m, 2), x = f(p), b = v(p, 2);
  {
    var g = (A) => {
      var z = ew(), I = f(z);
      C(() => L(I, r().label)), Q("click", z, () => {
        r().run(), s()();
      }), y(A, z);
    };
    X(b, (A) => {
      r() && A(g);
    });
  }
  var k = v(b, 2);
  {
    var S = (A) => {
      var z = tw();
      Q("click", z, () => s()()), y(A, z);
    };
    X(k, (A) => {
      a() && A(S);
    });
  }
  Tn(u, (A) => An?.(A)), C(() => {
    d = Ge(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(x, t.text);
  }), Ct("pointerenter", u, i), Ct("pointerleave", u, c), Q("focusin", u, i), Q("focusout", u, c), ya(1, u, () => Ds, () => ({ duration: 180 })), ya(2, u, () => Ds, () => ({ duration: 120 })), y(n, u), Dt();
}
jt(["focusin", "focusout", "click"]);
var aw = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), rw = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), sw = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), ow = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), lw = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), iw = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), cw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), uw = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), dw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), fw = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), hw = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function vw(n, t) {
  It(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ Z(Yt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Z(Yt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Z(Yt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Z(Yt(/* @__PURE__ */ new Set()));
  async function d(k) {
    _(c, new Set(e(c)).add(k), !0);
    const S = await t.onload(k), A = new Map(e(l)), z = new Set(e(u));
    S ? (A.set(k, S), z.delete(k)) : z.add(k), _(l, A, !0), _(u, z, !0), _(c, new Set([...e(c)].filter((I) => I !== k)), !0);
  }
  function m(k) {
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
  const p = /* @__PURE__ */ W(() => {
    const k = [], S = (T, P, j, D, O, N) => {
      const B = e(l).get(T), K = e(i).has(T);
      if (k.push({
        key: T,
        name: P,
        depth: j,
        paths: D,
        bytes: O,
        deeper: N,
        expanded: K,
        here: B?.here ?? null,
        truncated: !!B?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Pi(r(), T)
      }), !(!K || !B))
        for (const q of B.children)
          S(q.path, q.name, j + 1, q.paths, q.bytes, q.deeper);
    }, A = e(l).get(t.root), z = A ? A.children.reduce((T, P) => T + P.paths, 0) + A.here.paths : 0, I = A ? A.children.reduce((T, P) => T + P.bytes, 0) + A.here.bytes : 0;
    return S(t.root, t.root, 0, z, I, !0), k;
  }), x = 8;
  var b = hw(), g = v(f(b), 2);
  Mt(g, 17, () => e(p), (k) => k.key, (k, S) => {
    var A = fw(), z = Je(A);
    let I;
    var T = f(z);
    let P;
    var j = v(T, 2);
    {
      var D = (de) => {
        var ie = rw(), pe = f(ie);
        {
          var Xe = (Te) => {
            var ce = gn("…");
            y(Te, ce);
          }, ge = (Te) => {
            var ce = aw(), ye = f(ce);
            C(() => fe(ye, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Te, ce);
          };
          X(pe, (Te) => {
            e(S).loading ? Te(Xe) : Te(ge, -1);
          });
        }
        C(() => {
          fe(ie, "aria-expanded", e(S).expanded), fe(ie, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), fe(ie, "title", e(S).expanded ? "Close" : "Open");
        }), Q("click", ie, () => m(e(S).key)), y(de, ie);
      }, O = (de) => {
        var ie = sw();
        y(de, ie);
      };
      X(j, (de) => {
        e(S).deeper ? de(D) : de(O, -1);
      });
    }
    var N = v(j, 2);
    {
      var B = (de) => {
        var ie = ow(), pe = f(ie);
        C(() => L(pe, e(S).key)), y(de, ie);
      }, K = (de) => {
        var ie = lw(), pe = f(ie);
        C(() => {
          fe(ie, "title", `Show the kept files in ${e(S).key ?? ""}`), L(pe, e(S).name);
        }), Q("click", ie, () => t.onpick(e(S))), y(de, ie);
      };
      X(N, (de) => {
        e(S).depth === 0 ? de(B) : de(K, -1);
      });
    }
    var q = v(N, 2), ne = f(q), G = v(q, 2), $ = f(G), le = v(G, 2), Se = f(le);
    {
      var H = (de) => {
        var ie = iw();
        C(() => {
          ie.disabled = o() || e(S).excluded, fe(ie, "aria-label", `Exclude ${e(S).name ?? ""}`), fe(ie, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), Q("click", ie, () => t.onexclude(e(S))), y(de, ie);
      };
      X(Se, (de) => {
        e(S).depth > 0 && de(H);
      });
    }
    var V = v(z, 2);
    {
      var ee = (de) => {
        var ie = cw();
        let pe;
        C((Xe) => pe = Wt(ie, "", pe, Xe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), y(de, ie);
      }, U = (de) => {
        var ie = uw();
        let pe;
        var Xe = f(ie);
        C(
          (ge, Te, ce) => {
            pe = Wt(ie, "", pe, ge), L(Xe, `${Te ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
            }),
            () => _t(e(S).here.paths),
            () => Zn(e(S).here.bytes)
          ]
        ), y(de, ie);
      };
      X(V, (de) => {
        e(S).expanded && e(S).failed ? de(ee) : e(S).expanded && e(S).here && e(S).here.paths > 0 && de(U, 1);
      });
    }
    var _e = v(V, 2);
    {
      var xe = (de) => {
        var ie = dw();
        let pe;
        C((Xe) => pe = Wt(ie, "", pe, Xe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), y(de, ie);
      };
      X(_e, (de) => {
        e(S).truncated && de(xe);
      });
    }
    C(
      (de, ie, pe) => {
        I = Ge(z, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), P = Wt(T, "", P, de), L(ne, ie), L($, pe);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, x) * 11}px` }),
        () => _t(e(S).paths),
        () => Zn(e(S).bytes)
      ]
    ), y(k, A);
  }), y(n, b), Dt();
}
jt(["click"]);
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
        ["headerSide", "Sides", 0, (B) => Math.floor(B / 2), 1],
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
  let i = /* @__PURE__ */ Z(Yt(vv())), c = /* @__PURE__ */ Z(!0), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(Yt(Ai())), m = /* @__PURE__ */ Z(Yt(window.innerWidth));
  const h = (B) => e(d) === "light" ? B.light : B.dark, p = (B) => B in ts ? ts : hr, x = (B) => `rgba(${B.r}, ${B.g}, ${B.b}, ${B.a})`, b = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  bn(() => {
    const B = localStorage.getItem(a);
    if (B)
      try {
        _(i, bl(JSON.parse(B)), !0);
        return;
      } catch {
      }
    Si();
  });
  function g(B) {
    _(i, bl({ ...e(i), ...B }), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function k(B) {
    _(i, bl(B), !0), localStorage.setItem(a, JSON.stringify(e(i))), _(u, !1);
  }
  function S(B) {
    g({ [B]: p(B)[B] });
  }
  function A() {
    _(d, Ri(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), _(u, !0);
  }
  var I = xw();
  let T;
  var P = f(I), j = v(f(P), 4), D = f(j), O = v(P, 2);
  {
    var N = (B) => {
      var K = yw();
      {
        const Ve = (Ee, Me = Xt, Ue = Xt, Ye = Xt) => {
          var ct = gw();
          let rt;
          C(() => {
            rt = Ge(ct, 1, "undo svelte-1hh0fwb", null, rt, { idle: !Ue() }), fe(ct, "aria-label", `Reset ${Me() ?? ""}`);
          }), Q("click", ct, function(...Tt) {
            Ye()?.apply(this, Tt);
          }), y(Ee, ct);
        };
        var q = v(f(K), 2);
        Mt(q, 17, () => r, Ia, (Ee, Me) => {
          var Ue = mw(), Ye = f(Ue), ct = f(Ye), rt = v(Ye, 2), Tt = f(rt), Ie = v(rt, 2);
          Mt(Ie, 17, () => e(Me).rows, Ia, (Qe, he) => {
            var be = /* @__PURE__ */ W(() => os(e(he), 5));
            let Ae = () => e(be)[0], Be = () => e(be)[1], nt = () => e(be)[2], ot = () => e(be)[3], xt = () => e(be)[4];
            const re = /* @__PURE__ */ W(() => e(i)[Ae()] !== p(Ae())[Ae()]), oe = /* @__PURE__ */ W(() => typeof ot() == "function" ? ot()(e(m)) : ot());
            var Ce = pw();
            let De;
            var gt = f(Ce), yt = f(gt), He = v(gt, 2), Oe = v(He, 2), ut = v(Oe, 2);
            Ve(ut, Be, () => e(re), () => () => S(Ae())), C(() => {
              De = Ge(Ce, 1, "row svelte-1hh0fwb", null, De, { moved: e(re) }), L(yt, Be()), fe(He, "min", nt()), fe(He, "max", e(oe)), fe(He, "step", xt()), fe(He, "aria-label", Be()), fr(He, e(i)[Ae()]), fe(Oe, "min", nt()), fe(Oe, "max", e(oe)), fe(Oe, "step", xt()), fe(Oe, "aria-label", `${Be() ?? ""} value`), fr(Oe, e(i)[Ae()]);
            }), Q("input", He, (pt) => g({ [Ae()]: Number(pt.currentTarget.value) })), Q("input", Oe, (pt) => g({ [Ae()]: Number(pt.currentTarget.value) })), y(Qe, Ce);
          }), C(() => {
            L(ct, e(Me).title), L(Tt, e(Me).note);
          }), y(Ee, Ue);
        });
        var ne = v(q, 2), G = f(ne), $ = v(ne, 2), le = f($), Se = v($, 2);
        Mt(Se, 17, () => hv, Ia, (Ee, Me) => {
          const Ue = /* @__PURE__ */ W(() => h(e(Me))), Ye = /* @__PURE__ */ W(() => e(i)[e(Ue)]), ct = /* @__PURE__ */ W(() => e(Me).base[e(Ue)]);
          var rt = bw(), Tt = f(rt), Ie = f(Tt), Qe = v(Ie), he = f(Qe), be = v(Tt, 2), Ae = f(be), Be = v(be, 2);
          Mt(Be, 17, () => o, Ia, (re, oe) => {
            var Ce = /* @__PURE__ */ W(() => os(e(oe), 3));
            let De = () => e(Ce)[0], gt = () => e(Ce)[1], yt = () => e(Ce)[2];
            const He = /* @__PURE__ */ W(() => e(Ye)[De()] !== e(ct)[De()]);
            var Oe = _w();
            let ut;
            var pt = f(Oe), kt = f(pt), mt = v(pt, 2), J = v(mt, 2), we = v(J, 2);
            Ve(we, gt, () => e(He), () => () => g({
              [e(Ue)]: { ...e(Ye), [De()]: e(ct)[De()] }
            })), C(() => {
              ut = Ge(Oe, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), L(kt, gt()), fe(mt, "max", yt()), fe(mt, "step", yt() === 1 ? 0.01 : 1), fe(mt, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${gt() ?? ""}`), fr(mt, e(Ye)[De()]), fe(J, "max", yt()), fe(J, "step", yt() === 1 ? 0.01 : 1), fe(J, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${gt() ?? ""} value`), fr(J, e(Ye)[De()]);
            }), Q("input", mt, (je) => g({
              [e(Ue)]: {
                ...e(Ye),
                [De()]: Number(je.currentTarget.value)
              }
            })), Q("input", J, (je) => g({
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
              L(Ie, `${s[e(Me).dark].title ?? ""} `), L(he, e(d)), L(Ae, s[e(Me).dark].note), ot = Wt(nt, "", ot, re), L(xt, oe);
            },
            [
              () => ({ background: x(e(Ye)) }),
              () => x(e(Ye))
            ]
          ), y(Ee, rt);
        });
        var H = v(Se, 2), V = v(f(H), 4);
        let it;
        var ee = f(V), U = f(ee), _e = v(ee, 2);
        Ve(_e, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => S("blurEdge"));
        var xe = v(H, 2), de = v(f(xe), 4);
        Mt(de, 21, () => l, Ia, (Ee, Me) => {
          var Ue = /* @__PURE__ */ W(() => os(e(Me), 2));
          let Ye = () => e(Ue)[0], ct = () => e(Ue)[1];
          var rt = ww(), Tt = f(rt), Ie = f(Tt), Qe = v(Tt);
          C(() => {
            L(Ie, Ye()), L(Qe, ` — ${ct() ?? ""}`);
          }), y(Ee, rt);
        });
        var ie = v(xe, 2), pe = v(f(ie), 4), Xe = f(pe), ge = v(Xe, 2), Te = v(ge, 2), ce = f(Te), ye = v(pe, 2);
        C(() => {
          L(G, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(le, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), it = Ge(V, 1, "row toggle svelte-1hh0fwb", null, it, { moved: e(i).blurEdge !== ts.blurEdge }), Nh(U, e(i).blurEdge), L(ce, e(u) ? "Copied" : "Copy"), fr(ye, e(b));
        }), Q("click", $, A), Q("change", U, (Ee) => g({ blurEdge: Ee.currentTarget.checked })), Q("click", Xe, () => k(hr)), Q("click", ge, () => k(ts)), Q("click", Te, z);
      }
      y(B, K);
    };
    X(O, (B) => {
      e(c) && B(N);
    });
  }
  C(() => {
    T = Ge(I, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), fe(j, "title", e(c) ? "Fold away" : "Open"), L(D, e(c) ? "–" : "+");
  }), sd("innerWidth", (B) => _(m, B, !0)), Q("click", j, () => _(c, !e(c))), y(n, I), Dt();
}
jt(["click", "input", "change"]);
function Ll(n, t, a, r) {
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
            folder, the top right one excludes or keeps just that file.</span></div>`), Bw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Hw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), qw = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Yw = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Ww = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Uw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Kw = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Gw = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Xw = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Vw = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Jw(n, t) {
  It(t, !0);
  const a = location.pathname === "/tune", r = new op("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? zm : Y1);
  let o = /* @__PURE__ */ Z("grid"), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Z(Yt([])), u = /* @__PURE__ */ Z(null), d = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(Yt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Z(null), p = /* @__PURE__ */ Z(null), x = /* @__PURE__ */ Z(null), b = /* @__PURE__ */ Z(null), g = /* @__PURE__ */ Z(null), k = /* @__PURE__ */ Z(!1), S = /* @__PURE__ */ Z(!1), A = /* @__PURE__ */ Z(!1), z = /* @__PURE__ */ Z(!1), I = /* @__PURE__ */ Z(Yt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ Z(null), P = /* @__PURE__ */ Z(null), j = /* @__PURE__ */ Z(null), D = /* @__PURE__ */ Z(0);
  function O() {
    const R = new URLSearchParams(location.search).get("person");
    return !R || !/^[1-9][0-9]*$/.test(R) ? {} : (history.replaceState(null, "", location.pathname), { person: [R] });
  }
  let N = /* @__PURE__ */ Z(null), B = /* @__PURE__ */ Z(Yt(O())), K = /* @__PURE__ */ Z("newest");
  const q = /* @__PURE__ */ W(() => e(K) === "newest" || e(K) === "oldest");
  let ne = /* @__PURE__ */ Z(Yt(
    Tp()
    // how much each style counts in Best photos, remembered too
  ));
  const G = /* @__PURE__ */ W(() => e(N)?.mix?.sorts.includes(e(K)) ? e(N).mix.groups : null);
  let $ = /* @__PURE__ */ Z(Yt(
    iv()
    // "above" their days, "beside" them, or "off"
  )), le = /* @__PURE__ */ Z(Yt(Hb())), Se = /* @__PURE__ */ Z(Yt(
    h1()
    // how large the photographs are drawn, remembered too
  )), H = /* @__PURE__ */ Z(null), V = /* @__PURE__ */ Z(null), ee = /* @__PURE__ */ Z(null), U = /* @__PURE__ */ Z(null), _e = /* @__PURE__ */ Z(Yt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const xe = /* @__PURE__ */ W(() => e(ee) ? e(U) : e(V)), de = /* @__PURE__ */ W(() => e(ee) ? e(_e) : e(I)), ie = /* @__PURE__ */ W(() => e(o) === "grid" && !e(ee) && e(I).total === null ? e(P) : null);
  let pe = /* @__PURE__ */ Z(null), Xe = /* @__PURE__ */ Z(!1), ge = /* @__PURE__ */ Z(Yt([])), Te = /* @__PURE__ */ Z(null), ce = null;
  const ye = /* @__PURE__ */ W(() => dc[e(l)]), Ve = /* @__PURE__ */ W(() => e(ye).table !== !1), it = /* @__PURE__ */ W(() => e(Ve) || e(ye).tree === !0), Ee = /* @__PURE__ */ W(() => e(ye).sheet !== !1 && (e(d) !== null || !e(it))), Me = /* @__PURE__ */ W(() => ({
    sort: e(K),
    ...e(G) && { mix: gc(vc(e(ne), e(G))) },
    ...Object.fromEntries(Object.entries(e(B)).filter(([, R]) => R.length > 0))
  })), Ue = /* @__PURE__ */ W(() => ({ ...e(Me), ...Cl(e(le)) })), Ye = /* @__PURE__ */ W(() => e(B).kind?.length ? { kind: e(B).kind } : {}), ct = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e(ee)?.day, ...e(Ye) })), rt = /* @__PURE__ */ W(() => ({ ...e(ct), ...Cl(e(le)) })), Tt = /* @__PURE__ */ W(() => e(le).on ? "deck" : "plain"), Ie = /* @__PURE__ */ W(() => e(ge).map((R) => R.key)), Qe = /* @__PURE__ */ W(() => b_(e(ge))), he = /* @__PURE__ */ W(() => Bd(e(le)));
  Pt(() => {
    e(he), _n(() => {
      _(ge, [], !0), e(
        j
        // it would bring back stacks that are gone
      )?.undo && _(j, null);
    });
  }), Pt(() => {
    e(Ue), _n(() => {
      _(Te, null);
    });
  });
  const be = (R) => e(o) === "grid" ? `grid:${JSON.stringify(R)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ae = /* @__PURE__ */ W(() => be(e(Me))), Be = /* @__PURE__ */ W(() => be(e(Ue))), nt = /* @__PURE__ */ W(() => e(ye).rule === !1 || e(m).size === 0 ? [] : e(c).filter((R) => e(m).has(R.key)).map((R) => e(ye).toRule(R, e(i))).filter((R) => R && yd(e(p)?.rules ?? [], R) !== "exclude")), ot = /* @__PURE__ */ W(() => (e(p)?.rules ?? []).filter((R) => R.decision === "exclude" && R.term?.column === "dir_under").map((R) => String(R.term.value).replace(/[\\/]+$/, "").toLowerCase())), xt = ev();
  function re(R, ue = null) {
    const { text: Pe, again: vt, soon: Ot } = Km(R, yn);
    if (yn && ue && vt && e(o) === "grid" && !e(ee) && e(I).total === null) {
      const $t = String(R).includes("/api/") ? "Your photos did not load" : Pe;
      _(
        P,
        {
          text: $t,
          soon: Ot,
          retries: new Set(e(P)?.retries).add(ue)
        },
        !0
      );
      return;
    }
    const rn = new Set(e(T)?.retries);
    ue && vt && rn.add(ue), _(T, { text: Pe, retries: rn }, !0);
  }
  function oe() {
    const { retries: R } = e(T);
    _(T, null);
    for (const ue of R) ue();
  }
  function Ce() {
    for (const R of e(P).retries) R();
  }
  Pt(() => {
    if (!e(ie)?.soon) return;
    const R = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(R);
  });
  async function De(R, ue = null) {
    try {
      return e(T)?.retries.size || _(T, null), await R();
    } catch (Pe) {
      return re(Pe, ue), null;
    }
  }
  function gt(R, { undo: ue = null } = {}) {
    _(j, { text: R, undo: ue }, !0);
  }
  const yt = () => e(xe)?.refresh();
  async function He(R) {
    const ue = await R;
    return e(T)?.retries.has(yt) && _(T, null), ue;
  }
  function Oe({ error: R, ...ue }) {
    return R && re(R, yt), ue;
  }
  const ut = cd(
    () => {
      _(S, !0), De(async () => {
        const R = e(d), ue = R?.at === "end" || R?.at === void 0 ? void 0 : 0, { stale: Pe, value: vt } = await xt(() => Kt.counts(R, ue));
        Pe || (_(p, vt, !0), _(x, R, !0));
      }).finally(() => {
        _(S, !1);
      });
    },
    220
  );
  async function pt() {
    _(b, "loading");
    const R = await De(() => Kt.files());
    _(b, R, !0), _(k, !1), _(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function kt(R = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      _(c, [], !0);
      return;
    }
    _(z, !0);
    const ue = e(ye).name === "source_folder" && e(i) ? { root: e(i) } : {};
    R && (ue.live = "1");
    const Pe = await De(() => Kt.screen(e(ye).name, ue));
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
  async function J() {
    await De(
      async () => {
        _(N, await Kt.facets(), !0);
      },
      J
    );
  }
  bn(J), Pt(() => {
    if (!e(N)) return;
    const R = e(N).stacking?.levels ?? [];
    _n(() => {
      const ue = qb(e(le), R);
      ue !== e(le) && _(le, au(ue), !0);
    });
  });
  function we(R, ue) {
    _(B, { ...e(B), [R]: ue }, !0);
  }
  function je(R) {
    if (e(ye).sheet !== !1) {
      if (e(ye).drill && !e(i)) {
        _(u, R.key, !0), _(
          d,
          {
            ...e(ye).toRule(R, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), _(i, R.key, !0), ut();
        return;
      }
      _(u, R.key, !0), _(
        d,
        {
          ...e(ye).toRule(R, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function $e(R, ue, Pe) {
    const vt = new Set(e(m)), Ot = !vt.has(R.key), rn = Pe && e(h) !== null ? e(c).findIndex((an) => an.key === e(h)) : -1, [$t, en] = rn < 0 ? [ue, ue] : rn < ue ? [rn, ue] : [ue, rn];
    for (let an = $t; an <= en; an++)
      Ot ? vt.add(e(c)[an].key) : vt.delete(e(c)[an].key);
    _(m, vt, !0), _(h, R.key, !0);
  }
  function bt() {
    _(m, /* @__PURE__ */ new Set(), !0), _(h, null);
  }
  function wt(R) {
    _(d, R, !0), _(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function dt(R = !1) {
    _(d, null), _(u, null), R && _(i, null), ut.now();
  }
  async function At() {
    _(
      k,
      !0
      // the distinct-content number now says so on its face
    ), vi(D), await kt(), ut.now();
  }
  async function Le() {
    if (!e(d)) return;
    _(A, !0);
    const R = e(d).at === "end" ? void 0 : 0, ue = await De(() => Kt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ye).id} ${e(ye).title}`
      },
      R
    ));
    _(A, !1), ue && (_(d, null), _(u, null), await At());
  }
  async function ve() {
    const R = e(nt);
    if (!R.length) {
      bt();
      return;
    }
    _(A, !0);
    for (const ue of R)
      if (!await De(() => Kt.addRule({
        column: ue.column,
        op: ue.op,
        value: ue.value,
        decision: "exclude",
        note: `screen ${e(ye).id} ${e(ye).title}`
      }))) break;
    _(A, !1), bt(), _(d, null), _(u, null), await At();
  }
  async function Re(R) {
    if (!R || Pi(e(ot), R)) return;
    _(A, !0);
    const ue = await De(() => Kt.addRule({
      column: "dir_under",
      op: "=",
      value: R,
      decision: "exclude",
      note: `screen ${e(ye).id} ${e(ye).title}`
    }));
    _(A, !1), ue && await At();
  }
  const Ke = (R) => Re(wd(R.p ?? "")), Ne = (R) => Re(R.key);
  async function ft(R) {
    _(A, !0), await De(() => Kt.deleteRule(R.id)), _(A, !1), await At();
  }
  async function Et(R, ue) {
    _(A, !0), await De(() => Kt.moveRule(R.id, ue)), _(A, !1), await At();
  }
  async function lt() {
    await De(async () => {
      _(N, await Kt.facets(), !0);
    });
  }
  async function st(R, ue) {
    const Pe = await De(() => Kt.override(R.s, ue));
    return Pe ? (_(k, !0), ut(), Pe.decision) : R.o ?? null;
  }
  let Rt = /* @__PURE__ */ Z(null);
  const ht = 15e3;
  let Ze = !1;
  const et = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Lt = yn && qm() && (et || navigator.serviceWorker.controller) ? Ym({
    onState: (R) => _(Rt, R, !0),
    onSaid: Ft,
    views: Ut
  }) : null;
  function Ut() {
    const R = Cl(e(le)), ue = (Pe) => ({
      sort: Pe,
      ...e(N)?.mix?.sorts.includes(Pe) && { mix: gc(vc(e(ne), e(N).mix.groups)) }
    });
    return [
      () => Kl("/api/facets"),
      ...[
        { ...ue("newest"), ...R },
        { ...ue("oldest"), ...R },
        { ...ue("best"), ...R },
        ...e(le).on ? [ue("newest")] : []
      ].map((Pe) => (vt) => Kl("/api/photos", dn(Pe, vt)))
    ];
  }
  function Ft({ signedOut: R, released: ue, changed: Pe }) {
    R ? location.replace("/login") : ue && performance.now() < ht && !e(H) && !e(pe) && !e(Xe) && !e(ee) && !window.scrollY ? location.reload() : Pe && (Ze = !0, ln());
  }
  async function ln() {
    !Ze || e(H) || (Ze = !1, e(ee) && e(V)?.refresh(), e(xe)?.refresh(), _(N, await Kt.facets().catch(() => null) ?? e(N), !0));
  }
  Pt(() => {
    e(H) || _n(ln);
  });
  let un = !1;
  Pt(() => {
    un || !Lt || !e(N) || e(I).total === null || (un = !0, Lt.start(et).catch(() => {
    }));
  });
  async function Jt() {
    const R = !!Lt?.halt();
    await De(() => Kt.signOut(R)) === null && Lt?.resume();
  }
  const dn = (R, ue) => ({ limit: ue ? 1e3 : 200, ...R, ...ue || {} });
  async function Rn(R) {
    if (e(o) !== "grid") return Kt.page(e(d), R);
    const ue = e(Be), Pe = await He(Kt.photos(dn(e(Ue), R)));
    return e(ge).length && ue === e(Be) && _(ge, m_(e(ge), Pe.photos.map(bs)), !0), Pe;
  }
  const ha = (R) => R.m ?? [{ id: R.id, s: R.s, w: R.w, h: R.h }];
  function ra(R, ue, Pe, vt = !1) {
    if (e(o) === "grid") {
      if (e(Xe) && !e(ee)) {
        if (vt && e(Te) !== null) {
          const Ot = e(V)?.itemsBetween(e(Te), Pe) ?? [];
          _(ge, Al(e(ge), Ot.map(bs), !fn(R)), !0);
        } else
          _(ge, Cc(e(ge), bs(R)), !0);
        _(Te, Pe, !0);
        return;
      }
      xn(R, ue, Pe);
      return;
    }
    De(() => Kt.revealOrigin(R.id));
  }
  function xn(R, ue, Pe) {
    _(
      H,
      {
        name: R.k ?? null,
        frames: ha(R),
        cover: R.id,
        origin: ue && Lb(ue),
        prints: ue ? Nb(ue) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const fn = (R) => e(ge).some((ue) => ue.key === Qo(R));
  function zn(R, ue) {
    ce = {
      from: e(ge),
      adding: R === null || !fn(R)
    }, ue !== null && _(Te, ue, !0);
  }
  function Ha(R) {
    _(ge, Al(ce.from, R.map(bs), ce.adding), !0);
  }
  function sn() {
    ce = null;
  }
  function Vt() {
    _(ge, [], !0), _(Te, null);
  }
  function Zt() {
    const R = e(ge);
    Vt(), !(R.length < 2) && gt("Selection cleared", {
      undo: () => {
        _(Xe, !0), _(ge, R, !0);
      }
    });
  }
  function Qn(R, ue) {
    _(Xe, !0), _(ge, Cc(e(ge), bs(R)), !0), _(Te, ue, !0);
  }
  async function $n(R, ue = !1) {
    const Pe = e(Be), { from: vt, items: Ot } = await e(V)?.dayAround(R) ?? { from: R, items: [] };
    !Ot.length || Pe !== e(Be) || (_(Xe, !0), _(ge, Al(e(ge), Ot.map(bs), ue || !Ot.every(fn)), !0), _(Te, vt, !0));
  }
  function pn(R, ue) {
    e(Xe) ? $n(ue) : R && St({ day: R }, ue);
  }
  const sa = /* @__PURE__ */ W(() => e(H) !== null && Ll(e(H).at, -1, e(de).count, e(de).exhausted) !== null), tr = /* @__PURE__ */ W(() => e(H) !== null && Ll(e(H).at, 1, e(de).count, e(de).exhausted) !== null), Kn = 120;
  let Fe = !1, va = 0;
  async function Dr(R, ue = !1) {
    const Pe = performance.now();
    if (!e(H) || Fe || ue && Pe - va < Kn) return;
    const vt = Ll(e(H).at, R, e(de).count, e(de).exhausted);
    if (vt !== null) {
      va = Pe, Fe = !0;
      try {
        const Ot = await e(xe)?.walkTo(vt);
        if (!Ot || !e(H)) return;
        xn(Ot.item, Ot.tile, vt), e(H).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  Pt(() => {
    const R = e(H)?.at;
    if (R === void 0 || yn && !e(H).still) return;
    const ue = setTimeout(
      () => {
        for (const Pe of [R + 1, R - 1]) {
          const vt = Pe >= 0 && Pe < e(de).count ? e(xe)?.tileAt(Pe)?.item : null;
          vt && !(yn && vt.m) && (new Image().src = Ko(vt.s));
        }
      },
      200
    );
    return () => clearTimeout(ue);
  });
  async function Fr() {
    const R = e(H)?.at ?? null;
    _(H, null), await Lr(), R !== null && e(xe)?.focusTile(R);
  }
  function yr(R) {
    De(() => Kt.revealPhoto(R.id));
  }
  let oa = /* @__PURE__ */ Z(!1);
  const jr = (R) => xr(() => Kt.fixStack(R));
  async function xr(R) {
    if (e(oa)) return !1;
    _(oa, !0);
    try {
      return await De(async () => (await R(), !0)) ? (e(
        ee
        // hidden, so it waits until it is shown
      ) && e(V)?.refresh(), await e(xe)?.refresh(), !0) : !1;
    } finally {
      _(oa, !1);
    }
  }
  async function nr(R, ue) {
    const { frames: Pe, cover: vt, taken: Ot } = e(H), rn = R === "cover" ? c0(Pe, ue) : R === "remove" ? u0(ue) : d0(Pe, Ot);
    if (!await jr(rn)) return;
    gt(R === "reset" && Pe.length === 1 ? "Put back in its stack" : Br[R]);
    const $t = R === "remove" ? Pe.filter((an) => an.id !== ue.id) : Pe, en = R === "cover" ? ue : $t.find((an) => an.id === vt) ?? $t[0];
    await hs(en) && (e(H).taken = R === "remove" ? [...Ot, ue.s] : R === "reset" ? [] : Ot);
  }
  async function hs(R) {
    if (!e(H)) return !1;
    const ue = R ? await e(xe)?.indexOf(R.id) ?? -1 : -1;
    if (!e(H)) return !1;
    if (ue < 0)
      return _(H, null), !1;
    const { item: Pe, tile: vt } = e(xe).tileAt(ue);
    return xn(Pe, vt, ue), e(H).still = !0, !0;
  }
  const Br = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Hr = "out", ar = /* @__PURE__ */ W(() => e(B).kind?.includes(Hr) ?? !1);
  async function qr(R, ue) {
    if (!await xr(() => Kt.takeOut(R, ue))) return !1;
    gt(`${_t(R.length)} ${R.length === 1 ? "photo" : "photos"} ${ue ? "taken out" : "put back"}`, { undo: () => qr(R, !ue) }), await J();
    const Pe = e(N)?.dimensions.find((vt) => vt.name === "kind")?.options ?? [];
    return e(ar) && !Pe.some((vt) => vt.value === Hr) && we("kind", []), !0;
  }
  async function Ws() {
    await qr(e(ge).flatMap((R) => R.shas), !e(ar)) && Vt();
  }
  async function Yr(R) {
    const { frames: ue, cover: Pe } = e(H);
    if (!await qr([R.s], !e(ar))) return;
    const vt = ue.filter((Ot) => Ot.id !== R.id);
    await hs(vt.find((Ot) => Ot.id === Pe) ?? vt[0]);
  }
  let qa = /* @__PURE__ */ Z([]), xa = !1;
  const Wr = /* @__PURE__ */ W(() => Sw(e(ge).length ? e(qa) : [], e(B)));
  Pt(() => {
    e(ge), yn || _n(la);
  });
  async function la() {
    if (xa) return;
    xa = !0;
    let R = null;
    try {
      for (; R !== e(ge); )
        R = e(ge), _(qa, R.length ? (await Kt.whoIn(R.flatMap((ue) => ue.shas))).people : []);
    } catch {
      _(qa, []);
    } finally {
      xa = !1;
    }
  }
  async function kr({ id: R, name: ue }) {
    const Pe = e(ge).flatMap(($t) => $t.shas);
    let vt;
    if (!await xr(async () => vt = await Kt.notIn(R, Pe))) return;
    Vt(), gt(`${ue} taken off ${_t(vt.photos)} ${vt.photos === 1 ? "photo" : "photos"}`, { undo: () => Ur(R, ue, Pe, vt) }), await J();
    const Ot = e(N)?.dimensions.find(($t) => $t.name === "person")?.options ?? [], rn = Mw(e(B), Ot.map(($t) => $t.value));
    rn && we("person", rn);
  }
  async function Ur(R, ue, Pe, vt) {
    await xr(() => Kt.undoNotIn(vt.undo)) && (gt(`${ue} put back`), await De(async () => {
      let Ot = !1;
      for (; ; ) {
        const { people: rn, matching: $t } = await Kt.whoIn(Pe);
        if (!$t || rn.find((en) => en.id === R)?.photos >= vt.photos) break;
        Ot = !0, await new Promise((en) => setTimeout(en, 1e3));
      }
      Ot && await e(xe)?.refresh();
    }), await J());
  }
  async function Kr() {
    const [R] = e(ge)[0].ids, { photos: ue } = e(Qe);
    if (!await jr(i0(e(ge)))) return;
    Vt(), gt(`Stacked ${_t(ue)} photos`);
    const Pe = await e(V)?.indexOf(R) ?? -1;
    Pe >= 0 && e(V).flash(Pe);
  }
  function Qt(R, ue, Pe, vt, Ot) {
    _(pe, { item: R, tile: ue, at: Pe, x: vt, y: Ot }, !0);
  }
  function Ca() {
    const R = e(pe)?.at ?? null;
    _(pe, null), R !== null && e(xe)?.focusTile(R);
  }
  function Jn({ item: R, tile: ue, at: Pe }) {
    return [
      {
        label: R.m?.length > 1 ? "Open stack" : "Open",
        run: () => xn(R, ue, Pe)
      },
      ...e(ee) ? [] : [
        {
          label: "Same day",
          run: () => St({ photo: R.id }, Pe)
        }
      ],
      ...yn ? [] : [{ label: "Show in folder", run: () => yr(R) }],
      ...e(ee) ? [] : [
        {
          label: fn(R) ? "Deselect" : "Select",
          run: () => Qn(R, Pe)
        }
      ],
      ...e(Xe) && !e(ee) && e(q) && e($) !== "off" ? [{ label: "Select whole day", run: () => $n(Pe, !0) }] : []
    ];
  }
  const Ya = (R) => Kt.day({ photo: R, ...e(Ye) }).catch(() => null), te = (R) => location.pathname + (R ? `?day=${R}` : "");
  async function ze(R, ue) {
    const Pe = await De(() => Kt.day({ ...R, ...e(Ye) }), ue);
    return Pe && !Pe.day && gt("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let qe = null;
  async function St(R, ue) {
    const Pe = await ze(R, () => St(R, ue));
    if (!Pe || e(ee)) return;
    const vt = R.photo ?? null;
    _(H, null), qe = ue, e(
      V
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: vt, entered: !0 }, "", te(Pe.day)), _(ee, { ...Pe, photo: vt }, !0);
  }
  async function Nt(R) {
    const ue = await ze({ day: R }, () => Nt(R));
    !ue || !e(ee) || (history.replaceState({ ...history.state, photo: null }, "", te(ue.day)), _(ee, { ...ue, photo: null }, !0));
  }
  function qt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", te(null)), cn();
  }
  async function cn() {
    _(H, null), _(pe, null), e(ee) && (_(ee, null), await Lr(), qe !== null && e(V)?.flash(qe), qe = null);
  }
  async function Dn() {
    const R = new URLSearchParams(location.search).get("day"), ue = R ? await ze({ day: R }, Dn) : null;
    if (!ue) {
      cn();
      return;
    }
    _(H, null), _(pe, null), _(ee, { ...ue, photo: history.state?.photo ?? null }, !0);
  }
  bn(Dn), Pt(() => {
    const R = e(ee)?.photo, ue = e(U);
    !R || !ue || _n(async () => {
      const Pe = await ue.indexOf(R);
      Pe < 0 || e(ee)?.photo !== R || (await ue.walkTo(Pe), ue.flash(Pe));
    });
  });
  const rr = (R) => He(Kt.photos({ limit: 500, ...e(rt), ...R || {} }));
  async function Gr() {
    const { photos: R } = e(Qe);
    try {
      await navigator.clipboard.writeText(y_(
        {
          stacking: e(le),
          sort: e(K),
          filters: e(B)
        },
        e(ge)
      )), gt(`Copied the ${R === 1 ? "id" : "ids"} of ${_t(R)} ${R === 1 ? "photo" : "photos"}`);
    } catch {
      _(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ia(R) {
    R.key !== "Escape" || e(o) !== "grid" || e(H) || e(pe) || document.querySelector(".popover") || (e(ee) ? qt() : e(ge).length ? Zt() : _(Xe, !1));
  }
  Pt(() => {
    document.title = e(ee) ? `${gr(e(ee).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var hn = Vw();
  Ct("popstate", vn, Dn), Ct("keydown", vn, ia, !0);
  var wn = Je(hn);
  {
    var Fn = (R) => {
      var ue = Aw(), Pe = f(ue);
      {
        var vt = ($t) => {
          var en = Ew();
          y($t, en);
        }, Ot = ($t) => {
          var en = Tw(), an = Je(en), on = f(an), Wa = v(an, 2);
          C(() => L(on, e(ie).text)), Q("click", Wa, Ce), y($t, en);
        };
        X(Pe, ($t) => {
          e(ie).soon ? $t(vt) : $t(Ot, -1);
        });
      }
      var rn = v(Pe, 2);
      Q("click", rn, Jt), y(R, ue);
    }, sr = (R) => {
      var ue = da(), Pe = Je(ue);
      {
        let vt = /* @__PURE__ */ W(() => e(q) ? e($) : null), Ot = /* @__PURE__ */ W(() => !yn && e(le).on && e(ge).length > 1 ? Kr : null), rn = /* @__PURE__ */ W(() => ec ? Ws : null), $t = /* @__PURE__ */ W(() => yn ? Jt : null);
        kh(Pe, () => e(s), (en, an) => {
          an(en, {
            get facets() {
              return e(N);
            },
            get filters() {
              return e(B);
            },
            get sort() {
              return e(K);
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
              return e(ee);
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
            onsort: (on) => _(K, on, !0),
            get mixes() {
              return e(G);
            },
            get mix() {
              return e(ne);
            },
            onmix: (on) => _(ne, Ap(on), !0),
            ondates: (on) => _($, cv(on), !0),
            onstack: (on) => _(le, au(on), !0),
            get size() {
              return e(Se);
            },
            onzoom: (on) => _(Se, v1(on), !0),
            onclear: () => _(B, {}, !0),
            onselecting: (on) => {
              _(Xe, on, !0), on || Zt();
            },
            oncopy: Gr,
            get onstackthese() {
              return e(Ot);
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
              return e(oa);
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
      y(R, ue);
    };
    X(wn, (R) => {
      e(ie) ? R(Fn) : e(o) === "grid" && R(sr, 1);
    });
  }
  var Xr = v(wn, 2);
  {
    var Us = (R) => {
      kw(R, {});
    };
    X(Xr, (R) => {
      a && R(Us);
    });
  }
  var Sr = v(Xr, 2);
  let ka;
  var w = f(Sr);
  {
    var E = (R) => {
      var ue = Dw(), Pe = f(ue), vt = v(Pe, 4);
      Mt(vt, 21, () => dc, Ia, (kn, Bn, Ka) => {
        var mn = Rw();
        let ca;
        var La = f(mn), or = f(La), Hn = v(La, 1, !0);
        C(() => {
          ca = Ge(mn, 1, "nav svelte-1n46o8q", null, ca, { on: Ka === e(l) }), fe(mn, "aria-current", Ka === e(l) ? "page" : void 0), L(or, e(Bn).id), L(Hn, e(Bn).title);
        }), Q("click", mn, () => _(l, Ka, !0)), y(kn, mn);
      });
      var Ot = v(vt, 2);
      {
        var rn = (kn) => {
          var Bn = Pw(), Ka = f(Bn);
          C(() => L(Ka, e(ye).picker)), y(kn, Bn);
        };
        X(Ot, (kn) => {
          e(ye).picker && kn(rn);
        });
      }
      var $t = v(Ot, 2);
      {
        var en = (kn) => {
          var Bn = Iw(), Ka = Je(Bn);
          {
            var mn = (Hn) => {
              var ea = Lw(), ta = f(ea);
              {
                var Na = (Xa) => {
                  var Va = zw(), na = Je(Va), Ja = /* @__PURE__ */ W(() => dt.bind(null, !0)), Xs = v(na, 2), Vs = f(Xs);
                  C(() => L(Vs, `in ${e(i) ?? ""}`)), Q("click", na, function(...Js) {
                    e(Ja)?.apply(this, Js);
                  }), y(Xa, Va);
                }, Ga = (Xa) => {
                  var Va = Cw(), na = Je(Va), Ja = f(na), Xs = v(na, 2);
                  {
                    var Vs = (Js) => {
                      var Gd = Ow();
                      y(Js, Gd);
                    };
                    X(Xs, (Js) => {
                      e(c)[0]?.scope === "whole inventory" && Js(Vs);
                    });
                  }
                  C(() => L(Ja, e(ye).relive)), Q("click", na, () => kt(!0)), y(Xa, Va);
                };
                X(ta, (Xa) => {
                  e(ye).drill && e(i) ? Xa(Na) : Xa(Ga, -1);
                });
              }
              y(Hn, ea);
            };
            X(Ka, (Hn) => {
              (e(ye).drill && e(i) || e(ye).relive) && Hn(mn);
            });
          }
          var ca = v(Ka, 2);
          {
            var La = (Hn) => {
              var ea = Nw();
              y(Hn, ea);
            };
            X(ca, (Hn) => {
              e(z) && Hn(La);
            });
          }
          var or = v(ca, 2);
          {
            let Hn = /* @__PURE__ */ W(() => e(p)?.rules ?? []);
            Qb(or, {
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
                return e(m);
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
        X($t, (kn) => {
          e(Ve) && kn(en);
        });
      }
      var an = v($t, 2);
      {
        var on = (kn) => {
          vw(kn, {
            get root() {
              return Fs;
            },
            get version() {
              return e(D);
            },
            get excludedDirs() {
              return e(ot);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(A);
            },
            onload: (Bn) => De(() => Kt.tree(Bn)),
            onpick: je,
            onexclude: Ne
          });
        };
        X(an, (kn) => {
          e(ye).tree && kn(on);
        });
      }
      var Wa = v(an, 2);
      {
        let kn = /* @__PURE__ */ W(() => e(p)?.rules ?? []), Bn = /* @__PURE__ */ W(() => e(p)?.unmatched ?? null);
        p_(Wa, {
          get rules() {
            return e(kn);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(A);
          },
          ondelete: ft,
          onmove: Et
        });
      }
      var Ua = v(Wa, 2);
      l_(Ua, { oncomplete: lt }), Q("click", Pe, () => _(o, "grid")), y(R, ue);
    };
    X(w, (R) => {
      e(o) === "triage" && R(E);
    });
  }
  var F = v(w, 2), Y = f(F);
  {
    var ae = (R) => {
      var ue = Yw(), Pe = Je(ue), vt = f(Pe), Ot = v(Pe, 2), rn = f(Ot), $t = v(Ot, 2);
      dp($t, {
        get counts() {
          return e(p);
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
          return e(S);
        },
        onfiles: pt
      });
      var en = v($t, 2);
      {
        var an = (mn) => {
          J0(mn, {});
        };
        X(en, (mn) => {
          e(ye).name === "dimensions" && mn(an);
        });
      }
      var on = v(en, 2);
      {
        var Wa = (mn) => {
          var ca = Fw(), La = f(ca), or = f(La), Hn = v(La, 2), ea = f(Hn);
          {
            var ta = (na) => {
              var Ja = gn("Already excluded.");
              y(na, Ja);
            }, Na = (na) => {
              var Ja = gn();
              C(
                (Xs, Vs) => L(Ja, `Saves ${Xs ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Vs ?? ""}`),
                [
                  () => _t(e(nt).length),
                  () => e(nt).length < e(m).size ? ` ${_t(e(m).size - e(nt).length)} already excluded.` : ""
                ]
              ), y(na, Ja);
            };
            X(ea, (na) => {
              e(nt).length ? na(Na, -1) : na(ta);
            });
          }
          var Ga = v(Hn, 2), Xa = f(Ga), Va = v(Ga, 2);
          C(
            (na, Ja) => {
              L(or, `${na ?? ""} ticked`), Ga.disabled = e(A) || !e(nt).length, L(Xa, Ja), Va.disabled = e(A);
            },
            [
              () => _t(e(m).size),
              () => e(A) ? "Saving…" : `Exclude ${_t(e(nt).length)}`
            ]
          ), Q("click", Ga, ve), Q("click", Va, bt), y(mn, ca);
        };
        X(on, (mn) => {
          e(m).size && mn(Wa);
        });
      }
      var Ua = v(on, 2);
      {
        let mn = /* @__PURE__ */ W(() => e(x) === e(d) ? e(p) : null);
        d_(Ua, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(ye);
          },
          get saving() {
            return e(A);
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
      var kn = v(Ua, 2);
      {
        var Bn = (mn) => {
          var ca = jw(), La = f(ca), or = f(La);
          {
            var Hn = (ta) => {
              var Na = gn("No kept files match.");
              y(ta, Na);
            }, ea = (ta) => {
              var Na = gn();
              C((Ga) => L(Na, `${Ga ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => _t(e(I).total ?? e(I).count)]), y(ta, Na);
            };
            X(or, (ta) => {
              e(I).exhausted && !e(I).count ? ta(Hn) : ta(ea, -1);
            });
          }
          y(mn, ca);
        }, Ka = (mn) => {
          var ca = qw(), La = f(ca);
          {
            var or = (ea) => {
              var ta = Bw();
              y(ea, ta);
            }, Hn = (ea) => {
              var ta = Hw(), Na = Je(ta), Ga = f(Na), Xa = v(Na, 2), Va = f(Xa);
              C(() => {
                L(Ga, `${e(ye).prompt ?? ""} on the left`), L(Va, `Its files appear here${e(ye).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(ea, ta);
            };
            X(La, (ea) => {
              e(ye).sheet === !1 ? ea(or) : ea(Hn, -1);
            });
          }
          y(mn, ca);
        };
        X(kn, (mn) => {
          e(Ee) ? mn(Bn) : mn(Ka, -1);
        });
      }
      C(() => {
        L(vt, e(ye).title), L(rn, e(ye).blurb);
      }), y(R, ue);
    };
    X(Y, (R) => {
      e(o) === "triage" && R(ae);
    });
  }
  var me = v(Y, 2);
  {
    var ke = (R) => {
      var ue = da(), Pe = Je(ue);
      ho(Pe, () => e(o), (vt) => {
        {
          let Ot = /* @__PURE__ */ W(() => e(o) === "grid" ? e(he) : ""), rn = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(p)?.page_paths ?? null), $t = /* @__PURE__ */ W(() => e(o) === "triage"), en = /* @__PURE__ */ W(() => e(o) === "grid" && e(Xe)), an = /* @__PURE__ */ W(() => e(o) === "grid" ? e(Tt) : "plain"), on = /* @__PURE__ */ W(() => e(o) === "grid" ? e(Se) : void 0), Wa = /* @__PURE__ */ W(() => !e(ee)), Ua = /* @__PURE__ */ W(() => e(o) === "grid" && e(q) ? e(K) : null), kn = /* @__PURE__ */ W(() => e(o) === "grid" ? Qt : null);
          Un(
            tu(vt, {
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
                return e(Wa);
              },
              get dated() {
                return e(Ua);
              },
              get dates() {
                return e($);
              },
              onDay: pn,
              get onMenu() {
                return e(kn);
              },
              onActivate: ra,
              onOverride: st,
              onExcludeFolder: Ke,
              onSweepStart: zn,
              onSweepMove: Ha,
              onSweepEnd: sn,
              onState: (Bn) => _(I, { ...e(I), ...Oe(Bn) }, !0)
            }),
            (Bn) => _(V, Bn, !0),
            () => e(V)
          );
        }
      }), y(R, ue);
    };
    X(me, (R) => {
      (e(Ee) || e(o) === "grid") && R(ke);
    });
  }
  var We = v(me, 2);
  {
    var at = (R) => {
      var ue = Xw(), Pe = f(ue);
      {
        var vt = (en) => {
          var an = Ww(), on = v(Je(an), 2);
          Q("click", on, qt), y(en, an);
        }, Ot = (en) => {
          var an = Uw(), on = v(Je(an), 2);
          Q("click", on, () => _(B, {}, !0)), y(en, an);
        }, rn = /* @__PURE__ */ W(() => Object.values(e(B)).some((en) => en.length)), $t = (en) => {
          var an = Gw(), on = v(Je(an), 2);
          {
            var Wa = (Ua) => {
              var kn = Kw();
              Q("click", kn, () => location.assign("/add")), y(Ua, kn);
            };
            X(on, (Ua) => {
              yn || Ua(Wa);
            });
          }
          y(en, an);
        };
        X(Pe, (en) => {
          e(ee) ? en(vt) : e(rn) ? en(Ot, 1) : en($t, -1);
        });
      }
      y(R, ue);
    };
    X(We, (R) => {
      e(o) === "grid" && e(de).total === 0 && !e(de).loading && R(at);
    });
  }
  var tt = v(We, 2);
  {
    var zt = (R) => {
      {
        let ue = /* @__PURE__ */ W(() => JSON.stringify(e(ct)));
        Un(
          tu(R, {
            get key() {
              return e(ue);
            },
            get grouped() {
              return e(he);
            },
            fetchPage: rr,
            get look() {
              return e(Tt);
            },
            get tall() {
              return e(Se);
            },
            onMenu: Qt,
            onActivate: ra,
            onState: (Pe) => _(_e, { ...e(_e), ...Oe(Pe) }, !0)
          }),
          (Pe) => _(U, Pe, !0),
          () => e(U)
        );
      }
    };
    X(tt, (R) => {
      e(ee) && R(zt);
    });
  }
  var tn = v(Sr, 2);
  {
    var ga = (R) => {
      {
        let ue = /* @__PURE__ */ W(() => yn ? null : e(H).name), Pe = /* @__PURE__ */ W(() => e(ee) ? null : (rn) => St({ photo: rn }, e(H).at)), vt = /* @__PURE__ */ W(() => yn ? null : yr), Ot = /* @__PURE__ */ W(() => ec ? Yr : null);
        U0(R, {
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
            return e(ue);
          },
          get still() {
            return e(H).still;
          },
          get fixing() {
            return e(oa);
          },
          onfix: nr,
          caption: Ya,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(sa);
          },
          get forward() {
            return e(tr);
          },
          onstep: Dr,
          get onreveal() {
            return e(vt);
          },
          get ontakeout() {
            return e(Ot);
          },
          get seeingOut() {
            return e(ar);
          },
          onclose: Fr
        });
      }
    };
    X(tn, (R) => {
      e(H) && R(ga);
    });
  }
  var pa = v(tn, 2);
  {
    var nn = (R) => {
      {
        let ue = /* @__PURE__ */ W(() => Jn(e(pe)));
        Ei(R, {
          get x() {
            return e(pe).x;
          },
          get y() {
            return e(pe).y;
          },
          get items() {
            return e(ue);
          },
          onclose: Ca
        });
      }
    };
    X(pa, (R) => {
      e(pe) && R(nn);
    });
  }
  var jn = v(pa, 2);
  let Ks;
  var Gs = f(jn);
  {
    var Wd = (R) => {
      {
        let ue = /* @__PURE__ */ W(() => e(T)?.text), Pe = /* @__PURE__ */ W(() => e(T)?.retries.size ? { label: "Try again", run: oe } : null);
        ru(R, {
          error: !0,
          get text() {
            return e(ue);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => _(T, null)
        });
      }
    };
    X(Gs, (R) => {
      e(T) && R(Wd);
    });
  }
  var Ud = v(Gs, 2);
  {
    var Kd = (R) => {
      var ue = da(), Pe = Je(ue);
      ho(Pe, () => e(j), (vt) => {
        {
          let Ot = /* @__PURE__ */ W(() => e(j)?.text), rn = /* @__PURE__ */ W(() => e(j)?.undo ? { label: "Undo", run: e(j).undo } : null);
          ru(vt, {
            get text() {
              return e(Ot);
            },
            get action() {
              return e(rn);
            },
            onclose: () => _(j, null)
          });
        }
      }), y(R, ue);
    };
    X(Ud, (R) => {
      e(j) && R(Kd);
    });
  }
  C(() => {
    ka = Ge(Sr, 1, "shell", null, ka, { bare: e(o) === "grid" }), Ks = Ge(jn, 1, "status", null, Ks, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(H) || e(Xe) && !e(ee))
    });
  }), y(n, hn), Dt();
}
jt(["click"]);
const Po = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function su(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Zw(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function ou({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Qw(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const $w = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, lu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var ey = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), ty = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), ny = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), ay = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), ry = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), sy = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), oy = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), ly = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), iy = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), cy = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), uy = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), dy = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), fy = /* @__PURE__ */ M("<button><!> <!></button>"), hy = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), vy = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), gy = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), py = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), my = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), _y = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), by = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function wy(n, t) {
  It(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Z((() => {
    const he = new URLSearchParams(location.search).get("list");
    return Po.find((be) => be.list === he) ?? Po[0];
  })()), o = /* @__PURE__ */ Z([]), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(""), d = null, m = /* @__PURE__ */ Z(null), h = 0, p = /* @__PURE__ */ Z(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, b = /* @__PURE__ */ Z(!1), g = /* @__PURE__ */ Z(!1), k = /* @__PURE__ */ Z([]), S = /* @__PURE__ */ Z(""), A = /* @__PURE__ */ Z(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ W(() => e(g) || e(s).list === "rules");
  async function I(he = !1) {
    if (he && (e(c) || !e(l))) return;
    const be = he ? h : ++h;
    _(c, !0), _(u, "");
    try {
      const Ae = await Kt.out({ list: e(s).list, ...he ? e(l) : {} });
      if (be !== h) return;
      _(o, he ? [...e(o), ...Ae.photos] : Ae.photos), _(l, Ae.next), Ae.counts && _(i, Ae.counts);
    } catch (Ae) {
      be === h && _(u, Ae.message, !0);
    } finally {
      be === h && _(c, !1);
    }
  }
  function T(he) {
    history.replaceState(null, "", he === Po[0] ? "/out" : `/out?list=${he.list}`), _(s, he), _(o, []), _(l, null), d = null, _(k, []), B(), scrollTo(0, 0), I();
  }
  async function P(he, be) {
    B();
    const Ae = he.shiftKey ? d : null;
    if (e(z)) {
      _(k, Zw(e(k), su(e(o), be, Ae))), d = be;
      return;
    }
    const Be = Ae === null ? !e(o)[be].hidden : e(o)[Ae].hidden, nt = su(e(o), be, Ae);
    d = be;
    try {
      const ot = await Kt.hide(nt, Be);
      _(o, Qw(e(o), ot.photos, ot.hidden)), _(i, { ...e(i), marked: ot.marked }), _(u, "");
    } catch (ot) {
      _(u, ot.message, !0);
    }
  }
  async function j(he) {
    try {
      await navigator.clipboard.writeText(he.join(`
`)), _(S, he.length === 1 ? "ID copied" : `${_t(he.length)} IDs copied`, !0), setTimeout(() => _(S, ""), 2e3);
    } catch (be) {
      _(u, be.message, !0);
    }
  }
  function D(he) {
    _(g, he, !0), _(k, []), d = null;
  }
  function O() {
    _(b, !1), B();
  }
  function N(he, be) {
    if (he.pointerType !== "mouse" || be.hidden && !e(b) || !be.th) return;
    const Ae = he.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Be = Ae.right + 540 < document.documentElement.clientWidth;
        _(p, {
          src: ou(be, { large: !0, show: e(b) }),
          x: Be ? Ae.right + 10 : Math.max(10, Ae.left - 530),
          y: Math.max(10, Math.min(Ae.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function B() {
    clearTimeout(x), _(p, null);
  }
  bn(() => (document.title = "Triaged out", I(), B)), Pt(() => {
    if (e(o), !e(m) || !e(l)) return;
    const he = new IntersectionObserver(([be]) => be.isIntersecting && I(!0), { rootMargin: "1200px" });
    return he.observe(e(m)), () => he.disconnect();
  });
  var K = by();
  Ct("scroll", vn, B), Ct("blur", vn, O), Ct("visibilitychange", Du, () => document.hidden && O());
  var q = Je(K);
  dl(q, { title: "Triaged out" });
  var ne = v(q, 2), G = f(ne), $ = f(G);
  Mt($, 17, () => Po, (he) => he.list, (he, be) => {
    var Ae = ty(), Be = f(Ae), nt = v(Be);
    {
      var ot = (xt) => {
        var re = ey(), oe = f(re);
        C((Ce) => L(oe, Ce), [() => _t(e(i)[e(be).list])]), y(xt, re);
      };
      X(nt, (xt) => {
        e(i) && xt(ot);
      });
    }
    C(() => {
      fe(Ae, "aria-pressed", e(be) === e(s)), L(Be, e(be).title);
    }), Q("click", Ae, () => T(e(be))), y(he, Ae);
  });
  var le = v($, 2), Se = f(le);
  {
    var H = (he) => {
      var be = ny();
      C(() => fe(be, "aria-pressed", e(g))), Q("click", be, () => D(!e(g))), y(he, be);
    };
    X(Se, (he) => {
      e(s).list !== "rules" && he(H);
    });
  }
  var V = v(Se, 2), ee = f(V), U = v(G, 2), _e = f(U), xe = v(_e);
  {
    var de = (he) => {
      var be = gn();
      C((Ae) => L(be, `Another ${Ae ?? ""} have no preview to show.`), [() => _t(e(i).no_preview)]), y(he, be);
    };
    X(xe, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(de);
    });
  }
  var ie = v(U, 2);
  {
    var pe = (he) => {
      var be = ay();
      y(he, be);
    }, Xe = (he) => {
      var be = ry();
      y(he, be);
    };
    X(ie, (he) => {
      e(z) ? he(pe) : e(s).list === "picked" && he(Xe, 1);
    });
  }
  var ge = v(ie, 2);
  {
    var Te = (he) => {
      var be = sy();
      y(he, be);
    };
    X(ge, (he) => {
      e(b) && he(Te);
    });
  }
  var ce = v(ge, 2);
  {
    var ye = (he) => {
      var be = oy(), Ae = f(be);
      C(() => L(Ae, `That did not work: ${e(u) ?? ""}`)), y(he, be);
    };
    X(ce, (he) => {
      e(u) && he(ye);
    });
  }
  var Ve = v(ce, 2);
  Mt(Ve, 23, () => e(o), (he) => he.s, (he, be, Ae) => {
    var Be = fy();
    let nt, ot;
    var xt = f(Be);
    {
      var re = (He) => {
        var Oe = ly(), ut = v(f(Oe), 2);
        {
          var pt = (kt) => {
            var mt = gn("Hidden from Claude");
            y(kt, mt);
          };
          X(ut, (kt) => {
            e(s).list !== "rules" && kt(pt);
          });
        }
        y(He, Oe);
      }, oe = (He) => {
        var Oe = cy(), ut = Je(Oe), pt = v(ut, 2);
        {
          var kt = (mt) => {
            var J = iy();
            y(mt, J);
          };
          X(pt, (mt) => {
            e(be).hidden && e(s).list !== "rules" && mt(kt);
          });
        }
        C((mt) => fe(ut, "src", mt), [() => ou(e(be), { show: e(b) })]), y(He, Oe);
      }, Ce = (He) => {
        var Oe = uy(), ut = f(Oe);
        C(() => L(ut, e(be).name ?? "No preview")), y(He, Oe);
      };
      X(xt, (He) => {
        e(be).hidden && !e(b) ? He(re) : e(be).th ? He(oe, 1) : He(Ce, -1);
      });
    }
    var De = v(xt, 2);
    {
      var gt = (He) => {
        var Oe = dy(), ut = f(Oe);
        C((pt) => L(ut, pt), [() => lu(e(be))]), y(He, Oe);
      }, yt = /* @__PURE__ */ W(() => lu(e(be)));
      X(De, (He) => {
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
          selected: e(k).includes(e(be).s)
        }),
        () => e(z) ? e(k).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": $w(e(be)),
          "background-image": e(be).hidden && !e(b) && e(be).th ? `url(${Ti(e(be).th)})` : null
        })
      ]
    ), Q("click", Be, (He) => P(He, e(Ae))), Ct("pointerenter", Be, (He) => N(He, e(be))), Ct("pointerleave", Be, B), Q("contextmenu", Be, (He) => {
      He.preventDefault(), B(), _(A, { x: He.clientX, y: He.clientY, s: e(be).s });
    }), y(he, Be);
  });
  var it = v(Ve, 2);
  {
    var Ee = (he) => {
      var be = hy();
      y(he, be);
    }, Me = (he) => {
      var be = vy(), Ae = f(be);
      C(() => L(Ae, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(he, be);
    };
    X(it, (he) => {
      e(c) ? he(Ee) : !e(o).length && !e(u) && he(Me, 1);
    });
  }
  var Ue = v(it, 2);
  Un(Ue, (he) => _(m, he), () => e(m));
  var Ye = v(ne, 2);
  {
    var ct = (he) => {
      var be = da(), Ae = Je(be);
      ho(Ae, () => e(A), (Be) => {
        {
          let nt = /* @__PURE__ */ W(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ot) => () => j([ot]))(e(A).s)
            }
          ]);
          Ei(Be, {
            get x() {
              return e(A).x;
            },
            get y() {
              return e(A).y;
            },
            get items() {
              return e(nt);
            },
            onclose: () => _(A, null)
          });
        }
      }), y(he, be);
    };
    X(Ye, (he) => {
      e(A) && he(ct);
    });
  }
  var rt = v(Ye, 2);
  {
    var Tt = (he) => {
      var be = my(), Ae = f(be);
      {
        var Be = (ot) => {
          var xt = gy(), re = f(xt);
          C(() => L(re, e(S))), y(ot, xt);
        }, nt = (ot) => {
          var xt = py(), re = Je(xt), oe = f(re), Ce = v(re, 2), De = f(Ce), gt = v(Ce, 2);
          C(
            (yt) => {
              L(oe, `${yt ?? ""} selected`), L(De, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => _t(e(k).length)]
          ), Q("click", Ce, () => j(e(k))), Q("click", gt, () => _(k, [])), y(ot, xt);
        };
        X(Ae, (ot) => {
          e(S) ? ot(Be) : ot(nt, -1);
        });
      }
      y(he, be);
    };
    X(rt, (he) => {
      (e(k).length || e(S)) && he(Tt);
    });
  }
  var Ie = v(rt, 2);
  {
    var Qe = (he) => {
      var be = _y();
      let Ae;
      C(() => {
        fe(be, "src", e(p).src), Ae = Wt(be, "", Ae, {
          left: `${e(p).x ?? ""}px`,
          top: `${e(p).y ?? ""}px`
        });
      }), y(he, be);
    };
    X(Ie, (he) => {
      e(p) && he(Qe);
    });
  }
  C(() => {
    fe(V, "aria-pressed", e(b)), L(ee, e(b) ? "Blur hidden photos" : "Show hidden photos"), L(_e, `${e(s).about ?? ""} `);
  }), Q("click", V, () => e(b) ? O() : _(b, !0)), y(n, K), Dt();
}
jt(["click", "contextmenu"]);
var yy = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), xy = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), ky = /* @__PURE__ */ M("<div></div> <!>", 1);
function si(n, t) {
  It(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked"), o = se(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ Z(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(g, k) {
    if (g.pointerType !== "mouse") return;
    const S = g.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const A = S.right + 340 < document.documentElement.clientWidth;
        _(
          i,
          {
            s: k.s,
            x: A ? S.right + 10 : S.left - 330,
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
  var m = ky();
  Ct("scroll", vn, d);
  var h = Je(m);
  let p;
  Mt(h, 23, () => t.faces, (g) => g.id, (g, k, S) => {
    var A = yy();
    let z;
    var I = f(A);
    C(
      (T, P, j) => {
        fe(A, "aria-pressed", T), fe(A, "aria-label", `Face ${e(S) + 1}${P ?? ""}`), z = Ge(A, 1, "svelte-1v0n1ex", null, z, j), fe(I, "src", `/f/${e(k).id ?? ""}`);
      },
      [
        () => a().has(e(k).id),
        () => a().has(e(k).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(k).id) })
      ]
    ), Q("click", A, () => r()(e(k))), Ct("pointerenter", A, (T) => u(T, e(k))), Ct("pointerleave", A, d), y(g, A);
  });
  var x = v(h, 2);
  {
    var b = (g) => {
      var k = xy();
      let S;
      C(
        (A) => {
          fe(k, "src", A), S = Wt(k, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Ss(e(i).s)]
      ), y(g, k);
    };
    X(x, (g) => {
      e(i) && g(b);
    });
  }
  C(() => p = Ge(h, 1, "faces svelte-1v0n1ex", null, p, { good: o() })), y(n, m), Dt();
}
jt(["click"]);
const iu = 40;
function Sy(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Rr = (n) => n.trim().split(/\s+/).join(" ");
function My(n, t, a, r) {
  return r.size ? { action: "name", name: Rr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Rr(n), grp: t.grp };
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
function cu(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function oi(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var Ay = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Ry = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), Py = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function uu(n, t) {
  It(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Z(Yt(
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
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), Rr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(My(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = Py(), u = f(c);
  Mt(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, P) => {
    var j = Ay();
    C(() => fe(j, "src", `/f/${P ?? ""}`)), y(T, j);
  });
  var d = v(u, 2), m = f(d), h = v(m, 2), p = v(d, 2), x = f(p), b = f(x), g = v(x, 2), k = f(g), S = v(g, 2), A = f(S), z = v(p, 2);
  {
    var I = (T) => {
      var P = Ry(), j = f(P), D = f(j), O = v(j, 2);
      si(O, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (N) => _(o, oi(e(o), N.id), !0)
      }), C((N) => L(D, N), [
        () => e(o).size ? `${_t(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(T, P);
    };
    X(z, (T) => {
      e(s) && T(I);
    });
  }
  C(
    (T, P) => {
      fe(m, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), fe(m, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, L(b, `${P ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), fe(g, "aria-expanded", e(s) !== null), L(k, e(s) ? "Hide them" : "See them all"), S.disabled = a(), L(A, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Rr(e(r)),
      () => _t(t.group.photos)
    ]
  ), Ct("submit", d, i), vo(m, () => e(r), (T) => _(r, T)), Q("click", g, l), Q("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Dt();
}
jt(["click"]);
var zy = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Oy = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), Cy = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), Ly = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), du = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Ny = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), fu = /* @__PURE__ */ M("<button> </button>"), Iy = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Dy = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Fy = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), jy = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function By(n, t) {
  It(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Z(Yt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Z(Yt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z(!1);
  Pt(() => {
    t.version;
    const q = t.person.id;
    let ne = !0;
    return Kt.faces({ person: q }).then(
      (G) => {
        ne && (_(r, G.faces), _(s, G.wrong), _(o, cu(e(o), e(r)), !0), _(l, cu(e(l), e(s)), !0));
      },
      (G) => ne && t.onfail(G)
    ), () => ne = !1;
  });
  const d = /* @__PURE__ */ W(() => Ty(e(r) ?? [])), m = (q) => _(o, oi(e(o), q.id), !0);
  async function h(q) {
    await t.onanswer(q) && (_(o, /* @__PURE__ */ new Set(), !0), _(i, ""));
  }
  async function p(q) {
    q.preventDefault();
    const ne = Rr(e(c));
    if (!ne || ne === t.person.name) return _(u, !1);
    const G = t.people.find(($) => $.id !== t.person.id && $.name.toLowerCase() === ne.toLowerCase());
    G && !confirm(`${G.name} is already here. Make ${t.person.name} and ${G.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ne }) && _(u, !1);
  }
  function x() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (q) => t.onanswer({ action: "yes", person: t.person.id, faces: q });
  var g = jy(), k = Je(g), S = f(k);
  {
    var A = (q) => {
      var ne = zy(), G = f(ne);
      ui(G);
      var $ = v(G, 2), le = v($, 2);
      C(() => $.disabled = a()), Ct("submit", ne, p), vo(G, () => e(c), (Se) => _(c, Se)), Q("click", le, () => _(u, !1)), y(q, ne);
    }, z = (q) => {
      var ne = Oy(), G = Je(ne), $ = f(G), le = v(G, 2), Se = f(le), H = v(le, 2), V = v(H, 2);
      C(
        (ee) => {
          L($, t.person.name), L(Se, `See ${ee ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), V.disabled = a();
        },
        [() => _t(t.person.photos)]
      ), Q("click", le, () => location.assign(`/?person=${t.person.id}`)), Q("click", H, () => (_(c, t.person.name, !0), _(u, !0))), Q("click", V, x), y(q, ne);
    };
    X(S, (q) => {
      e(u) ? q(A) : q(z, -1);
    });
  }
  var I = v(k, 2);
  {
    var T = (q) => {
      var ne = Cy();
      y(q, ne);
    }, P = (q) => {
      var ne = Ly(), G = f(ne);
      C(() => L(G, `No faces are ${t.person.name ?? ""}’s any more.`)), y(q, ne);
    }, j = (q) => {
      var ne = Ny(), G = Je(ne), $ = f(G);
      Mt($, 17, () => e(d), (ee) => ee.level, (ee, U) => {
        var _e = du(), xe = f(_e), de = v(xe), ie = f(de);
        C(
          (pe) => {
            L(xe, `${e(U).title ?? ""} `), L(ie, pe);
          },
          [() => _t(e(U).faces.length)]
        ), Q("click", _e, () => document.getElementById(e(U).level)?.scrollIntoView({ behavior: "smooth" })), y(ee, _e);
      });
      var le = v($, 2);
      {
        var Se = (ee) => {
          var U = du(), _e = f(U), xe = v(_e), de = f(xe);
          C(
            (ie) => {
              L(_e, `Not ${t.person.name ?? ""} `), L(de, ie);
            },
            [() => _t(e(s).length)]
          ), Q("click", U, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), y(ee, U);
        };
        X(le, (ee) => {
          e(s).length && ee(Se);
        });
      }
      var H = v(G, 2), V = f(H);
      C(() => L(V, `Press the ones that are not ${t.person.name ?? ""}.`)), y(q, ne);
    };
    X(I, (q) => {
      e(r) === null ? q(T) : e(d).length ? q(j, -1) : q(P, 1);
    });
  }
  var D = v(I, 2);
  Mt(D, 17, () => e(d), (q) => q.level, (q, ne) => {
    const G = /* @__PURE__ */ W(() => e(ne).faces.filter((de) => !e(o).has(de.id)).map((de) => de.id));
    var $ = Iy(), le = f($), Se = f(le), H = f(Se), V = v(Se, 2);
    {
      var ee = (de) => {
        var ie = fu(), pe = f(ie);
        C(() => {
          ie.disabled = a() || !e(G).length, L(pe, e(G).length < e(ne).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Q("click", ie, () => b(e(G))), y(de, ie);
      };
      X(V, (de) => {
        e(ne).level !== "said" && de(ee);
      });
    }
    var U = v(le, 2), _e = f(U), xe = v(U, 2);
    si(xe, {
      get faces() {
        return e(ne).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: m
    }), C(() => {
      fe($, "id", e(ne).level), L(H, e(ne).title), L(_e, e(ne).about);
    }), y(q, $);
  });
  var O = v(D, 2);
  {
    var N = (q) => {
      var ne = Dy(), G = f(ne), $ = f(G), le = f($), Se = v($, 2);
      {
        var H = (_e) => {
          var xe = fu(), de = f(xe);
          C(
            (ie) => {
              xe.disabled = a(), L(de, `${ie ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${_t(e(l).size)} are`
            ]
          ), Q("click", xe, () => b([...e(l)])), y(_e, xe);
        };
        X(Se, (_e) => {
          e(l).size && _e(H);
        });
      }
      var V = v(G, 2), ee = f(V), U = v(V, 2);
      si(U, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (_e) => _(l, oi(e(l), _e.id), !0)
      }), C(() => {
        L(le, `Not ${t.person.name ?? ""}`), L(ee, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), y(q, ne);
    };
    X(O, (q) => {
      e(s).length && q(N);
    });
  }
  var B = v(O, 2);
  {
    var K = (q) => {
      var ne = Fy(), G = f(ne), $ = f(G), le = v(G, 2), Se = f(le), H = v(le, 2), V = v(H, 2), ee = v(V, 2);
      C(
        (U, _e) => {
          L($, U), le.disabled = a(), L(Se, `Not ${t.person.name ?? ""}`), V.disabled = _e;
        },
        [
          () => _t(e(o).size),
          () => a() || !Rr(e(i))
        ]
      ), Ct("submit", ne, (U) => {
        U.preventDefault(), Rr(e(i)) && h({
          action: "name",
          name: Rr(e(i)),
          faces: [...e(o)]
        });
      }), Q("click", le, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), vo(H, () => e(i), (U) => _(i, U)), Q("click", ee, () => _(o, /* @__PURE__ */ new Set(), !0)), y(q, ne);
    };
    X(B, (q) => {
      e(o).size && q(K);
    });
  }
  y(n, g), Dt();
}
jt(["click"]);
var Hy = /* @__PURE__ */ M("<option></option>"), qy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), Yy = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Wy = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), Uy = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Ky = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Gy = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Xy = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), Vy = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), Jy = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Zy = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Qy = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), $y = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), e2 = /* @__PURE__ */ M("<button>Show more</button>"), t2 = /* @__PURE__ */ M("<button> </button>"), n2 = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), a2 = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function r2(n, t) {
  It(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(""), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(Yt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Z(Yt(iu)), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(!1);
  const m = /* @__PURE__ */ W(() => e(r)?.people.find((G) => G.id === e(i)) ?? null), h = /* @__PURE__ */ W(() => Sy(e(r)?.groups ?? [])), p = /* @__PURE__ */ W(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (G) => _(s, G.message, !0);
  let b = 0;
  async function g() {
    clearTimeout(b);
    try {
      _(r, await Kt.people()), vi(l);
    } catch (G) {
      x(G);
    }
    e(r)?.matching && (b = setTimeout(g, 1200));
  }
  async function k(G) {
    if (e(o)) return !1;
    _(o, !0), _(s, "");
    try {
      const { person: $ } = await Kt.name(G);
      return await g(), G.action === "rename" && S($, !0), !0;
    } catch ($) {
      return x($), !1;
    } finally {
      _(o, !1);
    }
  }
  function S(G, $ = !1) {
    const le = G ? `/people?who=${G}` : "/people";
    $ ? history.replaceState(null, "", le) : history.pushState(null, "", le), _(i, G, !0), scrollTo(0, 0);
  }
  bn(() => (g(), () => clearTimeout(b))), Pt(() => {
    document.title = e(m) ? `${e(m).name} · People` : "People";
  });
  var A = a2();
  Ct("popstate", vn, () => _(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = Je(A);
  dl(z, { title: "People" });
  var I = v(z, 2);
  Mt(I, 21, () => e(r)?.people ?? [], (G) => G.id, (G, $) => {
    var le = Hy(), Se = {};
    C(() => {
      Se !== (Se = e($).name) && (le.value = (le.__value = e($).name) ?? "");
    }), y(G, le);
  });
  var T = v(I, 2), P = f(T);
  {
    var j = (G) => {
      var $ = qy(), le = f($);
      C(() => L(le, `That did not work: ${e(s) ?? ""}`)), y(G, $);
    };
    X(P, (G) => {
      e(s) && G(j);
    });
  }
  var D = v(P, 2);
  {
    var O = (G) => {
      var $ = Yy();
      y(G, $);
    };
    X(D, (G) => {
      e(r)?.failed && G(O);
    });
  }
  var N = v(D, 2);
  {
    var B = (G) => {
      var $ = da(), le = Je($);
      {
        var Se = (H) => {
          var V = Wy();
          y(H, V);
        };
        X(le, (H) => {
          e(s) || H(Se);
        });
      }
      y(G, $);
    }, K = (G) => {
      var $ = Uy();
      y(G, $);
    }, q = (G) => {
      var $ = Ky(), le = Je($), Se = v(le, 2);
      ho(Se, () => e(m).id, (H) => {
        By(H, {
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
          onanswer: k,
          onfail: x
        });
      }), Q("click", le, () => S(null)), y(G, $);
    }, ne = (G) => {
      var $ = n2(), le = Je($);
      {
        var Se = (Ee) => {
          var Me = Zy();
          Mt(Me, 21, () => e(r).people, (Ue) => Ue.id, (Ue, Ye) => {
            var ct = Jy(), rt = f(ct);
            {
              var Tt = (ot) => {
                var xt = Gy();
                C(() => fe(xt, "src", `/f/${e(Ye).face ?? ""}`)), y(ot, xt);
              }, Ie = (ot) => {
                var xt = Xy();
                y(ot, xt);
              };
              X(rt, (ot) => {
                e(Ye).face ? ot(Tt) : ot(Ie, -1);
              });
            }
            var Qe = v(rt, 2), he = f(Qe), be = v(Qe, 2), Ae = f(be), Be = v(be, 2);
            {
              var nt = (ot) => {
                var xt = Vy(), re = f(xt);
                C((oe) => L(re, `${oe ?? ""} to check`), [() => _t(e(Ye).unsure)]), y(ot, xt);
              };
              X(Be, (ot) => {
                e(Ye).unsure && ot(nt);
              });
            }
            C(
              (ot) => {
                L(he, e(Ye).name), L(Ae, `${ot ?? ""} ${e(Ye).photos === 1 ? "photo" : "photos"}`);
              },
              [() => _t(e(Ye).photos)]
            ), Q("click", ct, () => S(e(Ye).id)), y(Ue, ct);
          }), y(Ee, Me);
        };
        X(le, (Ee) => {
          e(r).people.length && Ee(Se);
        });
      }
      var H = v(le, 2);
      {
        var V = (Ee) => {
          var Me = $y(), Ue = v(f(Me), 4);
          Mt(Ue, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (rt) => rt.grp, (rt, Tt) => {
            uu(rt, {
              get group() {
                return e(Tt);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var Ye = v(Ue, 2);
          {
            var ct = (rt) => {
              var Tt = Qy(), Ie = f(Tt), Qe = f(Ie);
              C((he) => L(Qe, `Show all ${he ?? ""}`), [() => _t(e(h).pets.length)]), Q("click", Ie, () => _(d, !0)), y(rt, Tt);
            };
            X(Ye, (rt) => {
              e(h).pets.length > a && !e(d) && rt(ct);
            });
          }
          y(Ee, Me);
        };
        X(H, (Ee) => {
          e(h).pets.length && Ee(V);
        });
      }
      var ee = v(H, 2), U = f(ee), _e = f(U), xe = v(U, 2), de = f(xe);
      {
        var ie = (Ee) => {
          var Me = gn("Finding more photos of the people you named…");
          y(Ee, Me);
        }, pe = (Ee) => {
          var Me = gn();
          C((Ue) => L(Me, `${Ue ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => _t(e(h).likely.length)]), y(Ee, Me);
        }, Xe = (Ee) => {
          var Me = gn("Everybody you seem to know has a name.");
          y(Ee, Me);
        };
        X(de, (Ee) => {
          e(r).matching ? Ee(ie) : e(h).likely.length ? Ee(pe, 1) : Ee(Xe, -1);
        });
      }
      var ge = v(xe, 2);
      Mt(ge, 17, () => e(p).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Me) => {
        uu(Ee, {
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
      var Te = v(ge, 2), ce = f(Te);
      {
        var ye = (Ee) => {
          var Me = e2();
          Q("click", Me, () => _(c, e(c) + iu)), y(Ee, Me);
        };
        X(ce, (Ee) => {
          e(p).length > e(c) && Ee(ye);
        });
      }
      var Ve = v(ce, 2);
      {
        var it = (Ee) => {
          var Me = t2(), Ue = f(Me);
          C((Ye) => L(Ue, `Include ${Ye ?? ""} who look like strangers`), [() => _t(e(h).others.length)]), Q("click", Me, () => _(u, !0)), y(Ee, Me);
        };
        X(Ve, (Ee) => {
          e(h).others.length && !e(u) && Ee(it);
        });
      }
      C(() => L(_e, e(r).people.length ? "Who else is here" : "Who is here")), y(G, $);
    };
    X(N, (G) => {
      e(r) === null ? G(B) : e(r).ready ? e(m) ? G(q, 2) : G(ne, -1) : G(K, 1);
    });
  }
  y(n, A), Dt();
}
jt(["click"]);
rg();
Si();
const s2 = { "/add": np, "/people": r2, "/out": wy };
ph(s2[location.pathname] ?? Jw, { target: document.getElementById("app") });
