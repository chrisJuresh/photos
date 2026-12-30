var il = Array.isArray, mf = Array.prototype.indexOf, Yo = Array.prototype.includes, cl = Array.from, wf = Object.defineProperty, zr = Object.getOwnPropertyDescriptor, _f = Object.getOwnPropertyDescriptors, Su = Object.prototype, bf = Array.prototype, _i = Object.getPrototypeOf, Zi = Object.isExtensible;
function Ss(n) {
  return typeof n == "function";
}
const $t = () => {
};
function yf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Mu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function bi(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function cs(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Yn = 2, Ls = 4, ul = 8, Eu = 1 << 24, za = 16, Ca = 32, _r = 64, Wl = 128, Oa = 512, Ln = 1024, Nn = 2048, qa = 4096, ia = 8192, xa = 16384, gs = 32768, Yl = 1 << 25, br = 65536, Ko = 1 << 17, xf = 1 << 18, qs = 1 << 19, kf = 1 << 20, Qa = 1 << 25, hs = 65536, Go = 1 << 21, Rs = 1 << 22, Or = 1 << 23, Cr = Symbol("$state"), Tu = Symbol("legacy props"), Sf = Symbol(""), Au = Symbol("attributes"), Kl = Symbol("class"), Gl = Symbol("style"), Xl = Symbol("text"), Do = Symbol("form reset"), _o = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Mf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Ru(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ef() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Tf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Af(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Rf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Pf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function zf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Of(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Cf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Lf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Nf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function If() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Df = 1, jf = 2, Pu = 4, Ff = 8, Bf = 16, Hf = 1, qf = 4, Uf = 8, Wf = 16, Yf = 1, Kf = 2, Gf = 4, zu = 1, Xf = 2, Cn = Symbol("uninitialized"), Vf = "http://www.w3.org/1999/xhtml";
function Jf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Zf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Qf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ou(n) {
  return n === this.v;
}
function $f(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Cu(n) {
  return !$f(n, this.v);
}
const eh = [];
function Qi(n, t = !1, a = !1) {
  return jo(n, /* @__PURE__ */ new Map(), "", eh, null, a);
}
function jo(n, t, a, r, s = null, o = !1) {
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
    if (il(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = jo(u, t, a, r, null, o));
      }
      return i;
    }
    if (_i(n) === Su) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = jo(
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
      return jo(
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
let Vn = null;
function Ns(n) {
  Vn = n;
}
function Dt(n, t = !1, a) {
  Vn = {
    p: Vn,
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
function jt(n) {
  var t = (
    /** @type {ComponentContext} */
    Vn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      ed(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Vn = t.p, n ?? /** @type {T} */
  {};
}
function Lu() {
  return !0;
}
let ss = [];
function Nu() {
  var n = ss;
  ss = [], yf(n);
}
function Fa(n) {
  if (ss.length === 0 && !co) {
    var t = ss;
    queueMicrotask(() => {
      t === ss && Nu();
    });
  }
  ss.push(n);
}
function th() {
  for (; ss.length > 0; )
    Nu();
}
function Iu(n) {
  var t = Gt;
  if (t === null)
    return Qt.f |= Or, n;
  if ((t.f & gs) === 0 && (t.f & Ls) === 0)
    throw n;
  Pr(n, t);
}
function Pr(n, t) {
  if (!(t !== null && (t.f & xa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Wl) !== 0) {
        if ((t.f & gs) === 0)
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
const nh = -7169;
function An(n, t) {
  n.f = n.f & nh | t;
}
function yi(n) {
  (n.f & Oa) !== 0 || n.deps === null ? An(n, Ln) : An(n, qa);
}
function Du(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Yn) === 0 || (t.f & hs) === 0 || (t.f ^= hs, Du(
        /** @type {Derived} */
        t.deps
      ));
}
function ju(n, t, a) {
  (n.f & Nn) !== 0 ? t.add(n) : (n.f & qa) !== 0 && a.add(n), Du(n.deps), An(n, Ln);
}
let Ao = !1;
function ah(n) {
  var t = Ao;
  try {
    return Ao = !1, [n(), Ao];
  } finally {
    Ao = t;
  }
}
function dl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Fa(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let $i = !1;
function rh() {
  $i || ($i = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Do]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function sh(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  xo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function nr(n) {
  var t = Qt, a = Gt;
  La(null), tr(null);
  try {
    return n();
  } finally {
    La(t), tr(a);
  }
}
function Fu(n, t, a, r = a) {
  n.addEventListener(t, () => nr(a));
  const s = (
    /** @type {any} */
    n[Do]
  );
  s ? n[Do] = () => {
    s(), r(!0);
  } : n[Do] = () => r(!0), rh();
}
function Bu(n) {
  let t = 0, a = vs(0), r;
  return () => {
    Ei() && (e(a), ko(() => (t === 0 && (r = gn(() => n(() => uo(a)))), t += 1, () => {
      Fa(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, uo(a));
      });
    })));
  };
}
var oh = br | qs;
function lh(n, t, a, r) {
  new ih(n, t, a, r);
}
class ih {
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
  #p = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #g = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #w = Bu(() => (this.#d = vs(this.#p), () => {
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
      l.b = this, l.f |= Wl, r(o);
    }, this.parent = /** @type {Effect} */
    Gt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ws(() => {
      this.#h();
    }, oh);
  }
  #m() {
    try {
      this.#o = Ra(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    Fa(s), a && (this.#i = Ra(() => {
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
        Qf();
        return;
      }
      a = !0, r && If(), this.#i !== null && ds(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Pr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Ra(() => t(this.#e)), Fa(() => {
      var a = this.#s = document.createDocumentFragment(), r = gr();
      a.append(r), this.#o = this.#v(() => Ra(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ds(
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
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#p = 0, this.#o = Ra(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ai(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ra(() => a(this.#e));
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
    this.is_pending = !1, t.transfer_effects(this.#f, this.#g);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    ju(t, this.#f, this.#g);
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
    var a = Gt, r = Qt, s = Vn;
    tr(this.#r), La(this.#r), Ns(this.#r.ctx);
    try {
      return Lr.ensure(), t();
    } catch (o) {
      return Iu(o), null;
    } finally {
      tr(a), La(r), Ns(s);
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
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && ds(this.#a, () => {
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
    this.#k(t, a), this.#p += t, !(!this.#d || this.#u) && (this.#u = !0, Fa(() => {
      this.#u = !1, this.#d && Is(this.#d, this.#p);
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
    this.#o && (ma(this.#o), this.#o = null), this.#a && (ma(this.#a), this.#a = null), this.#i && (ma(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Ra(() => {
            var i = (
              /** @type {Effect} */
              Gt
            );
            i.b = this, i.f |= Wl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Pr(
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
        Pr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Pr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function ch(n, t, a, r) {
  const s = vo;
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), c = uh(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & xa) === 0) {
      c();
      try {
        r([...l, ...w]);
      } catch (S) {
        Pr(S, i);
      }
      Xo();
    }
  }
  var m = Hu();
  if (a.length === 0) {
    u.then(() => d([])).finally(m);
    return;
  }
  function v() {
    Promise.all(a.map((w) => /* @__PURE__ */ dh(w))).then(d).catch((w) => Pr(w, i)).finally(m);
  }
  u ? u.then(() => {
    c(), v(), Xo();
  }) : v();
}
function uh() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = Qt, a = Vn, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    tr(n), La(t), Ns(a), o && (n.f & xa) === 0 && (r?.activate(), r?.apply());
  };
}
function Xo(n = !0) {
  tr(null), La(null), Ns(null), n && Kt?.deactivate();
}
function Hu() {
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
function vo(n) {
  var t = Yn | Nn;
  return Gt !== null && (Gt.f |= qs), {
    ctx: Vn,
    deps: null,
    effects: null,
    equals: Ou,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Cn
    ),
    wv: 0,
    parent: Gt,
    ac: null
  };
}
const no = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function dh(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Gt
  );
  r === null && Ef();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = vs(
    /** @type {V} */
    Cn
  ), l = !Qt, i = /* @__PURE__ */ new Set();
  return Eh(() => {
    var c = (
      /** @type {Effect} */
      Gt
    ), u = Mu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (w) => {
        w !== _o && u.reject(w);
      }).finally(Xo);
    } catch (w) {
      u.reject(w), Xo();
    }
    var d = (
      /** @type {Batch} */
      Kt
    );
    if (l) {
      if ((c.f & gs) !== 0)
        var m = Hu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(no);
      else
        for (const w of i.values())
          w.reject(no);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (w, S = void 0) => {
      m?.(), i.delete(u), S !== no && (d.activate(), S ? (o.f |= Or, Is(o, S)) : ((o.f & Or) !== 0 && (o.f ^= Or), Is(o, w)), d.deactivate());
    };
    u.promise.then(v, (w) => v(null, w || "unknown"));
  }), xo(() => {
    for (const c of i)
      c.reject(no);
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
  const t = /* @__PURE__ */ vo(n);
  return sd(t), t;
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  const t = /* @__PURE__ */ vo(n);
  return t.equals = Cu, t;
}
function fh(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      ma(
        /** @type {Effect} */
        t[a]
      );
  }
}
function xi(n) {
  var t, a = Gt, r = n.parent;
  if (!yr && r !== null && n.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (xa | ia)) !== 0)
    return Jf(), n.v;
  tr(r);
  try {
    n.f &= ~hs, fh(n), t = cd(n);
  } finally {
    tr(a);
  }
  return t;
}
function qu(n) {
  var t = xi(n);
  if (!n.equals(t) && (n.wv = ld(), (!Kt?.is_fork || n.deps === null) && (Kt !== null ? (Kt.capture(n, t, !0), Vl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    An(n, Ln);
    return;
  }
  yr || (Ba !== null ? (Ei() || Kt?.is_fork) && Ba.set(n, t) : yi(n));
}
function hh(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && nr(() => {
        t.ac.abort(_o), t.ac = null;
      }), t.fn !== null && (t.teardown = $t), po(t, 0), Ti(t));
}
function Uu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Ds(t);
}
let bl = null, ws = null, Kt = null, Vl = null, Ba = null, Jl = null, co = !1, yl = !1, Ms = null, Fo = null;
var ec = 0;
let vh = 1;
class Lr {
  id = vh++;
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
  #p = [];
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
  #g = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    ws === null ? bl = ws = this : (ws.#t = this, this.#n = ws), ws = this;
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
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#g.delete(t);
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
        An(s, qa), a(s);
    }
    this.#g.add(t);
  }
  #m() {
    this.#e = !0, ec++ > 1e3 && (this.#v(), gh());
    for (const c of this.#c)
      this.#u.delete(c), An(c, Nn), this.schedule(c);
    for (const c of this.#u)
      An(c, qa), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Ms = [], r = [], s = Fo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Ku(c), this.#w() || this.discard(), u;
      }
    if (Kt = null, s.length > 0) {
      var o = Lr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ms = null, Fo = null, this.#w()) {
      this.#h(r), this.#h(a);
      for (const [c, u] of this.#f)
        Yu(c, u);
      s.length > 0 && /** @type {unknown} */
      Kt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Vl = this, tc(r), tc(a), Vl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Kt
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
      var o = s.f, l = (o & (Ca | _r)) !== 0, i = l && (o & Ln) !== 0, c = i || (o & ia) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Ln : (o & Ls) !== 0 ? a.push(s) : So(s) && ((o & za) !== 0 && this.#u.add(s), Ds(s));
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
      if (s !== null && !((r.f & Yn) !== 0 && (r.f & (Nn | qa)) === 0))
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
            o & (Rs | za) && !this.async_deriveds.has(l) && (this.#u.delete(l), An(l, Nn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#v(), Kt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var a = 0; a < t.length; a += 1)
      ju(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Or) === 0 && (this.current.set(t, [a, r]), Ba?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Kt = this;
  }
  deactivate() {
    Kt = null, Ba = null;
  }
  flush() {
    try {
      yl = !0, Kt = this, this.#m();
    } finally {
      ec = 0, Jl = null, Ms = null, Fo = null, yl = !1, Kt = null, Ba = null, us.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(no);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#p.push(t);
  }
  #b() {
    for (let m = bl; m !== null; m = m.#t) {
      var t = m.id < this.id, a = [];
      for (const [v, [w, S]] of this.current) {
        if (m.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            m.current.get(v)[0]
          );
          if (t && w !== r)
            m.current.set(v, [w, S]);
          else
            continue;
        }
        a.push(v);
      }
      if (t)
        for (const [v, w] of this.async_deriveds) {
          const S = m.async_deriveds.get(v);
          S && w.promise.then(S.resolve).catch(S.reject);
        }
      var s = [...m.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        m.current.get(v)[1]
      );
      if (!(!m.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && m.discard();
        else if (a.length > 0) {
          if (t)
            for (const v of this.#g)
              m.unskip_effect(v, (w) => {
                (w.f & (za | Rs)) !== 0 ? m.schedule(w) : m.#h([w]);
              });
          m.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Wu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...m.current].filter(([v, w]) => {
            const S = this.current.get(v);
            return S ? S[0] !== w[0] || S[1] !== w[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#p)
              (v.f & (xa | ia | Ko)) === 0 && ki(v, u, i) && ((v.f & (Rs | za)) !== 0 ? (An(v, Nn), m.schedule(v)) : m.#c.add(v));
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
    return (this.#i ??= Mu()).promise;
  }
  static ensure() {
    if (Kt === null) {
      const t = Kt = new Lr();
      !yl && !co && Fa(() => {
        t.#e || t.flush();
      });
    }
    return Kt;
  }
  apply() {
    {
      Ba = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Jl = t, t.b?.is_pending && (t.f & (Ls | ul | Eu)) !== 0 && (t.f & gs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ms !== null && a === Gt && (Qt === null || (Qt.f & Yn) === 0))
        return;
      if ((r & (_r | Ca)) !== 0) {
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
      t === null ? bl = a : t.#t = a, a === null ? ws = t : a.#n = t, this.linked = !1;
    }
  }
}
function ph(n) {
  var t = co;
  co = !0;
  try {
    for (var a; ; ) {
      if (th(), Kt === null)
        return (
          /** @type {T} */
          a
        );
      Kt.flush();
    }
  } finally {
    co = t;
  }
}
function gh() {
  try {
    zf();
  } catch (n) {
    Pr(n, Jl);
  }
}
let dr = null;
function tc(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (xa | ia)) === 0 && So(r) && (dr = /* @__PURE__ */ new Set(), Ds(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && nd(r), dr?.size > 0)) {
        us.clear();
        for (const s of dr) {
          if ((s.f & (xa | ia)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            dr.has(l) && (dr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (xa | ia)) === 0 && Ds(c);
          }
        }
        dr.clear();
      }
    }
    dr = null;
  }
}
function Wu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Yn) !== 0 ? Wu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Rs | za)) !== 0 && (o & Nn) === 0 && ki(s, t, r) && (An(s, Nn), Si(
        /** @type {Effect} */
        s
      ));
    }
}
function ki(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Yo.call(t, s))
        return !0;
      if ((s.f & Yn) !== 0 && ki(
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
function Si(n) {
  Kt.schedule(n);
}
function Yu(n, t) {
  if (!((n.f & Ca) !== 0 && (n.f & Ln) !== 0)) {
    (n.f & Nn) !== 0 ? t.d.push(n) : (n.f & qa) !== 0 && t.m.push(n), An(n, Ln);
    for (var a = n.first; a !== null; )
      Yu(a, t), a = a.next;
  }
}
function Ku(n) {
  An(n, Ln);
  for (var t = n.first; t !== null; )
    Ku(t), t = t.next;
}
let Vo = /* @__PURE__ */ new Set();
const us = /* @__PURE__ */ new Map();
let Gu = !1;
function vs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Ou,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function V(n, t) {
  const a = vs(n);
  return sd(a), a;
}
// @__NO_SIDE_EFFECTS__
function mh(n, t = !1, a = !0) {
  const r = vs(n);
  return t || (r.equals = Cu), r;
}
function g(n, t, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ha || (Qt.f & Ko) !== 0) && Lu() && (Qt.f & (Yn | za | Rs | Ko)) !== 0 && (er === null || !er.has(n)) && Nf();
  let r = a ? Wt(t) : t;
  return Is(n, r, Fo);
}
function Is(n, t, a = null) {
  if (!n.equals(t)) {
    us.set(n, yr ? t : n.v);
    var r = Lr.ensure();
    if (r.capture(n, t), (n.f & Yn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Nn) !== 0 && xi(s), Ba === null && yi(s);
    }
    n.wv = ld(), Xu(n, Nn, a), Gt !== null && (Gt.f & Ln) !== 0 && (Gt.f & (Ca | _r)) === 0 && (Ta === null ? Rh([n]) : Ta.push(n)), !r.is_fork && Vo.size > 0 && !Gu && wh();
  }
  return t;
}
function wh() {
  Gu = !1;
  for (const n of Vo) {
    (n.f & Ln) !== 0 && An(n, qa);
    let t;
    try {
      t = So(n);
    } catch {
      t = !0;
    }
    t && Ds(n);
  }
  Vo.clear();
}
function Mi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return g(n, a), r;
}
function uo(n) {
  g(n, n.v + 1);
}
function Xu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Nn) === 0;
      if (c && An(l, t), (i & Ko) !== 0)
        Vo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Yn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ba?.delete(u), (i & hs) === 0 && (i & Oa && (Gt === null || (Gt.f & Go) === 0) && (l.f |= hs), Xu(u, qa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & za) !== 0 && dr !== null && dr.add(d), a !== null ? a.push(d) : Si(d);
      }
    }
}
function Wt(n) {
  if (typeof n != "object" || n === null || Cr in n)
    return n;
  const t = _i(n);
  if (t !== Su && t !== bf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = il(n), s = /* @__PURE__ */ V(0), o = fs, l = (i) => {
    if (fs === o)
      return i();
    var c = Qt, u = fs;
    La(null), rc(o);
    var d = i();
    return La(c), rc(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Cf();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var m = /* @__PURE__ */ V(u.value);
          return a.set(c, m), m;
        }) : g(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ V(Cn));
            a.set(c, d), uo(s);
          }
        } else
          g(u, Cn), uo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Cr)
          return n;
        var d = a.get(c), m = c in i;
        if (d === void 0 && (!m || zr(i, c)?.writable) && (d = l(() => {
          var w = Wt(m ? i[c] : Cn), S = /* @__PURE__ */ V(w);
          return S;
        }), a.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === Cn ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var m = a.get(c), v = m?.v;
          if (m !== void 0 && v !== Cn)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === Cr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Cn || Reflect.has(i, c);
        if (u !== void 0 || Gt !== null && (!d || zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Wt(i[c]) : Cn, w = /* @__PURE__ */ V(v);
            return w;
          }), a.set(c, u));
          var m = e(u);
          if (m === Cn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var m = a.get(c), v = c in i;
        if (r && c === "length")
          for (var w = u; w < /** @type {Source<number>} */
          m.v; w += 1) {
            var S = a.get(w + "");
            S !== void 0 ? g(S, Cn) : w in i && (S = l(() => /* @__PURE__ */ V(Cn)), a.set(w + "", S));
          }
        if (m === void 0)
          (!v || zr(i, c)?.writable) && (m = l(() => /* @__PURE__ */ V(void 0)), g(m, Wt(u)), a.set(c, m));
        else {
          v = m.v !== Cn;
          var b = l(() => Wt(u));
          g(m, b);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              a.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= y.v && g(y, k + 1);
          }
          uo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((m) => {
          var v = a.get(m);
          return v === void 0 || v.v !== Cn;
        });
        for (var [u, d] of a)
          d.v !== Cn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Lf();
      }
    }
  );
}
function nc(n) {
  try {
    if (n !== null && typeof n == "object" && Cr in n)
      return n[Cr];
  } catch {
  }
  return n;
}
function _h(n, t) {
  return Object.is(nc(n), nc(t));
}
var mn, Vu, Ju, Zu, Qu;
function bh() {
  if (mn === void 0) {
    mn = window, Vu = document, Ju = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Zu = zr(t, "firstChild").get, Qu = zr(t, "nextSibling").get, Zi(n) && (n[Kl] = void 0, n[Au] = null, n[Gl] = void 0, n.__e = void 0), Zi(a) && (a[Xl] = void 0);
  }
}
function gr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function fr(n) {
  return (
    /** @type {TemplateNode | null} */
    Zu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function yo(n) {
  return (
    /** @type {TemplateNode | null} */
    Qu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ fr(n);
}
function Xe(n, t = !1) {
  {
    var a = /* @__PURE__ */ fr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ yo(a) : a;
  }
}
function h(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ yo(r);
  return r;
}
function yh(n) {
  n.textContent = "";
}
function $u() {
  return !1;
}
function xh(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function kh(n) {
  Gt === null && (Qt === null && Pf(), Rf()), yr && Af();
}
function Sh(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function xr(n, t) {
  var a = Gt;
  a !== null && (a.f & ia) !== 0 && (n |= ia);
  var r = {
    ctx: Vn,
    deps: null,
    nodes: null,
    f: n | Nn | Oa,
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
  if ((n & Ls) !== 0)
    Ms !== null ? Ms.push(r) : Lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ds(r);
    } catch (l) {
      throw ma(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & qs) === 0 && (s = s.first, (n & za) !== 0 && (n & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && Sh(s, a), Qt !== null && (Qt.f & Yn) !== 0 && (n & _r) === 0)) {
    var o = (
      /** @type {Derived} */
      Qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ei() {
  return Qt !== null && !Ha;
}
function xo(n) {
  const t = xr(ul, null);
  return An(t, Ln), t.teardown = n, t;
}
function zt(n) {
  kh();
  var t = (
    /** @type {Effect} */
    Gt.f
  ), a = !Qt && (t & Ca) !== 0 && Vn !== null && !Vn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Vn
    );
    (r.e ??= []).push(n);
  } else
    return ed(n);
}
function ed(n) {
  return xr(Ls | kf, n);
}
function Mh(n) {
  Lr.ensure();
  const t = xr(_r | qs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ds(t, () => {
      ma(t), r(void 0);
    }) : (ma(t), r(void 0));
  });
}
function Us(n) {
  return xr(Ls, n);
}
function Eh(n) {
  return xr(Rs | qs, n);
}
function ko(n, t = 0) {
  return xr(ul | t, n);
}
function D(n, t = [], a = [], r = []) {
  ch(r, t, a, (s) => {
    xr(ul, () => {
      n(...s.map(e));
    });
  });
}
function Ws(n, t = 0) {
  var a = xr(za | t, n);
  return a;
}
function Ra(n) {
  return xr(Ca | qs, n);
}
function td(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = yr, r = Qt;
    ac(!0), La(null);
    try {
      t.call(null);
    } finally {
      ac(a), La(r);
    }
  }
}
function Ti(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && nr(() => {
      s.abort(_o);
    });
    var r = a.next;
    (a.f & _r) !== 0 ? a.parent = null : ma(a, t), a = r;
  }
}
function Th(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Ca) === 0 && ma(t), t = a;
  }
}
function ma(n, t = !0) {
  var a = !1;
  (t || (n.f & xf) !== 0) && n.nodes !== null && n.nodes.end !== null && (Ah(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Yl, Ti(n, t && !a), po(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  td(n), n.f ^= Yl, n.f |= xa;
  var s = n.parent;
  s !== null && s.first !== null && nd(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Ah(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ yo(n);
    n.remove(), n = a;
  }
}
function nd(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ds(n, t, a = !0) {
  var r = [];
  ad(n, r, !0);
  var s = () => {
    a && ma(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function ad(n, t, a) {
  if ((n.f & ia) === 0) {
    n.f ^= ia;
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
        (s.f & Ca) !== 0 && (n.f & za) !== 0;
        ad(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Jo(n) {
  rd(n, !0);
}
function rd(n, t) {
  if ((n.f & ia) !== 0) {
    n.f ^= ia, (n.f & Ln) === 0 && (An(n, Nn), Lr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & br) !== 0 || (a.f & Ca) !== 0;
      rd(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Ai(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ yo(a);
      t.append(a), a = s;
    }
}
let Bo = !1, yr = !1;
function ac(n) {
  yr = n;
}
let Qt = null, Ha = !1;
function La(n) {
  Qt = n;
}
let Gt = null;
function tr(n) {
  Gt = n;
}
let er = null;
function sd(n) {
  Qt !== null && (er ??= /* @__PURE__ */ new Set()).add(n);
}
let pa = null, ya = 0, Ta = null;
function Rh(n) {
  Ta = n;
}
let od = 1, os = 0, fs = os;
function rc(n) {
  fs = n;
}
function ld() {
  return ++od;
}
function So(n) {
  var t = n.f;
  if ((t & Nn) !== 0)
    return !0;
  if (t & Yn && (n.f &= ~hs), (t & qa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (So(
        /** @type {Derived} */
        o
      ) && qu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Oa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ba === null && An(n, Ln);
  }
  return !1;
}
function id(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(er !== null && er.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Yn) !== 0 ? id(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? An(o, Nn) : (o.f & Ln) !== 0 && An(o, qa), Si(
        /** @type {Effect} */
        o
      ));
    }
}
function cd(n) {
  var t = pa, a = ya, r = Ta, s = Qt, o = er, l = Vn, i = Ha, c = fs, u = n.f;
  pa = /** @type {null | Value[]} */
  null, ya = 0, Ta = null, Qt = (u & (Ca | _r)) === 0 ? n : null, er = null, Ns(n.ctx), Ha = !1, fs = ++os, n.ac !== null && (nr(() => {
    n.ac.abort(_o);
  }), n.ac = null);
  try {
    n.f |= Go;
    var d = (
      /** @type {Function} */
      n.fn
    ), m = d();
    n.f |= gs;
    var v = n.deps, w = Kt?.is_fork;
    if (pa !== null) {
      var S;
      if (w || po(n, ya), v !== null && ya > 0)
        for (v.length = ya + pa.length, S = 0; S < pa.length; S++)
          v[ya + S] = pa[S];
      else
        n.deps = v = pa;
      if (Ei() && (n.f & Oa) !== 0)
        for (S = ya; S < v.length; S++)
          (v[S].reactions ??= []).push(n);
    } else !w && v !== null && ya < v.length && (po(n, ya), v.length = ya);
    if (Lu() && Ta !== null && !Ha && v !== null && (n.f & (Yn | qa | Nn)) === 0)
      for (S = 0; S < /** @type {Source[]} */
      Ta.length; S++)
        id(
          Ta[S],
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
      Ta !== null && (r === null ? r = Ta : r.push(.../** @type {Source[]} */
      Ta));
    }
    return (n.f & Or) !== 0 && (n.f ^= Or), m;
  } catch (b) {
    return Iu(b);
  } finally {
    n.f ^= Go, pa = t, ya = a, Ta = r, Qt = s, er = o, Ns(l), Ha = i, fs = c;
  }
}
function Ph(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = mf.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Yn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (pa === null || !Yo.call(pa, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Oa) !== 0 && (o.f ^= Oa, o.f &= ~hs), o.v !== Cn && yi(o), o.ac !== null && nr(() => {
      o.ac.abort(_o), o.ac = null, An(o, Nn);
    }), hh(o), po(o, 0);
  }
}
function po(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Ph(n, a[r]);
}
function Ds(n) {
  var t = n.f;
  if ((t & xa) === 0) {
    An(n, Ln);
    var a = Gt, r = Bo;
    Gt = n, Bo = (t & (Ca | _r)) === 0;
    try {
      (t & (za | Eu)) !== 0 ? Th(n) : Ti(n), td(n);
      var s = cd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = od;
      var o;
    } finally {
      Bo = r, Gt = a;
    }
  }
}
async function Nr() {
  await Promise.resolve(), ph();
}
function e(n) {
  var t = n.f, a = (t & Yn) !== 0;
  if (Qt !== null && !Ha) {
    var r = Gt !== null && (Gt.f & xa) !== 0;
    if (!r && (er === null || !er.has(n))) {
      var s = Qt.deps;
      if ((Qt.f & Go) !== 0)
        n.rv < os && (n.rv = os, pa === null && s !== null && s[ya] === n ? ya++ : pa === null ? pa = [n] : pa.push(n));
      else {
        Qt.deps ??= [], Yo.call(Qt.deps, n) || Qt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Qt] : Yo.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (yr && us.has(n))
    return us.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (yr) {
      var i = l.v;
      return ((l.f & Ln) === 0 && l.reactions !== null || dd(l)) && (i = xi(l)), us.set(l, i), i;
    }
    var c = (l.f & Oa) === 0 && !Ha && Qt !== null && (Bo || (Qt.f & Oa) !== 0), u = (l.f & gs) === 0;
    So(l) && (c && (l.f |= Oa), qu(l)), c && !u && (Uu(l), ud(l));
  }
  if (Ba?.has(n))
    return Ba.get(n);
  if ((n.f & Or) !== 0)
    throw n.v;
  return n.v;
}
function ud(n) {
  if (n.f |= Oa, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Yn) !== 0 && (t.f & Oa) === 0 && (Uu(
        /** @type {Derived} */
        t
      ), ud(
        /** @type {Derived} */
        t
      ));
}
function dd(n) {
  if (n.v === Cn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (us.has(t) || (t.f & Yn) !== 0 && dd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function gn(n) {
  var t = Ha;
  try {
    return Ha = !0, n();
  } finally {
    Ha = t;
  }
}
const zh = ["touchstart", "touchmove"];
function Oh(n) {
  return zh.includes(n);
}
const ao = Symbol("events"), fd = /* @__PURE__ */ new Set(), Zl = /* @__PURE__ */ new Set();
function hd(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Ql.call(t, o), !o.cancelBubble)
      return nr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Fa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Ch(n, t, a, r = {}) {
  var s = hd(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ot(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = hd(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && xo(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[ao] ??= {})[n] = a;
}
function qt(n) {
  for (var t = 0; t < n.length; t++)
    fd.add(n[t]);
  for (var a of Zl)
    a(n);
}
let sc = null;
function Ql(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  sc = n;
  var l = 0, i = sc === n && n[ao];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[ao] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    wf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, m = Gt;
    La(null), tr(null);
    try {
      for (var v, w = []; o !== null && o !== t; ) {
        try {
          var S = o[ao]?.[r];
          S != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && S.call(o, n);
        } catch (b) {
          v ? w.push(b) : v = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let b of w)
          queueMicrotask(() => {
            throw b;
          });
        throw v;
      }
    } finally {
      n[ao] = t, delete n.currentTarget, La(d), tr(m);
    }
  }
}
const Lh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Nh(n) {
  return (
    /** @type {string} */
    Lh?.createHTML(n) ?? n
  );
}
function vd(n) {
  var t = xh("template");
  return t.innerHTML = Nh(n.replaceAll("<!>", "<!---->")), t.content;
}
function js(n, t) {
  var a = (
    /** @type {Effect} */
    Gt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & zu) !== 0, r = (t & Xf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = vd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ fr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Ju ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      js(i, c);
    } else
      js(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Ih(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & zu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        vd(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ fr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ fr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ fr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ fr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(u)
      ), m = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      js(d, m);
    } else
      js(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Jn(n, t) {
  return /* @__PURE__ */ Ih(n, t, "svg");
}
function fn(n = "") {
  {
    var t = gr(n + "");
    return js(t, t), t;
  }
}
function ea() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = gr();
  return n.append(t, a), js(t, a), n;
}
function _(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let $l = !0;
function I(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Xl] ??= n.nodeValue) && (n[Xl] = a, n.nodeValue = `${a}`);
}
function Dh(n, t) {
  return jh(n, t);
}
const Ro = /* @__PURE__ */ new Map();
function jh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  bh();
  var c = void 0, u = Mh(() => {
    var d = a ?? t.appendChild(gr());
    lh(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (w) => {
        Dt({});
        var S = (
          /** @type {ComponentContext} */
          Vn
        );
        o && (S.c = o), s && (r.$$events = s), $l = l, c = n(w, r) || {}, $l = !0, jt();
      },
      i
    );
    var m = /* @__PURE__ */ new Set(), v = (w) => {
      for (var S = 0; S < w.length; S++) {
        var b = w[S];
        if (!m.has(b)) {
          m.add(b);
          var p = Oh(b);
          for (const A of [t, document]) {
            var y = Ro.get(A);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Ro.set(A, y));
            var k = y.get(b);
            k === void 0 ? (A.addEventListener(b, Ql, { passive: p }), y.set(b, 1)) : y.set(b, k + 1);
          }
        }
      }
    };
    return v(cl(fd)), Zl.add(v), () => {
      for (var w of m)
        for (const p of [t, document]) {
          var S = (
            /** @type {Map<string, number>} */
            Ro.get(p)
          ), b = (
            /** @type {number} */
            S.get(w)
          );
          --b == 0 ? (p.removeEventListener(w, Ql), S.delete(w), S.size === 0 && Ro.delete(p)) : S.set(w, b);
        }
      Zl.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Fh.set(c, u), c;
}
let Fh = /* @__PURE__ */ new WeakMap();
class fl {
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
        Jo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Jo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (ma(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Ai(l, u), u.append(gr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            ma(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ds(l, i, !1)) : i();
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
      a.includes(r) || (ma(s.effect), this.#t.delete(r));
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
    ), s = $u();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = gr();
        o.append(l), this.#t.set(t, {
          effect: Ra(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Ra(() => a(this.anchor))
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
  var r = new fl(n), s = a ? br : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ws(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Bh = Symbol("NaN");
function go(n, t, a) {
  var r = new fl(n);
  Ws(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Bh), r.ensure(s, a);
  });
}
function ja(n, t) {
  return t;
}
function Hh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let m = t[i];
    ds(
      m,
      () => {
        if (o) {
          if (o.pending.delete(m), o.done.add(m), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ei(n, cl(o.done)), v.delete(o), v.size === 0 && (n.outrogroups = null);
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
      yh(d), d.append(u), n.items.clear();
    }
    ei(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ei(n, t, a = !0) {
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
      Ai(o, l);
    } else
      ma(t[s], a);
  }
}
var oc;
function St(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Pu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(gr());
  }
  var d = null, m = /* @__PURE__ */ bo(() => {
    var A = a();
    return (
      /** @type {V[]} */
      il(A) ? A : A == null ? [] : cl(A)
    );
  }), v, w = /* @__PURE__ */ new Map(), S = !0;
  function b(A) {
    (k.effect.f & xa) === 0 && (k.pending.delete(A), k.fallback = d, qh(k, v, l, t, r), d !== null && (v.length === 0 ? (d.f & Qa) === 0 ? Jo(d) : (d.f ^= Qa, ro(d, null, l)) : ds(d, () => {
      d = null;
    })));
  }
  function p(A) {
    k.pending.delete(A);
  }
  var y = Ws(() => {
    v = /** @type {V[]} */
    e(m);
    for (var A = v.length, z = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      Kt
    ), T = $u(), P = 0; P < A; P += 1) {
      var C = v[P], L = r(C, P), E = S ? null : i.get(L);
      E ? (E.v && Is(E.v, C), E.i && Is(E.i, P), T && N.unskip_effect(E.e)) : (E = Uh(
        i,
        S ? l : oc ??= gr(),
        C,
        L,
        P,
        s,
        t,
        a
      ), S || (E.e.f |= Qa), i.set(L, E)), z.add(L);
    }
    if (A === 0 && o && !d && (S ? d = Ra(() => o(l)) : (d = Ra(() => o(oc ??= gr())), d.f |= Qa)), A > z.size && Tf(), !S)
      if (w.set(N, z), T) {
        for (const [F, H] of i)
          z.has(F) || N.skip_effect(H.e);
        N.oncommit(b), N.ondiscard(p);
      } else
        b(N);
    e(m);
  }), k = { effect: y, items: i, pending: w, outrogroups: null, fallback: d };
  S = !1;
}
function $s(n) {
  for (; n !== null && (n.f & Ca) === 0; )
    n = n.next;
  return n;
}
function qh(n, t, a, r, s) {
  var o = (r & Ff) !== 0, l = t.length, i = n.items, c = $s(n.effect.first), u, d = null, m, v = [], w = [], S, b, p, y;
  if (o)
    for (y = 0; y < l; y += 1)
      S = t[y], b = s(S, y), p = /** @type {EachItem} */
      i.get(b).e, (p.f & Qa) === 0 && (p.nodes?.a?.measure(), (m ??= /* @__PURE__ */ new Set()).add(p));
  for (y = 0; y < l; y += 1) {
    if (S = t[y], b = s(S, y), p = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const E of n.outrogroups)
        E.pending.delete(p), E.done.delete(p);
    if ((p.f & ia) !== 0 && (Jo(p), o && (p.nodes?.a?.unfix(), (m ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Qa) !== 0)
      if (p.f ^= Qa, p === c)
        ro(p, null, a);
      else {
        var k = d ? d.next : c;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Tr(n, d, p), Tr(n, p, k), ro(p, k, a), d = p, v = [], w = [], c = $s(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (v.length < w.length) {
          var A = w[0], z;
          d = A.prev;
          var N = v[0], T = v[v.length - 1];
          for (z = 0; z < v.length; z += 1)
            ro(v[z], A, a);
          for (z = 0; z < w.length; z += 1)
            u.delete(w[z]);
          Tr(n, N.prev, T.next), Tr(n, d, N), Tr(n, T, A), c = A, d = T, y -= 1, v = [], w = [];
        } else
          u.delete(p), ro(p, c, a), Tr(n, p.prev, p.next), Tr(n, p, d === null ? n.effect.first : d.next), Tr(n, d, p), d = p;
        continue;
      }
      for (v = [], w = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = $s(c.next);
      if (c === null)
        continue;
    }
    (p.f & Qa) === 0 && v.push(p), d = p, c = $s(p.next);
  }
  if (n.outrogroups !== null) {
    for (const E of n.outrogroups)
      E.pending.size === 0 && (ei(n, cl(E.done)), n.outrogroups?.delete(E));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (p of u)
        (p.f & ia) === 0 && P.push(p);
    for (; c !== null; )
      (c.f & ia) === 0 && c !== n.fallback && P.push(c), c = $s(c.next);
    var C = P.length;
    if (C > 0) {
      var L = (r & Pu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < C; y += 1)
          P[y].nodes?.a?.measure();
        for (y = 0; y < C; y += 1)
          P[y].nodes?.a?.fix();
      }
      Hh(n, P, L);
    }
  }
  o && Fa(() => {
    if (m !== void 0)
      for (p of m)
        p.nodes?.a?.apply();
  });
}
function Uh(n, t, a, r, s, o, l, i) {
  var c = (l & Df) !== 0 ? (l & Bf) === 0 ? /* @__PURE__ */ mh(a, !1, !1) : vs(a) : null, u = (l & jf) !== 0 ? vs(s) : null;
  return {
    v: c,
    i: u,
    e: Ra(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ro(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Qa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ yo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Tr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Mo(n, t, ...a) {
  var r = new fl(n);
  Ws(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, br);
}
function Wh(n, t, a) {
  var r = new fl(n);
  Ws(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, br);
}
const Yh = () => performance.now(), hr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Yh(),
  tasks: /* @__PURE__ */ new Set()
};
function pd() {
  const n = hr.now();
  hr.tasks.forEach((t) => {
    t.c(n) || (hr.tasks.delete(t), t.f());
  }), hr.tasks.size !== 0 && hr.tick(pd);
}
function Kh(n) {
  let t;
  return hr.tasks.size === 0 && hr.tick(pd), {
    promise: new Promise((a) => {
      hr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      hr.tasks.delete(t);
    }
  };
}
function Po(n, t) {
  nr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Gh(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function lc(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Gh(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Xh = (n) => n;
function Vh(n, t, a) {
  var r = (
    /** @type {Effect} */
    Gt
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
        i = Zo(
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
          var v = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = m;
          var w = n.getBoundingClientRect();
          if (o.left !== w.left || o.top !== w.top) {
            var S = `translate(${o.left - w.left}px, ${o.top - w.top}px)`;
            v.transform = v.transform ? `${v.transform} ${S}` : S;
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
function ka(n, t, a, r) {
  var s = (n & Yf) !== 0, o = (n & Kf) !== 0, l = s && o, i = (n & Gf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, m = t.style.overflow, v, w;
  function S() {
    return nr(() => u ??= a()(t, r?.() ?? /** @type {P} */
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
      o || v?.abort(), v = Zo(
        t,
        S(),
        w,
        1,
        () => {
          Po(t, "introstart");
        },
        () => {
          Po(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = m;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, w = Zo(
        t,
        S(),
        v,
        0,
        () => {
          Po(t, "outrostart");
        },
        () => {
          Po(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      v?.abort(), w?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((p.nodes.t ??= []).push(b), s && $l) {
    var y = i;
    if (!y) {
      for (var k = (
        /** @type {Effect | null} */
        p.parent
      ); k && (k.f & br) !== 0; )
        for (; (k = k.parent) && (k.f & za) === 0; )
          ;
      y = !k || (k.f & gs) !== 0;
    }
    y && Us(() => {
      gn(() => b.in());
    });
  }
}
function Zo(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ss(t)) {
    var i, c = !1;
    return Fa(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = Zo(n, y, a, r, s, o);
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
  const { delay: u = 0, css: d, tick: m, easing: v = Xh } = t;
  var w = [];
  if (l && a === void 0 && (m && m(0, 1), d)) {
    var S = lc(d(0, 1));
    w.push(S, S);
  }
  var b = () => 1 - r, p = n.animate(w, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var k = r - y, A = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), z = [];
    if (A > 0) {
      var N = !1;
      if (d)
        for (var T = Math.ceil(A / 16.666666666666668), P = 0; P <= T; P += 1) {
          var C = y + k * v(P / T), L = lc(d(C, 1 - C));
          z.push(L), N ||= L.overflow === "hidden";
        }
      N && (n.style.overflow = "hidden"), b = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return y + k * v(E / A);
      }, m && Kh(() => {
        if (p.playState !== "running") return !1;
        var E = b();
        return m(E, 1 - E), !0;
      });
    }
    p = n.animate(z, { duration: A, fill: "forwards" }), p.onfinish = () => {
      b = () => r, m?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = $t);
    },
    deactivate: () => {
      o = $t;
    },
    reset: () => {
      r === 0 && m?.(1, 0);
    },
    t: () => b()
  };
}
function Rn(n, t, a) {
  Us(() => {
    var r = gn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function gd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = gd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Jh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = gd(n)) && (r && (r += " "), r += t);
  return r;
}
function hl(n) {
  return typeof n == "object" ? Jh(n) : n ?? "";
}
const ic = [...` 	
\r\f \v\uFEFF`];
function Zh(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || ic.includes(r[l - 1])) && (i === r.length || ic.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function cc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Qh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += cc(r)), s && (a += cc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ye(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Kl]
  );
  if (l !== a || l === void 0) {
    var i = Zh(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Kl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function xl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Vt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Gl]
  );
  if (s !== t) {
    var o = Qh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Gl] = t;
  } else r && (Array.isArray(r) ? (xl(n, a?.[0], r[0]), xl(n, a?.[1], r[1], "important")) : xl(n, a, r));
  return r;
}
function so(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!il(t))
      return Zf();
    for (var r of n.options)
      r.selected = t.includes(uc(r));
    return;
  }
  for (r of n.options) {
    var s = uc(r);
    if (_h(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function zo(n) {
  var t = new MutationObserver(() => {
    "__value" in n && so(n, n.__value);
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
  }), xo(() => {
    t.disconnect();
  });
}
function uc(n) {
  return "__value" in n ? n.__value : n.value;
}
const $h = Symbol("is custom element"), ev = Symbol("is html"), tv = Mf ? "progress" : "PROGRESS";
function vr(n, t) {
  var a = Ri(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== tv) || (n.value = t ?? "");
}
function nv(n, t) {
  var a = Ri(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function pe(n, t, a, r) {
  var s = Ri(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Sf] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && av(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function Ri(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Au] ??= {
      [$h]: n.nodeName.includes("-"),
      [ev]: n.namespaceURI === Vf
    }
  );
}
var dc = /* @__PURE__ */ new Map();
function av(n) {
  var t = n.getAttribute("is") || n.nodeName, a = dc.get(t);
  if (a) return a;
  dc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = _f(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = _i(s);
  }
  return a;
}
function ps(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Fu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = kl(n) ? Sl(o) : o, a(o), Kt !== null && r.add(Kt), await Nr(), o !== (o = t())) {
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
  gn(t) == null && n.value && (a(kl(n) ? Sl(n.value) : n.value), Kt !== null && r.add(Kt)), ko(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Kt
      );
      if (r.has(o))
        return;
    }
    kl(n) && s === Sl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function rv(n, t, a = t) {
  Fu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  gn(t) == null && a(n.checked), ko(() => {
    var r = t();
    n.checked = !!r;
  });
}
function kl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Sl(n) {
  return n === "" ? null : +n;
}
class Pi {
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
          Pi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var sv = /* @__PURE__ */ new Pi({
  box: "border-box"
});
function Ir(n, t, a) {
  var r = sv.observe(n, () => a(n[t]));
  Us(() => (gn(() => a(n[t])), r));
}
function Ml(n, t) {
  return n === t || n?.[Cr] === t;
}
function Kn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Vn.r
  ), o = (
    /** @type {Effect} */
    Gt
  );
  return Us(() => {
    var l, i;
    return ko(() => {
      l = i, i = [], gn(() => {
        Ml(a(...i), n) || (t(n, ...i), l && Ml(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Yl; )
        c = c.parent;
      const u = () => {
        i && Ml(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function ov(n, t, a = t) {
  var r = n === "x", s = () => nr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  ko(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Us(s), xo(() => {
    removeEventListener("scroll", s);
  });
}
function md(n, t) {
  sh(window, ["resize"], () => nr(() => t(window[n])));
}
const lv = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ss(s) && (s = s());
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
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = zr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Cr || t === Tu) return !1;
    for (let a of n.props)
      if (Ss(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ss(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function iv(...n) {
  return new Proxy({ props: n }, lv);
}
function re(n, t, a, r) {
  var s = !0, o = (a & Uf) !== 0, l = (a & Wf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ vo(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? gn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let m;
  if (o) {
    var v = Cr in n || Tu in n;
    m = zr(n, t)?.set ?? (v && t in n ? (z) => n[t] = z : void 0);
  }
  var w, S = !1;
  o ? [w, S] = ah(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), m && (Of(), m(w)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (c = !0, z);
  }, (a & qf) === 0)
    return b;
  if (m) {
    var p = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, N) {
        return arguments.length > 0 ? ((!N || p || S) && m(N ? b() : z), z) : b();
      })
    );
  }
  var y = !1, k = ((a & Hf) !== 0 ? vo : bo)(() => (y = !1, b()));
  o && e(k);
  var A = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(z, N) {
      if (arguments.length > 0) {
        const T = N ? e(k) : o ? Wt(z) : z;
        return g(k, T), y = !0, i !== void 0 && (i = T), z;
      }
      return yr && y || (A.f & xa) !== 0 ? k.v : e(k);
    })
  );
}
function wn(n) {
  Vn === null && Ru(), zt(() => {
    const t = gn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function cv(n) {
  Vn === null && Ru(), wn(() => () => gn(n));
}
const uv = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(uv);
const ti = "http://www.w3.org/2000/svg", ts = {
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
}, dv = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: pr },
  { dark: "control", light: "controlLight", base: pr },
  { dark: "ink", light: "inkLight", base: pr },
  { dark: "tally", light: "tallyLight", base: pr },
  { dark: "tallyInk", light: "tallyInkLight", base: pr }
], ni = /* @__PURE__ */ new Set();
let Pa = { ...pr };
function fv() {
  return Pa;
}
function El(n) {
  Pa = pv(n), zi();
  for (const t of ni) t(Pa);
  return Pa;
}
function hv(n) {
  return ni.add(n), () => ni.delete(n);
}
function oo(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function vv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Un(oo(n.r, t.r), 0, 255),
    g: Un(oo(n.g, t.g), 0, 255),
    b: Un(oo(n.b, t.b), 0, 255),
    a: Un(oo(n.a, t.a), 0, 1)
  };
}
function pv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(pr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = vv(t[r], s) : a[r] = oo(t[r], s);
  return a;
}
function Ea({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function fc(n, t) {
  const a = 0.4 + Un(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Un(t, 0, 100) / 100) };
}
function hc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Un(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Un(o ** (0.1 + Un(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const gv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function mv(n, t, a) {
  const r = Un(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const S = w / u * (Math.PI / 2);
    d.push([l * Math.cos(S) ** (2 / r), l * Math.sin(S) ** (2 / r)]);
  }
  const m = [], v = (w, S, b, p) => {
    let y = Math.atan2(w, -S);
    y < 0 && (y += Math.PI * 2);
    let k = Math.atan2(p, b);
    k < 0 && (k += Math.PI * 2);
    const A = Tn(hc(k, a), 3);
    m.push(`rgba(255, 255, 255, ${A}) ${Tn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [w, S, b] of gv)
    for (let p = 0; p <= u; p++) {
      const [y, k] = d[b ? u - p : p];
      v(w * (i + y), S * (c + k), w * y ** (r - 1), -S * k ** (r - 1));
    }
  return m.push(`rgba(255, 255, 255, ${Tn(hc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${m.join(", ")})`;
}
function zi() {
  const n = Pa, t = document.documentElement.style, a = fc(n.refFresnelRange, n.refFresnelHardness), r = fc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Tn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Tn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ea(n.tint)), t.setProperty("--glass-tint-light", Ea(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ea(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ea(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ea(n.control)), t.setProperty("--glass-ctl-light", Ea(n.controlLight)), t.setProperty("--glass-text-dark", Ea(n.ink)), t.setProperty("--glass-text-light", Ea(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ea(n.tally)), t.setProperty("--glass-tint-tally-light", Ea(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ea(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ea(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Tn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Tn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Tn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Tn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Tn(n.shadowX)}px ${Tn(-n.shadowY)}px ${Tn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Tn(Un(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Tn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Tn(Math.log2(Un(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(Un(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Tn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
}
function Un(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function wv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const _v = 0.75;
function bv(n, t, a) {
  const r = n / 2, s = t / 2, o = Un(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, w) => wv(v - r, w - s, r, s, l, o), d = 256, m = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const w = 1 - v / d, S = Math.asin(Un(w * w, 0, 1)), b = Math.asin(Un(Math.sin(S) / c, 0, 1));
    m[v] = Math.tan(S - b) * i;
  }
  return (v, w) => {
    const S = Math.max(-u(v, w), _v);
    if (S >= i) return null;
    const b = m[Math.round(S / i * d)];
    if (b === 0) return null;
    const p = 0.75, y = u(v + p, w) - u(v - p, w), k = u(v, w + p) - u(v, w - p), A = Math.hypot(y, k);
    if (A === 0) return null;
    const z = -b / A;
    return { dx: y * z, dy: k * z };
  };
}
function yv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, m = new Float32Array(d), v = new Float32Array(d);
  let w = 0;
  for (let b = 0; b < o; b++)
    for (let p = 0; p < s; p++) {
      const y = r((p + 0.5) / a, (b + 0.5) / a);
      if (!y) continue;
      const k = b * s + p;
      m[k] = y.dx, v[k] = y.dy;
      const A = Math.hypot(y.dx, y.dy);
      A > w && (w = A);
    }
  const S = w > 0 ? 127 / w : 0;
  for (let b = 0; b < d; b++) {
    const p = b * 4;
    u[p] = 128 + Un(Math.round(m[b] * S), -127, 127), u[p + 1] = 128 + Un(Math.round(v[b] * S), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: w * 2 };
}
const Tl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Al(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Tn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const xv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _s = null, kv = 0;
function Sv() {
  if (_s) return _s;
  const n = document.createElementNS(ti, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), _s = document.createElementNS(ti, "defs"), n.appendChild(_s), document.body.appendChild(n), _s.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${xv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _s;
}
function Pn(n) {
  const t = `glass-refract-${++kv}`, a = document.createElementNS(ti, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Sv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const m = matchMedia("(pointer: coarse)").matches;
  function v() {
    n.style.setProperty("--glass-pre", Pa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Pa.blurEdge ? d : "");
  }
  function w() {
    const N = getComputedStyle(n), T = N.borderTopLeftRadius, P = Number.parseFloat(N.getPropertyValue("--glass-roundness"));
    return {
      ...Pa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Pa.shapeRadius,
      shapeRoundness: P ? 2 ** P : Pa.shapeRoundness
    };
  }
  function S() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", mv(r, s, w()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const N = w(), T = yv(r, s, o, bv(r, s, N)), P = N.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + Al(T.scale * (1 + P), Tl[0], "r") + Al(T.scale, Tl[1], "g") + Al(T.scale * (1 - P), Tl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v();
    const C = getComputedStyle(n).backdropFilter.includes("url(");
    C || (d = "", v()), n.classList.toggle("bends", C), u = c.map((L) => Pa[L]).join(" ");
  }
  function p() {
    m || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([N]) => {
    const T = N.borderBoxSize?.[0], P = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(N.contentRect.width), h: Math.round(N.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, S(), p());
  });
  y.observe(n);
  let k = null;
  function A() {
    k?.removeEventListener("change", A), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", A), p();
  }
  A();
  const z = hv(() => {
    S(), c.map((N) => Pa[N]).join(" ") !== u ? p() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), y.disconnect(), k.removeEventListener("change", A), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const wd = "photos.theme", _d = "dark", Mv = { dark: "#000000", light: "#ffffff" };
function bd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Mv[n]), n;
}
function Oi() {
  return document.documentElement.dataset.theme === "light" ? "light" : _d;
}
function Ev() {
  const n = localStorage.getItem(wd);
  return bd(n === "dark" || n === "light" ? n : _d);
}
function Ci(n) {
  return localStorage.setItem(wd, n), bd(n);
}
var Tv = /* @__PURE__ */ Jn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Av = /* @__PURE__ */ Jn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Rv = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ai(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(Wt(Oi()));
  const r = /* @__PURE__ */ B(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Rv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Tv();
      _(u, d);
    }, c = (u) => {
      var d = Av();
      _(u, d);
    };
    K(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    pe(s, "title", e(r)), pe(s, "aria-label", e(r));
  }), X("click", s, () => g(a, Ci(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), jt();
}
qt(["click"]);
var Pv = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), zv = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Eo(n, t) {
  Dt(t, !0);
  let a = re(t, "title", 3, "Add photos"), r = re(t, "children", 3, void 0), s = re(t, "wide", 3, !1), o = re(t, "height", 15, 0);
  var l = zv();
  let i;
  var c = f(l), u = f(c), d = f(u), m = h(u, 2), v = f(m);
  {
    var w = (y) => {
      var k = ea(), A = Xe(k);
      Mo(A, r), _(y, k);
    }, S = (y) => {
      var k = Pv(), A = f(k);
      D(() => I(A, a())), _(y, k);
    };
    K(v, (y) => {
      r() ? y(w) : y(S, -1);
    });
  }
  var b = h(m, 2), p = f(b);
  ai(p, {}), Rn(c, (y) => Pn?.(y)), Us(() => Ir(c, "clientHeight", o)), D(() => i = Ye(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), _(n, l), jt();
}
qt(["click"]);
const Ov = (n) => `lists-${n}`, Cv = "X-Keep", Lv = "X-Stay", vl = 1 / 0, To = (n) => n === vl ? "full" : String(n), yd = (n) => n === "full" ? vl : Number(n), Nv = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Iv(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Dv(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function jv({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: vl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Fv(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Ps = [768, 1536], xd = 0.9, pn = globalThis.document?.documentElement.dataset.hosted !== void 0, ls = globalThis.document?.documentElement.dataset.hosted === "out", Li = /* @__PURE__ */ new Set();
function Bv(n = []) {
  for (const t of n) Li.add(t);
}
const Ni = (n, t) => `/${n}/${t}.webp${Li.has(t) ? "?hidden" : ""}`, Es = (n, t = pn) => t ? `/p/384/${n}` : Ni("t", n), vc = (n, t = pn) => t ? `/p/160/${n}` : Ni("t", n), ns = (n) => Ps.find((t) => n * xd <= t) ?? Ps[Ps.length - 1], Qo = (n, t = 1 / 0, a = pn) => a ? `/p/${ns(t)}/${n}` : Ni(ns(t) === Ps[0] ? "m" : "d", n), kd = Ps[Ps.length - 1], Hv = (n) => n * xd > kd, qv = (n, t = pn) => t ? `/p/full/${n}` : `/x/${n}.avif${Li.has(n) ? "?hidden" : ""}`;
function Uv(n) {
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
const ri = (n, t = {}) => n + Uv(t);
async function la(n, t = {}) {
  const a = await fetch(ri(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Bv(r.hidden), r;
}
async function va(n, t) {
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
function pc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Yt = {
  // --- reads
  photos: (n) => la("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => la("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => la("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => la("/api/triage/counts", { ...pc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => la("/api/triage/files"),
  screen: (n, t = {}) => la("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => la("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => la("/api/triage/page", { ...pc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => la("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => va("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => va("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => va("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => va("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => la("/api/people"),
  faces: (n) => la("/api/people/faces", n),
  name: (n) => va("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => va("/api/people/in", { photos: n }),
  notIn: (n, t) => va("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => va("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => la("/api/out", n),
  hide: (n, t) => va("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => va("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => va("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => la("/api/accounts"),
  accountPhotos: (n) => la("/api/accounts/count", { person: n }),
  account: (n) => va("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Lv]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => va("/api/reveal", { id: n }),
  revealOrigin: (n) => va("/api/reveal", { origin: n }),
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
  rebuildStatus: () => la("/api/triage/rebuild")
};
function Wv() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Sd(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const gc = ["B", "KB", "MB", "GB", "TB"];
function ta(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < gc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${gc[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Yv = "bdfghjkmnprstvwz", Kv = "aeiou", mc = 5;
function wc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Yv[r % 16] + Kv[Math.floor(r / 16) % 5], a = Array.from(n(mc * 2), t);
  return Array.from({ length: mc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Gv(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Xv = (n, t) => `${n}
Password: ${t}`;
function _c({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
const bc = 40;
function Vv(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const $a = (n) => n.trim().split(/\s+/).join(" ");
function Jv(n, t, a, r) {
  return r.size ? { action: "name", name: $a(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: $a(n), grp: t.grp };
}
const Zv = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Qv(n) {
  return Zv.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function yc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function si(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var $v = /* @__PURE__ */ M('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), ep = /* @__PURE__ */ M(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), tp = /* @__PURE__ */ M('<p class="failed svelte-1wjmhws" role="alert"> </p>'), np = /* @__PURE__ */ M('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function xc(n, t) {
  Dt(t, !0);
  let a = re(t, "account", 3, null), r = re(t, "busy", 3, !1), s = re(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ V(Wt(o?.name ?? "")), i = /* @__PURE__ */ V(Wt(o?.people.filter((Q) => t.people.some((_e) => _e.id === Q)) ?? [])), c = /* @__PURE__ */ V(Wt(o?.unsure ?? !1)), u = /* @__PURE__ */ V(Wt(o ? "" : wc())), d = /* @__PURE__ */ V(
    null
    // how many photographs that is: `{sure, all}`
  );
  const m = /* @__PURE__ */ B(() => e(i).join(",")), v = /* @__PURE__ */ B(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ B(() => $a(e(l)) && e(i).length && !e(v) && (o || e(u))), S = (Q) => `${ft(Q)} ${Q === 1 ? "photo" : "photos"}`;
  zt(() => {
    const Q = e(m);
    if (g(d, null), !Q) return;
    let _e = !0;
    return Yt.accountPhotos(Q).then(
      (ie) => _e && g(d, ie),
      () => {
      }
      // the number is only not shown
    ), () => _e = !1;
  });
  const b = (Q) => g(
    i,
    e(i).includes(Q) ? e(i).filter((_e) => _e !== Q) : [...e(i), Q],
    !0
  );
  function p(Q) {
    Q.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: $a(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var y = np(), k = f(y), A = h(f(k), 2);
  dl(A, !o);
  var z = h(k, 2), N = h(f(z), 2);
  St(N, 21, () => t.people, (Q) => Q.id, (Q, _e) => {
    const ie = /* @__PURE__ */ B(() => e(i).includes(e(_e).id));
    var me = $v();
    let Ve;
    var $e = f(me), Ke = h($e), Ce = f(Ke);
    D(
      (Qe) => {
        pe(me, "aria-pressed", e(ie)), Ve = Ye(me, 1, "svelte-1wjmhws", null, Ve, { on: e(ie) }), I($e, e(_e).name), I(Ce, Qe);
      },
      [
        () => ft(e(c) ? e(_e).all : e(_e).sure)
      ]
    ), X("click", me, () => b(e(_e).id)), _(Q, me);
  });
  var T = h(N, 2), P = f(T), C = h(P, 2), L = f(C), E = h(T, 2), F = f(E);
  {
    var H = (Q) => {
      var _e = fn("Choose one or more people. A photo is shown if any of them is in it.");
      _(Q, _e);
    }, G = (Q) => {
      var _e = ep(), ie = Xe(_e), me = h(ie);
      D(
        (Ve) => {
          I(ie, `They will see ${Ve ?? ""}. `), pe(me, "href", `/?person=${e(m) ?? ""}`);
        },
        [
          () => S(e(c) ? e(d).all : e(d).sure)
        ]
      ), _(Q, _e);
    }, q = (Q) => {
      var _e = fn(" ");
      _(Q, _e);
    };
    K(F, (Q) => {
      e(i).length ? e(d) ? Q(G, 1) : Q(q, -1) : Q(H);
    });
  }
  var oe = h(z, 2), ce = f(oe), $ = f(ce), ee = h(ce, 2), ue = f(ee), W = h(ue, 2), Y = h(oe, 2);
  let ne;
  var Z = f(Y), fe = h(Y, 2);
  {
    var Se = (Q) => {
      var _e = tp(), ie = f(_e);
      D(() => I(ie, s())), _(Q, _e);
    };
    K(fe, (Q) => {
      s() && Q(Se);
    });
  }
  var he = h(fe, 2), ve = f(he), ye = f(ve), Ue = h(ve, 2);
  D(
    (Q) => {
      I(L, `Include matches that are less sure${Q ?? ""} `), I($, o ? "New password" : "Password"), pe(ue, "placeholder", o ? "Unchanged" : ""), ne = Ye(Y, 1, "svelte-1wjmhws", null, ne, { failed: e(v) }), I(Z, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), ve.disabled = !e(w) || r(), I(ye, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", y, p), ps(A, () => e(l), (Q) => g(l, Q)), rv(P, () => e(c), (Q) => g(c, Q)), ps(ue, () => e(u), (Q) => g(u, Q)), X("click", W, () => g(u, wc(), !0)), X("click", Ue, function(...Q) {
    t.oncancel?.apply(this, Q);
  }), _(n, y), jt();
}
qt(["click"]);
var ap = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), rp = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), sp = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), op = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), lp = /* @__PURE__ */ M("<button>New account</button>"), ip = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div>'), cp = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), up = /* @__PURE__ */ M('<li class="none svelte-9lrgvc">Only you, so far.</li>'), dp = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!> <ul class="svelte-9lrgvc"></ul>', 1), fp = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function hp(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(
    null
    // an account's id, or "new"
  ), l = /* @__PURE__ */ V(
    null
    // `{name, password}`, just now: it is not to be had again
  ), i = /* @__PURE__ */ V(!1);
  const c = (E) => `${ft(E)} ${E === 1 ? "photo" : "photos"}`, u = location.origin;
  wn(async () => {
    try {
      g(a, await Yt.accounts());
    } catch (E) {
      g(r, _c(E, 0), !0);
    }
  });
  async function d(E) {
    if (e(s)) return !1;
    g(s, !0), g(r, "");
    try {
      return g(a, await Yt.account(E)), !0;
    } catch (F) {
      return g(r, _c(F, e(a).shortest), !0), !1;
    } finally {
      g(s, !1);
    }
  }
  async function m(E) {
    await d({ action: "save", ...E }) && (g(o, null), g(i, !1), g(l, E.password ? { name: E.name, password: E.password } : null), scrollTo(0, 0));
  }
  function v(E) {
    g(r, ""), g(l, null), g(o, E, !0);
  }
  async function w(E) {
    confirm(`Remove ${E.name}? They are signed out and their password stops working.`) && (g(l, null), await d({ action: "remove", id: E.id }));
  }
  async function S() {
    try {
      await navigator.clipboard.writeText(Xv(u, e(l).password)), g(i, !0);
    } catch {
      g(r, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var b = fp(), p = Xe(b);
  Eo(p, { title: "Accounts" });
  var y = h(p, 2), k = f(y);
  {
    var A = (E) => {
      var F = ap(), H = f(F);
      D(() => I(H, e(r))), _(E, F);
    };
    K(k, (E) => {
      e(r) && !e(o) && E(A);
    });
  }
  var z = h(k, 2);
  {
    var N = (E) => {
      var F = rp(), H = f(F), G = f(H), q = h(H, 4), oe = h(f(q), 2), ce = f(oe), $ = h(oe, 4), ee = f($), ue = h(q, 2), W = f(ue), Y = f(W), ne = h(W, 2);
      D(() => {
        I(G, `${e(l).name ?? ""} can sign in now`), I(ce, u), I(ee, e(l).password), I(Y, e(i) ? "Copied" : "Copy both");
      }), X("click", W, S), X("click", ne, () => g(l, null)), _(E, F);
    };
    K(z, (E) => {
      e(l) && E(N);
    });
  }
  var T = h(z, 2);
  {
    var P = (E) => {
      var F = ea(), H = Xe(F);
      {
        var G = (q) => {
          var oe = sp();
          _(q, oe);
        };
        K(H, (q) => {
          e(r) || q(G);
        });
      }
      _(E, F);
    }, C = (E) => {
      var F = op();
      _(E, F);
    }, L = (E) => {
      var F = dp(), H = Xe(F), G = h(f(H), 2);
      {
        var q = (ee) => {
          var ue = lp();
          X("click", ue, () => v("new")), _(ee, ue);
        };
        K(G, (ee) => {
          e(o) !== "new" && ee(q);
        });
      }
      var oe = h(H, 4);
      {
        var ce = (ee) => {
          xc(ee, {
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
            onsave: m,
            oncancel: () => g(o, null)
          });
        };
        K(oe, (ee) => {
          e(o) === "new" && ee(ce);
        });
      }
      var $ = h(oe, 2);
      St(
        $,
        21,
        () => e(a).accounts,
        (ee) => ee.id,
        (ee, ue) => {
          var W = cp(), Y = f(W);
          {
            var ne = (fe) => {
              xc(fe, {
                get account() {
                  return e(ue);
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
                onsave: m,
                oncancel: () => g(o, null)
              });
            }, Z = (fe) => {
              var Se = ip(), he = f(Se), ve = f(he), ye = f(ve), Ue = h(ve, 2), Q = f(Ue), _e = h(he, 2), ie = h(_e, 2);
              D(
                (me, Ve) => {
                  I(ye, e(ue).name), I(Q, `${me ?? ""} · ${Ve ?? ""}`), _e.disabled = e(s), ie.disabled = e(s);
                },
                [
                  () => Gv(e(ue).people, e(a).people) || "Nobody who is still named",
                  () => c(e(ue).photos)
                ]
              ), X("click", _e, () => v(e(ue).id)), X("click", ie, () => w(e(ue))), _(fe, Se);
            };
            K(Y, (fe) => {
              e(o) === e(ue).id ? fe(ne) : fe(Z, -1);
            });
          }
          _(ee, W);
        },
        (ee) => {
          var ue = ea(), W = Xe(ue);
          {
            var Y = (ne) => {
              var Z = up();
              _(ne, Z);
            };
            K(W, (ne) => {
              e(o) !== "new" && ne(Y);
            });
          }
          _(ee, ue);
        }
      ), _(E, F);
    };
    K(T, (E) => {
      e(a) === null ? E(P) : e(a).people.length ? E(L, -1) : E(C, 1);
    });
  }
  _(n, b), jt();
}
qt(["click"]);
const [vp, pp] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function mr(n, t = "long") {
  return (t === "long" ? vp : pp).format(pl(n));
}
const gp = new Intl.DateTimeFormat(void 0, { month: "long" }), Ii = new Intl.DateTimeFormat(void 0, { month: "short" }), mp = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Md = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function pl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function wp(n) {
  return n ? { name: Ii.format(pl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function _p(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = pl(n);
  return {
    month: Ii.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Md.format(a)
  };
}
function bp(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = pl(n), s = n.slice(0, 4), o = mp.format(r), l = Md.format(r);
  return t && a >= 164 ? [[(a >= 202 ? gp : Ii).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Di = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Ed = "photos.days";
function yp() {
  const n = localStorage.getItem(Ed);
  return Di.some(({ value: t }) => t === n) ? n : "above";
}
function xp(n) {
  return localStorage.setItem(Ed, n), n;
}
async function cr(n, t) {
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
const kc = 2e3, Aa = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (n) => cr("/scan", n === void 0 ? {} : { source: n }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += kc)
      await cr("/choose", { [n]: t.slice(a, a + kc) });
  }
}, oi = (n) => `/api/import/t/${n.s}.webp`, kp = (n) => `/api/import/p/${n.s}.webp`, Sp = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, $o = (n) => Sp[n.hint], Td = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", li = (n) => n ? mr(n) : "No reliable date";
function Mp(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function gl(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ii = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, ci = (n, t) => [n && ii(n, "photo"), t && ii(t, "video")].filter(Boolean).join(" and ");
var Ep = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Tp = /* @__PURE__ */ M("<section><!> <!></section>");
function ji(n, t) {
  let a = re(t, "title", 3, ""), r = re(t, "middle", 3, !1);
  var s = Tp();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Ep(), m = f(d);
      D(() => I(m, a())), _(u, d);
    };
    K(l, (u) => {
      a() && u(i);
    });
  }
  var c = h(l, 2);
  Mo(c, () => t.children), Rn(s, (u) => Pn?.(u)), D(() => o = Ye(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
}
var Ap = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Rp = /* @__PURE__ */ Jn('<path d="m15 25 6.5 6.5L34 18"></path>'), Pp = /* @__PURE__ */ Jn('<path d="M24 14v13M24 33.5v.1"></path>'), zp = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Op = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Cp = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Lp = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Np = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Ip = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Dp = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function jp(n, t) {
  Dt(t, !0);
  const a = (i) => {
    var c = Ap(), u = f(c);
    D(
      (d) => {
        pe(c, "title", t.batch.source), I(u, d);
      },
      [() => gl(t.batch.source)]
    ), _(i, c);
  }, r = /* @__PURE__ */ B(() => t.batch.summary), s = /* @__PURE__ */ B(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ B(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ B(() => [
    [
      "Added",
      ci(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && ta(e(r).bytes)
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
  ji(n, {
    middle: !0,
    children: (i, c) => {
      var u = Dp(), d = Xe(u);
      let m;
      var v = h(f(d));
      {
        var w = (C) => {
          var L = Rp();
          _(C, L);
        }, S = (C) => {
          var L = Pp();
          _(C, L);
        };
        K(v, (C) => {
          e(r).complete ? C(w) : C(S, -1);
        });
      }
      var b = h(d, 2);
      {
        var p = (C) => {
          var L = zp(), E = h(Xe(L), 2), F = h(f(E));
          a(F), _(C, L);
        }, y = (C) => {
          var L = Op(), E = h(Xe(L), 2), F = f(E);
          a(F), _(C, L);
        }, k = (C) => {
          var L = Np(), E = h(Xe(L), 2), F = f(E), H = h(F);
          a(H);
          var G = h(H), q = h(E, 2), oe = f(q);
          St(oe, 17, () => e(r).problems, (ee) => ee.name + ee.why, (ee, ue) => {
            var W = Cp(), Y = f(W), ne = f(Y), Z = h(Y, 2), fe = f(Z);
            D(() => {
              I(ne, e(ue).name), I(fe, e(ue).why);
            }), _(ee, W);
          });
          var ce = h(oe, 2);
          {
            var $ = (ee) => {
              var ue = Lp(), W = f(ue);
              D((Y) => I(W, `and ${Y ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), _(ee, ue);
            };
            K(ce, (ee) => {
              e(r).problem_count > e(r).problems.length && ee($);
            });
          }
          D(
            (ee) => {
              I(F, `${ee ?? ""} in `), I(G, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ii(e(r).problem_count, "file")]
          ), _(C, L);
        };
        K(b, (C) => {
          e(r).complete ? C(p) : e(r).checked ? C(k, -1) : C(y, 1);
        });
      }
      var A = h(b, 2);
      St(A, 21, () => e(l), ([C, L]) => C, (C, L) => {
        var E = /* @__PURE__ */ B(() => cs(e(L), 2));
        let F = () => e(E)[0], H = () => e(E)[1];
        var G = Ip(), q = f(G), oe = f(q), ce = h(q), $ = f(ce);
        D(() => {
          I(oe, F()), I($, H());
        }), _(C, G);
      });
      var z = h(A, 2), N = f(z), T = h(N, 2), P = f(T);
      D(() => {
        m = Ye(d, 0, "mark svelte-7wjaef", null, m, { bad: !e(r).complete }), I(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", N, function(...C) {
        t.onread?.apply(this, C);
      }), X("click", T, () => {
        t.onread(), location.assign("/");
      }), _(i, u);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
const ga = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
ga && addEventListener("photosback", () => {
  const n = as.pop();
  ga.over(as.length), n?.();
});
function Fp(n) {
  const t = () => n();
  return as.push(t), ga.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), ga.over(as.length));
  };
}
function mo(n) {
  if (ga) return Fp(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Bp = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ml(n) {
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
  const o = eo(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Bp[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = eo(d)[eo(d).indexOf(t) + u];
    else if (d) {
      const m = eo(d);
      i = o[o.indexOf(u > 0 ? m[m.length - 1] : m[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const m = [...a.querySelectorAll("[data-col]")], v = m[m.indexOf(s) + u], w = v ? eo(v) : [];
      i = w.find((S) => S.dataset.current === "true") ?? w[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function eo(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function el(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Fs(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Hp = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), qp = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Fi(n, t) {
  Dt(t, !0);
  let a = re(t, "items", 19, () => []), r = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  zt(() => {
    g(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), g(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), wn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), wn(() => mo(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = qp();
  Ot("pointerdown", mn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ot("scroll", mn, () => r()()), Ot("blur", mn, () => r()()), Ot("keydown", mn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  St(c, 21, a, (d) => d.label, (d, m) => {
    var v = Hp(), w = f(v), S = f(w);
    D(() => I(S, e(m).label)), X("click", v, () => i(e(m))), _(d, v);
  }), Kn(c, (d) => g(s, d), () => e(s)), Rn(c, (d) => Pn?.(d)), D(() => u = Vt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", c, function(...d) {
    ml?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), ka(1, c, () => el, () => ({ duration: 140 })), ka(2, c, () => el, () => ({ duration: 90 })), _(n, c), jt();
}
qt(["keydown", "contextmenu", "click"]);
var Up = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), Wp = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Rl(n, t) {
  Dt(t, !0);
  let a = re(t, "no", 3, "Keep reviewing"), r = re(t, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Wp(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  Mo(u, () => t.children);
  var d = h(u, 2), m = f(d);
  {
    var v = (p) => {
      var y = Up(), k = f(y);
      D(() => I(k, a())), X("click", y, function(...A) {
        t.onno?.apply(this, A);
      }), _(p, y);
    };
    K(m, (p) => {
      a() && p(v);
    });
  }
  var w = h(m, 2);
  let S;
  var b = f(w);
  Rn(o, (p) => Pn?.(p)), Kn(o, (p) => g(s, p), () => e(s)), D(() => {
    pe(o, "aria-label", t.title), I(c, t.title), S = Ye(w, 1, "menu svelte-boz1c", null, S, { go: !r(), lasting: r() }), I(b, t.yes);
  }), Ot("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), X("click", o, (p) => p.target === e(s) && t.onno()), X("keydown", o, (p) => p.stopPropagation()), X("click", w, function(...p) {
    t.onyes?.apply(this, p);
  }), _(n, o), jt();
}
qt(["click", "keydown"]);
const Zr = 236, Yp = 300, Ts = 6, Ho = 8, ui = 12, Kp = 42, Sc = 58, Ad = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function Rd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Td(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Gp(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Mc(a, s, r, t)), s = [];
  }, l = Rd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((m) => m.index ?? []));
    a.push({ day: i, top: r, height: Sc, indices: u }), r += Sc;
    for (const d of c) {
      const m = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([m], t) < Zr * 0.8) {
        o();
        const S = [[]];
        for (const p of d.items)
          Qr([{ unit: d, items: S.at(-1) }], t) <= Zr && S.push([]), S.at(-1).push(p);
        const b = Qr([{ unit: d, items: S[0] }], t);
        S.forEach((p, y) => {
          const k = y === S.length - 1;
          r = Mc(a, [{ unit: d, items: p, first: !y, last: k }], r, t, b);
        });
        continue;
      }
      const v = Qr(s, t), w = Qr([...s, m], t);
      s.length && w < Zr && Zr / w > v / Zr && o(), s.push(m), Qr(s, t) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const zs = (n) => n.unit.items.length > 1;
function Pd(n, t) {
  return zs(n) || zs(t) ? ui : Ts;
}
function Qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ts * (s.items.length - 1) + (zs(s) ? Ho * 2 : 0), o && (a -= Pd(n[o - 1], s));
    for (const l of s.items) r += Ad(l);
  }), r ? a / r : 1 / 0;
}
function Mc(n, t, a, r, s = 0) {
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= Yp ? o : Zr, i = Math.round(l), c = t.some(zs), { first: u, last: d } = t[0], m = c && u ? Kp : 0, v = d ? Ho : Ts;
  c && n.at(-1)?.panels?.length === 0 && (a += ui - Ts);
  const w = [], S = [];
  let b = 0;
  t.forEach((y, k) => {
    k && (b += Pd(t[k - 1], y));
    const A = Math.round(b);
    if (zs(y) && (b += Ho), y.items.forEach((z, N) => {
      N && (b += Ts);
      const T = Math.round(b);
      b += Ad(z) * l, w.push({ index: z.index, twin: z.twin, x: T, y: m, w: Math.round(b) - T, h: i });
    }), zs(y)) {
      b += Ho;
      const { g: z, size: N } = y.unit, T = s ? r : Math.round(b) - A;
      S.push({ g: z, size: N, x: A, w: T, h: m + i + v, label: u, last: d });
    }
  });
  const p = m + i + (c ? v : 0);
  return n.push({ top: a, height: p, tiles: w, panels: S }), a + p + (c ? d ? ui : 0 : Ts);
}
function Xp(n, t, a) {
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
function Vp(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Pl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const qo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function zd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Jp = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ec(n, t, a, r = zd(t)) {
  const s = t.filter((l) => qo[n].has(l, r, a)), o = Rd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Zp(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Bi(n) {
  try {
    const t = Uint8Array.from(atob(n), (H) => H.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, m = r >> 15, v = Math.max(3, m ? c ? 5 : 7 : r & 7), w = Math.max(3, m ? r & 7 : c ? 5 : 7);
    let S = c ? 6 : 5, b = 0;
    const p = (H, G, q) => {
      const oe = [];
      for (let ce = 0; ce < G; ce++)
        for (let $ = ce ? 0 : 1; $ * G < H * (G - ce); $++) {
          const ee = t[S + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          oe.push((ee / 7.5 - 1) * q);
        }
      return oe;
    }, y = p(v, w, i), k = p(3, 3, u * 1.25), A = p(3, 3, d * 1.25), z = v / w, N = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), T = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), P = document.createElement("canvas");
    P.width = N, P.height = T;
    const C = P.getContext("2d", { willReadFrequently: !0 }), L = C.createImageData(N, T), E = [], F = [];
    for (let H = 0, G = 0; H < T; H++)
      for (let q = 0; q < N; q++, G += 4) {
        let oe = s, ce = o, $ = l;
        for (let Y = 0; Y < v; Y++) E[Y] = Math.cos(Math.PI / N * (q + 0.5) * Y);
        for (let Y = 0; Y < w; Y++) F[Y] = Math.cos(Math.PI / T * (H + 0.5) * Y);
        for (let Y = 0, ne = 0; Y < w; Y++)
          for (let Z = Y ? 0 : 1; Z * w < v * (w - Y); Z++, ne++)
            oe += y[ne] * E[Z] * F[Y] * 2;
        for (let Y = 0, ne = 0; Y < 3; Y++)
          for (let Z = Y ? 0 : 1; Z < 3 - Y; Z++, ne++) {
            const fe = E[Z] * F[Y] * 2;
            ce += k[ne] * fe, $ += A[ne] * fe;
          }
        const ee = oe - 2 / 3 * ce, ue = (3 * oe - ee + $) / 2, W = ue - $;
        L.data[G] = Math.max(0, Math.min(255, Math.round(255 * ue))), L.data[G + 1] = Math.max(0, Math.min(255, Math.round(255 * W))), L.data[G + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), L.data[G + 3] = 255;
      }
    return C.putImageData(L, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var Qp = /* @__PURE__ */ M("<span> </span>"), $p = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), eg = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function tg(n, t) {
  Dt(t, !0);
  const a = /* @__PURE__ */ B(() => [
    t.best && "Best",
    $o(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = eg();
  let s, o;
  var l = f(r), i = f(l), c = h(l, 2);
  St(c, 20, () => e(a), (w) => w, (w, S) => {
    var b = Qp();
    let p;
    var y = f(b);
    D(
      (k) => {
        p = Ye(b, 1, "svelte-1q5l86f", null, p, k), I(y, S);
      },
      [
        () => ({ best: S === "Best", hint: S === $o(t.shot) })
      ]
    ), _(w, b);
  });
  var u = h(c, 2), d = f(u);
  {
    var m = (w) => {
      var S = fn("Discard");
      _(w, S);
    }, v = (w) => {
      var S = $p(), b = Xe(S), p = f(b);
      D(() => I(p, t.shot.old ? "Turned down before" : "Discarded")), _(w, S);
    };
    K(d, (w) => {
      t.kept ? w(m) : w(v, -1);
    });
  }
  D(
    (w, S) => {
      s = Ye(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), pe(r, "data-shot", t.shot.s), pe(r, "data-at", t.box.index), o = Vt(r, "", o, w), pe(l, "aria-label", t.shot.files[0]), pe(i, "src", S), pe(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Bi(t.shot.th)})` : null
      }),
      () => oi(t.shot)
    ]
  ), X("contextmenu", r, function(...w) {
    t.onmenu?.apply(this, w);
  }), X("click", l, function(...w) {
    t.onopen?.apply(this, w);
  }), X("click", u, function(...w) {
    t.onflip?.apply(this, w);
  }), _(n, r), jt();
}
qt(["contextmenu", "click"]);
var ng = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), ag = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), rg = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), sg = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), og = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), lg = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), ig = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), cg = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ug = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function dg(n, t) {
  Dt(t, !0);
  const a = 15, r = /* @__PURE__ */ B(() => t.members[t.index]), s = /* @__PURE__ */ B(() => e(r).twin ?? t.group.find((ie) => ie.twin)?.twin), o = /* @__PURE__ */ B(() => {
    const ie = t.members.findIndex((Ke) => Ke.g === e(r).g), me = t.members.filter((Ke) => Ke.g === e(r).g).length, Ve = me > a ? t.index : ie + Math.floor((me - 1) / 2), $e = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice($e, $e + a).map((Ke, Ce) => ({ item: Ke, at: $e + Ce }));
  }), l = /* @__PURE__ */ B(() => t.members.map((ie, me) => ({ item: ie, at: me })).filter(({ item: ie, at: me }) => Math.abs(me - t.index) < 2 || ie.g === e(r).g && Math.abs(me - t.index) < 12));
  let i = /* @__PURE__ */ V(0), c = /* @__PURE__ */ V(0);
  function u(ie) {
    if (!ie.w || !ie.h) return { w: e(i), h: e(c) };
    const me = Math.min(e(i) / ie.w, e(c) / ie.h);
    return { w: Math.round(ie.w * me), h: Math.round(ie.h * me) };
  }
  let d = /* @__PURE__ */ V(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let m = /* @__PURE__ */ V(null);
  zt(() => {
    t.index, e(m)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = ug(), w = f(v), S = f(w), b = f(S), p = h(S, 2), y = f(p), k = h(p, 2);
  {
    var A = (ie) => {
      var me = ng(), Ve = f(me);
      D(($e) => I(Ve, $e), [() => $o(e(r))]), _(ie, me);
    }, z = /* @__PURE__ */ B(() => $o(e(r)));
    K(k, (ie) => {
      e(z) && ie(A);
    });
  }
  var N = h(k, 4), T = f(N), P = h(N, 2);
  Rn(P, (ie) => Pn?.(ie));
  var C = h(w, 2), L = f(C);
  Rn(L, (ie) => Pn?.(ie));
  var E = h(L, 2);
  let F;
  var H = f(E);
  St(H, 21, () => e(l), ({ item: ie, at: me }) => ie.s, (ie, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    const Ke = /* @__PURE__ */ B(() => u(Ve()));
    var Ce = ag();
    let Qe, Ee;
    D(
      (Je, ot) => {
        pe(Ce, "src", Je), Qe = Ye(Ce, 1, "svelte-nogjv9", null, Qe, { now: $e() === t.index }), Ee = Vt(Ce, "", Ee, ot);
      },
      [
        () => kp(Ve()),
        () => ({
          width: `${e(Ke).w ?? ""}px`,
          height: `${e(Ke).h ?? ""}px`,
          "background-image": `url(${oi(Ve()) ?? ""})`
        })
      ]
    ), _(ie, Ce);
  });
  var G = h(H, 2);
  {
    var q = (ie) => {
      var me = rg();
      _(ie, me);
    };
    K(G, (ie) => {
      e(s) && ie(q);
    });
  }
  var oe = h(E, 2);
  {
    var ce = (ie) => {
      const me = /* @__PURE__ */ B(() => u(e(s)));
      var Ve = sg(), $e = f(Ve), Ke = f($e);
      let Ce;
      var Qe = h($e, 2), Ee = f(Qe);
      D(
        (Je) => {
          pe(Ke, "src", `/d/${e(s).s ?? ""}.webp?now`), Ce = Vt(Ke, "", Ce, {
            width: `${e(me).w ?? ""}px`,
            height: `${e(me).h ?? ""}px`
          }), I(Ee, `Already in your library${Je ?? ""}`);
        },
        [
          () => e(s).t ? `, ${li(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(ie, Ve);
    };
    K(oe, (ie) => {
      e(s) && ie(ce);
    });
  }
  var $ = h(oe, 2);
  Rn($, (ie) => Pn?.(ie));
  var ee = h(C, 2), ue = f(ee);
  St(ue, 21, () => e(o), ({ item: ie, at: me }) => ie.s, (ie, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    var Ke = og();
    let Ce;
    var Qe = f(Ke);
    D(
      (Ee) => {
        Ce = Ye(Ke, 1, "small svelte-nogjv9", null, Ce, {
          now: $e() === t.index,
          out: !t.kept[Ve().s],
          linked: $e() > 0 && t.members[$e() - 1].g === Ve().g
        }), pe(Ke, "aria-label", Ve().files[0]), pe(Qe, "src", Ee);
      },
      [() => oi(Ve())]
    ), X("click", Ke, () => t.ongo($e() - t.index)), _(ie, Ke);
  }), Kn(ue, (ie) => g(m, ie), () => e(m));
  var W = h(ue, 2), Y = f(W);
  {
    var ne = (ie) => {
      var me = ig(), Ve = f(me);
      {
        var $e = (Ce) => {
          var Qe = lg(), Ee = h(Xe(Qe));
          D(() => I(Ee, ` of ${t.group.length ?? ""}`)), _(Ce, Qe);
        }, Ke = (Ce) => {
          var Qe = fn();
          D((Ee) => I(Qe, `${Ee ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), _(Ce, Qe);
        };
        K(Ve, (Ce) => {
          t.best ? Ce($e) : Ce(Ke, -1);
        });
      }
      _(ie, me);
    };
    K(Y, (ie) => {
      t.group.length > 1 && ie(ne);
    });
  }
  var Z = h(Y, 2);
  let fe;
  var Se = f(Z), he = h(Z, 2), ve = f(he), ye = h(ve), Ue = f(ye), Q = h(he, 2);
  {
    var _e = (ie) => {
      var me = cg();
      X("click", me, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), _(ie, me);
    };
    K(Q, (ie) => {
      t.group.length > 1 && ie(_e);
    });
  }
  Rn(W, (ie) => Pn?.(ie)), Kn(v, (ie) => g(d, ie), () => e(d)), D(
    (ie, me, Ve, $e) => {
      pe(v, "aria-label", e(r).files[0]), I(b, ie), I(y, `${me ?? ""}${Ve ?? ""} · ${$e ?? ""}`), I(T, `${t.index + 1} of ${t.members.length ?? ""}`), L.disabled = t.index === 0, F = Ye(E, 1, "svelte-nogjv9", null, F, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, fe = Ye(Z, 1, "state svelte-nogjv9", null, fe, { gone: !t.kept[e(r).s] }), I(Se, t.kept[e(r).s] ? "Keeping" : "Discarded"), I(ve, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), I(Ue, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => li(Td(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => ta(e(r).bytes)
    ]
  ), Ot("cancel", v, (ie) => {
    ie.preventDefault(), t.onclose();
  }), Ot("wheel", v, (ie) => ie.preventDefault()), X("click", P, function(...ie) {
    t.onclose?.apply(this, ie);
  }), X("click", L, () => t.ongo(-1)), Ir(H, "clientWidth", (ie) => g(i, ie)), Ir(H, "clientHeight", (ie) => g(c, ie)), X("click", $, () => t.ongo(1)), X("click", he, function(...ie) {
    t.onflip?.apply(this, ie);
  }), _(n, v), jt();
}
qt(["click"]);
var fg = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), hg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), vg = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), pg = /* @__PURE__ */ M("<div><!></div>"), gg = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), mg = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), wg = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), _g = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), bg = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), yg = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Tc = /* @__PURE__ */ M("<li> </li>"), xg = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), kg = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Sg = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Mg = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Eg = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Tg = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Ag(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(Wt({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V("all"), u = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), m = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), v = !1, w = /* @__PURE__ */ V(!1), S = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ V([]), p = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ V(0), k = /* @__PURE__ */ V(0), A = /* @__PURE__ */ V(800), z = /* @__PURE__ */ V(56);
  const N = /* @__PURE__ */ B(() => zd(e(s))), T = /* @__PURE__ */ B(() => new Set([...e(N).values()].filter((le) => le.length > 1).map((le) => Pl(le).s))), P = /* @__PURE__ */ B(() => Gp(e(u), e(y))), C = /* @__PURE__ */ B(() => e(P).rows.filter((le) => le.top + le.height > e(k) - r && le.top < e(k) + e(A) + r)), L = /* @__PURE__ */ B(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const te of e(s))
      e(o)[te.s] ? (le.keeping += 1, le.bytes += te.bytes, te.k === "video" && (le.videos += 1)) : te.old || (le.discarding += 1);
    return le;
  }), E = /* @__PURE__ */ B(() => ci(e(L).keeping - e(L).videos, e(L).videos)), F = /* @__PURE__ */ B(() => Object.keys(qo).map((le) => [
    le,
    e(s).reduce((te, Ae) => te + (qo[le].has(Ae, e(N), e(o)) ? 1 : 0), 0)
  ]));
  async function H() {
    try {
      g(s, Jp((await Aa.shots()).shots)), g(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? g(u, Ec(e(c), e(s), e(o))) : await ce(q.view ?? e(c)), g(l, !0);
    } catch (le) {
      g(i, le.message, !0);
    }
  }
  const G = "photos.import.places";
  let q = {};
  const oe = () => {
    e(l) && (q = {
      ...q,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(G, JSON.stringify(q)));
  };
  wn(() => {
    const le = JSON.parse(sessionStorage.getItem(G) ?? "{}");
    le.of === t.batch.created_at && (q = le), H();
  });
  async function ce(le) {
    oe();
    const te = le === e(c) && e(l) ? 0 : q[le] ?? 0;
    g(c, le, !0), g(u, Ec(le, e(s), e(o), e(N))), g(d, 0), g(m, v = !1, !0), await Nr(), scrollTo(0, te);
  }
  let $ = Promise.resolve();
  function ee(le) {
    for (const [te, Ae] of le) e(o)[te] = Ae;
    $ = $.then(async () => {
      try {
        for (const te of [!0, !1]) {
          const Ae = le.filter((De) => De[1] === te).map((De) => De[0]);
          Ae.length && await Aa.choose(te ? "keep" : "discard", Ae);
        }
        g(i, "");
      } catch (te) {
        await H(), g(i, `That was not saved. ${te.message}`);
      }
    });
  }
  function ue(le) {
    const te = le.filter(([Ae, De]) => e(o)[Ae.s] !== De).map(([Ae, De]) => [Ae.s, De]);
    return te.length ? (g(b, [
      ...e(b),
      te.map(([Ae, De]) => [Ae, !De])
    ]), ee(te), !0) : !1;
  }
  function W() {
    const le = e(b).at(-1);
    if (!le) return;
    g(b, e(b).slice(0, -1)), ee(le);
    const te = e(u).findIndex((Ae) => Ae.s === le[0][0]);
    te >= 0 && Se(te);
  }
  const Y = (le, te) => ue(e(N).get(le).map((Ae) => [Ae, te]));
  function ne(le) {
    const te = Pl(e(N).get(le));
    ue(e(N).get(le).map((Ae) => [Ae, Ae === te])), e(w) && e(u).includes(te) && Se(e(u).indexOf(te));
  }
  function Z(le) {
    g(d, le, !0), v = g(w, !0);
  }
  function fe(le) {
    const te = [
      { label: "Open", run: () => Z(e(u).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => ue([[le, !e(o)[le.s]]])
      }
    ];
    return e(N).get(le.g).length < 2 ? te : [
      ...te,
      {
        label: "Keep only the best alike",
        run: () => ne(le.g)
      },
      { label: "Keep all alike", run: () => Y(le.g, !0) },
      { label: "Discard all alike", run: () => Y(le.g, !1) }
    ];
  }
  async function Se(le) {
    g(d, Math.min(Math.max(le, 0), e(u).length - 1), !0), g(m, v = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Nr();
    const te = he(e(d));
    if (!te) return;
    const Ae = e(z) + 30;
    te.top < scrollY ? scrollTo({ top: te.top - 12 }) : te.top + te.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: te.top + te.height + Ae - innerHeight + 90 });
  }
  const he = (le) => e(P).rows.find((te) => te.tiles?.some((Ae) => Ae.index === le));
  function ve() {
    const le = he(e(d)), te = le && le.top + e(z) + 30 - scrollY;
    return v && le && te + le.height > e(z) && te < innerHeight;
  }
  function ye(le) {
    if (!le.movementX && !le.movementY) return;
    const te = le.target.closest("[data-shot]");
    te && (g(d, Number(te.dataset.at), !0), v = !0, g(m, !1));
  }
  function Ue(le) {
    if (e(S) || e(p) || !e(u).length || le.altKey || le.metaKey) return;
    const te = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(u)[e(d)];
    if (le.ctrlKey) {
      if (te !== "z") return;
      W();
    } else if (te === "Escape") g(w, !1);
    else if (te === "?") g(S, "keys");
    else if (te === "u") W();
    else {
      if ((te === "Enter" || te === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Q.has(te)) {
        if (!e(w) && !ve()) Se(ie());
        else if (e(w) && (te === "ArrowUp" || te === "ArrowDown"))
          Se(Vp(e(u), e(d), te === "ArrowDown" ? 1 : -1));
        else if (te.startsWith("Arrow")) Se(Xp(e(P).rows, e(d), te));
        else if (te === "Enter" || te === " ")
          g(w, !e(w)), g(m, !0);
        else if (te === "a") Y(Ae.g, !0);
        else if (te === "b") ne(Ae.g);
        else if (te === "k") ue([[Ae, !0]]);
        else if ((te === "x" || te === "Delete") && le.shiftKey) Y(Ae.g, !1);
        else if (te === "x" || te === "Delete") {
          const De = e(o)[Ae.s];
          ue([[Ae, !De]]), De && e(w) && Se(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !le.ctrlKey && te.length === 1 && g(m, v, !0), le.preventDefault();
  }
  const Q = /* @__PURE__ */ new Set([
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
  function _e(le) {
    const te = le.filter((Ae) => e(u)[Ae].k === "video").length;
    return ci(le.length - te, te);
  }
  function ie() {
    return e(P).rows.find((te) => te.tiles?.some((Ae) => Ae.index !== void 0) && te.top >= scrollY)?.tiles.find((te) => te.index !== void 0).index ?? 0;
  }
  function me(le) {
    const te = e(N).get(le.g), Ae = te.filter((ct) => e(o)[ct.s]), De = le.size < te.length ? `${le.size} of ${te.length} alike` : `${te.length} alike`;
    return {
      several: te.length > 1,
      says: te.length > 1 ? De : "Like one you have",
      twin: te.length > 1 && te.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < te.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Pl(te),
      all: Ae.length === te.length,
      none: !Ae.length
    };
  }
  var Ve = Tg();
  Ot("keydown", mn, Ue), Ot("pagehide", mn, oe);
  var $e = Xe(Ve);
  Eo($e, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(le) {
      g(z, le, !0);
    },
    children: (le, te) => {
      var Ae = ea(), De = Xe(Ae);
      St(De, 17, () => e(F), ([ct, xt]) => ct, (ct, xt) => {
        var He = /* @__PURE__ */ B(() => cs(e(xt), 2));
        let Le = () => e(He)[0], ut = () => e(He)[1];
        var mt = ea(), Mt = Xe(mt);
        {
          var ht = (J) => {
            var xe = fg();
            let Be;
            var et = f(xe), wt = h(et), _t = f(wt);
            D(
              (lt) => {
                Be = Ye(xe, 1, "menu", null, Be, { on: e(c) === Le() }), pe(xe, "aria-pressed", e(c) === Le()), I(et, `${qo[Le()].label ?? ""} `), I(_t, lt);
              },
              [() => ft(ut())]
            ), X("click", xe, () => ce(Le())), _(J, xe);
          };
          K(Mt, (J) => {
            (ut() || Le() === "all" || Le() === e(c)) && J(ht);
          });
        }
        _(ct, mt);
      }), _(le, Ae);
    },
    $$slots: { default: !0 }
  });
  var Ke = h($e, 2);
  let Ce;
  var Qe = f(Ke);
  let Ee;
  St(Qe, 21, () => e(C), (le) => le.top, (le, te) => {
    var Ae = ea(), De = Xe(Ae);
    {
      var ct = (He) => {
        var Le = mg();
        let ut;
        var mt = f(Le);
        St(mt, 17, () => e(te).panels, (ht) => ht.x, (ht, J) => {
          var xe = pg();
          let Be, et;
          var wt = f(xe);
          {
            var _t = (lt) => {
              const Tt = /* @__PURE__ */ B(() => me(e(J)));
              var Ne = vg(), pt = Xe(Ne), Nt = f(pt), Pt = f(Nt), kt = h(Nt, 2);
              {
                var ke = (Pe) => {
                  var rt = fn();
                  D((it) => I(rt, it), [
                    () => [e(Tt).twin, e(Tt).keeping].filter(Boolean).join(", ")
                  ]), _(Pe, rt);
                };
                K(kt, (Pe) => {
                  e(J).w > 480 && Pe(ke);
                });
              }
              var Oe = h(pt, 2);
              {
                var Ge = (Pe) => {
                  var rt = hg(), it = Xe(rt), tt = h(it, 2), bt = h(tt, 2);
                  D(() => {
                    it.disabled = e(Tt).best, tt.disabled = e(Tt).all, bt.disabled = e(Tt).none;
                  }), X("click", it, () => ne(e(J).g)), X("click", tt, () => Y(e(J).g, !0)), X("click", bt, () => Y(e(J).g, !1)), _(Pe, rt);
                };
                K(Oe, (Pe) => {
                  e(Tt).several && Pe(Ge);
                });
              }
              D(() => I(Pt, e(Tt).says)), _(lt, Ne);
            };
            K(wt, (lt) => {
              e(J).label && lt(_t);
            });
          }
          D(() => {
            Be = Ye(xe, 1, "panel svelte-1bn1j5r", null, Be, { first: e(J).label, last: e(J).last }), et = Vt(xe, "", et, {
              left: `${e(J).x ?? ""}px`,
              width: `${e(J).w ?? ""}px`,
              height: `${e(J).h ?? ""}px`
            });
          }), _(ht, xe);
        });
        var Mt = h(mt, 2);
        St(Mt, 17, () => e(te).tiles, (ht) => ht.twin ? `twin ${ht.x}` : e(u)[ht.index].s, (ht, J) => {
          var xe = ea(), Be = Xe(xe);
          {
            var et = (_t) => {
              var lt = gg();
              let Tt;
              var Ne = f(lt);
              D(() => {
                Tt = Vt(lt, "", Tt, {
                  left: `${e(J).x ?? ""}px`,
                  top: `${e(J).y ?? ""}px`,
                  width: `${e(J).w ?? ""}px`,
                  height: `${e(J).h ?? ""}px`
                }), pe(Ne, "src", `/t/${e(J).twin.s ?? ""}.webp?now`);
              }), _(_t, lt);
            }, wt = (_t) => {
              const lt = /* @__PURE__ */ B(() => e(u)[e(J).index]);
              {
                let Tt = /* @__PURE__ */ B(() => e(T).has(e(lt).s)), Ne = /* @__PURE__ */ B(() => e(m) && e(d) === e(J).index);
                tg(_t, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e(J);
                  },
                  get kept() {
                    return e(o)[e(lt).s];
                  },
                  get best() {
                    return e(Tt);
                  },
                  get focused() {
                    return e(Ne);
                  },
                  onopen: () => Z(e(J).index),
                  onflip: () => ue([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (pt) => {
                    pt.preventDefault(), g(d, e(J).index, !0), g(p, { x: pt.clientX, y: pt.clientY, shot: e(lt) });
                  }
                });
              }
            };
            K(Be, (_t) => {
              e(J).twin ? _t(et) : _t(wt, -1);
            });
          }
          _(ht, xe);
        }), D(() => ut = Vt(Le, "", ut, {
          top: `${e(te).top ?? ""}px`,
          height: `${e(te).height ?? ""}px`
        })), _(He, Le);
      }, xt = (He) => {
        var Le = wg();
        let ut;
        var mt = f(Le), Mt = h(mt), ht = f(Mt);
        D(
          (J, xe) => {
            ut = Vt(Le, "", ut, { top: `${e(te).top ?? ""}px` }), I(mt, `${J ?? ""} `), I(ht, xe);
          },
          [
            () => li(e(te).day),
            () => _e(e(te).indices)
          ]
        ), _(He, Le);
      };
      K(De, (He) => {
        e(te).tiles ? He(ct) : He(xt, -1);
      });
    }
    _(le, Ae);
  });
  var Je = h(Qe, 2);
  {
    var ot = (le) => {
      var te = _g(), Ae = f(te);
      D(() => I(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(le, te);
    };
    K(Je, (le) => {
      e(l) && !e(u).length && le(ot);
    });
  }
  var yt = h(Ke, 2);
  {
    var Ie = (le) => {
      var te = yg(), Ae = f(te);
      {
        var De = (_t) => {
          var lt = bg(), Tt = f(lt);
          D(() => I(Tt, e(i) || a())), _(_t, lt);
        };
        K(Ae, (_t) => {
          (e(i) || a()) && _t(De);
        });
      }
      var ct = h(Ae, 2), xt = f(ct);
      let He;
      var Le = h(f(xt)), ut = f(Le), mt = h(Le, 4);
      let Mt;
      var ht = f(mt), J = h(xt, 2), xe = h(J, 2), Be = h(xe, 2), et = h(Be, 2), wt = f(et);
      Rn(ct, (_t) => Pn?.(_t)), D(
        (_t, lt, Tt) => {
          He = Vt(xt, "", He, _t), I(ut, lt), Mt = Ye(mt, 1, "svelte-1bn1j5r", null, Mt, { some: e(L).discarding }), I(ht, Tt), Be.disabled = !e(b).length, et.disabled = !e(l), I(wt, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(L).keeping),
          () => ft(e(L).discarding)
        ]
      ), X("click", J, () => g(S, "cancel")), X("click", xe, () => g(S, "keys")), X("click", Be, W), X("click", et, () => g(S, "add")), _(le, te);
    };
    K(yt, (le) => {
      (e(l) || e(i)) && le(Ie);
    });
  }
  var Ze = h(yt, 2);
  {
    var ge = (le) => {
      {
        let te = /* @__PURE__ */ B(() => fe(e(p).shot));
        Fi(le, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(te);
          },
          onclose: () => g(p, null)
        });
      }
    };
    K(Ze, (le) => {
      e(p) && le(ge);
    });
  }
  var be = h(Ze, 2);
  {
    var Te = (le) => {
      const te = /* @__PURE__ */ B(() => e(N).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ B(() => e(T).has(e(u)[e(d)].s));
        dg(le, {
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
            return e(te);
          },
          ongo: (De) => Se(e(d) + De),
          onflip: () => ue([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ne(e(u)[e(d)].g),
          onclose: () => g(w, !1)
        });
      }
    };
    K(be, (le) => {
      e(w) && e(u)[e(d)] && le(Te);
    });
  }
  var je = h(be, 2);
  {
    var at = (le) => {
      {
        let te = /* @__PURE__ */ B(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ B(() => e(E) ? `Add ${e(E)}` : "Finish");
        Rl(le, {
          get title() {
            return e(te);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => g(S, ""),
          onyes: async () => {
            g(S, ""), await $, t.onadd();
          },
          children: (De, ct) => {
            var xt = xg(), He = f(xt);
            {
              var Le = (xe) => {
                var Be = Tc(), et = f(Be);
                D((wt) => I(et, `${wt ?? ""} will be copied into the library.`), [() => ta(e(L).bytes)]), _(xe, Be);
              };
              K(He, (xe) => {
                e(E) && xe(Le);
              });
            }
            var ut = h(He, 2);
            {
              var mt = (xe) => {
                var Be = Tc(), et = f(Be);
                D((wt) => I(et, `The ${wt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(L).discarding)]), _(xe, Be);
              };
              K(ut, (xe) => {
                e(L).discarding && xe(mt);
              });
            }
            var Mt = h(ut, 2), ht = h(f(Mt)), J = f(ht);
            D(
              (xe) => {
                pe(ht, "title", t.batch.source), I(J, xe);
              },
              [() => gl(t.batch.source)]
            ), _(De, xt);
          },
          $$slots: { default: !0 }
        });
      }
    }, gt = (le) => {
      Rl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => g(S, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (te, Ae) => {
          var De = kg();
          _(te, De);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (le) => {
      Rl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => g(S, ""),
        onyes: () => g(S, ""),
        children: (te, Ae) => {
          var De = Eg(), ct = Xe(De);
          St(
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
            ([xt, He]) => xt,
            (xt, He) => {
              var Le = /* @__PURE__ */ B(() => cs(He, 2));
              let ut = () => e(Le)[0], mt = () => e(Le)[1];
              var Mt = Mg(), ht = Xe(Mt);
              St(ht, 20, () => ut().split(" "), (Be) => Be, (Be, et) => {
                var wt = Sg(), _t = f(wt);
                D(() => I(_t, et)), _(Be, wt);
              });
              var J = h(ht, 2), xe = f(J);
              D(() => I(xe, mt())), _(xt, Mt);
            }
          ), _(te, De);
        },
        $$slots: { default: !0 }
      });
    };
    K(je, (le) => {
      e(S) === "add" ? le(at) : e(S) === "cancel" ? le(gt, 1) : e(S) === "keys" && le(Rt, 2);
    });
  }
  D(() => {
    Ce = Vt(Ke, "", Ce, { "padding-top": `${e(z) + 30}px` }), Ee = Vt(Qe, "", Ee, { height: `${e(P).height ?? ""}px` });
  }), ov("y", () => e(k), (le) => g(k, le, !0)), md("innerHeight", (le) => g(A, le, !0)), X("pointermove", Qe, ye), Ir(Qe, "clientWidth", (le) => g(y, le)), _(n, Ve), jt();
}
qt(["click", "pointermove"]);
var Rg = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Pg = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), zg = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Og = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Cg(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, ""), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(void 0);
  async function u() {
    g(s, (await Aa.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  wn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    g(o, !0), g(i, "");
    try {
      const v = (await Aa.pick()).path;
      v && (g(r, v, !0), await Nr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      g(i, v.message, !0);
    } finally {
      g(o, !1);
    }
  }
  async function m(v) {
    g(l, v, !0), g(i, ""), await t.onscan(v), g(l, "");
  }
  ji(n, {
    title: "Where are the new photos?",
    children: (v, w) => {
      var S = Og(), b = h(Xe(S), 2);
      St(
        b,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, F) => {
          var H = Rg(), G = h(f(H), 2), q = f(G), oe = f(q), ce = h(q, 2), $ = f(ce), ee = h(G, 2), ue = f(ee);
          D(
            (W, Y) => {
              H.disabled = !!e(l), pe(H, "title", e(F).path), I(oe, e(F).label || "Card"), I($, `${W ?? ""} · ${Y ?? ""} on it`), I(ue, e(l) === e(F).path ? "Starting…" : "Find new photos");
            },
            [
              () => gl(e(F).path, 40),
              () => ta(e(F).used)
            ]
          ), X("click", H, () => m(e(F).path)), _(E, H);
        },
        (E) => {
          var F = Pg(), H = f(F);
          D(() => I(H, e(s) ? "Put a card in and it will show up here." : "")), _(E, F);
        }
      );
      var p = h(b, 2), y = h(f(p), 2), k = f(y);
      dl(k, !0);
      var A = h(k, 2), z = f(A), N = h(A, 2);
      let T;
      var P = f(N);
      Kn(N, (E) => g(c, E), () => e(c));
      var C = h(p, 2);
      {
        var L = (E) => {
          var F = zg(), H = f(F);
          D(() => I(H, e(i) || a())), _(E, F);
        };
        K(C, (E) => {
          (e(i) || a()) && E(L);
        });
      }
      D(
        (E, F) => {
          pe(k, "title", e(r)), A.disabled = e(o), I(z, e(o) ? "Choosing…" : "Choose…"), T = Ye(N, 1, "menu", null, T, E), N.disabled = F, I(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", p, (E) => {
        E.preventDefault(), m(e(r));
      }), ps(k, () => e(r), (E) => g(r, E)), X("click", A, d), _(v, S);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
var Lg = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Ng = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Ig = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Dg = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), jg = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Fg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Bg = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Hg = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), qg = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ug = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Wg(n, t) {
  Dt(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ B(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ B(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ B(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ B(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (S) => e(c) ? ta(S) : ft(S), d = /* @__PURE__ */ B(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), m = /* @__PURE__ */ B(() => e(d) > 0.05 ? Mp(e(l).left) : ""), v = /* @__PURE__ */ B(() => r.filter(([S]) => S === "new" || t.batch?.counts[S])), w = /* @__PURE__ */ B(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let S = /* @__PURE__ */ B(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    ji(n, {
      get title() {
        return e(S);
      },
      children: (b, p) => {
        var y = Ug(), k = Xe(y), A = f(k), z = h(k, 2);
        {
          var N = (T) => {
            var P = qg(), C = Xe(P);
            go(C, () => e(i), (W) => {
              var Y = Lg();
              let ne;
              var Z = f(Y);
              let fe;
              D(
                (Se) => {
                  ne = Ye(Y, 1, "track svelte-1p70u5a", null, ne, { unknown: t.running && !e(d) }), pe(Y, "aria-label", a[e(o)[e(i)]]), pe(Y, "aria-valuenow", Se), fe = Vt(Z, "", fe, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(W, Y);
            });
            var L = h(C, 2), E = f(L), F = f(E), H = h(E, 2), G = f(H), q = h(L, 2);
            St(q, 22, () => e(o), (W) => W, (W, Y, ne) => {
              var Z = Ig();
              let fe;
              var Se = f(Z), he = f(Se);
              {
                var ve = (Ue) => {
                  var Q = Ng();
                  _(Ue, Q);
                };
                K(he, (Ue) => {
                  e(ne) < e(i) && Ue(ve);
                });
              }
              var ye = h(Se);
              D(() => {
                pe(Z, "aria-current", e(ne) === e(i) ? "step" : void 0), fe = Ye(Z, 1, "svelte-1p70u5a", null, fe, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !t.running
                }), I(ye, ` ${a[Y] ?? ""}`);
              }), _(W, Z);
            });
            var oe = h(q, 2);
            {
              var ce = (W) => {
                var Y = jg(), ne = f(Y), Z = f(ne), fe = f(Z), Se = h(Z), he = f(Se), ve = h(ne, 2);
                St(ve, 17, () => e(v), ([ye, Ue]) => ye, (ye, Ue) => {
                  var Q = /* @__PURE__ */ B(() => cs(e(Ue), 2));
                  let _e = () => e(Q)[0], ie = () => e(Q)[1];
                  var me = Dg(), Ve = f(me), $e = f(Ve), Ke = h(Ve), Ce = f(Ke);
                  D(
                    (Qe) => {
                      Ye(me, 1, hl(_e()), "svelte-1p70u5a"), I($e, Qe), I(Ce, ie());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[_e()] ?? 0) : "–"
                    ]
                  ), _(ye, me);
                }), D(
                  (ye, Ue) => {
                    I(fe, ye), I(he, `found${Ue ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${ta(t.batch.bytes)}` : ""
                  ]
                ), _(W, Y);
              };
              K(oe, (W) => {
                e(s) || W(ce);
              });
            }
            var $ = h(oe, 2);
            {
              var ee = (W) => {
                var Y = Fg(), ne = h(f(Y), 2);
                X("click", ne, function(...Z) {
                  t.onstop?.apply(this, Z);
                }), _(W, Y);
              }, ue = (W) => {
                var Y = Hg(), ne = f(Y);
                let Z;
                var fe = f(ne), Se = h(ne, 2);
                {
                  var he = (ye) => {
                    var Ue = Bg();
                    X("click", Ue, function(...Q) {
                      t.oncancel?.apply(this, Q);
                    }), _(ye, Ue);
                  };
                  K(Se, (ye) => {
                    e(s) || ye(he);
                  });
                }
                var ve = h(Se, 2);
                D(
                  (ye) => {
                    Z = Ye(ne, 1, "svelte-1p70u5a", null, Z, ye), I(fe, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), X("click", ve, function(...ye) {
                  t.oncontinue?.apply(this, ye);
                }), _(W, Y);
              };
              K($, (W) => {
                t.running ? W(ee) : W(ue, -1);
              });
            }
            D(
              (W) => {
                I(F, `${W ?? ""} `), I(G, t.running ? e(m) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), _(T, P);
          };
          K(z, (T) => {
            t.running !== "drop" && T(N);
          });
        }
        D(
          (T) => {
            pe(k, "title", t.batch?.source), I(A, `${T ?? ""} `);
          },
          [
            () => t.batch ? gl(t.batch.source, 72) : ""
          ]
        ), _(b, y);
      },
      $$slots: { default: !0 }
    });
  }
  jt();
}
qt(["click"]);
var Yg = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Kg = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Gg = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Xg(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(Wt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ B(() => e(a)?.batch ?? null), i = /* @__PURE__ */ B(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      g(a, await Aa.status(), !0), g(r, "");
    } catch (b) {
      g(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (p) {
      await c(), g(r, p.message, !0);
    }
  }
  zt(() => {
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
    g(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var m = ea(), v = Xe(m);
  {
    var w = (b) => {
      {
        let p = /* @__PURE__ */ B(() => e(a).error || e(r));
        Ag(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Aa.add),
          oncancel: () => u(Aa.drop),
          get error() {
            return e(p);
          }
        });
      }
    }, S = (b) => {
      var p = Gg(), y = Xe(p);
      Eo(y, {});
      var k = h(y, 2), A = f(k);
      {
        var z = (L) => {
          var E = Yg(), F = f(E);
          D(() => I(F, e(r) || "Loading…")), _(L, E);
        }, N = (L) => {
          var E = Kg();
          _(L, E);
        }, T = (L) => {
          {
            let E = /* @__PURE__ */ B(() => e(r) || e(a).error);
            Cg(L, {
              onscan: (F) => u(() => Aa.scan(F)),
              get error() {
                return e(E);
              }
            });
          }
        }, P = (L) => {
          jp(L, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, C = (L) => {
          {
            let E = /* @__PURE__ */ B(() => e(i) === "start" ? null : e(l)), F = /* @__PURE__ */ B(() => e(r) || e(a).error);
            Wg(L, {
              get batch() {
                return e(E);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(F);
              },
              onstop: () => u(Aa.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Aa.add() : Aa.scan()),
              oncancel: () => u(Aa.drop)
            });
          }
        };
        K(A, (L) => {
          e(a) === null ? L(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? L(T, 2) : e(i) === "done" && !e(a).running ? L(P, 3) : L(C, -1) : L(N, 1);
        });
      }
      _(b, p);
    };
    K(v, (b) => {
      e(i) === "review" && !e(a).running ? b(w) : b(S, -1);
    });
  }
  _(n, m), jt();
}
class Vg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Bu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Jg = /\(.+\)/, Zg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Qg extends Vg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Jg.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Zg.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Ch(s, "change", o)
    );
  }
}
const Bs = "G:\\photos", Ac = [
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
      value: t ? `${Bs}\\${t}\\${n.key}` : `${Bs}\\${n.key}`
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
function Od(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Bs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Hi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function $g(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Rc = { width: "wide", height: "tall", long_edge: "on the long side" };
function tl(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Rc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Rc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function e1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Cd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && e1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Oo = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = t1(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), m = h(u, 2), v = f(m);
  D(
    (w, S) => {
      Ye(l, 1, hl(t()), "svelte-1vgp6n7"), I(i, a()), I(d, w), I(v, S);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : ta(s())
    ]
  ), _(n, o);
};
var t1 = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), n1 = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function a1(n, t) {
  Dt(t, !0);
  let a = re(t, "counts", 3, null), r = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ B(() => r() === "loading");
  var c = n1(), u = f(c);
  let d;
  var m = h(f(u), 2), v = f(m);
  Oo(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = h(v, 2);
  Oo(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var S = h(u, 2), b = h(f(S), 2), p = f(b);
  let y;
  var k = f(p);
  Oo(k, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var A = h(k, 2);
  Oo(A, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = h(p, 2), N = f(z), T = h(b, 2);
  let P;
  var C = f(T);
  {
    var L = (G) => {
      var q = fn("This can take half a minute.");
      _(G, q);
    }, E = (G) => {
      var q = fn("Rules changed since this count. Recounting can take half a minute.");
      _(G, q);
    }, F = (G) => {
      var q = fn();
      D(() => I(q, `Saved rules only, counted at ${s() ?? ""}.`)), _(G, q);
    }, H = (G) => {
      var q = fn("Not counted yet.");
      _(G, q);
    };
    K(C, (G) => {
      e(i) ? G(L) : o() ? G(E, 1) : r() ? G(F, 2) : G(H, -1);
    });
  }
  D(() => {
    d = Ye(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Ye(p, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), z.disabled = e(i), I(N, e(i) ? "Counting…" : "Recount"), P = Ye(T, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), X("click", z, function(...G) {
    t.onfiles?.apply(this, G);
  }), _(n, c), jt();
}
qt(["click"]);
function Ld(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function r1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function s1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Nd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Pc = "";
var o1 = /* @__PURE__ */ M('<span class="badge"> </span>'), l1 = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), i1 = /* @__PURE__ */ M('<button class="link">Name people</button>'), c1 = /* @__PURE__ */ M('<button class="link">Share</button>'), u1 = /* @__PURE__ */ M('<button class="link">Clear</button>'), d1 = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), f1 = /* @__PURE__ */ M('<span class="n"> </span>'), h1 = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), v1 = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), p1 = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), g1 = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Id(n, t) {
  Dt(t, !0);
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
  }, i = (z) => {
    const [N, T] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return N !== void 0 && T !== void 0 && N !== T;
  };
  let c = /* @__PURE__ */ V(Wt(Pc)), u = /* @__PURE__ */ V("");
  const d = (z) => r()[z] ?? [], m = /* @__PURE__ */ B(() => a().find((z) => z.name === e(c)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: N }) => !z && N.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ B(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ B(() => (e(m)?.options ?? []).filter((z) => e(v).every((N) => z.label.toLowerCase().includes(N))));
  function S(z) {
    g(c, Pc = z, !0), g(u, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(u) || (z.preventDefault(), z.stopPropagation(), g(u, ""));
  }
  var p = g1(), y = f(p);
  St(y, 23, a, (z) => z.name, (z, N, T, P) => {
    const C = /* @__PURE__ */ B(() => d(e(N).name).length);
    var L = l1();
    let E;
    var F = f(L), H = f(F), G = h(F, 2);
    {
      var q = (oe) => {
        var ce = o1(), $ = f(ce);
        D(() => I($, e(C))), _(oe, ce);
      };
      K(G, (oe) => {
        e(C) && oe(q);
      });
    }
    D(
      (oe) => {
        E = Ye(L, 1, "item kind svelte-19tg5h7", null, E, oe), pe(L, "aria-selected", e(N) === e(m)), pe(L, "data-current", e(N) === e(m)), I(H, e(N).title);
      },
      [
        () => ({
          here: e(N) === e(m),
          starts: i(e(T))
        })
      ]
    ), X("click", L, () => S(e(N).name)), _(z, L);
  });
  var k = h(y, 2);
  {
    var A = (z) => {
      var N = p1(), T = f(N), P = f(T), C = f(P), L = h(P, 2);
      {
        var E = (ee) => {
          var ue = i1();
          X("click", ue, () => location.assign("/people")), _(ee, ue);
        }, F = (ee) => {
          var ue = c1();
          X("click", ue, () => location.assign("/accounts")), _(ee, ue);
        };
        K(L, (ee) => {
          e(m).name === "person" && !pn ? ee(E) : e(m).name === "person" && ls && ee(F, 1);
        });
      }
      var H = h(L, 2);
      {
        var G = (ee) => {
          var ue = u1();
          X("click", ue, () => s()(e(m).name, [])), _(ee, ue);
        }, q = /* @__PURE__ */ B(() => d(e(m).name).length);
        K(H, (ee) => {
          e(q) && ee(G);
        });
      }
      var oe = h(T, 2);
      {
        var ce = (ee) => {
          var ue = d1();
          D(() => pe(ue, "aria-label", `Search ${e(m).title ?? ""}`)), X("keydown", ue, b), ps(ue, () => e(u), (W) => g(u, W)), _(ee, ue);
        };
        K(oe, (ee) => {
          e(m).options.length > o && ee(ce);
        });
      }
      var $ = h(oe, 2);
      St(
        $,
        21,
        () => e(w),
        (ee) => ee.value,
        (ee, ue) => {
          const W = /* @__PURE__ */ B(() => r1(e(m), r(), e(ue).value));
          var Y = h1();
          let ne;
          var Z = f(Y), fe = h(Z, 2), Se = f(fe), he = h(fe, 2);
          {
            var ve = (ye) => {
              var Ue = f1(), Q = f(Ue);
              D((_e) => I(Q, _e), [() => ft(e(ue).count)]), _(ye, Ue);
            };
            K(he, (ye) => {
              e(ue).count !== null && ye(ve);
            });
          }
          D(() => {
            ne = Ye(Y, 1, "item", null, ne, { on: e(W) }), pe(Y, "role", e(m).one ? "radio" : "checkbox"), pe(Y, "aria-checked", e(W)), pe(Y, "title", e(ue).label), Ye(Z, 1, hl(e(m).one ? "tickmark" : "box")), I(Se, e(ue).label);
          }), X("click", Y, () => s()(e(m).name, s1(e(m), r(), e(ue).value))), _(ee, Y);
        },
        (ee) => {
          var ue = v1(), W = f(ue);
          D((Y) => I(W, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), _(ee, ue);
        }
      ), D(() => {
        pe(N, "aria-label", e(m).title), I(C, e(m).title), pe($, "role", e(m).one ? "radiogroup" : null), pe($, "aria-label", e(m).one ? e(m).title : null);
      }), _(z, N);
    };
    K(k, (z) => {
      e(m) && z(A);
    });
  }
  _(n, p), jt();
}
qt(["click", "keydown"]);
const Dd = "photolib.mix";
function m1(n, t) {
  return n[t.name] ?? t.start;
}
function w1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function jd(n) {
  return Object.keys(n).length > 0;
}
function zc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Oc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function _1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function b1() {
  try {
    const n = JSON.parse(localStorage.getItem(Dd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function y1(n) {
  try {
    localStorage.setItem(Dd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var x1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), k1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), S1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), M1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Fd(n, t) {
  Dt(t, !0);
  let a = re(t, "groups", 19, () => []), r = re(t, "mix", 19, () => ({})), s = re(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ V(Wt({ ...r() }));
  const l = Sd((y) => s()(y), 220);
  cv(() => l.now(Qi(e(o))));
  const i = /* @__PURE__ */ B(() => a().flatMap((y) => y.sliders));
  function c(y, k) {
    g(o, w1(e(o), y, k), !0), l(Qi(e(o)));
  }
  function u(y) {
    g(o, y, !0), l.now(y);
  }
  var d = M1(), m = f(d), v = h(f(m), 2), w = h(v, 2);
  {
    var S = (y) => {
      var k = x1();
      X("click", k, () => u({})), _(y, k);
    }, b = /* @__PURE__ */ B(() => jd(e(o)));
    K(w, (y) => {
      e(b) && y(S);
    });
  }
  var p = h(m, 2);
  St(p, 21, a, (y) => y.title, (y, k) => {
    var A = S1(), z = f(A), N = f(z), T = h(z, 2);
    St(T, 17, () => e(k).sliders, (P) => P.name, (P, C) => {
      const L = /* @__PURE__ */ B(() => m1(e(o), e(C)));
      var E = k1();
      let F;
      var H = f(E), G = f(H), q = h(H, 2);
      let oe;
      var ce = f(q);
      D(
        ($) => {
          pe(E, "title", e(C).about), F = Ye(E, 1, "svelte-1t49skv", null, F, { moved: e(C).name in e(o) }), I(G, e(C).label), oe = Vt(q, "", oe, { "--at": (e(L) + 100) / 200 }), vr(ce, e(L)), pe(ce, "aria-label", e(C).label), pe(ce, "aria-valuetext", $);
        },
        [
          () => e(L) === 0 ? "Not counted" : `${Math.abs(e(L))}% ${e(L) < 0 ? "less" : "more"}`
        ]
      ), X("input", ce, ($) => c(e(C), $.currentTarget.valueAsNumber)), X("dblclick", ce, () => c(e(C), e(C).start)), _(P, E);
    }), D(() => I(N, e(k).title)), _(y, A);
  }), X("click", v, () => u(_1(e(i)))), _(n, d), jt();
}
qt(["click", "input", "dblclick"]);
var E1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function to(n, t) {
  Dt(t, !0);
  let a = re(t, "left", 3, 0), r = /* @__PURE__ */ V(null);
  wn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = E1();
  let o;
  var l = f(s);
  Mo(l, () => t.children), Kn(s, (i) => g(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), D(() => {
    pe(s, "aria-label", t.label), o = Vt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    ml?.apply(this, i);
  }), ka(1, s, () => el, () => ({ duration: 180 })), ka(2, s, () => el, () => ({ duration: 110 })), _(n, s), jt();
}
qt(["keydown"]);
var T1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), A1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), R1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), P1 = /* @__PURE__ */ M("<!> <!>", 1), z1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), O1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Bd(n, t) {
  Dt(t, !0);
  let a = re(t, "offered", 3, null), r = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ B(() => a()?.levels ?? []), i = /* @__PURE__ */ B(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ V(null);
  function u(A) {
    const z = { ...t.stacking, ...A };
    r().photos > 0 ? g(c, z, !0) : o()(z);
  }
  function d(A) {
    A !== e(i) && u({ level: A === a().default ? null : A });
  }
  var m = O1(), v = f(m), w = h(f(v), 2);
  let S;
  var b = h(v, 2);
  {
    var p = (A) => {
      var z = P1(), N = Xe(z);
      {
        var T = (L) => {
          var E = A1(), F = h(f(E), 2);
          St(F, 21, () => e(l), (q) => q.value, (q, oe) => {
            var ce = T1();
            let $;
            var ee = f(ce);
            D(() => {
              $ = Ye(ce, 1, "segment", null, $, { on: e(oe).value === e(i) }), pe(ce, "aria-checked", e(oe).value === e(i)), I(ee, e(oe).label);
            }), X("click", ce, () => d(e(oe).value)), _(q, ce);
          });
          var H = h(F, 2), G = f(H);
          D((q) => I(G, q), [
            () => e(l).find((q) => q.value === e(i))?.hint ?? ""
          ]), _(L, E);
        };
        K(N, (L) => {
          e(l).length && L(T);
        });
      }
      var P = h(N, 2);
      {
        var C = (L) => {
          var E = R1();
          _(L, E);
        };
        K(P, (L) => {
          s() && L(C);
        });
      }
      _(A, z);
    };
    K(b, (A) => {
      t.stacking.on && A(p);
    });
  }
  var y = h(b, 2);
  {
    var k = (A) => {
      var z = z1(), N = f(z), T = f(N), P = h(N, 2), C = f(P), L = h(C, 2);
      D(
        (E) => I(T, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), X("click", C, () => g(c, null)), X("click", L, () => {
        const E = e(c);
        g(c, null), o()(E);
      }), _(A, z);
    };
    K(y, (A) => {
      e(c) && A(k);
    });
  }
  D(() => {
    pe(v, "aria-checked", t.stacking.on), S = Ye(w, 1, "switch", null, S, { on: t.stacking.on });
  }), X("click", v, () => u({ on: !t.stacking.on })), _(n, m), jt();
}
qt(["click"]);
var C1 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), L1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), N1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Hd(n, t) {
  Dt(t, !0);
  let a = re(t, "disabled", 3, !1);
  var r = N1(), s = h(f(r), 2);
  St(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = L1(), c = f(i);
    {
      var u = (S) => {
        var b = C1();
        D(() => pe(b, "src", `/f/${e(l).face ?? ""}`)), _(S, b);
      };
      K(c, (S) => {
        e(l).face && S(u);
      });
    }
    var d = h(c, 2), m = f(d), v = h(d, 2), w = f(v);
    D(
      (S) => {
        i.disabled = a(), I(m, `Not ${e(l).name ?? ""}`), I(w, `${S ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), X("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), jt();
}
qt(["click"]);
var I1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function D1(n, t) {
  Dt(t, !0);
  let a = re(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ V(null);
  const o = /* @__PURE__ */ B(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  wn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = I1();
  let i;
  var c = f(l);
  Hd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Kn(l, (u) => g(s, u), () => e(s)), Rn(l, (u) => Pn?.(u)), D(() => i = Vt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), X("keydown", l, function(...u) {
    ml?.apply(this, u);
  }), ka(1, l, () => Fs, () => ({ duration: 160 })), ka(2, l, () => Fs, () => ({ duration: 100 })), _(n, l), jt();
}
qt(["keydown"]);
const On = 4, Ys = 220, qd = 380, nl = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Cc = 384, j1 = 0.9;
function F1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Cc ? !1 : Math.max(t, a) * r >= Cc * j1;
}
const B1 = 3;
function Ud(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (nl[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function wl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const qi = 28, di = 34, H1 = 24, al = 28, Wd = 14, Lc = 6, q1 = 2, U1 = 0.375, W1 = 0.95, Y1 = 2e-3, K1 = 0.01, G1 = 0.12, X1 = 960, V1 = 0.02, J1 = 800, Z1 = 640, Q1 = 1.5, $1 = 3, em = [1, 0.9, 0.8, 0.7], Yd = 76, Nc = 48, Wn = (n) => n.t ?? 0;
function fi(n, t, a) {
  return t === 0 || Wn(n[t]) !== Wn(n[t - 1]) ? !0 : Dr(n, t, a) !== Dr(n, t - 1, a);
}
const Ui = 8;
function Dr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ui && s < n.length && Wn(n[s]) === Wn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Ic = 2 ** 20;
function tm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Wn(n[t]) !== Wn(n[t - 1]);
  let d = s && t > 0 && !u ? Dr(n, t - 1, s) : void 0;
  for (let v = t; v < n.length; v++) {
    const w = Math.round(wl(n[v]) * Ic) / Ic, S = s ? Dr(n, v, s) : d;
    l[v - t + 1] = l[v - t] + w, i[v - t + 1] = i[v - t] + w * Ud(r, n[v]), c[v - t + 1] = c[v - t] + (S === d ? 0 : 1), d = S;
  }
  const m = (v, w) => c[w - t] - c[v - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, w) => l[w - t] - l[v - t],
    /** How many days start from `a` up to `b`. */
    started: m,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => m(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, w) {
      const S = m(v + 1, w), b = o ? (al + On) * m(v, w) + Wd * S : (qi - On) * S;
      return (a - On * (w - v - 1) - b + i[w - t] - i[v - t]) / (l[w - t] - l[v - t]);
    }
  };
}
function nm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, p; b < t; b = p) {
    for (p = b + 1; p < t && !l(p); ) p++;
    (s || !l(b) || o(b, p) < a * W1) && u.fill(1, b - n, p - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, m = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  m[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const p = b === t ? r : l(b), y = u[b - 1 - n];
    for (let k = b - 1; k >= n && !(u[k - n] !== y || y && !s && i(k + 1, b)); k--) {
      if (!d(k)) continue;
      const A = o(k, b);
      let z = Math.log(A / a) ** 2;
      if (A < a && z >= m[b - n]) break;
      let N = 0;
      if (A > a) {
        const P = Y1 + (p ? K1 : G1) * (1 - a / A);
        b === t && !r ? z = 0 : !s && P < z && ([z, N] = [P, 1]);
      }
      s && !l(k) && i(k + 1, b) && (z += V1);
      const T = m[k - n] + z;
      T < m[b - n] && (m[b - n] = T, v[b - n] = k, w[b - n] = N);
    }
  }
  const S = [];
  for (let b = t; b > n; b = S[0].from) {
    const p = v[b - n];
    S.unshift({ from: p, to: b, height: o(p, b), short: w[b - n] === 1 });
  }
  return S;
}
function am(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Ui, d = tm(n, t, a, o, l, i), m = a <= Z1 && c >= qd, v = m ? a * Q1 : c / (1 + U1 * c / a), w = m ? a * $1 : J1, S = a <= X1;
  let b = t, p = t;
  for (; b < u; ) {
    for (; p < u && d.wide(b, p) * v < a * Lc; ) p++;
    const y = d.wide(b, p) * v < a * Lc;
    if (y && !r) break;
    const k = nm(b, p, v, y, S, d);
    y || (k.length = Math.max(1, k.length - q1));
    for (const A of k) {
      const z = A.short || A.height > w;
      s(A.from, A.to, Math.round(z ? v : A.height), z), b = A.to;
    }
  }
  return b;
}
function Uo(n, t, a, r, s, o, l = null, i = !1, c = Ys) {
  for (; ; ) {
    const u = a < t.length ? Wn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Wn(t[d]) === u; ) d++;
    const m = d < t.length, v = m ? t.slice(0, d) : t;
    if (a = rm(n, v, a, r, m || s, o, l, i, c * em[u]), !m) return a;
  }
}
function rm(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + On : 0;
  return am(t, a, r, s, (v, w, S, b = !1) => {
    const p = [];
    for (let z = v; l && z < w; z++) {
      if (!fi(t, z, l)) continue;
      const N = Dr(t, z, l), P = z === 0 || Wn(t[z]) !== Wn(t[z - 1]) ? void 0 : Dr(t, z - 1, l);
      p.push({ at: z, day: N, month: P === void 0 || N?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const y = Wn(t[v]), k = y > 0 && (v === 0 || Wn(t[v - 1]) !== y), A = (p.length && !i ? di + (v > 0 && !k ? H1 : 0) : 0) + (k ? Yd : 0);
    n.push({ top: d + A, height: S, from: v, to: w, lead: A, loose: b, days: p, beside: i, part: k ? y : 0 }), d += A + S + On;
  }, o, l, i, c);
}
function wr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += al + On + (l > n.from ? Wd : 0) : l > n.from && (o += qi - On));
    const i = Ud(r, t[l]), c = Math.round(wl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + On;
  }
  return s;
}
function zl(n, t, a, r) {
  const s = sm(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Yd - Nc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Nc }, ...s];
}
function sm(n, t, a, r) {
  if (!n.days.length) return [];
  const s = wr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - On - al;
    return { ...o, beside: !0, leads: l === 0, x: i, w: al, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - qi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - di, height: di };
  });
}
function om(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function lo(n, t) {
  return nl[n] ? om(t, nl[n].steps.length) : [];
}
function Wi(n, t, a, r) {
  const { steps: s, lean: o } = nl[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, m = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: m(i), open: m(i + B1 * (u + 1) / t) };
  });
}
function Ol(n, t, a, r, s) {
  const o = Xn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of wr(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Xn(n, t, a) {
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
const Hs = [95, 125, 165, Ys, 290, qd], Yi = Hs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Hs[t - 1] * n)), n] : [n]);
function Os(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Yi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const wo = Hs[0], Ki = Hs[Hs.length - 1], Kd = "photos.zoom";
function fo(n, t, a = Hs) {
  const r = Os(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Gd(n) {
  return 100 * Math.log(n / wo) / Math.log(Ki / wo);
}
function Xd(n) {
  return Math.round(wo * (Ki / wo) ** (n / 100));
}
function lm() {
  const n = Number(localStorage.getItem(Kd));
  return n >= wo && n <= Ki ? n : Ys;
}
function im(n) {
  return localStorage.setItem(Kd, String(n)), n;
}
var cm = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), um = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Dc(n, t) {
  Dt(t, !0);
  const a = (m, v = $t, w = $t, S = $t, b = $t, p = $t, y = $t, k = $t, A = $t) => {
    const z = /* @__PURE__ */ B(() => fo(t.size, v()));
    var N = cm(), T = f(N), P = f(T);
    D(() => {
      pe(N, "title", S()), pe(N, "aria-label", w()), pe(N, "aria-disabled", e(z) === null), pe(P, "x", b()), pe(P, "y", p()), pe(P, "width", y()), pe(P, "height", k()), pe(P, "rx", A());
    }), X("click", N, () => e(z) !== null && t.onzoom(e(z))), _(m, N);
  }, r = /* @__PURE__ */ B(() => Gd(t.size));
  function s(m) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[m.key];
    if (!v) return;
    m.preventDefault();
    const w = fo(t.size, v, Yi);
    w !== null && t.onzoom(w);
  }
  var o = um(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = h(l, 2);
  let c;
  var u = h(f(i), 6), d = h(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), D(
    (m) => {
      c = Vt(i, "", c, { "--at": e(r) / 100 }), pe(u, "aria-valuetext", `${m ?? ""} pixels tall`), vr(u, e(r));
    },
    [() => Os(t.size)]
  ), X("keydown", u, s), X("input", u, (m) => t.onzoom(Xd(m.currentTarget.valueAsNumber))), _(n, o), jt();
}
qt(["click", "keydown", "input"]);
var dm = /* @__PURE__ */ M('<span class="badge"> </span>'), fm = /* @__PURE__ */ M("Filters<!>", 1), hm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), vm = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), pm = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), gm = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), mm = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), wm = /* @__PURE__ */ M("<div><!> <!></div>"), _m = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), bm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ym = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), xm = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), km = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Sm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Mm = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), Em = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Tm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Am = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rm = /* @__PURE__ */ M("<button>Stack these</button>"), Pm = /* @__PURE__ */ M('<button class="menu go"> </button>'), zm = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), Om = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), Cm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Lm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Nm = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Im = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Dm = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function jm(n, t) {
  Dt(t, !0);
  const a = (Ne, pt = $t, Nt) => {
    let Pt = /* @__PURE__ */ bo(() => bi(Nt?.(), !1));
    var kt = hm();
    let ke;
    var Oe = f(kt);
    {
      var Ge = (tt) => {
        var bt = fn();
        D(() => I(bt, e(Ue))), _(tt, bt);
      }, Pe = (tt) => {
        var bt = fn("Style");
        _(tt, bt);
      }, rt = (tt) => {
        var bt = fm(), Bt = h(Xe(bt));
        {
          var Ft = (vt) => {
            var At = dm(), Ht = f(At);
            D(() => I(Ht, e(Q))), _(vt, At);
          };
          K(Bt, (vt) => {
            e(Q) && vt(Ft);
          });
        }
        _(tt, bt);
      }, it = (tt) => {
        var bt = fn();
        D(() => I(bt, i().on ? "Stacks" : "Stacks off")), _(tt, bt);
      };
      K(Oe, (tt) => {
        pt() === "sort" ? tt(Ge) : pt() === "mix" ? tt(Pe, 1) : pt() === "filters" ? tt(rt, 2) : tt(it, -1);
      });
    }
    D(() => {
      ke = Ye(kt, 1, "menu svelte-zne36e", null, ke, { open: e(Y) === pt(), on: e(Pt) }), pe(kt, "aria-expanded", e(Y) === pt());
    }), X("click", kt, (tt) => Qe(pt(), tt)), _(Ne, kt);
  };
  let r = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "dates", 3, null), i = re(t, "stacking", 19, () => ({ on: !1, level: null })), c = re(t, "total", 3, null), u = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), m = re(t, "loading", 3, !1), v = re(t, "day", 3, null), w = re(t, "selecting", 3, !1), S = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = re(t, "onfilter", 3, () => {
  }), p = re(t, "onsort", 3, () => {
  }), y = re(t, "mixes", 3, null), k = re(t, "mix", 19, () => ({})), A = re(t, "onmix", 3, () => {
  }), z = re(t, "ondates", 3, () => {
  }), N = re(t, "onstack", 3, () => {
  }), T = re(t, "onzoom", 3, () => {
  }), P = re(t, "onclear", 3, () => {
  }), C = re(t, "onday", 3, () => {
  }), L = re(t, "onleaveday", 3, () => {
  }), E = re(t, "onselecting", 3, () => {
  }), F = re(t, "oncopy", 3, () => {
  }), H = re(t, "ondeselect", 3, () => {
  }), G = re(t, "onstackthese", 3, null), q = re(t, "ontakeout", 3, null), oe = re(t, "seeingOut", 3, !1), ce = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(t, "onnot", 3, () => {
  }), ee = re(t, "fixing", 3, !1), ue = re(t, "ontriage", 3, () => {
  }), W = re(t, "onsignout", 3, null), Y = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ne = /* @__PURE__ */ V(null), Z = /* @__PURE__ */ V(0), fe = /* @__PURE__ */ V(null);
  const Se = /* @__PURE__ */ B(() => u() ?? c()), he = /* @__PURE__ */ B(() => i().on ? d() ?? 0 : 0), ve = /* @__PURE__ */ B(() => Ld(r(), s())), ye = /* @__PURE__ */ B(() => r()?.sorts ?? []), Ue = /* @__PURE__ */ B(() => e(ye).find((Ne) => Ne.value === o())?.label ?? o()), Q = /* @__PURE__ */ B(() => Object.values(s()).reduce((Ne, pt) => Ne + pt.length, 0)), _e = /* @__PURE__ */ B(() => Nd(e(ve), s()));
  function ie(Ne) {
    b()(Ne.dimension, s()[Ne.dimension].filter((pt) => pt !== Ne.value));
  }
  let me = /* @__PURE__ */ V(!1);
  const Ve = /* @__PURE__ */ B(() => e(Y) === "filters" ? e(me) : e(_e).length > 0), $e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ke = /* @__PURE__ */ B(() => Math.min($e[e(Y)] ?? 0, e(Z))), Ce = /* @__PURE__ */ B(() => Math.max(0, Math.min((e(fe)?.offsetLeft ?? 0) - 13, e(Z) - e(Ke))));
  function Qe(Ne, pt) {
    g(fe, pt.currentTarget, !0), g(me, e(_e).length > 0), g(Y, e(Y) === Ne ? "" : Ne, !0);
  }
  function Ee() {
    g(Y, ""), e(fe)?.focus({ preventScroll: !0 });
  }
  function Je(Ne) {
    Ne.key === "Escape" && e(Y) && Ee();
  }
  let ot = /* @__PURE__ */ V(
    0
    // of the button the list of who is selected stands over
  );
  function yt(Ne) {
    const { left: pt, width: Nt } = Ne.currentTarget.getBoundingClientRect();
    g(ot, pt + Nt / 2), Qe("who", Ne);
  }
  function Ie(Ne) {
    g(Y, ""), $()(Ne);
  }
  function Ze(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && g(Y, "");
  }
  function ge(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && g(Y, "");
  }
  zt(() => {
    v()?.day, g(Y, "");
  }), wn(() => {
    const Ne = new ResizeObserver(([pt]) => {
      const Nt = Math.round(pt.borderBoxSize?.[0]?.blockSize ?? pt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Nt + "px");
    });
    return Ne.observe(e(ne)), () => {
      Ne.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var be = Dm();
  Ot("keydown", mn, Je), Ot("pointerdown", mn, Ze), Ot("focusin", mn, ge);
  var Te = Xe(be), je = f(Te), at = f(je);
  let gt;
  var Rt = f(at), le = f(Rt), te = f(le), Ae = h(le, 2), De = f(Ae), ct = h(Ae, 2);
  {
    var xt = (Ne) => {
      var pt = vm(), Nt = h(Xe(pt), 2), Pt = f(Nt), kt = h(Nt, 2), ke = f(kt);
      D(
        (Oe) => {
          I(Pt, Oe), I(ke, e(he) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(he))]
      ), _(Ne, pt);
    };
    K(ct, (Ne) => {
      e(he) && Ne(xt);
    });
  }
  Rn(at, (Ne) => Pn?.(Ne));
  var He = h(je, 2), Le = f(He);
  let ut;
  var mt = f(Le);
  {
    var Mt = (Ne) => {
      var pt = pm(), Nt = Xe(pt), Pt = f(Nt), kt = h(Nt, 2), ke = f(kt), Oe = h(ke, 2), Ge = f(Oe), Pe = h(Oe, 2), rt = h(kt, 2), it = f(rt);
      a(it, () => "stacks", () => !i().on);
      var tt = h(it, 2);
      Dc(tt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var bt = h(tt, 2);
      ai(bt, {}), D(
        (Bt, Ft, vt) => {
          pe(ke, "title", Bt), ke.disabled = !v().previous, I(Ge, Ft), pe(Pe, "title", vt), Pe.disabled = !v().next;
        },
        [
          () => v().previous ? mr(v().previous) : "No earlier photos",
          () => mr(v().day),
          () => v().next ? mr(v().next) : "No later photos"
        ]
      ), X("click", Pt, () => L()()), X("click", ke, () => C()(v().previous)), X("click", Pe, () => C()(v().next)), _(Ne, pt);
    }, ht = (Ne) => {
      var pt = _m(), Nt = Xe(pt), Pt = f(Nt);
      a(Pt, () => "sort");
      var kt = h(Pt, 2);
      {
        var ke = (Ht) => {
          {
            let Ut = /* @__PURE__ */ B(() => jd(k()));
            a(Ht, () => "mix", () => e(Ut));
          }
        };
        K(kt, (Ht) => {
          y() && Ht(ke);
        });
      }
      var Oe = h(kt, 2);
      a(Oe, () => "filters", () => e(Q) > 0);
      var Ge = h(Oe, 2);
      a(Ge, () => "stacks", () => !i().on);
      var Pe = h(Ge, 2);
      let rt;
      var it = h(Pe, 2);
      {
        var tt = (Ht) => {
          var Ut = wm();
          let kn;
          var _n = f(Ut);
          St(_n, 17, () => e(_e), (Jt) => Jt.dimension + " " + Jt.value, (Jt, Zt) => {
            var Sn = gm(), Ua = f(Sn), un = f(Ua);
            D(() => {
              pe(Sn, "title", `${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), pe(Sn, "aria-label", `Remove ${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), I(un, e(Zt).label);
            }), X("click", Sn, () => ie(e(Zt))), _(Jt, Sn);
          });
          var Zn = h(_n, 2);
          {
            var In = (Jt) => {
              var Zt = mm();
              X("click", Zt, () => P()()), _(Jt, Zt);
            };
            K(Zn, (Jt) => {
              e(_e).length > 1 && Jt(In);
            });
          }
          D(() => kn = Ye(Ut, 1, "chips svelte-zne36e", null, kn, { waiting: !e(Ve) })), _(Ht, Ut);
        };
        K(it, (Ht) => {
          (e(_e).length || e(Ve)) && Ht(tt);
        });
      }
      var bt = h(Nt, 2), Bt = f(bt);
      Dc(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Ft = h(Bt, 2);
      ai(Ft, {});
      var vt = h(Ft, 2);
      let At;
      D(() => {
        rt = Ye(Pe, 1, "menu svelte-zne36e", null, rt, { on: w() }), pe(Pe, "aria-checked", w()), At = Ye(vt, 1, "menu round svelte-zne36e", null, At, { open: e(Y) === "more" }), pe(vt, "aria-expanded", e(Y) === "more");
      }), X("click", Pe, () => E()(!w())), X("click", vt, (Ht) => Qe("more", Ht)), _(Ne, pt);
    };
    K(mt, (Ne) => {
      v() ? Ne(Mt) : Ne(ht, -1);
    });
  }
  Rn(Le, (Ne) => Pn?.(Ne));
  var J = h(Le, 2);
  {
    var xe = (Ne) => {
      to(Ne, {
        label: "Sort",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (pt, Nt) => {
          var Pt = km(), kt = Xe(Pt);
          St(kt, 23, () => e(ye), (Ge) => Ge.value, (Ge, Pe, rt) => {
            var it = bm();
            let tt;
            var bt = f(it), Bt = f(bt);
            D(() => {
              tt = Ye(it, 1, "item svelte-zne36e", null, tt, {
                pair: e(rt) > 0 && e(rt) % 2 === 0,
                on: e(Pe).value === o()
              }), pe(it, "aria-checked", e(Pe).value === o()), pe(it, "data-current", e(Pe).value === o()), I(Bt, e(Pe).label);
            }), X("click", it, () => {
              p()(e(Pe).value), Ee();
            }), _(Ge, it);
          });
          var ke = h(kt, 2);
          {
            var Oe = (Ge) => {
              var Pe = xm(), rt = h(f(Pe), 2);
              St(rt, 21, () => Di, (it) => it.value, (it, tt) => {
                var bt = ym();
                let Bt;
                var Ft = f(bt);
                D(() => {
                  Bt = Ye(bt, 1, "segment", null, Bt, { on: e(tt).value === l() }), pe(bt, "aria-checked", e(tt).value === l()), I(Ft, e(tt).label);
                }), X("click", bt, () => z()(e(tt).value)), _(it, bt);
              }), _(Ge, Pe);
            };
            K(ke, (Ge) => {
              l() !== null && Ge(Oe);
            });
          }
          _(pt, Pt);
        },
        $$slots: { default: !0 }
      });
    }, Be = (Ne) => {
      to(Ne, {
        label: "Style",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (pt, Nt) => {
          Fd(pt, {
            get groups() {
              return y();
            },
            get mix() {
              return k();
            },
            get onmix() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, et = (Ne) => {
      to(Ne, {
        label: "Filters",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (pt, Nt) => {
          Id(pt, {
            get dimensions() {
              return e(ve);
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
    }, wt = (Ne) => {
      to(Ne, {
        label: "Stacks",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (pt, Nt) => {
          {
            let Pt = /* @__PURE__ */ B(() => r()?.stacking), kt = /* @__PURE__ */ B(() => !m() && c() !== null && c() === u());
            Bd(pt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Pt);
              },
              get selected() {
                return S();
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
    }, _t = (Ne) => {
      to(Ne, {
        label: "More",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (pt, Nt) => {
          var Pt = Tm(), kt = f(Pt);
          {
            var ke = (Ge) => {
              var Pe = Mm(), rt = Xe(Pe);
              {
                var it = (bt) => {
                  var Bt = Sm(), Ft = Xe(Bt), vt = h(Ft, 2);
                  X("click", Ft, () => location.assign("/people")), X("click", vt, () => location.assign("/accounts")), _(bt, Bt);
                };
                K(rt, (bt) => {
                  ls && bt(it);
                });
              }
              var tt = h(rt, 2);
              X("click", tt, () => W()()), _(Ge, Pe);
            }, Oe = (Ge) => {
              var Pe = Em(), rt = Xe(Pe), it = h(rt, 2), tt = h(it, 2), bt = h(tt, 2);
              X("click", rt, () => location.assign("/add")), X("click", it, () => location.assign("/people")), X("click", tt, () => ue()()), X("click", bt, () => location.assign("/out")), _(Ge, Pe);
            };
            K(kt, (Ge) => {
              W() ? Ge(ke) : Ge(Oe, -1);
            });
          }
          _(pt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    K(J, (Ne) => {
      e(Y) === "sort" ? Ne(xe) : e(Y) === "mix" && y() ? Ne(Be, 1) : e(Y) === "filters" ? Ne(et, 2) : e(Y) === "stacks" ? Ne(wt, 3) : e(Y) === "more" && Ne(_t, 4);
    });
  }
  Kn(Te, (Ne) => g(ne, Ne), () => e(ne));
  var lt = h(Te, 2);
  {
    var Tt = (Ne) => {
      var pt = Im(), Nt = Xe(pt), Pt = f(Nt);
      {
        var kt = (Pe) => {
          var rt = Lm(), it = Xe(rt), tt = f(it), bt = f(tt), Bt = h(tt, 2), Ft = f(Bt), vt = h(Bt, 2);
          {
            var At = (un) => {
              var en = Am(), tn = h(Xe(en), 2), na = f(tn), aa = h(tn, 2), bn = f(aa);
              D(
                (ca) => {
                  I(na, ca), I(bn, S().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(S().stacks)]
              ), _(un, en);
            };
            K(vt, (un) => {
              S().stacks && un(At);
            });
          }
          var Ht = h(it, 2);
          {
            var Ut = (un) => {
              var en = Rm();
              let tn;
              D(() => {
                tn = Ye(en, 1, "menu", null, tn, { go: !ce().theirs }), en.disabled = ee();
              }), X("click", en, () => G()()), _(un, en);
            };
            K(Ht, (un) => {
              G() && un(Ut);
            });
          }
          var kn = h(Ht, 2);
          {
            var _n = (un) => {
              var en = Pm(), tn = f(en);
              D(() => {
                en.disabled = ee(), I(tn, oe() ? "Put back" : "Take out");
              }), X("click", en, () => q()()), _(un, en);
            };
            K(kn, (un) => {
              q() && un(_n);
            });
          }
          var Zn = h(kn, 2);
          {
            var In = (un) => {
              const en = /* @__PURE__ */ B(() => {
                const { name: Gn, photos: Fe } = ce().one;
                return { name: Gn, photos: Fe };
              });
              var tn = Om();
              let na;
              var aa = f(tn), bn = f(aa), ca = h(aa, 2);
              {
                var ar = (Gn) => {
                  var Fe = zm(), wa = f(Fe);
                  D((jr) => I(wa, `in ${jr ?? ""}`), [() => ft(e(en).photos)]), _(Gn, Fe);
                };
                K(ca, (Gn) => {
                  e(en).photos < S().photos && Gn(ar);
                });
              }
              D(() => {
                na = Ye(tn, 1, "menu not svelte-zne36e", null, na, { go: ce().theirs }), tn.disabled = ee(), pe(tn, "title", `${e(en).name ?? ""} is in none of the selected photos`), I(bn, `Not ${e(en).name ?? ""}`);
              }), X("click", tn, () => Ie(ce().one)), _(un, tn);
            };
            K(Zn, (un) => {
              ce().one && un(In);
            });
          }
          var Jt = h(Zn, 2);
          {
            var Zt = (un) => {
              var en = Cm();
              let tn;
              var na = f(en);
              {
                var aa = (bn) => {
                  var ca = fn("Wrong person");
                  _(bn, ca);
                };
                K(na, (bn) => {
                  ce().one || bn(aa);
                });
              }
              D(() => {
                tn = Ye(en, 1, "menu svelte-zne36e", null, tn, { round: ce().one, open: e(Y) === "who" }), en.disabled = ee(), pe(en, "aria-label", ce().one ? "Somebody else who is not in these" : null), pe(en, "aria-expanded", e(Y) === "who");
              }), X("click", en, yt), _(un, en);
            };
            K(Jt, (un) => {
              ce().all.length > 1 && un(Zt);
            });
          }
          var Sn = h(Jt, 2), Ua = h(Sn, 2);
          D(
            (un) => {
              I(bt, un), I(Ft, S().photos === 1 ? "photo" : "photos");
            },
            [() => ft(S().photos)]
          ), X("click", Sn, () => F()()), X("click", Ua, () => H()()), _(Pe, rt);
        }, ke = (Pe) => {
          var rt = Nm(), it = h(Xe(rt), 2);
          X("click", it, () => E()(!1)), _(Pe, rt);
        };
        K(Pt, (Pe) => {
          S().photos ? Pe(kt) : Pe(ke, -1);
        });
      }
      Rn(Nt, (Pe) => Pn?.(Pe));
      var Oe = h(Nt, 2);
      {
        var Ge = (Pe) => {
          D1(Pe, {
            get x() {
              return e(ot);
            },
            get people() {
              return ce().all;
            },
            get disabled() {
              return ee();
            },
            onnot: Ie
          });
        };
        K(Oe, (Pe) => {
          e(Y) === "who" && ce().all.length && Pe(Ge);
        });
      }
      ka(1, Nt, () => Fs, () => ({ duration: 180 })), ka(2, Nt, () => Fs, () => ({ duration: 120 })), _(Ne, pt);
    };
    K(lt, (Ne) => {
      w() && !v() && Ne(Tt);
    });
  }
  D(
    (Ne) => {
      gt = Ye(at, 1, "glass lifts tally svelte-zne36e", null, gt, { paired: i().on, loading: m() }), pe(at, "aria-busy", m()), I(te, Ne), I(De, e(Se) === 1 ? "photo" : "photos"), ut = Ye(Le, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ve) });
    },
    [() => e(Se) === null ? "…" : ft(e(Se))]
  ), Ir(He, "clientWidth", (Ne) => g(Z, Ne)), _(n, be), jt();
}
qt(["click"]);
function Fm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Bm(n, { delay: t = 0, duration: a = 400, easing: r = Fm, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), m = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), S = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * m}px;padding-${u[1]}: ${y * v}px;margin-${u[0]}: ${y * w}px;margin-${u[1]}: ${y * S}px;border-${u[0]}-width: ${y * b}px;border-${u[1]}-width: ${y * p}px;min-${i}: 0`
  };
}
var Hm = /* @__PURE__ */ Jn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function is(n, t) {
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
  var r = Hm(), s = f(r);
  D(() => pe(s, "d", a[t.name])), _(n, r);
}
var qm = /* @__PURE__ */ M('<span class="n"> </span>'), Um = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Wm = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Ym = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), Km = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp">There is a newer version of this app. Open this site in Chrome to get it, and install it over this one.</p>'), Gm = /* @__PURE__ */ M('<a class="item svelte-1rx2grp" href="/app" download="" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp">It brings photos in with the app closed</small></span></a>'), Xm = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>');
function Vm(n, t) {
  Dt(t, !0), wn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [vl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ B(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((y) => {
      const [k, A] = a[y.edge] ?? [`Up to ${y.edge} pixels`, "To zoom in further"];
      return { ...y, name: k, hint: A };
    })
  ]), s = /* @__PURE__ */ B(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ B(() => `${ta(t.keeping.done)} of ${ta(t.keeping.total)}`), l = /* @__PURE__ */ B(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ B(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = Xm(), u = f(c);
  St(u, 21, () => e(r), (y) => y.edge, (y, k) => {
    var A = Um();
    let z;
    var N = f(A), T = f(N), P = h(T), C = f(P), L = h(N, 2);
    {
      var E = (F) => {
        var H = qm(), G = f(H);
        D((q) => I(G, q), [() => ta(e(k).bytes)]), _(F, H);
      };
      K(L, (F) => {
        e(k).bytes && F(E);
      });
    }
    D(() => {
      z = Ye(A, 1, "item svelte-1rx2grp", null, z, { on: e(k).edge === t.keeping.level }), pe(A, "aria-checked", e(k).edge === t.keeping.level), I(T, e(k).name), I(C, e(k).hint);
    }), X("click", A, () => e(k).edge !== t.keeping.level && t.onkeep(e(k).edge)), _(y, A);
  });
  var d = h(u, 2);
  {
    var m = (y) => {
      var k = Ym(), A = f(k);
      {
        var z = (P) => {
          var C = Wm(), L = f(C);
          let E;
          D(() => E = Vt(L, "", E, { width: `${e(s) * 100}%` })), _(P, C);
        };
        K(A, (P) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && P(z);
        });
      }
      var N = h(A, 2), T = f(N);
      D(() => I(T, e(i))), _(y, k);
    };
    K(d, (y) => {
      t.keeping.level && e(i) && y(m);
    });
  }
  var v = h(d, 2);
  {
    var w = (y) => {
      var k = Km();
      _(y, k);
    }, S = (y) => {
      var k = Gm();
      _(y, k);
    };
    K(v, (y) => {
      t.keeping.app && t.keeping.closed ? y(w) : t.keeping.app && y(S, 1);
    });
  }
  var b = h(v, 2), p = f(b);
  D(() => I(p, `${t.keeping.sealed ? "Kept photos are encrypted, and open" : "Kept photos open"} without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.`)), _(n, c), jt();
}
qt(["click"]);
var Jm = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Jr(n, t) {
  Dt(t, !0);
  let a = re(t, "slim", 3, !1), r = /* @__PURE__ */ V(null);
  wn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (m) => {
        const v = (1 - m) ** 3;
        return `opacity: ${Math.min(1, m * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = Jm();
  let l;
  var i = f(o);
  Mo(i, () => t.children), Kn(o, (c) => g(r, c), () => e(r)), Rn(o, (c) => Pn?.(c)), D(() => {
    l = Ye(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), pe(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    ml?.apply(this, c);
  }), ka(1, o, () => s, () => ({ duration: 240 })), ka(2, o, () => s, () => ({ duration: 120 })), _(n, o), jt();
}
qt(["keydown"]);
var Zm = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Qm(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(!1);
  const r = /* @__PURE__ */ B(() => Gd(t.size) / 100);
  function s(b) {
    const p = fo(t.size, b);
    p !== null && t.onzoom(p);
  }
  function o(b) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    p && (b.preventDefault(), b.stopPropagation(), s(p));
  }
  var l = Zm();
  let i, c;
  var u = f(l), d = f(u);
  is(d, { name: "smaller" });
  var m = h(u, 2), v = h(f(m), 4), w = h(m, 2), S = f(w);
  is(S, { name: "larger" }), D(
    (b, p) => {
      i = Ye(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Vt(l, "", c, { "--at": e(r) }), u.disabled = b, pe(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), vr(v, e(r) * 100), w.disabled = p;
    },
    [
      () => fo(t.size, -1) === null,
      () => fo(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", v, (b) => t.onzoom(Xd(b.currentTarget.valueAsNumber))), X("keydown", v, o), X("pointerdown", v, () => g(a, !0)), X("pointerup", v, () => g(a, !1)), Ot("pointercancel", v, () => g(a, !1)), X("change", v, () => g(a, !1)), X("click", w, () => s(1)), _(n, l), jt();
}
qt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const bs = (n, t = $t, a = $t, r = $t, s) => {
  let o = /* @__PURE__ */ bo(() => bi(s?.(), !1));
  var l = t0(), i = f(l);
  is(i, {
    get name() {
      return t();
    }
  }), D(() => {
    pe(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), _(n, l);
}, jc = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = r0();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var c = a0();
    let u;
    var d = f(c);
    D(() => {
      u = Ye(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), pe(c, "aria-checked", e(i).value === r()), I(d, e(i).label);
    }), X("click", c, () => s()(e(i).value)), _(l, c);
  }), D(() => pe(o, "aria-label", t())), _(n, o);
};
var $m = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), e0 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), t0 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), n0 = /* @__PURE__ */ M("<!> <!> <!>", 1), a0 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), r0 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), s0 = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), o0 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), l0 = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), i0 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), c0 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), u0 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), d0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), f0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), h0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), v0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), p0 = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), g0 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), m0 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), w0 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), _0 = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), b0 = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), y0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), x0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), k0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), S0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), M0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), E0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), T0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), A0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), R0 = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function P0(n, t) {
  Dt(t, !0);
  const a = (ke, Oe = $t, Ge = $t, Pe = $t, rt) => {
    let it = /* @__PURE__ */ bo(() => bi(rt?.(), 0));
    var tt = e0();
    let bt;
    var Bt = f(tt);
    is(Bt, {
      get name() {
        return Ge();
      }
    });
    var Ft = h(Bt, 2);
    {
      var vt = (At) => {
        var Ht = $m(), Ut = f(Ht);
        D(() => I(Ut, e(it))), _(At, Ht);
      };
      K(Ft, (At) => {
        e(it) && At(vt);
      });
    }
    D(() => {
      bt = Ye(tt, 1, "tool svelte-cmxzsd", null, bt, { on: e(fe) === Oe() }), pe(tt, "aria-label", Pe()), pe(tt, "aria-expanded", e(fe) === Oe());
    }), X("click", tt, (At) => yt(Oe(), At)), _(ke, tt);
  }, r = (ke) => {
    var Oe = n0(), Ge = Xe(Oe);
    a(Ge, () => "stacks", () => "stacks", () => "Stacks");
    var Pe = h(Ge, 2);
    a(Pe, () => "zoom", () => "zoom", () => "Zoom");
    var rt = h(Pe, 2);
    bs(rt, () => e(ye) === "dark" ? "sun" : "moon", () => e(ye) === "dark" ? "White background" : "Black background", () => () => g(ye, Ci(e(ye) === "dark" ? "light" : "dark"), !0)), _(ke, Oe);
  };
  let s = re(t, "facets", 3, null), o = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), i = re(t, "dates", 3, null), c = re(t, "stacking", 19, () => ({ on: !1, level: null })), u = re(t, "total", 3, null), d = re(t, "tiles", 3, null), m = re(t, "stacked", 3, null), v = re(t, "loading", 3, !1), w = re(t, "day", 3, null), S = re(t, "selecting", 3, !1), b = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = re(t, "onfilter", 3, () => {
  }), y = re(t, "onsort", 3, () => {
  }), k = re(t, "mixes", 3, null), A = re(t, "mix", 19, () => ({})), z = re(t, "onmix", 3, () => {
  }), N = re(t, "ondates", 3, () => {
  }), T = re(t, "onstack", 3, () => {
  }), P = re(t, "onzoom", 3, () => {
  }), C = re(t, "onclear", 3, () => {
  }), L = re(t, "onday", 3, () => {
  }), E = re(t, "onleaveday", 3, () => {
  }), F = re(t, "onselecting", 3, () => {
  }), H = re(t, "oncopy", 3, () => {
  }), G = re(t, "onstackthese", 3, null), q = re(t, "ontakeout", 3, null), oe = re(t, "seeingOut", 3, !1), ce = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(t, "onnot", 3, () => {
  }), ee = re(t, "fixing", 3, !1), ue = re(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), W = re(
    t,
    "onpeople",
    3,
    null
    // the same
  ), Y = re(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ne = re(t, "onkeep", 3, () => {
  }), Z = re(t, "onlookkeep", 3, () => {
  }), fe = /* @__PURE__ */ V(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), Se = /* @__PURE__ */ V(0), he = null, ve = /* @__PURE__ */ V(null), ye = /* @__PURE__ */ V(Wt(Oi())), Ue = /* @__PURE__ */ V(
    !1
    // the corner's icon has opened into its words
  );
  const Q = /* @__PURE__ */ B(() => d() ?? u()), _e = /* @__PURE__ */ B(() => c().on ? m() ?? 0 : 0), ie = /* @__PURE__ */ B(() => Ld(s(), o())), me = /* @__PURE__ */ B(() => Nd(e(ie), o())), Ve = /* @__PURE__ */ B(() => S() && !w()), $e = (ke, Oe) => `${ft(ke)} ${ke === 1 ? Oe : Oe + "s"}`, Ke = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ce = /* @__PURE__ */ B(() => s()?.sorts ?? []), Qe = /* @__PURE__ */ B(() => e(Ce).flatMap((ke, Oe) => Oe % 2 ? [] : [
    {
      name: Ke[ke.value] ?? ke.label,
      ways: e(Ce).slice(Oe, Oe + 2)
    }
  ])), Ee = /* @__PURE__ */ B(() => e(Qe).find(({ ways: ke }) => ke.some((Oe) => Oe.value === l()))), Je = /* @__PURE__ */ B(() => e(Ce).find((ke) => ke.value === l())?.label ?? "");
  function ot(ke) {
    p()(ke.dimension, o()[ke.dimension].filter((Oe) => Oe !== ke.value));
  }
  function yt(ke, Oe) {
    he = Oe.currentTarget;
    const { left: Ge, width: Pe } = he.getBoundingClientRect();
    g(Se, Ge + Pe / 2), g(fe, e(fe) === ke ? "" : ke, !0);
  }
  zt(() => e(fe) ? mo(() => g(fe, "")) : void 0), zt(() => e(Ve) && !e(fe) ? mo(() => F()(!1)) : void 0);
  function Ie(ke) {
    ke.key !== "Escape" || !e(fe) || (g(fe, ""), he?.focus({ preventScroll: !0 }));
  }
  function Ze() {
    e(Ue) && ue()(), g(Ue, !e(Ue));
  }
  zt(() => {
    if (!e(Ue)) return;
    const ke = setTimeout(() => g(Ue, !1), 5e3);
    return () => clearTimeout(ke);
  });
  function ge(ke) {
    ke.target.closest(".out") || g(Ue, !1), !(!e(fe) || ke.target.closest(".popover, .pill, .corner")) && (ke.preventDefault(), ke.stopPropagation(), g(fe, ""));
  }
  zt(() => {
    w()?.day, e(Ve), g(fe, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(fe) || e(Ue) ? "hidden" : "visible"));
  const be = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  wn(() => {
    const ke = document.documentElement.style, Oe = new ResizeObserver(() => ke.setProperty("--header-h", `calc(${e(ve).offsetHeight}px - var(--header-top))`));
    Oe.observe(e(ve));
    for (const [Ge, Pe] of Object.entries(be)) ke.setProperty(Ge, Pe);
    return () => {
      Oe.disconnect();
      for (const Ge in be) ke.removeProperty(Ge);
    };
  });
  var Te = R0();
  Ot("keydown", mn, Ie), Ot("click", mn, ge, !0);
  var je = Xe(Te);
  let at;
  var gt = f(je);
  let Rt;
  var le = f(gt), te = h(gt, 2), Ae = f(te), De = h(te, 2);
  {
    var ct = (ke) => {
      var Oe = s0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "person" }), D(() => Ge = Ye(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(Ue), beside: Y() })), X("click", Oe, () => W()()), _(ke, Oe);
    };
    K(De, (ke) => {
      W() && !w() && ke(ct);
    });
  }
  var xt = h(De, 2);
  {
    var He = (ke) => {
      var Oe = o0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "keep" }), D(() => {
        Ge = Ye(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(Ue) }), pe(Oe, "aria-expanded", e(fe) === "keep");
      }), X("click", Oe, (rt) => yt("keep", rt)), _(ke, Oe);
    };
    K(xt, (ke) => {
      Y() && !w() && ke(He);
    });
  }
  var Le = h(xt, 2);
  {
    var ut = (ke) => {
      var Oe = l0();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "out" }), D(() => {
        Ge = Ye(Oe, 1, "out svelte-cmxzsd", null, Ge, { open: e(Ue) }), pe(Oe, "aria-expanded", e(Ue));
      }), X("click", Oe, Ze), _(ke, Oe);
    };
    K(Le, (ke) => {
      ue() && !w() && ke(ut);
    });
  }
  var mt = h(Le, 2);
  {
    var Mt = (ke) => {
      var Oe = c0();
      St(Oe, 21, () => e(me), (Ge) => Ge.dimension + " " + Ge.value, (Ge, Pe) => {
        var rt = i0(), it = f(rt), tt = f(it);
        D(() => {
          pe(rt, "aria-label", `Remove ${e(Pe).title ?? ""}: ${e(Pe).label ?? ""}`), I(tt, e(Pe).label);
        }), X("click", rt, () => ot(e(Pe))), _(Ge, rt);
      }), _(ke, Oe);
    };
    K(mt, (ke) => {
      e(me).length && !w() && ke(Mt);
    });
  }
  Kn(je, (ke) => g(ve, ke), () => e(ve));
  var ht = h(je, 2);
  let J;
  var xe = f(ht);
  {
    var Be = (ke) => {
      var Oe = g0(), Ge = Xe(Oe);
      bs(Ge, () => "close", () => "Stop selecting", () => () => F()(!1));
      var Pe = h(Ge, 2), rt = f(Pe);
      {
        var it = (Ft) => {
          var vt = d0(), At = Xe(vt), Ht = f(At), Ut = h(At, 2);
          {
            var kn = (_n) => {
              var Zn = u0(), In = f(Zn);
              D((Jt) => I(In, Jt), [() => $e(b().stacks, "stack")]), _(_n, Zn);
            };
            K(Ut, (_n) => {
              b().stacks && _n(kn);
            });
          }
          D((_n) => I(Ht, _n), [() => $e(b().photos, "photo")]), _(Ft, vt);
        }, tt = (Ft) => {
          var vt = f0();
          _(Ft, vt);
        };
        K(rt, (Ft) => {
          b().photos ? Ft(it) : Ft(tt, -1);
        });
      }
      var bt = h(Pe, 2);
      {
        var Bt = (Ft) => {
          var vt = p0(), At = Xe(vt);
          {
            var Ht = (Jt) => {
              a(Jt, () => "who", () => "person", () => "Who is not in these photos");
            };
            K(At, (Jt) => {
              ce().all.length && Jt(Ht);
            });
          }
          var Ut = h(At, 2), kn = h(Ut, 2);
          {
            var _n = (Jt) => {
              var Zt = h0();
              D(() => Zt.disabled = ee()), X("click", Zt, () => G()()), _(Jt, Zt);
            };
            K(kn, (Jt) => {
              G() && Jt(_n);
            });
          }
          var Zn = h(kn, 2);
          {
            var In = (Jt) => {
              var Zt = v0(), Sn = f(Zt);
              D(() => {
                Zt.disabled = ee(), I(Sn, oe() ? "Put back" : "Take out");
              }), X("click", Zt, () => q()()), _(Jt, Zt);
            };
            K(Zn, (Jt) => {
              q() && Jt(In);
            });
          }
          X("click", Ut, () => H()()), _(Ft, vt);
        };
        K(bt, (Ft) => {
          b().photos && Ft(Bt);
        });
      }
      _(ke, Oe);
    }, et = (ke) => {
      var Oe = m0(), Ge = Xe(Oe);
      bs(Ge, () => "close", () => "Back to all photos", () => () => E()());
      var Pe = h(Ge, 2);
      bs(Pe, () => "back", () => "Previous day", () => () => L()(w().previous), () => !w().previous);
      var rt = h(Pe, 2);
      bs(rt, () => "next", () => "Next day", () => () => L()(w().next), () => !w().next);
      var it = h(rt, 2);
      r(it), _(ke, Oe);
    }, wt = (ke) => {
      var Oe = w0(), Ge = Xe(Oe);
      a(Ge, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var Pe = h(Ge, 2);
      a(Pe, () => "sort", () => "sort", () => "Sort");
      var rt = h(Pe, 2);
      {
        var it = (Bt) => {
          a(Bt, () => "mix", () => "mix", () => "Style");
        };
        K(rt, (Bt) => {
          k() && Bt(it);
        });
      }
      var tt = h(rt, 2);
      r(tt);
      var bt = h(tt, 2);
      bs(bt, () => "select", () => "Select", () => () => F()(!0)), _(ke, Oe);
    };
    K(xe, (ke) => {
      e(Ve) ? ke(Be) : w() ? ke(et, 1) : ke(wt, -1);
    });
  }
  Rn(ht, (ke) => Pn?.(ke));
  var _t = h(ht, 2);
  {
    var lt = (ke) => {
      Jr(ke, {
        label: "Filters",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = y0(), rt = Xe(Pe), it = h(f(rt), 2);
          {
            var tt = (vt) => {
              var At = _0(), Ht = Xe(At), Ut = f(Ht), kn = h(Ht, 2);
              D((_n) => I(Ut, _n), [
                () => e(Q) === null ? "" : $e(e(Q), "photo")
              ]), X("click", kn, () => C()()), _(vt, At);
            }, bt = (vt) => {
              var At = b0();
              X("click", At, () => location.assign("/accounts")), _(vt, At);
            };
            K(it, (vt) => {
              e(me).length ? vt(tt) : ls && vt(bt, 1);
            });
          }
          var Bt = h(rt, 2), Ft = f(Bt);
          Id(Ft, {
            get dimensions() {
              return e(ie);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), _(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (ke) => {
      Jr(ke, {
        label: "Sort",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = M0(), rt = h(Xe(Pe), 2), it = f(rt);
          St(it, 21, () => e(Qe), (vt) => vt.name, (vt, At) => {
            var Ht = x0();
            let Ut;
            var kn = f(Ht), _n = f(kn);
            D(() => {
              Ut = Ye(Ht, 1, "item svelte-cmxzsd", null, Ut, { on: e(At) === e(Ee) }), pe(Ht, "aria-checked", e(At) === e(Ee)), I(_n, e(At).name);
            }), X("click", Ht, () => e(At) !== e(Ee) && y()(e(At).ways[0].value)), _(vt, Ht);
          });
          var tt = h(it, 2);
          {
            var bt = (vt) => {
              var At = k0(), Ht = f(At);
              jc(Ht, () => "Order", () => e(Ee).ways, l, y), _(vt, At);
            };
            K(tt, (vt) => {
              e(Ee) && vt(bt);
            });
          }
          var Bt = h(tt, 2);
          {
            var Ft = (vt) => {
              var At = S0(), Ht = h(f(At), 2);
              jc(Ht, () => "Dates", () => Di, i, N), ka(3, At, () => Bm, () => ({ duration: 200 })), _(vt, At);
            };
            K(Bt, (vt) => {
              i() !== null && vt(Ft);
            });
          }
          _(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Ne = (ke) => {
      Jr(ke, {
        label: "Style",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = E0(), rt = f(Pe);
          Fd(rt, {
            get groups() {
              return k();
            },
            get mix() {
              return A();
            },
            get onmix() {
              return z();
            }
          }), _(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, pt = (ke) => {
      Jr(ke, {
        label: "Stacks",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = T0(), rt = f(Pe);
          {
            let it = /* @__PURE__ */ B(() => s()?.stacking), tt = /* @__PURE__ */ B(() => !v() && u() !== null && u() === d());
            Bd(rt, {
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
                return e(tt);
              },
              get onstack() {
                return T();
              }
            });
          }
          _(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Nt = (ke) => {
      Jr(ke, {
        label: "Keep on this phone",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = A0(), rt = h(Xe(Pe), 2);
          Vm(rt, {
            get keeping() {
              return Y();
            },
            get onkeep() {
              return ne();
            },
            get onlook() {
              return Z();
            }
          }), _(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (ke) => {
      Jr(ke, {
        label: "Who is not in these photos",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          Hd(Oe, {
            get people() {
              return ce().all;
            },
            get disabled() {
              return ee();
            },
            onnot: (Pe) => {
              g(fe, ""), $()(Pe);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, kt = (ke) => {
      Jr(ke, {
        label: "Zoom",
        get from() {
          return e(Se);
        },
        slim: !0,
        children: (Oe, Ge) => {
          Qm(Oe, {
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
    K(_t, (ke) => {
      e(fe) === "filters" ? ke(lt) : e(fe) === "sort" ? ke(Tt, 1) : e(fe) === "mix" && k() ? ke(Ne, 2) : e(fe) === "stacks" ? ke(pt, 3) : e(fe) === "keep" && Y() ? ke(Nt, 4) : e(fe) === "who" && ce().all.length ? ke(Pt, 5) : e(fe) === "zoom" && ke(kt, 6);
    });
  }
  D(
    (ke, Oe) => {
      at = Ye(je, 1, "title svelte-cmxzsd", null, at, { three: W() && Y() && !w() }), pe(gt, "aria-busy", v()), Rt = Ye(gt, 1, "svelte-cmxzsd", null, Rt, { loading: v() }), I(le, ke), I(Ae, Oe), J = Ye(ht, 1, "glass pill svelte-cmxzsd", null, J, { picking: e(Ve) });
    },
    [
      () => w() ? mr(w().day, "short") : e(Q) === null ? "Photos" : $e(e(Q), "photo"),
      () => [
        w() ? e(Q) !== null && $e(e(Q), "photo") : e(Je),
        e(_e) > 0 && $e(e(_e), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), _(n, Te), jt();
}
qt(["click"]);
const ho = 12, Vd = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function z0(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(ho)), o = new Uint8Array(await crypto.subtle.encrypt(Vd(s, t, a), n, r)), l = new Uint8Array(ho + o.length);
  return l.set(s), l.set(o, ho), l;
}
async function O0(n, t, a, r) {
  return crypto.subtle.decrypt(Vd(new Uint8Array(r, 0, ho), t, a), n, new Uint8Array(r, ho));
}
const Gi = "index.json", C0 = /^(sealed|pictures)-(\d+|full)$/, _l = () => navigator.storage.getDirectory(), Xi = (n, t) => `${t ? "pictures" : "sealed"}-${To(n)}`;
async function Vi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await _l()).keys()
  ) {
    const [, r, s] = C0.exec(a) ?? [];
    n.includes(r) && t.add(yd(s));
  }
  return [...t];
}
const Jd = () => Vi(["sealed", "pictures"]), Zd = () => Vi(["pictures"]);
async function hi(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await _l()).getDirectoryHandle(Xi(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Gi)).getFile()).text());
  } catch (o) {
    if (o.name !== "NotFoundError" && !(o instanceof SyntaxError)) throw o;
  }
  return { folder: r, packs: s };
}
async function Qd(n) {
  (await Zd()).includes(n) && await (await _l()).removeEntry(Xi(n, !0), { recursive: !0 });
}
async function $d(n) {
  await Qd(n), (await Vi(["sealed"])).includes(n) && await (await _l()).removeEntry(Xi(n, !1), { recursive: !0 });
}
class As extends Error {
}
async function ef(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new As("could not be written", { cause: r });
  }
}
let L0 = 0;
async function tf(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => z0(t, To(a), l, i))), o = `${Date.now().toString(36)}-${L0++}`;
  try {
    await ef(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function N0(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function I0(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await O0(t, To(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const nf = (n, t) => ef(n, Gi, JSON.stringify(t));
async function vi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Gi && t.add(a);
  return t;
}
async function Wo(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const D0 = {
  goesOn: !0,
  can: () => !0,
  app: () => ga.version?.() ?? 1,
  // which the first does not say
  level: () => yd(ga.level()),
  choose: (n) => ga.keep(To(n)),
  lock: () => ga.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !ga.version && n && this.level() && ga.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(ga.told()));
  },
  async settle() {
    ga.sync();
    for (const n of await Jd()) await $d(n);
    return null;
  }
};
function j0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const af = "photos.keep", F0 = 4, rf = 3e3, sf = 3e7, Cl = () => Math.max(0, Number(localStorage.getItem(af)) || 0), rl = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function pi({ folder: n, packs: t }) {
  await nf(n, t), rl();
}
async function B0({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${To(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = j0(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await tf(t.folder, r, n, c));
}
const Ll = (n) => n.reduce((t, a) => t + a, 0);
async function of(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: F0 }, () => t(r).catch(o))), s;
}
async function H0(n, t, a) {
  const r = [];
  for (const i of await Zd()) {
    const { folder: c, packs: u } = await hi(i, { plain: !0 }), d = await vi(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: m }) => d.has(m)) });
  }
  if (!r.length) return;
  const s = Ll(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > sf ? await lf() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await hi(i, { create: !0 }), m = await vi(d.folder);
      d.packs = d.packs.filter(({ name: k }) => m.delete(k)), await Wo(d.folder, m);
      const v = new Set(d.packs.flatMap(({ ids: k }) => k)), w = [];
      let S = performance.now();
      const b = async () => {
        for (let k = !1; ; k = !0) {
          const A = w.splice(0);
          try {
            await pi(d), await Wo(c, A.map(({ pack: z }) => z.name));
          } catch (z) {
            const N = A.pop();
            if (!(z instanceof As) || !N) throw z;
            if (w.unshift(...A), u.push(N.pack), o -= Ll(N.pack.sizes), !N.sealed) continue;
            d.packs.splice(d.packs.indexOf(N.sealed), 1), await Wo(d.folder, [N.sealed.name]);
            continue;
          }
          if (k && !A.length) throw new As("no room for a pack and the index");
          return A.length;
        }
      };
      let p = Promise.resolve(0);
      const y = () => (S = performance.now(), p = p.catch(() => 0).then(b));
      for (; ; ) {
        const k = await of(t, async (z) => {
          for (let N; !z.aborted && (N = u.shift()); ) {
            try {
              const T = N.ids.every((C) => v.has(C)) ? null : await N0(c, N), P = T && await tf(d.folder, n, i, T);
              P && d.packs.push(P), w.push({ pack: N, sealed: P });
            } catch (T) {
              throw u.push(N), T;
            }
            o += Ll(N.sizes), a({ done: o }), performance.now() - S > rf && await y();
          }
        }), A = await y();
        if (t.aborted) return;
        if (!k && !u.length) break;
        if (k && !(k instanceof As)) throw k;
        if (!A) throw k ?? new As("no room for the index");
      }
      await Qd(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  rl();
}
async function lf() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const q0 = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Cl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(af, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Cl();
    for (const m of await Jd()) m > l && await $d(m);
    if (rl(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await H0(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: m, bytes: v, photos: w } of i) {
      if (m > l || !w.length) continue;
      const { folder: S, packs: b } = await hi(m, { create: !0 }), p = await vi(S);
      let y = b.filter(({ name: T }) => p.has(T));
      await I0(S, t, m, y) || (y = []);
      const { good: k, missing: A } = Dv(w, y);
      for (const { name: T } of k) p.delete(T);
      await Wo(S, p), k.length < b.length && await nf(S, k);
      const z = { folder: S, packs: k }, N = v / w.length;
      d += v, u += N * (w.length - A.length);
      for (const T of Iv(A, Nv(m))) c.push({ size: z, edge: m, list: T, each: N });
    }
    return rl(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (m) => {
      const v = new Set(c.map(({ size: S }) => S)), w = d - u > sf ? await lf() : null;
      try {
        await m();
        let S = performance.now();
        const b = await of(n, async (p) => {
          for (let y; !p.aborted && (y = c.shift()); ) {
            if (o(), Cl() !== l) return void s();
            await B0(y, t, p), u += y.each * y.list.length, p.aborted || r({ done: u }), !(performance.now() - S < rf) && (S = performance.now(), await pi(y.size));
          }
        });
        for (const p of v) await pi(p).catch(() => {
        });
        if (b) throw b;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, qn = ga ? D0 : q0, Co = "photos.keep.views", U0 = 3e4, W0 = 5 * 6e4, Y0 = () => "serviceWorker" in navigator && "caches" in window && qn.can();
class Nl extends Error {
}
function K0({ onState: n, onSaid: t, views: a }) {
  const r = { level: qn.level(), offers: null, app: 0, state: "", done: 0, total: 0, closed: qn.goesOn, sealed: !qn.goesOn || qn.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1;
  const d = (C) => {
    Object.assign(r, C), n({ ...r });
  }, m = qn.follow ? () => {
  } : d, v = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), w = () => {
    if (v()) throw new Nl();
  }, S = () => navigator.serviceWorker.controller;
  function b() {
    return new Promise((C) => {
      const { port1: L, port2: E } = new MessageChannel();
      L.onmessage = ({ data: F }) => C(F), S().postMessage({ ask: "check", key: !!(qn.needsKey && qn.level()) }, [E]);
    });
  }
  async function p() {
    if (!S()) return;
    i = Date.now();
    const C = await b();
    if (t(C), !C.signedOut) {
      if (qn.signedIn?.(C.who), !C.offline)
        return l = C.key ?? null, k(C.mark);
      i = 0, qn.level() && r.state !== "kept" && m({ state: "offline" });
    }
  }
  async function y(C) {
    const L = await fetch("/api/pictures", { signal: C });
    if (!L.ok) throw new Error(`/api/pictures ${L.status}`);
    const E = await L.json(), F = jv(E), H = E.app?.version ?? 0;
    return d({ offers: Fv(F), app: H > qn.app() ? H : 0 }), F;
  }
  function k(C = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: L } = s;
    u = !1;
    const E = () => navigator.locks.request("keep", { signal: L }, () => A(L, C));
    return o = o.then(E).catch((F) => {
      if (L.aborted) return;
      const H = F instanceof As;
      u = F instanceof Nl, m({ state: H ? "full" : u ? "wifi" : "offline" }), !H && !u && (c = setTimeout(() => k(C), U0));
    }), o;
  }
  async function A(C, L) {
    if (C.aborted) return;
    const E = qn.level();
    d({ level: E });
    const F = await qn.settle({ signal: C, key: l, read: y, show: m, again: () => k(), wifi: w });
    if (!E || C.aborted) return;
    if (v()) {
      if (F) throw new Nl();
      u = await N(L);
      return;
    }
    const H = () => T(C, L);
    await (F ? F(H) : H());
  }
  const z = (C) => `${C} ${JSON.stringify(a().map((L) => L(null)))}`, N = async (C) => !!C && (localStorage.getItem(Co) !== z(C) || !await caches.has(Ov(C)));
  async function T(C, L) {
    if (!await N(L)) return;
    localStorage.removeItem(Co);
    const E = z(L);
    for (const F of a())
      for (let H = null; ; ) {
        w();
        const G = await fetch(F(H), { signal: C, priority: "low", headers: { [Cv]: "1" } });
        if (!G.ok) throw new Error(`the lists ${G.status}`);
        if (H = (await G.json()).next, !H) break;
      }
    localStorage.setItem(Co, E);
  }
  const P = () => {
    document.hidden || !navigator.onLine || (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > W0) && p();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(C) {
      qn.follow ? qn.follow(d) : d({}), navigator.serviceWorker.addEventListener("message", ({ data: L }) => L.news ? p() : t(L)), document.addEventListener("visibilitychange", P), window.addEventListener("online", P), navigator.connection?.addEventListener?.("change", P), navigator.serviceWorker.addEventListener("controllerchange", () => i && p()), C && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, S() || await new Promise((L) => navigator.serviceWorker.addEventListener("controllerchange", L, { once: !0 })), await p();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : y().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(C) {
      return qn.choose(C), localStorage.removeItem(Co), d({ level: C }), m({ state: C ? "working" : "" }), S() && C ? p() : k();
    },
    /** After a sign-out that did not go through. */
    resume: p,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && qn.lock?.(), qn.level() > 0 && !!S();
    }
  };
}
const G0 = [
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
], Fc = "That photo is no longer in the library.", Bc = "The file for that photo is not where it should be.", X0 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Fc,
  "/api/reveal 404": Fc,
  "/api/reveal 403": Bc,
  "/api/reveal 409": Bc
};
function V0(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = G0.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: X0[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function J0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Z0(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = J0 } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var m = Q0(n), v = n.clientWidth / a.width / m, w = n.clientHeight / a.height / m, S = t.left + t.width * u, b = t.top + t.height * d, p = a.left + a.width * u, y = a.top + a.height * d, k = (S - p) * v, A = (b - y) * w, z = t.width / a.width, N = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + A * A)) : o,
    easing: l,
    css: (T, P) => {
      var C = P * k, L = P * A, E = T + P * z, F = T + P * N;
      return `transform: ${c} translate(${C}px, ${L}px) scale(${E}, ${F});`;
    }
  };
}
function Q0(n) {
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
const $0 = 0.92;
async function ew(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * $0 : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const tw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, nw = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, aw = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var rw = /* @__PURE__ */ Jn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), sw = /* @__PURE__ */ Jn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), ow = /* @__PURE__ */ Jn('<path d="M9 5.6v4M9 12.1v.1"></path>'), lw = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), iw = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), cw = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function uw(n, t) {
  Dt(t, !0);
  let a = re(t, "state", 3, null), r = re(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = re(t, "pixels", 3, 0), o = re(t, "shown", 3, !1), l = re(t, "corner", 19, () => ({ x: 0, y: 0 })), i = re(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ B(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ B(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var m = cw();
  let v;
  var w = f(m);
  let S;
  var b = f(w);
  {
    var p = (y) => {
      var k = iw(), A = Xe(k);
      let z;
      var N = h(f(A));
      {
        var T = (oe) => {
          var ce = rw();
          pe(ce, "stroke-dasharray", c);
          let $;
          D(() => $ = Vt(ce, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), _(oe, ce);
        };
        K(N, (oe) => {
          a() !== "failed" && oe(T);
        });
      }
      var P = h(N);
      {
        var C = (oe) => {
          var ce = sw();
          _(oe, ce);
        };
        K(P, (oe) => {
          e(u) && oe(C);
        });
      }
      var L = h(P);
      {
        var E = (oe) => {
          var ce = ow();
          _(oe, ce);
        };
        K(L, (oe) => {
          a() === "failed" && oe(E);
        });
      }
      var F = h(A, 2), H = f(F), G = h(F, 2);
      {
        var q = (oe) => {
          var ce = lw(), $ = f(ce);
          D((ee) => I($, ee), [() => nw(s())]), _(oe, ce);
        };
        K(G, (oe) => {
          a() === "full" && oe(q);
        });
      }
      D(() => {
        z = Ye(A, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), I(H, e(d));
      }), _(y, k);
    };
    K(b, (y) => {
      o() && y(p);
    });
  }
  Rn(w, (y) => Pn?.(y)), D(() => {
    v = Vt(m, "", v, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), S = Ye(w, 1, "glass detail svelte-90l7ri", null, S, { shown: o(), here: e(u) });
  }), _(n, m), jt();
}
function dw(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function fw(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function hw(n) {
  return { action: "remove", photos: [n.s] };
}
function vw(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function pw(n) {
  return n?.endsWith("-alone") ?? !1;
}
const gw = 25;
function Hc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = wl(o) * a;
    s + On + l > t && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function qc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(wl)));
  const o = (d) => {
    const m = Hc(n, t, d).length;
    return m * d + On * (m - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < gw && r < s; d++) {
    const m = (r + s) / 2;
    o(m) ? r = m : s = m;
  }
  const l = Hc(n, t, r), i = (d) => d.reduce((m, v) => m + v, 0) + On * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, m) => {
    let v = c;
    return d.map((w) => {
      const S = {
        x: Math.round(v),
        y: Math.round(u + m * (r + On)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return v += w + On, S;
    });
  });
}
function Uc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function mw(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, ww = 8, _w = 2, bw = 2e-3, yw = 0.01, xw = 33, kw = (n, t, a) => Math.max(ww, _w * t / (Math.max(n.w, n.h, 1) * a)), Sw = 2.5, Mw = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? xw : 1) * (a && Math.abs(n) < 50 ? yw : bw));
function Wc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function io(n, t, a, r, s) {
  return n.scale <= 1 ? $r : {
    scale: n.scale,
    x: Wc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Wc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Ew(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return io({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const Tw = 8, Aw = 300, Rw = 40, Pw = 60;
function zw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, p] = [...s.values()];
    return p ? { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2, gap: Math.max(1, Math.hypot(b.x - p.x, b.y - p.y)) } : b && { ...b, gap: 0 };
  }
  function m({ pointerId: b, clientX: p, clientY: y, timeStamp: k }) {
    s.set(b, { x: p, y }), i = s.size > 1, l = { x: p, y }, c = { x: 0, y: 0, at: k }, o = d();
  }
  function v({ pointerId: b, clientX: p, clientY: y, timeStamp: k }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: p, y }), !i) {
      if (Math.hypot(p - l.x, y - l.y) < Tw) return;
      i = !0, o = d(), c.at = k;
      return;
    }
    const A = d(), [z, N] = [A.x - o.x, A.y - o.y];
    if (s.size > 1) n(A.gap / o.gap, o, z, N);
    else {
      const T = Math.max(1, k - c.at);
      c = { x: c.x * 0.3 + z / T * 0.7, y: c.y * 0.3 + N / T * 0.7, at: k }, t(z, N);
    }
    o = A;
  }
  function w({ pointerId: b, clientX: p, clientY: y, timeStamp: k }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: k };
      return;
    }
    if (i) {
      k - c.at < Pw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const A = u !== null && k - u.at < Aw && Math.hypot(p - u.x, y - u.y) < Rw;
    u = A ? null : { x: p, y, at: k }, r({ x: p, y }, A);
  }
  function S({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: m, move: v, up: w, cancel: S, moved: () => i };
}
const Il = (n) => {
  var t = Ow();
  _(n, t);
};
var Ow = /* @__PURE__ */ Jn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Cw = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Lw = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Nw = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Iw = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), Dw = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), jw = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Fw = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Bw = /* @__PURE__ */ M("<div><!> <!></div>"), Hw = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), qw = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Uw = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Ww = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Yw = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), Kw = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), Gw = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Xw(n, t) {
  Dt(t, !0);
  const a = (ae, ze = $t, qe = $t, Et = $t) => {
    var It = Lw(), Xt = Xe(It), dn = h(Xt, 2);
    let Dn;
    var or = h(dn, 2);
    {
      var Xr = (fa) => {
        var hn = Cw();
        D(() => pe(hn, "src", e(Ve))), Ot("load", hn, (xn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            xn.currentTarget
          );
          jn.classList.add("loaded"), g(Q, Math.max(jn.naturalWidth, jn.naturalHeight), !0), g(me, tw(jn.naturalWidth, jn.naturalHeight, kd));
        }), Ot("error", hn, Be), _(fa, hn);
      };
      K(or, (fa) => {
        ze().id === e(ie) && e(Ve) && e($e) === e(ie) && fa(Xr);
      });
    }
    D(
      (fa, hn, xn) => {
        pe(Xt, "src", fa), pe(Xt, "decoding", pn && !Et() ? "async" : "sync"), pe(dn, "src", hn), pe(dn, "decoding", e(W) >= 0 ? "sync" : "async"), Dn = Ye(dn, 1, "svelte-5g1i2z", null, Dn, xn);
      },
      [
        () => Es(ze().s),
        () => Qo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(oe).has(ze().id) })
      ]
    ), Ot("load", dn, () => g(oe, new Set(e(oe)).add(ze().id), !0)), _(ae, It);
  };
  let r = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), u = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), m = re(t, "fixing", 3, !1), v = re(t, "still", 3, !1), w = re(t, "back", 3, !1), S = re(t, "forward", 3, !1), b = re(t, "onstep", 3, () => {
  }), p = re(t, "onreveal", 3, null), y = re(t, "ontakeout", 3, null), k = re(t, "seeingOut", 3, !1), A = re(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ V(Wt(document.documentElement.clientWidth)), N = /* @__PURE__ */ V(Wt(document.documentElement.clientHeight));
  const T = 84, P = 44, C = /* @__PURE__ */ B(() => e(z) < 640), L = /* @__PURE__ */ B(() => e(C) ? 64 : 28), E = /* @__PURE__ */ B(() => e(C) ? 12 : 72), F = /* @__PURE__ */ B(() => r().length > 1), H = /* @__PURE__ */ B(() => e(F) ? `${r().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ B(() => r().findIndex((ae) => ae.id === s()));
  let q = /* @__PURE__ */ V(null), oe = /* @__PURE__ */ V(Wt(/* @__PURE__ */ new Set()));
  const ce = /* @__PURE__ */ B(() => Math.max(0, e(z) - e(E) * 2)), $ = /* @__PURE__ */ B(() => Math.max(0, e(N) - e(L) - T)), ee = /* @__PURE__ */ B(() => qc(r(), e(ce), e($)));
  let ue = /* @__PURE__ */ V(null);
  const W = /* @__PURE__ */ B(() => mw(r(), e(ue))), Y = /* @__PURE__ */ B(() => e(ee).map((ae, ze) => ze === e(W) ? qc([r()[ze]], e(ce), e($))[0] : ae)), ne = /* @__PURE__ */ B(() => e(W) >= 0 ? `${e(W) + 1} of ${r().length}` : `${r().length} photos`), Z = /* @__PURE__ */ B(() => r()[e(W) >= 0 ? e(W) : Math.max(0, e(G))]), fe = 200, Se = 500, he = /* @__PURE__ */ B(() => e(F) ? e(W) : 0);
  let ve = /* @__PURE__ */ V($r), ye = /* @__PURE__ */ V(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Ue = /* @__PURE__ */ V(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), Q = /* @__PURE__ */ V(
    0
    // the longer side of the photograph at its own size, once it is here
  ), _e = /* @__PURE__ */ V(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ie = /* @__PURE__ */ V(null), me = /* @__PURE__ */ V(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ve = /* @__PURE__ */ V(null), $e = /* @__PURE__ */ V(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ke = /* @__PURE__ */ B(() => ({ w: e(z), h: e(N) })), Ce = (ae) => ({
    ...e(Y)[ae],
    x: e(Y)[ae].x + e(E),
    y: e(Y)[ae].y + e(L)
  });
  function Qe(ae) {
    e(he) < 0 || e(Ut) || (ae.preventDefault(), !e(_e) && (Ge(), At(), Ee(Mw(ae), { x: ae.clientX, y: ae.clientY })));
  }
  function Ee(ae, ze) {
    const qe = Ce(e(he)), Et = kw(qe, e(Le) === e(ie) ? e(Q) : 0, devicePixelRatio);
    g(ve, Ew(e(ve), ae, ze, qe, e(Ke), Et)), e(Le) === e(ie) && e(me).state === "failed" && performance.now() - xe > ht && Mi(J);
  }
  const Je = 300, ot = 300;
  let yt = 1, Ie = null, Ze = !1, ge = 0, be = 0, Te = 0, je = !1, at = !1, gt = /* @__PURE__ */ V(
    !1
    // a double tap's change of size is seen to happen
  );
  const Rt = zw({
    onpinch(ae, ze, qe, Et) {
      if (e(Ut) || e(ye) > 1.01) return;
      if (e(he) >= 0) {
        const dn = Ce(e(he)), Dn = Ie && {
          x: dn.x + dn.w / 2 + e(ve).x + Ie.x * dn.w * e(ve).scale,
          y: dn.y + dn.h / 2 + e(ve).y + Ie.y * dn.h * e(ve).scale
        };
        Ee(ae, Dn ?? ze), g(ve, io(e(ve), qe, Et, dn, e(Ke)));
        return;
      }
      if (yt *= ae, yt < 1.06) return;
      const It = ut(ze), Xt = Ce(It);
      Ie = {
        x: (ze.x - Xt.x) / Xt.w - 0.5,
        y: (ze.y - Xt.y) / Xt.h - 0.5
      }, it(It, !1);
    },
    onpan(ae, ze) {
      e(he) >= 0 && e(ye) <= 1.01 && g(ve, io(e(ve), ae, ze, Ce(e(he)), e(Ke)));
    },
    onthrow(ae, ze) {
      if (e(he) < 0 || e(ve).scale <= 1 || Nt()) return;
      let qe = performance.now();
      const Et = (It) => {
        const Xt = Math.min(Math.max(It - qe, 0), 32);
        if (qe = It, Te = 0, e(he) < 0 || e(Ut)) return;
        const dn = e(ve);
        if (g(ve, io(e(ve), ae * Xt, ze * Xt, Ce(e(he)), e(Ke))), Xt && e(
          ve
          // at its edge
        ).x === dn.x && e(ve).y === dn.y) return;
        const Dn = Math.exp(-Xt / ot);
        [ae, ze] = [ae * Dn, ze * Dn], Math.hypot(ae, ze) > 0.03 && (Te = requestAnimationFrame(Et));
      };
      Te = requestAnimationFrame(Et);
    },
    ontap(ae, ze) {
      if (Ze) return Zt();
      !ze || e(he) < 0 || e(Ut) || e(ye) > 1.01 || (ge = performance.now() + Je, Ge(), g(gt, !Nt()), e(ve).scale > 1 ? g(ve, $r) : Ee(Sw, ae));
    }
  });
  function le() {
    cancelAnimationFrame(Te), Te = 0, clearTimeout(be);
  }
  function te(ae) {
    ae.target.closest(".lane, .actions, .tools") || (je = Te !== 0, le(), g(gt, !1), yt = 1, Ie = null, Ze = !ae.target.closest(".frame"), Rt.down(ae));
  }
  function Ae(ae) {
    if (ae.pointerType !== "touch") return He();
    Rt.up(ae), (Rt.moved() || je) && (ge = performance.now() + Je);
  }
  function De(ae, ze) {
    performance.now() < ge || (ae !== e(W) ? it(ae, ze.detail === 0) : at && ze.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(W) >= 0 && !e(Ut) && tt(), Je)) : tt());
  }
  function ct(ae) {
    e(ve).scale <= 1 || g(_e, { x: ae.clientX, y: ae.clientY, gone: !1 }, !0);
  }
  function xt(ae) {
    if (!e(_e)) return;
    const [ze, qe] = [ae.clientX - e(_e).x, ae.clientY - e(_e).y];
    !e(_e).gone && Math.hypot(ze, qe) < 4 || (g(ve, io(e(ve), ze, qe, Ce(e(he)), e(Ke))), g(_e, { x: ae.clientX, y: ae.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(_e)?.gone) {
      const ae = (ze) => ze.stopPropagation();
      window.addEventListener("click", ae, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ae, { capture: !0 }));
    }
    g(_e, null);
  }
  const Le = /* @__PURE__ */ B(() => r()[e(he)]?.id);
  zt(() => {
    e(Le), g(ve, $r), g(_e, null), g(gt, !1), le(), gn(() => e(me).state) === "loading" && g(ie, null);
  });
  function ut({ x: ae, y: ze }) {
    const qe = (Et) => {
      const It = Ce(Et);
      return Math.hypot(It.x + It.w / 2 - ae, It.y + It.h / 2 - ze);
    };
    return r().reduce((Et, It, Xt) => qe(Xt) < qe(Et) ? Xt : Et, 0);
  }
  const mt = () => !pn || aw(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), Mt = /* @__PURE__ */ B(() => {
    const ae = e(ve).scale * e(ye);
    if (e(Ut) || ae <= 1.01 && (e(he) < 0 || !mt())) return null;
    const { x: ze, y: qe } = e(Ue), Et = window.visualViewport, It = e(he) < 0 ? ut({ x: ze + Et.width / 2, y: qe + Et.height / 2 }) : e(he);
    return e(Y)[It] && Hv(Math.max(e(Y)[It].w, e(Y)[It].h) * devicePixelRatio * ae) ? r()[It].id : null;
  });
  zt(() => {
    const ae = e(Mt) ?? (e(he) >= 0 && !e(Ut) && mt() ? e(Le) : null);
    if (!ae) return;
    const ze = setTimeout(() => g(ie, ae, !0), e(Mt) ? fe : Se);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(Mt) && g($e, e(Mt), !0);
  });
  const ht = 1e3;
  let J = /* @__PURE__ */ V(0), xe = 0;
  function Be() {
    xe = performance.now(), g(me, { state: "failed" });
  }
  zt(() => {
    e(J);
    const ae = e(ie), ze = gn(() => r().find((It) => It.id === ae)?.s);
    if (g(Q, 0), g(me, { state: null }), !ze) return;
    const qe = new AbortController();
    let Et = null;
    return g(me, { state: "loading", share: null }), ew(qv(ze), (It) => !qe.signal.aborted && g(me, { state: "loading", share: It }), qe.signal).then((It) => {
      qe.signal.aborted || (It ? g(Ve, Et = URL.createObjectURL(It), !0) : g(me, { state: "most" }));
    }).catch(() => qe.signal.aborted || Be()), () => {
      qe.abort(), g(Ve, null), Et && URL.revokeObjectURL(Et);
    };
  }), wn(() => {
    const ae = window.visualViewport, ze = () => {
      e(ye) !== ae.scale && At(), g(ye, ae.scale, !0), g(Ue, { x: ae.offsetLeft, y: ae.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ae.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ae.removeEventListener(qe, ze);
    };
  });
  function et(ae, ze, qe) {
    const Et = ae.id === s() || qe === e(W) ? o() : l().get(ae.id);
    return Et ? Uc(
      {
        x: Et.left - e(E),
        y: Et.top - e(_t) - e(L),
        w: Et.width,
        h: Et.height
      },
      ze
    ) : null;
  }
  let wt = window.scrollY, _t = /* @__PURE__ */ V(0);
  zt(() => {
    o(), wt = window.scrollY;
  });
  let lt = /* @__PURE__ */ V(null);
  const Tt = /* @__PURE__ */ B(() => e(Z)?.id);
  zt(() => {
    const ae = e(Tt);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Et = await i()(ae);
        ze && g(lt, Et, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Ne = 220, pt = 110, Nt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ V(null), kt = null, ke = 0;
  const Oe = (ae) => e(q)?.querySelectorAll(".frame")[ae];
  function Ge() {
    kt?.cancel(), kt = null, g(Pt, null);
  }
  async function Pe(ae, ze) {
    const qe = e(q).querySelector(".frames").getBoundingClientRect(), Et = Oe(ae).getBoundingClientRect();
    if (Ge(), g(ue, ze, !0), Nt() || (g(Pt, r()[ae].id, !0), await Nr(), !e(
      q
      // closed meanwhile
    ))) return;
    const It = {
      x: Et.left - qe.left,
      y: Et.top - qe.top,
      w: Et.width,
      h: Et.height
    }, Xt = Oe(ae)?.animate({ transform: [Uc(It, e(Y)[ae]) ?? "none", "none"] }, {
      duration: Ne,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Xt) return Ge();
    kt = Xt, Xt.onfinish = () => kt === Xt && Ge();
  }
  let rt = !1;
  function it(ae, ze) {
    e(Ut) || (rt = ze, Pe(ae, { id: r()[ae].id, at: ae }), e(q).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ae = e(W);
    g(ve, $r), await Pe(ae, null), rt && e(q) && Oe(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function bt(ae) {
    const ze = e(W) + ae;
    ze < 0 || ze >= r().length || (Ge(), g(ue, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(W), r().length < 2 && g(ue, null), Nr().then(() => {
      document.activeElement === document.body && e(q)?.focus({ preventScroll: !0 });
    });
  });
  const Bt = 1600;
  let Ft = /* @__PURE__ */ V(!1), vt = 0;
  function At() {
    g(Ft, !1), clearTimeout(vt), vt = setTimeout(() => g(Ft, !0), Bt);
  }
  const Ht = 220;
  let Ut = /* @__PURE__ */ V(!1), kn = 0;
  const _n = 2400, Zn = /* @__PURE__ */ B(() => e(me).state !== null && e(me).state !== "loading");
  let In = /* @__PURE__ */ V(!1);
  zt(() => {
    if (!e(Zn)) return;
    g(In, !0);
    const ae = setTimeout(() => g(In, !1), _n);
    return () => {
      clearTimeout(ae), g(In, !1);
    };
  });
  const Jt = /* @__PURE__ */ B(() => e(me).state !== null && e(ve).scale * e(ye) > 1.01 && !e(Ut) && (e(he) < 0 || e(Le) === e(ie)) && (!e(Zn) || e(In) || !e(Ft)));
  function Zt() {
    e(Ut) || (Ge(), g(ve, $r), g(_t, window.scrollY - wt), g(Ut, !0), kn = setTimeout(A(), Ht));
  }
  function Sn(ae, ze = !1) {
    if (e(Ut)) return;
    if (e(W) < 0) {
      b()(ae, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - ke < pt || (ke = qe, bt(ae));
  }
  function Ua(ae) {
    const ze = [...e(q).querySelectorAll("button:not(:disabled)")].filter((It) => It.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Et = qe >= 0 || document.activeElement === e(q);
    (ae.shiftKey ? qe > 0 : Et && qe < ze.length - 1) || (ae.preventDefault(), ze.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function un(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        Ua(ae);
        return;
      }
      if (ae.key === "Escape") {
        e(ve).scale > 1 ? g(ve, $r) : e(W) >= 0 && !e(Ut) ? tt() : Zt();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === e(q)) {
        if (ae.preventDefault(), ae.repeat || !e(F)) return;
        e(W) >= 0 ? tt() : it(Math.max(0, e(G)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), Sn(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function en(ae) {
    if (!(ae.button !== 0 || !e(q).contains(ae.target))) {
      if (at = ae.pointerType === "touch", at) return te(ae);
      ae.target.closest(".frame.near") && ct(ae), ae.target.closest(".frame, .lane, .actions") || Zt();
    }
  }
  wn(() => mo(Zt)), zt(() => e(W) >= 0 ? mo(() => !e(Ut) && tt()) : void 0), wn(() => (e(q)?.focus(), At(), () => {
    kt?.cancel(), le(), clearTimeout(vt), clearTimeout(kn);
  }));
  var tn = Gw();
  Ot("keydown", mn, un), Ot("pointerdown", mn, en), Ot("pointermove", mn, (ae) => (At(), ae.pointerType === "touch" ? Rt.move(ae) : xt(ae))), Ot("pointerup", mn, Ae), Ot("pointercancel", mn, (ae) => (Rt.cancel(ae), He()));
  let na, aa;
  var bn = f(tn);
  let ca, ar;
  St(bn, 31, r, (ae) => ae.id, (ae, ze, qe) => {
    var Et = Bw();
    let It, Xt;
    var dn = f(Et);
    {
      var Dn = (hn) => {
        var xn = Nw(), jn = f(xn);
        a(jn, () => e(ze), () => e(Y)[e(qe)], () => e(qe) === e(G)), D(() => pe(xn, "aria-label", e(qe) === e(W) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(G) ? ", the cover" : ""}`)), X("click", xn, (lr) => De(e(qe), lr)), _(hn, xn);
      }, or = (hn) => {
        var xn = Iw(), jn = f(xn);
        a(jn, () => e(ze), () => e(Y)[e(qe)], () => !0), _(hn, xn);
      };
      K(dn, (hn) => {
        e(F) ? hn(Dn) : hn(or, -1);
      });
    }
    var Xr = h(dn, 2);
    {
      var fa = (hn) => {
        var xn = Fw();
        let jn;
        var lr = f(xn);
        {
          var Vr = (Ma) => {
            var x = Dw(), R = f(x);
            Il(R), _(Ma, x);
          }, Gs = (Ma) => {
            var x = jw(), R = f(x);
            Il(R), X("click", x, () => d()("cover", e(ze))), _(Ma, x);
          };
          K(lr, (Ma) => {
            e(qe) === e(G) ? Ma(Vr) : Ma(Gs, -1);
          });
        }
        var Er = h(lr, 2);
        D(() => jn = Ye(xn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(Y)[e(qe)].w < 264,
          tiny: e(Y)[e(qe)].w < 130
        })), X("click", Er, () => d()("remove", e(ze))), _(hn, xn);
      };
      K(Xr, (hn) => {
        e(F) && u() && hn(fa);
      });
    }
    D(
      (hn, xn) => {
        It = Ye(Et, 1, "frame svelte-5g1i2z", null, It, hn), Xt = Vt(Et, "", Xt, xn);
      },
      [
        () => ({
          cover: e(qe) === e(G),
          large: e(qe) === e(W),
          top: e(ze).id === e(Pt),
          near: e(qe) === e(he) && e(ve).scale > 1,
          eased: e(qe) === e(he) && e(gt),
          held: e(qe) === e(he) && e(_e) !== null,
          flies: e(qe) === e(G) || l().has(e(ze).id) || e(Ut) && e(qe) === e(W)
        }),
        () => ({
          left: `${e(Y)[e(qe)].x ?? ""}px`,
          top: `${e(Y)[e(qe)].y ?? ""}px`,
          width: `${e(Y)[e(qe)].w ?? ""}px`,
          height: `${e(Y)[e(qe)].h ?? ""}px`,
          "--flight": et(e(ze), e(Y)[e(qe)], e(qe)),
          scale: e(qe) === e(he) && e(ve).scale > 1 ? e(ve).scale : null,
          translate: e(qe) === e(he) && e(ve).scale > 1 ? `${e(ve).x}px ${e(ve).y}px` : null
        })
      ]
    ), Vh(Et, () => Z0, () => ({ duration: e(W) >= 0 || Nt() ? 0 : 220 })), _(ae, Et);
  });
  var Gn = h(bn, 2);
  let Fe;
  var wa = f(Gn);
  {
    var jr = (ae) => {
      var ze = Hw(), qe = f(ze);
      D(() => I(qe, e(ne))), _(ae, ze);
    };
    K(wa, (ae) => {
      e(F) && ae(jr);
    });
  }
  var Fr = h(wa, 2), kr = f(Fr), ua = h(Fr, 2);
  {
    var Br = (ae) => {
      var ze = qw(), qe = Xe(ze);
      let Et;
      var It = f(qe);
      Il(It);
      var Xt = h(It, 1, !0), dn = h(qe, 2), Dn = f(dn);
      D(() => {
        Et = Ye(qe, 1, "crown svelte-5g1i2z", null, Et, { on: e(W) === e(G) }), pe(qe, "aria-disabled", e(W) === e(G)), I(Xt, e(W) === e(G) ? "Cover" : "Make cover"), I(Dn, e(C) ? "Take out" : "Take out of stack");
      }), X("click", qe, () => e(W) !== e(G) && d()("cover", e(Z))), X("click", dn, () => d()("remove", e(Z))), _(ae, ze);
    }, Sr = (ae) => {
      var ze = Uw(), qe = h(f(ze)), Et = f(qe);
      D(
        (It) => {
          ze.disabled = !e(lt)?.day, I(Et, It);
        },
        [() => e(lt)?.day ? ft(e(lt).count) : ""]
      ), X("click", ze, () => c()(s())), _(ae, ze);
    };
    K(ua, (ae) => {
      e(W) >= 0 && u() ? ae(Br) : c() && ae(Sr, 1);
    });
  }
  var rr = h(ua, 2);
  {
    var ms = (ae) => {
      var ze = Ww();
      D(() => pe(ze, "title", e(F) && e(W) < 0 ? "Show the cover in its folder" : null)), X("click", ze, () => p()(e(Z))), _(ae, ze);
    };
    K(rr, (ae) => {
      p() && !(e(C) && e(W) >= 0) && ae(ms);
    });
  }
  var Hr = h(rr, 2);
  {
    var qr = (ae) => {
      var ze = Yw(), qe = f(ze);
      D(() => I(qe, k() ? "Put back" : "Take out")), X("click", ze, () => y()(e(Z))), _(ae, ze);
    };
    K(Hr, (ae) => {
      y() && (!e(F) || e(W) >= 0) && ae(qr);
    });
  }
  var sr = h(Hr, 2);
  {
    var Ur = (ae) => {
      var ze = Kw(), qe = f(ze);
      D(() => I(qe, e(F) ? "Reset stack" : "Put back in stack")), X("click", ze, () => d()("reset")), _(ae, ze);
    }, Ks = /* @__PURE__ */ B(() => e(W) < 0 && u() && (e(F) || pw(u())));
    K(sr, (ae) => {
      e(Ks) && ae(Ur);
    });
  }
  Rn(Gn, (ae) => Pn?.(ae));
  var Wr = h(Gn, 2);
  uw(Wr, iv(() => e(me), {
    get shown() {
      return e(Jt);
    },
    get corner() {
      return e(Ue);
    },
    get pinch() {
      return e(ye);
    }
  }));
  var Wa = h(Wr, 2);
  let Sa, Yr;
  var da = f(Wa);
  Rn(da, (ae) => Pn?.(ae));
  var Mr = h(Wa, 2);
  let Kr, Gr;
  var nn = f(Mr);
  Rn(nn, (ae) => Pn?.(ae));
  var Na = h(Mr, 2);
  let Qn;
  var Ya = f(Na);
  Rn(Ya, (ae) => Pn?.(ae)), Kn(tn, (ae) => g(q, ae), () => e(q)), D(
    (ae) => {
      na = Ye(tn, 1, "glass pane svelte-5g1i2z", null, na, {
        resting: e(Ft),
        leaving: e(Ut),
        still: v(),
        fixing: m()
      }), pe(tn, "aria-label", e(H)), aa = Vt(tn, "", aa, {
        "--leave": "220ms",
        "touch-action": e(ye) > 1.01 ? "auto" : "none"
      }), ca = Ye(bn, 1, "frames svelte-5g1i2z", null, ca, { one: e(W) >= 0, moving: e(Pt) !== null }), ar = Vt(bn, "", ar, { inset: `${e(L) ?? ""}px ${e(E) ?? ""}px 84px` }), Fe = Ye(Gn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(C) }), I(kr, ae), Sa = Ye(Wa, 1, "lane svelte-5g1i2z", null, Sa, { narrow: e(C) }), Yr = Vt(Wa, "", Yr, {
        width: "44px",
        left: `${(e(C) ? e(E) : (e(E) - P) / 2) ?? ""}px`
      }), pe(da, "title", `${e(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), pe(da, "aria-label", e(W) >= 0 ? "Previous in this stack" : "Previous"), da.disabled = e(W) >= 0 ? e(W) === 0 : !w(), Kr = Ye(Mr, 1, "lane svelte-5g1i2z", null, Kr, { narrow: e(C) }), Gr = Vt(Mr, "", Gr, {
        width: "44px",
        right: `${(e(C) ? e(E) : (e(E) - P) / 2) ?? ""}px`
      }), pe(nn, "title", `${e(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), pe(nn, "aria-label", e(W) >= 0 ? "Next in this stack" : "Next"), nn.disabled = e(W) >= 0 ? e(W) === r().length - 1 : !S(), Qn = Vt(Na, "", Qn, {
        width: "44px",
        right: `${(e(C) ? e(E) : (e(E) - P) / 2) ?? ""}px`
      }), pe(Ya, "title", e(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? mr(e(lt).day, e(C) ? "short" : "long") : ""
    ]
  ), Ot("wheel", tn, Qe), X("click", da, () => Sn(-1)), X("click", nn, () => Sn(1)), X("click", Ya, Zt), Ir(tn, "clientWidth", (ae) => g(z, ae)), Ir(tn, "clientHeight", (ae) => g(N, ae)), _(n, tn), jt();
}
qt(["click"]);
var Vw = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), Jw = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), Zw = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Qw = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function $w(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    g(r, !0), g(s, null);
    try {
      g(a, await Yt.probe(), !0);
    } catch (v) {
      g(s, String(v), !0);
    } finally {
      g(r, !1);
    }
  }
  var l = Qw(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (v) => {
      var w = Vw(), S = f(w);
      D(() => I(S, e(s))), _(v, w);
    }, m = (v) => {
      var w = ea(), S = Xe(w);
      {
        var b = (y) => {
          var k = Jw(), A = f(k);
          D(
            (z) => I(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, k);
        }, p = (y) => {
          var k = Zw(), A = f(k), z = f(A), N = h(A, 2), T = f(N);
          D(
            (P) => {
              I(z, P), I(T, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), _(y, k);
        };
        K(S, (y) => {
          e(a).worklist === 0 ? y(b) : y(p, -1);
        });
      }
      _(v, w);
    };
    K(u, (v) => {
      e(s) ? v(d) : e(a) && v(m, 1);
    });
  }
  D(() => {
    i.disabled = e(r), I(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), _(n, l), jt();
}
qt(["click"]);
var e_ = /* @__PURE__ */ M("<button> </button>"), t_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), n_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), a_ = /* @__PURE__ */ Jn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), r_ = /* @__PURE__ */ Jn('<path d="m4 4 8 8M12 4l-8 8"></path>'), s_ = /* @__PURE__ */ Jn('<circle cx="8" cy="8"></circle>'), o_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), l_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), i_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), c_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function u_(n, t) {
  Dt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const c = /* @__PURE__ */ B(() => e(r)?.state === "running"), u = /* @__PURE__ */ B(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ B(() => e(r)?.steps.find((Z) => Z.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function m() {
    try {
      const Z = await Yt.rebuildStatus();
      g(r, Z, !0), g(o, null), Z.state === "done" && Z.started_at !== e(i) && (g(i, Z.started_at, !0), t.oncomplete?.());
    } catch (Z) {
      g(o, String(Z), !0);
    }
  }
  wn(() => {
    m();
  }), zt(() => {
    if (!e(c)) return;
    const Z = setInterval(m, 700);
    return () => clearInterval(Z);
  });
  async function v() {
    g(s, !0), g(o, null);
    try {
      g(r, await Yt.rebuild(), !0);
    } catch (Z) {
      g(o, String(Z), !0);
    }
  }
  var w = c_(), S = Xe(w), b = f(S), p = f(b), y = h(b, 2);
  {
    var k = (Z) => {
      var fe = e_();
      let Se;
      var he = f(fe);
      D(() => {
        Se = Ye(fe, 1, "link svelte-1xjbga", null, Se, { bad: e(r).state === "failed" }), I(he, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", fe, () => g(s, !0)), _(Z, fe);
    };
    K(y, (Z) => {
      e(r) && e(r).state !== "idle" && Z(k);
    });
  }
  var A = h(S, 2), z = f(A), N = f(z), T = f(N), P = h(N, 2);
  {
    var C = (Z) => {
      var fe = t_(), Se = f(fe);
      D(() => I(Se, e(o))), _(Z, fe);
    };
    K(P, (Z) => {
      e(o) && Z(C);
    });
  }
  var L = h(P, 2), E = f(L);
  {
    var F = (Z) => {
      var fe = fn();
      D(() => I(fe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(Z, fe);
    }, H = (Z) => {
      var fe = fn("The grid now matches your rules.");
      _(Z, fe);
    }, G = (Z) => {
      var fe = fn("This can take a few minutes. You can close this and it carries on.");
      _(Z, fe);
    };
    K(E, (Z) => {
      e(r)?.state === "failed" ? Z(F) : e(r)?.state === "done" ? Z(H, 1) : e(c) && Z(G, 2);
    });
  }
  var q = h(L, 2);
  {
    var oe = (Z) => {
      var fe = n_(), Se = f(fe);
      D(() => I(Se, e(r).error)), _(Z, fe);
    };
    K(q, (Z) => {
      e(r)?.state === "failed" && Z(oe);
    });
  }
  var ce = h(q, 2);
  St(ce, 21, () => e(r)?.steps ?? [], ja, (Z, fe) => {
    var Se = l_(), he = f(Se), ve = f(he), ye = f(ve);
    {
      var Ue = (Je) => {
        var ot = a_();
        _(Je, ot);
      }, Q = (Je) => {
        var ot = r_();
        _(Je, ot);
      }, _e = (Je) => {
        var ot = s_();
        D(() => pe(ot, "r", e(fe).state === "running" ? 4 : 2)), _(Je, ot);
      };
      K(ye, (Je) => {
        e(fe).state === "done" ? Je(Ue) : e(fe).state === "failed" ? Je(Q, 1) : Je(_e, -1);
      });
    }
    var ie = h(he, 2), me = f(ie), Ve = h(me), $e = f(Ve), Ke = h(ie, 2), Ce = f(Ke), Qe = h(Ke, 2);
    {
      var Ee = (Je) => {
        var ot = o_(), yt = h(f(ot), 2), Ie = f(yt);
        D(
          (Ze) => {
            ot.open = e(fe).state === "failed", I(Ie, Ze);
          },
          [() => e(fe).log.join(`
`)]
        ), _(Je, ot);
      };
      K(Qe, (Je) => {
        e(fe).log.length && Je(Ee);
      });
    }
    D(() => {
      Ye(Se, 1, hl(e(fe).state), "svelte-1xjbga"), I(me, a[e(fe).name] ?? e(fe).name), I($e, `, ${e(fe).state ?? ""}`), I(Ce, e(fe).seconds === null ? "" : e(fe).seconds + " s");
    }), _(Z, Se);
  });
  var $ = h(ce, 2);
  {
    var ee = (Z) => {
      var fe = i_(), Se = h(f(fe), 6), he = f(Se);
      D(() => I(he, `python -m photolib.restore_state ${e(u) ?? ""}`)), _(Z, fe);
    };
    K($, (Z) => {
      e(u) && Z(ee);
    });
  }
  var ue = h($, 2), W = f(ue), Y = f(W), ne = h(W, 2);
  dl(ne, !0), Kn(A, (Z) => g(l, Z), () => e(l)), D(() => {
    b.disabled = e(c), I(p, e(c) ? "Applying…" : "Apply to grid"), I(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), I(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", b, v), Ot("close", A, () => g(s, !1)), X("click", A, (Z) => Z.target === e(l) && g(s, !1)), X("click", ne, () => g(s, !1)), _(n, w), jt();
}
qt(["click"]);
var d_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Yc = /* @__PURE__ */ M("<option> </option>"), f_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), h_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function v_(n, t) {
  Dt(t, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), m = /* @__PURE__ */ B(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ B(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ B(() => (a()?.decision ?? "exclude") === "exclude"), S = /* @__PURE__ */ B(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, N = ta(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const T = `${ft(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${N})`;
    return z > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function b(z, N) {
    const T = { ...a(), [z]: N };
    if (z === "column") {
      const P = i[N] ?? ["="];
      P.includes(T.op) || (T.op = P[0]), T.value = d.has(N) ? 0 : "";
    }
    z === "op" && N === "is null" && (T.value = null), z === "value" && d.has(T.column) && (T.value = Number(N) || 0), t.onedit(T);
  }
  var p = ea(), y = Xe(p);
  {
    var k = (z) => {
      var N = d_(), T = f(N), P = f(T), C = h(T, 2);
      D((L) => I(P, `Showing ${L ?? ""}.`), [() => tl(a()).toLowerCase()]), X("click", C, function(...L) {
        t.onclear?.apply(this, L);
      }), _(z, N);
    }, A = (z) => {
      var N = h_(), T = f(N), P = f(T), C = f(P);
      C.value = C.__value = "exclude";
      var L = h(C);
      L.value = L.__value = "include";
      var E;
      zo(P);
      var F = h(P, 2);
      St(F, 21, () => l, ja, (Q, _e) => {
        var ie = Yc(), me = f(ie), Ve = {};
        D(() => {
          I(me, c[e(_e)]), Ve !== (Ve = e(_e)) && (ie.value = (ie.__value = e(_e)) ?? "");
        }), _(Q, ie);
      });
      var H;
      zo(F);
      var G = h(F, 2);
      St(G, 21, () => e(m), ja, (Q, _e) => {
        var ie = Yc(), me = f(ie), Ve = {};
        D(() => {
          I(me, u[e(_e)]), Ve !== (Ve = e(_e)) && (ie.value = (ie.__value = e(_e)) ?? "");
        }), _(Q, ie);
      });
      var q;
      zo(G);
      var oe = h(G, 2);
      {
        var ce = (Q) => {
          var _e = f_();
          D(() => vr(_e, a().value ?? "")), X("input", _e, (ie) => b("value", ie.currentTarget.value)), _(Q, _e);
        };
        K(oe, (Q) => {
          e(v) && Q(ce);
        });
      }
      var $ = h(oe, 2), ee = f($);
      ee.value = ee.__value = "end";
      var ue = h(ee);
      ue.value = ue.__value = "0";
      var W;
      zo($);
      var Y = h(T, 2), ne = f(Y), Z = f(ne), fe = f(Z), Se = h(Z, 2), he = f(Se), ve = h(ne, 2), ye = f(ve), Ue = h(ve, 2);
      D(
        (Q, _e, ie) => {
          E !== (E = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", so(P, a().decision ?? "exclude")), H !== (H = a().column) && (F.value = (F.__value = a().column) ?? "", so(F, a().column)), q !== (q = a().op) && (G.value = (G.__value = a().op) ?? "", so(G, a().op)), W !== (W = Q) && ($.value = ($.__value = Q) ?? "", so($, Q)), I(fe, e(S)), pe(Se, "title", _e), I(he, ie), ve.disabled = r(), I(ye, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => $g(a()),
          () => tl(a())
        ]
      ), X("change", P, (Q) => b("decision", Q.currentTarget.value)), X("change", F, (Q) => b("column", Q.currentTarget.value)), X("change", G, (Q) => b("op", Q.currentTarget.value)), X("change", $, (Q) => b("at", Q.currentTarget.value)), X("click", ve, function(...Q) {
        t.onconfirm?.apply(this, Q);
      }), X("click", Ue, function(...Q) {
        t.onclear?.apply(this, Q);
      }), _(z, N);
    };
    K(y, (z) => {
      a() && t.screen.rule === !1 ? z(k) : a() && z(A, 1);
    });
  }
  _(n, p), jt();
}
qt(["click", "change", "input"]);
var p_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), g_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), m_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), w_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function __(n, t) {
  Dt(t, !0);
  let a = re(t, "rules", 19, () => []), r = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = w_(), l = f(o), i = h(f(l));
  {
    var c = (b) => {
      var p = p_(), y = f(p);
      D(() => I(y, a().length)), _(b, p);
    };
    K(i, (b) => {
      a().length && b(c);
    });
  }
  var u = h(l, 2), d = f(u), m = h(u, 2), v = f(m);
  St(v, 19, a, (b) => b.id, (b, p, y) => {
    var k = g_(), A = f(k), z = f(A), N = h(A, 2), T = f(N), P = h(N, 2);
    let C;
    var L = f(P), E = h(P, 2), F = f(E), H = h(E, 2), G = f(H), q = h(G, 2), oe = h(q, 2);
    D(
      (ce, $, ee) => {
        I(z, e(y) + 1), pe(N, "title", e(p).predicate), I(T, ce), C = Ye(P, 1, "dec svelte-aof9c2", null, C, { exclude: e(p).decision === "exclude" }), I(L, e(p).decision === "exclude" ? "Exclude" : "Keep"), I(F, `${$ ?? ""} files · ${ee ?? ""}`), G.disabled = s() || e(y) === 0, pe(G, "aria-label", `Move rule ${e(y) + 1} up`), q.disabled = s() || e(y) === a().length - 1, pe(q, "aria-label", `Move rule ${e(y) + 1} down`), oe.disabled = s(), pe(oe, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => tl(e(p).term),
        () => ft(e(p).paths),
        () => ta(e(p).bytes)
      ]
    ), X("click", G, () => t.onmove(e(p), e(y) - 1)), X("click", q, () => t.onmove(e(p), e(y) + 1)), X("click", oe, () => t.ondelete(e(p))), _(b, k);
  });
  var w = h(v, 2);
  {
    var S = (b) => {
      var p = m_(), y = h(f(p), 6), k = f(y);
      D((A, z) => I(k, `${A ?? ""} files · ${z ?? ""}`), [
        () => ft(r().paths),
        () => ta(r().bytes)
      ]), _(b, p);
    };
    K(w, (b) => {
      r() && b(S);
    });
  }
  D(() => I(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), _(n, o), jt();
}
qt(["click"]);
function sl(n) {
  return n.k ?? n.s;
}
function ys(n) {
  const t = n.m ?? [n];
  return {
    key: sl(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function b_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || y_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function y_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Kc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Dl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function x_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function k_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${cf(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function cf(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function S_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return k_(n) + `
` + a;
}
function M_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Wn(n[u.from]) !== Wn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, m, v, w = null, S = !1, b = Ys) {
      (!(d === r && m === s && w === o && S === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = m, o = w, l = S, i = b), n = u, !(r <= 0) && (a = Uo(t, n, a, r, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Xn(t, u, u);
      if (!d) return;
      const m = t[d[0]];
      return c(m) ? null : Dr(n, m.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[uf(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Xn(t, u, u);
      if (!d) return -1;
      const m = t[d[0]];
      return (m.top < u ? t[d[0] + 1] ?? m : m).from;
    },
    step: (u, d, m, v) => E_({ rows: t, items: n, width: r, look: s }, u, d, m, v)
  };
}
function uf(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function E_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = uf(n, s);
  let m;
  if (o === "ArrowUp") m = d - 1;
  else if (o === "ArrowDown") m = d + 1;
  else if (o === "PageUp") m = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") m = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const v = wr(n[d], t, a, r)[s - n[d].from], w = i ?? v.x + v.w / 2;
  if (m < 0 || m >= n.length) return { at: s, goal: w };
  const S = (y) => Math.max(y.x - w, w - y.x - y.w, 0);
  return { at: wr(n[m], t, a, r).reduce(
    (y, k) => S(k) < S(y) ? k : y
  ).index, goal: w };
  function p(y) {
    return Xn(n, y, y)[0];
  }
}
function T_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: p }, y) => {
    if (!b) return;
    const k = b.slice(0, 4);
    s.at(-1)?.year !== k && s.push({ year: k, held: [] }), s.at(-1).held.push({ day: b, top: p, end: Math.max(p, Math.min(t, n[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const m = d ? s.find((b) => b.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let w = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((b) => {
    const p = { year: b.year, y: w, tall: u + (b === m ? 12 * c : 0), slots: Array(12).fill(null) }, y = b === m ? c : Math.max(0, u - c) / 12;
    for (const k of b.held) {
      const A = Number(k.day.slice(5, 7)) - 1, z = l ? 11 - A : A;
      p.slots[z] = { ...k, y: w + c + z * y, tall: y };
    }
    return w += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function jl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var A_ = /* @__PURE__ */ M("<b> </b>"), R_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), P_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function z_(n, t) {
  Dt(t, !0);
  let a = re(t, "months", 19, () => []), r = re(t, "hidden", 3, !1);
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
  const m = /* @__PURE__ */ B(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ B(() => T_(a(), e(m), e(l), e(d))), w = /* @__PURE__ */ B(() => e(v).rungs), S = /* @__PURE__ */ B(() => e(i) === null || !e(w).length ? null : jl(e(v), e(i))), b = /* @__PURE__ */ B(() => {
    const F = Array.from({ length: 12 }, (H, G) => wp(`2001-${String(G + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? F.reverse() : F;
  });
  zt(() => {
    const F = e(o)?.slice(0, 4);
    if (e(c) || !F) return;
    const H = setTimeout(() => g(d, F, !0), s);
    return () => clearTimeout(H);
  });
  let p = null;
  zt(() => {
    r() || !a().length || (p = null, gn(k));
  });
  function y({ day: F, top: H }) {
    window.scrollTo(0, H), p = { day: F, y: window.scrollY }, k();
  }
  function k() {
    p?.y !== window.scrollY && (p = null);
    const F = p ? p.day : t.dayAt(window.scrollY);
    F !== void 0 && F?.slice(0, 7) !== e(o)?.slice(0, 7) && g(o, F, !0), e(o) && g(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), wn(() => (window.addEventListener("scroll", k, { passive: !0 }), () => window.removeEventListener("scroll", k)));
  const A = (F) => Math.max(0, Math.min(e(l), F.clientY - F.currentTarget.getBoundingClientRect().top));
  function z(F) {
    F.button !== 0 || !e(w).length || (F.preventDefault(), F.currentTarget.setPointerCapture(F.pointerId), g(c, !0), g(i, A(F), !0), y(jl(e(v), e(i))));
  }
  function N(F) {
    const H = e(i);
    g(i, A(F), !0), e(c) && e(i) !== H && y(jl(e(v), e(i)));
  }
  function T(F) {
    g(c, !1), g(i, null), F.pointerType !== "mouse" && g(u, !1);
  }
  function P() {
    e(c) || (g(u, !1), g(i, null));
  }
  var C = P_();
  let L, E;
  St(C, 21, () => a().length > 1 ? e(w) : [], (F) => F.year, (F, H) => {
    const G = /* @__PURE__ */ B(() => e(o)?.startsWith(e(H).year));
    var q = R_();
    let oe, ce;
    var $ = f(q);
    let ee;
    var ue = f($), W = h($, 2);
    St(W, 17, () => e(H).slots, ja, (Y, ne, Z) => {
      var fe = A_();
      let Se;
      Vt(fe, "", {}, { "--slot": Z + 1 });
      var he = f(fe);
      D(
        (ve) => {
          Se = Ye(fe, 1, "svelte-13u5rpl", null, Se, ve), I(he, e(ne) ? e(b)[Z] : "");
        },
        [
          () => ({
            none: !e(ne),
            here: e(G) && e(ne)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ne) && e(ne).day === e(S)?.day
          })
        ]
      ), _(Y, fe);
    }), D(
      (Y, ne) => {
        oe = Ye(q, 1, "rung svelte-13u5rpl", null, oe, { open: e(v).named && e(H).year === e(d) }), ce = Vt(q, "", ce, { "--y": `${e(H).y ?? ""}px` }), ee = Ye($, 1, "svelte-13u5rpl", null, ee, Y), I(ue, ne);
      },
      [
        () => ({
          here: e(G),
          aim: e(S)?.day.startsWith(e(H).year)
        }),
        () => e(H).year.slice(2)
      ]
    ), _(F, q);
  }), D(() => {
    L = Ye(C, 1, "edge svelte-13u5rpl", null, L, { using: e(u) }), pe(C, "hidden", r()), E = Vt(C, "", E, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), Ot("pointerenter", C, () => g(u, !0)), X("pointerdown", C, z), X("pointermove", C, N), X("pointerup", C, T), Ot("pointercancel", C, T), Ot("pointerleave", C, P), Ir(C, "clientHeight", (F) => g(l, F)), _(n, C), jt();
}
qt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, O_ = rs * rs / 2, ur = 32, Gc = 24, Xc = 8, C_ = 3, L_ = 15e3, N_ = 2, I_ = 4, D_ = 80;
function j_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let m = [], v = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), b = 0, p = 0, y = 0, k = 0, A = !1, z = !1;
  function N(H) {
    if (!z) {
      m = H.slice(0, ur * (A ? s.length : Gc)), v = new Set(m);
      for (let G = m.length - 1; G >= 0; G--) {
        const q = o.get(m[G]);
        q !== void 0 && (o.delete(m[G]), o.set(m[G], q));
      }
      T();
    }
  }
  function T() {
    const H = performance.now();
    for (; !z && y < C_ && u.length < Xc * 2; ) {
      const G = [];
      for (const q of m)
        if (!(o.has(q) || i.has(q) || H - (c.get(q) ?? -1 / 0) < L_) && G.push(q) === Xc)
          break;
      if (!G.length) return;
      for (const q of G) i.add(q);
      P(G);
    }
  }
  async function P(H) {
    y++;
    try {
      const G = await fetch("/g?l=" + H.join("."));
      if (!G.ok) throw new Error(String(G.status));
      const q = new Uint8Array(await G.arrayBuffer());
      let oe = H.length;
      H.forEach((ce, $) => {
        if (q[$] !== 1) {
          c.set(ce, performance.now()), i.delete(ce);
          return;
        }
        u.push({ hash: ce, data: q.subarray(oe, oe += O_) });
      });
    } catch {
      for (const G of H)
        c.set(G, performance.now()), i.delete(G);
    }
    y--, !z && (u.length && !k && (k = requestAnimationFrame(E)), T());
  }
  function C() {
    for (; !A; ) L();
    if (l.length) return l.pop();
    for (const [H, G] of o)
      if (!(v.has(H) || w.has(H)))
        return o.delete(H), G;
    return null;
  }
  function L() {
    const H = n.createTexture();
    if (n.bindTexture(r, H), n.texStorage3D(r, 1, t, rs, rs, ur), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(H), A = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const G = s.push(H) * ur - ur;
    for (let q = ur - 1; q >= 0; q--) l.push(G + q);
    A = s.length === Gc;
  }
  function E() {
    if (k = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const H = performance.now() + 2;
    for (; u.length && d.length < I_ && performance.now() < H; ) {
      for (let G = 0; G < N_ && u.length; ) {
        const { hash: q, data: oe } = u.shift();
        if (i.delete(q), !v.has(q)) continue;
        const ce = C();
        if (ce === null) {
          c.set(q, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ce / ur)]), n.compressedTexSubImage3D(r, 0, 0, 0, ce % ur, rs, rs, 1, t, oe), o.set(q, ce), S.add(q), G++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (k = requestAnimationFrame(E)), S.size && !p && (p = setTimeout(F, Math.max(0, b + D_ - performance.now()))), T();
  }
  function F() {
    p = 0, b = performance.now();
    const H = S;
    S = /* @__PURE__ */ new Set(), a(H);
  }
  return {
    SIDE: rs,
    want: N,
    /** Where a photograph's is, or null. */
    find(H) {
      const G = o.get(H);
      return G === void 0 ? null : { texture: s[Math.floor(G / ur)], layer: G % ur };
    },
    /** These stay where they are until something else is pinned. */
    pin(H) {
      w = H;
    },
    stop() {
      z = !0, cancelAnimationFrame(k), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Rr = 256, Vc = Rr * Rr / 2, F_ = 0.9, xs = 256, B_ = 128, H_ = 64, Jc = 2, q_ = 2, U_ = 5e3, W_ = 8, Y_ = 16, K_ = 4, G_ = 5, Zc = 1, Qc = [4, 4, 4, 4, 3, 2], Fl = 21, Ji = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, X_ = 12, V_ = `#version 300 es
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
}`, J_ = `#version 300 es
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
function gi(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function $c(n, t, { x: a, y: r, w: s, h: o }) {
  return Wi(n, t, s, o).map(({ rest: l }) => {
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
const mi = (n) => n > Rr * F_;
function Z_(n, t, a, r, s) {
  const o = s ? a - t * (1 + Zc) : t * Zc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Q_(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, V_], [n.FRAGMENT_SHADER, J_]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function $_(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Q_(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), v = [];
  let w = 0, S = !1, b = !1;
  r.useProgram(o);
  const p = (Ie) => r.getUniformLocation(o, Ie), y = p("size"), k = p("from"), A = p("to"), z = p("turn"), N = p("spread"), T = p("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ie of Qc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const C = j_(r, l, (Ie) => {
    for (const Ze of Ie) ye.has(Ze) && (Q = !0);
    Q && t.arrived();
  }), L = [];
  let E = 0, F = !1, H = 0, G = 0;
  function q() {
    for (; !b && !S && !F && E < Jc && E + L.length < Jc + q_; ) {
      const Ie = t.next(H_);
      if (!Ie.length) break;
      for (const Ze of Ie) d.add(Ze);
      ce(Ie);
    }
    b || E || L.length || (m.size && !S && !G && H < W_ && (G = setTimeout(oe, U_ * 2 ** Math.min(H++, 4))), t.idle());
  }
  function oe() {
    clearTimeout(G), G = 0, F = !1;
    for (const Ie of m) d.delete(Ie);
    m.clear(), q();
  }
  async function ce(Ie) {
    E++;
    try {
      const Ze = await fetch("/g?s=" + Ie.join("."));
      if (!Ze.ok) throw new Error(String(Ze.status));
      const ge = new Uint8Array(await Ze.arrayBuffer()), be = Ie.filter((Te, je) => ge[je] === 1);
      be.length && (L.push({ hashes: be, data: ge.subarray(Ie.length) }), H = 0), Ie.forEach((Te, je) => ge[je] === 1 || m.add(Te));
    } catch {
      for (const Ze of Ie) m.add(Ze);
      F = !0;
    }
    E--, !b && (L.length && ue(), q());
  }
  const $ = [];
  let ee = 0;
  function ue() {
    !ee && !b && (ee = requestAnimationFrame(W));
  }
  function W() {
    if (ee = 0, b) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ie = performance.now() + 2;
    let Ze = !1;
    for (; L.length && !S && $.length < K_ && performance.now() < Ie; ) {
      const ge = L[0], be = w % xs;
      if (be === 0 && !Y()) break;
      const Te = Math.min(Y_, ge.hashes.length, xs - be);
      r.bindTexture(i, v[Math.floor(w / xs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        be,
        Rr,
        Rr,
        Te,
        l,
        ge.data.subarray(0, Te * Vc)
      );
      for (const je of ge.hashes.splice(0, Te))
        u.set(je, w++), ve.has(je) && (Q = !0);
      ge.data = ge.data.subarray(Te * Vc), ge.hashes.length || L.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ze = !0;
    }
    S && (L.length = 0), Ze && t.arrived(), L.length && ue(), q();
  }
  function Y() {
    if (v.length >= B_)
      return S = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Rr, Rr, xs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), S = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ie), !0);
  }
  let ne = 0, Z = 0, fe = 0, Se = 0, he = !0;
  const ve = /* @__PURE__ */ new Set(), ye = /* @__PURE__ */ new Set();
  let Ue = /* @__PURE__ */ new Set(), Q = !1, _e = "";
  function ie() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === _e && !he) return !1;
    _e = Ie;
    const { rim: Ze, ink: ge, drops: be, shine: Te, dim: je } = Ji[_e];
    return r.uniform1f(p("px"), Se), r.uniform4fv(p("rim"), Ze), r.uniform3fv(p("shadow"), ge), r.uniform3fv(p("drops"), be), r.uniform1f(p("shine"), Te), r.uniform1f(p("dim"), je), !0;
  }
  function me(Ie, Ze, ge) {
    Ze === Z && Ie === fe && ge === Se || (Z = Ze, fe = Ie, Se = ge, a.width = Math.round(Ie * ge), a.height = Math.round(Ze * ge), a.style.width = Ie + "px", a.style.height = Ze + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), he = !0);
  }
  function Ve({ rows: Ie, items: Ze, width: ge, look: be, top: Te, upward: je, vh: at, whole: gt, between: Rt }) {
    if (b || ge <= 0) return;
    const le = window.devicePixelRatio || 1, te = Math.min(at * G_, Math.ceil(gt), Math.floor(c / le));
    if (a.hidden = te <= 0, a.hidden) return;
    me(ge, te, le), ie() && (he = !0);
    const Ae = Z_(Te, at, Z, gt, je), De = Te - ne < at * (je ? 2 : 0.25) && ne > 0 || ne + Z - Te - at < at * (je ? 0.25 : 2) && ne + Z < gt;
    if (!he && (!De || Ae === ne)) return;
    he = !1, ne = Ae, a.style.transform = "translateY(" + ne + "px)";
    const ct = [], xt = Rt(ne, ne + Z);
    for (let Le = xt ? xt[0] : 0; xt && Le <= xt[1]; Le++) {
      const { top: ut, height: mt } = Ie[Le];
      for (const { index: Mt, x: ht, w: J, dy: xe } of wr(Ie[Le], Ze, ge, be)) {
        const Be = { x: ht, y: ut + xe, w: J, h: mt - xe };
        ct.push({ index: Mt, a: Be, b: Be, fade: 0 });
      }
    }
    const He = $e(ct, Ze, be, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Ke(He);
  }
  function $e(Ie, Ze, ge, be, Te) {
    const je = Se;
    ve.clear(), ye.clear(), Ue = /* @__PURE__ */ new Set(), Q = !1;
    const at = [[], []];
    let gt = 0;
    const Rt = (De, ct, xt, He, Le, ut, mt) => {
      let Mt = u.get(De.s);
      Mt === void 0 && (ve.add(De.s), Mt = u.get(ct.s), De = ct);
      let ht = Mt === void 0 ? null : v[Math.floor(Mt / xs)], J = Mt === void 0 ? -1 : Mt % xs;
      const xe = mi(Math.max(He.w, He.h, Le.w, Le.h) * je);
      if (ut <= 0 && (xe || Mt === void 0)) {
        const Ne = C.find(De.s);
        Ne && ({ texture: ht, layer: J } = Ne), xe && (Ne ? Ue : ye).add(De.s);
      }
      const [Be, et] = gi(De, He.w, He.h), [wt, _t] = He === Le ? [Be, et] : gi(De, Le.w, Le.h), lt = at[mt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Tt = lt.get(ht);
      Tt || lt.set(ht, Tt = []), Tt.push(
        He.x * je,
        (He.y - be) * je,
        He.w * je,
        He.h * je,
        Le.x * je,
        (Le.y - Te) * je,
        Le.w * je,
        Le.h * je,
        Be,
        et,
        wt,
        _t,
        J,
        (ut < 0 ? 3 : 5) * je,
        ut,
        mt,
        xt[0],
        xt[1],
        xt[2],
        Math.min(He.shown ?? He.h, He.h) * je,
        Math.min(Le.shown ?? Le.h, Le.h) * je
      ), gt++;
    };
    for (const { index: De, a: ct, b: xt, fade: He } of Ie) {
      const Le = Ze[De], ut = u.has(Le.s) ? [0, 0, 0] : t.colour(Le);
      if (!ut) {
        ve.add(Le.s);
        continue;
      }
      const mt = lo(ge, Le);
      if (Rt(Le, Le, ut, ct, xt, mt.length ? 0 : -1, He), !mt.length) continue;
      const Mt = $c(ge, mt.length, ct), ht = ct === xt ? Mt : $c(ge, mt.length, xt);
      mt.forEach((J, xe) => Rt(J, Le, ut, Mt[xe], ht[xe], xe + 1, He));
    }
    for (const De of at) De.reverse();
    const le = new Float32Array(gt * Fl);
    let te = 0;
    for (const De of at.flat())
      for (const ct of De?.values() ?? [])
        le.set(ct, te), te += ct.length;
    const Ae = at.map(
      (De) => De.filter(Boolean).map(
        (ct) => [...ct].map(([xt, He]) => ({ texture: xt, floats: He.length }))
      )
    );
    return { data: le, passes: Ae };
  }
  function Ke({ passes: Ie }) {
    let Ze = 0;
    for (const ge of Ie)
      for (const be of ge) {
        ge.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, X_ * Se), Ce(Ze, be.reduce((Te, { floats: je }) => Te + je, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(N, 0);
        for (const { texture: Te, floats: je } of be)
          r.bindTexture(i, Te), r.uniform1f(T, v.includes(Te) ? Rr : C.SIDE), Ce(Ze, je), Ze += je;
      }
  }
  function Ce(Ie, Ze) {
    let ge = Ie * 4;
    Qc.forEach((be, Te) => {
      r.vertexAttribPointer(Te, be, r.FLOAT, !1, Fl * 4, ge), ge += be * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ze / Fl);
  }
  const Qe = r.createBuffer();
  let Ee = null;
  function Je(Ie, Ze, ge, { width: be, top: Te, vh: je }) {
    if (b) return;
    const at = window.devicePixelRatio || 1;
    a.hidden = !1, me(be, Math.max(Z, je), at), (Te < ne || Te + je > ne + Z) && (ne = Te < ne ? Te : Te + je - Z, a.style.transform = "translateY(" + ne + "px)"), ie(), he = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Ee?.near !== Ie.near || Q) && (Ee = { near: Ie.near, set: $e(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), C.pin(Ue)), r.uniform1f(k, (Ze[0] + Te - ne) * at), r.uniform1f(A, (Ze[1] + Te - ne) * at), r.uniform1f(z, ge), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + Z - Te - je) * at), a.width, Math.ceil(je * at) + 1), Ke(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ee = null, C.pin(/* @__PURE__ */ new Set()), r.uniform1f(k, 0), r.uniform1f(z, 0), he = !0;
  }
  function yt() {
    b = !0, clearTimeout(G), cancelAnimationFrame(ee), L.length = 0, u.clear(), C.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (yt(), t.lost());
  }), n.prepend(a), {
    paint: Ve,
    glide: Je,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: C.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Ue.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      H = 0, F ? oe() : q();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      he = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Q && (he = !0), Q;
    },
    destroy() {
      yt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const zn = 8, es = 18, Ar = 5, ol = 24, eb = 3, tb = 380, eu = 50, nb = 16, df = (n, t, a) => n + (t - n) * a;
function Bl(n, t, a, r, s = () => 0) {
  return Wi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = df(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Cs = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, tu = /* @__PURE__ */ new Map();
function ab(n, t) {
  const a = `${n} ${t}`;
  let r = tu.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ji[n];
  r = document.createElement("canvas"), r.width = Math.round((ol * 2 + 1) * t), r.height = Math.round((zn * 2 + es + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(zn - u, zn - u, ol * 2 + 1 - (zn - u) * 2, 200, Ar + u);
  };
  c(0), i.fillStyle = Cs(o);
  for (const [u, d, m] of [l.slice(3), l.slice(0, 3)])
    m && (i.shadowColor = Cs(o, m), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Cs(s, s[3]), i.fill(), tu.set(a, r), r;
}
function rb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set();
  let v = 0;
  function w(T) {
    T && u.add(T), v ||= requestAnimationFrame((P) => {
      v = 0;
      for (const E of d) E.draw(P);
      const C = performance.now() + eb, L = [...u].map((E) => ({ one: E, near: a(E.el) }));
      L.sort((E, F) => Number(F.near) - Number(E.near));
      for (const { one: E, near: F } of L) {
        if (!F && performance.now() > C) break;
        u.delete(E), E.draw(P);
      }
      (u.size || d.size) && w();
    });
  }
  function S(T, P) {
    s.set(T, P), s.size > r && s.delete(s.keys().next().value);
  }
  function b(T) {
    const P = o.get(T);
    o.delete(T);
    for (const C of P ?? []) C.came(T);
  }
  function p() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [P, C] of T)
        C ? S(P, C) : o.has(P) && y(P), s.has(P) && b(P);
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
      S(T, P);
      return;
    }
    l.set(T, P);
    const C = (L) => {
      l.get(T) === P && (l.delete(T), L && S(T, P), b(T));
    };
    P.decode().then(() => C(!0), () => C(!1));
  }
  function k(T) {
    const P = s.get(T);
    return P ? (s.delete(T), s.set(T, P), !0) : !1;
  }
  function A(T, P, C = null) {
    let L = T.filter((F) => !k(F));
    const E = L.length && C ? p() : null;
    E || L.forEach(y), L = L.filter((F) => !s.has(F));
    for (const F of L)
      o.has(F) || o.set(F, /* @__PURE__ */ new Set()), o.get(F).add(P);
    return E && E.postMessage({ need: L, list: C() }), L;
  }
  function z(T, P) {
    const C = o.get(T);
    C?.delete(P), !(!C || C.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function N() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const P = T.getContext("2d", { willReadFrequently: !0 }), C = /* @__PURE__ */ new Set();
    let L = null, E = !1, F = 0, H = 0, G = [], q = [];
    const oe = { el: T, came: ce, draw: $ };
    function ce(W) {
      C.delete(W), C.size || w(oe);
    }
    function $(W, Y = !1) {
      if (!L) return;
      const { frames: ne, w: Z, h: fe, look: Se, tint: he } = L;
      let ve = !1;
      q = ne.map((Ce, Qe) => {
        const Ee = Math.min(1, Math.max(0, (W - H - eu - (Qe + 1) * nb) / tb));
        return ve ||= Ee < 1 && G[Qe] !== F, df(G[Qe] ?? 0, F, 1 - (1 - Ee) ** 3);
      }), ve ? d.add(oe) : d.delete(oe);
      const ye = window.devicePixelRatio || 1, Ue = Bl(Se, ne.length, Z, fe, () => 1), Q = Math.ceil(zn - Ue[Ue.length - 1].y), _e = Math.round((Z + zn * 2) * ye), ie = Math.round((Q + es) * ye);
      (T.width !== _e || T.height !== ie) && (T.width = _e, T.height = ie, T.style.width = Z + zn * 2 + "px", T.style.height = Q + es + "px", T.style.top = -Q + "px", T.style.left = -zn + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = E ? getComputedStyle(T).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, _e, ie), P.setTransform(ye, 0, 0, ye, zn * ye, Q * ye);
      const $e = Bl(Se, ne.length, Z, fe, (Ce) => q[Ce]);
      for (let Ce = $e.length - 1; Ce >= 0; Ce--)
        ee($e[Ce], ne[Ce], he, Ce + 1, me, ye, Ve, Y);
      if (Y) return;
      const Ke = P.createLinearGradient(0, Ar - 1, 0, es);
      Ke.addColorStop(0, "rgb(0 0 0 / 0)"), Ke.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = Ke, P.fillRect(-zn, Ar - 1, Z + zn * 2, es), P.globalCompositeOperation = "source-over";
    }
    function ee({ x: W, y: Y, w: ne, h: Z }, fe, Se, he, ve, ye, Ue, Q) {
      const { shine: _e, dim: ie, rim: me } = Ji[ve];
      if (Q) {
        const Je = (ot, yt) => {
          P.beginPath(), P.roundRect(W - ot, Y - ot, ne + ot * 2, es - Y + Ar * 2, Ar + ot), P.fillStyle = yt, P.fill();
        };
        Je(1, Cs(me, me[3])), Je(0, Cs(Se.map((ot) => ot * (1 - ie * he))));
        return;
      }
      const Ve = ab(ve, ye), $e = Math.min(ol, ne / 2 + zn) * ye, Ke = Math.min(Z, es - Y), Ce = (Je, ot, yt, Ie, Ze) => P.drawImage(Ve, Je, 0, ot, Ze * ye, yt, Y - zn, Ie, Ze);
      Ce(0, $e, W - zn, $e / ye, zn + Ke), Ce(ol * ye, ye, W - zn + $e / ye, ne + zn * 2 - $e * 2 / ye, zn + 1), Ce(Ve.width - $e, $e, W + ne + zn - $e / ye, $e / ye, zn + Ke);
      const Qe = (Je = 0) => P.roundRect(W, Y + Je, ne, Ke + Ar, [Ar, Ar, 0, 0]);
      P.save(), P.beginPath(), Qe(), P.fillStyle = Cs(Se), P.fill(), P.clip();
      const Ee = s.get(fe.s);
      if (Ee) {
        const [Je, ot] = gi({ w: Ee.width, h: Ee.height }, ne, Z), [yt, Ie] = [Ee.width * Je, Ee.height * ot], [Ze, ge] = [(Ee.width - yt) / 2, (Ee.height - Ie) / 2];
        P.drawImage(Ee, Ze, ge, yt, Ie * Ke / Z, W, Y, ne, Ke);
      }
      P.globalAlpha = Ue ? 0.5 : ie * he, P.fillStyle = Ue || "#000", P.fillRect(W, Y, ne, Ke), _e && (P.beginPath(), Qe(), Qe(1), P.globalAlpha = _e, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function ue() {
      for (const W of C) z(W, oe);
      C.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(W, Y, ne, Z, fe, Se = null) {
        ue(), L = { frames: W, w: Y, h: ne, look: Z, tint: fe ?? [0.12, 0.12, 0.14] }, T.hidden = !1, m.add(oe), [F, H, G] = [0, 0, W.map(() => 0)];
        for (const he of A(W.map(({ s: ve }) => ve), oe, Se)) C.add(he);
        $(performance.now(), C.size > 0);
      },
      /** The cover is another size. */
      resize(W, Y) {
        L && (Object.assign(L, { w: W, h: Y }), $(performance.now()));
      },
      hide() {
        L && (ue(), L = null, E = !1, T.hidden = !0, m.delete(oe), u.delete(oe), d.delete(oe));
      },
      /** Pointed at, or not any more. */
      open(W) {
        !L || F === Number(W) || ([G, F, H] = [q, Number(W), performance.now()], W || (H -= eu), d.add(oe), w(oe));
      },
      /** Selected, or not any more. */
      wash(W) {
        E !== W && (E = W, L && w(oe));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!L) return /* @__PURE__ */ new Map();
        const W = Bl(L.look, L.frames.length, L.w, L.h, (Y) => q[Y]);
        return new Map(L.frames.map(({ id: Y }, ne) => [Y, W[ne]]));
      }
    };
  }
  return {
    create: N,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, P = !1) {
      if (!T.length && !i) return;
      const L = T.flatMap((E) => E.close ? E.list : []).slice(0, r / 2).reverse().filter((E) => !k(E)).reverse();
      p()?.postMessage({ lists: T.map(({ list: E }) => E), needs: L, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((P) => {
        const C = /* @__PURE__ */ new Set(), L = {
          came(E) {
            C.delete(E), C.size || P();
          }
        };
        for (const E of A(T, L)) C.add(E);
        C.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of m) w(T);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const sb = 1.35, ob = 1.55, lb = 1.1, ib = 25, cb = 15;
function ub({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? ib : cb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, m = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(m) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: m };
}
function nu(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Yi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? ob : sb));
  return a ? l.find((i) => s(a(i), a(n)) >= lb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const au = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function db(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function fb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function hb(n, t, a, r) {
  const s = (b, p) => {
    const y = b.rows[p];
    return wr(y, b.items, b.width, b.look).map(({ index: k, x: A, w: z, dy: N }) => ({
      index: k,
      x: A,
      y: y.top + N,
      w: z,
      h: y.height - N,
      top: y.top
    }));
  }, o = Xn(n.rows, ...a), l = Xn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = pb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), m = [], v = ({ x: b, w: p }) => b + p <= 0 || b >= n.width, w = (b, [p, y]) => b.top + b.height >= p && b.top <= y;
  for (const [b, p] of u) {
    if (!w(n.rows[b], a) && !w(t.rows[p], r)) continue;
    const y = s(n, b), k = s(t, p), A = Math.max(y[0].index, k[0].index), z = Math.min(y[y.length - 1].index, k[k.length - 1].index), N = (T, P) => T[P - T[0].index];
    for (const T of y) {
      const { index: P } = T, C = P >= A && P <= z, L = P < A ? A : z, E = C ? N(k, P) : ru(T, N(y, L), N(k, L));
      m.push({ index: P, a: T, b: E, only: C ? 0 : -1, fade: C || v(E) ? 0 : -1 });
    }
    for (const T of k) {
      const { index: P } = T;
      if (P >= A && P <= z) continue;
      const C = P < A ? A : z, L = ru(T, N(k, C), N(y, C));
      m.push({ index: P, a: L, b: T, only: 1, fade: v(L) ? 0 : 1 });
    }
  }
  const S = (b, p, y, k, A) => {
    const [z, N] = ll(b.rows, i, c);
    for (let T = z; T <= N; T++) {
      if (k.has(T) || !w(b.rows[T], y)) continue;
      const P = gb(b, p, k, T);
      for (const C of s(b, T)) {
        const L = P(C);
        m.push({ index: C.index, a: A < 0 ? C : L, b: A < 0 ? L : C, only: A, fade: A });
      }
    }
  };
  return S(n, t, a, u, -1), S(t, n, r, d, 1), m;
}
function ll(n, t, a) {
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
function vb(n, t, a) {
  let [r] = ll(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function pb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = ll(n, a, r), [c, u] = ll(t, a, r), d = [];
  for (let w = l, S = c; w <= i && S <= u; ) {
    const b = Math.min(n[w].to, t[S].to) - Math.max(n[w].from, t[S].from), p = Math.abs(n[w].top + n[w].height / 2 - s);
    b > 0 && d.push({ i: w, j: S, worth: b / (1 + 2 * p / o) }), n[w].to < t[S].to ? w++ : S++;
  }
  d.sort((w, S) => S.worth - w.worth);
  const m = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: w, j: S } of d)
    m.has(w) || v.has(S) || (m.set(w, S), v.set(S, w));
  return { ofA: m, ofB: v };
}
function ru(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function gb(n, t, a, r) {
  const s = t.size / n.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let w = r + v; n.rows[w] && Math.abs(w - r) < 12; w += v)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, m = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + m - i, top: v.top + m - i });
}
const su = 2500, mb = 6e4, wb = 1500, ou = 2, _b = 200, lu = 0.5, bb = 2, yb = 2, xb = 3e3, kb = 4, iu = 1, Hl = 2, cu = 4, Sb = 3e7, Lo = 1.2, No = 110, Mb = 40, Eb = 2200, uu = 120, Tb = 450, Ab = 4, Rb = 80, du = 150, Pb = 900, zb = 4, Ob = 400, ks = 8, Cb = 12, Lb = 4, Nb = 48, fu = 4, hu = 1, Ib = 200, En = /* @__PURE__ */ new WeakMap();
function Db(n) {
  return En.get(n).photo.getBoundingClientRect();
}
function jb(n) {
  const { cards: t, photo: a, deck: r } = En.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Fb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const m = rb({
    address: vc,
    online: pn,
    seen: (x) => lt.has(Number(x.parentElement?.dataset.index)),
    most: pn ? 1200 : 400
  });
  let v = 0;
  const w = [];
  let S = 0, b = null, p = a.look ?? "plain", y = p, k = a.order ?? null, A = a.beside ?? !1, z = a.tall ?? Ys, N = Os(z), T = 0, P = null, C = null, L = null, E = null, F = !1, H = !1, G = 0, q = 0, oe = 0, ce = a.onState || (() => {
  }), $ = !0, ee = 0, ue = !1, W = !1, Y = null, ne = !1;
  const Z = () => F || w.length > 0;
  function fe(x) {
    x.length && !r.length && (S = Math.max(S, Wn(x[0])));
    for (const R of x) (Wn(R) <= S ? r : w).push(R);
    a.folded?.(w.length ? Wn(w[0]) : null, b);
  }
  function Se(x) {
    if (G <= 0) return;
    const R = s.length, j = Fe ? Fe.began : N;
    if (v = Uo(s, r, v, G, x, p, k, A, j), s.length > R) {
      const U = s[s.length - 1];
      T = U.top + U.height + On;
      for (const se of s.slice(R)) o.push(...zl(se, r, G, p));
    }
    ve();
  }
  function he() {
    const x = b ? b.reduce((se, we) => se + (we.t <= S ? we.tiles : 0), 0) : C;
    if (x === null || Z() || G <= 0 || v >= x) return 0;
    const R = s.length ? v / s.length : Math.max(1, G / N), j = s.length ? T / s.length : N + On, U = Math.round((x - v) / R * j);
    return Math.max(0, Math.min(U, Sb - T));
  }
  function ve() {
    n.style.height = T + he() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function ye() {
    return window.scrollY - n.offsetTop;
  }
  function Ue(x) {
    for (const se of [c, i])
      for (let we = se.length - 1; we >= 0; we--)
        if (se[we].classList.contains("stacked") === x) return se.splice(we, 1)[0];
    const R = document.createElement("div");
    R.className = x ? "tile stacked" : "tile", R.tabIndex = -1;
    const j = document.createElement("div");
    j.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => {
      En.get(R).thumbed = !0, Ze(R);
    }), U.addEventListener("error", () => R.classList.add("missing")), j.appendChild(U), R.appendChild(j), En.set(R, { img: U, photo: j, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(R), R;
  }
  function Q(x, R, j = !1) {
    const U = En.get(R);
    for (const se of [U.img, ...U.cards.map((we) => we.firstChild)])
      se.complete || se.removeAttribute("src");
    if (Ie(U), U.deck?.hide(), U.asked = U.thumbed = !1, R.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(x), _t.delete(x), U.kept = j && !R.contains(document.activeElement), U.kept) {
      c.push(R);
      return;
    }
    R.remove(), i.push(R);
  }
  function _e(x) {
    const R = En.get(x);
    if (!R.asked) return;
    R.cards.slice(0, R.frames.length).every((U) => U.firstChild.complete) && x.classList.add("dealt");
  }
  function ie(x, R) {
    const j = En.get(x);
    for (!d && !j.deck && (j.deck = m.create(), x.insertBefore(j.deck.el, j.photo)); d && j.cards.length < R; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const se = document.createElement("img");
      se.decoding = "async", se.draggable = !1, se.fetchPriority = "low", se.addEventListener("load", () => {
        U.classList.add("in"), _e(x);
      }), se.addEventListener("error", () => _e(x)), U.appendChild(se), x.insertBefore(U, x.firstChild), U.style.setProperty("--deep", String(j.cards.length + 1)), j.cards.push(U);
    }
    j.tally || (j.tally = document.createElement("span"), j.tally.className = "tally-chip", j.tally.textContent = "0", j.photo.appendChild(j.tally));
  }
  function me(x, R, j, U, se, we) {
    const Me = En.get(x);
    j.length && ie(x, j.length), x.classList.remove("dealt"), Me.frames = d ? j : [], Me.w = U, Me.h = se, !d && j.length && Me.deck.show(j, U, se, p, He(R), we && !te ? null : () => Ge(Number(x.dataset.index)));
    for (const We of Me.cards)
      We.hidden || (We.hidden = !0, We.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(R.n));
  }
  function Ve(x, R) {
    const j = Wi(p, x.frames.length, x.w, x.h);
    x.frames.forEach((U, se) => {
      const we = x.cards[se];
      we.dataset.id = String(U.id), we.className = R ? "print" : "print prompt", we.style.setProperty("--rest", je(j[se].rest)), we.style.setProperty("--open", je(j[se].open)), we.hidden = !1, we.firstChild.src = vc(U.s);
    });
  }
  const $e = /* @__PURE__ */ new Set(), Ke = /* @__PURE__ */ new Map();
  let Ce = 0;
  const Qe = (x, R) => a.sharp && !$e.has(x.s) && F1(x, R.w, R.h, devicePixelRatio);
  function Ee(x = ye(), R = window.innerHeight) {
    if (!a.sharp || !$ || Fe || d && te >= Lo) return;
    const j = d ? 0 : Math.min(R, te * du) * (ue ? -1 : 1), U = [];
    for (const [se, we] of l) {
      const Me = En.get(we), We = r[se];
      if (!Me.edge && !Qe(We, Me)) continue;
      const st = Me.y + Me.h / 2 - x - R / 2, nt = Math.abs(st - j) - Me.h / 2, Ct = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && nt > R * 2 ? (Ie(Me), Ze(we)) : ns(Ct) > Me.edge && nt < R && U.push({ el: we, item: We, away: nt, long: Ct });
    }
    U.sort((se, we) => se.away - we.away);
    for (const { el: se, item: we, long: Me } of U.slice(0, Ab - Ce)) Je(se, we.s, Me);
  }
  async function Je(x, R, j) {
    const U = En.get(x), se = new Image();
    yt(U), U.coming = se;
    const we = new Promise((Me, We) => U.halt = We);
    U.edge = ns(j), se.alt = "", se.draggable = !1, se.src = Qo(R, j), Ce++;
    try {
      const Me = se.decode().catch((We) => {
        if (U.coming !== se || pn || U.edge === ns(1 / 0)) throw We;
        return U.edge = ns(1 / 0), se.src = Qo(R), se.decode();
      });
      await Promise.race([Me, we]), U.coming === se && ot(U, R, se);
    } catch {
      U.coming === se && (U.coming = null, U.sharp || (U.edge = 0, $e.add(R)));
    }
    Ze(x), Ce--, Ee(Ae.top, Ae.vh);
  }
  function ot(x, R, j) {
    x.sharp?.remove(), x.sharp = j, x.coming = null, x.img.after(j), Ke.delete(R), Ke.set(R, { img: j, edge: x.edge }), Ke.size > Rb && Ke.delete(Ke.keys().next().value);
  }
  function yt(x) {
    x.coming?.removeAttribute("src"), x.coming = null, x.halt?.();
  }
  function Ie(x) {
    x.sharp?.remove(), yt(x), x.sharp = null, x.edge = 0;
  }
  function Ze(x) {
    const R = En.get(x), j = r[Number(x.dataset.index)];
    if (!j || !R.thumbed) return;
    const U = !R.sharp && x.classList.contains("backed") && d?.clear(j.s) && Qe(j, R);
    x.classList.toggle("loaded", !U);
  }
  let ge = null, be = 0;
  function Te(x, R) {
    if (!d) return;
    const j = te === 0;
    if (clearTimeout(be), j || (be = setTimeout(() => {
      !$ || Fe || (te = 0, Te(ye(), window.innerHeight));
    }, No)), ge && ge.tall === N && ge.still === j && ge.count === s.length && Math.abs(ge.top - x) < R / 4) return;
    ge = { top: x, tall: N, still: j, count: s.length };
    const se = ue ? -1 : 1, we = x + R / 2 + te * du * se, [Me, We] = ue ? [fu, hu] : [hu, fu], st = Xn(s, we - R * (0.5 + Me), we + R * (0.5 + We));
    if (!st) return d.want([]);
    const nt = [];
    for (let sn = st[0]; sn <= st[1]; sn++) {
      const _a = s[sn], ba = (_a.top + _a.height / 2 - we) * se;
      nt.push({ row: _a, away: ba < 0 ? -ba * 2 : ba });
    }
    nt.sort((sn, _a) => sn.away - _a.away);
    const Ct = [];
    for (const { row: sn } of nt)
      for (const { index: _a, w: ba } of wr(sn, r, G, p))
        (mi(Math.max(ba, sn.height) * devicePixelRatio) || j && Ct.length < Ib) && Ct.push(r[_a].s);
    d.want(Ct);
  }
  const je = ({ y: x, s: R }) => `translateY(${x.toFixed(2)}px) scale(${R.toFixed(4)})`;
  let at = 0;
  function gt(x = ye()) {
    if (clearTimeout(at), at = 0, p === "plain" || !$ || !d) return;
    const R = window.innerHeight, j = x - R / 2, U = Xn(s, j, j + R * 2);
    if (U)
      for (let se = s[U[0]].from; se < s[U[1]].to; se++) {
        const we = En.get(l.get(se));
        if (!we || we.asked || (we.asked = !0, !we.frames.length)) continue;
        const Me = l.get(se).classList.contains("backed");
        Ve(we, te === 0 && !we.kept && !Me && lt.has(se));
      }
  }
  let Rt = 0, le = 0, te = 0, Ae = { top: 0, vh: window.innerHeight };
  function De({ top: x, vh: R }) {
    te < Lo ? (gt(x), Ee(x, R)) : (d || Ee(x, R), clearTimeout(at), at = setTimeout(() => {
      te = 0, gt(), Ee();
    }, No));
  }
  function ct(x, R, j, U, se, we) {
    let Me = l.get(x);
    const We = r[x];
    if (_t.delete(x)) {
      const st = En.get(Me);
      st.w = U, st.h = se, st.deck?.resize(U, se), Me.classList.contains("loaded") || u.push(x);
    }
    if (!Me) {
      const st = lo(p, We);
      Me = Ue(st.length > 0), Me.dataset.index = String(x);
      const nt = En.get(Me).img;
      me(Me, We, st, U, se, we), nt.fetchPriority = we ? "high" : "low", Me.classList.remove("loaded", "missing"), nt.src = Es(We.s), nt.complete && nt.naturalWidth && (En.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Ct = d?.has(We.s) ?? !1;
      Me.classList.toggle("backed", Ct);
      const sn = Qe(We, En.get(Me)) ? Ke.get(We.s) : null;
      sn && !sn.img.isConnected && sn.edge >= ns(Math.max(U, se) * devicePixelRatio) && (En.get(Me).edge = sn.edge, ot(En.get(Me), We.s, sn.img)), Ct || u.push(x), a.fill && a.fill(Me, We), xt(Me), Me.isConnected || n.appendChild(Me), l.set(x, Me);
    }
    En.get(Me).y = j, Me.style.width = U + "px", Me.style.height = se + "px", Me.style.transform = "translate(" + R + "px," + j + "px)";
  }
  function xt(x) {
    En.get(x).deck?.wash(x.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(x) {
    return x.tint === void 0 && (x.tint = x.th ? a.average(x.th) : null), x.tint;
  }
  function Le(x, R) {
    R.th && (R.url === void 0 && (R.url = a.thumbHash(R.th)), R.url && (En.get(x).photo.style.backgroundImage = "url(" + R.url + ")"));
  }
  function ut() {
    oe = 0;
    const x = performance.now() + kb, R = [];
    for (const U of u) {
      const se = l.get(U);
      se && !se.classList.contains("loaded") && R.push(U);
    }
    R.sort((U, se) => Number(lt.has(se)) - Number(lt.has(U)));
    let j = 0;
    for (; j < R.length && performance.now() < x; ) {
      const U = R[j++];
      Le(l.get(U), r[U]);
    }
    u.length = 0;
    for (const U of R.slice(j)) u.push(U);
    u.length && (oe = requestAnimationFrame(ut));
  }
  const mt = /* @__PURE__ */ new Map(), Mt = [];
  let ht = "";
  function J(x, R) {
    const j = o.length ? Xn(o, x - R, x + R * 2) : null, U = j ? j.join() : "";
    if (U !== ht) {
      ht = U;
      for (const [se, we] of mt)
        j && se >= j[0] && se <= j[1] || (mt.delete(se), we.remove(), Mt.push(we));
      for (let se = j?.[0] ?? 0; j && se <= j[1]; se++) {
        if (mt.has(se)) continue;
        const we = o[se], Me = Mt.pop() ?? a.makeHead();
        Me.dataset.head = String(se), xe(Me, we), n.appendChild(Me), mt.set(se, Me);
      }
    }
  }
  function xe(x, R) {
    x.style.width = R.w + "px", x.style.height = R.height + "px", x.style.transform = "translate(" + R.x + "px," + R.top + "px)", a.fillHead(x, R, R.part ? [] : et(R.at));
  }
  function Be() {
    for (const x of mt.values())
      x.remove(), Mt.push(x);
    mt.clear(), o.length = 0, ht = "";
  }
  function et(x) {
    let R = x + 1;
    for (; R < r.length && !fi(r, R, k); ) R++;
    return r.slice(x, R);
  }
  let wt = 0;
  const _t = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let Tt = 0, Ne = 0;
  function pt(x, R, j) {
    cancelAnimationFrame(Tt), Tt = 0;
    const U = j ? 1 / 0 : performance.now() + yb, se = s[x[0]].from, we = s[x[1]].to, Me = [];
    for (const on of l.keys()) (on < se || on >= we) && Me.push(on);
    const We = [];
    for (let on = x[0]; on <= x[1]; on++) We.push(on);
    const st = window.innerHeight, nt = (on) => on.top < R + st && on.top + on.height > R, Ct = (on) => nt(on) ? 0 : on.top < R === ue ? 1 : 2;
    We.sort((on, Fn) => Ct(s[on]) - Ct(s[Fn]) || (ue ? Fn - on : on - Fn)), lt.clear();
    for (const on of We) {
      if (!nt(s[on])) break;
      for (let Fn = s[on].from; Fn < s[on].to; Fn++) lt.add(Fn);
    }
    let sn = !1, _a = 0;
    const ba = !rt(R, st);
    for (const on of We) {
      const Fn = s[on];
      if (!(!_t.size && l.has(Fn.from) && l.has(Fn.to - 1))) {
        if (!(ba && nt(Fn)) && U < 1 / 0 && (sn = _a++ >= bb || performance.now() > U))
          break;
        for (let Xs = Fn.from; Xs < Fn.to && Me.length; Xs++) {
          const Vs = Me.pop();
          Q(Vs, l.get(Vs), !0);
        }
        Nt(Fn, nt(Fn));
      }
    }
    for (const on of c) on.remove();
    for (i.push(...c.splice(0)); Me.length && !(sn ||= performance.now() > U); ) {
      const on = Me.pop();
      Q(on, l.get(on));
    }
    sn && (Tt = requestAnimationFrame(() => Pt())), u.length && !oe && (oe = requestAnimationFrame(ut));
  }
  function Nt(x, R) {
    for (const j of wr(x, r, G, p))
      ct(j.index, j.x, x.top + j.dy, j.w, x.height - j.dy, R);
  }
  function Pt(x = !1) {
    if (!$ || Fe) return;
    const R = window.innerHeight, j = window.scrollY, U = j - n.offsetTop, se = performance.now();
    if (Ae = { top: U, vh: R }, j !== Rt) {
      ue = j > 0 && j < Rt;
      const nt = Math.max(1, se - le);
      te += (Math.abs(j - Rt) / nt - te) * (1 - Math.exp(-nt / Mb)), Rt = ee = j, le = se;
    } else se - le >= No && (te = 0);
    d?.paint({
      rows: s,
      items: r,
      width: G,
      look: p,
      top: U,
      upward: ue,
      vh: R,
      whole: T,
      between: (nt, Ct) => Xn(s, nt, Ct)
    }), Te(U, R), J(U, R);
    const we = rt(U, R), Me = we ? lu : ue ? Hl : iu, We = we ? lu : ue ? iu : Hl, st = Xn(s, U - R * Me, U + R * (1 + We));
    if (st) {
      if (j !== wt && (wt = j, Sn = ue ? Math.max(0, s[st[0]].from - _b) : s[st[0]].from), clearTimeout(Ne), !x && te >= Lo && we) {
        clearTimeout(at), Ne = setTimeout(Pt, No);
        return;
      }
      te && Pe(st, R), pt(st, U, x), ke(st, R), te || Pe(st, R), De(Ae);
    }
  }
  const kt = /* @__PURE__ */ new Map();
  function ke(x, R) {
    if (d || !a.readAhead || te < Lo) return;
    const j = ue ? -1 : 1, U = Math.min(te * Pb, R * zb), se = s[ue ? x[0] : x[1]];
    for (let we = (ue ? x[0] : x[1]) + j; s[we] && !(Math.abs(s[we].top - se.top) > U); we += j)
      for (let Me = s[we].from; Me < s[we].to; Me++) {
        const { s: We } = r[Me];
        if (kt.has(We)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Es(We), kt.set(We, st);
      }
    for (const [we, Me] of kt) {
      if (kt.size <= Ob) break;
      Me.complete || Me.removeAttribute("src"), kt.delete(we);
    }
  }
  let Oe = -1;
  function Ge(x) {
    const R = x - x % ks;
    return r.slice(R, R + ks).flatMap((j) => lo(p, j).map(({ s: U }) => U));
  }
  function Pe(x, R) {
    if (d || !a.readAhead || p === "plain") return;
    const j = ue ? x[0] : x[1];
    if (j === Oe) return;
    Oe = j;
    const U = (nt) => {
      const [Ct, sn] = Xn(s, Ae.top - R * nt, Ae.top + R * (1 + nt)) ?? x;
      return [Math.floor(s[Ct].from / ks), Math.ceil(s[sn].to / ks)];
    }, [se, we] = U(Cb), Me = U(Lb), We = Math.floor(s[j].from / ks), st = [];
    for (let nt = se; nt < we; nt++) {
      const Ct = (nt - We) * (ue ? -1 : 1);
      st.push({ k: nt, away: Ct < 0 ? -Ct * 2 : Ct, close: nt >= Me[0] && nt < Me[1] });
    }
    st.sort((nt, Ct) => nt.away - Ct.away), st.length = Math.min(st.length, Nb), m.ahead(st.map(({ k: nt, close: Ct }) => ({ list: Ge(nt * ks), close: Ct })), te > 0);
  }
  function rt(x, R) {
    const j = d && Xn(s, x, x + R);
    if (!j) return !1;
    const U = s[j[0]].from, se = s[j[1]].to;
    let we = 0;
    for (let Me = U; Me < se; Me++) d.has(r[Me].s) || we++;
    return we <= (se - U) * 0.1;
  }
  function it(x = ye()) {
    return G <= 0 || !$ ? !1 : T - (x + window.innerHeight) < su;
  }
  function tt() {
    return a.readAhead && $ && G > 0 && !Z() && r.length < mb;
  }
  function bt() {
    tt() ? vt(!0) : d ? d.load() : Bt();
  }
  function Bt() {
    for (let x = 0; x < ou; x++) tn();
  }
  let Ft = Promise.resolve();
  function vt(x = !1) {
    return H || Z() || ne || (H = !0, Ft = Zn(x)), Ft;
  }
  function At(x) {
    typeof x.stacks == "number" ? (C = x.stacks, L = typeof x.total == "number" ? x.total : null, E = x.stacked ?? null) : typeof x.total == "number" && (C = x.total);
  }
  function Ht(x, R) {
    P === null && (b = x.parts ?? null), fe(x.photos), P = x.next, F = P === null, At(x), Se(Z()), d?.spoil(), Pt(), d?.load(), ce({ loading: !R, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E });
  }
  async function Ut() {
    const x = q, R = Y;
    let j = !1;
    ce({ loading: !0, exhausted: !1 });
    try {
      const U = await a.fetchPage(null);
      if (x !== q) return;
      const se = [];
      Uo(se, U.photos, 0, G, U.next === null, p, R.order, R.beside, N);
      const we = se.findIndex((We) => We.top > window.innerHeight - n.offsetTop), Me = U.photos.slice(0, se[we < 0 ? se.length - 1 : we]?.to ?? 0);
      if (await kn(Me, R.pictures), x !== q) return;
      _n(R.order, R.beside), Ht(U, !1);
    } catch (U) {
      if (j = !0, x !== q) return;
      _n(R.order, R.beside), ce({ error: String(U) });
    } finally {
      x === q && (H = !1, ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E }), !j && !Z() && it() ? vt() : j || bt());
    }
  }
  function kn(x, R) {
    const j = x.filter(({ s: U }) => !d?.has(U)).map(({ s: U }) => {
      const se = new Image();
      return R.push(se), se.fetchPriority = "high", se.src = Es(U), se.decode().catch(() => {
      });
    });
    return d || j.push(m.ready(x.flatMap((U) => lo(p, U).map(({ s: se }) => se)))), Promise.race([Promise.all(j), new Promise((U) => setTimeout(U, wb))]);
  }
  function _n(x, R) {
    Y = null, Sa(), k = x, A = R;
    for (const [j, U] of Array.from(l)) Q(j, U);
    m.ahead([]), Oe = -1, r.length = 0, w.length = 0, S = 0, b = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, v = 0, T = 0, bn = wa = null, P = null, C = null, L = null, E = null, F = !1, n.style.height = "0px", d?.spoil(), ee = 0, $ && window.scrollTo(0, 0);
  }
  async function Zn(x) {
    const R = q;
    let j = !1;
    ce({ loading: !x, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E });
    try {
      do {
        const U = await a.fetchPage(P);
        if (R !== q) return;
        Ht(U, x);
      } while (!Z() && it());
    } catch (U) {
      j = !0, R === q && ce({ error: String(U) });
    } finally {
      R === q && (H = !1, ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E }), j || bt());
    }
  }
  function In() {
    w.length && (da(), S = Wn(w[0]), fe(w.splice(0)), Se(Z()), d?.spoil(), Pt(), ce({ count: r.length, exhausted: Z() }), it() ? vt() : bt());
  }
  const Jt = /* @__PURE__ */ new Set();
  let Zt = 0, Sn = 0;
  function Ua(x) {
    for (let R = 0; R < r.length; R++) {
      Sn >= r.length && (Sn = 0);
      const j = x(r[Sn]);
      if (j) return j;
      Sn++;
    }
    return null;
  }
  const un = () => Ua(({ s: x }) => Jt.has(x) || d?.has(x) ? null : x);
  function en(x) {
    const R = /* @__PURE__ */ new Set(), j = ({ s: we }) => !R.has(we) && !d.asked(we), U = (we) => j(we) ? we.s : null, se = (we) => lo(p, we).find(j)?.s;
    for (const we of [U, se])
      for (let Me; R.size < x && (Me = Ua(we)); ) R.add(Me);
    return [...R];
  }
  async function tn() {
    if (!a.readAhead || a.sparing || Zt >= ou) return;
    Zt++;
    let x = 0;
    for (let R; $ && !H && x < 3 && (R = un()) !== null; ) {
      Jt.add(R);
      try {
        await (await fetch(Es(R), { priority: "low" })).arrayBuffer(), x = 0;
      } catch {
        x++, Jt.delete(R), await new Promise((j) => setTimeout(j, 1e3));
      }
    }
    Zt--;
  }
  let na = 0;
  function aa() {
    $ && (ee = window.scrollY, !na && (na = requestAnimationFrame(() => {
      na = 0;
      const x = ye();
      Pt(), nn && qe(), it(x) && vt();
    })));
  }
  let bn = null;
  function ca() {
    const x = Xn(s, ye(), ye() + window.innerHeight), R = [];
    if (x)
      for (const j of s.slice(x[0], x[1] + 1))
        for (let U = j.from; U < j.to; U++)
          R.push({ id: r[U].id, at: U, offset: j.top - ye() });
    return R;
  }
  function ar() {
    if (bn?.y === window.scrollY) return [bn.anchor];
    const x = ca(), R = x.filter((j) => j.offset >= n.offsetTop);
    return R.length ? R : x;
  }
  function Gn(x, R = null) {
    Sa(), wa = ge = null;
    const j = R ?? ca(), U = !d && !x && p === y;
    y = p;
    for (const [We, st] of Array.from(l))
      U && !st.classList.contains("backed") ? _t.add(We) : Q(We, st);
    s.length = 0, Be(), u.length = 0, v = 0, T = 0, d?.spoil();
    const se = j.find((We) => We.offset >= n.offsetTop) ?? j[0];
    let we = bn && bn.y === window.scrollY ? bn.anchor : se;
    if (x) {
      x();
      const We = new Map(r.flatMap((nt, Ct) => (nt.m ?? [nt]).map((sn) => [sn.id, Ct]))), st = j.filter((nt) => We.has(nt.id)).map((nt) => ({ ...nt, at: We.get(nt.id), by: Math.abs(We.get(nt.id) - nt.at) }));
      we = st.reduce((nt, Ct) => Ct.by < nt.by ? Ct : nt, st[0]);
    }
    Se(Z());
    const Me = we && s.find((We) => We.to > we.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - we.offset), bn = { anchor: we, y: window.scrollY }) : bn = null, Pt(!0);
    for (const We of _t) Q(We, l.get(We));
    a.laid?.(), it() && vt();
  }
  let Fe = null, wa = null;
  const jr = () => $ && d !== null && rt(ye(), window.innerHeight);
  function Fr(x, R) {
    const j = x.rows.find((U) => U.to > R.at) ?? x.rows[x.rows.length - 1];
    return x.middle = R.at < 0 ? 0 : j.top + j.height / 2, x;
  }
  function kr(x) {
    const R = -rr(x), j = Xn(x.rows, R, R + window.innerHeight) ?? [0, 0], { from: U } = x.rows[j[0]], { to: se } = x.rows[j[1]];
    return (we) => vb(ua(we).rows, U, se);
  }
  function ua(x) {
    let R = Fe.views.get(x);
    if (R) return R;
    R = x === Fe.began ? { rows: s, packed: v } : { rows: [] }, R.packed ??= Uo(R.rows, r, 0, G, Z(), p, k, A, x);
    const j = R.rows[R.rows.length - 1];
    return Object.assign(R, { size: x, items: r, width: G, look: p, whole: j.top + j.height + On }), Fe.views.set(x, Fr(R, Fe.anchor)), R;
  }
  function Br() {
    const x = window.scrollY;
    if (!Fe && wa?.y === x) return wa.anchor;
    if (x <= 0) return { at: -1, y: n.offsetTop };
    const R = (n.offsetTop + window.innerHeight) / 2, [j] = Xn(s, ye() + R, ye() + R), U = (we) => Math.abs(we.x + we.w / 2 - G / 2), { index: se } = wr(s[j], r, G, p).reduce((we, Me) => U(Me) < U(we) ? Me : we);
    return { at: se, y: s[j].top + s[j].height / 2 - ye() };
  }
  function Sr(x) {
    const R = performance.now();
    if (!Fe) {
      const j = Br(), U = n.offsetTop;
      Fe = {
        began: N,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: j,
        size: N,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: R,
        head: U,
        foot: document.documentElement.scrollHeight - U - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Hr)
      }, Fe.a = ua(N), clearTimeout(Ne), clearTimeout(at), cancelAnimationFrame(Tt);
    }
    Fe.dragged = R - Fe.since < uu, Fe.since = R, z = x, N = Os(x);
  }
  const rr = (x) => fb({
    middle: x.middle,
    y: Fe.anchor.y,
    whole: x.whole,
    head: Fe.head,
    foot: Z() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ms(x) {
    const R = Fe.dragged && x - Fe.since < uu;
    let j = R ? z : N;
    if (Fe.b && !R) {
      const { a: { size: U }, b: { size: se } } = Fe;
      if (j > Math.min(U, se) && j < Math.max(U, se)) {
        const we = kr(Fe.a);
        j = au(we(N), we(U), we(se)) < 0.5 ? U : se;
      }
    }
    for (Object.assign(Fe, ub(Fe, j, Math.min(40, x - Fe.then), R), { then: x }); ; ) {
      if (!Fe.b) {
        const { size: se, a: we } = Fe;
        if (se === we.size) return 0;
        const Me = se > we.size ? Math.max(se, j) : Math.min(se, j), We = nu(we.size, Me, R ? kr(we) : null);
        if (We === null) return 0;
        Fe.b = ua(We);
      }
      const U = au(Fe.size, Fe.a.size, Fe.b.size);
      if (U > 0 && U < 1) return U;
      U >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function Hr() {
    const x = performance.now(), R = window.innerHeight, j = window.scrollY;
    if (Math.abs(j - Fe.y) > R) {
      Fe.anchor = Br();
      for (const Ct of Fe.views.values()) Fr(Ct, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else j !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (j - Fe.y) });
    Fe.y = j;
    const U = ms(x), { a: se } = Fe, we = Fe.b ?? se, Me = [se, we].map(rr), We = (Ct) => Ct?.a === se && Ct.b === we && Ct.spans.every(([sn, _a], ba) => -Me[ba] >= sn && R - Me[ba] <= _a);
    We(Fe.near) ? Fe.b && Ur(R) : (Fe.near = We(Fe.ahead) ? Fe.ahead : qr(se, we, R), Fe.ahead = null, sr(Fe.near, R), Ks());
    const { near: st } = Fe, nt = j - Fe.head;
    n.classList.add("zooming"), d.glide(st, Me.map((Ct, sn) => Ct + st.down[sn]), U, { width: G, top: nt, vh: R }), Wa(Me, U, nt), !Fe.b && Fe.size === N && x - Fe.since > Tb ? Yr() : Fe.frame = requestAnimationFrame(Hr);
  }
  function qr(x, R, j) {
    const U = j * 0.4, se = [x, R].map(rr).map((We) => [-We - U, j - We + U]), we = hb(x, R, se[0], se[1]), Me = Wr(R, 1, we);
    return x !== R && Me.push(...Wr(x, 0, we)), { a: x, b: R, near: we, items: r, look: p, down: se.map(([We]) => We), spans: se, signs: Me };
  }
  function sr(x, R) {
    const [{ down: j }, U] = [x, R / 2 + R * 0.4], se = [];
    for (const { index: we, a: Me, b: We } of x.near)
      mi(Math.max(Me.w, Me.h, We.w, We.h) * devicePixelRatio) && se.push({ s: r[we].s, away: Math.abs(We.y + We.h / 2 - j[1] - U) });
    ge = null, d.want(se.sort((we, Me) => we.away - Me.away).map(({ s: we }) => we));
  }
  function Ur(x) {
    if (Fe.ahead) return;
    const { a: R, b: j } = Fe, U = j.size > R.size ? 1 / 0 : 0;
    let se = !1;
    const we = kr(j), Me = nu(j.size, U, (We) => Fe.views.has(We) ? we(We) : se ? U : (se = !0, we(We)));
    Me !== null && !se && (Fe.ahead = qr(j, ua(Me), x));
  }
  function Ks() {
    for (const { el: x } of Fe.signs) x.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: x }) => x));
  }
  function Wr(x, R, j) {
    const U = /* @__PURE__ */ new Map();
    for (const st of j)
      (R ? st.only >= 0 : st.only < 0) && U.set(st.index, st);
    const se = [];
    if (!U.size) return se;
    const we = Math.max(...U.keys()), Me = Math.min(...U.keys()), We = x.rows.filter((st) => st.to > Me && st.from <= we);
    for (const st of We.flatMap((nt) => zl(nt, r, G, p))) {
      const nt = U.get(st.at);
      if (!nt) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), xe(Ct, st);
      const sn = R ? nt.b : nt.a;
      st.part && (Ct.style.width = st.w + "px"), se.push({ el: Ct, box: nt, right: st.x - sn.x, down: st.top - sn.top });
    }
    return se;
  }
  function Wa(x, R, j) {
    for (const { el: U, box: se, right: we, down: Me } of Fe.signs) {
      const We = se.a.top + x[0], st = se.a.x + (se.b.x - se.a.x) * R + we, nt = We + (se.b.top + x[1] - We) * R + Me + j;
      U.style.transform = "translate(" + st.toFixed(2) + "px," + nt.toFixed(2) + "px)", se.only && (U.style.opacity = db(se.only, R).toFixed(3));
    }
  }
  function Sa() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: x } of Fe.signs) x.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: x, anchor: R } = Fe, j = Math.round(Fe.head - rr(x));
    if (Sa(), x.rows !== s) {
      for (const [U, se] of Array.from(l)) Q(U, se);
      Be(), u.length = 0, s.length = 0;
      for (const U of x.rows) {
        s.push(U);
        for (const se of zl(U, r, G, p)) o.push(se);
      }
      v = x.packed, T = x.whole, Se(Z());
    }
    if (bn = null, !$) {
      ee = j;
      return;
    }
    window.scrollY !== j && window.scrollTo(0, j), Rt = ee = window.scrollY, le = performance.now(), te = 0, wa = { anchor: R, y: window.scrollY }, Pt(), a.laid?.(), it() && vt();
  }
  function da() {
    Fe && (Fe.a = ua(N), Yr());
  }
  async function Mr() {
    const x = ++q;
    H = !0, ce({ loading: !0 });
    const R = () => {
      if (!a.readAhead) return r.length;
      const We = Xn(s, ye(), ye() + window.innerHeight * (1 + Hl));
      return We ? s[We[1]].to : 0;
    }, j = [], U = /* @__PURE__ */ new Map(), se = () => {
      if (!ne || window.scrollY <= 0) return j.length >= R();
      const We = ar(), st = We.filter((nt) => U.has(nt.id)).map((nt) => U.get(nt.id));
      return st.length * 2 > We.length && j.length >= Math.max(...st) + 2 * ca().length;
    };
    let we = null, Me = !1;
    try {
      do {
        const st = await a.fetchPage(we);
        if (x !== q) return;
        we === null && (b = st.parts ?? null);
        for (const nt of st.photos) {
          if (ne) for (const Ct of nt.m ?? [nt]) U.set(Ct.id, j.length);
          j.push(nt);
        }
        we = st.next, At(st);
      } while (we !== null && !se());
      const We = ne ? ar() : null;
      ne = !1, H = !1, P = we, F = we === null, Gn(() => {
        r.length = 0, w.length = 0, fe(j);
      }, We);
    } catch (We) {
      Me = !0, x === q && ce({ error: String(We) });
    } finally {
      x === q && (Me && (H = !1), ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: L, stacked: E }), Me || bt());
    }
  }
  function Kr() {
    if (!$) return;
    const x = n.clientWidth;
    x === G || x <= 0 || (G = x, Gn());
  }
  let Gr = !1, nn = null, Na = 0, Qn = null, Ya = !1;
  function ae(x, R) {
    const j = n.getBoundingClientRect();
    return { x: x - j.left, y: R - j.top };
  }
  function ze(x) {
    Qn || (Qn = document.createElement("div"), Qn.className = "marquee", n.appendChild(Qn)), Qn.hidden = !1, Qn.style.width = x.right - x.left + "px", Qn.style.height = x.bottom - x.top + "px", Qn.style.transform = "translate(" + x.left + "px," + x.top + "px)";
  }
  function qe() {
    if (!nn) return;
    const { x, y: R } = ae(nn.cx, nn.cy);
    if (!nn.live) {
      if (Math.abs(x - nn.ax) < cu && Math.abs(R - nn.ay) < cu) return;
      nn.live = !0, a.sweepStart(nn.index === null ? null : r[nn.index], nn.index);
    }
    const j = {
      left: Math.min(nn.ax, x),
      right: Math.max(nn.ax, x),
      top: Math.min(nn.ay, R),
      bottom: Math.max(nn.ay, R)
    };
    ze(j), a.sweepMove(Ol(s, r, G, j, p).map((U) => r[U]));
  }
  function Et(x) {
    if (da(), Ya = !1, !Gr || x.button !== 0 || x.shiftKey) return;
    const { x: R, y: j } = ae(x.clientX, x.clientY), se = Ol(s, r, G, { left: R, top: j, right: R, bottom: j }, p);
    nn = {
      ax: R,
      ay: j,
      cx: x.clientX,
      cy: x.clientY,
      index: se.length ? se[0] : null,
      live: !1
    }, window.addEventListener("pointermove", It), window.addEventListener("pointerup", Xt), window.addEventListener("pointercancel", Xt);
  }
  function It(x) {
    nn && (nn.cx = x.clientX, nn.cy = x.clientY, !Na && (Na = requestAnimationFrame(() => {
      Na = 0, qe();
    })));
  }
  function Xt(x) {
    if (!nn) return;
    window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), cancelAnimationFrame(Na), Na = 0, nn.cx = x.clientX, nn.cy = x.clientY, qe();
    const R = nn.live;
    nn = null, Qn && (Qn.hidden = !0), R && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Et);
  function dn(x) {
    const R = x.target.closest(".tile");
    if (R || !d) return R;
    const { x: j, y: U } = ae(x.clientX, x.clientY), [se] = Ol(s, r, G, { left: j, top: U, right: j, bottom: U }, p);
    return se === void 0 ? null : (Pt(!0), l.get(se) ?? null);
  }
  function Dn(x) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const R = x.target.closest(".day");
    if (R) {
      a.head(o[Number(R.dataset.head)], x);
      return;
    }
    const j = dn(x);
    if (!j || !n.contains(j)) return;
    const U = Number(j.dataset.index), se = r[U];
    se && a.activate && a.activate(se, x, j, U);
  }
  n.addEventListener("click", Dn);
  let or = null;
  const Xr = matchMedia("(prefers-reduced-motion: reduce)");
  function fa(x) {
    const R = En.get(x.target.closest(".tile"));
    for (const U of R?.cards ?? []) U.classList.remove("prompt");
    const j = x.type === "pointerover" && x.pointerType === "mouse" && !Xr.matches ? R?.deck : null;
    j !== or && (or?.open(!1), j?.open(!0), or = j);
  }
  n.addEventListener("pointerover", fa), n.addEventListener("pointerleave", fa);
  const hn = new MutationObserver(m.redraw);
  hn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function xn(x) {
    const R = a.menu && dn(x);
    if (!R) return;
    const j = Number(R.dataset.index);
    r[j] && a.menu(r[j], x, R, j);
  }
  n.addEventListener("contextmenu", xn), window.addEventListener("scroll", aa, { passive: !0 });
  let jn = 0;
  const lr = new ResizeObserver(() => {
    clearTimeout(jn), jn = setTimeout(Kr, 100);
  });
  lr.observe(n);
  const Vr = new IntersectionObserver(
    (x) => {
      $ && x.some((R) => R.isIntersecting) && vt();
    },
    { rootMargin: "0px 0px " + su + "px 0px" }
  );
  Vr.observe(t);
  let Gs = 3, Er = 0;
  function Ma() {
    !a.readAhead || a.sparing || Gs-- <= 0 || (ge = null, d = $_(n, {
      next: (x) => $ ? en(x) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Bt,
      lost: () => {
        d = null, Sa(), Gn(), bt(), Er = setTimeout(() => {
          Ma(), bt();
        }, xb);
      }
    }));
  }
  return G = n.clientWidth, vt(), Ma(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(x = null, R = !1) {
      q++, ne = !1;
      for (const j of Y?.pictures ?? []) j.complete || j.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: x, beside: R, pictures: [] }, H = !0, Ft = Ut();
        return;
      }
      H = !1, _n(x, R), Pt(), vt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(x) {
      const R = typeof x == "number" ? x : null;
      R !== C && (C = R, ve(), ce({ total: C }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [x, R] of mt) a.fillHead(R, o[x], et(o[x].at));
      if (a.fill)
        for (const [x, R] of l)
          a.fill(R, r[x]), xt(R);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(x, R = z, j = k, U = A) {
      Y && (Object.assign(Y, { order: j, beside: U }), [j, U] = [k, A]);
      const se = x === p && j === k && U === A;
      if (!(se && R === z)) {
        if (se && (Fe || jr())) {
          Sr(R);
          return;
        }
        p = x, z = R, N = Os(R), k = j, A = U, G = n.clientWidth, Gn(), bt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(x) {
      x !== $ && ($ = x, da(), clearTimeout(at), x && (window.scrollTo(0, ee), Kr(), Pt(!0), W ? this.refresh() : it() ? vt() : bt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return W = !$, W ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Ft = Mr(), Ft);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ne = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(x) {
      return { item: r[x], tile: l.get(x) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(x) {
      const R = (U) => U.id === x || U.m?.some((se) => se.id === x);
      let j = 0;
      for (; ; ) {
        for (; j < r.length; j++) if (R(r[j])) return j;
        if (w.length) {
          In();
          continue;
        }
        if (F) return -1;
        const U = r.length;
        if (await vt(), r.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(x) {
      Fe && (da(), Pt(!0));
      const R = l.get(x);
      R && (R.classList.add("found"), setTimeout(() => R.classList.remove("found"), Eb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(x) {
      for (da(); x >= v && !Z(); ) {
        const se = v;
        if (await vt(), v === se) break;
      }
      const R = s.find((se) => se.to > x);
      if (!R) return null;
      const j = Math.max(0, (window.innerHeight - R.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + R.top - j)), Pt(!0);
      const U = l.get(x);
      return U ? { item: r[x], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: da,
    unfold: In,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(x) {
      l.get(x)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(x) {
      Gr = x;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(x) {
      const R = q, j = Dr(r, x, k);
      let U = x;
      for (; !fi(r, U, k); ) U--;
      for (; ; ) {
        const se = et(U), we = r.length;
        if (Z() || U + se.length < we - Ui) return { from: U, day: j, items: se };
        if (await vt(), R !== q || r.length === we) return { from: x, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(x, R) {
      return r.slice(Math.min(x, R), Math.max(x, R) + 1);
    },
    destroy() {
      q++, $ = !1, n.removeEventListener("click", Dn), n.removeEventListener("pointerover", fa), n.removeEventListener("pointerleave", fa), hn.disconnect(), m.destroy(), n.removeEventListener("contextmenu", xn), clearTimeout(at), n.removeEventListener("pointerdown", Et), window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), window.removeEventListener("scroll", aa), lr.disconnect(), Vr.disconnect(), clearTimeout(jn), clearTimeout(Ne), clearTimeout(Er), cancelAnimationFrame(Tt), cancelAnimationFrame(oe), Sa(), d?.destroy(), cancelAnimationFrame(Na), Qn?.remove();
    }
  };
}
var Bb = /* @__PURE__ */ M("<small> </small>"), Hb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), qb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function vu(n, t) {
  Dt(t, !0);
  let a = re(t, "key", 3, ""), r = re(t, "grouped", 3, ""), s = re(t, "total", 3, null), o = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), i = re(t, "tall", 3, Ys), c = re(t, "active", 3, !0), u = re(t, "dated", 3, null), d = re(t, "dates", 3, "above"), m = re(t, "excludedDirs", 19, () => []), v = re(t, "selecting", 3, !1), w = re(t, "selectedKeys", 19, () => []), S = re(t, "onActivate", 3, () => {
  }), b = re(t, "onMenu", 3, null), p = re(t, "onDay", 3, () => {
  }), y = re(t, "onOverride", 3, async () => null), k = re(t, "onExcludeFolder", 3, () => {
  }), A = re(t, "onState", 3, () => {
  }), z = re(t, "onSweepStart", 3, () => {
  }), N = re(t, "onSweepMove", 3, () => {
  }), T = re(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(null), E = null, F = "", H = "";
  const G = /* @__PURE__ */ B(() => new Set(w())), q = { null: "exclude", exclude: "include", include: "clear" };
  function oe(J) {
    const xe = J.toLowerCase().startsWith(Bs.toLowerCase()) ? J.slice(Bs.length + 1) : J;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function ce(J) {
    const xe = document.createElement("div");
    xe.className = "tile-path", J.appendChild(xe);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", J.appendChild(Be);
    const et = document.createElement("button");
    et.className = "dirchip", et.type = "button", et.textContent = "Exclude folder", J.appendChild(et);
  }
  function $(J, xe) {
    const Be = J.querySelector(".tile-path");
    Be && (Be.textContent = xe.p ? oe(xe.p) : "");
    const et = J.querySelector(".dirchip");
    if (et) {
      const _t = Od(xe.p ?? ""), lt = _t !== "" && Hi(m(), _t);
      et.hidden = _t === "", et.disabled = lt, et.dataset.state = lt ? "exclude" : "none", et.title = lt ? `Already excluded: ${_t}` : `Exclude everything in ${_t}, subfolders too`;
    }
    const wt = J.querySelector(".chip");
    wt && (wt.dataset.state = xe.o || "none", wt.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", wt.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ee = /* @__PURE__ */ B(() => d() === "off" ? null : u()), ue = /* @__PURE__ */ B(() => d() === "beside"), W = M_();
  let Y = !0, ne = !1;
  function Z() {
    if (Y && e(P).clientWidth > 0) {
      const J = Os(i());
      W.update(E.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), ne, e(ee), e(ue), J), Y = !1;
    }
    return W;
  }
  const fe = (J) => c() ? Z().dayAt(J) : void 0;
  let Se = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function he() {
    Y = !0, e(ee) && requestIdleCallback(() => {
      e(P) && e(ee) && g(Se, Z() && ne ? W.months() : []);
    });
  }
  let ve = null;
  function ye(J) {
    const xe = J.target.closest(".tile");
    if (!xe || J.ctrlKey || J.altKey || J.metaKey) return;
    const Be = Number(xe.dataset.index);
    if (J.key === "Tab" && J.shiftKey) {
      e(L).tabIndex = -1, setTimeout(() => e(L).tabIndex = 0);
      return;
    }
    if (J.key === "Enter" || J.key === " " && v()) {
      J.preventDefault(), J.repeat || S()(E.at(Be).item, xe, Be, J.shiftKey);
      return;
    }
    const et = Z().step(Be, J.key, window.innerHeight - e(P).offsetTop, ve);
    et && (J.preventDefault(), ve = et.goal, et.at !== Be && Ue(et.at));
  }
  async function Ue(J) {
    Q(J), E.at(J).tile || await E.walkTo(J), E.focus(J);
  }
  function Q(J) {
    const { top: xe, height: Be, lead: et } = W.rowOf(J), wt = xe - et, _t = Be + et, lt = v() ? 78 : 14, Tt = wt + _t + e(P).offsetTop + lt - window.innerHeight;
    window.scrollY > wt ? window.scrollTo(0, wt) : window.scrollY < Tt && window.scrollTo(0, Tt);
  }
  function _e() {
    E.finishZoom();
    const J = Z().firstBelow(window.scrollY);
    J >= 0 && Ue(J);
  }
  function ie(J) {
    const xe = J.target.closest(".tile"), Be = xe && E.at(Number(xe.dataset.index)).item;
    if (!Be) return;
    const et = Be.d ? mr(Be.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", Be.n > 1 ? `${et}, stack of ${Be.n}` : et);
  }
  function me() {
    e(L).tabIndex = 0, e(L).addEventListener("focus", _e), e(P).addEventListener("keydown", ye), e(P).addEventListener("pointerdown", () => ve = null), e(P).addEventListener("focusin", ie);
  }
  function Ve(J) {
    const xe = document.createElement("span");
    xe.className = "tick", J.appendChild(xe);
  }
  function $e(J, xe) {
    J.dataset.selected = e(G).has(sl(xe)) ? "on" : "off";
  }
  function Ke() {
    const J = document.createElement("div");
    J.className = "day", J.setAttribute("role", "heading"), J.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, J.append(xe, Be), J;
  }
  function Ce(J, xe, Be, et) {
    const wt = _p(xe, Be);
    J.replaceChildren(...["date", "weekday", "month", "year"].map((_t) => {
      const lt = document.createElement("span");
      return lt.className = _t, lt.textContent = wt[_t], lt;
    })), J.classList.toggle("first", Be), J.classList.toggle("leads", et);
  }
  let Qe = /* @__PURE__ */ V(
    null
    // the next part that is folded away
  ), Ee = /* @__PURE__ */ V(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Je(J, xe) {
    const Be = e(Ee).find((_t) => _t.t === xe), et = document.createElement("strong");
    et.textContent = Be?.title ?? "";
    const wt = document.createElement("span");
    wt.textContent = Be?.about ?? "", J.replaceChildren(et, ` ${Be?.photos.toLocaleString() ?? ""}`, wt), J.title = "";
  }
  function ot(J, { day: xe, month: Be, w: et, beside: wt, leads: _t, part: lt = 0 }, Tt) {
    J.classList.toggle("beside", wt === !0), J.classList.toggle("part", lt > 0);
    const [Ne, pt] = J.children;
    if (Ne.disabled = lt > 0, lt) return Je(Ne, lt);
    wt ? Ce(Ne, xe, Be, _t) : Ne.replaceChildren(...bp(xe, Be, et).flatMap(([ke, Oe], Ge) => {
      const Pe = document.createElement("strong");
      return Pe.textContent = ke, [Ge ? " · " : "", Pe, Oe && " " + Oe];
    }));
    const Nt = xe ? mr(xe) : "No date";
    Ne.title = v() || !xe ? "" : `See only ${Nt}`;
    const Pt = v() ? Tt.filter((ke) => e(G).has(sl(ke))).length : 0, kt = Pt ? Pt === Tt.length ? "all" : "some" : "none";
    pt.dataset.state = kt, pt.title = kt === "all" ? "Deselect the whole day" : "Select the whole day", pt.setAttribute("aria-label", `Select the whole day, ${Nt}`), pt.setAttribute("aria-pressed", kt === "some" ? "mixed" : String(kt === "all"));
  }
  wn(() => (E = Fb(e(P), e(C), {
    fetchPage: (J) => t.fetchPage(J),
    thumbHash: Bi,
    average: Zp,
    readAhead: !o(),
    sparing: pn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ce : Ve,
    fill: o() ? $ : $e,
    look: gn(() => l()),
    tall: gn(() => i()),
    order: gn(() => e(ee)),
    beside: gn(() => e(ue)),
    folded: (J, xe) => {
      g(Qe, J, !0), g(Ee, xe ?? []);
    },
    makeHead: Ke,
    fillHead: ot,
    head: ({ day: J, at: xe, part: Be }, et) => {
      !Be && et.target.closest(".day-all, .day-name") && p()(J, xe);
    },
    laid: he,
    menu: b() ? (J, xe, Be, et) => {
      xe.preventDefault(), b()(J, Be, et, xe.clientX, xe.clientY);
    } : null,
    onState: (J) => {
      ne = J.exhausted ?? ne, he(), A()(J);
    },
    sweepStart: (J, xe) => z()(J, xe),
    sweepMove: (J) => N()(J),
    sweepEnd: () => T()(),
    activate: async (J, xe, Be, et) => {
      if (xe.target.closest(".dirchip")) {
        k()(J);
        return;
      }
      if (!xe.target.closest(".chip")) {
        S()(J, Be, et, xe.shiftKey);
        return;
      }
      const wt = q[J.o ?? "null"];
      J.o = await y()(J, wt), $(Be, J);
    }
  }), F = a(), H = r(), E.setSweeping(v()), E.setActive(c()), o() || me(), () => E?.destroy())), zt(() => {
    E?.setSweeping(v());
  }), zt(() => {
    const J = a(), xe = r(), Be = s(), et = c(), wt = l(), _t = i(), lt = e(ee), Tt = e(ue);
    E && (E.setActive(et), et && (Y = !0, J !== F ? (F = J, g(Se, []), E.setLook(wt, _t), E.reset(lt, Tt)) : (E.setLook(wt, _t, lt, Tt), xe !== H && E.regroup()), H = xe, Be !== null && E.setTotal(Be)));
  });
  function yt() {
    E?.finishZoom();
  }
  function Ie(J) {
    return E?.walkTo(J);
  }
  function Ze() {
    return E?.refresh();
  }
  function ge(J) {
    return E?.at(J);
  }
  function be(J) {
    E?.focus(J);
  }
  async function Te(J) {
    return await E?.indexOf(J) ?? -1;
  }
  function je(J) {
    E?.flash(J);
  }
  function at(J, xe) {
    return E?.itemsBetween(J, xe) ?? [];
  }
  async function gt(J) {
    return await E?.dayAround(J) ?? { from: J, day: null, items: [] };
  }
  let Rt = "";
  zt(() => {
    const J = m().join(`
`);
    !E || J === Rt || (Rt = J, E.refill());
  });
  let le = null, te = !1;
  zt(() => {
    const J = w(), xe = v();
    !E || J === le && xe === te || (le = J, te = xe, E.refill());
  });
  var Ae = {
    finishZoom: yt,
    walkTo: Ie,
    refresh: Ze,
    tileAt: ge,
    focusTile: be,
    indexOf: Te,
    flash: je,
    itemsBetween: at,
    dayAround: gt
  }, De = qb();
  Ot("resize", mn, () => Y = !0);
  var ct = Xe(De);
  {
    var xt = (J) => {
      {
        let xe = /* @__PURE__ */ B(() => !c());
        z_(J, {
          dayAt: fe,
          get months() {
            return e(Se);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    K(ct, (J) => {
      e(ee) && J(xt);
    });
  }
  var He = h(ct, 2);
  Kn(He, (J) => g(L, J), () => e(L));
  var Le = h(He, 2);
  let ut;
  var mt = f(Le);
  Kn(mt, (J) => g(C, J), () => e(C)), Kn(Le, (J) => g(P, J), () => e(P));
  var Mt = h(Le, 2);
  {
    var ht = (J) => {
      const xe = /* @__PURE__ */ B(() => e(Ee).find((kt) => kt.t === e(Qe))), Be = /* @__PURE__ */ B(() => e(Ee).filter((kt) => kt.t > e(Qe)));
      var et = Hb(), wt = f(et), _t = f(wt), lt = h(_t), Tt = f(lt), Ne = h(wt, 2), pt = f(Ne), Nt = h(Ne, 2);
      {
        var Pt = (kt) => {
          var ke = Bb(), Oe = f(ke);
          D((Ge) => I(Oe, `Then ${Ge ?? ""}`), [
            () => e(Be).map((Ge) => `${Ge.photos.toLocaleString()} ${Ge.title.toLowerCase()}`).join(", ")
          ]), _(kt, ke);
        };
        K(Nt, (kt) => {
          e(Be).length && kt(Pt);
        });
      }
      D(
        (kt, ke) => {
          I(_t, `Show ${kt ?? ""} more: `), I(Tt, ke), I(pt, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), X("click", wt, () => E.unfold()), _(J, et);
    };
    K(Mt, (J) => {
      e(Qe) !== null && c() && J(ht);
    });
  }
  return D(() => {
    pe(He, "hidden", !c()), ut = Ye(Le, 1, "canvas", null, ut, { selecting: v() }), pe(Le, "hidden", !c());
  }), _(n, De), jt(Ae);
}
qt(["click"]);
const ff = "photos.stack", pu = { on: !0, level: null };
function Ub(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...pu };
  }
  return t === null || typeof t != "object" ? { ...pu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Wb() {
  return Ub(localStorage.getItem(ff));
}
function gu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(ff, JSON.stringify(a)), a;
}
function Yb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function ql(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Kb = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Gb = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), Xb = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Vb = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Jb = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Zb = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Qb = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), $b = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), ey = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function ty(n, t) {
  Dt(t, !0);
  let a = re(t, "rows", 19, () => []), r = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function c(S) {
    const b = t.screen.id === 0 && r().find((p) => p.predicate === S.key)?.term;
    return b ? tl(b) : t.screen.label ? t.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ B(() => new Map(a().map((S) => [
    S.key,
    t.screen.rule === !1 ? null : Cd(r(), t.screen.toRule(S, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var m = ea(), v = Xe(m);
  {
    var w = (S) => {
      var b = ey(), p = f(b), y = f(p), k = f(y);
      {
        var A = (L) => {
          var E = Kb();
          _(L, E);
        };
        K(k, (L) => {
          e(i) && L(A);
        });
      }
      var z = h(k), N = f(z), T = h(z, 3);
      {
        var P = (L) => {
          var E = Gb(), F = f(E);
          D(() => I(F, t.screen.heading[1])), _(L, E);
        };
        K(T, (L) => {
          t.screen.heading[1] && L(P);
        });
      }
      var C = h(p);
      St(C, 21, a, ja, (L, E, F) => {
        const H = /* @__PURE__ */ B(() => e(u).get(e(E).key));
        var G = $b();
        let q;
        var oe = f(G);
        {
          var ce = (Q) => {
            const _e = /* @__PURE__ */ B(() => l().has(e(E).key));
            var ie = Vb(), me = f(ie);
            let Ve;
            var $e = f(me);
            {
              var Ke = (Ce) => {
                var Qe = Xb();
                _(Ce, Qe);
              };
              K($e, (Ce) => {
                e(_e) && Ce(Ke);
              });
            }
            D(
              (Ce) => {
                Ve = Ye(me, 1, "check svelte-1v3p82v", null, Ve, { on: e(_e) }), pe(me, "aria-checked", e(_e)), pe(me, "aria-label", `Tick ${Ce ?? ""}`);
              },
              [() => c(e(E))]
            ), X("click", me, (Ce) => {
              Ce.stopPropagation(), t.oncheck(e(E), F, Ce.shiftKey);
            }), _(Q, ie);
          };
          K(oe, (Q) => {
            e(i) && Q(ce);
          });
        }
        var $ = h(oe), ee = f($), ue = f(ee);
        {
          var W = (Q) => {
            var _e = Jb(), ie = f(_e);
            D(() => {
              pe(_e, "aria-label", d[e(H)]), pe(ie, "d", e(H) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _(Q, _e);
          };
          K(ue, (Q) => {
            e(H) && Q(W);
          });
        }
        var Y = h(ee, 2);
        {
          var ne = (Q) => {
            var _e = Zb(), ie = f(_e);
            D(
              (me) => {
                pe(_e, "aria-pressed", o() === e(E).key), I(ie, me);
              },
              [() => c(e(E))]
            ), _(Q, _e);
          }, Z = (Q) => {
            var _e = fn();
            D((ie) => I(_e, ie), [() => c(e(E))]), _(Q, _e);
          };
          K(Y, (Q) => {
            t.screen.sheet !== !1 ? Q(ne) : Q(Z, -1);
          });
        }
        var fe = h($), Se = f(fe), he = h(fe), ve = f(he), ye = h(he);
        {
          var Ue = (Q) => {
            var _e = Qb(), ie = f(_e);
            D(() => I(ie, e(E).detail ?? "")), _(Q, _e);
          };
          K(ye, (Q) => {
            t.screen.heading[1] && Q(Ue);
          });
        }
        D(
          (Q, _e) => {
            q = Ye(G, 1, "svelte-1v3p82v", null, q, {
              picked: o() === e(E).key,
              clickable: t.screen.sheet !== !1
            }), Ye(ee, 1, `mark ${e(H) ?? "" ?? ""}`, "svelte-1v3p82v"), pe(ee, "title", d[e(H)] ?? ""), I(Se, Q), I(ve, _e);
          },
          [() => ft(e(E).paths), () => ta(e(E).bytes)]
        ), X("click", G, () => t.onpick(e(E))), _(L, G);
      }), D(() => I(N, t.screen.heading[0] ?? "")), _(S, b);
    };
    K(v, (S) => {
      a().length && S(w);
    });
  }
  _(n, m), jt();
}
qt(["click"]);
var ny = /* @__PURE__ */ Jn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), ay = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), ry = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), sy = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function mu(n, t) {
  Dt(t, !0);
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
  var u = sy();
  let d;
  var m = f(u);
  {
    var v = (A) => {
      var z = ny();
      _(A, z);
    };
    K(m, (A) => {
      a() && A(v);
    });
  }
  var w = h(m, 2), S = f(w), b = h(w, 2);
  {
    var p = (A) => {
      var z = ay(), N = f(z);
      D(() => I(N, r().label)), X("click", z, () => {
        r().run(), s()();
      }), _(A, z);
    };
    K(b, (A) => {
      r() && A(p);
    });
  }
  var y = h(b, 2);
  {
    var k = (A) => {
      var z = ry();
      X("click", z, () => s()()), _(A, z);
    };
    K(y, (A) => {
      a() && A(k);
    });
  }
  Rn(u, (A) => Pn?.(A)), D(() => {
    d = Ye(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), I(S, t.text);
  }), Ot("pointerenter", u, i), Ot("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), ka(1, u, () => Fs, () => ({ duration: 180 })), ka(2, u, () => Fs, () => ({ duration: 120 })), _(n, u), jt();
}
qt(["focusin", "focusout", "click"]);
var oy = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), ly = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), iy = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), cy = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), uy = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), dy = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), fy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), hy = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), vy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), py = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), gy = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function my(n, t) {
  Dt(t, !0);
  let a = re(t, "version", 3, 0), r = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ V(Wt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(Wt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(Wt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(Wt(/* @__PURE__ */ new Set()));
  async function d(y) {
    g(c, new Set(e(c)).add(y), !0);
    const k = await t.onload(y), A = new Map(e(l)), z = new Set(e(u));
    k ? (A.set(y, k), z.delete(y)) : z.add(y), g(l, A, !0), g(u, z, !0), g(c, new Set([...e(c)].filter((N) => N !== y)), !0);
  }
  function m(y) {
    if (e(i).has(y)) {
      g(i, new Set([...e(i)].filter((k) => k !== y)), !0);
      return;
    }
    g(i, new Set(e(i)).add(y), !0), e(l).has(y) || d(y);
  }
  let v = -1;
  zt(() => {
    const y = a();
    if (y !== v) {
      v = y, e(i).has(t.root) || g(i, new Set(e(i)).add(t.root), !0);
      for (const k of e(i)) d(k);
    }
  });
  const w = /* @__PURE__ */ B(() => {
    const y = [], k = (T, P, C, L, E, F) => {
      const H = e(l).get(T), G = e(i).has(T);
      if (y.push({
        key: T,
        name: P,
        depth: C,
        paths: L,
        bytes: E,
        deeper: F,
        expanded: G,
        here: H?.here ?? null,
        truncated: !!H?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Hi(r(), T)
      }), !(!G || !H))
        for (const q of H.children)
          k(q.path, q.name, C + 1, q.paths, q.bytes, q.deeper);
    }, A = e(l).get(t.root), z = A ? A.children.reduce((T, P) => T + P.paths, 0) + A.here.paths : 0, N = A ? A.children.reduce((T, P) => T + P.bytes, 0) + A.here.bytes : 0;
    return k(t.root, t.root, 0, z, N, !0), y;
  }), S = 8;
  var b = gy(), p = h(f(b), 2);
  St(p, 17, () => e(w), (y) => y.key, (y, k) => {
    var A = py(), z = Xe(A);
    let N;
    var T = f(z);
    let P;
    var C = h(T, 2);
    {
      var L = (he) => {
        var ve = ly(), ye = f(ve);
        {
          var Ue = (_e) => {
            var ie = fn("…");
            _(_e, ie);
          }, Q = (_e) => {
            var ie = oy(), me = f(ie);
            D(() => pe(me, "d", e(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(_e, ie);
          };
          K(ye, (_e) => {
            e(k).loading ? _e(Ue) : _e(Q, -1);
          });
        }
        D(() => {
          pe(ve, "aria-expanded", e(k).expanded), pe(ve, "aria-label", `${e(k).expanded ? "Close" : "Open"} ${e(k).name ?? ""}`), pe(ve, "title", e(k).expanded ? "Close" : "Open");
        }), X("click", ve, () => m(e(k).key)), _(he, ve);
      }, E = (he) => {
        var ve = iy();
        _(he, ve);
      };
      K(C, (he) => {
        e(k).deeper ? he(L) : he(E, -1);
      });
    }
    var F = h(C, 2);
    {
      var H = (he) => {
        var ve = cy(), ye = f(ve);
        D(() => I(ye, e(k).key)), _(he, ve);
      }, G = (he) => {
        var ve = uy(), ye = f(ve);
        D(() => {
          pe(ve, "title", `Show the kept files in ${e(k).key ?? ""}`), I(ye, e(k).name);
        }), X("click", ve, () => t.onpick(e(k))), _(he, ve);
      };
      K(F, (he) => {
        e(k).depth === 0 ? he(H) : he(G, -1);
      });
    }
    var q = h(F, 2), oe = f(q), ce = h(q, 2), $ = f(ce), ee = h(ce, 2), ue = f(ee);
    {
      var W = (he) => {
        var ve = dy();
        D(() => {
          ve.disabled = o() || e(k).excluded, pe(ve, "aria-label", `Exclude ${e(k).name ?? ""}`), pe(ve, "title", e(k).excluded ? "Already excluded" : `Exclude everything in ${e(k).key}, subfolders included. Saved at once.`);
        }), X("click", ve, () => t.onexclude(e(k))), _(he, ve);
      };
      K(ue, (he) => {
        e(k).depth > 0 && he(W);
      });
    }
    var Y = h(z, 2);
    {
      var ne = (he) => {
        var ve = fy();
        let ye;
        D((Ue) => ye = Vt(ve, "", ye, Ue), [
          () => ({
            "padding-left": `${Math.min(e(k).depth, S) * 11 + 24}px`
          })
        ]), _(he, ve);
      }, Z = (he) => {
        var ve = hy();
        let ye;
        var Ue = f(ve);
        D(
          (Q, _e, ie) => {
            ye = Vt(ve, "", ye, Q), I(Ue, `${_e ?? ""} files directly inside · ${ie ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(k).depth, S) * 11 + 24}px`
            }),
            () => ft(e(k).here.paths),
            () => ta(e(k).here.bytes)
          ]
        ), _(he, ve);
      };
      K(Y, (he) => {
        e(k).expanded && e(k).failed ? he(ne) : e(k).expanded && e(k).here && e(k).here.paths > 0 && he(Z, 1);
      });
    }
    var fe = h(Y, 2);
    {
      var Se = (he) => {
        var ve = vy();
        let ye;
        D((Ue) => ye = Vt(ve, "", ye, Ue), [
          () => ({
            "padding-left": `${Math.min(e(k).depth, S) * 11 + 24}px`
          })
        ]), _(he, ve);
      };
      K(fe, (he) => {
        e(k).truncated && he(Se);
      });
    }
    D(
      (he, ve, ye) => {
        N = Ye(z, 1, "row svelte-pucy57", null, N, {
          picked: s() === e(k).key,
          gone: e(k).excluded
        }), P = Vt(T, "", P, he), I(oe, ve), I($, ye);
      },
      [
        () => ({ width: `${Math.min(e(k).depth, S) * 11}px` }),
        () => ft(e(k).paths),
        () => ta(e(k).bytes)
      ]
    ), _(y, A);
  }), _(n, b), jt();
}
qt(["click"]);
var wy = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), _y = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), by = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), yy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), xy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), ky = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Sy = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), My = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Ey(n, t) {
  Dt(t, !0);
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
  let i = /* @__PURE__ */ V(Wt(fv())), c = /* @__PURE__ */ V(!0), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(Wt(Oi())), m = /* @__PURE__ */ V(Wt(window.innerWidth));
  const v = (H) => e(d) === "light" ? H.light : H.dark, w = (H) => H in ts ? ts : pr, S = (H) => `rgba(${H.r}, ${H.g}, ${H.b}, ${H.a})`, b = /* @__PURE__ */ B(() => JSON.stringify(e(i), null, 2));
  wn(() => {
    const H = localStorage.getItem(a);
    if (H)
      try {
        g(i, El(JSON.parse(H)), !0);
        return;
      } catch {
      }
    zi();
  });
  function p(H) {
    g(i, El({ ...e(i), ...H }), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(u, !1);
  }
  function y(H) {
    g(i, El(H), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(u, !1);
  }
  function k(H) {
    p({ [H]: w(H)[H] });
  }
  function A() {
    g(d, Ci(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), g(u, !0);
  }
  var N = My();
  let T;
  var P = f(N), C = h(f(P), 4), L = f(C), E = h(P, 2);
  {
    var F = (H) => {
      var G = Sy();
      {
        const Ve = (Ke, Ce = $t, Qe = $t, Ee = $t) => {
          var Je = wy();
          let ot;
          D(() => {
            ot = Ye(Je, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Qe() }), pe(Je, "aria-label", `Reset ${Ce() ?? ""}`);
          }), X("click", Je, function(...yt) {
            Ee()?.apply(this, yt);
          }), _(Ke, Je);
        };
        var q = h(f(G), 2);
        St(q, 17, () => r, ja, (Ke, Ce) => {
          var Qe = by(), Ee = f(Qe), Je = f(Ee), ot = h(Ee, 2), yt = f(ot), Ie = h(ot, 2);
          St(Ie, 17, () => e(Ce).rows, ja, (Ze, ge) => {
            var be = /* @__PURE__ */ B(() => cs(e(ge), 5));
            let Te = () => e(be)[0], je = () => e(be)[1], at = () => e(be)[2], gt = () => e(be)[3], Rt = () => e(be)[4];
            const le = /* @__PURE__ */ B(() => e(i)[Te()] !== w(Te())[Te()]), te = /* @__PURE__ */ B(() => typeof gt() == "function" ? gt()(e(m)) : gt());
            var Ae = _y();
            let De;
            var ct = f(Ae), xt = f(ct), He = h(ct, 2), Le = h(He, 2), ut = h(Le, 2);
            Ve(ut, je, () => e(le), () => () => k(Te())), D(() => {
              De = Ye(Ae, 1, "row svelte-1hh0fwb", null, De, { moved: e(le) }), I(xt, je()), pe(He, "min", at()), pe(He, "max", e(te)), pe(He, "step", Rt()), pe(He, "aria-label", je()), vr(He, e(i)[Te()]), pe(Le, "min", at()), pe(Le, "max", e(te)), pe(Le, "step", Rt()), pe(Le, "aria-label", `${je() ?? ""} value`), vr(Le, e(i)[Te()]);
            }), X("input", He, (mt) => p({ [Te()]: Number(mt.currentTarget.value) })), X("input", Le, (mt) => p({ [Te()]: Number(mt.currentTarget.value) })), _(Ze, Ae);
          }), D(() => {
            I(Je, e(Ce).title), I(yt, e(Ce).note);
          }), _(Ke, Qe);
        });
        var oe = h(q, 2), ce = f(oe), $ = h(oe, 2), ee = f($), ue = h($, 2);
        St(ue, 17, () => dv, ja, (Ke, Ce) => {
          const Qe = /* @__PURE__ */ B(() => v(e(Ce))), Ee = /* @__PURE__ */ B(() => e(i)[e(Qe)]), Je = /* @__PURE__ */ B(() => e(Ce).base[e(Qe)]);
          var ot = xy(), yt = f(ot), Ie = f(yt), Ze = h(Ie), ge = f(Ze), be = h(yt, 2), Te = f(be), je = h(be, 2);
          St(je, 17, () => o, ja, (le, te) => {
            var Ae = /* @__PURE__ */ B(() => cs(e(te), 3));
            let De = () => e(Ae)[0], ct = () => e(Ae)[1], xt = () => e(Ae)[2];
            const He = /* @__PURE__ */ B(() => e(Ee)[De()] !== e(Je)[De()]);
            var Le = yy();
            let ut;
            var mt = f(Le), Mt = f(mt), ht = h(mt, 2), J = h(ht, 2), xe = h(J, 2);
            Ve(xe, ct, () => e(He), () => () => p({
              [e(Qe)]: { ...e(Ee), [De()]: e(Je)[De()] }
            })), D(() => {
              ut = Ye(Le, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), I(Mt, ct()), pe(ht, "max", xt()), pe(ht, "step", xt() === 1 ? 0.01 : 1), pe(ht, "aria-label", `${e(d) ?? ""} ${s[e(Ce).dark].title ?? ""} ${ct() ?? ""}`), vr(ht, e(Ee)[De()]), pe(J, "max", xt()), pe(J, "step", xt() === 1 ? 0.01 : 1), pe(J, "aria-label", `${e(d) ?? ""} ${s[e(Ce).dark].title ?? ""} ${ct() ?? ""} value`), vr(J, e(Ee)[De()]);
            }), X("input", ht, (Be) => p({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(Be.currentTarget.value)
              }
            })), X("input", J, (Be) => p({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(Be.currentTarget.value)
              }
            })), _(le, Le);
          });
          var at = h(je, 2);
          let gt;
          var Rt = f(at);
          D(
            (le, te) => {
              I(Ie, `${s[e(Ce).dark].title ?? ""} `), I(ge, e(d)), I(Te, s[e(Ce).dark].note), gt = Vt(at, "", gt, le), I(Rt, te);
            },
            [
              () => ({ background: S(e(Ee)) }),
              () => S(e(Ee))
            ]
          ), _(Ke, ot);
        });
        var W = h(ue, 2), Y = h(f(W), 4);
        let $e;
        var ne = f(Y), Z = f(ne), fe = h(ne, 2);
        Ve(fe, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => k("blurEdge"));
        var Se = h(W, 2), he = h(f(Se), 4);
        St(he, 21, () => l, ja, (Ke, Ce) => {
          var Qe = /* @__PURE__ */ B(() => cs(e(Ce), 2));
          let Ee = () => e(Qe)[0], Je = () => e(Qe)[1];
          var ot = ky(), yt = f(ot), Ie = f(yt), Ze = h(yt);
          D(() => {
            I(Ie, Ee()), I(Ze, ` — ${Je() ?? ""}`);
          }), _(Ke, ot);
        });
        var ve = h(Se, 2), ye = h(f(ve), 4), Ue = f(ye), Q = h(Ue, 2), _e = h(Q, 2), ie = f(_e), me = h(ye, 2);
        D(() => {
          I(ce, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), I(ee, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), $e = Ye(Y, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: e(i).blurEdge !== ts.blurEdge }), nv(Z, e(i).blurEdge), I(ie, e(u) ? "Copied" : "Copy"), vr(me, e(b));
        }), X("click", $, A), X("change", Z, (Ke) => p({ blurEdge: Ke.currentTarget.checked })), X("click", Ue, () => y(pr)), X("click", Q, () => y(ts)), X("click", _e, z);
      }
      _(H, G);
    };
    K(E, (H) => {
      e(c) && H(F);
    });
  }
  D(() => {
    T = Ye(N, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), pe(C, "title", e(c) ? "Fold away" : "Open"), I(L, e(c) ? "–" : "+");
  }), md("innerWidth", (H) => g(m, H, !0)), X("click", C, () => g(c, !e(c))), _(n, N), jt();
}
qt(["click", "input", "change"]);
function Ul(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Ty(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Ay(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Ry = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Py = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), zy = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Oy = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Cy = /* @__PURE__ */ M("<h2> </h2>"), Ly = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Ny = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Iy = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Dy = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), jy = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Fy = /* @__PURE__ */ M("<!> <!> <!>", 1), By = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Hy = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), qy = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Uy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Wy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Yy = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), Ky = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Gy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Xy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Vy = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Jy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Zy = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Qy = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function $y(n, t) {
  Dt(t, !0);
  const a = location.pathname === "/tune", r = new Qg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ B(() => r.current ? P0 : jm);
  let o = /* @__PURE__ */ V("grid"), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ V(Wt([])), u = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(Wt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ V(null), w = /* @__PURE__ */ V(null), S = /* @__PURE__ */ V(null), b = /* @__PURE__ */ V(null), p = /* @__PURE__ */ V(null), y = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V(!1), A = /* @__PURE__ */ V(!1), z = /* @__PURE__ */ V(!1), N = /* @__PURE__ */ V(Wt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ V(null), P = /* @__PURE__ */ V(null), C = /* @__PURE__ */ V(null), L = /* @__PURE__ */ V(0);
  function E() {
    const O = new URLSearchParams(location.search).get("person");
    return !O || !/^[1-9][0-9]*$/.test(O) ? {} : (history.replaceState(null, "", location.pathname), { person: [O] });
  }
  let F = /* @__PURE__ */ V(null), H = /* @__PURE__ */ V(Wt(E())), G = /* @__PURE__ */ V("newest");
  const q = /* @__PURE__ */ B(() => e(G) === "newest" || e(G) === "oldest");
  let oe = /* @__PURE__ */ V(Wt(
    b1()
    // how much each style counts in Best photos, remembered too
  ));
  const ce = /* @__PURE__ */ B(() => e(F)?.mix?.sorts.includes(e(G)) ? e(F).mix.groups : null);
  let $ = /* @__PURE__ */ V(Wt(
    yp()
    // "above" their days, "beside" them, or "off"
  )), ee = /* @__PURE__ */ V(Wt(Wb())), ue = /* @__PURE__ */ V(Wt(
    lm()
    // how large the photographs are drawn, remembered too
  )), W = /* @__PURE__ */ V(null), Y = /* @__PURE__ */ V(null), ne = /* @__PURE__ */ V(null), Z = /* @__PURE__ */ V(null), fe = /* @__PURE__ */ V(Wt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ B(() => e(ne) ? e(Z) : e(Y)), he = /* @__PURE__ */ B(() => e(ne) ? e(fe) : e(N)), ve = /* @__PURE__ */ B(() => e(o) === "grid" && !e(ne) && e(N).total === null ? e(P) : null);
  let ye = /* @__PURE__ */ V(null), Ue = /* @__PURE__ */ V(!1), Q = /* @__PURE__ */ V(Wt([])), _e = /* @__PURE__ */ V(null), ie = null;
  const me = /* @__PURE__ */ B(() => Ac[e(l)]), Ve = /* @__PURE__ */ B(() => e(me).table !== !1), $e = /* @__PURE__ */ B(() => e(Ve) || e(me).tree === !0), Ke = /* @__PURE__ */ B(() => e(me).sheet !== !1 && (e(d) !== null || !e($e))), Ce = /* @__PURE__ */ B(() => ({
    sort: e(G),
    ...e(ce) && { mix: Oc(zc(e(oe), e(ce))) },
    ...Object.fromEntries(Object.entries(e(H)).filter(([, O]) => O.length > 0))
  })), Qe = /* @__PURE__ */ B(() => ({ ...e(Ce), ...ql(e(ee)) })), Ee = /* @__PURE__ */ B(() => e(H).kind?.length ? { kind: e(H).kind } : {}), Je = /* @__PURE__ */ B(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Ee) })), ot = /* @__PURE__ */ B(() => ({ ...e(Je), ...ql(e(ee)) })), yt = /* @__PURE__ */ B(() => e(ee).on ? "deck" : "plain"), Ie = /* @__PURE__ */ B(() => e(Q).map((O) => O.key)), Ze = /* @__PURE__ */ B(() => x_(e(Q))), ge = /* @__PURE__ */ B(() => cf(e(ee)));
  zt(() => {
    e(ge), gn(() => {
      g(Q, [], !0), e(
        C
        // it would bring back stacks that are gone
      )?.undo && g(C, null);
    });
  }), zt(() => {
    e(Qe), gn(() => {
      g(_e, null);
    });
  });
  const be = (O) => e(o) === "grid" ? `grid:${JSON.stringify(O)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Te = /* @__PURE__ */ B(() => be(e(Ce))), je = /* @__PURE__ */ B(() => be(e(Qe))), at = /* @__PURE__ */ B(() => e(me).rule === !1 || e(m).size === 0 ? [] : e(c).filter((O) => e(m).has(O.key)).map((O) => e(me).toRule(O, e(i))).filter((O) => O && Cd(e(w)?.rules ?? [], O) !== "exclude")), gt = /* @__PURE__ */ B(() => (e(w)?.rules ?? []).filter((O) => O.decision === "exclude" && O.term?.column === "dir_under").map((O) => String(O.term.value).replace(/[\\/]+$/, "").toLowerCase())), Rt = Wv();
  function le(O, de = null) {
    const { text: Re, again: dt, soon: Lt } = V0(O, pn);
    if (pn && de && dt && e(o) === "grid" && !e(ne) && e(N).total === null) {
      const an = String(O).includes("/api/") ? "Your photos did not load" : Re;
      g(
        P,
        {
          text: an,
          soon: Lt,
          retries: new Set(e(P)?.retries).add(de)
        },
        !0
      );
      return;
    }
    const cn = new Set(e(T)?.retries);
    de && dt && cn.add(de), g(T, { text: Re, retries: cn }, !0);
  }
  function te() {
    const { retries: O } = e(T);
    g(T, null);
    for (const de of O) de();
  }
  function Ae() {
    for (const O of e(P).retries) O();
  }
  zt(() => {
    if (!e(ve)?.soon) return;
    const O = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(O);
  });
  async function De(O, de = null) {
    try {
      return e(T)?.retries.size || g(T, null), await O();
    } catch (Re) {
      return le(Re, de), null;
    }
  }
  function ct(O, { undo: de = null } = {}) {
    g(C, { text: O, undo: de }, !0);
  }
  const xt = () => e(Se)?.refresh();
  async function He(O) {
    const de = await O;
    return e(T)?.retries.has(xt) && g(T, null), de;
  }
  function Le({ error: O, ...de }) {
    return O && le(O, xt), de;
  }
  const ut = Sd(
    () => {
      g(k, !0), De(async () => {
        const O = e(d), de = O?.at === "end" || O?.at === void 0 ? void 0 : 0, { stale: Re, value: dt } = await Rt(() => Yt.counts(O, de));
        Re || (g(w, dt, !0), g(S, O, !0));
      }).finally(() => {
        g(k, !1);
      });
    },
    220
  );
  async function mt() {
    g(b, "loading");
    const O = await De(() => Yt.files());
    g(b, O, !0), g(y, !1), g(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Mt(O = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      g(c, [], !0);
      return;
    }
    g(z, !0);
    const de = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    O && (de.live = "1");
    const Re = await De(() => Yt.screen(e(me).name, de));
    g(c, Re?.rows ?? [], !0), g(z, !1);
  }
  let ht = !1;
  zt(() => {
    e(l), e(o), gn(() => {
      g(u, null), g(d, null), g(i, null), wt(), e(o) === "triage" && (Mt(), ut.now(), ht || (ht = !0, mt()));
    });
  }), zt(() => {
    e(i), gn(() => {
      e(o) === "triage" && (wt(), Mt());
    });
  });
  async function J() {
    await De(
      async () => {
        g(F, await Yt.facets(), !0);
      },
      J
    );
  }
  wn(J), zt(() => {
    if (!e(F)) return;
    const O = e(F).stacking?.levels ?? [];
    gn(() => {
      const de = Yb(e(ee), O);
      de !== e(ee) && g(ee, gu(de), !0);
    });
  });
  function xe(O, de) {
    g(H, { ...e(H), [O]: de }, !0);
  }
  function Be(O) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        g(u, O.key, !0), g(
          d,
          {
            ...e(me).toRule(O, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), g(i, O.key, !0), ut();
        return;
      }
      g(u, O.key, !0), g(
        d,
        {
          ...e(me).toRule(O, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function et(O, de, Re) {
    const dt = new Set(e(m)), Lt = !dt.has(O.key), cn = Re && e(v) !== null ? e(c).findIndex((ln) => ln.key === e(v)) : -1, [an, rn] = cn < 0 ? [de, de] : cn < de ? [cn, de] : [de, cn];
    for (let ln = an; ln <= rn; ln++)
      Lt ? dt.add(e(c)[ln].key) : dt.delete(e(c)[ln].key);
    g(m, dt, !0), g(v, O.key, !0);
  }
  function wt() {
    g(m, /* @__PURE__ */ new Set(), !0), g(v, null);
  }
  function _t(O) {
    g(d, O, !0), g(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(O = !1) {
    g(d, null), g(u, null), O && g(i, null), ut.now();
  }
  async function Tt() {
    g(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Mi(L), await Mt(), ut.now();
  }
  async function Ne() {
    if (!e(d)) return;
    g(A, !0);
    const O = e(d).at === "end" ? void 0 : 0, de = await De(() => Yt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      O
    ));
    g(A, !1), de && (g(d, null), g(u, null), await Tt());
  }
  async function pt() {
    const O = e(at);
    if (!O.length) {
      wt();
      return;
    }
    g(A, !0);
    for (const de of O)
      if (!await De(() => Yt.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    g(A, !1), wt(), g(d, null), g(u, null), await Tt();
  }
  async function Nt(O) {
    if (!O || Hi(e(gt), O)) return;
    g(A, !0);
    const de = await De(() => Yt.addRule({
      column: "dir_under",
      op: "=",
      value: O,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    g(A, !1), de && await Tt();
  }
  const Pt = (O) => Nt(Od(O.p ?? "")), kt = (O) => Nt(O.key);
  async function ke(O) {
    g(A, !0), await De(() => Yt.deleteRule(O.id)), g(A, !1), await Tt();
  }
  async function Oe(O, de) {
    g(A, !0), await De(() => Yt.moveRule(O.id, de)), g(A, !1), await Tt();
  }
  async function Ge() {
    await De(async () => {
      g(F, await Yt.facets(), !0);
    });
  }
  async function Pe(O, de) {
    const Re = await De(() => Yt.override(O.s, de));
    return Re ? (g(y, !0), ut(), Re.decision) : O.o ?? null;
  }
  let rt = /* @__PURE__ */ V(null);
  const it = 15e3;
  let tt = !1;
  const bt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Bt = pn && Y0() && (bt || navigator.serviceWorker.controller) ? K0({
    onState: (O) => g(rt, O, !0),
    onSaid: vt,
    views: Ft
  }) : null;
  function Ft() {
    const O = ql(e(ee)), de = (Re) => ({
      sort: Re,
      ...e(F)?.mix?.sorts.includes(Re) && { mix: Oc(zc(e(oe), e(F).mix.groups)) }
    });
    return [
      () => ri("/api/facets"),
      ...[
        { ...de("newest"), ...O },
        { ...de("oldest"), ...O },
        { ...de("best"), ...O },
        ...e(ee).on ? [de("newest")] : []
      ].map((Re) => (dt) => ri("/api/photos", kn(Re, dt)))
    ];
  }
  function vt({ signedOut: O, released: de, changed: Re }) {
    O ? location.replace("/login") : de && performance.now() < it && !e(W) && !e(ye) && !e(Ue) && !e(ne) && !window.scrollY ? location.reload() : Re && (tt = !0, At());
  }
  async function At() {
    !tt || e(W) || (tt = !1, e(ne) && e(Y)?.refresh(), e(Se)?.refresh(), g(F, await Yt.facets().catch(() => null) ?? e(F), !0));
  }
  zt(() => {
    e(W) || gn(At);
  });
  let Ht = !1;
  zt(() => {
    Ht || !Bt || !e(F) || e(N).total === null || (Ht = !0, Bt.start(bt).catch(() => {
    }));
  });
  async function Ut() {
    const O = !!Bt?.halt();
    await De(() => Yt.signOut(O)) === null && Bt?.resume();
  }
  const kn = (O, de) => ({ limit: de ? 1e3 : 200, ...O, ...de || {} });
  async function _n(O) {
    if (e(o) !== "grid") return Yt.page(e(d), O);
    const de = e(je), Re = await He(Yt.photos(kn(e(Qe), O)));
    return e(Q).length && de === e(je) && g(Q, b_(e(Q), Re.photos.map(ys)), !0), Re;
  }
  const Zn = (O) => O.m ?? [{ id: O.id, s: O.s, w: O.w, h: O.h }];
  function In(O, de, Re, dt = !1) {
    if (e(o) === "grid") {
      if (e(Ue) && !e(ne)) {
        if (dt && e(_e) !== null) {
          const Lt = e(Y)?.itemsBetween(e(_e), Re) ?? [];
          g(Q, Dl(e(Q), Lt.map(ys), !Zt(O)), !0);
        } else
          g(Q, Kc(e(Q), ys(O)), !0);
        g(_e, Re, !0);
        return;
      }
      Jt(O, de, Re);
      return;
    }
    De(() => Yt.revealOrigin(O.id));
  }
  function Jt(O, de, Re) {
    g(
      W,
      {
        name: O.k ?? null,
        frames: Zn(O),
        cover: O.id,
        origin: de && Db(de),
        prints: de ? jb(de) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Zt = (O) => e(Q).some((de) => de.key === sl(O));
  function Sn(O, de) {
    ie = {
      from: e(Q),
      adding: O === null || !Zt(O)
    }, de !== null && g(_e, de, !0);
  }
  function Ua(O) {
    g(Q, Dl(ie.from, O.map(ys), ie.adding), !0);
  }
  function un() {
    ie = null;
  }
  function en() {
    g(Q, [], !0), g(_e, null);
  }
  function tn() {
    const O = e(Q);
    en(), !(O.length < 2) && ct("Selection cleared", {
      undo: () => {
        g(Ue, !0), g(Q, O, !0);
      }
    });
  }
  function na(O, de) {
    g(Ue, !0), g(Q, Kc(e(Q), ys(O)), !0), g(_e, de, !0);
  }
  async function aa(O, de = !1) {
    const Re = e(je), { from: dt, items: Lt } = await e(Y)?.dayAround(O) ?? { from: O, items: [] };
    !Lt.length || Re !== e(je) || (g(Ue, !0), g(Q, Dl(e(Q), Lt.map(ys), de || !Lt.every(Zt)), !0), g(_e, dt, !0));
  }
  function bn(O, de) {
    e(Ue) ? aa(de) : O && Et({ day: O }, de);
  }
  const ca = /* @__PURE__ */ B(() => e(W) !== null && Ul(e(W).at, -1, e(he).count, e(he).exhausted) !== null), ar = /* @__PURE__ */ B(() => e(W) !== null && Ul(e(W).at, 1, e(he).count, e(he).exhausted) !== null), Gn = 120;
  let Fe = !1, wa = 0;
  async function jr(O, de = !1) {
    const Re = performance.now();
    if (!e(W) || Fe || de && Re - wa < Gn) return;
    const dt = Ul(e(W).at, O, e(he).count, e(he).exhausted);
    if (dt !== null) {
      wa = Re, Fe = !0;
      try {
        const Lt = await e(Se)?.walkTo(dt);
        if (!Lt || !e(W)) return;
        Jt(Lt.item, Lt.tile, dt), e(W).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  zt(() => {
    const O = e(W)?.at;
    if (O === void 0 || pn && !e(W).still) return;
    const de = setTimeout(
      () => {
        for (const Re of [O + 1, O - 1]) {
          const dt = Re >= 0 && Re < e(he).count ? e(Se)?.tileAt(Re)?.item : null;
          dt && !(pn && dt.m) && (new Image().src = Qo(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(de);
  });
  async function Fr() {
    const O = e(W)?.at ?? null;
    g(W, null), await Nr(), O !== null && e(Se)?.focusTile(O);
  }
  function kr(O) {
    De(() => Yt.revealPhoto(O.id));
  }
  let ua = /* @__PURE__ */ V(!1);
  const Br = (O) => Sr(() => Yt.fixStack(O));
  async function Sr(O) {
    if (e(ua)) return !1;
    g(ua, !0);
    try {
      return await De(async () => (await O(), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(Se)?.refresh(), !0) : !1;
    } finally {
      g(ua, !1);
    }
  }
  async function rr(O, de) {
    const { frames: Re, cover: dt, taken: Lt } = e(W), cn = O === "cover" ? fw(Re, de) : O === "remove" ? hw(de) : vw(Re, Lt);
    if (!await Br(cn)) return;
    ct(O === "reset" && Re.length === 1 ? "Put back in its stack" : Hr[O]);
    const an = O === "remove" ? Re.filter((ln) => ln.id !== de.id) : Re, rn = O === "cover" ? de : an.find((ln) => ln.id === dt) ?? an[0];
    await ms(rn) && (e(W).taken = O === "remove" ? [...Lt, de.s] : O === "reset" ? [] : Lt);
  }
  async function ms(O) {
    if (!e(W)) return !1;
    const de = O ? await e(Se)?.indexOf(O.id) ?? -1 : -1;
    if (!e(W)) return !1;
    if (de < 0)
      return g(W, null), !1;
    const { item: Re, tile: dt } = e(Se).tileAt(de);
    return Jt(Re, dt, de), e(W).still = !0, !0;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, qr = "out", sr = /* @__PURE__ */ B(() => e(H).kind?.includes(qr) ?? !1);
  async function Ur(O, de) {
    if (!await Sr(() => Yt.takeOut(O, de))) return !1;
    ct(`${ft(O.length)} ${O.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => Ur(O, !de) }), await J();
    const Re = e(F)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(sr) && !Re.some((dt) => dt.value === qr) && xe("kind", []), !0;
  }
  async function Ks() {
    await Ur(e(Q).flatMap((O) => O.shas), !e(sr)) && en();
  }
  async function Wr(O) {
    const { frames: de, cover: Re } = e(W);
    if (!await Ur([O.s], !e(sr))) return;
    const dt = de.filter((Lt) => Lt.id !== O.id);
    await ms(dt.find((Lt) => Lt.id === Re) ?? dt[0]);
  }
  let Wa = /* @__PURE__ */ V([]), Sa = !1;
  const Yr = /* @__PURE__ */ B(() => Ty(e(Q).length ? e(Wa) : [], e(H)));
  zt(() => {
    e(Q), (!pn || ls) && gn(da);
  });
  async function da() {
    if (Sa) return;
    Sa = !0;
    let O = null;
    try {
      for (; O !== e(Q); )
        O = e(Q), g(Wa, O.length ? (await Yt.whoIn(O.flatMap((de) => de.shas))).people : []);
    } catch {
      g(Wa, []);
    } finally {
      Sa = !1;
    }
  }
  async function Mr({ id: O, name: de }) {
    const Re = e(Q).flatMap((an) => an.shas);
    let dt;
    if (!await Sr(async () => dt = await Yt.notIn(O, Re))) return;
    en(), ct(`${de} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(O, de, Re, dt) }), await J();
    const Lt = e(F)?.dimensions.find((an) => an.name === "person")?.options ?? [], cn = Ay(e(H), Lt.map((an) => an.value));
    cn && xe("person", cn);
  }
  async function Kr(O, de, Re, dt) {
    await Sr(() => Yt.undoNotIn(dt.undo)) && (ct(`${de} put back`), await De(async () => {
      let Lt = !1;
      for (; ; ) {
        const { people: cn, matching: an } = await Yt.whoIn(Re);
        if (!an || cn.find((rn) => rn.id === O)?.photos >= dt.photos) break;
        Lt = !0, await new Promise((rn) => setTimeout(rn, 1e3));
      }
      Lt && await e(Se)?.refresh();
    }), await J());
  }
  async function Gr() {
    const [O] = e(Q)[0].ids, { photos: de } = e(Ze);
    if (!await Br(dw(e(Q)))) return;
    en(), ct(`Stacked ${ft(de)} photos`);
    const Re = await e(Y)?.indexOf(O) ?? -1;
    Re >= 0 && e(Y).flash(Re);
  }
  function nn(O, de, Re, dt, Lt) {
    g(ye, { item: O, tile: de, at: Re, x: dt, y: Lt }, !0);
  }
  function Na() {
    const O = e(ye)?.at ?? null;
    g(ye, null), O !== null && e(Se)?.focusTile(O);
  }
  function Qn({ item: O, tile: de, at: Re }) {
    return [
      {
        label: O.m?.length > 1 ? "Open stack" : "Open",
        run: () => Jt(O, de, Re)
      },
      ...e(ne) ? [] : [
        {
          label: "Same day",
          run: () => Et({ photo: O.id }, Re)
        }
      ],
      ...pn ? [] : [{ label: "Show in folder", run: () => kr(O) }],
      ...e(ne) ? [] : [
        {
          label: Zt(O) ? "Deselect" : "Select",
          run: () => na(O, Re)
        }
      ],
      ...e(Ue) && !e(ne) && e(q) && e($) !== "off" ? [{ label: "Select whole day", run: () => aa(Re, !0) }] : []
    ];
  }
  const Ya = (O) => Yt.day({ photo: O, ...e(Ee) }).catch(() => null), ae = (O) => location.pathname + (O ? `?day=${O}` : "");
  async function ze(O, de) {
    const Re = await De(() => Yt.day({ ...O, ...e(Ee) }), de);
    return Re && !Re.day && ct("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let qe = null;
  async function Et(O, de) {
    const Re = await ze(O, () => Et(O, de));
    if (!Re || e(ne)) return;
    const dt = O.photo ?? null;
    g(W, null), qe = de, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", ae(Re.day)), g(ne, { ...Re, photo: dt }, !0);
  }
  async function It(O) {
    const de = await ze({ day: O }, () => It(O));
    !de || !e(ne) || (history.replaceState({ ...history.state, photo: null }, "", ae(de.day)), g(ne, { ...de, photo: null }, !0));
  }
  function Xt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ae(null)), dn();
  }
  async function dn() {
    g(W, null), g(ye, null), e(ne) && (g(ne, null), await Nr(), qe !== null && e(Y)?.flash(qe), qe = null);
  }
  async function Dn() {
    const O = new URLSearchParams(location.search).get("day"), de = O ? await ze({ day: O }, Dn) : null;
    if (!de) {
      dn();
      return;
    }
    g(W, null), g(ye, null), g(ne, { ...de, photo: history.state?.photo ?? null }, !0);
  }
  wn(Dn), zt(() => {
    const O = e(ne)?.photo, de = e(Z);
    !O || !de || gn(async () => {
      const Re = await de.indexOf(O);
      Re < 0 || e(ne)?.photo !== O || (await de.walkTo(Re), de.flash(Re));
    });
  });
  const or = (O) => He(Yt.photos({ limit: 500, ...e(ot), ...O || {} }));
  async function Xr() {
    const { photos: O } = e(Ze);
    try {
      await navigator.clipboard.writeText(S_(
        {
          stacking: e(ee),
          sort: e(G),
          filters: e(H)
        },
        e(Q)
      )), ct(`Copied the ${O === 1 ? "id" : "ids"} of ${ft(O)} ${O === 1 ? "photo" : "photos"}`);
    } catch {
      g(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function fa(O) {
    O.key !== "Escape" || e(o) !== "grid" || e(W) || e(ye) || document.querySelector(".popover") || (e(ne) ? Xt() : e(Q).length ? tn() : g(Ue, !1));
  }
  zt(() => {
    document.title = e(ne) ? `${mr(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var hn = Qy();
  Ot("popstate", mn, Dn), Ot("keydown", mn, fa, !0);
  var xn = Xe(hn);
  {
    var jn = (O) => {
      var de = zy(), Re = f(de);
      {
        var dt = (an) => {
          var rn = Ry();
          _(an, rn);
        }, Lt = (an) => {
          var rn = Py(), ln = Xe(rn), $n = f(ln), vn = h(ln, 2);
          D(() => I($n, e(ve).text)), X("click", vn, Ae), _(an, rn);
        };
        K(Re, (an) => {
          e(ve).soon ? an(dt) : an(Lt, -1);
        });
      }
      var cn = h(Re, 2);
      X("click", cn, Ut), _(O, de);
    }, lr = (O) => {
      var de = ea(), Re = Xe(de);
      {
        let dt = /* @__PURE__ */ B(() => e(q) ? e($) : null), Lt = /* @__PURE__ */ B(() => !pn && e(ee).on && e(Q).length > 1 ? Gr : null), cn = /* @__PURE__ */ B(() => ls ? Ks : null), an = /* @__PURE__ */ B(() => pn ? Ut : null), rn = /* @__PURE__ */ B(() => ls ? () => location.assign("/people") : null);
        Wh(Re, () => e(s), (ln, $n) => {
          $n(ln, {
            get facets() {
              return e(F);
            },
            get filters() {
              return e(H);
            },
            get sort() {
              return e(G);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(ee);
            },
            get total() {
              return e(he).total;
            },
            get tiles() {
              return e(he).tiles;
            },
            get stacked() {
              return e(he).stacked;
            },
            get loading() {
              return e(he).loading;
            },
            get day() {
              return e(ne);
            },
            onday: It,
            onleaveday: Xt,
            get selecting() {
              return e(Ue);
            },
            get selectedTally() {
              return e(Ze);
            },
            onfilter: xe,
            onsort: (vn) => g(G, vn, !0),
            get mixes() {
              return e(ce);
            },
            get mix() {
              return e(oe);
            },
            onmix: (vn) => g(oe, y1(vn), !0),
            ondates: (vn) => g($, xp(vn), !0),
            onstack: (vn) => g(ee, gu(vn), !0),
            get size() {
              return e(ue);
            },
            onzoom: (vn) => g(ue, im(vn), !0),
            onclear: () => g(H, {}, !0),
            onselecting: (vn) => {
              g(Ue, vn, !0), vn || tn();
            },
            oncopy: Xr,
            get onstackthese() {
              return e(Lt);
            },
            get ontakeout() {
              return e(cn);
            },
            get seeingOut() {
              return e(sr);
            },
            get who() {
              return e(Yr);
            },
            onnot: Mr,
            get fixing() {
              return e(ua);
            },
            ondeselect: tn,
            ontriage: () => g(o, "triage"),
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
      _(O, de);
    };
    K(xn, (O) => {
      e(ve) ? O(jn) : e(o) === "grid" && O(lr, 1);
    });
  }
  var Vr = h(xn, 2);
  {
    var Gs = (O) => {
      Ey(O, {});
    };
    K(Vr, (O) => {
      a && O(Gs);
    });
  }
  var Er = h(Vr, 2);
  let Ma;
  var x = f(Er);
  {
    var R = (O) => {
      var de = By(), Re = f(de), dt = h(Re, 4);
      St(dt, 21, () => Ac, ja, (Mn, Bn, Ga) => {
        var yn = Oy();
        let ha;
        var Ia = f(yn), ir = f(Ia), Hn = h(Ia, 1, !0);
        D(() => {
          ha = Ye(yn, 1, "nav svelte-1n46o8q", null, ha, { on: Ga === e(l) }), pe(yn, "aria-current", Ga === e(l) ? "page" : void 0), I(ir, e(Bn).id), I(Hn, e(Bn).title);
        }), X("click", yn, () => g(l, Ga, !0)), _(Mn, yn);
      });
      var Lt = h(dt, 2);
      {
        var cn = (Mn) => {
          var Bn = Cy(), Ga = f(Bn);
          D(() => I(Ga, e(me).picker)), _(Mn, Bn);
        };
        K(Lt, (Mn) => {
          e(me).picker && Mn(cn);
        });
      }
      var an = h(Lt, 2);
      {
        var rn = (Mn) => {
          var Bn = Fy(), Ga = Xe(Bn);
          {
            var yn = (Hn) => {
              var ra = Dy(), sa = f(ra);
              {
                var Da = (Va) => {
                  var Ja = Ly(), oa = Xe(Ja), Za = /* @__PURE__ */ B(() => lt.bind(null, !0)), Js = h(oa, 2), Zs = f(Js);
                  D(() => I(Zs, `in ${e(i) ?? ""}`)), X("click", oa, function(...Qs) {
                    e(Za)?.apply(this, Qs);
                  }), _(Va, Ja);
                }, Xa = (Va) => {
                  var Ja = Iy(), oa = Xe(Ja), Za = f(oa), Js = h(oa, 2);
                  {
                    var Zs = (Qs) => {
                      var gf = Ny();
                      _(Qs, gf);
                    };
                    K(Js, (Qs) => {
                      e(c)[0]?.scope === "whole inventory" && Qs(Zs);
                    });
                  }
                  D(() => I(Za, e(me).relive)), X("click", oa, () => Mt(!0)), _(Va, Ja);
                };
                K(sa, (Va) => {
                  e(me).drill && e(i) ? Va(Da) : Va(Xa, -1);
                });
              }
              _(Hn, ra);
            };
            K(Ga, (Hn) => {
              (e(me).drill && e(i) || e(me).relive) && Hn(yn);
            });
          }
          var ha = h(Ga, 2);
          {
            var Ia = (Hn) => {
              var ra = jy();
              _(Hn, ra);
            };
            K(ha, (Hn) => {
              e(z) && Hn(Ia);
            });
          }
          var ir = h(ha, 2);
          {
            let Hn = /* @__PURE__ */ B(() => e(w)?.rules ?? []);
            ty(ir, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(me);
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
              onpick: Be,
              oncheck: et
            });
          }
          _(Mn, Bn);
        };
        K(an, (Mn) => {
          e(Ve) && Mn(rn);
        });
      }
      var ln = h(an, 2);
      {
        var $n = (Mn) => {
          my(Mn, {
            get root() {
              return Bs;
            },
            get version() {
              return e(L);
            },
            get excludedDirs() {
              return e(gt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(A);
            },
            onload: (Bn) => De(() => Yt.tree(Bn)),
            onpick: Be,
            onexclude: kt
          });
        };
        K(ln, (Mn) => {
          e(me).tree && Mn($n);
        });
      }
      var vn = h(ln, 2);
      {
        let Mn = /* @__PURE__ */ B(() => e(w)?.rules ?? []), Bn = /* @__PURE__ */ B(() => e(w)?.unmatched ?? null);
        __(vn, {
          get rules() {
            return e(Mn);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(A);
          },
          ondelete: ke,
          onmove: Oe
        });
      }
      var Ka = h(vn, 2);
      u_(Ka, { oncomplete: Ge }), X("click", Re, () => g(o, "grid")), _(O, de);
    };
    K(x, (O) => {
      e(o) === "triage" && O(R);
    });
  }
  var j = h(x, 2), U = f(j);
  {
    var se = (O) => {
      var de = Ky(), Re = Xe(de), dt = f(Re), Lt = h(Re, 2), cn = f(Lt), an = h(Lt, 2);
      a1(an, {
        get counts() {
          return e(w);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(p);
        },
        get stale() {
          return e(y);
        },
        get busy() {
          return e(k);
        },
        onfiles: mt
      });
      var rn = h(an, 2);
      {
        var ln = (yn) => {
          $w(yn, {});
        };
        K(rn, (yn) => {
          e(me).name === "dimensions" && yn(ln);
        });
      }
      var $n = h(rn, 2);
      {
        var vn = (yn) => {
          var ha = Hy(), Ia = f(ha), ir = f(Ia), Hn = h(Ia, 2), ra = f(Hn);
          {
            var sa = (oa) => {
              var Za = fn("Already excluded.");
              _(oa, Za);
            }, Da = (oa) => {
              var Za = fn();
              D(
                (Js, Zs) => I(Za, `Saves ${Js ?? ""} exclude ${e(at).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Zs ?? ""}`),
                [
                  () => ft(e(at).length),
                  () => e(at).length < e(m).size ? ` ${ft(e(m).size - e(at).length)} already excluded.` : ""
                ]
              ), _(oa, Za);
            };
            K(ra, (oa) => {
              e(at).length ? oa(Da, -1) : oa(sa);
            });
          }
          var Xa = h(Hn, 2), Va = f(Xa), Ja = h(Xa, 2);
          D(
            (oa, Za) => {
              I(ir, `${oa ?? ""} ticked`), Xa.disabled = e(A) || !e(at).length, I(Va, Za), Ja.disabled = e(A);
            },
            [
              () => ft(e(m).size),
              () => e(A) ? "Saving…" : `Exclude ${ft(e(at).length)}`
            ]
          ), X("click", Xa, pt), X("click", Ja, wt), _(yn, ha);
        };
        K($n, (yn) => {
          e(m).size && yn(vn);
        });
      }
      var Ka = h($n, 2);
      {
        let yn = /* @__PURE__ */ B(() => e(S) === e(d) ? e(w) : null);
        v_(Ka, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(me);
          },
          get saving() {
            return e(A);
          },
          get counts() {
            return e(yn);
          },
          get busy() {
            return e(k);
          },
          onedit: _t,
          onconfirm: Ne,
          onclear: lt
        });
      }
      var Mn = h(Ka, 2);
      {
        var Bn = (yn) => {
          var ha = qy(), Ia = f(ha), ir = f(Ia);
          {
            var Hn = (sa) => {
              var Da = fn("No kept files match.");
              _(sa, Da);
            }, ra = (sa) => {
              var Da = fn();
              D((Xa) => I(Da, `${Xa ?? ""} files${e(N).loading ? " · loading…" : ""}`), [() => ft(e(N).total ?? e(N).count)]), _(sa, Da);
            };
            K(ir, (sa) => {
              e(N).exhausted && !e(N).count ? sa(Hn) : sa(ra, -1);
            });
          }
          _(yn, ha);
        }, Ga = (yn) => {
          var ha = Yy(), Ia = f(ha);
          {
            var ir = (ra) => {
              var sa = Uy();
              _(ra, sa);
            }, Hn = (ra) => {
              var sa = Wy(), Da = Xe(sa), Xa = f(Da), Va = h(Da, 2), Ja = f(Va);
              D(() => {
                I(Xa, `${e(me).prompt ?? ""} on the left`), I(Ja, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(ra, sa);
            };
            K(Ia, (ra) => {
              e(me).sheet === !1 ? ra(ir) : ra(Hn, -1);
            });
          }
          _(yn, ha);
        };
        K(Mn, (yn) => {
          e(Ke) ? yn(Bn) : yn(Ga, -1);
        });
      }
      D(() => {
        I(dt, e(me).title), I(cn, e(me).blurb);
      }), _(O, de);
    };
    K(U, (O) => {
      e(o) === "triage" && O(se);
    });
  }
  var we = h(U, 2);
  {
    var Me = (O) => {
      var de = ea(), Re = Xe(de);
      go(Re, () => e(o), (dt) => {
        {
          let Lt = /* @__PURE__ */ B(() => e(o) === "grid" ? e(ge) : ""), cn = /* @__PURE__ */ B(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), an = /* @__PURE__ */ B(() => e(o) === "triage"), rn = /* @__PURE__ */ B(() => e(o) === "grid" && e(Ue)), ln = /* @__PURE__ */ B(() => e(o) === "grid" ? e(yt) : "plain"), $n = /* @__PURE__ */ B(() => e(o) === "grid" ? e(ue) : void 0), vn = /* @__PURE__ */ B(() => !e(ne)), Ka = /* @__PURE__ */ B(() => e(o) === "grid" && e(q) ? e(G) : null), Mn = /* @__PURE__ */ B(() => e(o) === "grid" ? nn : null);
          Kn(
            vu(dt, {
              get key() {
                return e(Te);
              },
              get grouped() {
                return e(Lt);
              },
              fetchPage: _n,
              get total() {
                return e(cn);
              },
              get triage() {
                return e(an);
              },
              get excludedDirs() {
                return e(gt);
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
                return e($n);
              },
              get active() {
                return e(vn);
              },
              get dated() {
                return e(Ka);
              },
              get dates() {
                return e($);
              },
              onDay: bn,
              get onMenu() {
                return e(Mn);
              },
              onActivate: In,
              onOverride: Pe,
              onExcludeFolder: Pt,
              onSweepStart: Sn,
              onSweepMove: Ua,
              onSweepEnd: un,
              onState: (Bn) => g(N, { ...e(N), ...Le(Bn) }, !0)
            }),
            (Bn) => g(Y, Bn, !0),
            () => e(Y)
          );
        }
      }), _(O, de);
    };
    K(we, (O) => {
      (e(Ke) || e(o) === "grid") && O(Me);
    });
  }
  var We = h(we, 2);
  {
    var st = (O) => {
      var de = Zy(), Re = f(de);
      {
        var dt = (rn) => {
          var ln = Gy(), $n = h(Xe(ln), 2);
          X("click", $n, Xt), _(rn, ln);
        }, Lt = (rn) => {
          var ln = Xy(), $n = h(Xe(ln), 2);
          X("click", $n, () => g(H, {}, !0)), _(rn, ln);
        }, cn = /* @__PURE__ */ B(() => Object.values(e(H)).some((rn) => rn.length)), an = (rn) => {
          var ln = Jy(), $n = h(Xe(ln), 2);
          {
            var vn = (Ka) => {
              var Mn = Vy();
              X("click", Mn, () => location.assign("/add")), _(Ka, Mn);
            };
            K($n, (Ka) => {
              pn || Ka(vn);
            });
          }
          _(rn, ln);
        };
        K(Re, (rn) => {
          e(ne) ? rn(dt) : e(cn) ? rn(Lt, 1) : rn(an, -1);
        });
      }
      _(O, de);
    };
    K(We, (O) => {
      e(o) === "grid" && e(he).total === 0 && !e(he).loading && O(st);
    });
  }
  var nt = h(We, 2);
  {
    var Ct = (O) => {
      {
        let de = /* @__PURE__ */ B(() => JSON.stringify(e(Je)));
        Kn(
          vu(O, {
            get key() {
              return e(de);
            },
            get grouped() {
              return e(ge);
            },
            fetchPage: or,
            get look() {
              return e(yt);
            },
            get tall() {
              return e(ue);
            },
            onMenu: nn,
            onActivate: In,
            onState: (Re) => g(fe, { ...e(fe), ...Le(Re) }, !0)
          }),
          (Re) => g(Z, Re, !0),
          () => e(Z)
        );
      }
    };
    K(nt, (O) => {
      e(ne) && O(Ct);
    });
  }
  var sn = h(Er, 2);
  {
    var _a = (O) => {
      {
        let de = /* @__PURE__ */ B(() => pn ? null : e(W).name), Re = /* @__PURE__ */ B(() => e(ne) ? null : (cn) => Et({ photo: cn }, e(W).at)), dt = /* @__PURE__ */ B(() => pn ? null : kr), Lt = /* @__PURE__ */ B(() => ls ? Wr : null);
        Xw(O, {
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
            return e(de);
          },
          get still() {
            return e(W).still;
          },
          get fixing() {
            return e(ua);
          },
          onfix: rr,
          caption: Ya,
          get onsameday() {
            return e(Re);
          },
          get back() {
            return e(ca);
          },
          get forward() {
            return e(ar);
          },
          onstep: jr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Lt);
          },
          get seeingOut() {
            return e(sr);
          },
          onclose: Fr
        });
      }
    };
    K(sn, (O) => {
      e(W) && O(_a);
    });
  }
  var ba = h(sn, 2);
  {
    var on = (O) => {
      {
        let de = /* @__PURE__ */ B(() => Qn(e(ye)));
        Fi(O, {
          get x() {
            return e(ye).x;
          },
          get y() {
            return e(ye).y;
          },
          get items() {
            return e(de);
          },
          onclose: Na
        });
      }
    };
    K(ba, (O) => {
      e(ye) && O(on);
    });
  }
  var Fn = h(ba, 2);
  let Xs;
  var Vs = f(Fn);
  {
    var hf = (O) => {
      {
        let de = /* @__PURE__ */ B(() => e(T)?.text), Re = /* @__PURE__ */ B(() => e(T)?.retries.size ? { label: "Try again", run: te } : null);
        mu(O, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Re);
          },
          onclose: () => g(T, null)
        });
      }
    };
    K(Vs, (O) => {
      e(T) && O(hf);
    });
  }
  var vf = h(Vs, 2);
  {
    var pf = (O) => {
      var de = ea(), Re = Xe(de);
      go(Re, () => e(C), (dt) => {
        {
          let Lt = /* @__PURE__ */ B(() => e(C)?.text), cn = /* @__PURE__ */ B(() => e(C)?.undo ? { label: "Undo", run: e(C).undo } : null);
          mu(dt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(cn);
            },
            onclose: () => g(C, null)
          });
        }
      }), _(O, de);
    };
    K(vf, (O) => {
      e(C) && O(pf);
    });
  }
  D(() => {
    Ma = Ye(Er, 1, "shell", null, Ma, { bare: e(o) === "grid" }), Xs = Ye(Fn, 1, "status", null, Xs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(W) || e(Ue) && !e(ne))
    });
  }), _(n, hn), jt();
}
qt(["click"]);
const Io = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function wu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function e2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function _u({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function t2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const n2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, bu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var a2 = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), r2 = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), s2 = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), o2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), l2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), i2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), c2 = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), u2 = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), d2 = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), f2 = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), h2 = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), v2 = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), p2 = /* @__PURE__ */ M("<button><!> <!></button>"), g2 = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), m2 = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), w2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), _2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), b2 = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), y2 = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), x2 = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function k2(n, t) {
  Dt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ V((() => {
    const ge = new URLSearchParams(location.search).get("list");
    return Io.find((be) => be.list === ge) ?? Io[0];
  })()), o = /* @__PURE__ */ V([]), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), c = /* @__PURE__ */ V(!1), u = /* @__PURE__ */ V(""), d = null, m = /* @__PURE__ */ V(null), v = 0, w = /* @__PURE__ */ V(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), S = 0, b = /* @__PURE__ */ V(!1), p = /* @__PURE__ */ V(!1), y = /* @__PURE__ */ V([]), k = /* @__PURE__ */ V(""), A = /* @__PURE__ */ V(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ B(() => e(p) || e(s).list === "rules");
  async function N(ge = !1) {
    if (ge && (e(c) || !e(l))) return;
    const be = ge ? v : ++v;
    g(c, !0), g(u, "");
    try {
      const Te = await Yt.out({ list: e(s).list, ...ge ? e(l) : {} });
      if (be !== v) return;
      g(o, ge ? [...e(o), ...Te.photos] : Te.photos), g(l, Te.next), Te.counts && g(i, Te.counts);
    } catch (Te) {
      be === v && g(u, Te.message, !0);
    } finally {
      be === v && g(c, !1);
    }
  }
  function T(ge) {
    history.replaceState(null, "", ge === Io[0] ? "/out" : `/out?list=${ge.list}`), g(s, ge), g(o, []), g(l, null), d = null, g(y, []), H(), scrollTo(0, 0), N();
  }
  async function P(ge, be) {
    H();
    const Te = ge.shiftKey ? d : null;
    if (e(z)) {
      g(y, e2(e(y), wu(e(o), be, Te))), d = be;
      return;
    }
    const je = Te === null ? !e(o)[be].hidden : e(o)[Te].hidden, at = wu(e(o), be, Te);
    d = be;
    try {
      const gt = await Yt.hide(at, je);
      g(o, t2(e(o), gt.photos, gt.hidden)), g(i, { ...e(i), marked: gt.marked }), g(u, "");
    } catch (gt) {
      g(u, gt.message, !0);
    }
  }
  async function C(ge) {
    try {
      await navigator.clipboard.writeText(ge.join(`
`)), g(k, ge.length === 1 ? "ID copied" : `${ft(ge.length)} IDs copied`, !0), setTimeout(() => g(k, ""), 2e3);
    } catch (be) {
      g(u, be.message, !0);
    }
  }
  function L(ge) {
    g(p, ge, !0), g(y, []), d = null;
  }
  function E() {
    g(b, !1), H();
  }
  function F(ge, be) {
    if (ge.pointerType !== "mouse" || be.hidden && !e(b) || !be.th) return;
    const Te = ge.currentTarget.getBoundingClientRect();
    clearTimeout(S), S = setTimeout(
      () => {
        const je = Te.right + 540 < document.documentElement.clientWidth;
        g(w, {
          src: _u(be, { large: !0, show: e(b) }),
          x: je ? Te.right + 10 : Math.max(10, Te.left - 530),
          y: Math.max(10, Math.min(Te.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function H() {
    clearTimeout(S), g(w, null);
  }
  wn(() => (document.title = "Triaged out", N(), H)), zt(() => {
    if (e(o), !e(m) || !e(l)) return;
    const ge = new IntersectionObserver(([be]) => be.isIntersecting && N(!0), { rootMargin: "1200px" });
    return ge.observe(e(m)), () => ge.disconnect();
  });
  var G = x2();
  Ot("scroll", mn, H), Ot("blur", mn, E), Ot("visibilitychange", Vu, () => document.hidden && E());
  var q = Xe(G);
  Eo(q, { title: "Triaged out" });
  var oe = h(q, 2), ce = f(oe), $ = f(ce);
  St($, 17, () => Io, (ge) => ge.list, (ge, be) => {
    var Te = r2(), je = f(Te), at = h(je);
    {
      var gt = (Rt) => {
        var le = a2(), te = f(le);
        D((Ae) => I(te, Ae), [() => ft(e(i)[e(be).list])]), _(Rt, le);
      };
      K(at, (Rt) => {
        e(i) && Rt(gt);
      });
    }
    D(() => {
      pe(Te, "aria-pressed", e(be) === e(s)), I(je, e(be).title);
    }), X("click", Te, () => T(e(be))), _(ge, Te);
  });
  var ee = h($, 2), ue = f(ee);
  {
    var W = (ge) => {
      var be = s2();
      D(() => pe(be, "aria-pressed", e(p))), X("click", be, () => L(!e(p))), _(ge, be);
    };
    K(ue, (ge) => {
      e(s).list !== "rules" && ge(W);
    });
  }
  var Y = h(ue, 2), ne = f(Y), Z = h(ce, 2), fe = f(Z), Se = h(fe);
  {
    var he = (ge) => {
      var be = fn();
      D((Te) => I(be, `Another ${Te ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), _(ge, be);
    };
    K(Se, (ge) => {
      e(s).list === "rules" && e(i)?.no_preview && ge(he);
    });
  }
  var ve = h(Z, 2);
  {
    var ye = (ge) => {
      var be = o2();
      _(ge, be);
    }, Ue = (ge) => {
      var be = l2();
      _(ge, be);
    };
    K(ve, (ge) => {
      e(z) ? ge(ye) : e(s).list === "picked" && ge(Ue, 1);
    });
  }
  var Q = h(ve, 2);
  {
    var _e = (ge) => {
      var be = i2();
      _(ge, be);
    };
    K(Q, (ge) => {
      e(b) && ge(_e);
    });
  }
  var ie = h(Q, 2);
  {
    var me = (ge) => {
      var be = c2(), Te = f(be);
      D(() => I(Te, `That did not work: ${e(u) ?? ""}`)), _(ge, be);
    };
    K(ie, (ge) => {
      e(u) && ge(me);
    });
  }
  var Ve = h(ie, 2);
  St(Ve, 23, () => e(o), (ge) => ge.s, (ge, be, Te) => {
    var je = p2();
    let at, gt;
    var Rt = f(je);
    {
      var le = (He) => {
        var Le = u2(), ut = h(f(Le), 2);
        {
          var mt = (Mt) => {
            var ht = fn("Hidden from Claude");
            _(Mt, ht);
          };
          K(ut, (Mt) => {
            e(s).list !== "rules" && Mt(mt);
          });
        }
        _(He, Le);
      }, te = (He) => {
        var Le = f2(), ut = Xe(Le), mt = h(ut, 2);
        {
          var Mt = (ht) => {
            var J = d2();
            _(ht, J);
          };
          K(mt, (ht) => {
            e(be).hidden && e(s).list !== "rules" && ht(Mt);
          });
        }
        D((ht) => pe(ut, "src", ht), [() => _u(e(be), { show: e(b) })]), _(He, Le);
      }, Ae = (He) => {
        var Le = h2(), ut = f(Le);
        D(() => I(ut, e(be).name ?? "No preview")), _(He, Le);
      };
      K(Rt, (He) => {
        e(be).hidden && !e(b) ? He(le) : e(be).th ? He(te, 1) : He(Ae, -1);
      });
    }
    var De = h(Rt, 2);
    {
      var ct = (He) => {
        var Le = v2(), ut = f(Le);
        D((mt) => I(ut, mt), [() => bu(e(be))]), _(He, Le);
      }, xt = /* @__PURE__ */ B(() => bu(e(be)));
      K(De, (He) => {
        e(xt) && He(ct);
      });
    }
    D(
      (He, Le, ut) => {
        at = Ye(je, 1, "photo svelte-g686va", null, at, He), pe(je, "aria-pressed", Le), pe(je, "aria-label", `${e(be).name ?? "Unnamed" ?? ""}${e(be).hidden ? ", hidden from Claude" : ""}`), pe(je, "title", e(be).name), gt = Vt(je, "", gt, ut);
      },
      [
        () => ({
          hidden: e(be).hidden,
          selected: e(y).includes(e(be).s)
        }),
        () => e(z) ? e(y).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": n2(e(be)),
          "background-image": e(be).hidden && !e(b) && e(be).th ? `url(${Bi(e(be).th)})` : null
        })
      ]
    ), X("click", je, (He) => P(He, e(Te))), Ot("pointerenter", je, (He) => F(He, e(be))), Ot("pointerleave", je, H), X("contextmenu", je, (He) => {
      He.preventDefault(), H(), g(A, { x: He.clientX, y: He.clientY, s: e(be).s });
    }), _(ge, je);
  });
  var $e = h(Ve, 2);
  {
    var Ke = (ge) => {
      var be = g2();
      _(ge, be);
    }, Ce = (ge) => {
      var be = m2(), Te = f(be);
      D(() => I(Te, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(ge, be);
    };
    K($e, (ge) => {
      e(c) ? ge(Ke) : !e(o).length && !e(u) && ge(Ce, 1);
    });
  }
  var Qe = h($e, 2);
  Kn(Qe, (ge) => g(m, ge), () => e(m));
  var Ee = h(oe, 2);
  {
    var Je = (ge) => {
      var be = ea(), Te = Xe(be);
      go(Te, () => e(A), (je) => {
        {
          let at = /* @__PURE__ */ B(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((gt) => () => C([gt]))(e(A).s)
            }
          ]);
          Fi(je, {
            get x() {
              return e(A).x;
            },
            get y() {
              return e(A).y;
            },
            get items() {
              return e(at);
            },
            onclose: () => g(A, null)
          });
        }
      }), _(ge, be);
    };
    K(Ee, (ge) => {
      e(A) && ge(Je);
    });
  }
  var ot = h(Ee, 2);
  {
    var yt = (ge) => {
      var be = b2(), Te = f(be);
      {
        var je = (gt) => {
          var Rt = w2(), le = f(Rt);
          D(() => I(le, e(k))), _(gt, Rt);
        }, at = (gt) => {
          var Rt = _2(), le = Xe(Rt), te = f(le), Ae = h(le, 2), De = f(Ae), ct = h(Ae, 2);
          D(
            (xt) => {
              I(te, `${xt ?? ""} selected`), I(De, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(y).length)]
          ), X("click", Ae, () => C(e(y))), X("click", ct, () => g(y, [])), _(gt, Rt);
        };
        K(Te, (gt) => {
          e(k) ? gt(je) : gt(at, -1);
        });
      }
      _(ge, be);
    };
    K(ot, (ge) => {
      (e(y).length || e(k)) && ge(yt);
    });
  }
  var Ie = h(ot, 2);
  {
    var Ze = (ge) => {
      var be = y2();
      let Te;
      D(() => {
        pe(be, "src", e(w).src), Te = Vt(be, "", Te, {
          left: `${e(w).x ?? ""}px`,
          top: `${e(w).y ?? ""}px`
        });
      }), _(ge, be);
    };
    K(Ie, (ge) => {
      e(w) && ge(Ze);
    });
  }
  D(() => {
    pe(Y, "aria-pressed", e(b)), I(ne, e(b) ? "Blur hidden photos" : "Show hidden photos"), I(fe, `${e(s).about ?? ""} `);
  }), X("click", Y, () => e(b) ? E() : g(b, !0)), _(n, G), jt();
}
qt(["click", "contextmenu"]);
var S2 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), M2 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), E2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function wi(n, t) {
  Dt(t, !0);
  let a = re(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(t, "onpress", 3, () => {
  }), s = re(t, "word", 3, "marked"), o = re(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ V(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(p, y) {
    if (p.pointerType !== "mouse") return;
    const k = p.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const A = k.right + 340 < document.documentElement.clientWidth;
        g(
          i,
          {
            s: y.s,
            x: A ? k.right + 10 : k.left - 330,
            y: Math.max(10, Math.min(k.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(c), g(i, null);
  }
  zt(() => () => clearTimeout(c));
  var m = E2();
  Ot("scroll", mn, d);
  var v = Xe(m);
  let w;
  St(v, 23, () => t.faces, (p) => p.id, (p, y, k) => {
    var A = S2();
    let z;
    var N = f(A);
    D(
      (T, P, C) => {
        pe(A, "aria-pressed", T), pe(A, "aria-label", `Face ${e(k) + 1}${P ?? ""}`), z = Ye(A, 1, "svelte-1v0n1ex", null, z, C), pe(N, "src", `/f/${e(y).id ?? ""}`);
      },
      [
        () => a().has(e(y).id),
        () => a().has(e(y).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(y).id) })
      ]
    ), X("click", A, () => r()(e(y))), Ot("pointerenter", A, (T) => u(T, e(y))), Ot("pointerleave", A, d), _(p, A);
  });
  var S = h(v, 2);
  {
    var b = (p) => {
      var y = M2();
      let k;
      D(
        (A) => {
          pe(y, "src", A), k = Vt(y, "", k, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Es(e(i).s)]
      ), _(p, y);
    };
    K(S, (p) => {
      e(i) && p(b);
    });
  }
  D(() => w = Ye(v, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), _(n, m), jt();
}
qt(["click"]);
var T2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), A2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), R2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function yu(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ V(Wt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      g(s, null), g(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      g(s, (await Yt.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), $a(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Jv(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = R2(), u = f(c);
  St(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, P) => {
    var C = T2();
    D(() => pe(C, "src", `/f/${P ?? ""}`)), _(T, C);
  });
  var d = h(u, 2), m = f(d), v = h(m, 2), w = h(d, 2), S = f(w), b = f(S), p = h(S, 2), y = f(p), k = h(p, 2), A = f(k), z = h(w, 2);
  {
    var N = (T) => {
      var P = A2(), C = f(P), L = f(C), E = h(C, 2);
      wi(E, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (F) => g(o, si(e(o), F.id), !0)
      }), D((F) => I(L, F), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), _(T, P);
    };
    K(z, (T) => {
      e(s) && T(N);
    });
  }
  D(
    (T, P) => {
      pe(m, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), pe(m, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), v.disabled = T, I(b, `${P ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), pe(p, "aria-expanded", e(s) !== null), I(y, e(s) ? "Hide them" : "See them all"), k.disabled = a(), I(A, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !$a(e(r)),
      () => ft(t.group.photos)
    ]
  ), Ot("submit", d, i), ps(m, () => e(r), (T) => g(r, T)), X("click", p, l), X("click", k, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, c), jt();
}
qt(["click"]);
var P2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), z2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), O2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), C2 = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), xu = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), L2 = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), ku = /* @__PURE__ */ M("<button> </button>"), N2 = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), I2 = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), D2 = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), j2 = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function F2(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ V(Wt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ V(Wt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(""), u = /* @__PURE__ */ V(!1);
  zt(() => {
    t.version;
    const q = t.person.id;
    let oe = !0;
    return Yt.faces({ person: q }).then(
      (ce) => {
        oe && (g(r, ce.faces), g(s, ce.wrong), g(o, yc(e(o), e(r)), !0), g(l, yc(e(l), e(s)), !0));
      },
      (ce) => oe && t.onfail(ce)
    ), () => oe = !1;
  });
  const d = /* @__PURE__ */ B(() => Qv(e(r) ?? [])), m = (q) => g(o, si(e(o), q.id), !0);
  async function v(q) {
    await t.onanswer(q) && (g(o, /* @__PURE__ */ new Set(), !0), g(i, ""));
  }
  async function w(q) {
    q.preventDefault();
    const oe = $a(e(c));
    if (!oe || oe === t.person.name) return g(u, !1);
    const ce = t.people.find(($) => $.id !== t.person.id && $.name.toLowerCase() === oe.toLowerCase());
    ce && !confirm(`${ce.name} is already here. Make ${t.person.name} and ${ce.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: oe }) && g(u, !1);
  }
  function S() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (q) => t.onanswer({ action: "yes", person: t.person.id, faces: q });
  var p = j2(), y = Xe(p), k = f(y);
  {
    var A = (q) => {
      var oe = P2(), ce = f(oe);
      dl(ce, !0);
      var $ = h(ce, 2), ee = h($, 2);
      D(() => $.disabled = a()), Ot("submit", oe, w), ps(ce, () => e(c), (ue) => g(c, ue)), X("click", ee, () => g(u, !1)), _(q, oe);
    }, z = (q) => {
      var oe = z2(), ce = Xe(oe), $ = f(ce), ee = h(ce, 2), ue = f(ee), W = h(ee, 2), Y = h(W, 2);
      D(
        (ne) => {
          I($, t.person.name), I(ue, `See ${ne ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), X("click", ee, () => location.assign(`/?person=${t.person.id}`)), X("click", W, () => (g(c, t.person.name, !0), g(u, !0))), X("click", Y, S), _(q, oe);
    };
    K(k, (q) => {
      e(u) ? q(A) : q(z, -1);
    });
  }
  var N = h(y, 2);
  {
    var T = (q) => {
      var oe = O2();
      _(q, oe);
    }, P = (q) => {
      var oe = C2(), ce = f(oe);
      D(() => I(ce, `No faces are ${t.person.name ?? ""}’s any more.`)), _(q, oe);
    }, C = (q) => {
      var oe = L2(), ce = Xe(oe), $ = f(ce);
      St($, 17, () => e(d), (ne) => ne.level, (ne, Z) => {
        var fe = xu(), Se = f(fe), he = h(Se), ve = f(he);
        D(
          (ye) => {
            I(Se, `${e(Z).title ?? ""} `), I(ve, ye);
          },
          [() => ft(e(Z).faces.length)]
        ), X("click", fe, () => document.getElementById(e(Z).level)?.scrollIntoView({ behavior: "smooth" })), _(ne, fe);
      });
      var ee = h($, 2);
      {
        var ue = (ne) => {
          var Z = xu(), fe = f(Z), Se = h(fe), he = f(Se);
          D(
            (ve) => {
              I(fe, `Not ${t.person.name ?? ""} `), I(he, ve);
            },
            [() => ft(e(s).length)]
          ), X("click", Z, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(ne, Z);
        };
        K(ee, (ne) => {
          e(s).length && ne(ue);
        });
      }
      var W = h(ce, 2), Y = f(W);
      D(() => I(Y, `Press the ones that are not ${t.person.name ?? ""}.`)), _(q, oe);
    };
    K(N, (q) => {
      e(r) === null ? q(T) : e(d).length ? q(C, -1) : q(P, 1);
    });
  }
  var L = h(N, 2);
  St(L, 17, () => e(d), (q) => q.level, (q, oe) => {
    const ce = /* @__PURE__ */ B(() => e(oe).faces.filter((he) => !e(o).has(he.id)).map((he) => he.id));
    var $ = N2(), ee = f($), ue = f(ee), W = f(ue), Y = h(ue, 2);
    {
      var ne = (he) => {
        var ve = ku(), ye = f(ve);
        D(() => {
          ve.disabled = a() || !e(ce).length, I(ye, e(ce).length < e(oe).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", ve, () => b(e(ce))), _(he, ve);
      };
      K(Y, (he) => {
        e(oe).level !== "said" && he(ne);
      });
    }
    var Z = h(ee, 2), fe = f(Z), Se = h(Z, 2);
    wi(Se, {
      get faces() {
        return e(oe).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: m
    }), D(() => {
      pe($, "id", e(oe).level), I(W, e(oe).title), I(fe, e(oe).about);
    }), _(q, $);
  });
  var E = h(L, 2);
  {
    var F = (q) => {
      var oe = I2(), ce = f(oe), $ = f(ce), ee = f($), ue = h($, 2);
      {
        var W = (fe) => {
          var Se = ku(), he = f(Se);
          D(
            (ve) => {
              Se.disabled = a(), I(he, `${ve ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), X("click", Se, () => b([...e(l)])), _(fe, Se);
        };
        K(ue, (fe) => {
          e(l).size && fe(W);
        });
      }
      var Y = h(ce, 2), ne = f(Y), Z = h(Y, 2);
      wi(Z, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (fe) => g(l, si(e(l), fe.id), !0)
      }), D(() => {
        I(ee, `Not ${t.person.name ?? ""}`), I(ne, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(q, oe);
    };
    K(E, (q) => {
      e(s).length && q(F);
    });
  }
  var H = h(E, 2);
  {
    var G = (q) => {
      var oe = D2(), ce = f(oe), $ = f(ce), ee = h(ce, 2), ue = f(ee), W = h(ee, 2), Y = h(W, 2), ne = h(Y, 2);
      D(
        (Z, fe) => {
          I($, Z), ee.disabled = a(), I(ue, `Not ${t.person.name ?? ""}`), Y.disabled = fe;
        },
        [
          () => ft(e(o).size),
          () => a() || !$a(e(i))
        ]
      ), Ot("submit", oe, (Z) => {
        Z.preventDefault(), $a(e(i)) && v({
          action: "name",
          name: $a(e(i)),
          faces: [...e(o)]
        });
      }), X("click", ee, () => v({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ps(W, () => e(i), (Z) => g(i, Z)), X("click", ne, () => g(o, /* @__PURE__ */ new Set(), !0)), _(q, oe);
    };
    K(H, (q) => {
      e(o).size && q(G);
    });
  }
  _(n, p), jt();
}
qt(["click"]);
var B2 = /* @__PURE__ */ M("<option></option>"), H2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), q2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), U2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), W2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), Y2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), K2 = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), G2 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), X2 = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), V2 = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), J2 = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Z2 = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Q2 = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), $2 = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), ex = /* @__PURE__ */ M("<button>Show more</button>"), tx = /* @__PURE__ */ M("<button> </button>"), nx = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), ax = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function rx(n, t) {
  Dt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(""), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(Wt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ V(Wt(bc)), u = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(!1);
  const m = /* @__PURE__ */ B(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), v = /* @__PURE__ */ B(() => Vv(e(r)?.groups ?? [])), w = /* @__PURE__ */ B(() => e(u) ? [...e(v).likely, ...e(v).others] : e(v).likely), S = ($) => g(s, $.message, !0);
  let b = 0;
  async function p() {
    clearTimeout(b);
    try {
      g(r, await Yt.people()), Mi(l);
    } catch ($) {
      S($);
    }
    e(r)?.matching && (b = setTimeout(p, 1200));
  }
  async function y($) {
    if (e(o)) return !1;
    g(o, !0), g(s, "");
    try {
      const { person: ee } = await Yt.name($);
      return await p(), $.action === "rename" && k(ee, !0), !0;
    } catch (ee) {
      return S(ee), !1;
    } finally {
      g(o, !1);
    }
  }
  function k($, ee = !1) {
    const ue = $ ? `/people?who=${$}` : "/people";
    ee ? history.replaceState(null, "", ue) : history.pushState(null, "", ue), g(i, $, !0), scrollTo(0, 0);
  }
  wn(() => {
    p();
    const $ = ({ data: ee }) => ee.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", $), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", $);
    };
  }), zt(() => {
    document.title = e(m) ? `${e(m).name} · People` : "People";
  });
  var A = ax();
  Ot("popstate", mn, () => g(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = Xe(A);
  Eo(z, { title: "People" });
  var N = h(z, 2);
  St(N, 21, () => e(r)?.people ?? [], ($) => $.id, ($, ee) => {
    var ue = B2(), W = {};
    D(() => {
      W !== (W = e(ee).name) && (ue.value = (ue.__value = e(ee).name) ?? "");
    }), _($, ue);
  });
  var T = h(N, 2), P = f(T);
  {
    var C = ($) => {
      var ee = H2(), ue = f(ee);
      D(() => I(ue, `That did not work: ${e(s) ?? ""}`)), _($, ee);
    };
    K(P, ($) => {
      e(s) && $(C);
    });
  }
  var L = h(P, 2);
  {
    var E = ($) => {
      var ee = q2();
      _($, ee);
    };
    K(L, ($) => {
      e(r)?.failed && $(E);
    });
  }
  var F = h(L, 2);
  {
    var H = ($) => {
      var ee = ea(), ue = Xe(ee);
      {
        var W = (Y) => {
          var ne = U2();
          _(Y, ne);
        };
        K(ue, (Y) => {
          e(s) || Y(W);
        });
      }
      _($, ee);
    }, G = ($) => {
      var ee = W2();
      _($, ee);
    }, q = ($) => {
      var ee = Y2();
      _($, ee);
    }, oe = ($) => {
      var ee = K2(), ue = Xe(ee), W = h(ue, 2);
      go(W, () => e(m).id, (Y) => {
        F2(Y, {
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
          onanswer: y,
          onfail: S
        });
      }), X("click", ue, () => k(null)), _($, ee);
    }, ce = ($) => {
      var ee = nx(), ue = Xe(ee);
      {
        var W = (Ee) => {
          var Je = Z2();
          St(Je, 21, () => e(r).people, (ot) => ot.id, (ot, yt) => {
            var Ie = J2(), Ze = f(Ie);
            {
              var ge = (te) => {
                var Ae = G2();
                D(() => pe(Ae, "src", `/f/${e(yt).face ?? ""}`)), _(te, Ae);
              }, be = (te) => {
                var Ae = X2();
                _(te, Ae);
              };
              K(Ze, (te) => {
                e(yt).face ? te(ge) : te(be, -1);
              });
            }
            var Te = h(Ze, 2), je = f(Te), at = h(Te, 2), gt = f(at), Rt = h(at, 2);
            {
              var le = (te) => {
                var Ae = V2(), De = f(Ae);
                D((ct) => I(De, `${ct ?? ""} to check`), [() => ft(e(yt).unsure)]), _(te, Ae);
              };
              K(Rt, (te) => {
                e(yt).unsure && te(le);
              });
            }
            D(
              (te) => {
                I(je, e(yt).name), I(gt, `${te ?? ""} ${e(yt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(yt).photos)]
            ), X("click", Ie, () => k(e(yt).id)), _(ot, Ie);
          }), _(Ee, Je);
        };
        K(ue, (Ee) => {
          e(r).people.length && Ee(W);
        });
      }
      var Y = h(ue, 2);
      {
        var ne = (Ee) => {
          var Je = $2(), ot = h(f(Je), 4);
          St(ot, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (Ze) => Ze.grp, (Ze, ge) => {
            yu(Ze, {
              get group() {
                return e(ge);
              },
              get busy() {
                return e(o);
              },
              onanswer: y,
              onfail: S
            });
          });
          var yt = h(ot, 2);
          {
            var Ie = (Ze) => {
              var ge = Q2(), be = f(ge), Te = f(be);
              D((je) => I(Te, `Show all ${je ?? ""}`), [() => ft(e(v).pets.length)]), X("click", be, () => g(d, !0)), _(Ze, ge);
            };
            K(yt, (Ze) => {
              e(v).pets.length > a && !e(d) && Ze(Ie);
            });
          }
          _(Ee, Je);
        };
        K(Y, (Ee) => {
          e(v).pets.length && Ee(ne);
        });
      }
      var Z = h(Y, 2), fe = f(Z), Se = f(fe), he = h(fe, 2), ve = f(he);
      {
        var ye = (Ee) => {
          var Je = fn("Finding more photos of the people you named…");
          _(Ee, Je);
        }, Ue = (Ee) => {
          var Je = fn();
          D((ot) => I(Je, `${ot ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(v).likely.length)]), _(Ee, Je);
        }, Q = (Ee) => {
          var Je = fn("Everybody you seem to know has a name.");
          _(Ee, Je);
        };
        K(ve, (Ee) => {
          e(r).matching ? Ee(ye) : e(v).likely.length ? Ee(Ue, 1) : Ee(Q, -1);
        });
      }
      var _e = h(ve, 2);
      {
        var ie = (Ee) => {
          var Je = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(Ee, Je);
        };
        K(_e, (Ee) => {
          pn && Ee(ie);
        });
      }
      var me = h(he, 2);
      St(me, 17, () => e(w).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Je) => {
        yu(Ee, {
          get group() {
            return e(Je);
          },
          get busy() {
            return e(o);
          },
          onanswer: y,
          onfail: S
        });
      });
      var Ve = h(me, 2), $e = f(Ve);
      {
        var Ke = (Ee) => {
          var Je = ex();
          X("click", Je, () => g(c, e(c) + bc)), _(Ee, Je);
        };
        K($e, (Ee) => {
          e(w).length > e(c) && Ee(Ke);
        });
      }
      var Ce = h($e, 2);
      {
        var Qe = (Ee) => {
          var Je = tx(), ot = f(Je);
          D((yt) => I(ot, `Include ${yt ?? ""} who look like strangers`), [() => ft(e(v).others.length)]), X("click", Je, () => g(u, !0)), _(Ee, Je);
        };
        K(Ce, (Ee) => {
          e(v).others.length && !e(u) && Ee(Qe);
        });
      }
      D(() => I(Se, e(r).people.length ? "Who else is here" : "Who is here")), _($, ee);
    };
    K(F, ($) => {
      e(r) === null ? $(H) : !e(r).ready && pn ? $(G, 1) : e(r).ready ? e(m) ? $(oe, 3) : $(ce, -1) : $(q, 2);
    });
  }
  _(n, A), jt();
}
qt(["click"]);
Ev();
zi();
const sx = { "/accounts": hp, "/add": Xg, "/people": rx, "/out": k2 };
Dh(sx[location.pathname] ?? $y, { target: document.getElementById("app") });
