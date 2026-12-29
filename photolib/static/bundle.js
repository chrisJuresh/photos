var No = Array.isArray, bd = Array.prototype.indexOf, bo = Array.prototype.includes, Io = Array.from, _d = Object.defineProperty, Kr = Object.getOwnPropertyDescriptor, wd = Object.getOwnPropertyDescriptors, Bc = Object.prototype, yd = Array.prototype, Yl = Object.getPrototypeOf, wi = Object.isExtensible;
function kd(n) {
  return typeof n == "function";
}
const jt = () => {
};
function xd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Hc() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function Ul(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function yr(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Mn = 2, Qr = 4, Do = 8, qc = 1 << 24, ea = 16, na = 32, Ka = 64, wl = 128, ta = 512, _n = 1024, wn = 2048, fa = 4096, Ln = 8192, Kn = 16384, Ar = 32768, yl = 1 << 25, Ga = 65536, _o = 1 << 17, Sd = 1 << 18, ss = 1 << 19, Md = 1 << 20, Aa = 1 << 25, Er = 65536, wo = 1 << 21, Gr = 1 << 22, or = 1 << 23, kr = Symbol("$state"), Ed = Symbol("legacy props"), Td = Symbol(""), Yc = Symbol("attributes"), kl = Symbol("class"), xl = Symbol("style"), Sl = Symbol("text"), co = Symbol("form reset"), qs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Ad = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Uc(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Rd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Pd(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function zd(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Od() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Cd(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ld() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Nd(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Id() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Dd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Fd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function jd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Bd = 1, Hd = 2, Wc = 4, qd = 8, Yd = 16, Ud = 1, Wd = 4, Kd = 8, Gd = 16, Vd = 1, Xd = 2, Jd = 4, Kc = 1, Zd = 2, bn = Symbol("uninitialized"), Qd = "http://www.w3.org/1999/xhtml";
function $d() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ef() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function tf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Gc(n) {
  return n === this.v;
}
function nf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Vc(n) {
  return !nf(n, this.v);
}
const af = [];
function yi(n, t = !1, a = !1) {
  return uo(n, /* @__PURE__ */ new Map(), "", af, null, a);
}
function uo(n, t, a, r, s = null, o = !1) {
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
    if (No(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = uo(u, t, a, r, null, o));
      }
      return i;
    }
    if (Yl(n) === Bc) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = uo(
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
      return uo(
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
let An = null;
function $r(n) {
  An = n;
}
function Ot(n, t = !1, a) {
  An = {
    p: An,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Nt
    ),
    l: null
  };
}
function Ct(n) {
  var t = (
    /** @type {ComponentContext} */
    An
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      gu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, An = t.p, n ?? /** @type {T} */
  {};
}
function Xc() {
  return !0;
}
let _r = [];
function Jc() {
  var n = _r;
  _r = [], xd(n);
}
function ca(n) {
  if (_r.length === 0 && !Cs) {
    var t = _r;
    queueMicrotask(() => {
      t === _r && Jc();
    });
  }
  _r.push(n);
}
function rf() {
  for (; _r.length > 0; )
    Jc();
}
function Zc(n) {
  var t = Nt;
  if (t === null)
    return Ft.f |= or, n;
  if ((t.f & Ar) === 0 && (t.f & Qr) === 0)
    throw n;
  rr(n, t);
}
function rr(n, t) {
  if (!(t !== null && (t.f & Kn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & wl) !== 0) {
        if ((t.f & Ar) === 0)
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
const sf = -7169;
function un(n, t) {
  n.f = n.f & sf | t;
}
function Wl(n) {
  (n.f & ta) !== 0 || n.deps === null ? un(n, _n) : un(n, fa);
}
function Qc(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Mn) === 0 || (t.f & Er) === 0 || (t.f ^= Er, Qc(
        /** @type {Derived} */
        t.deps
      ));
}
function $c(n, t, a) {
  (n.f & wn) !== 0 ? t.add(n) : (n.f & fa) !== 0 && a.add(n), Qc(n.deps), un(n, _n);
}
let eo = !1;
function of(n) {
  var t = eo;
  try {
    return eo = !1, [n(), eo];
  } finally {
    eo = t;
  }
}
function Kl(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, ca(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let ki = !1;
function lf() {
  ki || (ki = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[co]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function cf(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  Ws(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function za(n) {
  var t = Ft, a = Nt;
  aa(null), Pa(null);
  try {
    return n();
  } finally {
    aa(t), Pa(a);
  }
}
function uf(n, t, a, r = a) {
  n.addEventListener(t, () => za(a));
  const s = (
    /** @type {any} */
    n[co]
  );
  s ? n[co] = () => {
    s(), r(!0);
  } : n[co] = () => r(!0), lf();
}
function eu(n) {
  let t = 0, a = Tr(0), r;
  return () => {
    Jl() && (e(a), Fo(() => (t === 0 && (r = fn(() => n(() => Ls(a)))), t += 1, () => {
      ca(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, Ls(a));
      });
    })));
  };
}
var df = Ga | ss;
function ff(n, t, a, r) {
  new vf(n, t, a, r);
}
class vf {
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
  #b = eu(() => (this.#d = Tr(this.#g), () => {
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
        Nt
      );
      l.b = this, l.f |= wl, r(o);
    }, this.parent = /** @type {Effect} */
    Nt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = ls(() => {
      this.#v();
    }, df);
  }
  #m() {
    try {
      this.#o = Qn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    ca(s), a && (this.#i = Qn(() => {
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
        tf();
        return;
      }
      a = !0, r && jd(), this.#i !== null && Sr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        rr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Qn(() => t(this.#e)), ca(() => {
      var a = this.#s = document.createDocumentFragment(), r = Ya();
      a.append(r), this.#o = this.#h(() => Qn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, Sr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Lt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Qn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ql(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Qn(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Lt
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
    $c(t, this.#f, this.#p);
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
    var a = Nt, r = Ft, s = An;
    Pa(this.#r), aa(this.#r), $r(this.#r.ctx);
    try {
      return lr.ensure(), t();
    } catch (o) {
      return Zc(o), null;
    } finally {
      Pa(a), aa(r), $r(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && Sr(this.#a, () => {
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
    this.#x(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, ca(() => {
      this.#u = !1, this.#d && es(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#b(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Lt?.is_fork ? (this.#o && Lt.skip_effect(this.#o), this.#a && Lt.skip_effect(this.#a), this.#i && Lt.skip_effect(this.#i), Lt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (jn(this.#o), this.#o = null), this.#a && (jn(this.#a), this.#a = null), this.#i && (jn(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Qn(() => {
            var i = (
              /** @type {Effect} */
              Nt
            );
            i.b = this, i.f |= wl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return rr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    ca(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        rr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => rr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function hf(n, t, a, r) {
  const s = Is;
  var o = n.filter((g) => !g.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Nt
  ), c = gf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Kn) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (x) {
        rr(x, i);
      }
      yo();
    }
  }
  var h = tu();
  if (a.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(a.map((g) => /* @__PURE__ */ pf(g))).then(d).catch((g) => rr(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), yo();
  }) : v();
}
function gf() {
  var n = (
    /** @type {Effect} */
    Nt
  ), t = Ft, a = An, r = (
    /** @type {Batch} */
    Lt
  );
  return function(o = !0) {
    Pa(n), aa(t), $r(a), o && (n.f & Kn) === 0 && (r?.activate(), r?.apply());
  };
}
function yo(n = !0) {
  Pa(null), aa(null), $r(null), n && Lt?.deactivate();
}
function tu() {
  var n = (
    /** @type {Effect} */
    Nt
  ), t = n.b, a = (
    /** @type {Batch} */
    Lt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function Is(n) {
  var t = Mn | wn;
  return Nt !== null && (Nt.f |= ss), {
    ctx: An,
    deps: null,
    effects: null,
    equals: Gc,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      bn
    ),
    wv: 0,
    parent: Nt,
    ac: null
  };
}
const Ts = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function pf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Nt
  );
  r === null && Rd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Tr(
    /** @type {V} */
    bn
  ), l = !Ft, i = /* @__PURE__ */ new Set();
  return zf(() => {
    var c = (
      /** @type {Effect} */
      Nt
    ), u = Hc();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (g) => {
        g !== qs && u.reject(g);
      }).finally(yo);
    } catch (g) {
      u.reject(g), yo();
    }
    var d = (
      /** @type {Batch} */
      Lt
    );
    if (l) {
      if ((c.f & Ar) !== 0)
        var h = tu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Ts);
      else
        for (const g of i.values())
          g.reject(Ts);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (g, x = void 0) => {
      h?.(), i.delete(u), x !== Ts && (d.activate(), x ? (o.f |= or, es(o, x)) : ((o.f & or) !== 0 && (o.f ^= or), es(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Ws(() => {
    for (const c of i)
      c.reject(Ts);
  }), new Promise((c) => {
    function u(d) {
      function h() {
        d === s ? c(o) : u(s);
      }
      d.then(h, h);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(n) {
  const t = /* @__PURE__ */ Is(n);
  return wu(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ys(n) {
  const t = /* @__PURE__ */ Is(n);
  return t.equals = Vc, t;
}
function mf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      jn(
        /** @type {Effect} */
        t[a]
      );
  }
}
function Gl(n) {
  var t, a = Nt, r = n.parent;
  if (!Va && r !== null && n.v !== bn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Kn | Ln)) !== 0)
    return $d(), n.v;
  Pa(r);
  try {
    n.f &= ~Er, mf(n), t = Su(n);
  } finally {
    Pa(a);
  }
  return t;
}
function nu(n) {
  var t = Gl(n);
  if (!n.equals(t) && (n.wv = ku(), (!Lt?.is_fork || n.deps === null) && (Lt !== null ? (Lt.capture(n, t, !0), Ml?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    un(n, _n);
    return;
  }
  Va || (ua !== null ? (Jl() || Lt?.is_fork) && ua.set(n, t) : Wl(n));
}
function bf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && za(() => {
        t.ac.abort(qs), t.ac = null;
      }), t.fn !== null && (t.teardown = jt), Ds(t, 0), Zl(t));
}
function au(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && ts(t);
}
let Zo = null, Ir = null, Lt = null, Ml = null, ua = null, El = null, Cs = !1, Qo = !1, Yr = null, fo = null;
var xi = 0;
let _f = 1;
class lr {
  id = _f++;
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
    Ir === null ? Zo = Ir = this : (Ir.#t = this, this.#n = Ir), Ir = this;
  }
  #b() {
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
        un(s, wn), a(s);
      for (s of r.m)
        un(s, fa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, xi++ > 1e3 && (this.#h(), yf());
    for (const c of this.#c)
      this.#u.delete(c), un(c, wn), this.schedule(c);
    for (const c of this.#u)
      un(c, fa), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Yr = [], r = [], s = fo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw ou(c), this.#b() || this.discard(), u;
      }
    if (Lt = null, s.length > 0) {
      var o = lr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Yr = null, fo = null, this.#b()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        su(c, u);
      s.length > 0 && /** @type {unknown} */
      Lt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(r), this.#v(a), l.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Ml = this, Si(r), Si(a), Ml = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Lt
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
    t.f ^= _n;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (na | Ka)) !== 0, i = l && (o & _n) !== 0, c = i || (o & Ln) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= _n : (o & Qr) !== 0 ? a.push(s) : Ks(s) && ((o & ea) !== 0 && this.#u.add(s), ts(s));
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
      if (s !== null && !((r.f & Mn) !== 0 && (r.f & (wn | fa)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Mn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Gr | ea) && !this.async_deriveds.has(l) && (this.#u.delete(l), un(l, wn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Lt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      $c(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== bn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & or) === 0 && (this.current.set(t, [a, r]), ua?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Lt = this;
  }
  deactivate() {
    Lt = null, ua = null;
  }
  flush() {
    try {
      Qo = !0, Lt = this, this.#m();
    } finally {
      xi = 0, El = null, Yr = null, fo = null, Qo = !1, Lt = null, ua = null, xr.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Ts);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let h = Zo; h !== null; h = h.#t) {
      var t = h.id < this.id, a = [];
      for (const [v, [g, x]] of this.current) {
        if (h.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            h.current.get(v)[0]
          );
          if (t && g !== r)
            h.current.set(v, [g, x]);
          else
            continue;
        }
        a.push(v);
      }
      if (t)
        for (const [v, g] of this.async_deriveds) {
          const x = h.async_deriveds.get(v);
          x && g.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...h.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        h.current.get(v)[1]
      );
      if (!(!h.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && h.discard();
        else if (a.length > 0) {
          if (t)
            for (const v of this.#p)
              h.unskip_effect(v, (g) => {
                (g.f & (ea | Gr)) !== 0 ? h.schedule(g) : h.#v([g]);
              });
          h.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            ru(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...h.current].filter(([v, g]) => {
            const x = this.current.get(v);
            return x ? x[0] !== g[0] || x[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (Kn | Ln | _o)) === 0 && Vl(v, u, i) && ((v.f & (Gr | ea)) !== 0 ? (un(v, wn), h.schedule(v)) : h.#c.add(v));
          if (h.#s.length > 0 && !h.#d) {
            h.apply();
            for (var d of h.#s)
              h.#y(d, [], []);
            h.#s = [];
          }
          h.deactivate();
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
    this.#d || (this.#d = !0, ca(() => {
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
    return (this.#i ??= Hc()).promise;
  }
  static ensure() {
    if (Lt === null) {
      const t = Lt = new lr();
      !Qo && !Cs && ca(() => {
        t.#e || t.flush();
      });
    }
    return Lt;
  }
  apply() {
    {
      ua = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (El = t, t.b?.is_pending && (t.f & (Qr | Do | qc)) !== 0 && (t.f & Ar) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Yr !== null && a === Nt && (Ft === null || (Ft.f & Mn) === 0))
        return;
      if ((r & (Ka | na)) !== 0) {
        if ((r & _n) === 0)
          return;
        a.f ^= _n;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? Zo = a : t.#t = a, a === null ? Ir = t : a.#n = t, this.linked = !1;
    }
  }
}
function wf(n) {
  var t = Cs;
  Cs = !0;
  try {
    for (var a; ; ) {
      if (rf(), Lt === null)
        return (
          /** @type {T} */
          a
        );
      Lt.flush();
    }
  } finally {
    Cs = t;
  }
}
function yf() {
  try {
    Ld();
  } catch (n) {
    rr(n, El);
  }
}
let Da = null;
function Si(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (Kn | Ln)) === 0 && Ks(r) && (Da = /* @__PURE__ */ new Set(), ts(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && mu(r), Da?.size > 0)) {
        xr.clear();
        for (const s of Da) {
          if ((s.f & (Kn | Ln)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Da.has(l) && (Da.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Kn | Ln)) === 0 && ts(c);
          }
        }
        Da.clear();
      }
    }
    Da = null;
  }
}
function ru(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Mn) !== 0 ? ru(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Gr | ea)) !== 0 && (o & wn) === 0 && Vl(s, t, r) && (un(s, wn), Xl(
        /** @type {Effect} */
        s
      ));
    }
}
function Vl(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (bo.call(t, s))
        return !0;
      if ((s.f & Mn) !== 0 && Vl(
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
function Xl(n) {
  Lt.schedule(n);
}
function su(n, t) {
  if (!((n.f & na) !== 0 && (n.f & _n) !== 0)) {
    (n.f & wn) !== 0 ? t.d.push(n) : (n.f & fa) !== 0 && t.m.push(n), un(n, _n);
    for (var a = n.first; a !== null; )
      su(a, t), a = a.next;
  }
}
function ou(n) {
  un(n, _n);
  for (var t = n.first; t !== null; )
    ou(t), t = t.next;
}
let ko = /* @__PURE__ */ new Set();
const xr = /* @__PURE__ */ new Map();
let lu = !1;
function Tr(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Gc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function $(n, t) {
  const a = Tr(n);
  return wu(a), a;
}
// @__NO_SIDE_EFFECTS__
function kf(n, t = !1, a = !0) {
  const r = Tr(n);
  return t || (r.equals = Vc), r;
}
function w(n, t, a = !1) {
  Ft !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!da || (Ft.f & _o) !== 0) && Xc() && (Ft.f & (Mn | ea | Gr | _o)) !== 0 && (Ra === null || !Ra.has(n)) && Fd();
  let r = a ? Dt(t) : t;
  return es(n, r, fo);
}
function es(n, t, a = null) {
  if (!n.equals(t)) {
    xr.set(n, Va ? t : n.v);
    var r = lr.ensure();
    if (r.capture(n, t), (n.f & Mn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & wn) !== 0 && Gl(s), ua === null && Wl(s);
    }
    n.wv = ku(), cu(n, wn, a), Nt !== null && (Nt.f & _n) !== 0 && (Nt.f & (na | Ka)) === 0 && (Jn === null ? Lf([n]) : Jn.push(n)), !r.is_fork && ko.size > 0 && !lu && xf();
  }
  return t;
}
function xf() {
  lu = !1;
  for (const n of ko) {
    (n.f & _n) !== 0 && un(n, fa);
    let t;
    try {
      t = Ks(n);
    } catch {
      t = !0;
    }
    t && ts(n);
  }
  ko.clear();
}
function iu(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return w(n, a), r;
}
function Ls(n) {
  w(n, n.v + 1);
}
function cu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & wn) === 0;
      if (c && un(l, t), (i & _o) !== 0)
        ko.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Mn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        ua?.delete(u), (i & Er) === 0 && (i & ta && (Nt === null || (Nt.f & wo) === 0) && (l.f |= Er), cu(u, fa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & ea) !== 0 && Da !== null && Da.add(d), a !== null ? a.push(d) : Xl(d);
      }
    }
}
function Dt(n) {
  if (typeof n != "object" || n === null || kr in n)
    return n;
  const t = Yl(n);
  if (t !== Bc && t !== yd)
    return n;
  var a = /* @__PURE__ */ new Map(), r = No(n), s = /* @__PURE__ */ $(0), o = Mr, l = (i) => {
    if (Mr === o)
      return i();
    var c = Ft, u = Mr;
    aa(null), Ti(o);
    var d = i();
    return aa(c), Ti(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Id();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ $(u.value);
          return a.set(c, h), h;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ $(bn));
            a.set(c, d), Ls(s);
          }
        } else
          w(u, bn), Ls(s);
        return !0;
      },
      get(i, c, u) {
        if (c === kr)
          return n;
        var d = a.get(c), h = c in i;
        if (d === void 0 && (!h || Kr(i, c)?.writable) && (d = l(() => {
          var g = Dt(h ? i[c] : bn), x = /* @__PURE__ */ $(g);
          return x;
        }), a.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === bn ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var h = a.get(c), v = h?.v;
          if (h !== void 0 && v !== bn)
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
        if (c === kr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== bn || Reflect.has(i, c);
        if (u !== void 0 || Nt !== null && (!d || Kr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Dt(i[c]) : bn, g = /* @__PURE__ */ $(v);
            return g;
          }), a.set(c, u));
          var h = e(u);
          if (h === bn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var h = a.get(c), v = c in i;
        if (r && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          h.v; g += 1) {
            var x = a.get(g + "");
            x !== void 0 ? w(x, bn) : g in i && (x = l(() => /* @__PURE__ */ $(bn)), a.set(g + "", x));
          }
        if (h === void 0)
          (!v || Kr(i, c)?.writable) && (h = l(() => /* @__PURE__ */ $(void 0)), w(h, Dt(u)), a.set(c, h));
        else {
          v = h.v !== bn;
          var m = l(() => Dt(u));
          w(h, m);
        }
        var b = Reflect.getOwnPropertyDescriptor(i, c);
        if (b?.set && b.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var S = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= S.v && w(S, M + 1);
          }
          Ls(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((h) => {
          var v = a.get(h);
          return v === void 0 || v.v !== bn;
        });
        for (var [u, d] of a)
          d.v !== bn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Dd();
      }
    }
  );
}
function Mi(n) {
  try {
    if (n !== null && typeof n == "object" && kr in n)
      return n[kr];
  } catch {
  }
  return n;
}
function Sf(n, t) {
  return Object.is(Mi(n), Mi(t));
}
var sn, uu, du, fu, vu;
function Mf() {
  if (sn === void 0) {
    sn = window, uu = document, du = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    fu = Kr(t, "firstChild").get, vu = Kr(t, "nextSibling").get, wi(n) && (n[kl] = void 0, n[Yc] = null, n[xl] = void 0, n.__e = void 0), wi(a) && (a[Sl] = void 0);
  }
}
function Ya(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function Fa(n) {
  return (
    /** @type {TemplateNode | null} */
    fu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function Us(n) {
  return (
    /** @type {TemplateNode | null} */
    vu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ Fa(n);
}
function Qe(n, t = !1) {
  {
    var a = /* @__PURE__ */ Fa(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ Us(a) : a;
  }
}
function p(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Us(r);
  return r;
}
function Ef(n) {
  n.textContent = "";
}
function hu() {
  return !1;
}
function Tf(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Af(n) {
  Nt === null && (Ft === null && Cd(), Od()), Va && zd();
}
function Rf(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function Xa(n, t) {
  var a = Nt;
  a !== null && (a.f & Ln) !== 0 && (n |= Ln);
  var r = {
    ctx: An,
    deps: null,
    nodes: null,
    f: n | wn | ta,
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
  Lt?.register_created_effect(r);
  var s = r;
  if ((n & Qr) !== 0)
    Yr !== null ? Yr.push(r) : lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      ts(r);
    } catch (l) {
      throw jn(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ss) === 0 && (s = s.first, (n & ea) !== 0 && (n & Ga) !== 0 && s !== null && (s.f |= Ga));
  }
  if (s !== null && (s.parent = a, a !== null && Rf(s, a), Ft !== null && (Ft.f & Mn) !== 0 && (n & Ka) === 0)) {
    var o = (
      /** @type {Derived} */
      Ft
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Jl() {
  return Ft !== null && !da;
}
function Ws(n) {
  const t = Xa(Do, null);
  return un(t, _n), t.teardown = n, t;
}
function Pt(n) {
  Af();
  var t = (
    /** @type {Effect} */
    Nt.f
  ), a = !Ft && (t & na) !== 0 && An !== null && !An.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      An
    );
    (r.e ??= []).push(n);
  } else
    return gu(n);
}
function gu(n) {
  return Xa(Qr | Md, n);
}
function Pf(n) {
  lr.ensure();
  const t = Xa(Ka | ss, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? Sr(t, () => {
      jn(t), r(void 0);
    }) : (jn(t), r(void 0));
  });
}
function os(n) {
  return Xa(Qr, n);
}
function zf(n) {
  return Xa(Gr | ss, n);
}
function Fo(n, t = 0) {
  return Xa(Do | t, n);
}
function F(n, t = [], a = [], r = []) {
  hf(r, t, a, (s) => {
    Xa(Do, () => {
      n(...s.map(e));
    });
  });
}
function ls(n, t = 0) {
  var a = Xa(ea | t, n);
  return a;
}
function Qn(n) {
  return Xa(na | ss, n);
}
function pu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = Va, r = Ft;
    Ei(!0), aa(null);
    try {
      t.call(null);
    } finally {
      Ei(a), aa(r);
    }
  }
}
function Zl(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && za(() => {
      s.abort(qs);
    });
    var r = a.next;
    (a.f & Ka) !== 0 ? a.parent = null : jn(a, t), a = r;
  }
}
function Of(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & na) === 0 && jn(t), t = a;
  }
}
function jn(n, t = !0) {
  var a = !1;
  (t || (n.f & Sd) !== 0) && n.nodes !== null && n.nodes.end !== null && (Cf(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= yl, Zl(n, t && !a), Ds(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  pu(n), n.f ^= yl, n.f |= Kn;
  var s = n.parent;
  s !== null && s.first !== null && mu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Cf(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ Us(n);
    n.remove(), n = a;
  }
}
function mu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function Sr(n, t, a = !0) {
  var r = [];
  bu(n, r, !0);
  var s = () => {
    a && jn(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function bu(n, t, a) {
  if ((n.f & Ln) === 0) {
    n.f ^= Ln;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ka) === 0) {
        var l = (s.f & Ga) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & na) !== 0 && (n.f & ea) !== 0;
        bu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function xo(n) {
  _u(n, !0);
}
function _u(n, t) {
  if ((n.f & Ln) !== 0) {
    n.f ^= Ln, (n.f & _n) === 0 && (un(n, wn), lr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & Ga) !== 0 || (a.f & na) !== 0;
      _u(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Ql(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ Us(a);
      t.append(a), a = s;
    }
}
let vo = !1, Va = !1;
function Ei(n) {
  Va = n;
}
let Ft = null, da = !1;
function aa(n) {
  Ft = n;
}
let Nt = null;
function Pa(n) {
  Nt = n;
}
let Ra = null;
function wu(n) {
  Ft !== null && (Ra ??= /* @__PURE__ */ new Set()).add(n);
}
let Dn = null, Wn = 0, Jn = null;
function Lf(n) {
  Jn = n;
}
let yu = 1, wr = 0, Mr = wr;
function Ti(n) {
  Mr = n;
}
function ku() {
  return ++yu;
}
function Ks(n) {
  var t = n.f;
  if ((t & wn) !== 0)
    return !0;
  if (t & Mn && (n.f &= ~Er), (t & fa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Ks(
        /** @type {Derived} */
        o
      ) && nu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & ta) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ua === null && un(n, _n);
  }
  return !1;
}
function xu(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Ra !== null && Ra.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Mn) !== 0 ? xu(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? un(o, wn) : (o.f & _n) !== 0 && un(o, fa), Xl(
        /** @type {Effect} */
        o
      ));
    }
}
function Su(n) {
  var t = Dn, a = Wn, r = Jn, s = Ft, o = Ra, l = An, i = da, c = Mr, u = n.f;
  Dn = /** @type {null | Value[]} */
  null, Wn = 0, Jn = null, Ft = (u & (na | Ka)) === 0 ? n : null, Ra = null, $r(n.ctx), da = !1, Mr = ++wr, n.ac !== null && (za(() => {
    n.ac.abort(qs);
  }), n.ac = null);
  try {
    n.f |= wo;
    var d = (
      /** @type {Function} */
      n.fn
    ), h = d();
    n.f |= Ar;
    var v = n.deps, g = Lt?.is_fork;
    if (Dn !== null) {
      var x;
      if (g || Ds(n, Wn), v !== null && Wn > 0)
        for (v.length = Wn + Dn.length, x = 0; x < Dn.length; x++)
          v[Wn + x] = Dn[x];
      else
        n.deps = v = Dn;
      if (Jl() && (n.f & ta) !== 0)
        for (x = Wn; x < v.length; x++)
          (v[x].reactions ??= []).push(n);
    } else !g && v !== null && Wn < v.length && (Ds(n, Wn), v.length = Wn);
    if (Xc() && Jn !== null && !da && v !== null && (n.f & (Mn | fa | wn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Jn.length; x++)
        xu(
          Jn[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (wr++, s.deps !== null)
        for (let m = 0; m < a; m += 1)
          s.deps[m].rv = wr;
      if (t !== null)
        for (const m of t)
          m.rv = wr;
      Jn !== null && (r === null ? r = Jn : r.push(.../** @type {Source[]} */
      Jn));
    }
    return (n.f & or) !== 0 && (n.f ^= or), h;
  } catch (m) {
    return Zc(m);
  } finally {
    n.f ^= wo, Dn = t, Wn = a, Jn = r, Ft = s, Ra = o, $r(l), da = i, Mr = c;
  }
}
function Nf(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = bd.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Mn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Dn === null || !bo.call(Dn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & ta) !== 0 && (o.f ^= ta, o.f &= ~Er), o.v !== bn && Wl(o), o.ac !== null && za(() => {
      o.ac.abort(qs), o.ac = null, un(o, wn);
    }), bf(o), Ds(o, 0);
  }
}
function Ds(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Nf(n, a[r]);
}
function ts(n) {
  var t = n.f;
  if ((t & Kn) === 0) {
    un(n, _n);
    var a = Nt, r = vo;
    Nt = n, vo = (t & (na | Ka)) === 0;
    try {
      (t & (ea | qc)) !== 0 ? Of(n) : Zl(n), pu(n);
      var s = Su(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = yu;
      var o;
    } finally {
      vo = r, Nt = a;
    }
  }
}
async function ir() {
  await Promise.resolve(), wf();
}
function e(n) {
  var t = n.f, a = (t & Mn) !== 0;
  if (Ft !== null && !da) {
    var r = Nt !== null && (Nt.f & Kn) !== 0;
    if (!r && (Ra === null || !Ra.has(n))) {
      var s = Ft.deps;
      if ((Ft.f & wo) !== 0)
        n.rv < wr && (n.rv = wr, Dn === null && s !== null && s[Wn] === n ? Wn++ : Dn === null ? Dn = [n] : Dn.push(n));
      else {
        Ft.deps ??= [], bo.call(Ft.deps, n) || Ft.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Ft] : bo.call(o, Ft) || o.push(Ft);
      }
    }
  }
  if (Va && xr.has(n))
    return xr.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (Va) {
      var i = l.v;
      return ((l.f & _n) === 0 && l.reactions !== null || Eu(l)) && (i = Gl(l)), xr.set(l, i), i;
    }
    var c = (l.f & ta) === 0 && !da && Ft !== null && (vo || (Ft.f & ta) !== 0), u = (l.f & Ar) === 0;
    Ks(l) && (c && (l.f |= ta), nu(l)), c && !u && (au(l), Mu(l));
  }
  if (ua?.has(n))
    return ua.get(n);
  if ((n.f & or) !== 0)
    throw n.v;
  return n.v;
}
function Mu(n) {
  if (n.f |= ta, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Mn) !== 0 && (t.f & ta) === 0 && (au(
        /** @type {Derived} */
        t
      ), Mu(
        /** @type {Derived} */
        t
      ));
}
function Eu(n) {
  if (n.v === bn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (xr.has(t) || (t.f & Mn) !== 0 && Eu(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function fn(n) {
  var t = da;
  try {
    return da = !0, n();
  } finally {
    da = t;
  }
}
const If = ["touchstart", "touchmove"];
function Df(n) {
  return If.includes(n);
}
const As = Symbol("events"), Tu = /* @__PURE__ */ new Set(), Tl = /* @__PURE__ */ new Set();
function Au(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Al.call(t, o), !o.cancelBubble)
      return za(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? ca(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Ff(n, t, a, r = {}) {
  var s = Au(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function zt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = Au(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Ws(() => {
    t.removeEventListener(n, l, o);
  });
}
function V(n, t, a) {
  (t[As] ??= {})[n] = a;
}
function It(n) {
  for (var t = 0; t < n.length; t++)
    Tu.add(n[t]);
  for (var a of Tl)
    a(n);
}
let Ai = null;
function Al(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Ai = n;
  var l = 0, i = Ai === n && n[As];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[As] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    _d(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Ft, h = Nt;
    aa(null), Pa(null);
    try {
      for (var v, g = []; o !== null && o !== t; ) {
        try {
          var x = o[As]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (m) {
          v ? g.push(m) : v = m;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let m of g)
          queueMicrotask(() => {
            throw m;
          });
        throw v;
      }
    } finally {
      n[As] = t, delete n.currentTarget, aa(d), Pa(h);
    }
  }
}
const jf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Bf(n) {
  return (
    /** @type {string} */
    jf?.createHTML(n) ?? n
  );
}
function Ru(n) {
  var t = Tf("template");
  return t.innerHTML = Bf(n.replaceAll("<!>", "<!---->")), t.content;
}
function ns(n, t) {
  var a = (
    /** @type {Effect} */
    Nt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function E(n, t) {
  var a = (t & Kc) !== 0, r = (t & Zd) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ru(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Fa(s)));
    var l = (
      /** @type {TemplateNode} */
      r || du ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Fa(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      ns(i, c);
    } else
      ns(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Hf(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Kc) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Ru(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Fa(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Fa(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Fa(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Fa(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Fa(u)
      ), h = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      ns(d, h);
    } else
      ns(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Bn(n, t) {
  return /* @__PURE__ */ Hf(n, t, "svg");
}
function an(n = "") {
  {
    var t = Ya(n + "");
    return ns(t, t), t;
  }
}
function Fn() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = Ya();
  return n.append(t, a), ns(t, a), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Rl = !0;
function j(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Sl] ??= n.nodeValue) && (n[Sl] = a, n.nodeValue = `${a}`);
}
function qf(n, t) {
  return Yf(n, t);
}
const to = /* @__PURE__ */ new Map();
function Yf(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Mf();
  var c = void 0, u = Pf(() => {
    var d = a ?? t.appendChild(Ya());
    ff(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Ot({});
        var x = (
          /** @type {ComponentContext} */
          An
        );
        o && (x.c = o), s && (r.$$events = s), Rl = l, c = n(g, r) || {}, Rl = !0, Ct();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var x = 0; x < g.length; x++) {
        var m = g[x];
        if (!h.has(m)) {
          h.add(m);
          var b = Df(m);
          for (const O of [t, document]) {
            var S = to.get(O);
            S === void 0 && (S = /* @__PURE__ */ new Map(), to.set(O, S));
            var M = S.get(m);
            M === void 0 ? (O.addEventListener(m, Al, { passive: b }), S.set(m, 1)) : S.set(m, M + 1);
          }
        }
      }
    };
    return v(Io(Tu)), Tl.add(v), () => {
      for (var g of h)
        for (const b of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            to.get(b)
          ), m = (
            /** @type {number} */
            x.get(g)
          );
          --m == 0 ? (b.removeEventListener(g, Al), x.delete(g), x.size === 0 && to.delete(b)) : x.set(g, m);
        }
      Tl.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Uf.set(c, u), c;
}
let Uf = /* @__PURE__ */ new WeakMap();
class jo {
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
        xo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (xo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (jn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Ql(l, u), u.append(Ya()), this.#t.set(o, { effect: l, fragment: u });
          } else
            jn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), Sr(l, i, !1)) : i();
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
      a.includes(r) || (jn(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Lt
    ), s = hu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Ya();
        o.append(l), this.#t.set(t, {
          effect: Qn(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Qn(() => a(this.anchor))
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
function G(n, t, a = !1) {
  var r = new jo(n), s = a ? Ga : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  ls(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Wf = Symbol("NaN");
function Fs(n, t, a) {
  var r = new jo(n);
  ls(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Wf), r.ensure(s, a);
  });
}
function ia(n, t) {
  return t;
}
function Kf(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let h = t[i];
    Sr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Pl(n, Io(o.done)), v.delete(o), v.size === 0 && (n.outrogroups = null);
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
      Ef(d), d.append(u), n.items.clear();
    }
    Pl(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Pl(n, t, a = !0) {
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
      o.f |= Aa;
      const l = document.createDocumentFragment();
      Ql(o, l);
    } else
      jn(t[s], a);
  }
}
var Ri;
function kt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Wc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(Ya());
  }
  var d = null, h = /* @__PURE__ */ Ys(() => {
    var O = a();
    return (
      /** @type {V[]} */
      No(O) ? O : O == null ? [] : Io(O)
    );
  }), v, g = /* @__PURE__ */ new Map(), x = !0;
  function m(O) {
    (M.effect.f & Kn) === 0 && (M.pending.delete(O), M.fallback = d, Gf(M, v, l, t, r), d !== null && (v.length === 0 ? (d.f & Aa) === 0 ? xo(d) : (d.f ^= Aa, Rs(d, null, l)) : Sr(d, () => {
      d = null;
    })));
  }
  function b(O) {
    M.pending.delete(O);
  }
  var S = ls(() => {
    v = /** @type {V[]} */
    e(h);
    for (var O = v.length, C = /* @__PURE__ */ new Set(), B = (
      /** @type {Batch} */
      Lt
    ), A = hu(), z = 0; z < O; z += 1) {
      var N = v[z], I = r(N, z), k = x ? null : i.get(I);
      k ? (k.v && es(k.v, N), k.i && es(k.i, z), A && B.unskip_effect(k.e)) : (k = Vf(
        i,
        x ? l : Ri ??= Ya(),
        N,
        I,
        z,
        s,
        t,
        a
      ), x || (k.e.f |= Aa), i.set(I, k)), C.add(I);
    }
    if (O === 0 && o && !d && (x ? d = Qn(() => o(l)) : (d = Qn(() => o(Ri ??= Ya())), d.f |= Aa)), O > C.size && Pd(), !x)
      if (g.set(B, C), A) {
        for (const [R, D] of i)
          C.has(R) || B.skip_effect(D.e);
        B.oncommit(m), B.ondiscard(b);
      } else
        m(B);
    e(h);
  }), M = { effect: S, items: i, pending: g, outrogroups: null, fallback: d };
  x = !1;
}
function Ss(n) {
  for (; n !== null && (n.f & na) === 0; )
    n = n.next;
  return n;
}
function Gf(n, t, a, r, s) {
  var o = (r & qd) !== 0, l = t.length, i = n.items, c = Ss(n.effect.first), u, d = null, h, v = [], g = [], x, m, b, S;
  if (o)
    for (S = 0; S < l; S += 1)
      x = t[S], m = s(x, S), b = /** @type {EachItem} */
      i.get(m).e, (b.f & Aa) === 0 && (b.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(b));
  for (S = 0; S < l; S += 1) {
    if (x = t[S], m = s(x, S), b = /** @type {EachItem} */
    i.get(m).e, n.outrogroups !== null)
      for (const k of n.outrogroups)
        k.pending.delete(b), k.done.delete(b);
    if ((b.f & Ln) !== 0 && (xo(b), o && (b.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & Aa) !== 0)
      if (b.f ^= Aa, b === c)
        Rs(b, null, a);
      else {
        var M = d ? d.next : c;
        b === n.effect.last && (n.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), tr(n, d, b), tr(n, b, M), Rs(b, M, a), d = b, v = [], g = [], c = Ss(d.next);
        continue;
      }
    if (b !== c) {
      if (u !== void 0 && u.has(b)) {
        if (v.length < g.length) {
          var O = g[0], C;
          d = O.prev;
          var B = v[0], A = v[v.length - 1];
          for (C = 0; C < v.length; C += 1)
            Rs(v[C], O, a);
          for (C = 0; C < g.length; C += 1)
            u.delete(g[C]);
          tr(n, B.prev, A.next), tr(n, d, B), tr(n, A, O), c = O, d = A, S -= 1, v = [], g = [];
        } else
          u.delete(b), Rs(b, c, a), tr(n, b.prev, b.next), tr(n, b, d === null ? n.effect.first : d.next), tr(n, d, b), d = b;
        continue;
      }
      for (v = [], g = []; c !== null && c !== b; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = Ss(c.next);
      if (c === null)
        continue;
    }
    (b.f & Aa) === 0 && v.push(b), d = b, c = Ss(b.next);
  }
  if (n.outrogroups !== null) {
    for (const k of n.outrogroups)
      k.pending.size === 0 && (Pl(n, Io(k.done)), n.outrogroups?.delete(k));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (b of u)
        (b.f & Ln) === 0 && z.push(b);
    for (; c !== null; )
      (c.f & Ln) === 0 && c !== n.fallback && z.push(c), c = Ss(c.next);
    var N = z.length;
    if (N > 0) {
      var I = (r & Wc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (S = 0; S < N; S += 1)
          z[S].nodes?.a?.measure();
        for (S = 0; S < N; S += 1)
          z[S].nodes?.a?.fix();
      }
      Kf(n, z, I);
    }
  }
  o && ca(() => {
    if (h !== void 0)
      for (b of h)
        b.nodes?.a?.apply();
  });
}
function Vf(n, t, a, r, s, o, l, i) {
  var c = (l & Bd) !== 0 ? (l & Yd) === 0 ? /* @__PURE__ */ kf(a, !1, !1) : Tr(a) : null, u = (l & Hd) !== 0 ? Tr(s) : null;
  return {
    v: c,
    i: u,
    e: Qn(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function Rs(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Aa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Us(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function tr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Gs(n, t, ...a) {
  var r = new jo(n);
  ls(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Ga);
}
function Xf(n, t, a) {
  var r = new jo(n);
  ls(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Ga);
}
const Jf = () => performance.now(), ja = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Jf(),
  tasks: /* @__PURE__ */ new Set()
};
function Pu() {
  const n = ja.now();
  ja.tasks.forEach((t) => {
    t.c(n) || (ja.tasks.delete(t), t.f());
  }), ja.tasks.size !== 0 && ja.tick(Pu);
}
function Zf(n) {
  let t;
  return ja.tasks.size === 0 && ja.tick(Pu), {
    promise: new Promise((a) => {
      ja.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      ja.tasks.delete(t);
    }
  };
}
function no(n, t) {
  za(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Qf(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Pi(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Qf(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const $f = (n) => n;
function ev(n, t, a) {
  var r = (
    /** @type {Effect} */
    Nt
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
        i = So(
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
        var { position: u, width: d, height: h } = getComputedStyle(n);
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
          }, v.position = "absolute", v.width = d, v.height = h;
          var g = n.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var x = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${x}` : x;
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
function va(n, t, a, r) {
  var s = (n & Vd) !== 0, o = (n & Xd) !== 0, l = s && o, i = (n & Jd) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, h = t.style.overflow, v, g;
  function x() {
    return za(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var m = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = So(
        t,
        x(),
        g,
        1,
        () => {
          no(t, "introstart");
        },
        () => {
          no(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = h;
        }
      );
    },
    out(O) {
      if (!o) {
        O?.(), u = void 0;
        return;
      }
      t.inert = !0, g = So(
        t,
        x(),
        v,
        0,
        () => {
          no(t, "outrostart");
        },
        () => {
          no(t, "outroend"), O?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, b = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Nt
  );
  if ((b.nodes.t ??= []).push(m), s && Rl) {
    var S = i;
    if (!S) {
      for (var M = (
        /** @type {Effect | null} */
        b.parent
      ); M && (M.f & Ga) !== 0; )
        for (; (M = M.parent) && (M.f & ea) === 0; )
          ;
      S = !M || (M.f & Ar) !== 0;
    }
    S && os(() => {
      fn(() => m.in());
    });
  }
}
function So(n, t, a, r, s, o) {
  var l = r === 1;
  if (kd(t)) {
    var i, c = !1;
    return ca(() => {
      if (!c) {
        var S = t({ direction: l ? "in" : "out" });
        i = So(n, S, a, r, s, o);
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
      abort: jt,
      deactivate: jt,
      reset: jt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: h, easing: v = $f } = t;
  var g = [];
  if (l && a === void 0 && (h && h(0, 1), d)) {
    var x = Pi(d(0, 1));
    g.push(x, x);
  }
  var m = () => 1 - r, b = n.animate(g, { duration: u, fill: "forwards" });
  return b.onfinish = () => {
    b.cancel(), s();
    var S = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - S, O = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), C = [];
    if (O > 0) {
      var B = !1;
      if (d)
        for (var A = Math.ceil(O / 16.666666666666668), z = 0; z <= A; z += 1) {
          var N = S + M * v(z / A), I = Pi(d(N, 1 - N));
          C.push(I), B ||= I.overflow === "hidden";
        }
      B && (n.style.overflow = "hidden"), m = () => {
        var k = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          b.currentTime
        );
        return S + M * v(k / O);
      }, h && Zf(() => {
        if (b.playState !== "running") return !1;
        var k = m();
        return h(k, 1 - k), !0;
      });
    }
    b = n.animate(C, { duration: O, fill: "forwards" }), b.onfinish = () => {
      m = () => r, h?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      b && (b.cancel(), b.effect = null, b.onfinish = jt);
    },
    deactivate: () => {
      o = jt;
    },
    reset: () => {
      r === 0 && h?.(1, 0);
    },
    t: () => m()
  };
}
function pn(n, t, a) {
  os(() => {
    var r = fn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function zu(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = zu(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function tv() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = zu(n)) && (r && (r += " "), r += t);
  return r;
}
function Bo(n) {
  return typeof n == "object" ? tv(n) : n ?? "";
}
const zi = [...` 	
\r\f \v\uFEFF`];
function nv(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || zi.includes(r[l - 1])) && (i === r.length || zi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Oi(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function av(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Oi(r)), s && (a += Oi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Xe(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[kl]
  );
  if (l !== a || l === void 0) {
    var i = nv(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[kl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function $o(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Ht(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[xl]
  );
  if (s !== t) {
    var o = av(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[xl] = t;
  } else r && (Array.isArray(r) ? ($o(n, a?.[0], r[0]), $o(n, a?.[1], r[1], "important")) : $o(n, a, r));
  return r;
}
function Ps(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!No(t))
      return ef();
    for (var r of n.options)
      r.selected = t.includes(Ci(r));
    return;
  }
  for (r of n.options) {
    var s = Ci(r);
    if (Sf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function ao(n) {
  var t = new MutationObserver(() => {
    "__value" in n && Ps(n, n.__value);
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
  }), Ws(() => {
    t.disconnect();
  });
}
function Ci(n) {
  return "__value" in n ? n.__value : n.value;
}
const rv = Symbol("is custom element"), sv = Symbol("is html"), ov = Ad ? "progress" : "PROGRESS";
function Ba(n, t) {
  var a = $l(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== ov) || (n.value = t ?? "");
}
function lv(n, t) {
  var a = $l(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ce(n, t, a, r) {
  var s = $l(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Td] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && iv(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function $l(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Yc] ??= {
      [rv]: n.nodeName.includes("-"),
      [sv]: n.namespaceURI === Qd
    }
  );
}
var Li = /* @__PURE__ */ new Map();
function iv(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Li.get(t);
  if (a) return a;
  Li.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = wd(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Yl(s);
  }
  return a;
}
function js(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  uf(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = el(n) ? tl(o) : o, a(o), Lt !== null && r.add(Lt), await ir(), o !== (o = t())) {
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
  fn(t) == null && n.value && (a(el(n) ? tl(n.value) : n.value), Lt !== null && r.add(Lt)), Fo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Lt
      );
      if (r.has(o))
        return;
    }
    el(n) && s === tl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function el(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function tl(n) {
  return n === "" ? null : +n;
}
class ei {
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
          ei.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var cv = /* @__PURE__ */ new ei({
  box: "border-box"
});
function cr(n, t, a) {
  var r = cv.observe(n, () => a(n[t]));
  os(() => (fn(() => a(n[t])), r));
}
function nl(n, t) {
  return n === t || n?.[kr] === t;
}
function Rn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    An.r
  ), o = (
    /** @type {Effect} */
    Nt
  );
  return os(() => {
    var l, i;
    return Fo(() => {
      l = i, i = [], fn(() => {
        nl(a(...i), n) || (t(n, ...i), l && nl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & yl; )
        c = c.parent;
      const u = () => {
        i && nl(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function uv(n, t, a = t) {
  var r = n === "x", s = () => za(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Fo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), os(s), Ws(() => {
    removeEventListener("scroll", s);
  });
}
function Ou(n, t) {
  cf(window, ["resize"], () => za(() => t(window[n])));
}
function ae(n, t, a, r) {
  var s = !0, o = (a & Kd) !== 0, l = (a & Gd) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Is(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? fn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let h;
  if (o) {
    var v = kr in n || Ed in n;
    h = Kr(n, t)?.set ?? (v && t in n ? (C) => n[t] = C : void 0);
  }
  var g, x = !1;
  o ? [g, x] = of(() => (
    /** @type {V} */
    n[t]
  )) : g = /** @type {V} */
  n[t], g === void 0 && r !== void 0 && (g = d(), h && (Nd(), h(g)));
  var m;
  if (m = () => {
    var C = (
      /** @type {V} */
      n[t]
    );
    return C === void 0 ? d() : (c = !0, C);
  }, (a & Wd) === 0)
    return m;
  if (h) {
    var b = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, B) {
        return arguments.length > 0 ? ((!B || b || x) && h(B ? m() : C), C) : m();
      })
    );
  }
  var S = !1, M = ((a & Ud) !== 0 ? Is : Ys)(() => (S = !1, m()));
  o && e(M);
  var O = (
    /** @type {Effect} */
    Nt
  );
  return (
    /** @type {() => V} */
    (function(C, B) {
      if (arguments.length > 0) {
        const A = B ? e(M) : o ? Dt(C) : C;
        return w(M, A), S = !0, i !== void 0 && (i = A), C;
      }
      return Va && S || (O.f & Kn) !== 0 ? M.v : e(M);
    })
  );
}
function dn(n) {
  An === null && Uc(), Pt(() => {
    const t = fn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function dv(n) {
  An === null && Uc(), dn(() => () => fn(n));
}
const fv = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(fv);
const ho = [768, 1536], vv = 0.9, hn = globalThis.document?.documentElement.dataset.hosted !== void 0, Ni = globalThis.document?.documentElement.dataset.hosted === "out", Cu = /* @__PURE__ */ new Set();
function hv(n = []) {
  for (const t of n) Cu.add(t);
}
const ti = (n, t) => `/${n}/${t}.webp${Cu.has(t) ? "?hidden" : ""}`, Ur = (n, t = hn) => t ? `/p/384/${n}` : ti("t", n), Ii = (n, t = hn) => t ? `/p/160/${n}` : ti("t", n), pr = (n) => ho.find((t) => n * vv <= t) ?? ho[ho.length - 1], Mo = (n, t = 1 / 0, a = hn) => a ? `/p/${pr(t)}/${n}` : ti(pr(t) === ho[0] ? "m" : "d", n);
function gv(n) {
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
const zl = (n, t = {}) => n + gv(t);
async function Un(n, t = {}) {
  const a = await fetch(zl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && hv(r.hidden), r;
}
async function Ta(n, t) {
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
function Di(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Gt = {
  // --- reads
  photos: (n) => Un("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Un("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => Un("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => Un("/api/triage/counts", { ...Di(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Un("/api/triage/files"),
  screen: (n, t = {}) => Un("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => Un("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => Un("/api/triage/page", { ...Di(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Un("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => Ta("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => Ta("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => Ta("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => Ta("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Un("/api/people"),
  faces: (n) => Un("/api/people/faces", n),
  name: (n) => Ta("/api/people", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => Un("/api/out", n),
  hide: (n, t) => Ta("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => Ta("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => Ta("/api/take-out", { photos: n, out: t }),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const n = document.documentElement;
    n.classList.add("leaving");
    try {
      const t = await fetch("/logout", { method: "POST" });
      if (!t.ok) throw new Error(`/logout ${t.status}`);
      location.replace("/login");
    } catch (t) {
      throw n.classList.remove("leaving"), t;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => Ta("/api/reveal", { id: n }),
  revealOrigin: (n) => Ta("/api/reveal", { origin: n }),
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
  rebuildStatus: () => Un("/api/triage/rebuild")
};
function pv() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Lu(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const Fi = ["B", "KB", "MB", "GB", "TB"];
function Pn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < Fi.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Fi[a]}`;
}
function wt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [mv, bv] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function Ua(n, t = "long") {
  return (t === "long" ? mv : bv).format(Ho(n));
}
const _v = new Intl.DateTimeFormat(void 0, { month: "long" }), ni = new Intl.DateTimeFormat(void 0, { month: "short" }), wv = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Nu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Ho(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function yv(n) {
  return n ? { name: ni.format(Ho(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function kv(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Ho(n);
  return {
    month: ni.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Nu.format(a)
  };
}
function xv(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = Ho(n), s = n.slice(0, 4), o = wv.format(r), l = Nu.format(r);
  return t && a >= 164 ? [[(a >= 202 ? _v : ni).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const ai = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Iu = "photos.days";
function Sv() {
  const n = localStorage.getItem(Iu);
  return ai.some(({ value: t }) => t === n) ? n : "above";
}
function Mv(n) {
  return localStorage.setItem(Iu, n), n;
}
async function Na(n, t) {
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
const ji = 2e3, Zn = {
  status: () => Na(""),
  drives: () => Na("/drives"),
  shots: () => Na("/shots"),
  pick: () => Na("/pick", {}),
  scan: (n) => Na("/scan", n === void 0 ? {} : { source: n }),
  add: () => Na("/add", {}),
  stop: () => Na("/stop", {}),
  drop: () => Na("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += ji)
      await Na("/choose", { [n]: t.slice(a, a + ji) });
  }
}, Ol = (n) => `/api/import/t/${n.s}.webp`, Ev = (n) => `/api/import/p/${n.s}.webp`, Tv = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Eo = (n) => Tv[n.hint], Du = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Cl = (n) => n ? Ua(n) : "No reliable date";
function Av(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function qo(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Ll = (n, t, a = t + "s") => `${wt(n)} ${n === 1 ? t : a}`, Nl = (n, t) => [n && Ll(n, "photo"), t && Ll(t, "video")].filter(Boolean).join(" and "), Il = "http://www.w3.org/2000/svg", mr = {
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
}, Ha = {
  ...mr,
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
}, Rv = [
  { dark: "tint", light: "tintLight", base: mr },
  { dark: "sheet", light: "sheetLight", base: Ha },
  { dark: "control", light: "controlLight", base: Ha },
  { dark: "ink", light: "inkLight", base: Ha },
  { dark: "tally", light: "tallyLight", base: Ha },
  { dark: "tallyInk", light: "tallyInkLight", base: Ha }
], Dl = /* @__PURE__ */ new Set();
let $n = { ...Ha };
function Pv() {
  return $n;
}
function al(n) {
  $n = Cv(n), ri();
  for (const t of Dl) t($n);
  return $n;
}
function zv(n) {
  return Dl.add(n), () => Dl.delete(n);
}
function zs(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function Ov(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Sn(zs(n.r, t.r), 0, 255),
    g: Sn(zs(n.g, t.g), 0, 255),
    b: Sn(zs(n.b, t.b), 0, 255),
    a: Sn(zs(n.a, t.a), 0, 1)
  };
}
function Cv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(Ha))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = Ov(t[r], s) : a[r] = zs(t[r], s);
  return a;
}
function Xn({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${cn(r, 3)})`;
}
function cn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function Bi(n, t) {
  const a = 0.4 + Sn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Sn(t, 0, 100) / 100) };
}
function Hi(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Sn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Sn(o ** (0.1 + Sn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Lv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Nv(n, t, a) {
  const r = Sn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const x = g / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const h = [], v = (g, x, m, b) => {
    let S = Math.atan2(g, -x);
    S < 0 && (S += Math.PI * 2);
    let M = Math.atan2(b, m);
    M < 0 && (M += Math.PI * 2);
    const O = cn(Hi(M, a), 3);
    h.push(`rgba(255, 255, 255, ${O}) ${cn(S / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, x, m] of Lv)
    for (let b = 0; b <= u; b++) {
      const [S, M] = d[m ? u - b : b];
      v(g * (i + S), x * (c + M), g * S ** (r - 1), -x * M ** (r - 1));
    }
  return h.push(`rgba(255, 255, 255, ${cn(Hi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function ri() {
  const n = $n, t = document.documentElement.style, a = Bi(n.refFresnelRange, n.refFresnelHardness), r = Bi(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${cn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${cn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Xn(n.tint)), t.setProperty("--glass-tint-light", Xn(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Xn(n.sheet)), t.setProperty("--glass-tint-sheet-light", Xn(n.sheetLight)), t.setProperty("--glass-ctl-dark", Xn(n.control)), t.setProperty("--glass-ctl-light", Xn(n.controlLight)), t.setProperty("--glass-text-dark", Xn(n.ink)), t.setProperty("--glass-text-light", Xn(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Xn(n.tally)), t.setProperty("--glass-tint-tally-light", Xn(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Xn(n.tallyInk)), t.setProperty("--glass-text-tally-light", Xn(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${cn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${cn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${cn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${cn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${cn(n.shadowX)}px ${cn(-n.shadowY)}px ${cn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(cn(Sn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${cn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(cn(Math.log2(Sn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${cn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${cn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${cn(Sn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${cn(r.width)}px`), t.setProperty("--glass-glare-blur", `${cn(r.blur)}px`);
}
function Sn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function Iv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Dv = 0.75;
function Fv(n, t, a) {
  const r = n / 2, s = t / 2, o = Sn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, g) => Iv(v - r, g - s, r, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, x = Math.asin(Sn(g * g, 0, 1)), m = Math.asin(Sn(Math.sin(x) / c, 0, 1));
    h[v] = Math.tan(x - m) * i;
  }
  return (v, g) => {
    const x = Math.max(-u(v, g), Dv);
    if (x >= i) return null;
    const m = h[Math.round(x / i * d)];
    if (m === 0) return null;
    const b = 0.75, S = u(v + b, g) - u(v - b, g), M = u(v, g + b) - u(v, g - b), O = Math.hypot(S, M);
    if (O === 0) return null;
    const C = -m / O;
    return { dx: S * C, dy: M * C };
  };
}
function jv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let m = 0; m < o; m++)
    for (let b = 0; b < s; b++) {
      const S = r((b + 0.5) / a, (m + 0.5) / a);
      if (!S) continue;
      const M = m * s + b;
      h[M] = S.dx, v[M] = S.dy;
      const O = Math.hypot(S.dx, S.dy);
      O > g && (g = O);
    }
  const x = g > 0 ? 127 / g : 0;
  for (let m = 0; m < d; m++) {
    const b = m * 4;
    u[b] = 128 + Sn(Math.round(h[m] * x), -127, 127), u[b + 1] = 128 + Sn(Math.round(v[m] * x), -127, 127), u[b + 2] = 128, u[b + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const rl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function sl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${cn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Bv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Dr = null, Hv = 0;
function qv() {
  if (Dr) return Dr;
  const n = document.createElementNS(Il, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), Dr = document.createElementNS(Il, "defs"), n.appendChild(Dr), document.body.appendChild(n), Dr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Bv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Dr;
}
function mn(n) {
  const t = `glass-refract-${++Hv}`, a = document.createElementNS(Il, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), qv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const h = matchMedia("(pointer: coarse)").matches;
  function v() {
    n.style.setProperty("--glass-pre", $n.blurEdge ? "" : d), n.style.setProperty("--glass-post", $n.blurEdge ? d : "");
  }
  function g() {
    const B = getComputedStyle(n), A = B.borderTopLeftRadius, z = Number.parseFloat(B.getPropertyValue("--glass-roundness"));
    return {
      ...$n,
      shapeRadius: A.endsWith("px") ? Number.parseFloat(A) : $n.shapeRadius,
      shapeRoundness: z ? 2 ** z : $n.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", Nv(r, s, g()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const B = g(), A = jv(r, s, o, Fv(r, s, B)), z = B.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${A.url}" result="map"/>` + sl(A.scale * (1 + z), rl[0], "r") + sl(A.scale, rl[1], "g") + sl(A.scale * (1 - z), rl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v();
    const N = getComputedStyle(n).backdropFilter.includes("url(");
    N || (d = "", v()), n.classList.toggle("bends", N), u = c.map((I) => $n[I]).join(" ");
  }
  function b() {
    h || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const S = new ResizeObserver(([B]) => {
    const A = B.borderBoxSize?.[0], z = A ? { w: Math.round(A.inlineSize), h: Math.round(A.blockSize) } : { w: Math.round(B.contentRect.width), h: Math.round(B.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, x(), b());
  });
  S.observe(n);
  let M = null;
  function O() {
    M?.removeEventListener("change", O), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", O), b();
  }
  O();
  const C = zv(() => {
    x(), c.map((B) => $n[B]).join(" ") !== u ? b() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), C(), S.disconnect(), M.removeEventListener("change", O), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var Yv = /* @__PURE__ */ E('<h2 class="svelte-6fjrsh"> </h2>'), Uv = /* @__PURE__ */ E("<section><!> <!></section>");
function si(n, t) {
  let a = ae(t, "title", 3, ""), r = ae(t, "middle", 3, !1);
  var s = Uv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Yv(), h = f(d);
      F(() => j(h, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = p(l, 2);
  Gs(c, () => t.children), pn(s, (u) => mn?.(u)), F(() => o = Xe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var Wv = /* @__PURE__ */ E('<span class="where svelte-7wjaef"> </span>'), Kv = /* @__PURE__ */ Bn('<path d="m15 25 6.5 6.5L34 18"></path>'), Gv = /* @__PURE__ */ Bn('<path d="M24 14v13M24 33.5v.1"></path>'), Vv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Xv = /* @__PURE__ */ E(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Jv = /* @__PURE__ */ E('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Zv = /* @__PURE__ */ E('<li class="dim svelte-7wjaef"> </li>'), Qv = /* @__PURE__ */ E('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), $v = /* @__PURE__ */ E('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), eh = /* @__PURE__ */ E('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function th(n, t) {
  Ot(t, !0);
  const a = (i) => {
    var c = Wv(), u = f(c);
    F(
      (d) => {
        ce(c, "title", t.batch.source), j(u, d);
      },
      [() => qo(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ Y(() => t.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
    [
      "Added",
      Nl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Pn(e(r).bytes)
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
  si(n, {
    middle: !0,
    children: (i, c) => {
      var u = eh(), d = Qe(u);
      let h;
      var v = p(f(d));
      {
        var g = (N) => {
          var I = Kv();
          y(N, I);
        }, x = (N) => {
          var I = Gv();
          y(N, I);
        };
        G(v, (N) => {
          e(r).complete ? N(g) : N(x, -1);
        });
      }
      var m = p(d, 2);
      {
        var b = (N) => {
          var I = Vv(), k = p(Qe(I), 2), R = p(f(k));
          a(R), y(N, I);
        }, S = (N) => {
          var I = Xv(), k = p(Qe(I), 2), R = f(k);
          a(R), y(N, I);
        }, M = (N) => {
          var I = Qv(), k = p(Qe(I), 2), R = f(k), D = p(R);
          a(D);
          var U = p(D), K = p(k, 2), fe = f(K);
          kt(fe, 17, () => e(r).problems, (oe) => oe.name + oe.why, (oe, he) => {
            var q = Jv(), Q = f(q), te = f(Q), J = p(Q, 2), _e = f(J);
            F(() => {
              j(te, e(he).name), j(_e, e(he).why);
            }), y(oe, q);
          });
          var ee = p(fe, 2);
          {
            var re = (oe) => {
              var he = Zv(), q = f(he);
              F((Q) => j(q, `and ${Q ?? ""} more`), [
                () => wt(e(r).problem_count - e(r).problems.length)
              ]), y(oe, he);
            };
            G(ee, (oe) => {
              e(r).problem_count > e(r).problems.length && oe(re);
            });
          }
          F(
            (oe) => {
              j(R, `${oe ?? ""} in `), j(U, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Ll(e(r).problem_count, "file")]
          ), y(N, I);
        };
        G(m, (N) => {
          e(r).complete ? N(b) : e(r).checked ? N(M, -1) : N(S, 1);
        });
      }
      var O = p(m, 2);
      kt(O, 21, () => e(l), ([N, I]) => N, (N, I) => {
        var k = /* @__PURE__ */ Y(() => yr(e(I), 2));
        let R = () => e(k)[0], D = () => e(k)[1];
        var U = $v(), K = f(U), fe = f(K), ee = p(K), re = f(ee);
        F(() => {
          j(fe, R()), j(re, D());
        }), y(N, U);
      });
      var C = p(O, 2), B = f(C), A = p(B, 2), z = f(A);
      F(() => {
        h = Xe(d, 0, "mark svelte-7wjaef", null, h, { bad: !e(r).complete }), j(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", B, function(...N) {
        t.onread?.apply(this, N);
      }), V("click", A, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Ct();
}
It(["click"]);
function Bs(n) {
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const nh = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function oi(n) {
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
  const o = Ms(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = nh[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = Ms(d)[Ms(d).indexOf(t) + u];
    else if (d) {
      const h = Ms(d);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...a.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + u], g = v ? Ms(v) : [];
      i = g.find((x) => x.dataset.current === "true") ?? g[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function Ms(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function To(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Ao(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var ah = /* @__PURE__ */ E('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), rh = /* @__PURE__ */ E('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function li(n, t) {
  Ot(t, !0);
  let a = ae(t, "items", 19, () => []), r = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  Pt(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), dn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), dn(() => Bs(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = rh();
  zt("pointerdown", sn, (d) => e(s) && !e(s).contains(d.target) && r()()), zt("scroll", sn, () => r()()), zt("blur", sn, () => r()()), zt("keydown", sn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  kt(c, 21, a, (d) => d.label, (d, h) => {
    var v = ah(), g = f(v), x = f(g);
    F(() => j(x, e(h).label)), V("click", v, () => i(e(h))), y(d, v);
  }), Rn(c, (d) => w(s, d), () => e(s)), pn(c, (d) => mn?.(d)), F(() => u = Ht(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    oi?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), va(1, c, () => To, () => ({ duration: 140 })), va(2, c, () => To, () => ({ duration: 90 })), y(n, c), Ct();
}
It(["keydown", "contextmenu", "click"]);
var sh = /* @__PURE__ */ E('<button class="menu svelte-boz1c"> </button>'), oh = /* @__PURE__ */ E('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ol(n, t) {
  Ot(t, !0);
  let a = ae(t, "no", 3, "Keep reviewing"), r = ae(t, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = oh(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  Gs(u, () => t.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (b) => {
      var S = sh(), M = f(S);
      F(() => j(M, a())), V("click", S, function(...O) {
        t.onno?.apply(this, O);
      }), y(b, S);
    };
    G(h, (b) => {
      a() && b(v);
    });
  }
  var g = p(h, 2);
  let x;
  var m = f(g);
  pn(o, (b) => mn?.(b)), Rn(o, (b) => w(s, b), () => e(s)), F(() => {
    ce(o, "aria-label", t.title), j(c, t.title), x = Xe(g, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), j(m, t.yes);
  }), zt("cancel", o, (b) => {
    b.preventDefault(), t.onno();
  }), V("click", o, (b) => b.target === e(s) && t.onno()), V("keydown", o, (b) => b.stopPropagation()), V("click", g, function(...b) {
    t.onyes?.apply(this, b);
  }), y(n, o), Ct();
}
It(["click", "keydown"]);
const vr = 236, lh = 300, Wr = 6, go = 8, Fl = 12, ih = 42, qi = 58, Fu = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function ju(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Du(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function ch(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Yi(a, s, r, t)), s = [];
  }, l = ju(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    a.push({ day: i, top: r, height: qi, indices: u }), r += qi;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (hr([h], t) < vr * 0.8) {
        o();
        const x = [[]];
        for (const b of d.items)
          hr([{ unit: d, items: x.at(-1) }], t) <= vr && x.push([]), x.at(-1).push(b);
        const m = hr([{ unit: d, items: x[0] }], t);
        x.forEach((b, S) => {
          const M = S === x.length - 1;
          r = Yi(a, [{ unit: d, items: b, first: !S, last: M }], r, t, m);
        });
        continue;
      }
      const v = hr(s, t), g = hr([...s, h], t);
      s.length && g < vr && vr / g > v / vr && o(), s.push(h), hr(s, t) <= vr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Vr = (n) => n.unit.items.length > 1;
function Bu(n, t) {
  return Vr(n) || Vr(t) ? Fl : Wr;
}
function hr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Wr * (s.items.length - 1) + (Vr(s) ? go * 2 : 0), o && (a -= Bu(n[o - 1], s));
    for (const l of s.items) r += Fu(l);
  }), r ? a / r : 1 / 0;
}
function Yi(n, t, a, r, s = 0) {
  const o = hr(t, r), l = s ? Math.min(o, s) : o <= lh ? o : vr, i = Math.round(l), c = t.some(Vr), { first: u, last: d } = t[0], h = c && u ? ih : 0, v = d ? go : Wr;
  c && n.at(-1)?.panels?.length === 0 && (a += Fl - Wr);
  const g = [], x = [];
  let m = 0;
  t.forEach((S, M) => {
    M && (m += Bu(t[M - 1], S));
    const O = Math.round(m);
    if (Vr(S) && (m += go), S.items.forEach((C, B) => {
      B && (m += Wr);
      const A = Math.round(m);
      m += Fu(C) * l, g.push({ index: C.index, twin: C.twin, x: A, y: h, w: Math.round(m) - A, h: i });
    }), Vr(S)) {
      m += go;
      const { g: C, size: B } = S.unit, A = s ? r : Math.round(m) - O;
      x.push({ g: C, size: B, x: O, w: A, h: h + i + v, label: u, last: d });
    }
  });
  const b = h + i + (c ? v : 0);
  return n.push({ top: a, height: b, tiles: g, panels: x }), a + b + (c ? d ? Fl : 0 : Wr);
}
function uh(n, t, a) {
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
function dh(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function ll(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const po = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Hu(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const fh = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ui(n, t, a, r = Hu(t)) {
  const s = t.filter((l) => po[n].has(l, r, a)), o = ju(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function vh(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function ii(n) {
  try {
    const t = Uint8Array.from(atob(n), (D) => D.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, h = r >> 15, v = Math.max(3, h ? c ? 5 : 7 : r & 7), g = Math.max(3, h ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, m = 0;
    const b = (D, U, K) => {
      const fe = [];
      for (let ee = 0; ee < U; ee++)
        for (let re = ee ? 0 : 1; re * U < D * (U - ee); re++) {
          const oe = t[x + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          fe.push((oe / 7.5 - 1) * K);
        }
      return fe;
    }, S = b(v, g, i), M = b(3, 3, u * 1.25), O = b(3, 3, d * 1.25), C = v / g, B = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), A = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), z = document.createElement("canvas");
    z.width = B, z.height = A;
    const N = z.getContext("2d", { willReadFrequently: !0 }), I = N.createImageData(B, A), k = [], R = [];
    for (let D = 0, U = 0; D < A; D++)
      for (let K = 0; K < B; K++, U += 4) {
        let fe = s, ee = o, re = l;
        for (let Q = 0; Q < v; Q++) k[Q] = Math.cos(Math.PI / B * (K + 0.5) * Q);
        for (let Q = 0; Q < g; Q++) R[Q] = Math.cos(Math.PI / A * (D + 0.5) * Q);
        for (let Q = 0, te = 0; Q < g; Q++)
          for (let J = Q ? 0 : 1; J * g < v * (g - Q); J++, te++)
            fe += S[te] * k[J] * R[Q] * 2;
        for (let Q = 0, te = 0; Q < 3; Q++)
          for (let J = Q ? 0 : 1; J < 3 - Q; J++, te++) {
            const _e = k[J] * R[Q] * 2;
            ee += M[te] * _e, re += O[te] * _e;
          }
        const oe = fe - 2 / 3 * ee, he = (3 * fe - oe + re) / 2, q = he - re;
        I.data[U] = Math.max(0, Math.min(255, Math.round(255 * he))), I.data[U + 1] = Math.max(0, Math.min(255, Math.round(255 * q))), I.data[U + 2] = Math.max(0, Math.min(255, Math.round(255 * oe))), I.data[U + 3] = 255;
      }
    return N.putImageData(I, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var hh = /* @__PURE__ */ E("<span> </span>"), gh = /* @__PURE__ */ E('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), ph = /* @__PURE__ */ E('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function mh(n, t) {
  Ot(t, !0);
  const a = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    Eo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = ph();
  let s, o;
  var l = f(r), i = f(l), c = p(l, 2);
  kt(c, 20, () => e(a), (g) => g, (g, x) => {
    var m = hh();
    let b;
    var S = f(m);
    F(
      (M) => {
        b = Xe(m, 1, "svelte-1q5l86f", null, b, M), j(S, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Eo(t.shot) })
      ]
    ), y(g, m);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (g) => {
      var x = an("Discard");
      y(g, x);
    }, v = (g) => {
      var x = gh(), m = Qe(x), b = f(m);
      F(() => j(b, t.shot.old ? "Turned down before" : "Discarded")), y(g, x);
    };
    G(d, (g) => {
      t.kept ? g(h) : g(v, -1);
    });
  }
  F(
    (g, x) => {
      s = Xe(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ce(r, "data-shot", t.shot.s), ce(r, "data-at", t.box.index), o = Ht(r, "", o, g), ce(l, "aria-label", t.shot.files[0]), ce(i, "src", x), ce(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${ii(t.shot.th)})` : null
      }),
      () => Ol(t.shot)
    ]
  ), V("contextmenu", r, function(...g) {
    t.onmenu?.apply(this, g);
  }), V("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), V("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), y(n, r), Ct();
}
It(["contextmenu", "click"]);
const qu = "photos.theme", Yu = "dark", bh = { dark: "#000000", light: "#ffffff" };
function Uu(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bh[n]), n;
}
function ci() {
  return document.documentElement.dataset.theme === "light" ? "light" : Yu;
}
function _h() {
  const n = localStorage.getItem(qu);
  return Uu(n === "dark" || n === "light" ? n : Yu);
}
function ui(n) {
  return localStorage.setItem(qu, n), Uu(n);
}
var wh = /* @__PURE__ */ Bn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), yh = /* @__PURE__ */ Bn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), kh = /* @__PURE__ */ E('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function jl(n, t) {
  Ot(t, !0);
  let a = /* @__PURE__ */ $(Dt(ci()));
  const r = /* @__PURE__ */ Y(() => e(a) === "dark" ? "White background" : "Black background");
  var s = kh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = wh();
      y(u, d);
    }, c = (u) => {
      var d = yh();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  F(() => {
    ce(s, "title", e(r)), ce(s, "aria-label", e(r));
  }), V("click", s, () => w(a, ui(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Ct();
}
It(["click"]);
var xh = /* @__PURE__ */ E('<h1 class="svelte-1i8pk67"> </h1>'), Sh = /* @__PURE__ */ E('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Yo(n, t) {
  Ot(t, !0);
  let a = ae(t, "title", 3, "Add photos"), r = ae(t, "children", 3, void 0), s = ae(t, "wide", 3, !1), o = ae(t, "height", 15, 0);
  var l = Sh();
  let i;
  var c = f(l), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  {
    var g = (S) => {
      var M = Fn(), O = Qe(M);
      Gs(O, r), y(S, M);
    }, x = (S) => {
      var M = xh(), O = f(M);
      F(() => j(O, a())), y(S, M);
    };
    G(v, (S) => {
      r() ? S(g) : S(x, -1);
    });
  }
  var m = p(h, 2), b = f(m);
  jl(b, {}), pn(c, (S) => mn?.(S)), os(() => cr(c, "clientHeight", o)), F(() => i = Xe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), y(n, l), Ct();
}
It(["click"]);
var Mh = /* @__PURE__ */ E('<span class="hint svelte-nogjv9"> </span>'), Eh = /* @__PURE__ */ E('<img alt="" decoding="sync" draggable="false"/>'), Th = /* @__PURE__ */ E('<figcaption class="svelte-nogjv9">New</figcaption>'), Ah = /* @__PURE__ */ E('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Rh = /* @__PURE__ */ E('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Ph = /* @__PURE__ */ E('<span class="best svelte-nogjv9">Best</span> ', 1), zh = /* @__PURE__ */ E('<span class="which svelte-nogjv9"><!> alike</span>'), Oh = /* @__PURE__ */ E('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Ch = /* @__PURE__ */ E('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Lh(n, t) {
  Ot(t, !0);
  const a = 15, r = /* @__PURE__ */ Y(() => t.members[t.index]), s = /* @__PURE__ */ Y(() => e(r).twin ?? t.group.find((ne) => ne.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const ne = t.members.findIndex((Me) => Me.g === e(r).g), we = t.members.filter((Me) => Me.g === e(r).g).length, Ge = we > a ? t.index : ne + Math.floor((we - 1) / 2), st = Math.max(0, Math.min(Ge - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(st, st + a).map((Me, Ae) => ({ item: Me, at: st + Ae }));
  }), l = /* @__PURE__ */ Y(() => t.members.map((ne, we) => ({ item: ne, at: we })).filter(({ item: ne, at: we }) => Math.abs(we - t.index) < 2 || ne.g === e(r).g && Math.abs(we - t.index) < 12));
  let i = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(0);
  function u(ne) {
    if (!ne.w || !ne.h) return { w: e(i), h: e(c) };
    const we = Math.min(e(i) / ne.w, e(c) / ne.h);
    return { w: Math.round(ne.w * we), h: Math.round(ne.h * we) };
  }
  let d = /* @__PURE__ */ $(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let h = /* @__PURE__ */ $(null);
  Pt(() => {
    t.index, e(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Ch(), g = f(v), x = f(g), m = f(x), b = p(x, 2), S = f(b), M = p(b, 2);
  {
    var O = (ne) => {
      var we = Mh(), Ge = f(we);
      F((st) => j(Ge, st), [() => Eo(e(r))]), y(ne, we);
    }, C = /* @__PURE__ */ Y(() => Eo(e(r)));
    G(M, (ne) => {
      e(C) && ne(O);
    });
  }
  var B = p(M, 4), A = f(B), z = p(B, 2);
  pn(z, (ne) => mn?.(ne));
  var N = p(g, 2), I = f(N);
  pn(I, (ne) => mn?.(ne));
  var k = p(I, 2);
  let R;
  var D = f(k);
  kt(D, 21, () => e(l), ({ item: ne, at: we }) => ne.s, (ne, we) => {
    let Ge = () => e(we).item, st = () => e(we).at;
    const Me = /* @__PURE__ */ Y(() => u(Ge()));
    var Ae = Eh();
    let Je, Ye;
    F(
      (tt, it) => {
        ce(Ae, "src", tt), Je = Xe(Ae, 1, "svelte-nogjv9", null, Je, { now: st() === t.index }), Ye = Ht(Ae, "", Ye, it);
      },
      [
        () => Ev(Ge()),
        () => ({
          width: `${e(Me).w ?? ""}px`,
          height: `${e(Me).h ?? ""}px`,
          "background-image": `url(${Ol(Ge()) ?? ""})`
        })
      ]
    ), y(ne, Ae);
  });
  var U = p(D, 2);
  {
    var K = (ne) => {
      var we = Th();
      y(ne, we);
    };
    G(U, (ne) => {
      e(s) && ne(K);
    });
  }
  var fe = p(k, 2);
  {
    var ee = (ne) => {
      const we = /* @__PURE__ */ Y(() => u(e(s)));
      var Ge = Ah(), st = f(Ge), Me = f(st);
      let Ae;
      var Je = p(st, 2), Ye = f(Je);
      F(
        (tt) => {
          ce(Me, "src", `/d/${e(s).s ?? ""}.webp?now`), Ae = Ht(Me, "", Ae, {
            width: `${e(we).w ?? ""}px`,
            height: `${e(we).h ?? ""}px`
          }), j(Ye, `Already in your library${tt ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Cl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(ne, Ge);
    };
    G(fe, (ne) => {
      e(s) && ne(ee);
    });
  }
  var re = p(fe, 2);
  pn(re, (ne) => mn?.(ne));
  var oe = p(N, 2), he = f(oe);
  kt(he, 21, () => e(o), ({ item: ne, at: we }) => ne.s, (ne, we) => {
    let Ge = () => e(we).item, st = () => e(we).at;
    var Me = Rh();
    let Ae;
    var Je = f(Me);
    F(
      (Ye) => {
        Ae = Xe(Me, 1, "small svelte-nogjv9", null, Ae, {
          now: st() === t.index,
          out: !t.kept[Ge().s],
          linked: st() > 0 && t.members[st() - 1].g === Ge().g
        }), ce(Me, "aria-label", Ge().files[0]), ce(Je, "src", Ye);
      },
      [() => Ol(Ge())]
    ), V("click", Me, () => t.ongo(st() - t.index)), y(ne, Me);
  }), Rn(he, (ne) => w(h, ne), () => e(h));
  var q = p(he, 2), Q = f(q);
  {
    var te = (ne) => {
      var we = zh(), Ge = f(we);
      {
        var st = (Ae) => {
          var Je = Ph(), Ye = p(Qe(Je));
          F(() => j(Ye, ` of ${t.group.length ?? ""}`)), y(Ae, Je);
        }, Me = (Ae) => {
          var Je = an();
          F((Ye) => j(Je, `${Ye ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Ae, Je);
        };
        G(Ge, (Ae) => {
          t.best ? Ae(st) : Ae(Me, -1);
        });
      }
      y(ne, we);
    };
    G(Q, (ne) => {
      t.group.length > 1 && ne(te);
    });
  }
  var J = p(Q, 2);
  let _e;
  var Se = f(J), me = p(J, 2), xe = f(me), Te = p(xe), Fe = f(Te), ge = p(me, 2);
  {
    var ze = (ne) => {
      var we = Oh();
      V("click", we, function(...Ge) {
        t.onbest?.apply(this, Ge);
      }), y(ne, we);
    };
    G(ge, (ne) => {
      t.group.length > 1 && ne(ze);
    });
  }
  pn(q, (ne) => mn?.(ne)), Rn(v, (ne) => w(d, ne), () => e(d)), F(
    (ne, we, Ge, st) => {
      ce(v, "aria-label", e(r).files[0]), j(m, ne), j(S, `${we ?? ""}${Ge ?? ""} · ${st ?? ""}`), j(A, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, R = Xe(k, 1, "svelte-nogjv9", null, R, { out: !t.kept[e(r).s] }), re.disabled = t.index === t.members.length - 1, _e = Xe(J, 1, "state svelte-nogjv9", null, _e, { gone: !t.kept[e(r).s] }), j(Se, t.kept[e(r).s] ? "Keeping" : "Discarded"), j(xe, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), j(Fe, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Cl(Du(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Pn(e(r).bytes)
    ]
  ), zt("cancel", v, (ne) => {
    ne.preventDefault(), t.onclose();
  }), zt("wheel", v, (ne) => ne.preventDefault()), V("click", z, function(...ne) {
    t.onclose?.apply(this, ne);
  }), V("click", I, () => t.ongo(-1)), cr(D, "clientWidth", (ne) => w(i, ne)), cr(D, "clientHeight", (ne) => w(c, ne)), V("click", re, () => t.ongo(1)), V("click", me, function(...ne) {
    t.onflip?.apply(this, ne);
  }), y(n, v), Ct();
}
It(["click"]);
var Nh = /* @__PURE__ */ E('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Ih = /* @__PURE__ */ E('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Dh = /* @__PURE__ */ E('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Fh = /* @__PURE__ */ E("<div><!></div>"), jh = /* @__PURE__ */ E('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Bh = /* @__PURE__ */ E('<div class="row svelte-1bn1j5r"><!> <!></div>'), Hh = /* @__PURE__ */ E('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), qh = /* @__PURE__ */ E('<p class="empty svelte-1bn1j5r"> </p>'), Yh = /* @__PURE__ */ E('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Uh = /* @__PURE__ */ E('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Wi = /* @__PURE__ */ E("<li> </li>"), Wh = /* @__PURE__ */ E('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Kh = /* @__PURE__ */ E("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Gh = /* @__PURE__ */ E('<kbd class="svelte-1bn1j5r"> </kbd>'), Vh = /* @__PURE__ */ E('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Xh = /* @__PURE__ */ E('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Jh = /* @__PURE__ */ E('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Zh(n, t) {
  Ot(t, !0);
  let a = ae(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Dt({})), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ $(!1), x = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ $([]), b = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), S = /* @__PURE__ */ $(0), M = /* @__PURE__ */ $(0), O = /* @__PURE__ */ $(800), C = /* @__PURE__ */ $(56);
  const B = /* @__PURE__ */ Y(() => Hu(e(s))), A = /* @__PURE__ */ Y(() => new Set([...e(B).values()].filter((Z) => Z.length > 1).map((Z) => ll(Z).s))), z = /* @__PURE__ */ Y(() => ch(e(u), e(S))), N = /* @__PURE__ */ Y(() => e(z).rows.filter((Z) => Z.top + Z.height > e(M) - r && Z.top < e(M) + e(O) + r)), I = /* @__PURE__ */ Y(() => {
    const Z = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const se of e(s))
      e(o)[se.s] ? (Z.keeping += 1, Z.bytes += se.bytes, se.k === "video" && (Z.videos += 1)) : se.old || (Z.discarding += 1);
    return Z;
  }), k = /* @__PURE__ */ Y(() => Nl(e(I).keeping - e(I).videos, e(I).videos)), R = /* @__PURE__ */ Y(() => Object.keys(po).map((Z) => [
    Z,
    e(s).reduce((se, Pe) => se + (po[Z].has(Pe, e(B), e(o)) ? 1 : 0), 0)
  ]));
  async function D() {
    try {
      w(s, fh((await Zn.shots()).shots)), w(o, Object.fromEntries(e(s).map((Z) => [Z.s, Z.keep])), !0), e(l) ? w(u, Ui(e(c), e(s), e(o))) : await ee(K.view ?? e(c)), w(l, !0);
    } catch (Z) {
      w(i, Z.message, !0);
    }
  }
  const U = "photos.import.places";
  let K = {};
  const fe = () => {
    e(l) && (K = {
      ...K,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(U, JSON.stringify(K)));
  };
  dn(() => {
    const Z = JSON.parse(sessionStorage.getItem(U) ?? "{}");
    Z.of === t.batch.created_at && (K = Z), D();
  });
  async function ee(Z) {
    fe();
    const se = Z === e(c) && e(l) ? 0 : K[Z] ?? 0;
    w(c, Z, !0), w(u, Ui(Z, e(s), e(o), e(B))), w(d, 0), w(h, v = !1, !0), await ir(), scrollTo(0, se);
  }
  let re = Promise.resolve();
  function oe(Z) {
    for (const [se, Pe] of Z) e(o)[se] = Pe;
    re = re.then(async () => {
      try {
        for (const se of [!0, !1]) {
          const Pe = Z.filter((Le) => Le[1] === se).map((Le) => Le[0]);
          Pe.length && await Zn.choose(se ? "keep" : "discard", Pe);
        }
        w(i, "");
      } catch (se) {
        await D(), w(i, `That was not saved. ${se.message}`);
      }
    });
  }
  function he(Z) {
    const se = Z.filter(([Pe, Le]) => e(o)[Pe.s] !== Le).map(([Pe, Le]) => [Pe.s, Le]);
    return se.length ? (w(m, [
      ...e(m),
      se.map(([Pe, Le]) => [Pe, !Le])
    ]), oe(se), !0) : !1;
  }
  function q() {
    const Z = e(m).at(-1);
    if (!Z) return;
    w(m, e(m).slice(0, -1)), oe(Z);
    const se = e(u).findIndex((Pe) => Pe.s === Z[0][0]);
    se >= 0 && Se(se);
  }
  const Q = (Z, se) => he(e(B).get(Z).map((Pe) => [Pe, se]));
  function te(Z) {
    const se = ll(e(B).get(Z));
    he(e(B).get(Z).map((Pe) => [Pe, Pe === se])), e(g) && e(u).includes(se) && Se(e(u).indexOf(se));
  }
  function J(Z) {
    w(d, Z, !0), v = w(g, !0);
  }
  function _e(Z) {
    const se = [
      { label: "Open", run: () => J(e(u).indexOf(Z)) },
      {
        label: e(o)[Z.s] ? "Discard" : "Keep",
        run: () => he([[Z, !e(o)[Z.s]]])
      }
    ];
    return e(B).get(Z.g).length < 2 ? se : [
      ...se,
      {
        label: "Keep only the best alike",
        run: () => te(Z.g)
      },
      { label: "Keep all alike", run: () => Q(Z.g, !0) },
      { label: "Discard all alike", run: () => Q(Z.g, !1) }
    ];
  }
  async function Se(Z) {
    w(d, Math.min(Math.max(Z, 0), e(u).length - 1), !0), w(h, v = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await ir();
    const se = me(e(d));
    if (!se) return;
    const Pe = e(C) + 30;
    se.top < scrollY ? scrollTo({ top: se.top - 12 }) : se.top + se.height + Pe > scrollY + innerHeight - 90 && scrollTo({ top: se.top + se.height + Pe - innerHeight + 90 });
  }
  const me = (Z) => e(z).rows.find((se) => se.tiles?.some((Pe) => Pe.index === Z));
  function xe() {
    const Z = me(e(d)), se = Z && Z.top + e(C) + 30 - scrollY;
    return v && Z && se + Z.height > e(C) && se < innerHeight;
  }
  function Te(Z) {
    if (!Z.movementX && !Z.movementY) return;
    const se = Z.target.closest("[data-shot]");
    se && (w(d, Number(se.dataset.at), !0), v = !0, w(h, !1));
  }
  function Fe(Z) {
    if (e(x) || e(b) || !e(u).length || Z.altKey || Z.metaKey) return;
    const se = Z.key.length === 1 ? Z.key.toLowerCase() : Z.key, Pe = e(u)[e(d)];
    if (Z.ctrlKey) {
      if (se !== "z") return;
      q();
    } else if (se === "Escape") w(g, !1);
    else if (se === "?") w(x, "keys");
    else if (se === "u") q();
    else {
      if ((se === "Enter" || se === " ") && Z.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ge.has(se)) {
        if (!e(g) && !xe()) Se(ne());
        else if (e(g) && (se === "ArrowUp" || se === "ArrowDown"))
          Se(dh(e(u), e(d), se === "ArrowDown" ? 1 : -1));
        else if (se.startsWith("Arrow")) Se(uh(e(z).rows, e(d), se));
        else if (se === "Enter" || se === " ")
          w(g, !e(g)), w(h, !0);
        else if (se === "a") Q(Pe.g, !0);
        else if (se === "b") te(Pe.g);
        else if (se === "k") he([[Pe, !0]]);
        else if ((se === "x" || se === "Delete") && Z.shiftKey) Q(Pe.g, !1);
        else if (se === "x" || se === "Delete") {
          const Le = e(o)[Pe.s];
          he([[Pe, !Le]]), Le && e(g) && Se(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !Z.ctrlKey && se.length === 1 && w(h, v, !0), Z.preventDefault();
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
  function ze(Z) {
    const se = Z.filter((Pe) => e(u)[Pe].k === "video").length;
    return Nl(Z.length - se, se);
  }
  function ne() {
    return e(z).rows.find((se) => se.tiles?.some((Pe) => Pe.index !== void 0) && se.top >= scrollY)?.tiles.find((se) => se.index !== void 0).index ?? 0;
  }
  function we(Z) {
    const se = e(B).get(Z.g), Pe = se.filter((at) => e(o)[at.s]), Le = Z.size < se.length ? `${Z.size} of ${se.length} alike` : `${se.length} alike`;
    return {
      several: se.length > 1,
      says: se.length > 1 ? Le : "Like one you have",
      twin: se.length > 1 && se.some((at) => at.twin) ? "and like one you have" : "",
      keeping: Pe.length < se.length ? `keeping ${Pe.length ? wt(Pe.length) : "none"}` : "",
      best: Pe.length === 1 && Pe[0] === ll(se),
      all: Pe.length === se.length,
      none: !Pe.length
    };
  }
  var Ge = Jh();
  zt("keydown", sn, Fe), zt("pagehide", sn, fe);
  var st = Qe(Ge);
  Yo(st, {
    wide: !0,
    get height() {
      return e(C);
    },
    set height(Z) {
      w(C, Z, !0);
    },
    children: (Z, se) => {
      var Pe = Fn(), Le = Qe(Pe);
      kt(Le, 17, () => e(R), ([at, ft]) => at, (at, ft) => {
        var je = /* @__PURE__ */ Y(() => yr(e(ft), 2));
        let W = () => e(je)[0], pe = () => e(je)[1];
        var Ie = Fn(), We = Qe(Ie);
        {
          var Ze = (qe) => {
            var $e = Nh();
            let mt;
            var Oe = f($e), nt = p(Oe), yt = f(nt);
            F(
              (le) => {
                mt = Xe($e, 1, "menu", null, mt, { on: e(c) === W() }), ce($e, "aria-pressed", e(c) === W()), j(Oe, `${po[W()].label ?? ""} `), j(yt, le);
              },
              [() => wt(pe())]
            ), V("click", $e, () => ee(W())), y(qe, $e);
          };
          G(We, (qe) => {
            (pe() || W() === "all" || W() === e(c)) && qe(Ze);
          });
        }
        y(at, Ie);
      }), y(Z, Pe);
    },
    $$slots: { default: !0 }
  });
  var Me = p(st, 2);
  let Ae;
  var Je = f(Me);
  let Ye;
  kt(Je, 21, () => e(N), (Z) => Z.top, (Z, se) => {
    var Pe = Fn(), Le = Qe(Pe);
    {
      var at = (je) => {
        var W = Bh();
        let pe;
        var Ie = f(W);
        kt(Ie, 17, () => e(se).panels, (Ze) => Ze.x, (Ze, qe) => {
          var $e = Fh();
          let mt, Oe;
          var nt = f($e);
          {
            var yt = (le) => {
              const be = /* @__PURE__ */ Y(() => we(e(qe)));
              var Ke = Dh(), Ve = Qe(Ke), ot = f(Ve), vt = f(ot), St = p(ot, 2);
              {
                var Mt = (_t) => {
                  var ht = an();
                  F((gt) => j(ht, gt), [
                    () => [e(be).twin, e(be).keeping].filter(Boolean).join(", ")
                  ]), y(_t, ht);
                };
                G(St, (_t) => {
                  e(qe).w > 480 && _t(Mt);
                });
              }
              var pt = p(Ve, 2);
              {
                var dt = (_t) => {
                  var ht = Ih(), gt = Qe(ht), qt = p(gt, 2), Yt = p(qt, 2);
                  F(() => {
                    gt.disabled = e(be).best, qt.disabled = e(be).all, Yt.disabled = e(be).none;
                  }), V("click", gt, () => te(e(qe).g)), V("click", qt, () => Q(e(qe).g, !0)), V("click", Yt, () => Q(e(qe).g, !1)), y(_t, ht);
                };
                G(pt, (_t) => {
                  e(be).several && _t(dt);
                });
              }
              F(() => j(vt, e(be).says)), y(le, Ke);
            };
            G(nt, (le) => {
              e(qe).label && le(yt);
            });
          }
          F(() => {
            mt = Xe($e, 1, "panel svelte-1bn1j5r", null, mt, { first: e(qe).label, last: e(qe).last }), Oe = Ht($e, "", Oe, {
              left: `${e(qe).x ?? ""}px`,
              width: `${e(qe).w ?? ""}px`,
              height: `${e(qe).h ?? ""}px`
            });
          }), y(Ze, $e);
        });
        var We = p(Ie, 2);
        kt(We, 17, () => e(se).tiles, (Ze) => Ze.twin ? `twin ${Ze.x}` : e(u)[Ze.index].s, (Ze, qe) => {
          var $e = Fn(), mt = Qe($e);
          {
            var Oe = (yt) => {
              var le = jh();
              let be;
              var Ke = f(le);
              F(() => {
                be = Ht(le, "", be, {
                  left: `${e(qe).x ?? ""}px`,
                  top: `${e(qe).y ?? ""}px`,
                  width: `${e(qe).w ?? ""}px`,
                  height: `${e(qe).h ?? ""}px`
                }), ce(Ke, "src", `/t/${e(qe).twin.s ?? ""}.webp?now`);
              }), y(yt, le);
            }, nt = (yt) => {
              const le = /* @__PURE__ */ Y(() => e(u)[e(qe).index]);
              {
                let be = /* @__PURE__ */ Y(() => e(A).has(e(le).s)), Ke = /* @__PURE__ */ Y(() => e(h) && e(d) === e(qe).index);
                mh(yt, {
                  get shot() {
                    return e(le);
                  },
                  get box() {
                    return e(qe);
                  },
                  get kept() {
                    return e(o)[e(le).s];
                  },
                  get best() {
                    return e(be);
                  },
                  get focused() {
                    return e(Ke);
                  },
                  onopen: () => J(e(qe).index),
                  onflip: () => he([[e(le), !e(o)[e(le).s]]]),
                  onmenu: (Ve) => {
                    Ve.preventDefault(), w(d, e(qe).index, !0), w(b, { x: Ve.clientX, y: Ve.clientY, shot: e(le) });
                  }
                });
              }
            };
            G(mt, (yt) => {
              e(qe).twin ? yt(Oe) : yt(nt, -1);
            });
          }
          y(Ze, $e);
        }), F(() => pe = Ht(W, "", pe, {
          top: `${e(se).top ?? ""}px`,
          height: `${e(se).height ?? ""}px`
        })), y(je, W);
      }, ft = (je) => {
        var W = Hh();
        let pe;
        var Ie = f(W), We = p(Ie), Ze = f(We);
        F(
          (qe, $e) => {
            pe = Ht(W, "", pe, { top: `${e(se).top ?? ""}px` }), j(Ie, `${qe ?? ""} `), j(Ze, $e);
          },
          [
            () => Cl(e(se).day),
            () => ze(e(se).indices)
          ]
        ), y(je, W);
      };
      G(Le, (je) => {
        e(se).tiles ? je(at) : je(ft, -1);
      });
    }
    y(Z, Pe);
  });
  var tt = p(Je, 2);
  {
    var it = (Z) => {
      var se = qh(), Pe = f(se);
      F(() => j(Pe, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(Z, se);
    };
    G(tt, (Z) => {
      e(l) && !e(u).length && Z(it);
    });
  }
  var xt = p(Me, 2);
  {
    var Ne = (Z) => {
      var se = Uh(), Pe = f(se);
      {
        var Le = (yt) => {
          var le = Yh(), be = f(le);
          F(() => j(be, e(i) || a())), y(yt, le);
        };
        G(Pe, (yt) => {
          (e(i) || a()) && yt(Le);
        });
      }
      var at = p(Pe, 2), ft = f(at);
      let je;
      var W = p(f(ft)), pe = f(W), Ie = p(W, 4);
      let We;
      var Ze = f(Ie), qe = p(ft, 2), $e = p(qe, 2), mt = p($e, 2), Oe = p(mt, 2), nt = f(Oe);
      pn(at, (yt) => mn?.(yt)), F(
        (yt, le, be) => {
          je = Ht(ft, "", je, yt), j(pe, le), We = Xe(Ie, 1, "svelte-1bn1j5r", null, We, { some: e(I).discarding }), j(Ze, be), mt.disabled = !e(m).length, Oe.disabled = !e(l), j(nt, e(k) ? `Add ${e(k)}` : "Finish");
        },
        [
          () => ({ "--digits": `${wt(e(s).length).length ?? ""}ch` }),
          () => wt(e(I).keeping),
          () => wt(e(I).discarding)
        ]
      ), V("click", qe, () => w(x, "cancel")), V("click", $e, () => w(x, "keys")), V("click", mt, q), V("click", Oe, () => w(x, "add")), y(Z, se);
    };
    G(xt, (Z) => {
      (e(l) || e(i)) && Z(Ne);
    });
  }
  var Ue = p(xt, 2);
  {
    var ue = (Z) => {
      {
        let se = /* @__PURE__ */ Y(() => _e(e(b).shot));
        li(Z, {
          get x() {
            return e(b).x;
          },
          get y() {
            return e(b).y;
          },
          get items() {
            return e(se);
          },
          onclose: () => w(b, null)
        });
      }
    };
    G(Ue, (Z) => {
      e(b) && Z(ue);
    });
  }
  var de = p(Ue, 2);
  {
    var Ee = (Z) => {
      const se = /* @__PURE__ */ Y(() => e(B).get(e(u)[e(d)].g));
      {
        let Pe = /* @__PURE__ */ Y(() => e(A).has(e(u)[e(d)].s));
        Lh(Z, {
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
            return e(Pe);
          },
          get group() {
            return e(se);
          },
          ongo: (Le) => Se(e(d) + Le),
          onflip: () => he([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => te(e(u)[e(d)].g),
          onclose: () => w(g, !1)
        });
      }
    };
    G(de, (Z) => {
      e(g) && e(u)[e(d)] && Z(Ee);
    });
  }
  var Re = p(de, 2);
  {
    var ct = (Z) => {
      {
        let se = /* @__PURE__ */ Y(() => e(k) ? `Add ${e(k)}?` : "Finish without adding any?"), Pe = /* @__PURE__ */ Y(() => e(k) ? `Add ${e(k)}` : "Finish");
        ol(Z, {
          get title() {
            return e(se);
          },
          get yes() {
            return e(Pe);
          },
          onno: () => w(x, ""),
          onyes: async () => {
            w(x, ""), await re, t.onadd();
          },
          children: (Le, at) => {
            var ft = Wh(), je = f(ft);
            {
              var W = ($e) => {
                var mt = Wi(), Oe = f(mt);
                F((nt) => j(Oe, `${nt ?? ""} will be copied into the library.`), [() => Pn(e(I).bytes)]), y($e, mt);
              };
              G(je, ($e) => {
                e(k) && $e(W);
              });
            }
            var pe = p(je, 2);
            {
              var Ie = ($e) => {
                var mt = Wi(), Oe = f(mt);
                F((nt) => j(Oe, `The ${nt ?? ""} discarded will be remembered as turned down.`), [() => wt(e(I).discarding)]), y($e, mt);
              };
              G(pe, ($e) => {
                e(I).discarding && $e(Ie);
              });
            }
            var We = p(pe, 2), Ze = p(f(We)), qe = f(Ze);
            F(
              ($e) => {
                ce(Ze, "title", t.batch.source), j(qe, $e);
              },
              [() => qo(t.batch.source)]
            ), y(Le, ft);
          },
          $$slots: { default: !0 }
        });
      }
    }, ut = (Z) => {
      ol(Z, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (se, Pe) => {
          var Le = Kh();
          y(se, Le);
        },
        $$slots: { default: !0 }
      });
    }, Et = (Z) => {
      ol(Z, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(x, ""),
        onyes: () => w(x, ""),
        children: (se, Pe) => {
          var Le = Xh(), at = Qe(Le);
          kt(
            at,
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
            ([ft, je]) => ft,
            (ft, je) => {
              var W = /* @__PURE__ */ Y(() => yr(je, 2));
              let pe = () => e(W)[0], Ie = () => e(W)[1];
              var We = Vh(), Ze = Qe(We);
              kt(Ze, 20, () => pe().split(" "), (mt) => mt, (mt, Oe) => {
                var nt = Gh(), yt = f(nt);
                F(() => j(yt, Oe)), y(mt, nt);
              });
              var qe = p(Ze, 2), $e = f(qe);
              F(() => j($e, Ie())), y(ft, We);
            }
          ), y(se, Le);
        },
        $$slots: { default: !0 }
      });
    };
    G(Re, (Z) => {
      e(x) === "add" ? Z(ct) : e(x) === "cancel" ? Z(ut, 1) : e(x) === "keys" && Z(Et, 2);
    });
  }
  F(() => {
    Ae = Ht(Me, "", Ae, { "padding-top": `${e(C) + 30}px` }), Ye = Ht(Je, "", Ye, { height: `${e(z).height ?? ""}px` });
  }), uv("y", () => e(M), (Z) => w(M, Z, !0)), Ou("innerHeight", (Z) => w(O, Z, !0)), V("pointermove", Je, Te), cr(Je, "clientWidth", (Z) => w(S, Z)), y(n, Ge), Ct();
}
It(["click", "pointermove"]);
var Qh = /* @__PURE__ */ E('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), $h = /* @__PURE__ */ E('<div class="drive none svelte-n43wxv"> </div>'), eg = /* @__PURE__ */ E('<p class="error svelte-n43wxv" role="alert"> </p>'), tg = /* @__PURE__ */ E(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function ng(n, t) {
  Ot(t, !0);
  let a = ae(t, "error", 3, ""), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(void 0);
  async function u() {
    w(s, (await Zn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  dn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    w(o, !0), w(i, "");
    try {
      const v = (await Zn.pick()).path;
      v && (w(r, v, !0), await ir(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      w(i, v.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function h(v) {
    w(l, v, !0), w(i, ""), await t.onscan(v), w(l, "");
  }
  si(n, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var x = tg(), m = p(Qe(x), 2);
      kt(
        m,
        17,
        () => e(s) ?? [],
        (k) => k.path,
        (k, R) => {
          var D = Qh(), U = p(f(D), 2), K = f(U), fe = f(K), ee = p(K, 2), re = f(ee), oe = p(U, 2), he = f(oe);
          F(
            (q, Q) => {
              D.disabled = !!e(l), ce(D, "title", e(R).path), j(fe, e(R).label || "Card"), j(re, `${q ?? ""} · ${Q ?? ""} on it`), j(he, e(l) === e(R).path ? "Starting…" : "Find new photos");
            },
            [
              () => qo(e(R).path, 40),
              () => Pn(e(R).used)
            ]
          ), V("click", D, () => h(e(R).path)), y(k, D);
        },
        (k) => {
          var R = $h(), D = f(R);
          F(() => j(D, e(s) ? "Put a card in and it will show up here." : "")), y(k, R);
        }
      );
      var b = p(m, 2), S = p(f(b), 2), M = f(S);
      Kl(M);
      var O = p(M, 2), C = f(O), B = p(O, 2);
      let A;
      var z = f(B);
      Rn(B, (k) => w(c, k), () => e(c));
      var N = p(b, 2);
      {
        var I = (k) => {
          var R = eg(), D = f(R);
          F(() => j(D, e(i) || a())), y(k, R);
        };
        G(N, (k) => {
          (e(i) || a()) && k(I);
        });
      }
      F(
        (k, R) => {
          ce(M, "title", e(r)), O.disabled = e(o), j(C, e(o) ? "Choosing…" : "Choose…"), A = Xe(B, 1, "menu", null, A, k), B.disabled = R, j(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), zt("submit", b, (k) => {
        k.preventDefault(), h(e(r));
      }), js(M, () => e(r), (k) => w(r, k)), V("click", O, d), y(v, x);
    },
    $$slots: { default: !0 }
  }), Ct();
}
It(["click"]);
var ag = /* @__PURE__ */ E('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), rg = /* @__PURE__ */ Bn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), sg = /* @__PURE__ */ E('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), og = /* @__PURE__ */ E('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), lg = /* @__PURE__ */ E('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), ig = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), cg = /* @__PURE__ */ E('<button class="menu">Cancel import</button>'), ug = /* @__PURE__ */ E('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), dg = /* @__PURE__ */ E('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), fg = /* @__PURE__ */ E('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function vg(n, t) {
  Ot(t, !0);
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ Y(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ Y(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Pn(x) : wt(x), d = /* @__PURE__ */ Y(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), h = /* @__PURE__ */ Y(() => e(d) > 0.05 ? Av(e(l).left) : ""), v = /* @__PURE__ */ Y(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), g = /* @__PURE__ */ Y(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ Y(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    si(n, {
      get title() {
        return e(x);
      },
      children: (m, b) => {
        var S = fg(), M = Qe(S), O = f(M), C = p(M, 2);
        {
          var B = (A) => {
            var z = dg(), N = Qe(z);
            Fs(N, () => e(i), (q) => {
              var Q = ag();
              let te;
              var J = f(Q);
              let _e;
              F(
                (Se) => {
                  te = Xe(Q, 1, "track svelte-1p70u5a", null, te, { unknown: t.running && !e(d) }), ce(Q, "aria-label", a[e(o)[e(i)]]), ce(Q, "aria-valuenow", Se), _e = Ht(J, "", _e, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(q, Q);
            });
            var I = p(N, 2), k = f(I), R = f(k), D = p(k, 2), U = f(D), K = p(I, 2);
            kt(K, 22, () => e(o), (q) => q, (q, Q, te) => {
              var J = sg();
              let _e;
              var Se = f(J), me = f(Se);
              {
                var xe = (Fe) => {
                  var ge = rg();
                  y(Fe, ge);
                };
                G(me, (Fe) => {
                  e(te) < e(i) && Fe(xe);
                });
              }
              var Te = p(Se);
              F(() => {
                ce(J, "aria-current", e(te) === e(i) ? "step" : void 0), _e = Xe(J, 1, "svelte-1p70u5a", null, _e, {
                  done: e(te) < e(i),
                  now: e(te) === e(i),
                  still: !t.running
                }), j(Te, ` ${a[Q] ?? ""}`);
              }), y(q, J);
            });
            var fe = p(K, 2);
            {
              var ee = (q) => {
                var Q = lg(), te = f(Q), J = f(te), _e = f(J), Se = p(J), me = f(Se), xe = p(te, 2);
                kt(xe, 17, () => e(v), ([Te, Fe]) => Te, (Te, Fe) => {
                  var ge = /* @__PURE__ */ Y(() => yr(e(Fe), 2));
                  let ze = () => e(ge)[0], ne = () => e(ge)[1];
                  var we = og(), Ge = f(we), st = f(Ge), Me = p(Ge), Ae = f(Me);
                  F(
                    (Je) => {
                      Xe(we, 1, Bo(ze()), "svelte-1p70u5a"), j(st, Je), j(Ae, ne());
                    },
                    [
                      () => t.batch?.files ? wt(t.batch.counts[ze()] ?? 0) : "–"
                    ]
                  ), y(Te, we);
                }), F(
                  (Te, Fe) => {
                    j(_e, Te), j(me, `found${Fe ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? wt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Pn(t.batch.bytes)}` : ""
                  ]
                ), y(q, Q);
              };
              G(fe, (q) => {
                e(s) || q(ee);
              });
            }
            var re = p(fe, 2);
            {
              var oe = (q) => {
                var Q = ig(), te = p(f(Q), 2);
                V("click", te, function(...J) {
                  t.onstop?.apply(this, J);
                }), y(q, Q);
              }, he = (q) => {
                var Q = ug(), te = f(Q);
                let J;
                var _e = f(te), Se = p(te, 2);
                {
                  var me = (Te) => {
                    var Fe = cg();
                    V("click", Fe, function(...ge) {
                      t.oncancel?.apply(this, ge);
                    }), y(Te, Fe);
                  };
                  G(Se, (Te) => {
                    e(s) || Te(me);
                  });
                }
                var xe = p(Se, 2);
                F(
                  (Te) => {
                    J = Xe(te, 1, "svelte-1p70u5a", null, J, Te), j(_e, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), V("click", xe, function(...Te) {
                  t.oncontinue?.apply(this, Te);
                }), y(q, Q);
              };
              G(re, (q) => {
                t.running ? q(oe) : q(he, -1);
              });
            }
            F(
              (q) => {
                j(R, `${q ?? ""} `), j(U, t.running ? e(h) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(A, z);
          };
          G(C, (A) => {
            t.running !== "drop" && A(B);
          });
        }
        F(
          (A) => {
            ce(M, "title", t.batch?.source), j(O, `${A ?? ""} `);
          },
          [
            () => t.batch ? qo(t.batch.source, 72) : ""
          ]
        ), y(m, S);
      },
      $$slots: { default: !0 }
    });
  }
  Ct();
}
It(["click"]);
var hg = /* @__PURE__ */ E('<p class="quiet svelte-1aecffl"> </p>'), gg = /* @__PURE__ */ E("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), pg = /* @__PURE__ */ E('<!> <main class="svelte-1aecffl"><!></main>', 1);
function mg(n, t) {
  Ot(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(Dt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => e(a)?.batch ?? null), i = /* @__PURE__ */ Y(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      w(a, await Zn.status(), !0), w(r, "");
    } catch (m) {
      w(r, m.message, !0);
    }
  }
  async function u(m) {
    try {
      await m(), await c();
    } catch (b) {
      await c(), w(r, b.message, !0);
    }
  }
  Pt(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], b = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = m ? `${m}…` : b ?? "Add photos";
  }), dn(() => {
    let m = 0;
    const b = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), m = setTimeout(b, e(a)?.running ? 600 : 5e3);
    };
    return b(), () => clearTimeout(m);
  });
  function d() {
    w(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var h = Fn(), v = Qe(h);
  {
    var g = (m) => {
      {
        let b = /* @__PURE__ */ Y(() => e(a).error || e(r));
        Zh(m, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Zn.add),
          oncancel: () => u(Zn.drop),
          get error() {
            return e(b);
          }
        });
      }
    }, x = (m) => {
      var b = pg(), S = Qe(b);
      Yo(S, {});
      var M = p(S, 2), O = f(M);
      {
        var C = (I) => {
          var k = hg(), R = f(k);
          F(() => j(R, e(r) || "Loading…")), y(I, k);
        }, B = (I) => {
          var k = gg();
          y(I, k);
        }, A = (I) => {
          {
            let k = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            ng(I, {
              onscan: (R) => u(() => Zn.scan(R)),
              get error() {
                return e(k);
              }
            });
          }
        }, z = (I) => {
          th(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, N = (I) => {
          {
            let k = /* @__PURE__ */ Y(() => e(i) === "start" ? null : e(l)), R = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            vg(I, {
              get batch() {
                return e(k);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(R);
              },
              onstop: () => u(Zn.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Zn.add() : Zn.scan()),
              oncancel: () => u(Zn.drop)
            });
          }
        };
        G(O, (I) => {
          e(a) === null ? I(C) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(A, 2) : e(i) === "done" && !e(a).running ? I(z, 3) : I(N, -1) : I(B, 1);
        });
      }
      y(m, b);
    };
    G(v, (m) => {
      e(i) === "review" && !e(a).running ? m(g) : m(x, -1);
    });
  }
  y(n, h), Ct();
}
class bg {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = eu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const _g = /\(.+\)/, wg = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class yg extends bg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = _g.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => wg.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Ff(s, "change", o)
    );
  }
}
const as = "G:\\photos", Ki = [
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
      value: t ? `${as}\\${t}\\${n.key}` : `${as}\\${n.key}`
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
function Wu(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = as.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function di(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function kg(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Gi = { width: "wide", height: "tall", long_edge: "on the long side" };
function Ro(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Gi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Gi[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function xg(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Ku(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && xg(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const ro = (n, t = jt, a = jt, r = jt, s = jt) => {
  var o = Sg(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  F(
    (g, x) => {
      Xe(l, 1, Bo(t()), "svelte-1vgp6n7"), j(i, a()), j(d, g), j(v, x);
    },
    [
      () => r() === void 0 ? "…" : wt(r()),
      () => r() === void 0 ? "" : Pn(s())
    ]
  ), y(n, o);
};
var Sg = /* @__PURE__ */ E('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Mg = /* @__PURE__ */ E('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Eg(n, t) {
  Ot(t, !0);
  let a = ae(t, "counts", 3, null), r = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), o = ae(t, "stale", 3, !1), l = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => r() === "loading");
  var c = Mg(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  ro(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = p(v, 2);
  ro(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = p(u, 2), m = p(f(x), 2), b = f(m);
  let S;
  var M = f(b);
  ro(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var O = p(M, 2);
  ro(O, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var C = p(b, 2), B = f(C), A = p(m, 2);
  let z;
  var N = f(A);
  {
    var I = (U) => {
      var K = an("This can take half a minute.");
      y(U, K);
    }, k = (U) => {
      var K = an("Rules changed since this count. Recounting can take half a minute.");
      y(U, K);
    }, R = (U) => {
      var K = an();
      F(() => j(K, `Saved rules only, counted at ${s() ?? ""}.`)), y(U, K);
    }, D = (U) => {
      var K = an("Not counted yet.");
      y(U, K);
    };
    G(N, (U) => {
      e(i) ? U(I) : o() ? U(k, 1) : r() ? U(R, 2) : U(D, -1);
    });
  }
  F(() => {
    d = Xe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), S = Xe(b, 1, "svelte-1vgp6n7", null, S, { outdated: o() || e(i) }), C.disabled = e(i), j(B, e(i) ? "Counting…" : "Recount"), z = Xe(A, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), V("click", C, function(...U) {
    t.onfiles?.apply(this, U);
  }), y(n, c), Ct();
}
It(["click"]);
function Gu(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Tg(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function Ag(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Vu(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Vi = "";
var Rg = /* @__PURE__ */ E('<span class="badge"> </span>'), Pg = /* @__PURE__ */ E('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), zg = /* @__PURE__ */ E('<button class="link">Name people</button>'), Og = /* @__PURE__ */ E('<button class="link">Clear</button>'), Cg = /* @__PURE__ */ E('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Lg = /* @__PURE__ */ E('<span class="n"> </span>'), Ng = /* @__PURE__ */ E('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Ig = /* @__PURE__ */ E('<p class="quiet svelte-19tg5h7"> </p>'), Dg = /* @__PURE__ */ E('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Fg = /* @__PURE__ */ E('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Xu(n, t) {
  Ot(t, !0);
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
  }, i = (C) => {
    const [B, A] = [
      l[a()[C - 1]?.name],
      l[a()[C].name]
    ];
    return B !== void 0 && A !== void 0 && B !== A;
  };
  let c = /* @__PURE__ */ $(Dt(Vi)), u = /* @__PURE__ */ $("");
  const d = (C) => r()[C] ?? [], h = /* @__PURE__ */ Y(() => a().find((C) => C.name === e(c)) ?? a().find((C) => d(C.name).length > 0) ?? a().find(({ one: C, options: B }) => !C && B.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ Y(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ Y(() => (e(h)?.options ?? []).filter((C) => e(v).every((B) => C.label.toLowerCase().includes(B))));
  function x(C) {
    w(c, Vi = C, !0), w(u, "");
  }
  function m(C) {
    C.key !== "Escape" || !e(u) || (C.preventDefault(), C.stopPropagation(), w(u, ""));
  }
  var b = Fg(), S = f(b);
  kt(S, 23, a, (C) => C.name, (C, B, A, z) => {
    const N = /* @__PURE__ */ Y(() => d(e(B).name).length);
    var I = Pg();
    let k;
    var R = f(I), D = f(R), U = p(R, 2);
    {
      var K = (fe) => {
        var ee = Rg(), re = f(ee);
        F(() => j(re, e(N))), y(fe, ee);
      };
      G(U, (fe) => {
        e(N) && fe(K);
      });
    }
    F(
      (fe) => {
        k = Xe(I, 1, "item kind svelte-19tg5h7", null, k, fe), ce(I, "aria-selected", e(B) === e(h)), ce(I, "data-current", e(B) === e(h)), j(D, e(B).title);
      },
      [
        () => ({
          here: e(B) === e(h),
          starts: i(e(A))
        })
      ]
    ), V("click", I, () => x(e(B).name)), y(C, I);
  });
  var M = p(S, 2);
  {
    var O = (C) => {
      var B = Dg(), A = f(B), z = f(A), N = f(z), I = p(z, 2);
      {
        var k = (re) => {
          var oe = zg();
          V("click", oe, () => location.assign("/people")), y(re, oe);
        };
        G(I, (re) => {
          e(h).name === "person" && !hn && re(k);
        });
      }
      var R = p(I, 2);
      {
        var D = (re) => {
          var oe = Og();
          V("click", oe, () => s()(e(h).name, [])), y(re, oe);
        }, U = /* @__PURE__ */ Y(() => d(e(h).name).length);
        G(R, (re) => {
          e(U) && re(D);
        });
      }
      var K = p(A, 2);
      {
        var fe = (re) => {
          var oe = Cg();
          F(() => ce(oe, "aria-label", `Search ${e(h).title ?? ""}`)), V("keydown", oe, m), js(oe, () => e(u), (he) => w(u, he)), y(re, oe);
        };
        G(K, (re) => {
          e(h).options.length > o && re(fe);
        });
      }
      var ee = p(K, 2);
      kt(
        ee,
        21,
        () => e(g),
        (re) => re.value,
        (re, oe) => {
          const he = /* @__PURE__ */ Y(() => Tg(e(h), r(), e(oe).value));
          var q = Ng();
          let Q;
          var te = f(q), J = p(te, 2), _e = f(J), Se = p(J, 2);
          {
            var me = (xe) => {
              var Te = Lg(), Fe = f(Te);
              F((ge) => j(Fe, ge), [() => wt(e(oe).count)]), y(xe, Te);
            };
            G(Se, (xe) => {
              e(oe).count !== null && xe(me);
            });
          }
          F(() => {
            Q = Xe(q, 1, "item", null, Q, { on: e(he) }), ce(q, "role", e(h).one ? "radio" : "checkbox"), ce(q, "aria-checked", e(he)), ce(q, "title", e(oe).label), Xe(te, 1, Bo(e(h).one ? "tickmark" : "box")), j(_e, e(oe).label);
          }), V("click", q, () => s()(e(h).name, Ag(e(h), r(), e(oe).value))), y(re, q);
        },
        (re) => {
          var oe = Ig(), he = f(oe);
          F((q) => j(he, q), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(re, oe);
        }
      ), F(() => {
        ce(B, "aria-label", e(h).title), j(N, e(h).title), ce(ee, "role", e(h).one ? "radiogroup" : null), ce(ee, "aria-label", e(h).one ? e(h).title : null);
      }), y(C, B);
    };
    G(M, (C) => {
      e(h) && C(O);
    });
  }
  y(n, b), Ct();
}
It(["click", "keydown"]);
const Ju = "photolib.mix";
function jg(n, t) {
  return n[t.name] ?? t.start;
}
function Bg(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Zu(n) {
  return Object.keys(n).length > 0;
}
function Xi(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Ji(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function Hg(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function qg() {
  try {
    const n = JSON.parse(localStorage.getItem(Ju) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Yg(n) {
  try {
    localStorage.setItem(Ju, JSON.stringify(n));
  } catch {
  }
  return n;
}
var Ug = /* @__PURE__ */ E('<button class="link">Reset</button>'), Wg = /* @__PURE__ */ E('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Kg = /* @__PURE__ */ E('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Gg = /* @__PURE__ */ E('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Qu(n, t) {
  Ot(t, !0);
  let a = ae(t, "groups", 19, () => []), r = ae(t, "mix", 19, () => ({})), s = ae(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ $(Dt({ ...r() }));
  const l = Lu((S) => s()(S), 220);
  dv(() => l.now(yi(e(o))));
  const i = /* @__PURE__ */ Y(() => a().flatMap((S) => S.sliders));
  function c(S, M) {
    w(o, Bg(e(o), S, M), !0), l(yi(e(o)));
  }
  function u(S) {
    w(o, S, !0), l.now(S);
  }
  var d = Gg(), h = f(d), v = p(f(h), 2), g = p(v, 2);
  {
    var x = (S) => {
      var M = Ug();
      V("click", M, () => u({})), y(S, M);
    }, m = /* @__PURE__ */ Y(() => Zu(e(o)));
    G(g, (S) => {
      e(m) && S(x);
    });
  }
  var b = p(h, 2);
  kt(b, 21, a, (S) => S.title, (S, M) => {
    var O = Kg(), C = f(O), B = f(C), A = p(C, 2);
    kt(A, 17, () => e(M).sliders, (z) => z.name, (z, N) => {
      const I = /* @__PURE__ */ Y(() => jg(e(o), e(N)));
      var k = Wg();
      let R;
      var D = f(k), U = f(D), K = p(D, 2);
      let fe;
      var ee = f(K);
      F(
        (re) => {
          ce(k, "title", e(N).about), R = Xe(k, 1, "svelte-1t49skv", null, R, { moved: e(N).name in e(o) }), j(U, e(N).label), fe = Ht(K, "", fe, { "--at": (e(I) + 100) / 200 }), Ba(ee, e(I)), ce(ee, "aria-label", e(N).label), ce(ee, "aria-valuetext", re);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), V("input", ee, (re) => c(e(N), re.currentTarget.valueAsNumber)), V("dblclick", ee, () => c(e(N), e(N).start)), y(z, k);
    }), F(() => j(B, e(M).title)), y(S, O);
  }), V("click", v, () => u(Hg(e(i)))), y(n, d), Ct();
}
It(["click", "input", "dblclick"]);
var Vg = /* @__PURE__ */ E('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Es(n, t) {
  Ot(t, !0);
  let a = ae(t, "left", 3, 0), r = /* @__PURE__ */ $(null);
  dn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Vg();
  let o;
  var l = f(s);
  Gs(l, () => t.children), Rn(s, (i) => w(r, i), () => e(r)), pn(s, (i) => mn?.(i)), F(() => {
    ce(s, "aria-label", t.label), o = Ht(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    oi?.apply(this, i);
  }), va(1, s, () => To, () => ({ duration: 180 })), va(2, s, () => To, () => ({ duration: 110 })), y(n, s), Ct();
}
It(["keydown"]);
var Xg = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), Jg = /* @__PURE__ */ E('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Zg = /* @__PURE__ */ E('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Qg = /* @__PURE__ */ E("<!> <!>", 1), $g = /* @__PURE__ */ E('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), ep = /* @__PURE__ */ E('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function $u(n, t) {
  Ot(t, !0);
  let a = ae(t, "offered", 3, null), r = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), o = ae(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => a()?.levels ?? []), i = /* @__PURE__ */ Y(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ $(null);
  function u(O) {
    const C = { ...t.stacking, ...O };
    r().photos > 0 ? w(c, C, !0) : o()(C);
  }
  function d(O) {
    O !== e(i) && u({ level: O === a().default ? null : O });
  }
  var h = ep(), v = f(h), g = p(f(v), 2);
  let x;
  var m = p(v, 2);
  {
    var b = (O) => {
      var C = Qg(), B = Qe(C);
      {
        var A = (I) => {
          var k = Jg(), R = p(f(k), 2);
          kt(R, 21, () => e(l), (K) => K.value, (K, fe) => {
            var ee = Xg();
            let re;
            var oe = f(ee);
            F(() => {
              re = Xe(ee, 1, "segment", null, re, { on: e(fe).value === e(i) }), ce(ee, "aria-checked", e(fe).value === e(i)), j(oe, e(fe).label);
            }), V("click", ee, () => d(e(fe).value)), y(K, ee);
          });
          var D = p(R, 2), U = f(D);
          F((K) => j(U, K), [
            () => e(l).find((K) => K.value === e(i))?.hint ?? ""
          ]), y(I, k);
        };
        G(B, (I) => {
          e(l).length && I(A);
        });
      }
      var z = p(B, 2);
      {
        var N = (I) => {
          var k = Zg();
          y(I, k);
        };
        G(z, (I) => {
          s() && I(N);
        });
      }
      y(O, C);
    };
    G(m, (O) => {
      t.stacking.on && O(b);
    });
  }
  var S = p(m, 2);
  {
    var M = (O) => {
      var C = $g(), B = f(C), A = f(B), z = p(B, 2), N = f(z), I = p(N, 2);
      F(
        (k) => j(A, `This clears your selection of ${k ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => wt(r().photos)]
      ), V("click", N, () => w(c, null)), V("click", I, () => {
        const k = e(c);
        w(c, null), o()(k);
      }), y(O, C);
    };
    G(S, (O) => {
      e(c) && O(M);
    });
  }
  F(() => {
    ce(v, "aria-checked", t.stacking.on), x = Xe(g, 1, "switch", null, x, { on: t.stacking.on });
  }), V("click", v, () => u({ on: !t.stacking.on })), y(n, h), Ct();
}
It(["click"]);
const gn = 4, is = 220, ed = 380, Po = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Zi = 384, tp = 0.9;
function np(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Zi ? !1 : Math.max(t, a) * r >= Zi * tp;
}
const ap = 3;
function td(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Po[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Uo(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const fi = 28, Bl = 34, rp = 24, zo = 28, nd = 14, Qi = 6, sp = 2, op = 0.375, lp = 0.95, ip = 2e-3, cp = 0.01, up = 0.12, dp = 960, fp = 0.02, vp = 800, hp = 640, gp = 1.5, pp = 3, vi = 8;
function qa(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + vi && s < n.length; s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const $i = 2 ** 20;
function mp(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? qa(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const v = Math.round(Uo(n[h]) * $i) / $i, g = s ? qa(n, h, s) : u;
    l[h - t + 1] = l[h - t] + v, i[h - t + 1] = i[h - t] + v * td(r, n[h]), c[h - t + 1] = c[h - t] + (g === u ? 0 : 1), u = g;
  }
  const d = (h, v) => c[v - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, v) => l[v - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => d(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, v) {
      const g = d(h + 1, v), x = o ? (zo + gn) * d(h, v) + nd * g : (fi - gn) * g;
      return (a - gn * (v - h - 1) - x + i[v - t] - i[h - t]) / (l[v - t] - l[h - t]);
    }
  };
}
function bp(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let m = n, b; m < t; m = b) {
    for (b = m + 1; b < t && !l(b); ) b++;
    (s || !l(m) || o(m, b) < a * lp) && u.fill(1, m - n, b - n);
  }
  const d = (m) => m === n || m === t || l(m) || u[m - n] === 1, h = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  h[0] = 0;
  for (let m = n + 1; m <= t; m++) {
    if (!d(m)) continue;
    const b = m === t ? r : l(m), S = u[m - 1 - n];
    for (let M = m - 1; M >= n && !(u[M - n] !== S || S && !s && i(M + 1, m)); M--) {
      if (!d(M)) continue;
      const O = o(M, m);
      let C = Math.log(O / a) ** 2;
      if (O < a && C >= h[m - n]) break;
      let B = 0;
      if (O > a) {
        const z = ip + (b ? cp : up) * (1 - a / O);
        m === t && !r ? C = 0 : !s && z < C && ([C, B] = [z, 1]);
      }
      s && !l(M) && i(M + 1, m) && (C += fp);
      const A = h[M - n] + C;
      A < h[m - n] && (h[m - n] = A, v[m - n] = M, g[m - n] = B);
    }
  }
  const x = [];
  for (let m = t; m > n; m = x[0].from) {
    const b = v[m - n];
    x.unshift({ from: b, to: m, height: o(b, m), short: g[m - n] === 1 });
  }
  return x;
}
function _p(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - vi, d = mp(n, t, a, o, l, i), h = a <= hp && c >= ed, v = h ? a * gp : c / (1 + op * c / a), g = h ? a * pp : vp, x = a <= dp;
  let m = t, b = t;
  for (; m < u; ) {
    for (; b < u && d.wide(m, b) * v < a * Qi; ) b++;
    const S = d.wide(m, b) * v < a * Qi;
    if (S && !r) break;
    const M = bp(m, b, v, S, x, d);
    S || (M.length = Math.max(1, M.length - sp));
    for (const O of M) {
      const C = O.short || O.height > g;
      s(O.from, O.to, Math.round(C ? v : O.height), C), m = O.to;
    }
  }
  return m;
}
function mo(n, t, a, r, s, o, l = null, i = !1, c = is) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + gn : 0;
  return _p(t, a, r, s, (v, g, x, m = !1) => {
    const b = [];
    for (let M = v; l && M < g; M++) {
      const O = qa(t, M, l), C = M > 0 ? qa(t, M - 1, l) : void 0;
      O !== C && b.push({ at: M, day: O, month: C === void 0 || O?.slice(0, 7) !== C?.slice(0, 7) });
    }
    const S = b.length && !i ? Bl + (v > 0 ? rp : 0) : 0;
    n.push({ top: d + S, height: x, from: v, to: g, lead: S, loose: m, days: b, beside: i }), d += S + x + gn;
  }, o, l, i, c);
}
function Wa(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += zo + gn + (l > n.from ? nd : 0) : l > n.from && (o += fi - gn));
    const i = td(r, t[l]), c = Math.round(Uo(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + gn;
  }
  return s;
}
function il(n, t, a, r) {
  if (!n.days.length) return [];
  const s = Wa(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - gn - zo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: zo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - fi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - Bl, height: Bl };
  });
}
function wp(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function Os(n, t) {
  return Po[n] ? wp(t, Po[n].steps.length) : [];
}
function hi(n, t, a, r) {
  const { steps: s, lean: o } = Po[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, h = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + ap * (u + 1) / t) };
  });
}
function cl(n, t, a, r, s) {
  const o = Tn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of Wa(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Tn(n, t, a) {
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
const rs = [95, 125, 165, is, 290, ed], gi = rs.flatMap((n, t) => t ? [Math.round(Math.sqrt(rs[t - 1] * n)), n] : [n]);
function Xr(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return gi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const Hs = rs[0], pi = rs[rs.length - 1], ad = "photos.zoom";
function Ns(n, t, a = rs) {
  const r = Xr(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function rd(n) {
  return 100 * Math.log(n / Hs) / Math.log(pi / Hs);
}
function sd(n) {
  return Math.round(Hs * (pi / Hs) ** (n / 100));
}
function yp() {
  const n = Number(localStorage.getItem(ad));
  return n >= Hs && n <= pi ? n : is;
}
function kp(n) {
  return localStorage.setItem(ad, String(n)), n;
}
var xp = /* @__PURE__ */ E('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Sp = /* @__PURE__ */ E('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ec(n, t) {
  Ot(t, !0);
  const a = (h, v = jt, g = jt, x = jt, m = jt, b = jt, S = jt, M = jt, O = jt) => {
    const C = /* @__PURE__ */ Y(() => Ns(t.size, v()));
    var B = xp(), A = f(B), z = f(A);
    F(() => {
      ce(B, "title", x()), ce(B, "aria-label", g()), ce(B, "aria-disabled", e(C) === null), ce(z, "x", m()), ce(z, "y", b()), ce(z, "width", S()), ce(z, "height", M()), ce(z, "rx", O());
    }), V("click", B, () => e(C) !== null && t.onzoom(e(C))), y(h, B);
  }, r = /* @__PURE__ */ Y(() => rd(t.size));
  function s(h) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[h.key];
    if (!v) return;
    h.preventDefault();
    const g = Ns(t.size, v, gi);
    g !== null && t.onzoom(g);
  }
  var o = Sp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(f(i), 6), d = p(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), F(
    (h) => {
      c = Ht(i, "", c, { "--at": e(r) / 100 }), ce(u, "aria-valuetext", `${h ?? ""} pixels tall`), Ba(u, e(r));
    },
    [() => Xr(t.size)]
  ), V("keydown", u, s), V("input", u, (h) => t.onzoom(sd(h.currentTarget.valueAsNumber))), y(n, o), Ct();
}
It(["click", "keydown", "input"]);
var Mp = /* @__PURE__ */ E('<span class="badge"> </span>'), Ep = /* @__PURE__ */ E("Filters<!>", 1), Tp = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Ap = /* @__PURE__ */ E('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rp = /* @__PURE__ */ E('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Pp = /* @__PURE__ */ E('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), zp = /* @__PURE__ */ E('<button class="link svelte-zne36e">Clear all</button>'), Op = /* @__PURE__ */ E("<div><!> <!></div>"), Cp = /* @__PURE__ */ E('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Lp = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Np = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), Ip = /* @__PURE__ */ E('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Dp = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Fp = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Sign out</span></button>'), jp = /* @__PURE__ */ E('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Bp = /* @__PURE__ */ E('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Hp = /* @__PURE__ */ E('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), qp = /* @__PURE__ */ E('<button class="menu go">Stack these</button>'), Yp = /* @__PURE__ */ E('<button class="menu go"> </button>'), Up = /* @__PURE__ */ E('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Wp = /* @__PURE__ */ E('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Kp = /* @__PURE__ */ E('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Gp = /* @__PURE__ */ E('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Vp(n, t) {
  Ot(t, !0);
  const a = (Oe, nt = jt, yt) => {
    let le = /* @__PURE__ */ Ys(() => Ul(yt?.(), !1));
    var be = Tp();
    let Ke;
    var Ve = f(be);
    {
      var ot = (pt) => {
        var dt = an();
        F(() => j(dt, e(xe))), y(pt, dt);
      }, vt = (pt) => {
        var dt = an("Style");
        y(pt, dt);
      }, St = (pt) => {
        var dt = Ep(), _t = p(Qe(dt));
        {
          var ht = (gt) => {
            var qt = Mp(), Yt = f(qt);
            F(() => j(Yt, e(Te))), y(gt, qt);
          };
          G(_t, (gt) => {
            e(Te) && gt(ht);
          });
        }
        y(pt, dt);
      }, Mt = (pt) => {
        var dt = an();
        F(() => j(dt, i().on ? "Stacks" : "Stacks off")), y(pt, dt);
      };
      G(Ve, (pt) => {
        nt() === "sort" ? pt(ot) : nt() === "mix" ? pt(vt, 1) : nt() === "filters" ? pt(St, 2) : pt(Mt, -1);
      });
    }
    F(() => {
      Ke = Xe(be, 1, "menu svelte-zne36e", null, Ke, { open: e(he) === nt(), on: e(le) }), ce(be, "aria-expanded", e(he) === nt());
    }), V("click", be, (pt) => Me(nt(), pt)), y(Oe, be);
  };
  let r = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), o = ae(t, "sort", 3, "newest"), l = ae(t, "dates", 3, null), i = ae(t, "stacking", 19, () => ({ on: !1, level: null })), c = ae(t, "total", 3, null), u = ae(t, "tiles", 3, null), d = ae(t, "stacked", 3, null), h = ae(t, "loading", 3, !1), v = ae(t, "day", 3, null), g = ae(t, "selecting", 3, !1), x = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ae(t, "onfilter", 3, () => {
  }), b = ae(t, "onsort", 3, () => {
  }), S = ae(t, "mixes", 3, null), M = ae(t, "mix", 19, () => ({})), O = ae(t, "onmix", 3, () => {
  }), C = ae(t, "ondates", 3, () => {
  }), B = ae(t, "onstack", 3, () => {
  }), A = ae(t, "onzoom", 3, () => {
  }), z = ae(t, "onclear", 3, () => {
  }), N = ae(t, "onday", 3, () => {
  }), I = ae(t, "onleaveday", 3, () => {
  }), k = ae(t, "onselecting", 3, () => {
  }), R = ae(t, "oncopy", 3, () => {
  }), D = ae(t, "ondeselect", 3, () => {
  }), U = ae(t, "onstackthese", 3, null), K = ae(t, "ontakeout", 3, null), fe = ae(t, "seeingOut", 3, !1), ee = ae(t, "fixing", 3, !1), re = ae(t, "ontriage", 3, () => {
  }), oe = ae(t, "onsignout", 3, null), he = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), q = /* @__PURE__ */ $(null), Q = /* @__PURE__ */ $(0), te = /* @__PURE__ */ $(null);
  const J = /* @__PURE__ */ Y(() => u() ?? c()), _e = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), Se = /* @__PURE__ */ Y(() => Gu(r(), s())), me = /* @__PURE__ */ Y(() => r()?.sorts ?? []), xe = /* @__PURE__ */ Y(() => e(me).find((Oe) => Oe.value === o())?.label ?? o()), Te = /* @__PURE__ */ Y(() => Object.values(s()).reduce((Oe, nt) => Oe + nt.length, 0)), Fe = /* @__PURE__ */ Y(() => Vu(e(Se), s()));
  function ge(Oe) {
    m()(Oe.dimension, s()[Oe.dimension].filter((nt) => nt !== Oe.value));
  }
  let ze = /* @__PURE__ */ $(!1);
  const ne = /* @__PURE__ */ Y(() => e(he) === "filters" ? e(ze) : e(Fe).length > 0), we = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ge = /* @__PURE__ */ Y(() => Math.min(we[e(he)] ?? 0, e(Q))), st = /* @__PURE__ */ Y(() => Math.max(0, Math.min((e(te)?.offsetLeft ?? 0) - 13, e(Q) - e(Ge))));
  function Me(Oe, nt) {
    w(te, nt.currentTarget, !0), w(ze, e(Fe).length > 0), w(he, e(he) === Oe ? "" : Oe, !0);
  }
  function Ae() {
    w(he, ""), e(te)?.focus({ preventScroll: !0 });
  }
  function Je(Oe) {
    Oe.key === "Escape" && e(he) && Ae();
  }
  function Ye(Oe) {
    e(he) && !Oe.target.closest(".popover, [aria-haspopup]") && w(he, "");
  }
  function tt(Oe) {
    e(he) && !Oe.target.closest(".popover, [aria-haspopup]") && w(he, "");
  }
  Pt(() => {
    v()?.day, w(he, "");
  }), dn(() => {
    const Oe = new ResizeObserver(([nt]) => {
      const yt = Math.round(nt.borderBoxSize?.[0]?.blockSize ?? nt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", yt + "px");
    });
    return Oe.observe(e(q)), () => {
      Oe.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var it = Gp();
  zt("keydown", sn, Je), zt("pointerdown", sn, Ye), zt("focusin", sn, tt);
  var xt = Qe(it), Ne = f(xt), Ue = f(Ne);
  let ue;
  var de = f(Ue), Ee = f(de), Re = f(Ee), ct = p(Ee, 2), ut = f(ct), Et = p(ct, 2);
  {
    var Z = (Oe) => {
      var nt = Ap(), yt = p(Qe(nt), 2), le = f(yt), be = p(yt, 2), Ke = f(be);
      F(
        (Ve) => {
          j(le, Ve), j(Ke, e(_e) === 1 ? "stack" : "stacks");
        },
        [() => wt(e(_e))]
      ), y(Oe, nt);
    };
    G(Et, (Oe) => {
      e(_e) && Oe(Z);
    });
  }
  pn(Ue, (Oe) => mn?.(Oe));
  var se = p(Ne, 2), Pe = f(se);
  let Le;
  var at = f(Pe);
  {
    var ft = (Oe) => {
      var nt = Rp(), yt = Qe(nt), le = f(yt), be = p(yt, 2), Ke = f(be), Ve = p(Ke, 2), ot = f(Ve), vt = p(Ve, 2), St = p(be, 2), Mt = f(St);
      a(Mt, () => "stacks", () => !i().on);
      var pt = p(Mt, 2);
      ec(pt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var dt = p(pt, 2);
      jl(dt, {}), F(
        (_t, ht, gt) => {
          ce(Ke, "title", _t), Ke.disabled = !v().previous, j(ot, ht), ce(vt, "title", gt), vt.disabled = !v().next;
        },
        [
          () => v().previous ? Ua(v().previous) : "No earlier photos",
          () => Ua(v().day),
          () => v().next ? Ua(v().next) : "No later photos"
        ]
      ), V("click", le, () => I()()), V("click", Ke, () => N()(v().previous)), V("click", vt, () => N()(v().next)), y(Oe, nt);
    }, je = (Oe) => {
      var nt = Cp(), yt = Qe(nt), le = f(yt);
      a(le, () => "sort");
      var be = p(le, 2);
      {
        var Ke = (Yt) => {
          {
            let Vt = /* @__PURE__ */ Y(() => Zu(M()));
            a(Yt, () => "mix", () => e(Vt));
          }
        };
        G(be, (Yt) => {
          S() && Yt(Ke);
        });
      }
      var Ve = p(be, 2);
      a(Ve, () => "filters", () => e(Te) > 0);
      var ot = p(Ve, 2);
      a(ot, () => "stacks", () => !i().on);
      var vt = p(ot, 2);
      let St;
      var Mt = p(vt, 2);
      {
        var pt = (Yt) => {
          var Vt = Op();
          let ye;
          var De = f(Vt);
          kt(De, 17, () => e(Fe), (Ut) => Ut.dimension + " " + Ut.value, (Ut, Bt) => {
            var rn = Pp(), Nn = f(rn), ha = f(Nn);
            F(() => {
              ce(rn, "title", `${e(Bt).title ?? ""}: ${e(Bt).label ?? ""}`), ce(rn, "aria-label", `Remove ${e(Bt).title ?? ""}: ${e(Bt).label ?? ""}`), j(ha, e(Bt).label);
            }), V("click", rn, () => ge(e(Bt))), y(Ut, rn);
          });
          var et = p(De, 2);
          {
            var At = (Ut) => {
              var Bt = zp();
              V("click", Bt, () => z()()), y(Ut, Bt);
            };
            G(et, (Ut) => {
              e(Fe).length > 1 && Ut(At);
            });
          }
          F(() => ye = Xe(Vt, 1, "chips svelte-zne36e", null, ye, { waiting: !e(ne) })), y(Yt, Vt);
        };
        G(Mt, (Yt) => {
          (e(Fe).length || e(ne)) && Yt(pt);
        });
      }
      var dt = p(yt, 2), _t = f(dt);
      ec(_t, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return A();
        }
      });
      var ht = p(_t, 2);
      jl(ht, {});
      var gt = p(ht, 2);
      let qt;
      F(() => {
        St = Xe(vt, 1, "menu svelte-zne36e", null, St, { on: g() }), ce(vt, "aria-checked", g()), qt = Xe(gt, 1, "menu round svelte-zne36e", null, qt, { open: e(he) === "more" }), ce(gt, "aria-expanded", e(he) === "more");
      }), V("click", vt, () => k()(!g())), V("click", gt, (Yt) => Me("more", Yt)), y(Oe, nt);
    };
    G(at, (Oe) => {
      v() ? Oe(ft) : Oe(je, -1);
    });
  }
  pn(Pe, (Oe) => mn?.(Oe));
  var W = p(Pe, 2);
  {
    var pe = (Oe) => {
      Es(Oe, {
        label: "Sort",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, yt) => {
          var le = Dp(), be = Qe(le);
          kt(be, 23, () => e(me), (ot) => ot.value, (ot, vt, St) => {
            var Mt = Lp();
            let pt;
            var dt = f(Mt), _t = f(dt);
            F(() => {
              pt = Xe(Mt, 1, "item svelte-zne36e", null, pt, {
                pair: e(St) > 0 && e(St) % 2 === 0,
                on: e(vt).value === o()
              }), ce(Mt, "aria-checked", e(vt).value === o()), ce(Mt, "data-current", e(vt).value === o()), j(_t, e(vt).label);
            }), V("click", Mt, () => {
              b()(e(vt).value), Ae();
            }), y(ot, Mt);
          });
          var Ke = p(be, 2);
          {
            var Ve = (ot) => {
              var vt = Ip(), St = p(f(vt), 2);
              kt(St, 21, () => ai, (Mt) => Mt.value, (Mt, pt) => {
                var dt = Np();
                let _t;
                var ht = f(dt);
                F(() => {
                  _t = Xe(dt, 1, "segment", null, _t, { on: e(pt).value === l() }), ce(dt, "aria-checked", e(pt).value === l()), j(ht, e(pt).label);
                }), V("click", dt, () => C()(e(pt).value)), y(Mt, dt);
              }), y(ot, vt);
            };
            G(Ke, (ot) => {
              l() !== null && ot(Ve);
            });
          }
          y(nt, le);
        },
        $$slots: { default: !0 }
      });
    }, Ie = (Oe) => {
      Es(Oe, {
        label: "Style",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, yt) => {
          Qu(nt, {
            get groups() {
              return S();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return O();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, We = (Oe) => {
      Es(Oe, {
        label: "Filters",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, yt) => {
          Xu(nt, {
            get dimensions() {
              return e(Se);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return m();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Ze = (Oe) => {
      Es(Oe, {
        label: "Stacks",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, yt) => {
          {
            let le = /* @__PURE__ */ Y(() => r()?.stacking), be = /* @__PURE__ */ Y(() => !h() && c() !== null && c() === u());
            $u(nt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(le);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(be);
              },
              get onstack() {
                return B();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, qe = (Oe) => {
      Es(Oe, {
        label: "More",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ge);
        },
        children: (nt, yt) => {
          var le = Bp(), be = f(le);
          {
            var Ke = (ot) => {
              var vt = Fp();
              V("click", vt, () => oe()()), y(ot, vt);
            }, Ve = (ot) => {
              var vt = jp(), St = Qe(vt), Mt = p(St, 2), pt = p(Mt, 2), dt = p(pt, 2);
              V("click", St, () => location.assign("/add")), V("click", Mt, () => location.assign("/people")), V("click", pt, () => re()()), V("click", dt, () => location.assign("/out")), y(ot, vt);
            };
            G(be, (ot) => {
              oe() ? ot(Ke) : ot(Ve, -1);
            });
          }
          y(nt, le);
        },
        $$slots: { default: !0 }
      });
    };
    G(W, (Oe) => {
      e(he) === "sort" ? Oe(pe) : e(he) === "mix" && S() ? Oe(Ie, 1) : e(he) === "filters" ? Oe(We, 2) : e(he) === "stacks" ? Oe(Ze, 3) : e(he) === "more" && Oe(qe, 4);
    });
  }
  Rn(xt, (Oe) => w(q, Oe), () => e(q));
  var $e = p(xt, 2);
  {
    var mt = (Oe) => {
      var nt = Kp(), yt = f(nt);
      {
        var le = (Ke) => {
          var Ve = Up(), ot = Qe(Ve), vt = f(ot), St = f(vt), Mt = p(vt, 2), pt = f(Mt), dt = p(Mt, 2);
          {
            var _t = (De) => {
              var et = Hp(), At = p(Qe(et), 2), Ut = f(At), Bt = p(At, 2), rn = f(Bt);
              F(
                (Nn) => {
                  j(Ut, Nn), j(rn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => wt(x().stacks)]
              ), y(De, et);
            };
            G(dt, (De) => {
              x().stacks && De(_t);
            });
          }
          var ht = p(ot, 2);
          {
            var gt = (De) => {
              var et = qp();
              F(() => et.disabled = ee()), V("click", et, () => U()()), y(De, et);
            };
            G(ht, (De) => {
              U() && De(gt);
            });
          }
          var qt = p(ht, 2);
          {
            var Yt = (De) => {
              var et = Yp(), At = f(et);
              F(() => {
                et.disabled = ee(), j(At, fe() ? "Put back" : "Take out");
              }), V("click", et, () => K()()), y(De, et);
            };
            G(qt, (De) => {
              K() && De(Yt);
            });
          }
          var Vt = p(qt, 2), ye = p(Vt, 2);
          F(
            (De) => {
              j(St, De), j(pt, x().photos === 1 ? "photo" : "photos");
            },
            [() => wt(x().photos)]
          ), V("click", Vt, () => R()()), V("click", ye, () => D()()), y(Ke, Ve);
        }, be = (Ke) => {
          var Ve = Wp(), ot = p(Qe(Ve), 2);
          V("click", ot, () => k()(!1)), y(Ke, Ve);
        };
        G(yt, (Ke) => {
          x().photos ? Ke(le) : Ke(be, -1);
        });
      }
      pn(nt, (Ke) => mn?.(Ke)), va(1, nt, () => Ao, () => ({ duration: 180 })), va(2, nt, () => Ao, () => ({ duration: 120 })), y(Oe, nt);
    };
    G($e, (Oe) => {
      g() && !v() && Oe(mt);
    });
  }
  F(
    (Oe) => {
      ue = Xe(Ue, 1, "glass lifts tally svelte-zne36e", null, ue, { paired: i().on, loading: h() }), ce(Ue, "aria-busy", h()), j(Re, Oe), j(ut, e(J) === 1 ? "photo" : "photos"), Le = Xe(Pe, 1, "glass lifts bar svelte-zne36e", null, Le, { chipped: e(ne) });
    },
    [() => e(J) === null ? "…" : wt(e(J))]
  ), cr(se, "clientWidth", (Oe) => w(Q, Oe)), y(n, it), Ct();
}
It(["click"]);
function Xp(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Jp(n, { delay: t = 0, duration: a = 400, easing: r = Xp, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (S) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${S[0].toUpperCase()}${S.slice(1)}`
    )
  ), h = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), m = parseFloat(
    o[`border${d[0]}Width`]
  ), b = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (S) => `overflow: hidden;opacity: ${Math.min(S * 20, 1) * l};${i}: ${S * c}px;padding-${u[0]}: ${S * h}px;padding-${u[1]}: ${S * v}px;margin-${u[0]}: ${S * g}px;margin-${u[1]}: ${S * x}px;border-${u[0]}-width: ${S * m}px;border-${u[1]}-width: ${S * b}px;min-${i}: 0`
  };
}
var Zp = /* @__PURE__ */ Bn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Jr(n, t) {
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
  var r = Zp(), s = f(r);
  F(() => ce(s, "d", a[t.name])), y(n, r);
}
var Qp = /* @__PURE__ */ E('<span class="n"> </span>'), $p = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), e1 = /* @__PURE__ */ E('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), t1 = /* @__PURE__ */ E('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), n1 = /* @__PURE__ */ E('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out removes them.</p></div>');
function a1(n, t) {
  Ot(t, !0), dn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Everything", "Full screen as well"]
  }, r = /* @__PURE__ */ Y(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((h) => {
      const [v, g] = a[h.edge] ?? [`Up to ${h.edge} pixels`, "To zoom in further"];
      return { ...h, name: v, hint: g };
    })
  ]), s = /* @__PURE__ */ Y(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ Y(() => `${Pn(t.keeping.done)} of ${Pn(t.keeping.total)}`), l = /* @__PURE__ */ Y(() => ({
    working: t.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: "There is not enough free space on this phone.",
    kept: "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var i = n1(), c = f(i);
  kt(c, 21, () => e(r), (h) => h.edge, (h, v) => {
    var g = $p();
    let x;
    var m = f(g), b = f(m), S = p(b), M = f(S), O = p(m, 2);
    {
      var C = (B) => {
        var A = Qp(), z = f(A);
        F((N) => j(z, N), [() => Pn(e(v).bytes)]), y(B, A);
      };
      G(O, (B) => {
        e(v).bytes && B(C);
      });
    }
    F(() => {
      x = Xe(g, 1, "item svelte-1rx2grp", null, x, { on: e(v).edge === t.keeping.level }), ce(g, "aria-checked", e(v).edge === t.keeping.level), j(b, e(v).name), j(M, e(v).hint);
    }), V("click", g, () => e(v).edge !== t.keeping.level && t.onkeep(e(v).edge)), y(h, g);
  });
  var u = p(c, 2);
  {
    var d = (h) => {
      var v = t1(), g = f(v);
      {
        var x = (S) => {
          var M = e1(), O = f(M);
          let C;
          F(() => C = Ht(O, "", C, { width: `${e(s) * 100}%` })), y(S, M);
        };
        G(g, (S) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && S(x);
        });
      }
      var m = p(g, 2), b = f(m);
      F(() => j(b, e(l))), y(h, v);
    };
    G(u, (h) => {
      t.keeping.level && e(l) && h(d);
    });
  }
  y(n, i), Ct();
}
It(["click"]);
var r1 = /* @__PURE__ */ E('<div role="dialog" tabindex="-1"><!></div>');
function Fr(n, t) {
  Ot(t, !0);
  let a = ae(t, "slim", 3, !1), r = /* @__PURE__ */ $(null);
  dn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (h) => {
        const v = (1 - h) ** 3;
        return `opacity: ${Math.min(1, h * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = r1();
  let l;
  var i = f(o);
  Gs(i, () => t.children), Rn(o, (c) => w(r, c), () => e(r)), pn(o, (c) => mn?.(c)), F(() => {
    l = Xe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ce(o, "aria-label", t.label);
  }), V("keydown", o, function(...c) {
    oi?.apply(this, c);
  }), va(1, o, () => s, () => ({ duration: 240 })), va(2, o, () => s, () => ({ duration: 120 })), y(n, o), Ct();
}
It(["keydown"]);
var s1 = /* @__PURE__ */ E('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function o1(n, t) {
  Ot(t, !0);
  let a = /* @__PURE__ */ $(!1);
  const r = /* @__PURE__ */ Y(() => rd(t.size) / 100);
  function s(m) {
    const b = Ns(t.size, m);
    b !== null && t.onzoom(b);
  }
  function o(m) {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    b && (m.preventDefault(), m.stopPropagation(), s(b));
  }
  var l = s1();
  let i, c;
  var u = f(l), d = f(u);
  Jr(d, { name: "smaller" });
  var h = p(u, 2), v = p(f(h), 4), g = p(h, 2), x = f(g);
  Jr(x, { name: "larger" }), F(
    (m, b) => {
      i = Xe(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Ht(l, "", c, { "--at": e(r) }), u.disabled = m, ce(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), Ba(v, e(r) * 100), g.disabled = b;
    },
    [
      () => Ns(t.size, -1) === null,
      () => Ns(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", v, (m) => t.onzoom(sd(m.currentTarget.valueAsNumber))), V("keydown", v, o), V("pointerdown", v, () => w(a, !0)), V("pointerup", v, () => w(a, !1)), zt("pointercancel", v, () => w(a, !1)), V("change", v, () => w(a, !1)), V("click", g, () => s(1)), y(n, l), Ct();
}
It([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const jr = (n, t = jt, a = jt, r = jt, s) => {
  let o = /* @__PURE__ */ Ys(() => Ul(s?.(), !1));
  var l = c1(), i = f(l);
  Jr(i, {
    get name() {
      return t();
    }
  }), F(() => {
    ce(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, tc = (n, t = jt, a = jt, r = jt, s = jt) => {
  var o = f1();
  kt(o, 21, a, (l) => l.value, (l, i) => {
    var c = d1();
    let u;
    var d = f(c);
    F(() => {
      u = Xe(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ce(c, "aria-checked", e(i).value === r()), j(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), y(l, c);
  }), F(() => ce(o, "aria-label", t())), y(n, o);
};
var l1 = /* @__PURE__ */ E('<span class="badge svelte-cmxzsd"> </span>'), i1 = /* @__PURE__ */ E('<button aria-haspopup="dialog"><!> <!></button>'), c1 = /* @__PURE__ */ E('<button class="tool svelte-cmxzsd"><!></button>'), u1 = /* @__PURE__ */ E("<!> <!> <!>", 1), d1 = /* @__PURE__ */ E('<button role="radio" data-item=""> </button>'), f1 = /* @__PURE__ */ E('<div class="segments" role="radiogroup" data-row=""></div>'), v1 = /* @__PURE__ */ E('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), h1 = /* @__PURE__ */ E('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), g1 = /* @__PURE__ */ E('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), p1 = /* @__PURE__ */ E('<div class="chips svelte-cmxzsd"></div>'), m1 = /* @__PURE__ */ E('<small class="svelte-cmxzsd"> </small>'), b1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd"> </strong> <!>', 1), _1 = /* @__PURE__ */ E('<strong class="svelte-cmxzsd">Tap photos</strong>'), w1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd">Stack</button>'), y1 = /* @__PURE__ */ E('<button class="word go svelte-cmxzsd"> </button>'), k1 = /* @__PURE__ */ E('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), x1 = /* @__PURE__ */ E('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), S1 = /* @__PURE__ */ E("<!> <!> <!> <!>", 1), M1 = /* @__PURE__ */ E("<!> <!> <!> <!> <!>", 1), E1 = /* @__PURE__ */ E('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), T1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), A1 = /* @__PURE__ */ E('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), R1 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><!></section>'), P1 = /* @__PURE__ */ E('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), z1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), O1 = /* @__PURE__ */ E('<div class="styles svelte-cmxzsd"><!></div>'), C1 = /* @__PURE__ */ E('<div class="stacks svelte-cmxzsd"><!></div>'), L1 = /* @__PURE__ */ E('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), N1 = /* @__PURE__ */ E('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function I1(n, t) {
  Ot(t, !0);
  const a = (le, be = jt, Ke = jt, Ve = jt, ot) => {
    let vt = /* @__PURE__ */ Ys(() => Ul(ot?.(), 0));
    var St = i1();
    let Mt;
    var pt = f(St);
    Jr(pt, {
      get name() {
        return Ke();
      }
    });
    var dt = p(pt, 2);
    {
      var _t = (ht) => {
        var gt = l1(), qt = f(gt);
        F(() => j(qt, e(vt))), y(ht, gt);
      };
      G(dt, (ht) => {
        e(vt) && ht(_t);
      });
    }
    F(() => {
      Mt = Xe(St, 1, "tool svelte-cmxzsd", null, Mt, { on: e(Q) === be() }), ce(St, "aria-label", Ve()), ce(St, "aria-expanded", e(Q) === be());
    }), V("click", St, (ht) => Ye(be(), ht)), y(le, St);
  }, r = (le) => {
    var be = u1(), Ke = Qe(be);
    a(Ke, () => "stacks", () => "stacks", () => "Stacks");
    var Ve = p(Ke, 2);
    a(Ve, () => "zoom", () => "zoom", () => "Zoom");
    var ot = p(Ve, 2);
    jr(ot, () => e(Se) === "dark" ? "sun" : "moon", () => e(Se) === "dark" ? "White background" : "Black background", () => () => w(Se, ui(e(Se) === "dark" ? "light" : "dark"), !0)), y(le, be);
  };
  let s = ae(t, "facets", 3, null), o = ae(t, "filters", 19, () => ({})), l = ae(t, "sort", 3, "newest"), i = ae(t, "dates", 3, null), c = ae(t, "stacking", 19, () => ({ on: !1, level: null })), u = ae(t, "total", 3, null), d = ae(t, "tiles", 3, null), h = ae(t, "stacked", 3, null), v = ae(t, "loading", 3, !1), g = ae(t, "day", 3, null), x = ae(t, "selecting", 3, !1), m = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ae(t, "onfilter", 3, () => {
  }), S = ae(t, "onsort", 3, () => {
  }), M = ae(t, "mixes", 3, null), O = ae(t, "mix", 19, () => ({})), C = ae(t, "onmix", 3, () => {
  }), B = ae(t, "ondates", 3, () => {
  }), A = ae(t, "onstack", 3, () => {
  }), z = ae(t, "onzoom", 3, () => {
  }), N = ae(t, "onclear", 3, () => {
  }), I = ae(t, "onday", 3, () => {
  }), k = ae(t, "onleaveday", 3, () => {
  }), R = ae(t, "onselecting", 3, () => {
  }), D = ae(t, "oncopy", 3, () => {
  }), U = ae(t, "onstackthese", 3, null), K = ae(t, "ontakeout", 3, null), fe = ae(t, "seeingOut", 3, !1), ee = ae(t, "fixing", 3, !1), re = ae(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), oe = ae(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), he = ae(t, "onkeep", 3, () => {
  }), q = ae(t, "onlookkeep", 3, () => {
  }), Q = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), te = /* @__PURE__ */ $(0), J = null, _e = /* @__PURE__ */ $(null), Se = /* @__PURE__ */ $(Dt(ci())), me = /* @__PURE__ */ $(
    !1
    // the corner's icon has opened into its words
  );
  const xe = /* @__PURE__ */ Y(() => d() ?? u()), Te = /* @__PURE__ */ Y(() => c().on ? h() ?? 0 : 0), Fe = /* @__PURE__ */ Y(() => Gu(s(), o())), ge = /* @__PURE__ */ Y(() => Vu(e(Fe), o())), ze = /* @__PURE__ */ Y(() => x() && !g()), ne = (le, be) => `${wt(le)} ${le === 1 ? be : be + "s"}`, we = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ge = /* @__PURE__ */ Y(() => s()?.sorts ?? []), st = /* @__PURE__ */ Y(() => e(Ge).flatMap((le, be) => be % 2 ? [] : [
    {
      name: we[le.value] ?? le.label,
      ways: e(Ge).slice(be, be + 2)
    }
  ])), Me = /* @__PURE__ */ Y(() => e(st).find(({ ways: le }) => le.some((be) => be.value === l()))), Ae = /* @__PURE__ */ Y(() => e(Ge).find((le) => le.value === l())?.label ?? "");
  function Je(le) {
    b()(le.dimension, o()[le.dimension].filter((be) => be !== le.value));
  }
  function Ye(le, be) {
    J = be.currentTarget;
    const { left: Ke, width: Ve } = J.getBoundingClientRect();
    w(te, Ke + Ve / 2), w(Q, e(Q) === le ? "" : le, !0);
  }
  Pt(() => e(Q) ? Bs(() => w(Q, "")) : void 0), Pt(() => e(ze) && !e(Q) ? Bs(() => R()(!1)) : void 0);
  function tt(le) {
    le.key !== "Escape" || !e(Q) || (w(Q, ""), J?.focus({ preventScroll: !0 }));
  }
  function it() {
    e(me) && re()(), w(me, !e(me));
  }
  Pt(() => {
    if (!e(me)) return;
    const le = setTimeout(() => w(me, !1), 5e3);
    return () => clearTimeout(le);
  });
  function xt(le) {
    le.target.closest(".out") || w(me, !1), !(!e(Q) || le.target.closest(".popover, .pill, .corner")) && (le.preventDefault(), le.stopPropagation(), w(Q, ""));
  }
  Pt(() => {
    g()?.day, e(ze), w(Q, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(Q) ? "hidden" : "visible"));
  const Ne = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  dn(() => {
    const le = document.documentElement.style, be = new ResizeObserver(() => le.setProperty("--header-h", `calc(${e(_e).offsetHeight}px - var(--header-top))`));
    be.observe(e(_e));
    for (const [Ke, Ve] of Object.entries(Ne)) le.setProperty(Ke, Ve);
    return () => {
      be.disconnect();
      for (const Ke in Ne) le.removeProperty(Ke);
    };
  });
  var Ue = N1();
  zt("keydown", sn, tt), zt("click", sn, xt, !0);
  var ue = Qe(Ue), de = f(ue);
  let Ee;
  var Re = f(de), ct = p(de, 2), ut = f(ct), Et = p(ct, 2);
  {
    var Z = (le) => {
      var be = v1();
      let Ke;
      var Ve = f(be);
      Jr(Ve, { name: "keep" }), F(() => {
        Ke = Xe(be, 1, "corner svelte-cmxzsd", null, Ke, { away: e(me) }), ce(be, "aria-expanded", e(Q) === "keep");
      }), V("click", be, (ot) => Ye("keep", ot)), y(le, be);
    };
    G(Et, (le) => {
      oe() && !g() && le(Z);
    });
  }
  var se = p(Et, 2);
  {
    var Pe = (le) => {
      var be = h1();
      let Ke;
      var Ve = f(be);
      Jr(Ve, { name: "out" }), F(() => {
        Ke = Xe(be, 1, "out svelte-cmxzsd", null, Ke, { open: e(me) }), ce(be, "aria-expanded", e(me));
      }), V("click", be, it), y(le, be);
    };
    G(se, (le) => {
      re() && !g() && le(Pe);
    });
  }
  var Le = p(se, 2);
  {
    var at = (le) => {
      var be = p1();
      kt(be, 21, () => e(ge), (Ke) => Ke.dimension + " " + Ke.value, (Ke, Ve) => {
        var ot = g1(), vt = f(ot), St = f(vt);
        F(() => {
          ce(ot, "aria-label", `Remove ${e(Ve).title ?? ""}: ${e(Ve).label ?? ""}`), j(St, e(Ve).label);
        }), V("click", ot, () => Je(e(Ve))), y(Ke, ot);
      }), y(le, be);
    };
    G(Le, (le) => {
      e(ge).length && !g() && le(at);
    });
  }
  Rn(ue, (le) => w(_e, le), () => e(_e));
  var ft = p(ue, 2);
  let je;
  var W = f(ft);
  {
    var pe = (le) => {
      var be = x1(), Ke = Qe(be);
      jr(Ke, () => "close", () => "Stop selecting", () => () => R()(!1));
      var Ve = p(Ke, 2), ot = f(Ve);
      {
        var vt = (dt) => {
          var _t = b1(), ht = Qe(_t), gt = f(ht), qt = p(ht, 2);
          {
            var Yt = (Vt) => {
              var ye = m1(), De = f(ye);
              F((et) => j(De, et), [() => ne(m().stacks, "stack")]), y(Vt, ye);
            };
            G(qt, (Vt) => {
              m().stacks && Vt(Yt);
            });
          }
          F((Vt) => j(gt, Vt), [() => ne(m().photos, "photo")]), y(dt, _t);
        }, St = (dt) => {
          var _t = _1();
          y(dt, _t);
        };
        G(ot, (dt) => {
          m().photos ? dt(vt) : dt(St, -1);
        });
      }
      var Mt = p(Ve, 2);
      {
        var pt = (dt) => {
          var _t = k1(), ht = Qe(_t), gt = p(ht, 2);
          {
            var qt = (ye) => {
              var De = w1();
              F(() => De.disabled = ee()), V("click", De, () => U()()), y(ye, De);
            };
            G(gt, (ye) => {
              U() && ye(qt);
            });
          }
          var Yt = p(gt, 2);
          {
            var Vt = (ye) => {
              var De = y1(), et = f(De);
              F(() => {
                De.disabled = ee(), j(et, fe() ? "Put back" : "Take out");
              }), V("click", De, () => K()()), y(ye, De);
            };
            G(Yt, (ye) => {
              K() && ye(Vt);
            });
          }
          V("click", ht, () => D()()), y(dt, _t);
        };
        G(Mt, (dt) => {
          m().photos && dt(pt);
        });
      }
      y(le, be);
    }, Ie = (le) => {
      var be = S1(), Ke = Qe(be);
      jr(Ke, () => "close", () => "Back to all photos", () => () => k()());
      var Ve = p(Ke, 2);
      jr(Ve, () => "back", () => "Previous day", () => () => I()(g().previous), () => !g().previous);
      var ot = p(Ve, 2);
      jr(ot, () => "next", () => "Next day", () => () => I()(g().next), () => !g().next);
      var vt = p(ot, 2);
      r(vt), y(le, be);
    }, We = (le) => {
      var be = M1(), Ke = Qe(be);
      a(Ke, () => "filters", () => "filter", () => "Filters", () => e(ge).length);
      var Ve = p(Ke, 2);
      a(Ve, () => "sort", () => "sort", () => "Sort");
      var ot = p(Ve, 2);
      {
        var vt = (pt) => {
          a(pt, () => "mix", () => "mix", () => "Style");
        };
        G(ot, (pt) => {
          M() && pt(vt);
        });
      }
      var St = p(ot, 2);
      r(St);
      var Mt = p(St, 2);
      jr(Mt, () => "select", () => "Select", () => () => R()(!0)), y(le, be);
    };
    G(W, (le) => {
      e(ze) ? le(pe) : g() ? le(Ie, 1) : le(We, -1);
    });
  }
  pn(ft, (le) => mn?.(le));
  var Ze = p(ft, 2);
  {
    var qe = (le) => {
      Fr(le, {
        label: "Filters",
        get from() {
          return e(te);
        },
        children: (be, Ke) => {
          var Ve = T1(), ot = Qe(Ve), vt = p(f(ot), 2);
          {
            var St = (dt) => {
              var _t = E1(), ht = Qe(_t), gt = f(ht), qt = p(ht, 2);
              F((Yt) => j(gt, Yt), [
                () => e(xe) === null ? "" : ne(e(xe), "photo")
              ]), V("click", qt, () => N()()), y(dt, _t);
            };
            G(vt, (dt) => {
              e(ge).length && dt(St);
            });
          }
          var Mt = p(ot, 2), pt = f(Mt);
          Xu(pt, {
            get dimensions() {
              return e(Fe);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return b();
            }
          }), y(be, Ve);
        },
        $$slots: { default: !0 }
      });
    }, $e = (le) => {
      Fr(le, {
        label: "Sort",
        get from() {
          return e(te);
        },
        children: (be, Ke) => {
          var Ve = z1(), ot = p(Qe(Ve), 2), vt = f(ot);
          kt(vt, 21, () => e(st), (_t) => _t.name, (_t, ht) => {
            var gt = A1();
            let qt;
            var Yt = f(gt), Vt = f(Yt);
            F(() => {
              qt = Xe(gt, 1, "item svelte-cmxzsd", null, qt, { on: e(ht) === e(Me) }), ce(gt, "aria-checked", e(ht) === e(Me)), j(Vt, e(ht).name);
            }), V("click", gt, () => e(ht) !== e(Me) && S()(e(ht).ways[0].value)), y(_t, gt);
          });
          var St = p(vt, 2);
          {
            var Mt = (_t) => {
              var ht = R1(), gt = f(ht);
              tc(gt, () => "Order", () => e(Me).ways, l, S), y(_t, ht);
            };
            G(St, (_t) => {
              e(Me) && _t(Mt);
            });
          }
          var pt = p(St, 2);
          {
            var dt = (_t) => {
              var ht = P1(), gt = p(f(ht), 2);
              tc(gt, () => "Dates", () => ai, i, B), va(3, ht, () => Jp, () => ({ duration: 200 })), y(_t, ht);
            };
            G(pt, (_t) => {
              i() !== null && _t(dt);
            });
          }
          y(be, Ve);
        },
        $$slots: { default: !0 }
      });
    }, mt = (le) => {
      Fr(le, {
        label: "Style",
        get from() {
          return e(te);
        },
        children: (be, Ke) => {
          var Ve = O1(), ot = f(Ve);
          Qu(ot, {
            get groups() {
              return M();
            },
            get mix() {
              return O();
            },
            get onmix() {
              return C();
            }
          }), y(be, Ve);
        },
        $$slots: { default: !0 }
      });
    }, Oe = (le) => {
      Fr(le, {
        label: "Stacks",
        get from() {
          return e(te);
        },
        children: (be, Ke) => {
          var Ve = C1(), ot = f(Ve);
          {
            let vt = /* @__PURE__ */ Y(() => s()?.stacking), St = /* @__PURE__ */ Y(() => !v() && u() !== null && u() === d());
            $u(ot, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(vt);
              },
              get selected() {
                return m();
              },
              get none() {
                return e(St);
              },
              get onstack() {
                return A();
              }
            });
          }
          y(be, Ve);
        },
        $$slots: { default: !0 }
      });
    }, nt = (le) => {
      Fr(le, {
        label: "Keep on this phone",
        get from() {
          return e(te);
        },
        children: (be, Ke) => {
          var Ve = L1(), ot = p(Qe(Ve), 2);
          a1(ot, {
            get keeping() {
              return oe();
            },
            get onkeep() {
              return he();
            },
            get onlook() {
              return q();
            }
          }), y(be, Ve);
        },
        $$slots: { default: !0 }
      });
    }, yt = (le) => {
      Fr(le, {
        label: "Zoom",
        get from() {
          return e(te);
        },
        slim: !0,
        children: (be, Ke) => {
          o1(be, {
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
    G(Ze, (le) => {
      e(Q) === "filters" ? le(qe) : e(Q) === "sort" ? le($e, 1) : e(Q) === "mix" && M() ? le(mt, 2) : e(Q) === "stacks" ? le(Oe, 3) : e(Q) === "keep" && oe() ? le(nt, 4) : e(Q) === "zoom" && le(yt, 5);
    });
  }
  F(
    (le, be) => {
      ce(de, "aria-busy", v()), Ee = Xe(de, 1, "svelte-cmxzsd", null, Ee, { loading: v() }), j(Re, le), j(ut, be), je = Xe(ft, 1, "glass pill svelte-cmxzsd", null, je, { picking: e(ze) });
    },
    [
      () => g() ? Ua(g().day, "short") : e(xe) === null ? "Photos" : ne(e(xe), "photo"),
      () => [
        g() ? e(xe) !== null && ne(e(xe), "photo") : e(Ae),
        e(Te) > 0 && ne(e(Te), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, Ue), Ct();
}
It(["click"]);
function D1(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const F1 = "X-Keep", j1 = (n) => n <= 384 ? 64 : n <= 768 ? 32 : 12;
function B1(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function H1(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function q1(n) {
  let t = 0;
  return Object.keys(n).map(Number).sort((a, r) => a - r).map((a) => ({ edge: a, bytes: t += n[a] })).slice(1);
}
const mi = "index.json", Y1 = /^pictures-(\d+)$/, bi = () => navigator.storage.getDirectory();
async function U1() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await bi()).keys()
  ) {
    const a = Number(Y1.exec(t)?.[1]);
    a && n.push(a);
  }
  return n;
}
async function W1(n, { create: t = !1 } = {}) {
  const a = await (await bi()).getDirectoryHandle(`pictures-${n}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(mi)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const K1 = async (n) => (await bi()).removeEntry(`pictures-${n}`, { recursive: !0 });
async function od(n, t, a) {
  const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
  await r.write(a), await r.close();
}
const G1 = od, nc = (n, t) => od(n, mi, JSON.stringify(t));
async function V1(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== mi && t.add(a);
  return t;
}
async function X1(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const ld = "photos.keep", ul = "photos.keep.views", J1 = 4, Z1 = 3e4, Q1 = 5 * 6e4, $1 = 3e3, em = 3e7, dl = () => Math.max(0, Number(localStorage.getItem(ld)) || 0), tm = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class so extends Error {
}
function nm({ onState: n, onSaid: t, views: a }) {
  const r = { level: dl(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, c = !1;
  const u = (k) => {
    Object.assign(r, k), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), h = () => navigator.serviceWorker.controller, v = () => h()?.postMessage({ kept: !0 });
  function g() {
    return new Promise((k) => {
      const { port1: R, port2: D } = new MessageChannel();
      R.onmessage = ({ data: U }) => k(U), h().postMessage({ ask: "check" }, [D]);
    });
  }
  async function x() {
    if (!h()) return;
    l = Date.now();
    const k = await g();
    if (t(k), !k.signedOut) {
      if (!k.offline) return b(k.mark);
      dl() && r.state !== "kept" && u({ state: "offline" });
    }
  }
  async function m(k) {
    const R = await fetch("/api/pictures", { signal: k });
    if (!R.ok) throw new Error(`/api/pictures ${R.status}`);
    const D = await R.json();
    return u({ offers: q1(D.bytes) }), D;
  }
  function b(k = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: R } = s;
    c = !1;
    const D = () => navigator.locks.request("keep", { signal: R }, () => S(R, k));
    return o = o.then(D).catch((U) => {
      if (R.aborted) return;
      const K = U?.name === "QuotaExceededError";
      u({ state: K ? "full" : U instanceof so ? "wifi" : "offline" }), !K && !(U instanceof so) && (i = setTimeout(() => b(k), Z1));
    }), o;
  }
  async function S(k, R) {
    if (k.aborted) return;
    const D = dl();
    u({ level: D });
    for (const _e of await U1()) _e > D && await K1(_e);
    if (v(), !D) return u({ state: "", done: 0, total: 0 });
    const { photos: U, bytes: K } = await m(k), fe = [];
    let ee = 0, re = 0;
    for (const _e of Object.keys(K).map(Number).sort((Se, me) => Se - me)) {
      if (_e > D || !U.length) continue;
      const { folder: Se, packs: me } = await W1(_e, { create: !0 }), xe = await V1(Se), { good: Te, missing: Fe } = H1(U, me.filter(({ name: ne }) => xe.has(ne)));
      Te.length < me.length && await nc(Se, Te);
      for (const { name: ne } of Te) xe.delete(ne);
      await X1(Se, xe);
      const ge = { folder: Se, packs: Te }, ze = K[_e] / U.length;
      re += K[_e], ee += ze * (U.length - Fe.length);
      for (const ne of B1(Fe, j1(_e))) fe.push({ size: ge, edge: _e, list: ne, each: ze });
    }
    if (v(), k.aborted) return;
    const oe = re - ee, he = new Set(fe.map(({ size: _e }) => _e));
    let q = performance.now();
    if (u({ done: ee, total: re, state: fe.length ? "working" : "kept" }), d()) {
      if (fe.length) throw new so();
      c = A(R);
      return;
    }
    const { quota: Q = 1 / 0, usage: te = 0 } = await navigator.storage?.estimate?.() ?? {};
    if (oe > Q - te) return u({ state: "full" });
    const J = oe > em ? await N() : null;
    try {
      await z(k, R);
      const _e = new AbortController(), Se = AbortSignal.any([k, _e.signal]), me = async () => {
        for (let Fe; !Se.aborted && (Fe = fe.shift()); ) {
          if (d()) throw new so();
          await C(Fe, Se), ee += Fe.each * Fe.list.length, Se.aborted || u({ done: ee }), !(performance.now() - q < $1) && (q = performance.now(), await M(Fe.size));
        }
      };
      let xe = null;
      const Te = (Fe) => {
        xe ??= Fe, _e.abort();
      };
      await Promise.all(Array.from({ length: J1 }, () => me().catch(Te)));
      for (const Fe of he) await M(Fe).catch(() => {
      });
      if (xe) throw xe;
    } finally {
      J?.release().catch(() => {
      });
    }
    k.aborted || u({ state: "kept", done: re });
  }
  async function M({ folder: k, packs: R }) {
    await nc(k, R), v();
  }
  let O = 0;
  async function C({ edge: k, size: R, list: D }, U) {
    const K = await fetch(`/many/${k}/${D.join(",")}`, { signal: U });
    if (!K.ok) throw new Error(`/many ${K.status}`);
    const fe = new Uint8Array(await K.arrayBuffer()), ee = D1(fe);
    if (ee.length !== D.length) throw new Error("/many was cut short");
    const re = ee.flatMap((he, q) => he ? [{ s: D[q], bytes: fe.subarray(...he) }] : []);
    if (!re.length || U.aborted) return;
    const oe = `${Date.now().toString(36)}-${O++}`;
    await G1(R.folder, oe, new Blob(re.map(({ bytes: he }) => he))), R.packs.push({ name: oe, ids: re.map(({ s: he }) => he), sizes: re.map(({ bytes: he }) => he.length) });
  }
  const B = (k) => `${k} ${JSON.stringify(a().map((R) => R(null)))}`, A = (k) => !!k && localStorage.getItem(ul) !== B(k);
  async function z(k, R) {
    if (!A(R)) return;
    const D = B(R);
    for (const U of a())
      for (let K = null; ; ) {
        const fe = await fetch(U(K), { signal: k, priority: "low", headers: { [F1]: "1" } });
        if (!fe.ok) throw new Error(`the lists ${fe.status}`);
        if (K = (await fe.json()).next, !K) break;
      }
    localStorage.setItem(ul, D);
  }
  async function N() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const I = () => {
    document.hidden || !navigator.onLine || (c || r.state === "offline" || r.state === "wifi" || Date.now() - l > Q1) && x();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(k) {
      u({}), navigator.serviceWorker.addEventListener("message", ({ data: R }) => R.news && x()), document.addEventListener("visibilitychange", I), window.addEventListener("online", I), navigator.connection?.addEventListener?.("change", I), k && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, h() || await new Promise((R) => navigator.serviceWorker.addEventListener("controllerchange", R, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : m().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(k) {
      return localStorage.setItem(ld, String(k)), localStorage.removeItem(ul), k && navigator.storage?.persist?.(), u({ level: k, state: k ? "working" : "" }), h() && k ? x() : b();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, which clears it all, so that nothing is put back meanwhile. */
    halt: () => s.abort()
  };
}
const am = [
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
], ac = "That photo is no longer in the library.", rc = "The file for that photo is not where it should be.", rm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": ac,
  "/api/reveal 404": ac,
  "/api/reveal 403": rc,
  "/api/reveal 409": rc
};
function sm(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = am.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: rm[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function om(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function lm(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (A) => Math.sqrt(A) * 120, easing: l = om } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var h = im(n), v = n.clientWidth / a.width / h, g = n.clientHeight / a.height / h, x = t.left + t.width * u, m = t.top + t.height * d, b = a.left + a.width * u, S = a.top + a.height * d, M = (x - b) * v, O = (m - S) * g, C = t.width / a.width, B = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + O * O)) : o,
    easing: l,
    css: (A, z) => {
      var N = z * M, I = z * O, k = A + z * C, R = A + z * B;
      return `transform: ${c} translate(${N}px, ${I}px) scale(${k}, ${R});`;
    }
  };
}
function im(n) {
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
function cm(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function um(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function dm(n) {
  return { action: "remove", photos: [n.s] };
}
function fm(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function vm(n) {
  return n?.endsWith("-alone") ?? !1;
}
const hm = 25;
function sc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = Uo(o) * a;
    s + gn + l > t && (r.push([]), s = -gn), r.at(-1).push(l), s += gn + l;
  }
  return r;
}
function oc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(Uo)));
  const o = (d) => {
    const h = sc(n, t, d).length;
    return h * d + gn * (h - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < hm && r < s; d++) {
    const h = (r + s) / 2;
    o(h) ? r = h : s = h;
  }
  const l = sc(n, t, r), i = (d) => d.reduce((h, v) => h + v, 0) + gn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - gn * (l.length - 1)) / 2;
  return l.flatMap((d, h) => {
    let v = c;
    return d.map((g) => {
      const x = {
        x: Math.round(v),
        y: Math.round(u + h * (r + gn)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return v += g + gn, x;
    });
  });
}
function lc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function gm(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const fl = (n) => {
  var t = pm();
  y(n, t);
};
var pm = /* @__PURE__ */ Bn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), mm = /* @__PURE__ */ E('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), bm = /* @__PURE__ */ E('<button class="picture svelte-5g1i2z" type="button"><!></button>'), _m = /* @__PURE__ */ E('<div class="picture svelte-5g1i2z"><!></div>'), wm = /* @__PURE__ */ E('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), ym = /* @__PURE__ */ E('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), km = /* @__PURE__ */ E('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), xm = /* @__PURE__ */ E("<div><!> <!></div>"), Sm = /* @__PURE__ */ E('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Mm = /* @__PURE__ */ E('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Em = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Tm = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Am = /* @__PURE__ */ E('<button type="button" class="svelte-5g1i2z"> </button>'), Rm = /* @__PURE__ */ E('<button class="reset svelte-5g1i2z" type="button"> </button>'), Pm = /* @__PURE__ */ E('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function zm(n, t) {
  Ot(t, !0);
  const a = (ye, De = jt, et = jt, At = jt) => {
    var Ut = mm(), Bt = Qe(Ut), rn = p(Bt, 2);
    let Nn;
    F(
      (ha, ga, Gn) => {
        ce(Bt, "src", ha), ce(Bt, "decoding", hn && !At() ? "async" : "sync"), ce(rn, "src", ga), ce(rn, "decoding", e(q) >= 0 ? "sync" : "async"), Nn = Xe(rn, 1, "svelte-5g1i2z", null, Nn, Gn);
      },
      [
        () => Ur(De().s),
        () => Mo(De().s, Math.max(et().w, et().h) * devicePixelRatio),
        () => ({ loaded: e(fe).has(De().id) })
      ]
    ), zt("load", rn, () => w(fe, new Set(e(fe)).add(De().id), !0)), y(ye, Ut);
  };
  let r = ae(t, "frames", 19, () => []), s = ae(t, "cover", 3, null), o = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), u = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), h = ae(t, "fixing", 3, !1), v = ae(t, "still", 3, !1), g = ae(t, "back", 3, !1), x = ae(t, "forward", 3, !1), m = ae(t, "onstep", 3, () => {
  }), b = ae(t, "onreveal", 3, null), S = ae(t, "ontakeout", 3, null), M = ae(t, "seeingOut", 3, !1), O = ae(t, "onclose", 3, () => {
  }), C = /* @__PURE__ */ $(Dt(document.documentElement.clientWidth)), B = /* @__PURE__ */ $(Dt(document.documentElement.clientHeight));
  const A = 84, z = 44, N = /* @__PURE__ */ Y(() => e(C) < 640), I = /* @__PURE__ */ Y(() => e(N) ? 64 : 28), k = /* @__PURE__ */ Y(() => e(N) ? 12 : 72), R = /* @__PURE__ */ Y(() => r().length > 1), D = /* @__PURE__ */ Y(() => e(R) ? `${r().length} photos in this stack` : "One photo"), U = /* @__PURE__ */ Y(() => r().findIndex((ye) => ye.id === s()));
  let K = /* @__PURE__ */ $(null), fe = /* @__PURE__ */ $(Dt(/* @__PURE__ */ new Set()));
  const ee = /* @__PURE__ */ Y(() => Math.max(0, e(C) - e(k) * 2)), re = /* @__PURE__ */ Y(() => Math.max(0, e(B) - e(I) - A)), oe = /* @__PURE__ */ Y(() => oc(r(), e(ee), e(re)));
  let he = /* @__PURE__ */ $(null);
  const q = /* @__PURE__ */ Y(() => gm(r(), e(he))), Q = /* @__PURE__ */ Y(() => e(oe).map((ye, De) => De === e(q) ? oc([r()[De]], e(ee), e(re))[0] : ye)), te = /* @__PURE__ */ Y(() => e(q) >= 0 ? `${e(q) + 1} of ${r().length}` : `${r().length} photos`), J = /* @__PURE__ */ Y(() => r()[e(q) >= 0 ? e(q) : Math.max(0, e(U))]);
  function _e(ye, De, et) {
    const At = ye.id === s() || et === e(q) ? o() : l().get(ye.id);
    return At ? lc(
      {
        x: At.left - e(k),
        y: At.top - e(me) - e(I),
        w: At.width,
        h: At.height
      },
      De
    ) : null;
  }
  let Se = window.scrollY, me = /* @__PURE__ */ $(0);
  Pt(() => {
    o(), Se = window.scrollY;
  });
  let xe = /* @__PURE__ */ $(null);
  const Te = /* @__PURE__ */ Y(() => e(J)?.id);
  Pt(() => {
    const ye = e(Te);
    let De = !0;
    const et = setTimeout(
      async () => {
        const At = await i()(ye);
        De && w(xe, At, !0);
      },
      90
    );
    return () => {
      De = !1, clearTimeout(et);
    };
  });
  const Fe = 220, ge = 110, ze = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ne = /* @__PURE__ */ $(null), we = null, Ge = 0;
  const st = (ye) => e(K)?.querySelectorAll(".frame")[ye];
  function Me() {
    we?.cancel(), we = null, w(ne, null);
  }
  async function Ae(ye, De) {
    const et = e(K).querySelector(".frames").getBoundingClientRect(), At = st(ye).getBoundingClientRect();
    if (Me(), w(he, De, !0), ze() || (w(ne, r()[ye].id, !0), await ir(), !e(
      K
      // closed meanwhile
    ))) return;
    const Ut = {
      x: At.left - et.left,
      y: At.top - et.top,
      w: At.width,
      h: At.height
    }, Bt = st(ye)?.animate({ transform: [lc(Ut, e(Q)[ye]) ?? "none", "none"] }, {
      duration: Fe,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Bt) return Me();
    we = Bt, Bt.onfinish = () => we === Bt && Me();
  }
  let Je = !1;
  function Ye(ye, De) {
    e(Ee) || (Je = De, Ae(ye, { id: r()[ye].id, at: ye }), e(K).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ye = e(q);
    await Ae(ye, null), Je && e(K) && st(ye)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function it(ye) {
    const De = e(q) + ye;
    De < 0 || De >= r().length || (Me(), w(he, { id: r()[De].id, at: De }, !0));
  }
  Pt(() => {
    e(q), r().length < 2 && w(he, null), ir().then(() => {
      document.activeElement === document.body && e(K)?.focus({ preventScroll: !0 });
    });
  });
  const xt = 1600;
  let Ne = /* @__PURE__ */ $(!1), Ue = 0;
  function ue() {
    w(Ne, !1), clearTimeout(Ue), Ue = setTimeout(() => w(Ne, !0), xt);
  }
  const de = 220;
  let Ee = /* @__PURE__ */ $(!1), Re = 0;
  function ct() {
    e(Ee) || (Me(), w(me, window.scrollY - Se), w(Ee, !0), Re = setTimeout(O(), de));
  }
  function ut(ye, De = !1) {
    if (e(Ee)) return;
    if (e(q) < 0) {
      m()(ye, De);
      return;
    }
    const et = performance.now();
    De && et - Ge < ge || (Ge = et, it(ye));
  }
  function Et(ye) {
    const De = [...e(K).querySelectorAll("button:not(:disabled)")].filter((Ut) => Ut.checkVisibility({ visibilityProperty: !0 })), et = De.indexOf(document.activeElement), At = et >= 0 || document.activeElement === e(K);
    (ye.shiftKey ? et > 0 : At && et < De.length - 1) || (ye.preventDefault(), De.at(ye.shiftKey ? -1 : 0)?.focus());
  }
  function Z(ye) {
    if (!(ye.altKey || ye.ctrlKey || ye.metaKey)) {
      if (ye.key === "Tab") {
        Et(ye);
        return;
      }
      if (ye.key === "Escape") {
        e(q) >= 0 && !e(Ee) ? tt() : ct();
        return;
      }
      if ((ye.key === "Enter" || ye.key === " ") && ye.target === e(K)) {
        if (ye.preventDefault(), ye.repeat || !e(R)) return;
        e(q) >= 0 ? tt() : Ye(Math.max(0, e(U)), !1);
        return;
      }
      ye.key !== "ArrowLeft" && ye.key !== "ArrowRight" || (ye.preventDefault(), ut(ye.key === "ArrowLeft" ? -1 : 1, ye.repeat));
    }
  }
  function se(ye) {
    ye.button !== 0 || !e(K).contains(ye.target) || ye.target.closest(".frame, .lane, .actions") || ct();
  }
  dn(() => Bs(ct)), Pt(() => e(q) >= 0 ? Bs(() => !e(Ee) && tt()) : void 0), dn(() => (e(K)?.focus(), ue(), () => {
    we?.cancel(), clearTimeout(Ue), clearTimeout(Re);
  }));
  var Pe = Pm();
  zt("keydown", sn, Z), zt("pointerdown", sn, se), zt("pointermove", sn, ue);
  let Le;
  Ht(Pe, "", {}, { "--leave": "220ms" });
  var at = f(Pe);
  let ft, je;
  kt(at, 31, r, (ye) => ye.id, (ye, De, et) => {
    var At = xm();
    let Ut, Bt;
    var rn = f(At);
    {
      var Nn = (En) => {
        var $t = bm(), Vn = f($t);
        a(Vn, () => e(De), () => e(Q)[e(et)], () => e(et) === e(U)), F(() => ce($t, "aria-label", e(et) === e(q) ? "Back to the whole stack" : `Enlarge photo ${e(et) + 1} of ${r().length}${e(et) === e(U) ? ", the cover" : ""}`)), V("click", $t, (ra) => e(et) === e(q) ? tt() : Ye(e(et), ra.detail === 0)), y(En, $t);
      }, ha = (En) => {
        var $t = _m(), Vn = f($t);
        a(Vn, () => e(De), () => e(Q)[e(et)], () => !0), y(En, $t);
      };
      G(rn, (En) => {
        e(R) ? En(Nn) : En(ha, -1);
      });
    }
    var ga = p(rn, 2);
    {
      var Gn = (En) => {
        var $t = km();
        let Vn;
        var ra = f($t);
        {
          var pa = (ba) => {
            var sa = wm(), Oa = f(sa);
            fl(Oa), y(ba, sa);
          }, He = (ba) => {
            var sa = ym(), Oa = f(sa);
            fl(Oa), V("click", sa, () => d()("cover", e(De))), y(ba, sa);
          };
          G(ra, (ba) => {
            e(et) === e(U) ? ba(pa) : ba(He, -1);
          });
        }
        var ma = p(ra, 2);
        F(() => Vn = Xe($t, 1, "tools svelte-5g1i2z", null, Vn, {
          small: e(Q)[e(et)].w < 264,
          tiny: e(Q)[e(et)].w < 130
        })), V("click", ma, () => d()("remove", e(De))), y(En, $t);
      };
      G(ga, (En) => {
        e(R) && u() && En(Gn);
      });
    }
    F(
      (En, $t) => {
        Ut = Xe(At, 1, "frame svelte-5g1i2z", null, Ut, En), Bt = Ht(At, "", Bt, $t);
      },
      [
        () => ({
          cover: e(et) === e(U),
          large: e(et) === e(q),
          top: e(De).id === e(ne),
          flies: e(et) === e(U) || l().has(e(De).id) || e(Ee) && e(et) === e(q)
        }),
        () => ({
          left: `${e(Q)[e(et)].x ?? ""}px`,
          top: `${e(Q)[e(et)].y ?? ""}px`,
          width: `${e(Q)[e(et)].w ?? ""}px`,
          height: `${e(Q)[e(et)].h ?? ""}px`,
          "--flight": _e(e(De), e(Q)[e(et)], e(et))
        })
      ]
    ), ev(At, () => lm, () => ({ duration: e(q) >= 0 || ze() ? 0 : 220 })), y(ye, At);
  });
  var W = p(at, 2);
  let pe;
  var Ie = f(W);
  {
    var We = (ye) => {
      var De = Sm(), et = f(De);
      F(() => j(et, e(te))), y(ye, De);
    };
    G(Ie, (ye) => {
      e(R) && ye(We);
    });
  }
  var Ze = p(Ie, 2), qe = f(Ze), $e = p(Ze, 2);
  {
    var mt = (ye) => {
      var De = Mm(), et = Qe(De);
      let At;
      var Ut = f(et);
      fl(Ut);
      var Bt = p(Ut, 1, !0), rn = p(et, 2), Nn = f(rn);
      F(() => {
        At = Xe(et, 1, "crown svelte-5g1i2z", null, At, { on: e(q) === e(U) }), ce(et, "aria-disabled", e(q) === e(U)), j(Bt, e(q) === e(U) ? "Cover" : "Make cover"), j(Nn, e(N) ? "Take out" : "Take out of stack");
      }), V("click", et, () => e(q) !== e(U) && d()("cover", e(J))), V("click", rn, () => d()("remove", e(J))), y(ye, De);
    }, Oe = (ye) => {
      var De = Em(), et = p(f(De)), At = f(et);
      F(
        (Ut) => {
          De.disabled = !e(xe)?.day, j(At, Ut);
        },
        [() => e(xe)?.day ? wt(e(xe).count) : ""]
      ), V("click", De, () => c()(s())), y(ye, De);
    };
    G($e, (ye) => {
      e(q) >= 0 && u() ? ye(mt) : c() && ye(Oe, 1);
    });
  }
  var nt = p($e, 2);
  {
    var yt = (ye) => {
      var De = Tm();
      F(() => ce(De, "title", e(R) && e(q) < 0 ? "Show the cover in its folder" : null)), V("click", De, () => b()(e(J))), y(ye, De);
    };
    G(nt, (ye) => {
      b() && !(e(N) && e(q) >= 0) && ye(yt);
    });
  }
  var le = p(nt, 2);
  {
    var be = (ye) => {
      var De = Am(), et = f(De);
      F(() => j(et, M() ? "Put back" : "Take out")), V("click", De, () => S()(e(J))), y(ye, De);
    };
    G(le, (ye) => {
      S() && (!e(R) || e(q) >= 0) && ye(be);
    });
  }
  var Ke = p(le, 2);
  {
    var Ve = (ye) => {
      var De = Rm(), et = f(De);
      F(() => j(et, e(R) ? "Reset stack" : "Put back in stack")), V("click", De, () => d()("reset")), y(ye, De);
    }, ot = /* @__PURE__ */ Y(() => e(q) < 0 && u() && (e(R) || vm(u())));
    G(Ke, (ye) => {
      e(ot) && ye(Ve);
    });
  }
  pn(W, (ye) => mn?.(ye));
  var vt = p(W, 2);
  let St, Mt;
  var pt = f(vt);
  pn(pt, (ye) => mn?.(ye));
  var dt = p(vt, 2);
  let _t, ht;
  var gt = f(dt);
  pn(gt, (ye) => mn?.(ye));
  var qt = p(dt, 2);
  let Yt;
  var Vt = f(qt);
  pn(Vt, (ye) => mn?.(ye)), Rn(Pe, (ye) => w(K, ye), () => e(K)), F(
    (ye) => {
      Le = Xe(Pe, 1, "glass pane svelte-5g1i2z", null, Le, {
        resting: e(Ne),
        leaving: e(Ee),
        still: v(),
        fixing: h()
      }), ce(Pe, "aria-label", e(D)), ft = Xe(at, 1, "frames svelte-5g1i2z", null, ft, { one: e(q) >= 0, moving: e(ne) !== null }), je = Ht(at, "", je, { inset: `${e(I) ?? ""}px ${e(k) ?? ""}px 84px` }), pe = Xe(W, 1, "glass actions svelte-5g1i2z", null, pe, { narrow: e(N) }), j(qe, ye), St = Xe(vt, 1, "lane svelte-5g1i2z", null, St, { narrow: e(N) }), Mt = Ht(vt, "", Mt, {
        width: "44px",
        left: `${(e(N) ? e(k) : (e(k) - z) / 2) ?? ""}px`
      }), ce(pt, "title", `${e(q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(pt, "aria-label", e(q) >= 0 ? "Previous in this stack" : "Previous"), pt.disabled = e(q) >= 0 ? e(q) === 0 : !g(), _t = Xe(dt, 1, "lane svelte-5g1i2z", null, _t, { narrow: e(N) }), ht = Ht(dt, "", ht, {
        width: "44px",
        right: `${(e(N) ? e(k) : (e(k) - z) / 2) ?? ""}px`
      }), ce(gt, "title", `${e(q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(gt, "aria-label", e(q) >= 0 ? "Next in this stack" : "Next"), gt.disabled = e(q) >= 0 ? e(q) === r().length - 1 : !x(), Yt = Ht(qt, "", Yt, {
        width: "44px",
        right: `${(e(N) ? e(k) : (e(k) - z) / 2) ?? ""}px`
      }), ce(Vt, "title", e(q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(xe)?.day ? Ua(e(xe).day, e(N) ? "short" : "long") : ""
    ]
  ), V("click", pt, () => ut(-1)), V("click", gt, () => ut(1)), V("click", Vt, ct), cr(Pe, "clientWidth", (ye) => w(C, ye)), cr(Pe, "clientHeight", (ye) => w(B, ye)), y(n, Pe), Ct();
}
It(["click"]);
var Om = /* @__PURE__ */ E('<span class="err svelte-uzy12d"> </span>'), Cm = /* @__PURE__ */ E('<span class="muted svelte-uzy12d"> </span>'), Lm = /* @__PURE__ */ E(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Nm = /* @__PURE__ */ E('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Im(n, t) {
  Ot(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
  async function o() {
    w(r, !0), w(s, null);
    try {
      w(a, await Gt.probe(), !0);
    } catch (v) {
      w(s, String(v), !0);
    } finally {
      w(r, !1);
    }
  }
  var l = Nm(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (v) => {
      var g = Om(), x = f(g);
      F(() => j(x, e(s))), y(v, g);
    }, h = (v) => {
      var g = Fn(), x = Qe(g);
      {
        var m = (S) => {
          var M = Cm(), O = f(M);
          F(
            (C) => j(O, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${C ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(S, M);
        }, b = (S) => {
          var M = Lm(), O = f(M), C = f(O), B = p(O, 2), A = f(B);
          F(
            (z) => {
              j(C, z), j(A, e(a).command);
            },
            [() => wt(e(a).worklist)]
          ), y(S, M);
        };
        G(x, (S) => {
          e(a).worklist === 0 ? S(m) : S(b, -1);
        });
      }
      y(v, g);
    };
    G(u, (v) => {
      e(s) ? v(d) : e(a) && v(h, 1);
    });
  }
  F(() => {
    i.disabled = e(r), j(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), y(n, l), Ct();
}
It(["click"]);
var Dm = /* @__PURE__ */ E("<button> </button>"), Fm = /* @__PURE__ */ E('<p class="bad svelte-1xjbga"> </p>'), jm = /* @__PURE__ */ E('<p class="muted svelte-1xjbga"> </p>'), Bm = /* @__PURE__ */ Bn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Hm = /* @__PURE__ */ Bn('<path d="m4 4 8 8M12 4l-8 8"></path>'), qm = /* @__PURE__ */ Bn('<circle cx="8" cy="8"></circle>'), Ym = /* @__PURE__ */ E('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Um = /* @__PURE__ */ E('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), Wm = /* @__PURE__ */ E(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Km = /* @__PURE__ */ E('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Gm(n, t) {
  Ot(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null);
  const c = /* @__PURE__ */ Y(() => e(r)?.state === "running"), u = /* @__PURE__ */ Y(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => e(r)?.steps.find((J) => J.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function h() {
    try {
      const J = await Gt.rebuildStatus();
      w(r, J, !0), w(o, null), J.state === "done" && J.started_at !== e(i) && (w(i, J.started_at, !0), t.oncomplete?.());
    } catch (J) {
      w(o, String(J), !0);
    }
  }
  dn(() => {
    h();
  }), Pt(() => {
    if (!e(c)) return;
    const J = setInterval(h, 700);
    return () => clearInterval(J);
  });
  async function v() {
    w(s, !0), w(o, null);
    try {
      w(r, await Gt.rebuild(), !0);
    } catch (J) {
      w(o, String(J), !0);
    }
  }
  var g = Km(), x = Qe(g), m = f(x), b = f(m), S = p(m, 2);
  {
    var M = (J) => {
      var _e = Dm();
      let Se;
      var me = f(_e);
      F(() => {
        Se = Xe(_e, 1, "link svelte-1xjbga", null, Se, { bad: e(r).state === "failed" }), j(me, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", _e, () => w(s, !0)), y(J, _e);
    };
    G(S, (J) => {
      e(r) && e(r).state !== "idle" && J(M);
    });
  }
  var O = p(x, 2), C = f(O), B = f(C), A = f(B), z = p(B, 2);
  {
    var N = (J) => {
      var _e = Fm(), Se = f(_e);
      F(() => j(Se, e(o))), y(J, _e);
    };
    G(z, (J) => {
      e(o) && J(N);
    });
  }
  var I = p(z, 2), k = f(I);
  {
    var R = (J) => {
      var _e = an();
      F(() => j(_e, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(J, _e);
    }, D = (J) => {
      var _e = an("The grid now matches your rules.");
      y(J, _e);
    }, U = (J) => {
      var _e = an("This can take a few minutes. You can close this and it carries on.");
      y(J, _e);
    };
    G(k, (J) => {
      e(r)?.state === "failed" ? J(R) : e(r)?.state === "done" ? J(D, 1) : e(c) && J(U, 2);
    });
  }
  var K = p(I, 2);
  {
    var fe = (J) => {
      var _e = jm(), Se = f(_e);
      F(() => j(Se, e(r).error)), y(J, _e);
    };
    G(K, (J) => {
      e(r)?.state === "failed" && J(fe);
    });
  }
  var ee = p(K, 2);
  kt(ee, 21, () => e(r)?.steps ?? [], ia, (J, _e) => {
    var Se = Um(), me = f(Se), xe = f(me), Te = f(xe);
    {
      var Fe = (tt) => {
        var it = Bm();
        y(tt, it);
      }, ge = (tt) => {
        var it = Hm();
        y(tt, it);
      }, ze = (tt) => {
        var it = qm();
        F(() => ce(it, "r", e(_e).state === "running" ? 4 : 2)), y(tt, it);
      };
      G(Te, (tt) => {
        e(_e).state === "done" ? tt(Fe) : e(_e).state === "failed" ? tt(ge, 1) : tt(ze, -1);
      });
    }
    var ne = p(me, 2), we = f(ne), Ge = p(we), st = f(Ge), Me = p(ne, 2), Ae = f(Me), Je = p(Me, 2);
    {
      var Ye = (tt) => {
        var it = Ym(), xt = p(f(it), 2), Ne = f(xt);
        F(
          (Ue) => {
            it.open = e(_e).state === "failed", j(Ne, Ue);
          },
          [() => e(_e).log.join(`
`)]
        ), y(tt, it);
      };
      G(Je, (tt) => {
        e(_e).log.length && tt(Ye);
      });
    }
    F(() => {
      Xe(Se, 1, Bo(e(_e).state), "svelte-1xjbga"), j(we, a[e(_e).name] ?? e(_e).name), j(st, `, ${e(_e).state ?? ""}`), j(Ae, e(_e).seconds === null ? "" : e(_e).seconds + " s");
    }), y(J, Se);
  });
  var re = p(ee, 2);
  {
    var oe = (J) => {
      var _e = Wm(), Se = p(f(_e), 6), me = f(Se);
      F(() => j(me, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(J, _e);
    };
    G(re, (J) => {
      e(u) && J(oe);
    });
  }
  var he = p(re, 2), q = f(he), Q = f(q), te = p(q, 2);
  Kl(te), Rn(O, (J) => w(l, J), () => e(l)), F(() => {
    m.disabled = e(c), j(b, e(c) ? "Applying…" : "Apply to grid"), j(A, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), j(Q, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", m, v), zt("close", O, () => w(s, !1)), V("click", O, (J) => J.target === e(l) && w(s, !1)), V("click", te, () => w(s, !1)), y(n, g), Ct();
}
It(["click"]);
var Vm = /* @__PURE__ */ E('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ic = /* @__PURE__ */ E("<option> </option>"), Xm = /* @__PURE__ */ E('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Jm = /* @__PURE__ */ E('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Zm(n, t) {
  Ot(t, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ Y(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ Y(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ Y(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const C = s().candidate_excluded_paths - s().excluded_paths, B = Pn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!C) return "Changes nothing with your current rules.";
    const A = `${wt(Math.abs(C))} ${Math.abs(C) === 1 ? "file" : "files"} (${B})`;
    return C > 0 ? `Excludes ${A} more.` : `Brings back ${A}.`;
  });
  function m(C, B) {
    const A = { ...a(), [C]: B };
    if (C === "column") {
      const z = i[B] ?? ["="];
      z.includes(A.op) || (A.op = z[0]), A.value = d.has(B) ? 0 : "";
    }
    C === "op" && B === "is null" && (A.value = null), C === "value" && d.has(A.column) && (A.value = Number(B) || 0), t.onedit(A);
  }
  var b = Fn(), S = Qe(b);
  {
    var M = (C) => {
      var B = Vm(), A = f(B), z = f(A), N = p(A, 2);
      F((I) => j(z, `Showing ${I ?? ""}.`), [() => Ro(a()).toLowerCase()]), V("click", N, function(...I) {
        t.onclear?.apply(this, I);
      }), y(C, B);
    }, O = (C) => {
      var B = Jm(), A = f(B), z = f(A), N = f(z);
      N.value = N.__value = "exclude";
      var I = p(N);
      I.value = I.__value = "include";
      var k;
      ao(z);
      var R = p(z, 2);
      kt(R, 21, () => l, ia, (ge, ze) => {
        var ne = ic(), we = f(ne), Ge = {};
        F(() => {
          j(we, c[e(ze)]), Ge !== (Ge = e(ze)) && (ne.value = (ne.__value = e(ze)) ?? "");
        }), y(ge, ne);
      });
      var D;
      ao(R);
      var U = p(R, 2);
      kt(U, 21, () => e(h), ia, (ge, ze) => {
        var ne = ic(), we = f(ne), Ge = {};
        F(() => {
          j(we, u[e(ze)]), Ge !== (Ge = e(ze)) && (ne.value = (ne.__value = e(ze)) ?? "");
        }), y(ge, ne);
      });
      var K;
      ao(U);
      var fe = p(U, 2);
      {
        var ee = (ge) => {
          var ze = Xm();
          F(() => Ba(ze, a().value ?? "")), V("input", ze, (ne) => m("value", ne.currentTarget.value)), y(ge, ze);
        };
        G(fe, (ge) => {
          e(v) && ge(ee);
        });
      }
      var re = p(fe, 2), oe = f(re);
      oe.value = oe.__value = "end";
      var he = p(oe);
      he.value = he.__value = "0";
      var q;
      ao(re);
      var Q = p(A, 2), te = f(Q), J = f(te), _e = f(J), Se = p(J, 2), me = f(Se), xe = p(te, 2), Te = f(xe), Fe = p(xe, 2);
      F(
        (ge, ze, ne) => {
          k !== (k = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", Ps(z, a().decision ?? "exclude")), D !== (D = a().column) && (R.value = (R.__value = a().column) ?? "", Ps(R, a().column)), K !== (K = a().op) && (U.value = (U.__value = a().op) ?? "", Ps(U, a().op)), q !== (q = ge) && (re.value = (re.__value = ge) ?? "", Ps(re, ge)), j(_e, e(x)), ce(Se, "title", ze), j(me, ne), xe.disabled = r(), j(Te, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => kg(a()),
          () => Ro(a())
        ]
      ), V("change", z, (ge) => m("decision", ge.currentTarget.value)), V("change", R, (ge) => m("column", ge.currentTarget.value)), V("change", U, (ge) => m("op", ge.currentTarget.value)), V("change", re, (ge) => m("at", ge.currentTarget.value)), V("click", xe, function(...ge) {
        t.onconfirm?.apply(this, ge);
      }), V("click", Fe, function(...ge) {
        t.onclear?.apply(this, ge);
      }), y(C, B);
    };
    G(S, (C) => {
      a() && t.screen.rule === !1 ? C(M) : a() && C(O, 1);
    });
  }
  y(n, b), Ct();
}
It(["click", "change", "input"]);
var Qm = /* @__PURE__ */ E('<span class="svelte-aof9c2"> </span>'), $m = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), e0 = /* @__PURE__ */ E('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), t0 = /* @__PURE__ */ E('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function n0(n, t) {
  Ot(t, !0);
  let a = ae(t, "rules", 19, () => []), r = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var o = t0(), l = f(o), i = p(f(l));
  {
    var c = (m) => {
      var b = Qm(), S = f(b);
      F(() => j(S, a().length)), y(m, b);
    };
    G(i, (m) => {
      a().length && m(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  kt(v, 19, a, (m) => m.id, (m, b, S) => {
    var M = $m(), O = f(M), C = f(O), B = p(O, 2), A = f(B), z = p(B, 2);
    let N;
    var I = f(z), k = p(z, 2), R = f(k), D = p(k, 2), U = f(D), K = p(U, 2), fe = p(K, 2);
    F(
      (ee, re, oe) => {
        j(C, e(S) + 1), ce(B, "title", e(b).predicate), j(A, ee), N = Xe(z, 1, "dec svelte-aof9c2", null, N, { exclude: e(b).decision === "exclude" }), j(I, e(b).decision === "exclude" ? "Exclude" : "Keep"), j(R, `${re ?? ""} files · ${oe ?? ""}`), U.disabled = s() || e(S) === 0, ce(U, "aria-label", `Move rule ${e(S) + 1} up`), K.disabled = s() || e(S) === a().length - 1, ce(K, "aria-label", `Move rule ${e(S) + 1} down`), fe.disabled = s(), ce(fe, "aria-label", `Delete rule ${e(S) + 1}`);
      },
      [
        () => Ro(e(b).term),
        () => wt(e(b).paths),
        () => Pn(e(b).bytes)
      ]
    ), V("click", U, () => t.onmove(e(b), e(S) - 1)), V("click", K, () => t.onmove(e(b), e(S) + 1)), V("click", fe, () => t.ondelete(e(b))), y(m, M);
  });
  var g = p(v, 2);
  {
    var x = (m) => {
      var b = e0(), S = p(f(b), 6), M = f(S);
      F((O, C) => j(M, `${O ?? ""} files · ${C ?? ""}`), [
        () => wt(r().paths),
        () => Pn(r().bytes)
      ]), y(m, b);
    };
    G(g, (m) => {
      r() && m(x);
    });
  }
  F(() => j(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Ct();
}
It(["click"]);
function Oo(n) {
  return n.k ?? n.s;
}
function Br(n) {
  const t = n.m ?? [n];
  return {
    key: Oo(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function a0(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || r0(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function r0(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function cc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function vl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function s0(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function o0(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${id(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function id(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function l0(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return o0(n) + `
` + a;
}
function i0() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, h, v = null, g = !1, x = is) {
      (!(u === r && d === s && v === o && g === l && x === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = u, s = d, o = v, l = g, i = x), n = c, !(r <= 0) && (a = mo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = Tn(t, c, c);
      return u ? qa(n, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[cd(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = Tn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, h) => c0({ rows: t, items: n, width: r, look: s }, c, u, d, h)
  };
}
function cd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function c0({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = cd(n, s);
  let h;
  if (o === "ArrowUp") h = d - 1;
  else if (o === "ArrowDown") h = d + 1;
  else if (o === "PageUp") h = Math.min(d - 1, b(n[d].top - l));
  else if (o === "PageDown") h = Math.max(d + 1, b(n[d].top + l));
  else return null;
  const v = Wa(n[d], t, a, r)[s - n[d].from], g = i ?? v.x + v.w / 2;
  if (h < 0 || h >= n.length) return { at: s, goal: g };
  const x = (S) => Math.max(S.x - g, g - S.x - S.w, 0);
  return { at: Wa(n[h], t, a, r).reduce(
    (S, M) => x(M) < x(S) ? M : S
  ).index, goal: g };
  function b(S) {
    return Tn(n, S, S)[0];
  }
}
function u0(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: m, top: b }, S) => {
    if (!m) return;
    const M = m.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: m, top: b, end: Math.max(b, Math.min(t, n[S + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const h = d ? s.find((m) => m.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((m) => {
    const b = { year: m.year, y: g, tall: u + (m === h ? 12 * c : 0), slots: Array(12).fill(null) }, S = m === h ? c : Math.max(0, u - c) / 12;
    for (const M of m.held) {
      const O = Number(M.day.slice(5, 7)) - 1, C = l ? 11 - O : O;
      b.slots[C] = { ...M, y: g + c + C * S, tall: S };
    }
    return g += b.tall, b;
  }), pitch: c, named: d, newest: l };
}
function hl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var d0 = /* @__PURE__ */ E("<b> </b>"), f0 = /* @__PURE__ */ E("<div><span> </span> <!></div>"), v0 = /* @__PURE__ */ E('<div role="presentation" aria-hidden="true"></div>');
function h0(n, t) {
  Ot(t, !0);
  let a = ae(t, "months", 19, () => []), r = ae(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ $(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ $(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ $(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ $(
    null
    // the year that is open
  );
  const h = /* @__PURE__ */ Y(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ Y(() => u0(a(), e(h), e(l), e(d))), g = /* @__PURE__ */ Y(() => e(v).rungs), x = /* @__PURE__ */ Y(() => e(i) === null || !e(g).length ? null : hl(e(v), e(i))), m = /* @__PURE__ */ Y(() => {
    const R = Array.from({ length: 12 }, (D, U) => yv(`2001-${String(U + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? R.reverse() : R;
  });
  Pt(() => {
    const R = e(o)?.slice(0, 4);
    if (e(c) || !R) return;
    const D = setTimeout(() => w(d, R, !0), s);
    return () => clearTimeout(D);
  });
  let b = null;
  Pt(() => {
    r() || !a().length || (b = null, fn(M));
  });
  function S({ day: R, top: D }) {
    window.scrollTo(0, D), b = { day: R, y: window.scrollY }, M();
  }
  function M() {
    b?.y !== window.scrollY && (b = null);
    const R = b ? b.day : t.dayAt(window.scrollY);
    R !== void 0 && R?.slice(0, 7) !== e(o)?.slice(0, 7) && w(o, R, !0), e(o) && w(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), dn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const O = (R) => Math.max(0, Math.min(e(l), R.clientY - R.currentTarget.getBoundingClientRect().top));
  function C(R) {
    R.button !== 0 || !e(g).length || (R.preventDefault(), R.currentTarget.setPointerCapture(R.pointerId), w(c, !0), w(i, O(R), !0), S(hl(e(v), e(i))));
  }
  function B(R) {
    const D = e(i);
    w(i, O(R), !0), e(c) && e(i) !== D && S(hl(e(v), e(i)));
  }
  function A(R) {
    w(c, !1), w(i, null), R.pointerType !== "mouse" && w(u, !1);
  }
  function z() {
    e(c) || (w(u, !1), w(i, null));
  }
  var N = v0();
  let I, k;
  kt(N, 21, () => a().length > 1 ? e(g) : [], (R) => R.year, (R, D) => {
    const U = /* @__PURE__ */ Y(() => e(o)?.startsWith(e(D).year));
    var K = f0();
    let fe, ee;
    var re = f(K);
    let oe;
    var he = f(re), q = p(re, 2);
    kt(q, 17, () => e(D).slots, ia, (Q, te, J) => {
      var _e = d0();
      let Se;
      Ht(_e, "", {}, { "--slot": J + 1 });
      var me = f(_e);
      F(
        (xe) => {
          Se = Xe(_e, 1, "svelte-13u5rpl", null, Se, xe), j(me, e(te) ? e(m)[J] : "");
        },
        [
          () => ({
            none: !e(te),
            here: e(U) && e(te)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(te) && e(te).day === e(x)?.day
          })
        ]
      ), y(Q, _e);
    }), F(
      (Q, te) => {
        fe = Xe(K, 1, "rung svelte-13u5rpl", null, fe, { open: e(v).named && e(D).year === e(d) }), ee = Ht(K, "", ee, { "--y": `${e(D).y ?? ""}px` }), oe = Xe(re, 1, "svelte-13u5rpl", null, oe, Q), j(he, te);
      },
      [
        () => ({
          here: e(U),
          aim: e(x)?.day.startsWith(e(D).year)
        }),
        () => e(D).year.slice(2)
      ]
    ), y(R, K);
  }), F(() => {
    I = Xe(N, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), ce(N, "hidden", r()), k = Ht(N, "", k, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), zt("pointerenter", N, () => w(u, !0)), V("pointerdown", N, C), V("pointermove", N, B), V("pointerup", N, A), zt("pointercancel", N, A), zt("pointerleave", N, z), cr(N, "clientHeight", (R) => w(l, R)), y(n, N), Ct();
}
It(["pointerdown", "pointermove", "pointerup"]);
const br = 640, g0 = br * br / 2, Ia = 32, uc = 24, dc = 8, p0 = 3, m0 = 15e3, b0 = 2, _0 = 4, w0 = 80;
function y0(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let h = [], v = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), m = 0, b = 0, S = 0, M = 0, O = !1, C = !1;
  function B(D) {
    if (!C) {
      h = D.slice(0, Ia * (O ? s.length : uc)), v = new Set(h);
      for (let U = h.length - 1; U >= 0; U--) {
        const K = o.get(h[U]);
        K !== void 0 && (o.delete(h[U]), o.set(h[U], K));
      }
      A();
    }
  }
  function A() {
    const D = performance.now();
    for (; !C && S < p0 && u.length < dc * 2; ) {
      const U = [];
      for (const K of h)
        if (!(o.has(K) || i.has(K) || D - (c.get(K) ?? -1 / 0) < m0) && U.push(K) === dc)
          break;
      if (!U.length) return;
      for (const K of U) i.add(K);
      z(U);
    }
  }
  async function z(D) {
    S++;
    try {
      const U = await fetch("/g?l=" + D.join("."));
      if (!U.ok) throw new Error(String(U.status));
      const K = new Uint8Array(await U.arrayBuffer());
      let fe = D.length;
      D.forEach((ee, re) => {
        if (K[re] !== 1) {
          c.set(ee, performance.now()), i.delete(ee);
          return;
        }
        u.push({ hash: ee, data: K.subarray(fe, fe += g0) });
      });
    } catch {
      for (const U of D)
        c.set(U, performance.now()), i.delete(U);
    }
    S--, !C && (u.length && !M && (M = requestAnimationFrame(k)), A());
  }
  function N() {
    for (; !O; ) I();
    if (l.length) return l.pop();
    for (const [D, U] of o)
      if (!(v.has(D) || g.has(D)))
        return o.delete(D), U;
    return null;
  }
  function I() {
    const D = n.createTexture();
    if (n.bindTexture(r, D), n.texStorage3D(r, 1, t, br, br, Ia), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(D), O = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const U = s.push(D) * Ia - Ia;
    for (let K = Ia - 1; K >= 0; K--) l.push(U + K);
    O = s.length === uc;
  }
  function k() {
    if (M = 0, C) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const D = performance.now() + 2;
    for (; u.length && d.length < _0 && performance.now() < D; ) {
      for (let U = 0; U < b0 && u.length; ) {
        const { hash: K, data: fe } = u.shift();
        if (i.delete(K), !v.has(K)) continue;
        const ee = N();
        if (ee === null) {
          c.set(K, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ee / Ia)]), n.compressedTexSubImage3D(r, 0, 0, 0, ee % Ia, br, br, 1, t, fe), o.set(K, ee), x.add(K), U++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (M = requestAnimationFrame(k)), x.size && !b && (b = setTimeout(R, Math.max(0, m + w0 - performance.now()))), A();
  }
  function R() {
    b = 0, m = performance.now();
    const D = x;
    x = /* @__PURE__ */ new Set(), a(D);
  }
  return {
    SIDE: br,
    want: B,
    /** Where a photograph's is, or null. */
    find(D) {
      const U = o.get(D);
      return U === void 0 ? null : { texture: s[Math.floor(U / Ia)], layer: U % Ia };
    },
    /** These stay where they are until something else is pinned. */
    pin(D) {
      g = D;
    },
    stop() {
      C = !0, cancelAnimationFrame(M), clearTimeout(b), u.length = 0, o.clear();
    }
  };
}
const ar = 256, fc = ar * ar / 2, k0 = 0.9, Hr = 256, x0 = 128, S0 = 64, vc = 2, M0 = 2, E0 = 5e3, T0 = 8, A0 = 16, R0 = 4, P0 = 5, hc = 1, gc = [4, 4, 4, 4, 3, 2], gl = 21, _i = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, z0 = 12, O0 = `#version 300 es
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
}`, C0 = `#version 300 es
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
function Hl(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function pc(n, t, { x: a, y: r, w: s, h: o }) {
  return hi(n, t, s, o).map(({ rest: l }) => {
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
const ql = (n) => n > ar * k0;
function L0(n, t, a, r, s) {
  const o = s ? a - t * (1 + hc) : t * hc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function N0(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, O0], [n.FRAGMENT_SHADER, C0]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function I0(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? N0(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, x = !1, m = !1;
  r.useProgram(o);
  const b = (Ne) => r.getUniformLocation(o, Ne), S = b("size"), M = b("from"), O = b("to"), C = b("turn"), B = b("spread"), A = b("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ne of gc.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const N = y0(r, l, (Ne) => {
    for (const Ue of Ne) Te.has(Ue) && (ge = !0);
    ge && t.arrived();
  }), I = [];
  let k = 0, R = !1, D = 0, U = 0;
  function K() {
    for (; !m && !x && !R && k < vc && k + I.length < vc + M0; ) {
      const Ne = t.next(S0);
      if (!Ne.length) break;
      for (const Ue of Ne) d.add(Ue);
      ee(Ne);
    }
    m || k || I.length || (h.size && !x && !U && D < T0 && (U = setTimeout(fe, E0 * 2 ** Math.min(D++, 4))), t.idle());
  }
  function fe() {
    clearTimeout(U), U = 0, R = !1;
    for (const Ne of h) d.delete(Ne);
    h.clear(), K();
  }
  async function ee(Ne) {
    k++;
    try {
      const Ue = await fetch("/g?s=" + Ne.join("."));
      if (!Ue.ok) throw new Error(String(Ue.status));
      const ue = new Uint8Array(await Ue.arrayBuffer()), de = Ne.filter((Ee, Re) => ue[Re] === 1);
      de.length && (I.push({ hashes: de, data: ue.subarray(Ne.length) }), D = 0), Ne.forEach((Ee, Re) => ue[Re] === 1 || h.add(Ee));
    } catch {
      for (const Ue of Ne) h.add(Ue);
      R = !0;
    }
    k--, !m && (I.length && he(), K());
  }
  const re = [];
  let oe = 0;
  function he() {
    !oe && !m && (oe = requestAnimationFrame(q));
  }
  function q() {
    if (oe = 0, m) return;
    for (; re.length && r.getSyncParameter(re[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(re.shift());
    const Ne = performance.now() + 2;
    let Ue = !1;
    for (; I.length && !x && re.length < R0 && performance.now() < Ne; ) {
      const ue = I[0], de = g % Hr;
      if (de === 0 && !Q()) break;
      const Ee = Math.min(A0, ue.hashes.length, Hr - de);
      r.bindTexture(i, v[Math.floor(g / Hr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        de,
        ar,
        ar,
        Ee,
        l,
        ue.data.subarray(0, Ee * fc)
      );
      for (const Re of ue.hashes.splice(0, Ee))
        u.set(Re, g++), xe.has(Re) && (ge = !0);
      ue.data = ue.data.subarray(Ee * fc), ue.hashes.length || I.shift(), re.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ue = !0;
    }
    x && (I.length = 0), Ue && t.arrived(), I.length && he(), K();
  }
  function Q() {
    if (v.length >= x0)
      return x = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, ar, ar, Hr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ne), !0);
  }
  let te = 0, J = 0, _e = 0, Se = 0, me = !0;
  const xe = /* @__PURE__ */ new Set(), Te = /* @__PURE__ */ new Set();
  let Fe = /* @__PURE__ */ new Set(), ge = !1, ze = "";
  function ne() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === ze && !me) return !1;
    ze = Ne;
    const { rim: Ue, ink: ue, drops: de, shine: Ee, dim: Re } = _i[ze];
    return r.uniform1f(b("px"), Se), r.uniform4fv(b("rim"), Ue), r.uniform3fv(b("shadow"), ue), r.uniform3fv(b("drops"), de), r.uniform1f(b("shine"), Ee), r.uniform1f(b("dim"), Re), !0;
  }
  function we(Ne, Ue, ue) {
    Ue === J && Ne === _e && ue === Se || (J = Ue, _e = Ne, Se = ue, a.width = Math.round(Ne * ue), a.height = Math.round(Ue * ue), a.style.width = Ne + "px", a.style.height = Ue + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(S, a.width, a.height), me = !0);
  }
  function Ge({ rows: Ne, items: Ue, width: ue, look: de, top: Ee, upward: Re, vh: ct, whole: ut, between: Et }) {
    if (m || ue <= 0) return;
    const Z = window.devicePixelRatio || 1, se = Math.min(ct * P0, Math.ceil(ut), Math.floor(c / Z));
    if (a.hidden = se <= 0, a.hidden) return;
    we(ue, se, Z), ne() && (me = !0);
    const Pe = L0(Ee, ct, J, ut, Re), Le = Ee - te < ct * (Re ? 2 : 0.25) && te > 0 || te + J - Ee - ct < ct * (Re ? 0.25 : 2) && te + J < ut;
    if (!me && (!Le || Pe === te)) return;
    me = !1, te = Pe, a.style.transform = "translateY(" + te + "px)";
    const at = [], ft = Et(te, te + J);
    for (let W = ft ? ft[0] : 0; ft && W <= ft[1]; W++) {
      const { top: pe, height: Ie } = Ne[W];
      for (const { index: We, x: Ze, w: qe, dy: $e } of Wa(Ne[W], Ue, ue, de)) {
        const mt = { x: Ze, y: pe + $e, w: qe, h: Ie - $e };
        at.push({ index: We, a: mt, b: mt, fade: 0 });
      }
    }
    const je = st(at, Ue, de, te, te);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, je.data, r.STREAM_DRAW), Me(je);
  }
  function st(Ne, Ue, ue, de, Ee) {
    const Re = Se;
    xe.clear(), Te.clear(), Fe = /* @__PURE__ */ new Set(), ge = !1;
    const ct = [[], []];
    let ut = 0;
    const Et = (Le, at, ft, je, W, pe, Ie) => {
      let We = u.get(Le.s);
      We === void 0 && (xe.add(Le.s), We = u.get(at.s), Le = at);
      let Ze = We === void 0 ? null : v[Math.floor(We / Hr)], qe = We === void 0 ? -1 : We % Hr;
      const $e = ql(Math.max(je.w, je.h, W.w, W.h) * Re);
      if (pe <= 0 && ($e || We === void 0)) {
        const Ke = N.find(Le.s);
        Ke && ({ texture: Ze, layer: qe } = Ke), $e && (Ke ? Fe : Te).add(Le.s);
      }
      const [mt, Oe] = Hl(Le, je.w, je.h), [nt, yt] = je === W ? [mt, Oe] : Hl(Le, W.w, W.h), le = ct[Ie ? 0 : 1][Math.max(0, pe)] ??= /* @__PURE__ */ new Map();
      let be = le.get(Ze);
      be || le.set(Ze, be = []), be.push(
        je.x * Re,
        (je.y - de) * Re,
        je.w * Re,
        je.h * Re,
        W.x * Re,
        (W.y - Ee) * Re,
        W.w * Re,
        W.h * Re,
        mt,
        Oe,
        nt,
        yt,
        qe,
        (pe < 0 ? 3 : 5) * Re,
        pe,
        Ie,
        ft[0],
        ft[1],
        ft[2],
        Math.min(je.shown ?? je.h, je.h) * Re,
        Math.min(W.shown ?? W.h, W.h) * Re
      ), ut++;
    };
    for (const { index: Le, a: at, b: ft, fade: je } of Ne) {
      const W = Ue[Le], pe = u.has(W.s) ? [0, 0, 0] : t.colour(W);
      if (!pe) {
        xe.add(W.s);
        continue;
      }
      const Ie = Os(ue, W);
      if (Et(W, W, pe, at, ft, Ie.length ? 0 : -1, je), !Ie.length) continue;
      const We = pc(ue, Ie.length, at), Ze = at === ft ? We : pc(ue, Ie.length, ft);
      Ie.forEach((qe, $e) => Et(qe, W, pe, We[$e], Ze[$e], $e + 1, je));
    }
    for (const Le of ct) Le.reverse();
    const Z = new Float32Array(ut * gl);
    let se = 0;
    for (const Le of ct.flat())
      for (const at of Le?.values() ?? [])
        Z.set(at, se), se += at.length;
    const Pe = ct.map(
      (Le) => Le.filter(Boolean).map(
        (at) => [...at].map(([ft, je]) => ({ texture: ft, floats: je.length }))
      )
    );
    return { data: Z, passes: Pe };
  }
  function Me({ passes: Ne }) {
    let Ue = 0;
    for (const ue of Ne)
      for (const de of ue) {
        ue.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(B, z0 * Se), Ae(Ue, de.reduce((Ee, { floats: Re }) => Ee + Re, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(B, 0);
        for (const { texture: Ee, floats: Re } of de)
          r.bindTexture(i, Ee), r.uniform1f(A, v.includes(Ee) ? ar : N.SIDE), Ae(Ue, Re), Ue += Re;
      }
  }
  function Ae(Ne, Ue) {
    let ue = Ne * 4;
    gc.forEach((de, Ee) => {
      r.vertexAttribPointer(Ee, de, r.FLOAT, !1, gl * 4, ue), ue += de * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ue / gl);
  }
  const Je = r.createBuffer();
  let Ye = null;
  function tt(Ne, Ue, ue, { width: de, top: Ee, vh: Re }) {
    if (m) return;
    const ct = window.devicePixelRatio || 1;
    a.hidden = !1, we(de, Math.max(J, Re), ct), (Ee < te || Ee + Re > te + J) && (te = Ee < te ? Ee : Ee + Re - J, a.style.transform = "translateY(" + te + "px)"), ne(), me = !0, r.bindBuffer(r.ARRAY_BUFFER, Je), (Ye?.near !== Ne.near || ge) && (Ye = { near: Ne.near, set: st(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Ye.set.data, r.STATIC_DRAW), N.pin(Fe)), r.uniform1f(M, (Ue[0] + Ee - te) * ct), r.uniform1f(O, (Ue[1] + Ee - te) * ct), r.uniform1f(C, ue), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((te + J - Ee - Re) * ct), a.width, Math.ceil(Re * ct) + 1), Me(Ye.set), r.disable(r.SCISSOR_TEST);
  }
  function it() {
    Ye = null, N.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(C, 0), me = !0;
  }
  function xt() {
    m = !0, clearTimeout(U), cancelAnimationFrame(oe), I.length = 0, u.clear(), N.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (xt(), t.lost());
  }), n.prepend(a), {
    paint: Ge,
    glide: tt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: it,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: N.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Fe.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      D = 0, R ? fe() : K();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      me = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ge && (me = !0), ge;
    },
    destroy() {
      xt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const vn = 8, gr = 18, nr = 5, Co = 24, D0 = 3, F0 = 380, mc = 50, j0 = 16, ud = (n, t, a) => n + (t - n) * a;
function pl(n, t, a, r, s = () => 0) {
  return hi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = ud(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Zr = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, bc = /* @__PURE__ */ new Map();
function B0(n, t) {
  const a = `${n} ${t}`;
  let r = bc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = _i[n];
  r = document.createElement("canvas"), r.width = Math.round((Co * 2 + 1) * t), r.height = Math.round((vn * 2 + gr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(vn - u, vn - u, Co * 2 + 1 - (vn - u) * 2, 200, nr + u);
  };
  c(0), i.fillStyle = Zr(o);
  for (const [u, d, h] of [l.slice(3), l.slice(0, 3)])
    h && (i.shadowColor = Zr(o, h), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Zr(s, s[3]), i.fill(), bc.set(a, r), r;
}
function H0({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let v = 0;
  function g(A) {
    A && u.add(A), v ||= requestAnimationFrame((z) => {
      v = 0;
      for (const k of d) k.draw(z);
      const N = performance.now() + D0, I = [...u].map((k) => ({ one: k, near: a(k.el) }));
      I.sort((k, R) => Number(R.near) - Number(k.near));
      for (const { one: k, near: R } of I) {
        if (!R && performance.now() > N) break;
        u.delete(k), k.draw(z);
      }
      (u.size || d.size) && g();
    });
  }
  function x(A, z) {
    s.set(A, z), s.size > r && s.delete(s.keys().next().value);
  }
  function m(A) {
    const z = o.get(A);
    o.delete(A);
    for (const N of z ?? []) N.came(A);
  }
  function b() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: A }) => {
      for (const [z, N] of A)
        N ? x(z, N) : o.has(z) && S(z), s.has(z) && m(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const A of [...o.keys()])
        S(A), s.has(A) && m(A);
    }, i;
  }
  function S(A) {
    if (l.has(A)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(A), z.complete && z.naturalWidth) {
      x(A, z);
      return;
    }
    l.set(A, z);
    const N = (I) => {
      l.get(A) === z && (l.delete(A), I && x(A, z), m(A));
    };
    z.decode().then(() => N(!0), () => N(!1));
  }
  function M(A) {
    const z = s.get(A);
    return z ? (s.delete(A), s.set(A, z), !0) : !1;
  }
  function O(A, z, N = null) {
    let I = A.filter((R) => !M(R));
    const k = I.length && N ? b() : null;
    k || I.forEach(S), I = I.filter((R) => !s.has(R));
    for (const R of I)
      o.has(R) || o.set(R, /* @__PURE__ */ new Set()), o.get(R).add(z);
    return k && k.postMessage({ need: I, list: N() }), I;
  }
  function C(A, z) {
    const N = o.get(A);
    N?.delete(z), !(!N || N.size) && (o.delete(A), l.get(A)?.removeAttribute("src"), l.delete(A));
  }
  function B() {
    const A = document.createElement("canvas");
    A.className = "deck", A.setAttribute("aria-hidden", "true"), A.hidden = !0;
    const z = A.getContext("2d", { willReadFrequently: !0 }), N = /* @__PURE__ */ new Set();
    let I = null, k = !1, R = 0, D = 0, U = [], K = [];
    const fe = { el: A, came: ee, draw: re };
    function ee(q) {
      N.delete(q), N.size || g(fe);
    }
    function re(q, Q = !1) {
      if (!I) return;
      const { frames: te, w: J, h: _e, look: Se, tint: me } = I;
      let xe = !1;
      K = te.map((Ae, Je) => {
        const Ye = Math.min(1, Math.max(0, (q - D - mc - (Je + 1) * j0) / F0));
        return xe ||= Ye < 1 && U[Je] !== R, ud(U[Je] ?? 0, R, 1 - (1 - Ye) ** 3);
      }), xe ? d.add(fe) : d.delete(fe);
      const Te = window.devicePixelRatio || 1, Fe = pl(Se, te.length, J, _e, () => 1), ge = Math.ceil(vn - Fe[Fe.length - 1].y), ze = Math.round((J + vn * 2) * Te), ne = Math.round((ge + gr) * Te);
      (A.width !== ze || A.height !== ne) && (A.width = ze, A.height = ne, A.style.width = J + vn * 2 + "px", A.style.height = ge + gr + "px", A.style.top = -ge + "px", A.style.left = -vn + "px");
      const we = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ge = k ? getComputedStyle(A).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, ze, ne), z.setTransform(Te, 0, 0, Te, vn * Te, ge * Te);
      const st = pl(Se, te.length, J, _e, (Ae) => K[Ae]);
      for (let Ae = st.length - 1; Ae >= 0; Ae--)
        oe(st[Ae], te[Ae], me, Ae + 1, we, Te, Ge, Q);
      if (Q) return;
      const Me = z.createLinearGradient(0, nr - 1, 0, gr);
      Me.addColorStop(0, "rgb(0 0 0 / 0)"), Me.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Me, z.fillRect(-vn, nr - 1, J + vn * 2, gr), z.globalCompositeOperation = "source-over";
    }
    function oe({ x: q, y: Q, w: te, h: J }, _e, Se, me, xe, Te, Fe, ge) {
      const { shine: ze, dim: ne, rim: we } = _i[xe];
      if (ge) {
        const tt = (it, xt) => {
          z.beginPath(), z.roundRect(q - it, Q - it, te + it * 2, gr - Q + nr * 2, nr + it), z.fillStyle = xt, z.fill();
        };
        tt(1, Zr(we, we[3])), tt(0, Zr(Se.map((it) => it * (1 - ne * me))));
        return;
      }
      const Ge = B0(xe, Te), st = Math.min(Co, te / 2 + vn) * Te, Me = Math.min(J, gr - Q), Ae = (tt, it, xt, Ne, Ue) => z.drawImage(Ge, tt, 0, it, Ue * Te, xt, Q - vn, Ne, Ue);
      Ae(0, st, q - vn, st / Te, vn + Me), Ae(Co * Te, Te, q - vn + st / Te, te + vn * 2 - st * 2 / Te, vn + 1), Ae(Ge.width - st, st, q + te + vn - st / Te, st / Te, vn + Me);
      const Je = (tt = 0) => z.roundRect(q, Q + tt, te, Me + nr, [nr, nr, 0, 0]);
      z.save(), z.beginPath(), Je(), z.fillStyle = Zr(Se), z.fill(), z.clip();
      const Ye = s.get(_e.s);
      if (Ye) {
        const [tt, it] = Hl({ w: Ye.width, h: Ye.height }, te, J), [xt, Ne] = [Ye.width * tt, Ye.height * it], [Ue, ue] = [(Ye.width - xt) / 2, (Ye.height - Ne) / 2];
        z.drawImage(Ye, Ue, ue, xt, Ne * Me / J, q, Q, te, Me);
      }
      z.globalAlpha = Fe ? 0.5 : ne * me, z.fillStyle = Fe || "#000", z.fillRect(q, Q, te, Me), ze && (z.beginPath(), Je(), Je(1), z.globalAlpha = ze, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function he() {
      for (const q of N) C(q, fe);
      N.clear();
    }
    return {
      el: A,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(q, Q, te, J, _e, Se = null) {
        he(), I = { frames: q, w: Q, h: te, look: J, tint: _e ?? [0.12, 0.12, 0.14] }, A.hidden = !1, h.add(fe), [R, D, U] = [0, 0, q.map(() => 0)];
        for (const me of O(q.map(({ s: xe }) => xe), fe, Se)) N.add(me);
        re(performance.now(), N.size > 0);
      },
      /** The cover is another size. */
      resize(q, Q) {
        I && (Object.assign(I, { w: q, h: Q }), re(performance.now()));
      },
      hide() {
        I && (he(), I = null, k = !1, A.hidden = !0, h.delete(fe), u.delete(fe), d.delete(fe));
      },
      /** Pointed at, or not any more. */
      open(q) {
        !I || R === Number(q) || ([U, R, D] = [K, Number(q), performance.now()], q || (D -= mc), d.add(fe), g(fe));
      },
      /** Selected, or not any more. */
      wash(q) {
        k !== q && (k = q, I && g(fe));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const q = pl(I.look, I.frames.length, I.w, I.h, (Q) => K[Q]);
        return new Map(I.frames.map(({ id: Q }, te) => [Q, q[te]]));
      }
    };
  }
  return {
    create: B,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(A, z = !1) {
      if (!A.length && !i) return;
      const I = A.flatMap((k) => k.close ? k.list : []).slice(0, r / 2).reverse().filter((k) => !M(k)).reverse();
      b()?.postMessage({ lists: A.map(({ list: k }) => k), needs: I, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(A) {
      return new Promise((z) => {
        const N = /* @__PURE__ */ new Set(), I = {
          came(k) {
            N.delete(k), N.size || z();
          }
        };
        for (const k of O(A, I)) N.add(k);
        N.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const A of h) g(A);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const q0 = 1.35, Y0 = 1.55, U0 = 1.1, W0 = 25, K0 = 15;
function G0({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? W0 : K0, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, h = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(h) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: h };
}
function _c(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = gi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Y0 : q0));
  return a ? l.find((i) => s(a(i), a(n)) >= U0) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const wc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function V0(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function X0({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function J0(n, t, a, r) {
  const s = (m, b) => {
    const S = m.rows[b];
    return Wa(S, m.items, m.width, m.look).map(({ index: M, x: O, w: C, dy: B }) => ({
      index: M,
      x: O,
      y: S.top + B,
      w: C,
      h: S.height - B,
      top: S.top
    }));
  }, o = Tn(n.rows, ...a), l = Tn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Q0(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), h = [], v = ({ x: m, w: b }) => m + b <= 0 || m >= n.width, g = (m, [b, S]) => m.top + m.height >= b && m.top <= S;
  for (const [m, b] of u) {
    if (!g(n.rows[m], a) && !g(t.rows[b], r)) continue;
    const S = s(n, m), M = s(t, b), O = Math.max(S[0].index, M[0].index), C = Math.min(S[S.length - 1].index, M[M.length - 1].index), B = (A, z) => A[z - A[0].index];
    for (const A of S) {
      const { index: z } = A, N = z >= O && z <= C, I = z < O ? O : C, k = N ? B(M, z) : yc(A, B(S, I), B(M, I));
      h.push({ index: z, a: A, b: k, only: N ? 0 : -1, fade: N || v(k) ? 0 : -1 });
    }
    for (const A of M) {
      const { index: z } = A;
      if (z >= O && z <= C) continue;
      const N = z < O ? O : C, I = yc(A, B(M, N), B(S, N));
      h.push({ index: z, a: I, b: A, only: 1, fade: v(I) ? 0 : 1 });
    }
  }
  const x = (m, b, S, M, O) => {
    const [C, B] = Lo(m.rows, i, c);
    for (let A = C; A <= B; A++) {
      if (M.has(A) || !g(m.rows[A], S)) continue;
      const z = $0(m, b, M, A);
      for (const N of s(m, A)) {
        const I = z(N);
        h.push({ index: N.index, a: O < 0 ? N : I, b: O < 0 ? I : N, only: O, fade: O });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), h;
}
function Lo(n, t, a) {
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
function Z0(n, t, a) {
  let [r] = Lo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Q0(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Lo(n, a, r), [c, u] = Lo(t, a, r), d = [];
  for (let g = l, x = c; g <= i && x <= u; ) {
    const m = Math.min(n[g].to, t[x].to) - Math.max(n[g].from, t[x].from), b = Math.abs(n[g].top + n[g].height / 2 - s);
    m > 0 && d.push({ i: g, j: x, worth: m / (1 + 2 * b / o) }), n[g].to < t[x].to ? g++ : x++;
  }
  d.sort((g, x) => x.worth - g.worth);
  const h = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: g, j: x } of d)
    h.has(g) || v.has(x) || (h.set(g, x), v.set(x, g));
  return { ofA: h, ofB: v };
}
function yc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function $0(n, t, a, r) {
  const s = t.size / n.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let g = r + v; n.rows[g] && Math.abs(g - r) < 12; g += v)
      if (a.has(g)) return { here: o(n.rows[g]), there: o(t.rows[a.get(g)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, h = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + h - i, top: v.top + h - i });
}
const kc = 2500, eb = 6e4, tb = 1500, xc = 2, nb = 200, Sc = 0.5, ab = 2, rb = 2, sb = 3e3, ob = 4, Mc = 1, ml = 2, Ec = 4, lb = 3e7, oo = 1.2, lo = 110, ib = 40, cb = 2200, Tc = 120, ub = 450, db = 4, fb = 80, Ac = 150, vb = 900, hb = 4, gb = 400, qr = 8, pb = 12, mb = 4, bb = 48, Rc = 4, Pc = 1, _b = 200, ln = /* @__PURE__ */ new WeakMap();
function wb(n) {
  return ln.get(n).photo.getBoundingClientRect();
}
function yb(n) {
  const { cards: t, photo: a, deck: r } = ln.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function kb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const h = H0({
    address: Ii,
    online: hn,
    seen: (_) => $e.has(Number(_.parentElement?.dataset.index)),
    most: hn ? 1200 : 400
  });
  let v = 0, g = a.look ?? "plain", x = g, m = a.order ?? null, b = a.beside ?? !1, S = a.tall ?? is, M = Xr(S), O = 0, C = null, B = null, A = null, z = null, N = !1, I = !1, k = 0, R = 0, D = 0, U = a.onState || (() => {
  }), K = !0, fe = 0, ee = !1, re = !1, oe = null, he = !1;
  function q(_) {
    if (k <= 0) return;
    const T = s.length, L = He ? He.began : M;
    if (v = mo(s, r, v, k, _, g, m, b, L), s.length > T) {
      const H = s[s.length - 1];
      O = H.top + H.height + gn;
      for (const X of s.slice(T)) o.push(...il(X, r, k, g));
    }
    te();
  }
  function Q() {
    if (B === null || N || k <= 0 || v >= B) return 0;
    const _ = s.length ? v / s.length : Math.max(1, k / M), T = s.length ? O / s.length : M + gn, L = Math.round((B - v) / _ * T);
    return Math.max(0, Math.min(L, lb - O));
  }
  function te() {
    n.style.height = O + Q() + "px", t.style.top = Math.max(0, O - 1) + "px";
  }
  function J() {
    return window.scrollY - n.offsetTop;
  }
  function _e(_) {
    for (const X of [c, i])
      for (let ve = X.length - 1; ve >= 0; ve--)
        if (X[ve].classList.contains("stacked") === _) return X.splice(ve, 1)[0];
    const T = document.createElement("div");
    T.className = _ ? "tile stacked" : "tile", T.tabIndex = -1;
    const L = document.createElement("div");
    L.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      ln.get(T).thumbed = !0, Ye(T);
    }), H.addEventListener("error", () => T.classList.add("missing")), L.appendChild(H), T.appendChild(L), ln.set(T, { img: H, photo: L, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(T), T;
  }
  function Se(_, T, L = !1) {
    const H = ln.get(T);
    for (const X of [H.img, ...H.cards.map((ve) => ve.firstChild)])
      X.complete || X.removeAttribute("src");
    if (Je(H), H.deck?.hide(), H.asked = H.thumbed = !1, T.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(_), qe.delete(_), H.kept = L && !T.contains(document.activeElement), H.kept) {
      c.push(T);
      return;
    }
    T.remove(), i.push(T);
  }
  function me(_) {
    const T = ln.get(_);
    if (!T.asked) return;
    T.cards.slice(0, T.frames.length).every((H) => H.firstChild.complete) && _.classList.add("dealt");
  }
  function xe(_, T) {
    const L = ln.get(_);
    for (!d && !L.deck && (L.deck = h.create(), _.insertBefore(L.deck.el, L.photo)); d && L.cards.length < T; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const X = document.createElement("img");
      X.decoding = "async", X.draggable = !1, X.fetchPriority = "low", X.addEventListener("load", () => {
        H.classList.add("in"), me(_);
      }), X.addEventListener("error", () => me(_)), H.appendChild(X), _.insertBefore(H, _.firstChild), H.style.setProperty("--deep", String(L.cards.length + 1)), L.cards.push(H);
    }
    L.tally || (L.tally = document.createElement("span"), L.tally.className = "tally-chip", L.tally.textContent = "0", L.photo.appendChild(L.tally));
  }
  function Te(_, T, L, H, X, ve) {
    const ke = ln.get(_);
    L.length && xe(_, L.length), _.classList.remove("dealt"), ke.frames = d ? L : [], ke.w = H, ke.h = X, !d && L.length && ke.deck.show(L, H, X, g, se(T), ve && !Re ? null : () => ot(Number(_.dataset.index)));
    for (const Be of ke.cards)
      Be.hidden || (Be.hidden = !0, Be.className = "print");
    ke.tally && (ke.tally.firstChild.data = String(T.n));
  }
  function Fe(_, T) {
    const L = hi(g, _.frames.length, _.w, _.h);
    _.frames.forEach((H, X) => {
      const ve = _.cards[X];
      ve.dataset.id = String(H.id), ve.className = T ? "print" : "print prompt", ve.style.setProperty("--rest", Ne(L[X].rest)), ve.style.setProperty("--open", Ne(L[X].open)), ve.hidden = !1, ve.firstChild.src = Ii(H.s);
    });
  }
  const ge = /* @__PURE__ */ new Set(), ze = /* @__PURE__ */ new Map();
  let ne = 0;
  const we = (_, T) => a.sharp && !ge.has(_.s) && np(_, T.w, T.h, devicePixelRatio);
  function Ge(_ = J(), T = window.innerHeight) {
    if (!a.sharp || !K || He || d && Re >= oo) return;
    const L = d ? 0 : Math.min(T, Re * Ac) * (ee ? -1 : 1), H = [];
    for (const [X, ve] of l) {
      const ke = ln.get(ve), Be = r[X];
      if (!ke.edge && !we(Be, ke)) continue;
      const lt = ke.y + ke.h / 2 - _ - T / 2, rt = Math.abs(lt - L) - ke.h / 2, Tt = Math.max(ke.w, ke.h) * devicePixelRatio;
      ke.edge && rt > T * 2 ? (Je(ke), Ye(ve)) : pr(Tt) > ke.edge && rt < T && H.push({ el: ve, item: Be, away: rt, long: Tt });
    }
    H.sort((X, ve) => X.away - ve.away);
    for (const { el: X, item: ve, long: ke } of H.slice(0, db - ne)) st(X, ve.s, ke);
  }
  async function st(_, T, L) {
    const H = ln.get(_), X = new Image();
    Ae(H), H.coming = X;
    const ve = new Promise((ke, Be) => H.halt = Be);
    H.edge = pr(L), X.alt = "", X.draggable = !1, X.src = Mo(T, L), ne++;
    try {
      const ke = X.decode().catch((Be) => {
        if (H.coming !== X || hn || H.edge === pr(1 / 0)) throw Be;
        return H.edge = pr(1 / 0), X.src = Mo(T), X.decode();
      });
      await Promise.race([ke, ve]), H.coming === X && Me(H, T, X);
    } catch {
      H.coming === X && (H.coming = null, H.sharp || (H.edge = 0, ge.add(T)));
    }
    Ye(_), ne--, Ge(ct.top, ct.vh);
  }
  function Me(_, T, L) {
    _.sharp?.remove(), _.sharp = L, _.coming = null, _.img.after(L), ze.delete(T), ze.set(T, { img: L, edge: _.edge }), ze.size > fb && ze.delete(ze.keys().next().value);
  }
  function Ae(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function Je(_) {
    _.sharp?.remove(), Ae(_), _.sharp = null, _.edge = 0;
  }
  function Ye(_) {
    const T = ln.get(_), L = r[Number(_.dataset.index)];
    if (!L || !T.thumbed) return;
    const H = !T.sharp && _.classList.contains("backed") && d?.clear(L.s) && we(L, T);
    _.classList.toggle("loaded", !H);
  }
  let tt = null, it = 0;
  function xt(_, T) {
    if (!d) return;
    const L = Re === 0;
    if (clearTimeout(it), L || (it = setTimeout(() => {
      !K || He || (Re = 0, xt(J(), window.innerHeight));
    }, lo)), tt && tt.tall === M && tt.still === L && tt.count === s.length && Math.abs(tt.top - _) < T / 4) return;
    tt = { top: _, tall: M, still: L, count: s.length };
    const X = ee ? -1 : 1, ve = _ + T / 2 + Re * Ac * X, [ke, Be] = ee ? [Rc, Pc] : [Pc, Rc], lt = Tn(s, ve - T * (0.5 + ke), ve + T * (0.5 + Be));
    if (!lt) return d.want([]);
    const rt = [];
    for (let Wt = lt[0]; Wt <= lt[1]; Wt++) {
      const qn = s[Wt], Yn = (qn.top + qn.height / 2 - ve) * X;
      rt.push({ row: qn, away: Yn < 0 ? -Yn * 2 : Yn });
    }
    rt.sort((Wt, qn) => Wt.away - qn.away);
    const Tt = [];
    for (const { row: Wt } of rt)
      for (const { index: qn, w: Yn } of Wa(Wt, r, k, g))
        (ql(Math.max(Yn, Wt.height) * devicePixelRatio) || L && Tt.length < _b) && Tt.push(r[qn].s);
    d.want(Tt);
  }
  const Ne = ({ y: _, s: T }) => `translateY(${_.toFixed(2)}px) scale(${T.toFixed(4)})`;
  let Ue = 0;
  function ue(_ = J()) {
    if (clearTimeout(Ue), Ue = 0, g === "plain" || !K || !d) return;
    const T = window.innerHeight, L = _ - T / 2, H = Tn(s, L, L + T * 2);
    if (H)
      for (let X = s[H[0]].from; X < s[H[1]].to; X++) {
        const ve = ln.get(l.get(X));
        if (!ve || ve.asked || (ve.asked = !0, !ve.frames.length)) continue;
        const ke = l.get(X).classList.contains("backed");
        Fe(ve, Re === 0 && !ve.kept && !ke && $e.has(X));
      }
  }
  let de = 0, Ee = 0, Re = 0, ct = { top: 0, vh: window.innerHeight };
  function ut({ top: _, vh: T }) {
    Re < oo ? (ue(_), Ge(_, T)) : (d || Ge(_, T), clearTimeout(Ue), Ue = setTimeout(() => {
      Re = 0, ue(), Ge();
    }, lo));
  }
  function Et(_, T, L, H, X, ve) {
    let ke = l.get(_);
    const Be = r[_];
    if (qe.delete(_)) {
      const lt = ln.get(ke);
      lt.w = H, lt.h = X, lt.deck?.resize(H, X), ke.classList.contains("loaded") || u.push(_);
    }
    if (!ke) {
      const lt = Os(g, Be);
      ke = _e(lt.length > 0), ke.dataset.index = String(_);
      const rt = ln.get(ke).img;
      Te(ke, Be, lt, H, X, ve), rt.fetchPriority = ve ? "high" : "low", ke.classList.remove("loaded", "missing"), rt.src = Ur(Be.s), rt.complete && rt.naturalWidth && (ln.get(ke).thumbed = !0, ke.classList.add("loaded"));
      const Tt = d?.has(Be.s) ?? !1;
      ke.classList.toggle("backed", Tt);
      const Wt = we(Be, ln.get(ke)) ? ze.get(Be.s) : null;
      Wt && !Wt.img.isConnected && Wt.edge >= pr(Math.max(H, X) * devicePixelRatio) && (ln.get(ke).edge = Wt.edge, Me(ln.get(ke), Be.s, Wt.img)), Tt || u.push(_), a.fill && a.fill(ke, Be), Z(ke), ke.isConnected || n.appendChild(ke), l.set(_, ke);
    }
    ln.get(ke).y = L, ke.style.width = H + "px", ke.style.height = X + "px", ke.style.transform = "translate(" + T + "px," + L + "px)";
  }
  function Z(_) {
    ln.get(_).deck?.wash(_.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function se(_) {
    return _.tint === void 0 && (_.tint = _.th ? a.average(_.th) : null), _.tint;
  }
  function Pe(_, T) {
    T.th && (T.url === void 0 && (T.url = a.thumbHash(T.th)), T.url && (ln.get(_).photo.style.backgroundImage = "url(" + T.url + ")"));
  }
  function Le() {
    D = 0;
    const _ = performance.now() + ob, T = [];
    for (const H of u) {
      const X = l.get(H);
      X && !X.classList.contains("loaded") && T.push(H);
    }
    T.sort((H, X) => Number($e.has(X)) - Number($e.has(H)));
    let L = 0;
    for (; L < T.length && performance.now() < _; ) {
      const H = T[L++];
      Pe(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of T.slice(L)) u.push(H);
    u.length && (D = requestAnimationFrame(Le));
  }
  const at = /* @__PURE__ */ new Map(), ft = [];
  let je = "";
  function W(_, T) {
    const L = o.length ? Tn(o, _ - T, _ + T * 2) : null, H = L ? L.join() : "";
    if (H !== je) {
      je = H;
      for (const [X, ve] of at)
        L && X >= L[0] && X <= L[1] || (at.delete(X), ve.remove(), ft.push(ve));
      for (let X = L?.[0] ?? 0; L && X <= L[1]; X++) {
        if (at.has(X)) continue;
        const ve = o[X], ke = ft.pop() ?? a.makeHead();
        ke.dataset.head = String(X), pe(ke, ve), n.appendChild(ke), at.set(X, ke);
      }
    }
  }
  function pe(_, T) {
    _.style.width = T.w + "px", _.style.height = T.height + "px", _.style.transform = "translate(" + T.x + "px," + T.top + "px)", a.fillHead(_, T, We(T.at));
  }
  function Ie() {
    for (const _ of at.values())
      _.remove(), ft.push(_);
    at.clear(), o.length = 0, je = "";
  }
  function We(_) {
    const T = qa(r, _, m);
    let L = _ + 1;
    for (; L < r.length && qa(r, L, m) === T; ) L++;
    return r.slice(_, L);
  }
  let Ze = 0;
  const qe = /* @__PURE__ */ new Set(), $e = /* @__PURE__ */ new Set();
  let mt = 0, Oe = 0;
  function nt(_, T, L) {
    cancelAnimationFrame(mt), mt = 0;
    const H = L ? 1 / 0 : performance.now() + rb, X = s[_[0]].from, ve = s[_[1]].to, ke = [];
    for (const Kt of l.keys()) (Kt < X || Kt >= ve) && ke.push(Kt);
    const Be = [];
    for (let Kt = _[0]; Kt <= _[1]; Kt++) Be.push(Kt);
    const lt = window.innerHeight, rt = (Kt) => Kt.top < T + lt && Kt.top + Kt.height > T, Tt = (Kt) => rt(Kt) ? 0 : Kt.top < T === ee ? 1 : 2;
    Be.sort((Kt, yn) => Tt(s[Kt]) - Tt(s[yn]) || (ee ? yn - Kt : Kt - yn)), $e.clear();
    for (const Kt of Be) {
      if (!rt(s[Kt])) break;
      for (let yn = s[Kt].from; yn < s[Kt].to; yn++) $e.add(yn);
    }
    let Wt = !1, qn = 0;
    const Yn = !St(T, lt);
    for (const Kt of Be) {
      const yn = s[Kt];
      if (!(!qe.size && l.has(yn.from) && l.has(yn.to - 1))) {
        if (!(Yn && rt(yn)) && H < 1 / 0 && (Wt = qn++ >= ab || performance.now() > H))
          break;
        for (let _s = yn.from; _s < yn.to && ke.length; _s++) {
          const ws = ke.pop();
          Se(ws, l.get(ws), !0);
        }
        yt(yn, rt(yn));
      }
    }
    for (const Kt of c) Kt.remove();
    for (i.push(...c.splice(0)); ke.length && !(Wt ||= performance.now() > H); ) {
      const Kt = ke.pop();
      Se(Kt, l.get(Kt));
    }
    Wt && (mt = requestAnimationFrame(() => le())), u.length && !D && (D = requestAnimationFrame(Le));
  }
  function yt(_, T) {
    for (const L of Wa(_, r, k, g))
      Et(L.index, L.x, _.top + L.dy, L.w, _.height - L.dy, T);
  }
  function le(_ = !1) {
    if (!K || He) return;
    const T = window.innerHeight, L = window.scrollY, H = L - n.offsetTop, X = performance.now();
    if (ct = { top: H, vh: T }, L !== de) {
      ee = L > 0 && L < de;
      const rt = Math.max(1, X - Ee);
      Re += (Math.abs(L - de) / rt - Re) * (1 - Math.exp(-rt / ib)), de = fe = L, Ee = X;
    } else X - Ee >= lo && (Re = 0);
    d?.paint({
      rows: s,
      items: r,
      width: k,
      look: g,
      top: H,
      upward: ee,
      vh: T,
      whole: O,
      between: (rt, Tt) => Tn(s, rt, Tt)
    }), xt(H, T), W(H, T);
    const ve = St(H, T), ke = ve ? Sc : ee ? ml : Mc, Be = ve ? Sc : ee ? Mc : ml, lt = Tn(s, H - T * ke, H + T * (1 + Be));
    if (lt) {
      if (L !== Ze && (Ze = L, Bt = ee ? Math.max(0, s[lt[0]].from - nb) : s[lt[0]].from), clearTimeout(Oe), !_ && Re >= oo && ve) {
        clearTimeout(Ue), Oe = setTimeout(le, lo);
        return;
      }
      Re && vt(lt, T), nt(lt, H, _), Ke(lt, T), Re || vt(lt, T), ut(ct);
    }
  }
  const be = /* @__PURE__ */ new Map();
  function Ke(_, T) {
    if (d || !a.readAhead || Re < oo) return;
    const L = ee ? -1 : 1, H = Math.min(Re * vb, T * hb), X = s[ee ? _[0] : _[1]];
    for (let ve = (ee ? _[0] : _[1]) + L; s[ve] && !(Math.abs(s[ve].top - X.top) > H); ve += L)
      for (let ke = s[ve].from; ke < s[ve].to; ke++) {
        const { s: Be } = r[ke];
        if (be.has(Be)) continue;
        const lt = new Image();
        lt.fetchPriority = "low", lt.src = Ur(Be), be.set(Be, lt);
      }
    for (const [ve, ke] of be) {
      if (be.size <= gb) break;
      ke.complete || ke.removeAttribute("src"), be.delete(ve);
    }
  }
  let Ve = -1;
  function ot(_) {
    const T = _ - _ % qr;
    return r.slice(T, T + qr).flatMap((L) => Os(g, L).map(({ s: H }) => H));
  }
  function vt(_, T) {
    if (d || !a.readAhead || g === "plain") return;
    const L = ee ? _[0] : _[1];
    if (L === Ve) return;
    Ve = L;
    const H = (rt) => {
      const [Tt, Wt] = Tn(s, ct.top - T * rt, ct.top + T * (1 + rt)) ?? _;
      return [Math.floor(s[Tt].from / qr), Math.ceil(s[Wt].to / qr)];
    }, [X, ve] = H(pb), ke = H(mb), Be = Math.floor(s[L].from / qr), lt = [];
    for (let rt = X; rt < ve; rt++) {
      const Tt = (rt - Be) * (ee ? -1 : 1);
      lt.push({ k: rt, away: Tt < 0 ? -Tt * 2 : Tt, close: rt >= ke[0] && rt < ke[1] });
    }
    lt.sort((rt, Tt) => rt.away - Tt.away), lt.length = Math.min(lt.length, bb), h.ahead(lt.map(({ k: rt, close: Tt }) => ({ list: ot(rt * qr), close: Tt })), Re > 0);
  }
  function St(_, T) {
    const L = d && Tn(s, _, _ + T);
    if (!L) return !1;
    const H = s[L[0]].from, X = s[L[1]].to;
    let ve = 0;
    for (let ke = H; ke < X; ke++) d.has(r[ke].s) || ve++;
    return ve <= (X - H) * 0.1;
  }
  function Mt(_ = J()) {
    return k <= 0 || !K ? !1 : O - (_ + window.innerHeight) < kc;
  }
  function pt() {
    return a.readAhead && K && k > 0 && !N && r.length < eb;
  }
  function dt() {
    pt() ? gt(!0) : d ? d.load() : _t();
  }
  function _t() {
    for (let _ = 0; _ < xc; _++) ga();
  }
  let ht = Promise.resolve();
  function gt(_ = !1) {
    return I || N || he || (I = !0, ht = et(_)), ht;
  }
  function qt(_) {
    typeof _.stacks == "number" ? (B = _.stacks, A = typeof _.total == "number" ? _.total : null, z = _.stacked ?? null) : typeof _.total == "number" && (B = _.total);
  }
  function Yt(_, T) {
    for (const L of _.photos) r.push(L);
    C = _.next, N = C === null, qt(_), q(N), d?.spoil(), le(), d?.load(), U({ loading: !T, count: r.length, exhausted: N, total: B, tiles: A, stacked: z });
  }
  async function Vt() {
    const _ = R, T = oe;
    let L = !1;
    U({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (_ !== R) return;
      const X = [];
      mo(X, H.photos, 0, k, H.next === null, g, T.order, T.beside, M);
      const ve = X.findIndex((Be) => Be.top > window.innerHeight - n.offsetTop), ke = H.photos.slice(0, X[ve < 0 ? X.length - 1 : ve]?.to ?? 0);
      if (await ye(ke, T.pictures), _ !== R) return;
      De(T.order, T.beside), Yt(H, !1);
    } catch (H) {
      if (L = !0, _ !== R) return;
      De(T.order, T.beside), U({ error: String(H) });
    } finally {
      _ === R && (I = !1, U({ loading: !1, count: r.length, exhausted: N, total: B, tiles: A, stacked: z }), !L && !N && Mt() ? gt() : L || dt());
    }
  }
  function ye(_, T) {
    const L = _.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const X = new Image();
      return T.push(X), X.fetchPriority = "high", X.src = Ur(H), X.decode().catch(() => {
      });
    });
    return d || L.push(h.ready(_.flatMap((H) => Os(g, H).map(({ s: X }) => X)))), Promise.race([Promise.all(L), new Promise((H) => setTimeout(H, tb))]);
  }
  function De(_, T) {
    oe = null, Za(), m = _, b = T;
    for (const [L, H] of Array.from(l)) Se(L, H);
    h.ahead([]), Ve = -1, r.length = 0, s.length = 0, Ie(), u.length = 0, v = 0, O = 0, $t = ma = null, C = null, B = null, A = null, z = null, N = !1, n.style.height = "0px", d?.spoil(), fe = 0, K && window.scrollTo(0, 0);
  }
  async function et(_) {
    const T = R;
    let L = !1;
    U({ loading: !_, count: r.length, exhausted: N, total: B, tiles: A, stacked: z });
    try {
      do {
        const H = await a.fetchPage(C);
        if (T !== R) return;
        Yt(H, _);
      } while (!N && Mt());
    } catch (H) {
      L = !0, T === R && U({ error: String(H) });
    } finally {
      T === R && (I = !1, U({ loading: !1, count: r.length, exhausted: N, total: B, tiles: A, stacked: z }), L || dt());
    }
  }
  const At = /* @__PURE__ */ new Set();
  let Ut = 0, Bt = 0;
  function rn(_) {
    for (let T = 0; T < r.length; T++) {
      Bt >= r.length && (Bt = 0);
      const L = _(r[Bt]);
      if (L) return L;
      Bt++;
    }
    return null;
  }
  const Nn = () => rn(({ s: _ }) => At.has(_) || d?.has(_) ? null : _);
  function ha(_) {
    const T = /* @__PURE__ */ new Set(), L = ({ s: ve }) => !T.has(ve) && !d.asked(ve), H = (ve) => L(ve) ? ve.s : null, X = (ve) => Os(g, ve).find(L)?.s;
    for (const ve of [H, X])
      for (let ke; T.size < _ && (ke = rn(ve)); ) T.add(ke);
    return [...T];
  }
  async function ga() {
    if (!a.readAhead || a.sparing || Ut >= xc) return;
    Ut++;
    let _ = 0;
    for (let T; K && !I && _ < 3 && (T = Nn()) !== null; ) {
      At.add(T);
      try {
        await (await fetch(Ur(T), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, At.delete(T), await new Promise((L) => setTimeout(L, 1e3));
      }
    }
    Ut--;
  }
  let Gn = 0;
  function En() {
    K && (fe = window.scrollY, !Gn && (Gn = requestAnimationFrame(() => {
      Gn = 0;
      const _ = J();
      le(), Qt && er(), Mt(_) && gt();
    })));
  }
  let $t = null;
  function Vn() {
    const _ = Tn(s, J(), J() + window.innerHeight), T = [];
    if (_)
      for (const L of s.slice(_[0], _[1] + 1))
        for (let H = L.from; H < L.to; H++)
          T.push({ id: r[H].id, at: H, offset: L.top - J() });
    return T;
  }
  function ra() {
    if ($t?.y === window.scrollY) return [$t.anchor];
    const _ = Vn(), T = _.filter((L) => L.offset >= n.offsetTop);
    return T.length ? T : _;
  }
  function pa(_, T = null) {
    Za(), ma = tt = null;
    const L = T ?? Vn(), H = !d && !_ && g === x;
    x = g;
    for (const [Be, lt] of Array.from(l))
      H && !lt.classList.contains("backed") ? qe.add(Be) : Se(Be, lt);
    s.length = 0, Ie(), u.length = 0, v = 0, O = 0, d?.spoil();
    const X = L.find((Be) => Be.offset >= n.offsetTop) ?? L[0];
    let ve = $t && $t.y === window.scrollY ? $t.anchor : X;
    if (_) {
      _();
      const Be = new Map(r.flatMap((rt, Tt) => (rt.m ?? [rt]).map((Wt) => [Wt.id, Tt]))), lt = L.filter((rt) => Be.has(rt.id)).map((rt) => ({ ...rt, at: Be.get(rt.id), by: Math.abs(Be.get(rt.id) - rt.at) }));
      ve = lt.reduce((rt, Tt) => Tt.by < rt.by ? Tt : rt, lt[0]);
    }
    q(N);
    const ke = ve && s.find((Be) => Be.to > ve.at);
    ke && window.scrollY > 0 ? (window.scrollTo(0, ke.top + n.offsetTop - ve.offset), $t = { anchor: ve, y: window.scrollY }) : $t = null, le(!0);
    for (const Be of qe) Se(Be, l.get(Be));
    a.laid?.(), Mt() && gt();
  }
  let He = null, ma = null;
  const ba = () => K && d !== null && St(J(), window.innerHeight);
  function sa(_, T) {
    const L = _.rows.find((H) => H.to > T.at) ?? _.rows[_.rows.length - 1];
    return _.middle = T.at < 0 ? 0 : L.top + L.height / 2, _;
  }
  function Oa(_) {
    const T = -Pr(_), L = Tn(_.rows, T, T + window.innerHeight) ?? [0, 0], { from: H } = _.rows[L[0]], { to: X } = _.rows[L[1]];
    return (ve) => Z0(ur(ve).rows, H, X);
  }
  function ur(_) {
    let T = He.views.get(_);
    if (T) return T;
    T = _ === He.began ? { rows: s, packed: v } : { rows: [] }, T.packed ??= mo(T.rows, r, 0, k, N, g, m, b, _);
    const L = T.rows[T.rows.length - 1];
    return Object.assign(T, { size: _, items: r, width: k, look: g, whole: L.top + L.height + gn }), He.views.set(_, sa(T, He.anchor)), T;
  }
  function Rr() {
    const _ = window.scrollY;
    if (!He && ma?.y === _) return ma.anchor;
    if (_ <= 0) return { at: -1, y: n.offsetTop };
    const T = (n.offsetTop + window.innerHeight) / 2, [L] = Tn(s, J() + T, J() + T), H = (ve) => Math.abs(ve.x + ve.w / 2 - k / 2), { index: X } = Wa(s[L], r, k, g).reduce((ve, ke) => H(ke) < H(ve) ? ke : ve);
    return { at: X, y: s[L].top + s[L].height / 2 - J() };
  }
  function Vs(_) {
    const T = performance.now();
    if (!He) {
      const L = Rr(), H = n.offsetTop;
      He = {
        began: M,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: L,
        size: M,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: T,
        head: H,
        foot: document.documentElement.scrollHeight - H - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(cs)
      }, He.a = ur(M), clearTimeout(Oe), clearTimeout(Ue), cancelAnimationFrame(mt);
    }
    He.dragged = T - He.since < Tc, He.since = T, S = _, M = Xr(_);
  }
  const Pr = (_) => X0({
    middle: _.middle,
    y: He.anchor.y,
    whole: _.whole,
    head: He.head,
    foot: N ? He.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Wo(_) {
    const T = He.dragged && _ - He.since < Tc;
    let L = T ? S : M;
    if (He.b && !T) {
      const { a: { size: H }, b: { size: X } } = He;
      if (L > Math.min(H, X) && L < Math.max(H, X)) {
        const ve = Oa(He.a);
        L = wc(ve(M), ve(H), ve(X)) < 0.5 ? H : X;
      }
    }
    for (Object.assign(He, G0(He, L, Math.min(40, _ - He.then), T), { then: _ }); ; ) {
      if (!He.b) {
        const { size: X, a: ve } = He;
        if (X === ve.size) return 0;
        const ke = X > ve.size ? Math.max(X, L) : Math.min(X, L), Be = _c(ve.size, ke, T ? Oa(ve) : null);
        if (Be === null) return 0;
        He.b = ur(Be);
      }
      const H = wc(He.size, He.a.size, He.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (He.a = He.b), He.b = null;
    }
  }
  function cs() {
    const _ = performance.now(), T = window.innerHeight, L = window.scrollY;
    if (Math.abs(L - He.y) > T) {
      He.anchor = Rr();
      for (const Tt of He.views.values()) sa(Tt, He.anchor);
      He.near = He.ahead = null;
    } else L !== He.y && (He.anchor = { ...He.anchor, y: He.anchor.y - (L - He.y) });
    He.y = L;
    const H = Wo(_), { a: X } = He, ve = He.b ?? X, ke = [X, ve].map(Pr), Be = (Tt) => Tt?.a === X && Tt.b === ve && Tt.spans.every(([Wt, qn], Yn) => -ke[Yn] >= Wt && T - ke[Yn] <= qn);
    Be(He.near) ? He.b && Js(T) : (He.near = Be(He.ahead) ? He.ahead : Ja(X, ve, T), He.ahead = null, Xs(He.near, T), Ko());
    const { near: lt } = He, rt = L - He.head;
    n.classList.add("zooming"), d.glide(lt, ke.map((Tt, Wt) => Tt + lt.down[Wt]), H, { width: k, top: rt, vh: T }), Go(ke, H, rt), !He.b && He.size === M && _ - He.since > ub ? Qa() : He.frame = requestAnimationFrame(cs);
  }
  function Ja(_, T, L) {
    const H = L * 0.4, X = [_, T].map(Pr).map((Be) => [-Be - H, L - Be + H]), ve = J0(_, T, X[0], X[1]), ke = us(T, 1, ve);
    return _ !== T && ke.push(...us(_, 0, ve)), { a: _, b: T, near: ve, items: r, look: g, down: X.map(([Be]) => Be), spans: X, signs: ke };
  }
  function Xs(_, T) {
    const [{ down: L }, H] = [_, T / 2 + T * 0.4], X = [];
    for (const { index: ve, a: ke, b: Be } of _.near)
      ql(Math.max(ke.w, ke.h, Be.w, Be.h) * devicePixelRatio) && X.push({ s: r[ve].s, away: Math.abs(Be.y + Be.h / 2 - L[1] - H) });
    tt = null, d.want(X.sort((ve, ke) => ve.away - ke.away).map(({ s: ve }) => ve));
  }
  function Js(_) {
    if (He.ahead) return;
    const { a: T, b: L } = He, H = L.size > T.size ? 1 / 0 : 0;
    let X = !1;
    const ve = Oa(L), ke = _c(L.size, H, (Be) => He.views.has(Be) ? ve(Be) : X ? H : (X = !0, ve(Be)));
    ke !== null && !X && (He.ahead = Ja(L, ur(ke), _));
  }
  function Ko() {
    for (const { el: _ } of He.signs) _.remove();
    He.signs = He.near.signs, n.append(...He.signs.map(({ el: _ }) => _));
  }
  function us(_, T, L) {
    const H = /* @__PURE__ */ new Map();
    for (const lt of L)
      (T ? lt.only >= 0 : lt.only < 0) && H.set(lt.index, lt);
    const X = [];
    if (!H.size) return X;
    const ve = Math.max(...H.keys()), ke = Math.min(...H.keys()), Be = _.rows.filter((lt) => lt.to > ke && lt.from <= ve);
    for (const lt of Be.flatMap((rt) => il(rt, r, k, g))) {
      const rt = H.get(lt.at);
      if (!rt) continue;
      const Tt = a.makeHead();
      Tt.classList.add("adrift"), pe(Tt, lt);
      const Wt = T ? rt.b : rt.a;
      X.push({ el: Tt, box: rt, right: lt.x - Wt.x, down: lt.top - Wt.top });
    }
    return X;
  }
  function Go(_, T, L) {
    for (const { el: H, box: X, right: ve, down: ke } of He.signs) {
      const Be = X.a.top + _[0], lt = X.a.x + (X.b.x - X.a.x) * T + ve, rt = Be + (X.b.top + _[1] - Be) * T + ke + L;
      H.style.transform = "translate(" + lt.toFixed(2) + "px," + rt.toFixed(2) + "px)", X.only && (H.style.opacity = V0(X.only, T).toFixed(3));
    }
  }
  function Za() {
    if (He) {
      cancelAnimationFrame(He.frame);
      for (const { el: _ } of He.signs) _.remove();
      He = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Qa() {
    const { a: _, anchor: T } = He, L = Math.round(He.head - Pr(_));
    if (Za(), _.rows !== s) {
      for (const [H, X] of Array.from(l)) Se(H, X);
      Ie(), u.length = 0, s.length = 0;
      for (const H of _.rows) {
        s.push(H);
        for (const X of il(H, r, k, g)) o.push(X);
      }
      v = _.packed, O = _.whole, q(N);
    }
    if ($t = null, !K) {
      fe = L;
      return;
    }
    window.scrollY !== L && window.scrollTo(0, L), de = fe = window.scrollY, Ee = performance.now(), Re = 0, ma = { anchor: T, y: window.scrollY }, le(), a.laid?.(), Mt() && gt();
  }
  function Ca() {
    He && (He.a = ur(M), Qa());
  }
  async function Vo() {
    const _ = ++R;
    I = !0, U({ loading: !0 });
    const T = () => {
      if (!a.readAhead) return r.length;
      const Be = Tn(s, J(), J() + window.innerHeight * (1 + ml));
      return Be ? s[Be[1]].to : 0;
    }, L = [], H = /* @__PURE__ */ new Map(), X = () => {
      if (!he || window.scrollY <= 0) return L.length >= T();
      const Be = ra(), lt = Be.filter((rt) => H.has(rt.id)).map((rt) => H.get(rt.id));
      return lt.length * 2 > Be.length && L.length >= Math.max(...lt) + 2 * Vn().length;
    };
    let ve = null, ke = !1;
    try {
      do {
        const lt = await a.fetchPage(ve);
        if (_ !== R) return;
        for (const rt of lt.photos) {
          if (he) for (const Tt of rt.m ?? [rt]) H.set(Tt.id, L.length);
          L.push(rt);
        }
        ve = lt.next, qt(lt);
      } while (ve !== null && !X());
      const Be = he ? ra() : null;
      he = !1, I = !1, C = ve, N = ve === null, pa(() => {
        r.length = 0;
        for (const lt of L) r.push(lt);
      }, Be);
    } catch (Be) {
      ke = !0, _ === R && U({ error: String(Be) });
    } finally {
      _ === R && (ke && (I = !1), U({ loading: !1, count: r.length, exhausted: N, total: B, tiles: A, stacked: z }), ke || dt());
    }
  }
  function Zs() {
    if (!K) return;
    const _ = n.clientWidth;
    _ === k || _ <= 0 || (k = _, pa());
  }
  let Qs = !1, Qt = null, $a = 0, Hn = null, zr = !1;
  function dr(_, T) {
    const L = n.getBoundingClientRect();
    return { x: _ - L.left, y: T - L.top };
  }
  function ds(_) {
    Hn || (Hn = document.createElement("div"), Hn.className = "marquee", n.appendChild(Hn)), Hn.hidden = !1, Hn.style.width = _.right - _.left + "px", Hn.style.height = _.bottom - _.top + "px", Hn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function er() {
    if (!Qt) return;
    const { x: _, y: T } = dr(Qt.cx, Qt.cy);
    if (!Qt.live) {
      if (Math.abs(_ - Qt.ax) < Ec && Math.abs(T - Qt.ay) < Ec) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const L = {
      left: Math.min(Qt.ax, _),
      right: Math.max(Qt.ax, _),
      top: Math.min(Qt.ay, T),
      bottom: Math.max(Qt.ay, T)
    };
    ds(L), a.sweepMove(cl(s, r, k, L, g).map((H) => r[H]));
  }
  function fr(_) {
    if (Ca(), zr = !1, !Qs || _.button !== 0 || _.shiftKey) return;
    const { x: T, y: L } = dr(_.clientX, _.clientY), X = cl(s, r, k, { left: T, top: L, right: T, bottom: L }, g);
    Qt = {
      ax: T,
      ay: L,
      cx: _.clientX,
      cy: _.clientY,
      index: X.length ? X[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Or), window.addEventListener("pointerup", _a), window.addEventListener("pointercancel", _a);
  }
  function Or(_) {
    Qt && (Qt.cx = _.clientX, Qt.cy = _.clientY, !$a && ($a = requestAnimationFrame(() => {
      $a = 0, er();
    })));
  }
  function _a(_) {
    if (!Qt) return;
    window.removeEventListener("pointermove", Or), window.removeEventListener("pointerup", _a), window.removeEventListener("pointercancel", _a), cancelAnimationFrame($a), $a = 0, Qt.cx = _.clientX, Qt.cy = _.clientY, er();
    const T = Qt.live;
    Qt = null, Hn && (Hn.hidden = !0), T && (zr = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", fr);
  function fs(_) {
    const T = _.target.closest(".tile");
    if (T || !d) return T;
    const { x: L, y: H } = dr(_.clientX, _.clientY), [X] = cl(s, r, k, { left: L, top: H, right: L, bottom: H }, g);
    return X === void 0 ? null : (le(!0), l.get(X) ?? null);
  }
  function Cr(_) {
    if (zr) {
      zr = !1;
      return;
    }
    const T = _.target.closest(".day");
    if (T) {
      a.head(o[Number(T.dataset.head)], _);
      return;
    }
    const L = fs(_);
    if (!L || !n.contains(L)) return;
    const H = Number(L.dataset.index), X = r[H];
    X && a.activate && a.activate(X, _, L, H);
  }
  n.addEventListener("click", Cr);
  let vs = null;
  const Xo = matchMedia("(prefers-reduced-motion: reduce)");
  function Lr(_) {
    const T = ln.get(_.target.closest(".tile"));
    for (const H of T?.cards ?? []) H.classList.remove("prompt");
    const L = _.type === "pointerover" && _.pointerType === "mouse" && !Xo.matches ? T?.deck : null;
    L !== vs && (vs?.open(!1), L?.open(!0), vs = L);
  }
  n.addEventListener("pointerover", Lr), n.addEventListener("pointerleave", Lr);
  const hs = new MutationObserver(h.redraw);
  hs.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function gs(_) {
    const T = a.menu && fs(_);
    if (!T) return;
    const L = Number(T.dataset.index);
    r[L] && a.menu(r[L], _, T, L);
  }
  n.addEventListener("contextmenu", gs), window.addEventListener("scroll", En, { passive: !0 });
  let ps = 0;
  const $s = new ResizeObserver(() => {
    clearTimeout(ps), ps = setTimeout(Zs, 100);
  });
  $s.observe(n);
  const ms = new IntersectionObserver(
    (_) => {
      K && _.some((T) => T.isIntersecting) && gt();
    },
    { rootMargin: "0px 0px " + kc + "px 0px" }
  );
  ms.observe(t);
  let Jo = 3, Nr = 0;
  function bs() {
    !a.readAhead || a.sparing || Jo-- <= 0 || (tt = null, d = I0(n, {
      next: (_) => K ? ha(_) : [],
      colour: se,
      arrived: () => {
        d.freshen() && le();
      },
      idle: _t,
      lost: () => {
        d = null, Za(), pa(), dt(), Nr = setTimeout(() => {
          bs(), dt();
        }, sb);
      }
    }));
  }
  return k = n.clientWidth, gt(), bs(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, T = !1) {
      R++, he = !1;
      for (const L of oe?.pictures ?? []) L.complete || L.removeAttribute("src");
      if (a.readAhead && r.length) {
        oe = { order: _, beside: T, pictures: [] }, I = !0, ht = Vt();
        return;
      }
      I = !1, De(_, T), le(), gt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const T = typeof _ == "number" ? _ : null;
      T !== B && (B = T, te(), U({ total: B }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, T] of at) a.fillHead(T, o[_], We(o[_].at));
      if (a.fill)
        for (const [_, T] of l)
          a.fill(T, r[_]), Z(T);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, T = S, L = m, H = b) {
      oe && (Object.assign(oe, { order: L, beside: H }), [L, H] = [m, b]);
      const X = _ === g && L === m && H === b;
      if (!(X && T === S)) {
        if (X && (He || ba())) {
          Vs(T);
          return;
        }
        g = _, S = T, M = Xr(T), m = L, b = H, k = n.clientWidth, pa(), dt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== K && (K = _, Ca(), clearTimeout(Ue), _ && (window.scrollTo(0, fe), Zs(), le(!0), re ? this.refresh() : Mt() ? gt() : dt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return re = !K, re ? Promise.resolve() : (oe ? this.reset(oe.order, oe.beside) : ht = Vo(), ht);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return he = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: r[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const T = (H) => H.id === _ || H.m?.some((X) => X.id === _);
      let L = 0;
      for (; ; ) {
        for (; L < r.length; L++) if (T(r[L])) return L;
        if (N) return -1;
        const H = r.length;
        if (await gt(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      He && (Ca(), le(!0));
      const T = l.get(_);
      T && (T.classList.add("found"), setTimeout(() => T.classList.remove("found"), cb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (Ca(); _ >= v && !N; ) {
        const X = v;
        if (await gt(), v === X) break;
      }
      const T = s.find((X) => X.to > _);
      if (!T) return null;
      const L = Math.max(0, (window.innerHeight - T.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + T.top - L)), le(!0);
      const H = l.get(_);
      return H ? { item: r[_], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Ca,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      Qs = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const T = R, L = qa(r, _, m);
      let H = _;
      for (; H > 0 && qa(r, H - 1, m) === L; ) H--;
      for (; ; ) {
        const X = We(H), ve = r.length;
        if (N || H + X.length < ve - vi) return { from: H, day: L, items: X };
        if (await gt(), T !== R || r.length === ve) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, T) {
      return r.slice(Math.min(_, T), Math.max(_, T) + 1);
    },
    destroy() {
      R++, K = !1, n.removeEventListener("click", Cr), n.removeEventListener("pointerover", Lr), n.removeEventListener("pointerleave", Lr), hs.disconnect(), h.destroy(), n.removeEventListener("contextmenu", gs), clearTimeout(Ue), n.removeEventListener("pointerdown", fr), window.removeEventListener("pointermove", Or), window.removeEventListener("pointerup", _a), window.removeEventListener("pointercancel", _a), window.removeEventListener("scroll", En), $s.disconnect(), ms.disconnect(), clearTimeout(ps), clearTimeout(Oe), clearTimeout(Nr), cancelAnimationFrame(mt), cancelAnimationFrame(D), Za(), d?.destroy(), cancelAnimationFrame($a), Hn?.remove();
    }
  };
}
var xb = /* @__PURE__ */ E('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function zc(n, t) {
  Ot(t, !0);
  let a = ae(t, "key", 3, ""), r = ae(t, "grouped", 3, ""), s = ae(t, "total", 3, null), o = ae(t, "triage", 3, !1), l = ae(t, "look", 3, "plain"), i = ae(t, "tall", 3, is), c = ae(t, "active", 3, !0), u = ae(t, "dated", 3, null), d = ae(t, "dates", 3, "above"), h = ae(t, "excludedDirs", 19, () => []), v = ae(t, "selecting", 3, !1), g = ae(t, "selectedKeys", 19, () => []), x = ae(t, "onActivate", 3, () => {
  }), m = ae(t, "onMenu", 3, null), b = ae(t, "onDay", 3, () => {
  }), S = ae(t, "onOverride", 3, async () => null), M = ae(t, "onExcludeFolder", 3, () => {
  }), O = ae(t, "onState", 3, () => {
  }), C = ae(t, "onSweepStart", 3, () => {
  }), B = ae(t, "onSweepMove", 3, () => {
  }), A = ae(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(null), k = null, R = "", D = "";
  const U = /* @__PURE__ */ Y(() => new Set(g())), K = { null: "exclude", exclude: "include", include: "clear" };
  function fe(W) {
    const pe = W.toLowerCase().startsWith(as.toLowerCase()) ? W.slice(as.length + 1) : W;
    return pe.length > 64 ? "…" + pe.slice(-64) : pe;
  }
  function ee(W) {
    const pe = document.createElement("div");
    pe.className = "tile-path", W.appendChild(pe);
    const Ie = document.createElement("button");
    Ie.className = "chip", Ie.type = "button", W.appendChild(Ie);
    const We = document.createElement("button");
    We.className = "dirchip", We.type = "button", We.textContent = "Exclude folder", W.appendChild(We);
  }
  function re(W, pe) {
    const Ie = W.querySelector(".tile-path");
    Ie && (Ie.textContent = pe.p ? fe(pe.p) : "");
    const We = W.querySelector(".dirchip");
    if (We) {
      const qe = Wu(pe.p ?? ""), $e = qe !== "" && di(h(), qe);
      We.hidden = qe === "", We.disabled = $e, We.dataset.state = $e ? "exclude" : "none", We.title = $e ? `Already excluded: ${qe}` : `Exclude everything in ${qe}, subfolders too`;
    }
    const Ze = W.querySelector(".chip");
    Ze && (Ze.dataset.state = pe.o || "none", Ze.textContent = pe.o === "exclude" ? "Excluded" : pe.o === "include" ? "Kept" : "Exclude this file", Ze.title = pe.o === "exclude" ? "You excluded this file. Click to keep it" : pe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), he = /* @__PURE__ */ Y(() => d() === "beside"), q = i0();
  let Q = !0, te = !1;
  function J() {
    if (Q && e(z).clientWidth > 0) {
      const W = Xr(i());
      q.update(k.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), te, e(oe), e(he), W), Q = !1;
    }
    return q;
  }
  const _e = (W) => c() ? J().dayAt(W) : void 0;
  let Se = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function me() {
    Q = !0, e(oe) && requestIdleCallback(() => {
      e(z) && e(oe) && w(Se, J() && te ? q.months() : []);
    });
  }
  let xe = null;
  function Te(W) {
    const pe = W.target.closest(".tile");
    if (!pe || W.ctrlKey || W.altKey || W.metaKey) return;
    const Ie = Number(pe.dataset.index);
    if (W.key === "Tab" && W.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (W.key === "Enter" || W.key === " " && v()) {
      W.preventDefault(), W.repeat || x()(k.at(Ie).item, pe, Ie, W.shiftKey);
      return;
    }
    const We = J().step(Ie, W.key, window.innerHeight - e(z).offsetTop, xe);
    We && (W.preventDefault(), xe = We.goal, We.at !== Ie && Fe(We.at));
  }
  async function Fe(W) {
    ge(W), k.at(W).tile || await k.walkTo(W), k.focus(W);
  }
  function ge(W) {
    const { top: pe, height: Ie, lead: We } = q.rowOf(W), Ze = pe - We, qe = Ie + We, $e = v() ? 78 : 14, mt = Ze + qe + e(z).offsetTop + $e - window.innerHeight;
    window.scrollY > Ze ? window.scrollTo(0, Ze) : window.scrollY < mt && window.scrollTo(0, mt);
  }
  function ze() {
    k.finishZoom();
    const W = J().firstBelow(window.scrollY);
    W >= 0 && Fe(W);
  }
  function ne(W) {
    const pe = W.target.closest(".tile"), Ie = pe && k.at(Number(pe.dataset.index)).item;
    if (!Ie) return;
    const We = Ie.d ? Ua(Ie.d) : "No date";
    pe.setAttribute("role", "button"), pe.setAttribute("aria-label", Ie.n > 1 ? `${We}, stack of ${Ie.n}` : We);
  }
  function we() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", ze), e(z).addEventListener("keydown", Te), e(z).addEventListener("pointerdown", () => xe = null), e(z).addEventListener("focusin", ne);
  }
  function Ge(W) {
    const pe = document.createElement("span");
    pe.className = "tick", W.appendChild(pe);
  }
  function st(W, pe) {
    W.dataset.selected = e(U).has(Oo(pe)) ? "on" : "off";
  }
  function Me() {
    const W = document.createElement("div");
    W.className = "day", W.setAttribute("role", "heading"), W.setAttribute("aria-level", "2");
    const pe = document.createElement("button");
    pe.type = "button", pe.className = "day-name", pe.tabIndex = -1;
    const Ie = document.createElement("button");
    return Ie.type = "button", Ie.className = "day-all", Ie.tabIndex = -1, W.append(pe, Ie), W;
  }
  function Ae(W, pe, Ie, We) {
    const Ze = kv(pe, Ie);
    W.replaceChildren(...["date", "weekday", "month", "year"].map((qe) => {
      const $e = document.createElement("span");
      return $e.className = qe, $e.textContent = Ze[qe], $e;
    })), W.classList.toggle("first", Ie), W.classList.toggle("leads", We);
  }
  function Je(W, { day: pe, month: Ie, w: We, beside: Ze, leads: qe }, $e) {
    W.classList.toggle("beside", Ze === !0);
    const [mt, Oe] = W.children;
    Ze ? Ae(mt, pe, Ie, qe) : mt.replaceChildren(...xv(pe, Ie, We).flatMap(([be, Ke], Ve) => {
      const ot = document.createElement("strong");
      return ot.textContent = be, [Ve ? " · " : "", ot, Ke && " " + Ke];
    }));
    const nt = pe ? Ua(pe) : "No date";
    mt.title = v() || !pe ? "" : `See only ${nt}`;
    const yt = v() ? $e.filter((be) => e(U).has(Oo(be))).length : 0, le = yt ? yt === $e.length ? "all" : "some" : "none";
    Oe.dataset.state = le, Oe.title = le === "all" ? "Deselect the whole day" : "Select the whole day", Oe.setAttribute("aria-label", `Select the whole day, ${nt}`), Oe.setAttribute("aria-pressed", le === "some" ? "mixed" : String(le === "all"));
  }
  dn(() => (k = kb(e(z), e(N), {
    fetchPage: (W) => t.fetchPage(W),
    thumbHash: ii,
    average: vh,
    readAhead: !o(),
    sparing: hn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ee : Ge,
    fill: o() ? re : st,
    look: fn(() => l()),
    tall: fn(() => i()),
    order: fn(() => e(oe)),
    beside: fn(() => e(he)),
    makeHead: Me,
    fillHead: Je,
    head: ({ day: W, at: pe }, Ie) => {
      Ie.target.closest(".day-all, .day-name") && b()(W, pe);
    },
    laid: me,
    menu: m() ? (W, pe, Ie, We) => {
      pe.preventDefault(), m()(W, Ie, We, pe.clientX, pe.clientY);
    } : null,
    onState: (W) => {
      te = W.exhausted ?? te, me(), O()(W);
    },
    sweepStart: (W, pe) => C()(W, pe),
    sweepMove: (W) => B()(W),
    sweepEnd: () => A()(),
    activate: async (W, pe, Ie, We) => {
      if (pe.target.closest(".dirchip")) {
        M()(W);
        return;
      }
      if (!pe.target.closest(".chip")) {
        x()(W, Ie, We, pe.shiftKey);
        return;
      }
      const Ze = K[W.o ?? "null"];
      W.o = await S()(W, Ze), re(Ie, W);
    }
  }), R = a(), D = r(), k.setSweeping(v()), k.setActive(c()), o() || we(), () => k?.destroy())), Pt(() => {
    k?.setSweeping(v());
  }), Pt(() => {
    const W = a(), pe = r(), Ie = s(), We = c(), Ze = l(), qe = i(), $e = e(oe), mt = e(he);
    k && (k.setActive(We), We && (Q = !0, W !== R ? (R = W, w(Se, []), k.setLook(Ze, qe), k.reset($e, mt)) : (k.setLook(Ze, qe, $e, mt), pe !== D && k.regroup()), D = pe, Ie !== null && k.setTotal(Ie)));
  });
  function Ye() {
    k?.finishZoom();
  }
  function tt(W) {
    return k?.walkTo(W);
  }
  function it() {
    return k?.refresh();
  }
  function xt(W) {
    return k?.at(W);
  }
  function Ne(W) {
    k?.focus(W);
  }
  async function Ue(W) {
    return await k?.indexOf(W) ?? -1;
  }
  function ue(W) {
    k?.flash(W);
  }
  function de(W, pe) {
    return k?.itemsBetween(W, pe) ?? [];
  }
  async function Ee(W) {
    return await k?.dayAround(W) ?? { from: W, day: null, items: [] };
  }
  let Re = "";
  Pt(() => {
    const W = h().join(`
`);
    !k || W === Re || (Re = W, k.refill());
  });
  let ct = null, ut = !1;
  Pt(() => {
    const W = g(), pe = v();
    !k || W === ct && pe === ut || (ct = W, ut = pe, k.refill());
  });
  var Et = {
    finishZoom: Ye,
    walkTo: tt,
    refresh: it,
    tileAt: xt,
    focusTile: Ne,
    indexOf: Ue,
    flash: ue,
    itemsBetween: de,
    dayAround: Ee
  }, Z = xb();
  zt("resize", sn, () => Q = !0);
  var se = Qe(Z);
  {
    var Pe = (W) => {
      {
        let pe = /* @__PURE__ */ Y(() => !c());
        h0(W, {
          dayAt: _e,
          get months() {
            return e(Se);
          },
          get hidden() {
            return e(pe);
          }
        });
      }
    };
    G(se, (W) => {
      e(oe) && W(Pe);
    });
  }
  var Le = p(se, 2);
  Rn(Le, (W) => w(I, W), () => e(I));
  var at = p(Le, 2);
  let ft;
  var je = f(at);
  return Rn(je, (W) => w(N, W), () => e(N)), Rn(at, (W) => w(z, W), () => e(z)), F(() => {
    ce(Le, "hidden", !c()), ft = Xe(at, 1, "canvas", null, ft, { selecting: v() }), ce(at, "hidden", !c());
  }), y(n, Z), Ct(Et);
}
const dd = "photos.stack", Oc = { on: !0, level: null };
function Sb(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...Oc };
  }
  return t === null || typeof t != "object" ? { ...Oc } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Mb() {
  return Sb(localStorage.getItem(dd));
}
function Cc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(dd, JSON.stringify(a)), a;
}
function Eb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function bl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Tb = /* @__PURE__ */ E('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Ab = /* @__PURE__ */ E('<th class="num svelte-1v3p82v"> </th>'), Rb = /* @__PURE__ */ Bn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Pb = /* @__PURE__ */ E('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), zb = /* @__PURE__ */ Bn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Ob = /* @__PURE__ */ E('<button type="button" class="pick svelte-1v3p82v"> </button>'), Cb = /* @__PURE__ */ E('<td class="num svelte-1v3p82v"> </td>'), Lb = /* @__PURE__ */ E('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Nb = /* @__PURE__ */ E('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Ib(n, t) {
  Ot(t, !0);
  let a = ae(t, "rows", 19, () => []), r = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), o = ae(t, "picked", 3, null), l = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function c(x) {
    const m = t.screen.id === 0 && r().find((b) => b.predicate === x.key)?.term;
    return m ? Ro(m) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : Ku(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Fn(), v = Qe(h);
  {
    var g = (x) => {
      var m = Nb(), b = f(m), S = f(b), M = f(S);
      {
        var O = (I) => {
          var k = Tb();
          y(I, k);
        };
        G(M, (I) => {
          e(i) && I(O);
        });
      }
      var C = p(M), B = f(C), A = p(C, 3);
      {
        var z = (I) => {
          var k = Ab(), R = f(k);
          F(() => j(R, t.screen.heading[1])), y(I, k);
        };
        G(A, (I) => {
          t.screen.heading[1] && I(z);
        });
      }
      var N = p(b);
      kt(N, 21, a, ia, (I, k, R) => {
        const D = /* @__PURE__ */ Y(() => e(u).get(e(k).key));
        var U = Lb();
        let K;
        var fe = f(U);
        {
          var ee = (ge) => {
            const ze = /* @__PURE__ */ Y(() => l().has(e(k).key));
            var ne = Pb(), we = f(ne);
            let Ge;
            var st = f(we);
            {
              var Me = (Ae) => {
                var Je = Rb();
                y(Ae, Je);
              };
              G(st, (Ae) => {
                e(ze) && Ae(Me);
              });
            }
            F(
              (Ae) => {
                Ge = Xe(we, 1, "check svelte-1v3p82v", null, Ge, { on: e(ze) }), ce(we, "aria-checked", e(ze)), ce(we, "aria-label", `Tick ${Ae ?? ""}`);
              },
              [() => c(e(k))]
            ), V("click", we, (Ae) => {
              Ae.stopPropagation(), t.oncheck(e(k), R, Ae.shiftKey);
            }), y(ge, ne);
          };
          G(fe, (ge) => {
            e(i) && ge(ee);
          });
        }
        var re = p(fe), oe = f(re), he = f(oe);
        {
          var q = (ge) => {
            var ze = zb(), ne = f(ze);
            F(() => {
              ce(ze, "aria-label", d[e(D)]), ce(ne, "d", e(D) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ge, ze);
          };
          G(he, (ge) => {
            e(D) && ge(q);
          });
        }
        var Q = p(oe, 2);
        {
          var te = (ge) => {
            var ze = Ob(), ne = f(ze);
            F(
              (we) => {
                ce(ze, "aria-pressed", o() === e(k).key), j(ne, we);
              },
              [() => c(e(k))]
            ), y(ge, ze);
          }, J = (ge) => {
            var ze = an();
            F((ne) => j(ze, ne), [() => c(e(k))]), y(ge, ze);
          };
          G(Q, (ge) => {
            t.screen.sheet !== !1 ? ge(te) : ge(J, -1);
          });
        }
        var _e = p(re), Se = f(_e), me = p(_e), xe = f(me), Te = p(me);
        {
          var Fe = (ge) => {
            var ze = Cb(), ne = f(ze);
            F(() => j(ne, e(k).detail ?? "")), y(ge, ze);
          };
          G(Te, (ge) => {
            t.screen.heading[1] && ge(Fe);
          });
        }
        F(
          (ge, ze) => {
            K = Xe(U, 1, "svelte-1v3p82v", null, K, {
              picked: o() === e(k).key,
              clickable: t.screen.sheet !== !1
            }), Xe(oe, 1, `mark ${e(D) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(oe, "title", d[e(D)] ?? ""), j(Se, ge), j(xe, ze);
          },
          [() => wt(e(k).paths), () => Pn(e(k).bytes)]
        ), V("click", U, () => t.onpick(e(k))), y(I, U);
      }), F(() => j(B, t.screen.heading[0] ?? "")), y(x, m);
    };
    G(v, (x) => {
      a().length && x(g);
    });
  }
  y(n, h), Ct();
}
It(["click"]);
var Db = /* @__PURE__ */ Bn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Fb = /* @__PURE__ */ E('<button class="menu svelte-1q6vvua"> </button>'), jb = /* @__PURE__ */ E('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Bb = /* @__PURE__ */ E('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Lc(n, t) {
  Ot(t, !0);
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
  dn(() => (c(), i));
  var u = Bb();
  let d;
  var h = f(u);
  {
    var v = (O) => {
      var C = Db();
      y(O, C);
    };
    G(h, (O) => {
      a() && O(v);
    });
  }
  var g = p(h, 2), x = f(g), m = p(g, 2);
  {
    var b = (O) => {
      var C = Fb(), B = f(C);
      F(() => j(B, r().label)), V("click", C, () => {
        r().run(), s()();
      }), y(O, C);
    };
    G(m, (O) => {
      r() && O(b);
    });
  }
  var S = p(m, 2);
  {
    var M = (O) => {
      var C = jb();
      V("click", C, () => s()()), y(O, C);
    };
    G(S, (O) => {
      a() && O(M);
    });
  }
  pn(u, (O) => mn?.(O)), F(() => {
    d = Xe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), j(x, t.text);
  }), zt("pointerenter", u, i), zt("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), va(1, u, () => Ao, () => ({ duration: 180 })), va(2, u, () => Ao, () => ({ duration: 120 })), y(n, u), Ct();
}
It(["focusin", "focusout", "click"]);
var Hb = /* @__PURE__ */ Bn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), qb = /* @__PURE__ */ E('<button class="twisty svelte-pucy57"><!></button>'), Yb = /* @__PURE__ */ E('<span class="twisty svelte-pucy57"></span>'), Ub = /* @__PURE__ */ E('<span class="name root svelte-pucy57"> </span>'), Wb = /* @__PURE__ */ E('<button class="name svelte-pucy57"> </button>'), Kb = /* @__PURE__ */ E('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Gb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Vb = /* @__PURE__ */ E('<div class="note svelte-pucy57"> </div>'), Xb = /* @__PURE__ */ E('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Jb = /* @__PURE__ */ E('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Zb = /* @__PURE__ */ E('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Qb(n, t) {
  Ot(t, !0);
  let a = ae(t, "version", 3, 0), r = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), o = ae(t, "busy", 3, !1), l = /* @__PURE__ */ $(Dt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ $(Dt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ $(Dt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Dt(/* @__PURE__ */ new Set()));
  async function d(S) {
    w(c, new Set(e(c)).add(S), !0);
    const M = await t.onload(S), O = new Map(e(l)), C = new Set(e(u));
    M ? (O.set(S, M), C.delete(S)) : C.add(S), w(l, O, !0), w(u, C, !0), w(c, new Set([...e(c)].filter((B) => B !== S)), !0);
  }
  function h(S) {
    if (e(i).has(S)) {
      w(i, new Set([...e(i)].filter((M) => M !== S)), !0);
      return;
    }
    w(i, new Set(e(i)).add(S), !0), e(l).has(S) || d(S);
  }
  let v = -1;
  Pt(() => {
    const S = a();
    if (S !== v) {
      v = S, e(i).has(t.root) || w(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const g = /* @__PURE__ */ Y(() => {
    const S = [], M = (A, z, N, I, k, R) => {
      const D = e(l).get(A), U = e(i).has(A);
      if (S.push({
        key: A,
        name: z,
        depth: N,
        paths: I,
        bytes: k,
        deeper: R,
        expanded: U,
        here: D?.here ?? null,
        truncated: !!D?.truncated,
        loading: e(c).has(A),
        failed: e(u).has(A),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: di(r(), A)
      }), !(!U || !D))
        for (const K of D.children)
          M(K.path, K.name, N + 1, K.paths, K.bytes, K.deeper);
    }, O = e(l).get(t.root), C = O ? O.children.reduce((A, z) => A + z.paths, 0) + O.here.paths : 0, B = O ? O.children.reduce((A, z) => A + z.bytes, 0) + O.here.bytes : 0;
    return M(t.root, t.root, 0, C, B, !0), S;
  }), x = 8;
  var m = Zb(), b = p(f(m), 2);
  kt(b, 17, () => e(g), (S) => S.key, (S, M) => {
    var O = Jb(), C = Qe(O);
    let B;
    var A = f(C);
    let z;
    var N = p(A, 2);
    {
      var I = (me) => {
        var xe = qb(), Te = f(xe);
        {
          var Fe = (ze) => {
            var ne = an("…");
            y(ze, ne);
          }, ge = (ze) => {
            var ne = Hb(), we = f(ne);
            F(() => ce(we, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(ze, ne);
          };
          G(Te, (ze) => {
            e(M).loading ? ze(Fe) : ze(ge, -1);
          });
        }
        F(() => {
          ce(xe, "aria-expanded", e(M).expanded), ce(xe, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ce(xe, "title", e(M).expanded ? "Close" : "Open");
        }), V("click", xe, () => h(e(M).key)), y(me, xe);
      }, k = (me) => {
        var xe = Yb();
        y(me, xe);
      };
      G(N, (me) => {
        e(M).deeper ? me(I) : me(k, -1);
      });
    }
    var R = p(N, 2);
    {
      var D = (me) => {
        var xe = Ub(), Te = f(xe);
        F(() => j(Te, e(M).key)), y(me, xe);
      }, U = (me) => {
        var xe = Wb(), Te = f(xe);
        F(() => {
          ce(xe, "title", `Show the kept files in ${e(M).key ?? ""}`), j(Te, e(M).name);
        }), V("click", xe, () => t.onpick(e(M))), y(me, xe);
      };
      G(R, (me) => {
        e(M).depth === 0 ? me(D) : me(U, -1);
      });
    }
    var K = p(R, 2), fe = f(K), ee = p(K, 2), re = f(ee), oe = p(ee, 2), he = f(oe);
    {
      var q = (me) => {
        var xe = Kb();
        F(() => {
          xe.disabled = o() || e(M).excluded, ce(xe, "aria-label", `Exclude ${e(M).name ?? ""}`), ce(xe, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), V("click", xe, () => t.onexclude(e(M))), y(me, xe);
      };
      G(he, (me) => {
        e(M).depth > 0 && me(q);
      });
    }
    var Q = p(C, 2);
    {
      var te = (me) => {
        var xe = Gb();
        let Te;
        F((Fe) => Te = Ht(xe, "", Te, Fe), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(me, xe);
      }, J = (me) => {
        var xe = Vb();
        let Te;
        var Fe = f(xe);
        F(
          (ge, ze, ne) => {
            Te = Ht(xe, "", Te, ge), j(Fe, `${ze ?? ""} files directly inside · ${ne ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
            }),
            () => wt(e(M).here.paths),
            () => Pn(e(M).here.bytes)
          ]
        ), y(me, xe);
      };
      G(Q, (me) => {
        e(M).expanded && e(M).failed ? me(te) : e(M).expanded && e(M).here && e(M).here.paths > 0 && me(J, 1);
      });
    }
    var _e = p(Q, 2);
    {
      var Se = (me) => {
        var xe = Xb();
        let Te;
        F((Fe) => Te = Ht(xe, "", Te, Fe), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(me, xe);
      };
      G(_e, (me) => {
        e(M).truncated && me(Se);
      });
    }
    F(
      (me, xe, Te) => {
        B = Xe(C, 1, "row svelte-pucy57", null, B, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), z = Ht(A, "", z, me), j(fe, xe), j(re, Te);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, x) * 11}px` }),
        () => wt(e(M).paths),
        () => Pn(e(M).bytes)
      ]
    ), y(S, O);
  }), y(n, m), Ct();
}
It(["click"]);
var $b = /* @__PURE__ */ E('<button title="Back to its default">↺</button>'), e_ = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), t_ = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), n_ = /* @__PURE__ */ E('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), a_ = /* @__PURE__ */ E('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), r_ = /* @__PURE__ */ E('<li><code class="svelte-1hh0fwb"> </code> </li>'), s_ = /* @__PURE__ */ E(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), o_ = /* @__PURE__ */ E('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function l_(n, t) {
  Ot(t, !0);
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
        ["headerSide", "Sides", 0, (D) => Math.floor(D / 2), 1],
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
  let i = /* @__PURE__ */ $(Dt(Pv())), c = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Dt(ci())), h = /* @__PURE__ */ $(Dt(window.innerWidth));
  const v = (D) => e(d) === "light" ? D.light : D.dark, g = (D) => D in mr ? mr : Ha, x = (D) => `rgba(${D.r}, ${D.g}, ${D.b}, ${D.a})`, m = /* @__PURE__ */ Y(() => JSON.stringify(e(i), null, 2));
  dn(() => {
    const D = localStorage.getItem(a);
    if (D)
      try {
        w(i, al(JSON.parse(D)), !0);
        return;
      } catch {
      }
    ri();
  });
  function b(D) {
    w(i, al({ ...e(i), ...D }), !0), localStorage.setItem(a, JSON.stringify(e(i))), w(u, !1);
  }
  function S(D) {
    w(i, al(D), !0), localStorage.setItem(a, JSON.stringify(e(i))), w(u, !1);
  }
  function M(D) {
    b({ [D]: g(D)[D] });
  }
  function O() {
    w(d, ui(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(e(m)), w(u, !0);
  }
  var B = o_();
  let A;
  var z = f(B), N = p(f(z), 4), I = f(N), k = p(z, 2);
  {
    var R = (D) => {
      var U = s_();
      {
        const Ge = (Me, Ae = jt, Je = jt, Ye = jt) => {
          var tt = $b();
          let it;
          F(() => {
            it = Xe(tt, 1, "undo svelte-1hh0fwb", null, it, { idle: !Je() }), ce(tt, "aria-label", `Reset ${Ae() ?? ""}`);
          }), V("click", tt, function(...xt) {
            Ye()?.apply(this, xt);
          }), y(Me, tt);
        };
        var K = p(f(U), 2);
        kt(K, 17, () => r, ia, (Me, Ae) => {
          var Je = t_(), Ye = f(Je), tt = f(Ye), it = p(Ye, 2), xt = f(it), Ne = p(it, 2);
          kt(Ne, 17, () => e(Ae).rows, ia, (Ue, ue) => {
            var de = /* @__PURE__ */ Y(() => yr(e(ue), 5));
            let Ee = () => e(de)[0], Re = () => e(de)[1], ct = () => e(de)[2], ut = () => e(de)[3], Et = () => e(de)[4];
            const Z = /* @__PURE__ */ Y(() => e(i)[Ee()] !== g(Ee())[Ee()]), se = /* @__PURE__ */ Y(() => typeof ut() == "function" ? ut()(e(h)) : ut());
            var Pe = e_();
            let Le;
            var at = f(Pe), ft = f(at), je = p(at, 2), W = p(je, 2), pe = p(W, 2);
            Ge(pe, Re, () => e(Z), () => () => M(Ee())), F(() => {
              Le = Xe(Pe, 1, "row svelte-1hh0fwb", null, Le, { moved: e(Z) }), j(ft, Re()), ce(je, "min", ct()), ce(je, "max", e(se)), ce(je, "step", Et()), ce(je, "aria-label", Re()), Ba(je, e(i)[Ee()]), ce(W, "min", ct()), ce(W, "max", e(se)), ce(W, "step", Et()), ce(W, "aria-label", `${Re() ?? ""} value`), Ba(W, e(i)[Ee()]);
            }), V("input", je, (Ie) => b({ [Ee()]: Number(Ie.currentTarget.value) })), V("input", W, (Ie) => b({ [Ee()]: Number(Ie.currentTarget.value) })), y(Ue, Pe);
          }), F(() => {
            j(tt, e(Ae).title), j(xt, e(Ae).note);
          }), y(Me, Je);
        });
        var fe = p(K, 2), ee = f(fe), re = p(fe, 2), oe = f(re), he = p(re, 2);
        kt(he, 17, () => Rv, ia, (Me, Ae) => {
          const Je = /* @__PURE__ */ Y(() => v(e(Ae))), Ye = /* @__PURE__ */ Y(() => e(i)[e(Je)]), tt = /* @__PURE__ */ Y(() => e(Ae).base[e(Je)]);
          var it = a_(), xt = f(it), Ne = f(xt), Ue = p(Ne), ue = f(Ue), de = p(xt, 2), Ee = f(de), Re = p(de, 2);
          kt(Re, 17, () => o, ia, (Z, se) => {
            var Pe = /* @__PURE__ */ Y(() => yr(e(se), 3));
            let Le = () => e(Pe)[0], at = () => e(Pe)[1], ft = () => e(Pe)[2];
            const je = /* @__PURE__ */ Y(() => e(Ye)[Le()] !== e(tt)[Le()]);
            var W = n_();
            let pe;
            var Ie = f(W), We = f(Ie), Ze = p(Ie, 2), qe = p(Ze, 2), $e = p(qe, 2);
            Ge($e, at, () => e(je), () => () => b({
              [e(Je)]: { ...e(Ye), [Le()]: e(tt)[Le()] }
            })), F(() => {
              pe = Xe(W, 1, "row svelte-1hh0fwb", null, pe, { moved: e(je) }), j(We, at()), ce(Ze, "max", ft()), ce(Ze, "step", ft() === 1 ? 0.01 : 1), ce(Ze, "aria-label", `${e(d) ?? ""} ${s[e(Ae).dark].title ?? ""} ${at() ?? ""}`), Ba(Ze, e(Ye)[Le()]), ce(qe, "max", ft()), ce(qe, "step", ft() === 1 ? 0.01 : 1), ce(qe, "aria-label", `${e(d) ?? ""} ${s[e(Ae).dark].title ?? ""} ${at() ?? ""} value`), Ba(qe, e(Ye)[Le()]);
            }), V("input", Ze, (mt) => b({
              [e(Je)]: {
                ...e(Ye),
                [Le()]: Number(mt.currentTarget.value)
              }
            })), V("input", qe, (mt) => b({
              [e(Je)]: {
                ...e(Ye),
                [Le()]: Number(mt.currentTarget.value)
              }
            })), y(Z, W);
          });
          var ct = p(Re, 2);
          let ut;
          var Et = f(ct);
          F(
            (Z, se) => {
              j(Ne, `${s[e(Ae).dark].title ?? ""} `), j(ue, e(d)), j(Ee, s[e(Ae).dark].note), ut = Ht(ct, "", ut, Z), j(Et, se);
            },
            [
              () => ({ background: x(e(Ye)) }),
              () => x(e(Ye))
            ]
          ), y(Me, it);
        });
        var q = p(he, 2), Q = p(f(q), 4);
        let st;
        var te = f(Q), J = f(te), _e = p(te, 2);
        Ge(_e, () => "Blur at the edge", () => e(i).blurEdge !== mr.blurEdge, () => () => M("blurEdge"));
        var Se = p(q, 2), me = p(f(Se), 4);
        kt(me, 21, () => l, ia, (Me, Ae) => {
          var Je = /* @__PURE__ */ Y(() => yr(e(Ae), 2));
          let Ye = () => e(Je)[0], tt = () => e(Je)[1];
          var it = r_(), xt = f(it), Ne = f(xt), Ue = p(xt);
          F(() => {
            j(Ne, Ye()), j(Ue, ` — ${tt() ?? ""}`);
          }), y(Me, it);
        });
        var xe = p(Se, 2), Te = p(f(xe), 4), Fe = f(Te), ge = p(Fe, 2), ze = p(ge, 2), ne = f(ze), we = p(Te, 2);
        F(() => {
          j(ee, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), j(oe, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), st = Xe(Q, 1, "row toggle svelte-1hh0fwb", null, st, { moved: e(i).blurEdge !== mr.blurEdge }), lv(J, e(i).blurEdge), j(ne, e(u) ? "Copied" : "Copy"), Ba(we, e(m));
        }), V("click", re, O), V("change", J, (Me) => b({ blurEdge: Me.currentTarget.checked })), V("click", Fe, () => S(Ha)), V("click", ge, () => S(mr)), V("click", ze, C);
      }
      y(D, U);
    };
    G(k, (D) => {
      e(c) && D(R);
    });
  }
  F(() => {
    A = Xe(B, 1, "tuner svelte-1hh0fwb", null, A, { folded: !e(c) }), ce(N, "title", e(c) ? "Fold away" : "Open"), j(I, e(c) ? "–" : "+");
  }), Ou("innerWidth", (D) => w(h, D, !0)), V("click", N, () => w(c, !e(c))), y(n, B), Ct();
}
It(["click", "input", "change"]);
function _l(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var i_ = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), c_ = /* @__PURE__ */ E('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), u_ = /* @__PURE__ */ E('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), d_ = /* @__PURE__ */ E('<button><span class="n svelte-1n46o8q"> </span> </button>'), f_ = /* @__PURE__ */ E("<h2> </h2>"), v_ = /* @__PURE__ */ E('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), h_ = /* @__PURE__ */ E('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), g_ = /* @__PURE__ */ E('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), p_ = /* @__PURE__ */ E('<div class="tablehead svelte-1n46o8q"><!></div>'), m_ = /* @__PURE__ */ E('<div class="muted pad svelte-1n46o8q">Loading…</div>'), b_ = /* @__PURE__ */ E("<!> <!> <!>", 1), __ = /* @__PURE__ */ E('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), w_ = /* @__PURE__ */ E('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), y_ = /* @__PURE__ */ E(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), k_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), x_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), S_ = /* @__PURE__ */ E('<div class="empty svelte-1n46o8q"><!></div>'), M_ = /* @__PURE__ */ E('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), E_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), T_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), A_ = /* @__PURE__ */ E('<button class="svelte-1n46o8q">Add photos</button>'), R_ = /* @__PURE__ */ E('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), P_ = /* @__PURE__ */ E('<div class="nothing svelte-1n46o8q"><!></div>'), z_ = /* @__PURE__ */ E('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function O_(n, t) {
  Ot(t, !0);
  const a = location.pathname === "/tune", r = new yg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => r.current ? I1 : Vp);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ $(Dt([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), h = /* @__PURE__ */ $(Dt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(null), x = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(null), b = /* @__PURE__ */ $(null), S = /* @__PURE__ */ $(!1), M = /* @__PURE__ */ $(!1), O = /* @__PURE__ */ $(!1), C = /* @__PURE__ */ $(!1), B = /* @__PURE__ */ $(Dt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), A = /* @__PURE__ */ $(null), z = /* @__PURE__ */ $(null), N = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(0);
  function k() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let R = /* @__PURE__ */ $(null), D = /* @__PURE__ */ $(Dt(k())), U = /* @__PURE__ */ $("newest");
  const K = /* @__PURE__ */ Y(() => e(U) === "newest" || e(U) === "oldest");
  let fe = /* @__PURE__ */ $(Dt(
    qg()
    // how much each style counts in Best photos, remembered too
  ));
  const ee = /* @__PURE__ */ Y(() => e(R)?.mix?.sorts.includes(e(U)) ? e(R).mix.groups : null);
  let re = /* @__PURE__ */ $(Dt(
    Sv()
    // "above" their days, "beside" them, or "off"
  )), oe = /* @__PURE__ */ $(Dt(Mb())), he = /* @__PURE__ */ $(Dt(
    yp()
    // how large the photographs are drawn, remembered too
  )), q = /* @__PURE__ */ $(null), Q = /* @__PURE__ */ $(null), te = /* @__PURE__ */ $(null), J = /* @__PURE__ */ $(null), _e = /* @__PURE__ */ $(Dt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ Y(() => e(te) ? e(J) : e(Q)), me = /* @__PURE__ */ Y(() => e(te) ? e(_e) : e(B)), xe = /* @__PURE__ */ Y(() => e(o) === "grid" && !e(te) && e(B).total === null ? e(z) : null);
  let Te = /* @__PURE__ */ $(null), Fe = /* @__PURE__ */ $(!1), ge = /* @__PURE__ */ $(Dt([])), ze = /* @__PURE__ */ $(null), ne = null;
  const we = /* @__PURE__ */ Y(() => Ki[e(l)]), Ge = /* @__PURE__ */ Y(() => e(we).table !== !1), st = /* @__PURE__ */ Y(() => e(Ge) || e(we).tree === !0), Me = /* @__PURE__ */ Y(() => e(we).sheet !== !1 && (e(d) !== null || !e(st))), Ae = /* @__PURE__ */ Y(() => ({
    sort: e(U),
    ...e(ee) && { mix: Ji(Xi(e(fe), e(ee))) },
    ...Object.fromEntries(Object.entries(e(D)).filter(([, P]) => P.length > 0))
  })), Je = /* @__PURE__ */ Y(() => ({ ...e(Ae), ...bl(e(oe)) })), Ye = /* @__PURE__ */ Y(() => e(D).kind?.length ? { kind: e(D).kind } : {}), tt = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: e(te)?.day, ...e(Ye) })), it = /* @__PURE__ */ Y(() => ({ ...e(tt), ...bl(e(oe)) })), xt = /* @__PURE__ */ Y(() => e(oe).on ? "deck" : "plain"), Ne = /* @__PURE__ */ Y(() => e(ge).map((P) => P.key)), Ue = /* @__PURE__ */ Y(() => s0(e(ge))), ue = /* @__PURE__ */ Y(() => id(e(oe)));
  Pt(() => {
    e(ue), fn(() => {
      w(ge, [], !0), e(
        N
        // it would bring back stacks that are gone
      )?.undo && w(N, null);
    });
  }), Pt(() => {
    e(Je), fn(() => {
      w(ze, null);
    });
  });
  const de = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ee = /* @__PURE__ */ Y(() => de(e(Ae))), Re = /* @__PURE__ */ Y(() => de(e(Je))), ct = /* @__PURE__ */ Y(() => e(we).rule === !1 || e(h).size === 0 ? [] : e(c).filter((P) => e(h).has(P.key)).map((P) => e(we).toRule(P, e(i))).filter((P) => P && Ku(e(g)?.rules ?? [], P) !== "exclude")), ut = /* @__PURE__ */ Y(() => (e(g)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), Et = pv();
  function Z(P, ie = null) {
    const { text: Ce, again: bt, soon: Rt } = sm(P, hn);
    if (hn && ie && bt && e(o) === "grid" && !e(te) && e(B).total === null) {
      const tn = String(P).includes("/api/") ? "Your photos did not load" : Ce;
      w(
        z,
        {
          text: tn,
          soon: Rt,
          retries: new Set(e(z)?.retries).add(ie)
        },
        !0
      );
      return;
    }
    const en = new Set(e(A)?.retries);
    ie && bt && en.add(ie), w(A, { text: Ce, retries: en }, !0);
  }
  function se() {
    const { retries: P } = e(A);
    w(A, null);
    for (const ie of P) ie();
  }
  function Pe() {
    for (const P of e(z).retries) P();
  }
  Pt(() => {
    if (!e(xe)?.soon) return;
    const P = setInterval(() => document.hidden || Pe(), 2e4);
    return () => clearInterval(P);
  });
  async function Le(P, ie = null) {
    try {
      return e(A)?.retries.size || w(A, null), await P();
    } catch (Ce) {
      return Z(Ce, ie), null;
    }
  }
  function at(P, { undo: ie = null } = {}) {
    w(N, { text: P, undo: ie }, !0);
  }
  const ft = () => e(Se)?.refresh();
  async function je(P) {
    const ie = await P;
    return e(A)?.retries.has(ft) && w(A, null), ie;
  }
  function W({ error: P, ...ie }) {
    return P && Z(P, ft), ie;
  }
  const pe = Lu(
    () => {
      w(M, !0), Le(async () => {
        const P = e(d), ie = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Ce, value: bt } = await Et(() => Gt.counts(P, ie));
        Ce || (w(g, bt, !0), w(x, P, !0));
      }).finally(() => {
        w(M, !1);
      });
    },
    220
  );
  async function Ie() {
    w(m, "loading");
    const P = await Le(() => Gt.files());
    w(m, P, !0), w(S, !1), w(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function We(P = !1) {
    if (e(o) !== "triage" || !e(Ge)) {
      w(c, [], !0);
      return;
    }
    w(C, !0);
    const ie = e(we).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (ie.live = "1");
    const Ce = await Le(() => Gt.screen(e(we).name, ie));
    w(c, Ce?.rows ?? [], !0), w(C, !1);
  }
  let Ze = !1;
  Pt(() => {
    e(l), e(o), fn(() => {
      w(u, null), w(d, null), w(i, null), nt(), e(o) === "triage" && (We(), pe.now(), Ze || (Ze = !0, Ie()));
    });
  }), Pt(() => {
    e(i), fn(() => {
      e(o) === "triage" && (nt(), We());
    });
  });
  async function qe() {
    await Le(
      async () => {
        w(R, await Gt.facets(), !0);
      },
      qe
    );
  }
  dn(qe), Pt(() => {
    if (!e(R)) return;
    const P = e(R).stacking?.levels ?? [];
    fn(() => {
      const ie = Eb(e(oe), P);
      ie !== e(oe) && w(oe, Cc(ie), !0);
    });
  });
  function $e(P, ie) {
    w(D, { ...e(D), [P]: ie }, !0);
  }
  function mt(P) {
    if (e(we).sheet !== !1) {
      if (e(we).drill && !e(i)) {
        w(u, P.key, !0), w(
          d,
          {
            ...e(we).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(i, P.key, !0), pe();
        return;
      }
      w(u, P.key, !0), w(
        d,
        {
          ...e(we).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), pe();
    }
  }
  function Oe(P, ie, Ce) {
    const bt = new Set(e(h)), Rt = !bt.has(P.key), en = Ce && e(v) !== null ? e(c).findIndex((Xt) => Xt.key === e(v)) : -1, [tn, Jt] = en < 0 ? [ie, ie] : en < ie ? [en, ie] : [ie, en];
    for (let Xt = tn; Xt <= Jt; Xt++)
      Rt ? bt.add(e(c)[Xt].key) : bt.delete(e(c)[Xt].key);
    w(h, bt, !0), w(v, P.key, !0);
  }
  function nt() {
    w(h, /* @__PURE__ */ new Set(), !0), w(v, null);
  }
  function yt(P) {
    w(d, P, !0), w(
      u,
      null
      // it no longer corresponds to a row
    ), pe();
  }
  function le(P = !1) {
    w(d, null), w(u, null), P && w(i, null), pe.now();
  }
  async function be() {
    w(
      S,
      !0
      // the distinct-content number now says so on its face
    ), iu(I), await We(), pe.now();
  }
  async function Ke() {
    if (!e(d)) return;
    w(O, !0);
    const P = e(d).at === "end" ? void 0 : 0, ie = await Le(() => Gt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      },
      P
    ));
    w(O, !1), ie && (w(d, null), w(u, null), await be());
  }
  async function Ve() {
    const P = e(ct);
    if (!P.length) {
      nt();
      return;
    }
    w(O, !0);
    for (const ie of P)
      if (!await Le(() => Gt.addRule({
        column: ie.column,
        op: ie.op,
        value: ie.value,
        decision: "exclude",
        note: `screen ${e(we).id} ${e(we).title}`
      }))) break;
    w(O, !1), nt(), w(d, null), w(u, null), await be();
  }
  async function ot(P) {
    if (!P || di(e(ut), P)) return;
    w(O, !0);
    const ie = await Le(() => Gt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(we).id} ${e(we).title}`
    }));
    w(O, !1), ie && await be();
  }
  const vt = (P) => ot(Wu(P.p ?? "")), St = (P) => ot(P.key);
  async function Mt(P) {
    w(O, !0), await Le(() => Gt.deleteRule(P.id)), w(O, !1), await be();
  }
  async function pt(P, ie) {
    w(O, !0), await Le(() => Gt.moveRule(P.id, ie)), w(O, !1), await be();
  }
  async function dt() {
    await Le(async () => {
      w(R, await Gt.facets(), !0);
    });
  }
  async function _t(P, ie) {
    const Ce = await Le(() => Gt.override(P.s, ie));
    return Ce ? (w(S, !0), pe(), Ce.decision) : P.o ?? null;
  }
  let ht = /* @__PURE__ */ $(null);
  const gt = 15e3;
  let qt = !1;
  const Yt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Vt = hn && tm() && (Yt || navigator.serviceWorker.controller) ? nm({
    onState: (P) => w(ht, P, !0),
    onSaid: De,
    views: ye
  }) : null;
  function ye() {
    const P = bl(e(oe)), ie = (Ce) => ({
      sort: Ce,
      ...e(R)?.mix?.sorts.includes(Ce) && { mix: Ji(Xi(e(fe), e(R).mix.groups)) }
    });
    return [
      () => zl("/api/facets"),
      ...[
        { ...ie("newest"), ...P },
        { ...ie("oldest"), ...P },
        { ...ie("best"), ...P },
        ...e(oe).on ? [ie("newest")] : []
      ].map((Ce) => (bt) => zl("/api/photos", Bt(Ce, bt)))
    ];
  }
  function De({ signedOut: P, released: ie, changed: Ce }) {
    P ? location.replace("/login") : ie && performance.now() < gt && !e(q) && !e(Te) && !e(Fe) && !e(te) && !window.scrollY ? location.reload() : Ce && (qt = !0, et());
  }
  async function et() {
    !qt || e(q) || (qt = !1, e(te) && e(Q)?.refresh(), e(Se)?.refresh(), w(R, await Gt.facets().catch(() => null) ?? e(R), !0));
  }
  Pt(() => {
    e(q) || fn(et);
  });
  let At = !1;
  Pt(() => {
    At || !Vt || !e(R) || e(B).total === null || (At = !0, Vt.start(Yt).catch(() => {
    }));
  });
  async function Ut() {
    Vt?.halt(), await Le(Gt.signOut) === null && Vt?.resume();
  }
  const Bt = (P, ie) => ({ limit: ie ? 1e3 : 200, ...P, ...ie || {} });
  async function rn(P) {
    if (e(o) !== "grid") return Gt.page(e(d), P);
    const ie = e(Re), Ce = await je(Gt.photos(Bt(e(Je), P)));
    return e(ge).length && ie === e(Re) && w(ge, a0(e(ge), Ce.photos.map(Br)), !0), Ce;
  }
  const Nn = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function ha(P, ie, Ce, bt = !1) {
    if (e(o) === "grid") {
      if (e(Fe) && !e(te)) {
        if (bt && e(ze) !== null) {
          const Rt = e(Q)?.itemsBetween(e(ze), Ce) ?? [];
          w(ge, vl(e(ge), Rt.map(Br), !Gn(P)), !0);
        } else
          w(ge, cc(e(ge), Br(P)), !0);
        w(ze, Ce, !0);
        return;
      }
      ga(P, ie, Ce);
      return;
    }
    Le(() => Gt.revealOrigin(P.id));
  }
  function ga(P, ie, Ce) {
    w(
      q,
      {
        name: P.k ?? null,
        frames: Nn(P),
        cover: P.id,
        origin: ie && wb(ie),
        prints: ie ? yb(ie) : /* @__PURE__ */ new Map(),
        at: Ce,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Gn = (P) => e(ge).some((ie) => ie.key === Oo(P));
  function En(P, ie) {
    ne = {
      from: e(ge),
      adding: P === null || !Gn(P)
    }, ie !== null && w(ze, ie, !0);
  }
  function $t(P) {
    w(ge, vl(ne.from, P.map(Br), ne.adding), !0);
  }
  function Vn() {
    ne = null;
  }
  function ra() {
    w(ge, [], !0), w(ze, null);
  }
  function pa() {
    const P = e(ge);
    ra(), !(P.length < 2) && at("Selection cleared", {
      undo: () => {
        w(Fe, !0), w(ge, P, !0);
      }
    });
  }
  function He(P, ie) {
    w(Fe, !0), w(ge, cc(e(ge), Br(P)), !0), w(ze, ie, !0);
  }
  async function ma(P, ie = !1) {
    const Ce = e(Re), { from: bt, items: Rt } = await e(Q)?.dayAround(P) ?? { from: P, items: [] };
    !Rt.length || Ce !== e(Re) || (w(Fe, !0), w(ge, vl(e(ge), Rt.map(Br), ie || !Rt.every(Gn)), !0), w(ze, bt, !0));
  }
  function ba(P, ie) {
    e(Fe) ? ma(ie) : P && fr({ day: P }, ie);
  }
  const sa = /* @__PURE__ */ Y(() => e(q) !== null && _l(e(q).at, -1, e(me).count, e(me).exhausted) !== null), Oa = /* @__PURE__ */ Y(() => e(q) !== null && _l(e(q).at, 1, e(me).count, e(me).exhausted) !== null), ur = 120;
  let Rr = !1, Vs = 0;
  async function Pr(P, ie = !1) {
    const Ce = performance.now();
    if (!e(q) || Rr || ie && Ce - Vs < ur) return;
    const bt = _l(e(q).at, P, e(me).count, e(me).exhausted);
    if (bt !== null) {
      Vs = Ce, Rr = !0;
      try {
        const Rt = await e(Se)?.walkTo(bt);
        if (!Rt || !e(q)) return;
        ga(Rt.item, Rt.tile, bt), e(q).still = !0;
      } finally {
        Rr = !1;
      }
    }
  }
  Pt(() => {
    const P = e(q)?.at;
    if (P === void 0 || hn && !e(q).still) return;
    const ie = setTimeout(
      () => {
        for (const Ce of [P + 1, P - 1]) {
          const bt = Ce >= 0 && Ce < e(me).count ? e(Se)?.tileAt(Ce)?.item : null;
          bt && !(hn && bt.m) && (new Image().src = Mo(bt.s));
        }
      },
      200
    );
    return () => clearTimeout(ie);
  });
  async function Wo() {
    const P = e(q)?.at ?? null;
    w(q, null), await ir(), P !== null && e(Se)?.focusTile(P);
  }
  function cs(P) {
    Le(() => Gt.revealPhoto(P.id));
  }
  let Ja = /* @__PURE__ */ $(!1);
  const Xs = (P) => Js(() => Gt.fixStack(P));
  async function Js(P) {
    if (e(Ja)) return !1;
    w(Ja, !0);
    try {
      return await Le(async () => (await P(), !0)) ? (e(
        te
        // hidden, so it waits until it is shown
      ) && e(Q)?.refresh(), await e(Se)?.refresh(), !0) : !1;
    } finally {
      w(Ja, !1);
    }
  }
  async function Ko(P, ie) {
    const { frames: Ce, cover: bt, taken: Rt } = e(q), en = P === "cover" ? um(Ce, ie) : P === "remove" ? dm(ie) : fm(Ce, Rt);
    if (!await Xs(en)) return;
    at(P === "reset" && Ce.length === 1 ? "Put back in its stack" : Go[P]);
    const tn = P === "remove" ? Ce.filter((Xt) => Xt.id !== ie.id) : Ce, Jt = P === "cover" ? ie : tn.find((Xt) => Xt.id === bt) ?? tn[0];
    await us(Jt) && (e(q).taken = P === "remove" ? [...Rt, ie.s] : P === "reset" ? [] : Rt);
  }
  async function us(P) {
    if (!e(q)) return !1;
    const ie = P ? await e(Se)?.indexOf(P.id) ?? -1 : -1;
    if (!e(q)) return !1;
    if (ie < 0)
      return w(q, null), !1;
    const { item: Ce, tile: bt } = e(Se).tileAt(ie);
    return ga(Ce, bt, ie), e(q).still = !0, !0;
  }
  const Go = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Za = "out", Qa = /* @__PURE__ */ Y(() => e(D).kind?.includes(Za) ?? !1);
  async function Ca(P, ie) {
    if (!await Js(() => Gt.takeOut(P, ie))) return !1;
    at(`${wt(P.length)} ${P.length === 1 ? "photo" : "photos"} ${ie ? "taken out" : "put back"}`, { undo: () => Ca(P, !ie) }), await qe();
    const Ce = e(R)?.dimensions.find((bt) => bt.name === "kind")?.options ?? [];
    return e(Qa) && !Ce.some((bt) => bt.value === Za) && $e("kind", []), !0;
  }
  async function Vo() {
    await Ca(e(ge).flatMap((P) => P.shas), !e(Qa)) && ra();
  }
  async function Zs(P) {
    const { frames: ie, cover: Ce } = e(q);
    if (!await Ca([P.s], !e(Qa))) return;
    const bt = ie.filter((Rt) => Rt.id !== P.id);
    await us(bt.find((Rt) => Rt.id === Ce) ?? bt[0]);
  }
  async function Qs() {
    const [P] = e(ge)[0].ids, { photos: ie } = e(Ue);
    if (!await Xs(cm(e(ge)))) return;
    ra(), at(`Stacked ${wt(ie)} photos`);
    const Ce = await e(Q)?.indexOf(P) ?? -1;
    Ce >= 0 && e(Q).flash(Ce);
  }
  function Qt(P, ie, Ce, bt, Rt) {
    w(Te, { item: P, tile: ie, at: Ce, x: bt, y: Rt }, !0);
  }
  function $a() {
    const P = e(Te)?.at ?? null;
    w(Te, null), P !== null && e(Se)?.focusTile(P);
  }
  function Hn({ item: P, tile: ie, at: Ce }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => ga(P, ie, Ce)
      },
      ...e(te) ? [] : [
        {
          label: "Same day",
          run: () => fr({ photo: P.id }, Ce)
        }
      ],
      ...hn ? [] : [{ label: "Show in folder", run: () => cs(P) }],
      ...e(te) ? [] : [
        {
          label: Gn(P) ? "Deselect" : "Select",
          run: () => He(P, Ce)
        }
      ],
      ...e(Fe) && !e(te) && e(K) && e(re) !== "off" ? [{ label: "Select whole day", run: () => ma(Ce, !0) }] : []
    ];
  }
  const zr = (P) => Gt.day({ photo: P, ...e(Ye) }).catch(() => null), dr = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ds(P, ie) {
    const Ce = await Le(() => Gt.day({ ...P, ...e(Ye) }), ie);
    return Ce && !Ce.day && at("That photo has no date, so it is not in any day"), Ce?.day ? Ce : null;
  }
  let er = null;
  async function fr(P, ie) {
    const Ce = await ds(P, () => fr(P, ie));
    if (!Ce || e(te)) return;
    const bt = P.photo ?? null;
    w(q, null), er = ie, e(
      Q
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: bt, entered: !0 }, "", dr(Ce.day)), w(te, { ...Ce, photo: bt }, !0);
  }
  async function Or(P) {
    const ie = await ds({ day: P }, () => Or(P));
    !ie || !e(te) || (history.replaceState({ ...history.state, photo: null }, "", dr(ie.day)), w(te, { ...ie, photo: null }, !0));
  }
  function _a() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", dr(null)), fs();
  }
  async function fs() {
    w(q, null), w(Te, null), e(te) && (w(te, null), await ir(), er !== null && e(Q)?.flash(er), er = null);
  }
  async function Cr() {
    const P = new URLSearchParams(location.search).get("day"), ie = P ? await ds({ day: P }, Cr) : null;
    if (!ie) {
      fs();
      return;
    }
    w(q, null), w(Te, null), w(te, { ...ie, photo: history.state?.photo ?? null }, !0);
  }
  dn(Cr), Pt(() => {
    const P = e(te)?.photo, ie = e(J);
    !P || !ie || fn(async () => {
      const Ce = await ie.indexOf(P);
      Ce < 0 || e(te)?.photo !== P || (await ie.walkTo(Ce), ie.flash(Ce));
    });
  });
  const vs = (P) => je(Gt.photos({ limit: 500, ...e(it), ...P || {} }));
  async function Xo() {
    const { photos: P } = e(Ue);
    try {
      await navigator.clipboard.writeText(l0(
        {
          stacking: e(oe),
          sort: e(U),
          filters: e(D)
        },
        e(ge)
      )), at(`Copied the ${P === 1 ? "id" : "ids"} of ${wt(P)} ${P === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        A,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Lr(P) {
    P.key !== "Escape" || e(o) !== "grid" || e(q) || e(Te) || document.querySelector(".popover") || (e(te) ? _a() : e(ge).length ? pa() : w(Fe, !1));
  }
  Pt(() => {
    document.title = e(te) ? `${Ua(e(te).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var hs = z_();
  zt("popstate", sn, Cr), zt("keydown", sn, Lr, !0);
  var gs = Qe(hs);
  {
    var ps = (P) => {
      var ie = u_(), Ce = f(ie);
      {
        var bt = (tn) => {
          var Jt = i_();
          y(tn, Jt);
        }, Rt = (tn) => {
          var Jt = c_(), Xt = Qe(Jt), Zt = f(Xt), wa = p(Xt, 2);
          F(() => j(Zt, e(xe).text)), V("click", wa, Pe), y(tn, Jt);
        };
        G(Ce, (tn) => {
          e(xe).soon ? tn(bt) : tn(Rt, -1);
        });
      }
      var en = p(Ce, 2);
      V("click", en, Ut), y(P, ie);
    }, $s = (P) => {
      var ie = Fn(), Ce = Qe(ie);
      {
        let bt = /* @__PURE__ */ Y(() => e(K) ? e(re) : null), Rt = /* @__PURE__ */ Y(() => !hn && e(oe).on && e(ge).length > 1 ? Qs : null), en = /* @__PURE__ */ Y(() => Ni ? Vo : null), tn = /* @__PURE__ */ Y(() => hn ? Ut : null);
        Xf(Ce, () => e(s), (Jt, Xt) => {
          Xt(Jt, {
            get facets() {
              return e(R);
            },
            get filters() {
              return e(D);
            },
            get sort() {
              return e(U);
            },
            get dates() {
              return e(bt);
            },
            get stacking() {
              return e(oe);
            },
            get total() {
              return e(me).total;
            },
            get tiles() {
              return e(me).tiles;
            },
            get stacked() {
              return e(me).stacked;
            },
            get loading() {
              return e(me).loading;
            },
            get day() {
              return e(te);
            },
            onday: Or,
            onleaveday: _a,
            get selecting() {
              return e(Fe);
            },
            get selectedTally() {
              return e(Ue);
            },
            onfilter: $e,
            onsort: (Zt) => w(U, Zt, !0),
            get mixes() {
              return e(ee);
            },
            get mix() {
              return e(fe);
            },
            onmix: (Zt) => w(fe, Yg(Zt), !0),
            ondates: (Zt) => w(re, Mv(Zt), !0),
            onstack: (Zt) => w(oe, Cc(Zt), !0),
            get size() {
              return e(he);
            },
            onzoom: (Zt) => w(he, kp(Zt), !0),
            onclear: () => w(D, {}, !0),
            onselecting: (Zt) => {
              w(Fe, Zt, !0), Zt || pa();
            },
            oncopy: Xo,
            get onstackthese() {
              return e(Rt);
            },
            get ontakeout() {
              return e(en);
            },
            get seeingOut() {
              return e(Qa);
            },
            get fixing() {
              return e(Ja);
            },
            ondeselect: pa,
            ontriage: () => w(o, "triage"),
            get onsignout() {
              return e(tn);
            },
            get keeping() {
              return e(ht);
            },
            onkeep: (Zt) => Vt.keep(Zt),
            onlookkeep: () => Vt.look()
          });
        });
      }
      y(P, ie);
    };
    G(gs, (P) => {
      e(xe) ? P(ps) : e(o) === "grid" && P($s, 1);
    });
  }
  var ms = p(gs, 2);
  {
    var Jo = (P) => {
      l_(P, {});
    };
    G(ms, (P) => {
      a && P(Jo);
    });
  }
  var Nr = p(ms, 2);
  let bs;
  var _ = f(Nr);
  {
    var T = (P) => {
      var ie = __(), Ce = f(ie), bt = p(Ce, 4);
      kt(bt, 21, () => Ki, ia, (on, kn, ka) => {
        var nn = d_();
        let In;
        var oa = f(nn), La = f(oa), xn = p(oa, 1, !0);
        F(() => {
          In = Xe(nn, 1, "nav svelte-1n46o8q", null, In, { on: ka === e(l) }), ce(nn, "aria-current", ka === e(l) ? "page" : void 0), j(La, e(kn).id), j(xn, e(kn).title);
        }), V("click", nn, () => w(l, ka, !0)), y(on, nn);
      });
      var Rt = p(bt, 2);
      {
        var en = (on) => {
          var kn = f_(), ka = f(kn);
          F(() => j(ka, e(we).picker)), y(on, kn);
        };
        G(Rt, (on) => {
          e(we).picker && on(en);
        });
      }
      var tn = p(Rt, 2);
      {
        var Jt = (on) => {
          var kn = b_(), ka = Qe(kn);
          {
            var nn = (xn) => {
              var zn = p_(), On = f(zn);
              {
                var la = (Sa) => {
                  var Ma = v_(), Cn = Qe(Ma), Ea = /* @__PURE__ */ Y(() => le.bind(null, !0)), ys = p(Cn, 2), ks = f(ys);
                  F(() => j(ks, `in ${e(i) ?? ""}`)), V("click", Cn, function(...xs) {
                    e(Ea)?.apply(this, xs);
                  }), y(Sa, Ma);
                }, xa = (Sa) => {
                  var Ma = g_(), Cn = Qe(Ma), Ea = f(Cn), ys = p(Cn, 2);
                  {
                    var ks = (xs) => {
                      var md = h_();
                      y(xs, md);
                    };
                    G(ys, (xs) => {
                      e(c)[0]?.scope === "whole inventory" && xs(ks);
                    });
                  }
                  F(() => j(Ea, e(we).relive)), V("click", Cn, () => We(!0)), y(Sa, Ma);
                };
                G(On, (Sa) => {
                  e(we).drill && e(i) ? Sa(la) : Sa(xa, -1);
                });
              }
              y(xn, zn);
            };
            G(ka, (xn) => {
              (e(we).drill && e(i) || e(we).relive) && xn(nn);
            });
          }
          var In = p(ka, 2);
          {
            var oa = (xn) => {
              var zn = m_();
              y(xn, zn);
            };
            G(In, (xn) => {
              e(C) && xn(oa);
            });
          }
          var La = p(In, 2);
          {
            let xn = /* @__PURE__ */ Y(() => e(g)?.rules ?? []);
            Ib(La, {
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
                return e(h);
              },
              get rules() {
                return e(xn);
              },
              get picked() {
                return e(u);
              },
              onpick: mt,
              oncheck: Oe
            });
          }
          y(on, kn);
        };
        G(tn, (on) => {
          e(Ge) && on(Jt);
        });
      }
      var Xt = p(tn, 2);
      {
        var Zt = (on) => {
          Qb(on, {
            get root() {
              return as;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(ut);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(O);
            },
            onload: (kn) => Le(() => Gt.tree(kn)),
            onpick: mt,
            onexclude: St
          });
        };
        G(Xt, (on) => {
          e(we).tree && on(Zt);
        });
      }
      var wa = p(Xt, 2);
      {
        let on = /* @__PURE__ */ Y(() => e(g)?.rules ?? []), kn = /* @__PURE__ */ Y(() => e(g)?.unmatched ?? null);
        n0(wa, {
          get rules() {
            return e(on);
          },
          get unmatched() {
            return e(kn);
          },
          get busy() {
            return e(O);
          },
          ondelete: Mt,
          onmove: pt
        });
      }
      var ya = p(wa, 2);
      Gm(ya, { oncomplete: dt }), V("click", Ce, () => w(o, "grid")), y(P, ie);
    };
    G(_, (P) => {
      e(o) === "triage" && P(T);
    });
  }
  var L = p(_, 2), H = f(L);
  {
    var X = (P) => {
      var ie = M_(), Ce = Qe(ie), bt = f(Ce), Rt = p(Ce, 2), en = f(Rt), tn = p(Rt, 2);
      Eg(tn, {
        get counts() {
          return e(g);
        },
        get files() {
          return e(m);
        },
        get filesAt() {
          return e(b);
        },
        get stale() {
          return e(S);
        },
        get busy() {
          return e(M);
        },
        onfiles: Ie
      });
      var Jt = p(tn, 2);
      {
        var Xt = (nn) => {
          Im(nn, {});
        };
        G(Jt, (nn) => {
          e(we).name === "dimensions" && nn(Xt);
        });
      }
      var Zt = p(Jt, 2);
      {
        var wa = (nn) => {
          var In = w_(), oa = f(In), La = f(oa), xn = p(oa, 2), zn = f(xn);
          {
            var On = (Cn) => {
              var Ea = an("Already excluded.");
              y(Cn, Ea);
            }, la = (Cn) => {
              var Ea = an();
              F(
                (ys, ks) => j(Ea, `Saves ${ys ?? ""} exclude ${e(ct).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ks ?? ""}`),
                [
                  () => wt(e(ct).length),
                  () => e(ct).length < e(h).size ? ` ${wt(e(h).size - e(ct).length)} already excluded.` : ""
                ]
              ), y(Cn, Ea);
            };
            G(zn, (Cn) => {
              e(ct).length ? Cn(la, -1) : Cn(On);
            });
          }
          var xa = p(xn, 2), Sa = f(xa), Ma = p(xa, 2);
          F(
            (Cn, Ea) => {
              j(La, `${Cn ?? ""} ticked`), xa.disabled = e(O) || !e(ct).length, j(Sa, Ea), Ma.disabled = e(O);
            },
            [
              () => wt(e(h).size),
              () => e(O) ? "Saving…" : `Exclude ${wt(e(ct).length)}`
            ]
          ), V("click", xa, Ve), V("click", Ma, nt), y(nn, In);
        };
        G(Zt, (nn) => {
          e(h).size && nn(wa);
        });
      }
      var ya = p(Zt, 2);
      {
        let nn = /* @__PURE__ */ Y(() => e(x) === e(d) ? e(g) : null);
        Zm(ya, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(we);
          },
          get saving() {
            return e(O);
          },
          get counts() {
            return e(nn);
          },
          get busy() {
            return e(M);
          },
          onedit: yt,
          onconfirm: Ke,
          onclear: le
        });
      }
      var on = p(ya, 2);
      {
        var kn = (nn) => {
          var In = y_(), oa = f(In), La = f(oa);
          {
            var xn = (On) => {
              var la = an("No kept files match.");
              y(On, la);
            }, zn = (On) => {
              var la = an();
              F((xa) => j(la, `${xa ?? ""} files${e(B).loading ? " · loading…" : ""}`), [() => wt(e(B).total ?? e(B).count)]), y(On, la);
            };
            G(La, (On) => {
              e(B).exhausted && !e(B).count ? On(xn) : On(zn, -1);
            });
          }
          y(nn, In);
        }, ka = (nn) => {
          var In = S_(), oa = f(In);
          {
            var La = (zn) => {
              var On = k_();
              y(zn, On);
            }, xn = (zn) => {
              var On = x_(), la = Qe(On), xa = f(la), Sa = p(la, 2), Ma = f(Sa);
              F(() => {
                j(xa, `${e(we).prompt ?? ""} on the left`), j(Ma, `Its files appear here${e(we).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(zn, On);
            };
            G(oa, (zn) => {
              e(we).sheet === !1 ? zn(La) : zn(xn, -1);
            });
          }
          y(nn, In);
        };
        G(on, (nn) => {
          e(Me) ? nn(kn) : nn(ka, -1);
        });
      }
      F(() => {
        j(bt, e(we).title), j(en, e(we).blurb);
      }), y(P, ie);
    };
    G(H, (P) => {
      e(o) === "triage" && P(X);
    });
  }
  var ve = p(H, 2);
  {
    var ke = (P) => {
      var ie = Fn(), Ce = Qe(ie);
      Fs(Ce, () => e(o), (bt) => {
        {
          let Rt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(ue) : ""), en = /* @__PURE__ */ Y(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), tn = /* @__PURE__ */ Y(() => e(o) === "triage"), Jt = /* @__PURE__ */ Y(() => e(o) === "grid" && e(Fe)), Xt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(xt) : "plain"), Zt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(he) : void 0), wa = /* @__PURE__ */ Y(() => !e(te)), ya = /* @__PURE__ */ Y(() => e(o) === "grid" && e(K) ? e(U) : null), on = /* @__PURE__ */ Y(() => e(o) === "grid" ? Qt : null);
          Rn(
            zc(bt, {
              get key() {
                return e(Ee);
              },
              get grouped() {
                return e(Rt);
              },
              fetchPage: rn,
              get total() {
                return e(en);
              },
              get triage() {
                return e(tn);
              },
              get excludedDirs() {
                return e(ut);
              },
              get selecting() {
                return e(Jt);
              },
              get selectedKeys() {
                return e(Ne);
              },
              get look() {
                return e(Xt);
              },
              get tall() {
                return e(Zt);
              },
              get active() {
                return e(wa);
              },
              get dated() {
                return e(ya);
              },
              get dates() {
                return e(re);
              },
              onDay: ba,
              get onMenu() {
                return e(on);
              },
              onActivate: ha,
              onOverride: _t,
              onExcludeFolder: vt,
              onSweepStart: En,
              onSweepMove: $t,
              onSweepEnd: Vn,
              onState: (kn) => w(B, { ...e(B), ...W(kn) }, !0)
            }),
            (kn) => w(Q, kn, !0),
            () => e(Q)
          );
        }
      }), y(P, ie);
    };
    G(ve, (P) => {
      (e(Me) || e(o) === "grid") && P(ke);
    });
  }
  var Be = p(ve, 2);
  {
    var lt = (P) => {
      var ie = P_(), Ce = f(ie);
      {
        var bt = (Jt) => {
          var Xt = E_(), Zt = p(Qe(Xt), 2);
          V("click", Zt, _a), y(Jt, Xt);
        }, Rt = (Jt) => {
          var Xt = T_(), Zt = p(Qe(Xt), 2);
          V("click", Zt, () => w(D, {}, !0)), y(Jt, Xt);
        }, en = /* @__PURE__ */ Y(() => Object.values(e(D)).some((Jt) => Jt.length)), tn = (Jt) => {
          var Xt = R_(), Zt = p(Qe(Xt), 2);
          {
            var wa = (ya) => {
              var on = A_();
              V("click", on, () => location.assign("/add")), y(ya, on);
            };
            G(Zt, (ya) => {
              hn || ya(wa);
            });
          }
          y(Jt, Xt);
        };
        G(Ce, (Jt) => {
          e(te) ? Jt(bt) : e(en) ? Jt(Rt, 1) : Jt(tn, -1);
        });
      }
      y(P, ie);
    };
    G(Be, (P) => {
      e(o) === "grid" && e(me).total === 0 && !e(me).loading && P(lt);
    });
  }
  var rt = p(Be, 2);
  {
    var Tt = (P) => {
      {
        let ie = /* @__PURE__ */ Y(() => JSON.stringify(e(tt)));
        Rn(
          zc(P, {
            get key() {
              return e(ie);
            },
            get grouped() {
              return e(ue);
            },
            fetchPage: vs,
            get look() {
              return e(xt);
            },
            get tall() {
              return e(he);
            },
            onMenu: Qt,
            onActivate: ha,
            onState: (Ce) => w(_e, { ...e(_e), ...W(Ce) }, !0)
          }),
          (Ce) => w(J, Ce, !0),
          () => e(J)
        );
      }
    };
    G(rt, (P) => {
      e(te) && P(Tt);
    });
  }
  var Wt = p(Nr, 2);
  {
    var qn = (P) => {
      {
        let ie = /* @__PURE__ */ Y(() => hn ? null : e(q).name), Ce = /* @__PURE__ */ Y(() => e(te) ? null : (en) => fr({ photo: en }, e(q).at)), bt = /* @__PURE__ */ Y(() => hn ? null : cs), Rt = /* @__PURE__ */ Y(() => Ni ? Zs : null);
        zm(P, {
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
            return e(ie);
          },
          get still() {
            return e(q).still;
          },
          get fixing() {
            return e(Ja);
          },
          onfix: Ko,
          caption: zr,
          get onsameday() {
            return e(Ce);
          },
          get back() {
            return e(sa);
          },
          get forward() {
            return e(Oa);
          },
          onstep: Pr,
          get onreveal() {
            return e(bt);
          },
          get ontakeout() {
            return e(Rt);
          },
          get seeingOut() {
            return e(Qa);
          },
          onclose: Wo
        });
      }
    };
    G(Wt, (P) => {
      e(q) && P(qn);
    });
  }
  var Yn = p(Wt, 2);
  {
    var Kt = (P) => {
      {
        let ie = /* @__PURE__ */ Y(() => Hn(e(Te)));
        li(P, {
          get x() {
            return e(Te).x;
          },
          get y() {
            return e(Te).y;
          },
          get items() {
            return e(ie);
          },
          onclose: $a
        });
      }
    };
    G(Yn, (P) => {
      e(Te) && P(Kt);
    });
  }
  var yn = p(Yn, 2);
  let _s;
  var ws = f(yn);
  {
    var hd = (P) => {
      {
        let ie = /* @__PURE__ */ Y(() => e(A)?.text), Ce = /* @__PURE__ */ Y(() => e(A)?.retries.size ? { label: "Try again", run: se } : null);
        Lc(P, {
          error: !0,
          get text() {
            return e(ie);
          },
          get action() {
            return e(Ce);
          },
          onclose: () => w(A, null)
        });
      }
    };
    G(ws, (P) => {
      e(A) && P(hd);
    });
  }
  var gd = p(ws, 2);
  {
    var pd = (P) => {
      var ie = Fn(), Ce = Qe(ie);
      Fs(Ce, () => e(N), (bt) => {
        {
          let Rt = /* @__PURE__ */ Y(() => e(N)?.text), en = /* @__PURE__ */ Y(() => e(N)?.undo ? { label: "Undo", run: e(N).undo } : null);
          Lc(bt, {
            get text() {
              return e(Rt);
            },
            get action() {
              return e(en);
            },
            onclose: () => w(N, null)
          });
        }
      }), y(P, ie);
    };
    G(gd, (P) => {
      e(N) && P(pd);
    });
  }
  F(() => {
    bs = Xe(Nr, 1, "shell", null, bs, { bare: e(o) === "grid" }), _s = Xe(yn, 1, "status", null, _s, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(q) || e(Fe) && !e(te))
    });
  }), y(n, hs), Ct();
}
It(["click"]);
const io = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Nc(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function C_(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Ic({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function L_(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const N_ = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Dc = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var I_ = /* @__PURE__ */ E('<span class="svelte-g686va"> </span>'), D_ = /* @__PURE__ */ E('<button class="svelte-g686va"> <!></button>'), F_ = /* @__PURE__ */ E('<button class="svelte-g686va">Select</button>'), j_ = /* @__PURE__ */ E('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), B_ = /* @__PURE__ */ E('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), H_ = /* @__PURE__ */ E('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), q_ = /* @__PURE__ */ E('<p class="failed svelte-g686va" role="alert"> </p>'), Y_ = /* @__PURE__ */ E('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), U_ = /* @__PURE__ */ E('<span class="told svelte-g686va">Hidden from Claude</span>'), W_ = /* @__PURE__ */ E('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), K_ = /* @__PURE__ */ E('<span class="none svelte-g686va"> </span>'), G_ = /* @__PURE__ */ E('<span class="badge svelte-g686va"> </span>'), V_ = /* @__PURE__ */ E("<button><!> <!></button>"), X_ = /* @__PURE__ */ E('<p class="svelte-g686va">Loading…</p>'), J_ = /* @__PURE__ */ E('<p class="svelte-g686va"> </p>'), Z_ = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong>'), Q_ = /* @__PURE__ */ E('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), $_ = /* @__PURE__ */ E('<div class="foot svelte-g686va" role="status"><!></div>'), ew = /* @__PURE__ */ E('<img class="large svelte-g686va" alt=""/>'), tw = /* @__PURE__ */ E('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function nw(n, t) {
  Ot(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ $((() => {
    const ue = new URLSearchParams(location.search).get("list");
    return io.find((de) => de.list === ue) ?? io[0];
  })()), o = /* @__PURE__ */ $([]), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(""), d = null, h = /* @__PURE__ */ $(null), v = 0, g = /* @__PURE__ */ $(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, m = /* @__PURE__ */ $(!1), b = /* @__PURE__ */ $(!1), S = /* @__PURE__ */ $([]), M = /* @__PURE__ */ $(""), O = /* @__PURE__ */ $(
    null
    // `{x, y, s}`
  );
  const C = /* @__PURE__ */ Y(() => e(b) || e(s).list === "rules");
  async function B(ue = !1) {
    if (ue && (e(c) || !e(l))) return;
    const de = ue ? v : ++v;
    w(c, !0), w(u, "");
    try {
      const Ee = await Gt.out({ list: e(s).list, ...ue ? e(l) : {} });
      if (de !== v) return;
      w(o, ue ? [...e(o), ...Ee.photos] : Ee.photos), w(l, Ee.next), Ee.counts && w(i, Ee.counts);
    } catch (Ee) {
      de === v && w(u, Ee.message, !0);
    } finally {
      de === v && w(c, !1);
    }
  }
  function A(ue) {
    history.replaceState(null, "", ue === io[0] ? "/out" : `/out?list=${ue.list}`), w(s, ue), w(o, []), w(l, null), d = null, w(S, []), D(), scrollTo(0, 0), B();
  }
  async function z(ue, de) {
    D();
    const Ee = ue.shiftKey ? d : null;
    if (e(C)) {
      w(S, C_(e(S), Nc(e(o), de, Ee))), d = de;
      return;
    }
    const Re = Ee === null ? !e(o)[de].hidden : e(o)[Ee].hidden, ct = Nc(e(o), de, Ee);
    d = de;
    try {
      const ut = await Gt.hide(ct, Re);
      w(o, L_(e(o), ut.photos, ut.hidden)), w(i, { ...e(i), marked: ut.marked }), w(u, "");
    } catch (ut) {
      w(u, ut.message, !0);
    }
  }
  async function N(ue) {
    try {
      await navigator.clipboard.writeText(ue.join(`
`)), w(M, ue.length === 1 ? "ID copied" : `${wt(ue.length)} IDs copied`, !0), setTimeout(() => w(M, ""), 2e3);
    } catch (de) {
      w(u, de.message, !0);
    }
  }
  function I(ue) {
    w(b, ue, !0), w(S, []), d = null;
  }
  function k() {
    w(m, !1), D();
  }
  function R(ue, de) {
    if (ue.pointerType !== "mouse" || de.hidden && !e(m) || !de.th) return;
    const Ee = ue.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Re = Ee.right + 540 < document.documentElement.clientWidth;
        w(g, {
          src: Ic(de, { large: !0, show: e(m) }),
          x: Re ? Ee.right + 10 : Math.max(10, Ee.left - 530),
          y: Math.max(10, Math.min(Ee.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function D() {
    clearTimeout(x), w(g, null);
  }
  dn(() => (document.title = "Triaged out", B(), D)), Pt(() => {
    if (e(o), !e(h) || !e(l)) return;
    const ue = new IntersectionObserver(([de]) => de.isIntersecting && B(!0), { rootMargin: "1200px" });
    return ue.observe(e(h)), () => ue.disconnect();
  });
  var U = tw();
  zt("scroll", sn, D), zt("blur", sn, k), zt("visibilitychange", uu, () => document.hidden && k());
  var K = Qe(U);
  Yo(K, { title: "Triaged out" });
  var fe = p(K, 2), ee = f(fe), re = f(ee);
  kt(re, 17, () => io, (ue) => ue.list, (ue, de) => {
    var Ee = D_(), Re = f(Ee), ct = p(Re);
    {
      var ut = (Et) => {
        var Z = I_(), se = f(Z);
        F((Pe) => j(se, Pe), [() => wt(e(i)[e(de).list])]), y(Et, Z);
      };
      G(ct, (Et) => {
        e(i) && Et(ut);
      });
    }
    F(() => {
      ce(Ee, "aria-pressed", e(de) === e(s)), j(Re, e(de).title);
    }), V("click", Ee, () => A(e(de))), y(ue, Ee);
  });
  var oe = p(re, 2), he = f(oe);
  {
    var q = (ue) => {
      var de = F_();
      F(() => ce(de, "aria-pressed", e(b))), V("click", de, () => I(!e(b))), y(ue, de);
    };
    G(he, (ue) => {
      e(s).list !== "rules" && ue(q);
    });
  }
  var Q = p(he, 2), te = f(Q), J = p(ee, 2), _e = f(J), Se = p(_e);
  {
    var me = (ue) => {
      var de = an();
      F((Ee) => j(de, `Another ${Ee ?? ""} have no preview to show.`), [() => wt(e(i).no_preview)]), y(ue, de);
    };
    G(Se, (ue) => {
      e(s).list === "rules" && e(i)?.no_preview && ue(me);
    });
  }
  var xe = p(J, 2);
  {
    var Te = (ue) => {
      var de = j_();
      y(ue, de);
    }, Fe = (ue) => {
      var de = B_();
      y(ue, de);
    };
    G(xe, (ue) => {
      e(C) ? ue(Te) : e(s).list === "picked" && ue(Fe, 1);
    });
  }
  var ge = p(xe, 2);
  {
    var ze = (ue) => {
      var de = H_();
      y(ue, de);
    };
    G(ge, (ue) => {
      e(m) && ue(ze);
    });
  }
  var ne = p(ge, 2);
  {
    var we = (ue) => {
      var de = q_(), Ee = f(de);
      F(() => j(Ee, `That did not work: ${e(u) ?? ""}`)), y(ue, de);
    };
    G(ne, (ue) => {
      e(u) && ue(we);
    });
  }
  var Ge = p(ne, 2);
  kt(Ge, 23, () => e(o), (ue) => ue.s, (ue, de, Ee) => {
    var Re = V_();
    let ct, ut;
    var Et = f(Re);
    {
      var Z = (je) => {
        var W = Y_(), pe = p(f(W), 2);
        {
          var Ie = (We) => {
            var Ze = an("Hidden from Claude");
            y(We, Ze);
          };
          G(pe, (We) => {
            e(s).list !== "rules" && We(Ie);
          });
        }
        y(je, W);
      }, se = (je) => {
        var W = W_(), pe = Qe(W), Ie = p(pe, 2);
        {
          var We = (Ze) => {
            var qe = U_();
            y(Ze, qe);
          };
          G(Ie, (Ze) => {
            e(de).hidden && e(s).list !== "rules" && Ze(We);
          });
        }
        F((Ze) => ce(pe, "src", Ze), [() => Ic(e(de), { show: e(m) })]), y(je, W);
      }, Pe = (je) => {
        var W = K_(), pe = f(W);
        F(() => j(pe, e(de).name ?? "No preview")), y(je, W);
      };
      G(Et, (je) => {
        e(de).hidden && !e(m) ? je(Z) : e(de).th ? je(se, 1) : je(Pe, -1);
      });
    }
    var Le = p(Et, 2);
    {
      var at = (je) => {
        var W = G_(), pe = f(W);
        F((Ie) => j(pe, Ie), [() => Dc(e(de))]), y(je, W);
      }, ft = /* @__PURE__ */ Y(() => Dc(e(de)));
      G(Le, (je) => {
        e(ft) && je(at);
      });
    }
    F(
      (je, W, pe) => {
        ct = Xe(Re, 1, "photo svelte-g686va", null, ct, je), ce(Re, "aria-pressed", W), ce(Re, "aria-label", `${e(de).name ?? "Unnamed" ?? ""}${e(de).hidden ? ", hidden from Claude" : ""}`), ce(Re, "title", e(de).name), ut = Ht(Re, "", ut, pe);
      },
      [
        () => ({
          hidden: e(de).hidden,
          selected: e(S).includes(e(de).s)
        }),
        () => e(C) ? e(S).includes(e(de).s) : e(de).hidden,
        () => ({
          "--shape": N_(e(de)),
          "background-image": e(de).hidden && !e(m) && e(de).th ? `url(${ii(e(de).th)})` : null
        })
      ]
    ), V("click", Re, (je) => z(je, e(Ee))), zt("pointerenter", Re, (je) => R(je, e(de))), zt("pointerleave", Re, D), V("contextmenu", Re, (je) => {
      je.preventDefault(), D(), w(O, { x: je.clientX, y: je.clientY, s: e(de).s });
    }), y(ue, Re);
  });
  var st = p(Ge, 2);
  {
    var Me = (ue) => {
      var de = X_();
      y(ue, de);
    }, Ae = (ue) => {
      var de = J_(), Ee = f(de);
      F(() => j(Ee, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(ue, de);
    };
    G(st, (ue) => {
      e(c) ? ue(Me) : !e(o).length && !e(u) && ue(Ae, 1);
    });
  }
  var Je = p(st, 2);
  Rn(Je, (ue) => w(h, ue), () => e(h));
  var Ye = p(fe, 2);
  {
    var tt = (ue) => {
      var de = Fn(), Ee = Qe(de);
      Fs(Ee, () => e(O), (Re) => {
        {
          let ct = /* @__PURE__ */ Y(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ut) => () => N([ut]))(e(O).s)
            }
          ]);
          li(Re, {
            get x() {
              return e(O).x;
            },
            get y() {
              return e(O).y;
            },
            get items() {
              return e(ct);
            },
            onclose: () => w(O, null)
          });
        }
      }), y(ue, de);
    };
    G(Ye, (ue) => {
      e(O) && ue(tt);
    });
  }
  var it = p(Ye, 2);
  {
    var xt = (ue) => {
      var de = $_(), Ee = f(de);
      {
        var Re = (ut) => {
          var Et = Z_(), Z = f(Et);
          F(() => j(Z, e(M))), y(ut, Et);
        }, ct = (ut) => {
          var Et = Q_(), Z = Qe(Et), se = f(Z), Pe = p(Z, 2), Le = f(Pe), at = p(Pe, 2);
          F(
            (ft) => {
              j(se, `${ft ?? ""} selected`), j(Le, `Copy ${e(S).length === 1 ? "ID" : "IDs"}`);
            },
            [() => wt(e(S).length)]
          ), V("click", Pe, () => N(e(S))), V("click", at, () => w(S, [])), y(ut, Et);
        };
        G(Ee, (ut) => {
          e(M) ? ut(Re) : ut(ct, -1);
        });
      }
      y(ue, de);
    };
    G(it, (ue) => {
      (e(S).length || e(M)) && ue(xt);
    });
  }
  var Ne = p(it, 2);
  {
    var Ue = (ue) => {
      var de = ew();
      let Ee;
      F(() => {
        ce(de, "src", e(g).src), Ee = Ht(de, "", Ee, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), y(ue, de);
    };
    G(Ne, (ue) => {
      e(g) && ue(Ue);
    });
  }
  F(() => {
    ce(Q, "aria-pressed", e(m)), j(te, e(m) ? "Blur hidden photos" : "Show hidden photos"), j(_e, `${e(s).about ?? ""} `);
  }), V("click", Q, () => e(m) ? k() : w(m, !0)), y(n, U), Ct();
}
It(["click", "contextmenu"]);
var aw = /* @__PURE__ */ E('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), rw = /* @__PURE__ */ E('<img class="whole svelte-1v0n1ex" alt=""/>'), sw = /* @__PURE__ */ E('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function fd(n, t) {
  Ot(t, !0);
  let a = ae(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ae(t, "onpress", 3, () => {
  }), s = ae(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ $(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(x, m) {
    if (x.pointerType !== "mouse") return;
    const b = x.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const S = b.right + 340 < document.documentElement.clientWidth;
        w(
          l,
          {
            s: m.s,
            x: S ? b.right + 10 : b.left - 330,
            y: Math.max(10, Math.min(b.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), w(l, null);
  }
  Pt(() => () => clearTimeout(i));
  var d = sw();
  zt("scroll", sn, u);
  var h = Qe(d);
  kt(h, 23, () => t.faces, (x) => x.id, (x, m, b) => {
    var S = aw();
    let M;
    var O = f(S);
    F(
      (C, B, A) => {
        ce(S, "aria-pressed", C), ce(S, "aria-label", `Face ${e(b) + 1}${B ?? ""}`), M = Xe(S, 1, "svelte-1v0n1ex", null, M, A), ce(O, "src", `/f/${e(m).id ?? ""}`);
      },
      [
        () => a().has(e(m).id),
        () => a().has(e(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(m).id) })
      ]
    ), V("click", S, () => r()(e(m))), zt("pointerenter", S, (C) => c(C, e(m))), zt("pointerleave", S, u), y(x, S);
  });
  var v = p(h, 2);
  {
    var g = (x) => {
      var m = rw();
      let b;
      F(
        (S) => {
          ce(m, "src", S), b = Ht(m, "", b, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Ur(e(l).s)]
      ), y(x, m);
    };
    G(v, (x) => {
      e(l) && x(g);
    });
  }
  y(n, d), Ct();
}
It(["click"]);
const Fc = 40;
function ow(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const sr = (n) => n.trim().split(/\s+/).join(" ");
function lw(n, t, a, r) {
  return r.size ? { action: "name", name: sr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: sr(n), grp: t.grp };
}
const iw = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function cw(n) {
  return iw.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function vd(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var uw = /* @__PURE__ */ E('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), dw = /* @__PURE__ */ E('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), fw = /* @__PURE__ */ E('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function jc(n, t) {
  Ot(t, !0);
  let a = ae(t, "busy", 3, !1), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ $(Dt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      w(s, null), w(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      w(s, (await Gt.faces({ grp: t.group.grp })).faces, !0);
    } catch (A) {
      t.onfail(A);
    }
  }
  function i(A) {
    A.preventDefault(), sr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(lw(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = fw(), u = f(c);
  kt(u, 20, () => t.group.faces.slice(0, 8), (A) => A, (A, z) => {
    var N = uw();
    F(() => ce(N, "src", `/f/${z ?? ""}`)), y(A, N);
  });
  var d = p(u, 2), h = f(d), v = p(h, 2), g = p(d, 2), x = f(g), m = f(x), b = p(x, 2), S = f(b), M = p(b, 2), O = f(M), C = p(g, 2);
  {
    var B = (A) => {
      var z = dw(), N = f(z), I = f(N), k = p(N, 2);
      fd(k, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (R) => w(o, vd(e(o), R.id), !0)
      }), F((R) => j(I, R), [
        () => e(o).size ? `${wt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(A, z);
    };
    G(C, (A) => {
      e(s) && A(B);
    });
  }
  F(
    (A, z) => {
      ce(h, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ce(h, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), v.disabled = A, j(m, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ce(b, "aria-expanded", e(s) !== null), j(S, e(s) ? "Hide them" : "See them all"), M.disabled = a(), j(O, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !sr(e(r)),
      () => wt(t.group.photos)
    ]
  ), zt("submit", d, i), js(h, () => e(r), (A) => w(r, A)), V("click", b, l), V("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Ct();
}
It(["click"]);
var vw = /* @__PURE__ */ E('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), hw = /* @__PURE__ */ E('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), gw = /* @__PURE__ */ E('<p class="svelte-16n09hc">Loading…</p>'), pw = /* @__PURE__ */ E('<p class="svelte-16n09hc"> </p>'), mw = /* @__PURE__ */ E('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), bw = /* @__PURE__ */ E('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), _w = /* @__PURE__ */ E("<button> </button>"), ww = /* @__PURE__ */ E('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), yw = /* @__PURE__ */ E('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), kw = /* @__PURE__ */ E('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function xw(n, t) {
  Ot(t, !0);
  let a = ae(t, "busy", 3, !1), r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(Dt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ $(""), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(!1);
  Pt(() => {
    t.version;
    const k = t.person.id;
    let R = !0;
    return Gt.faces({ person: k }).then(
      (D) => {
        if (!R) return;
        w(r, D.faces);
        const U = new Set(e(r).map((K) => K.id));
        w(s, new Set([...e(s)].filter((K) => U.has(K))), !0);
      },
      (D) => R && t.onfail(D)
    ), () => R = !1;
  });
  const c = /* @__PURE__ */ Y(() => cw(e(r) ?? [])), u = (k) => w(s, vd(e(s), k.id), !0);
  async function d(k) {
    await t.onanswer(k) && (w(s, /* @__PURE__ */ new Set(), !0), w(o, ""));
  }
  async function h(k) {
    k.preventDefault();
    const R = sr(e(l));
    if (!R || R === t.person.name) return w(i, !1);
    const D = t.people.find((U) => U.id !== t.person.id && U.name.toLowerCase() === R.toLowerCase());
    D && !confirm(`${D.name} is already here. Make ${t.person.name} and ${D.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: R }) && w(i, !1);
  }
  function v() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const g = (k) => t.onanswer({ action: "yes", person: t.person.id, faces: k });
  var x = kw(), m = Qe(x), b = f(m);
  {
    var S = (k) => {
      var R = vw(), D = f(R);
      Kl(D);
      var U = p(D, 2), K = p(U, 2);
      F(() => U.disabled = a()), zt("submit", R, h), js(D, () => e(l), (fe) => w(l, fe)), V("click", K, () => w(i, !1)), y(k, R);
    }, M = (k) => {
      var R = hw(), D = Qe(R), U = f(D), K = p(D, 2), fe = f(K), ee = p(K, 2), re = p(ee, 2);
      F(
        (oe) => {
          j(U, t.person.name), j(fe, `See ${oe ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), re.disabled = a();
        },
        [() => wt(t.person.photos)]
      ), V("click", K, () => location.assign(`/?person=${t.person.id}`)), V("click", ee, () => (w(l, t.person.name, !0), w(i, !0))), V("click", re, v), y(k, R);
    };
    G(b, (k) => {
      e(i) ? k(S) : k(M, -1);
    });
  }
  var O = p(m, 2);
  {
    var C = (k) => {
      var R = gw();
      y(k, R);
    }, B = (k) => {
      var R = pw(), D = f(R);
      F(() => j(D, `No faces are ${t.person.name ?? ""}’s any more.`)), y(k, R);
    }, A = (k) => {
      var R = bw(), D = Qe(R);
      kt(D, 21, () => e(c), (fe) => fe.level, (fe, ee) => {
        var re = mw(), oe = f(re), he = p(oe), q = f(he);
        F(
          (Q) => {
            j(oe, `${e(ee).title ?? ""} `), j(q, Q);
          },
          [() => wt(e(ee).faces.length)]
        ), V("click", re, () => document.getElementById(e(ee).level)?.scrollIntoView({ behavior: "smooth" })), y(fe, re);
      });
      var U = p(D, 2), K = f(U);
      F(() => j(K, `Press the ones that are not ${t.person.name ?? ""}.`)), y(k, R);
    };
    G(O, (k) => {
      e(r) === null ? k(C) : e(c).length ? k(A, -1) : k(B, 1);
    });
  }
  var z = p(O, 2);
  kt(z, 17, () => e(c), (k) => k.level, (k, R) => {
    const D = /* @__PURE__ */ Y(() => e(R).faces.filter((te) => !e(s).has(te.id)).map((te) => te.id));
    var U = ww(), K = f(U), fe = f(K), ee = f(fe), re = p(fe, 2);
    {
      var oe = (te) => {
        var J = _w(), _e = f(J);
        F(() => {
          J.disabled = a() || !e(D).length, j(_e, e(D).length < e(R).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", J, () => g(e(D))), y(te, J);
      };
      G(re, (te) => {
        e(R).level !== "said" && te(oe);
      });
    }
    var he = p(K, 2), q = f(he), Q = p(he, 2);
    fd(Q, {
      get faces() {
        return e(R).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), F(() => {
      ce(U, "id", e(R).level), j(ee, e(R).title), j(q, e(R).about);
    }), y(k, U);
  });
  var N = p(z, 2);
  {
    var I = (k) => {
      var R = yw(), D = f(R), U = f(D), K = p(D, 2), fe = f(K), ee = p(K, 2), re = p(ee, 2), oe = p(re, 2);
      F(
        (he, q) => {
          j(U, he), K.disabled = a(), j(fe, `Not ${t.person.name ?? ""}`), re.disabled = q;
        },
        [
          () => wt(e(s).size),
          () => a() || !sr(e(o))
        ]
      ), zt("submit", R, (he) => {
        he.preventDefault(), sr(e(o)) && d({
          action: "name",
          name: sr(e(o)),
          faces: [...e(s)]
        });
      }), V("click", K, () => d({
        action: "not",
        person: t.person.id,
        faces: [...e(s)]
      })), js(ee, () => e(o), (he) => w(o, he)), V("click", oe, () => w(s, /* @__PURE__ */ new Set(), !0)), y(k, R);
    };
    G(N, (k) => {
      e(s).size && k(I);
    });
  }
  y(n, x), Ct();
}
It(["click"]);
var Sw = /* @__PURE__ */ E("<option></option>"), Mw = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert"> </p>'), Ew = /* @__PURE__ */ E('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Tw = /* @__PURE__ */ E('<p class="svelte-1rro77u">Loading…</p>'), Aw = /* @__PURE__ */ E('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Rw = /* @__PURE__ */ E('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Pw = /* @__PURE__ */ E('<img alt="" draggable="false" class="svelte-1rro77u"/>'), zw = /* @__PURE__ */ E('<span class="blank svelte-1rro77u"></span>'), Ow = /* @__PURE__ */ E('<span class="unsure svelte-1rro77u"> </span>'), Cw = /* @__PURE__ */ E('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Lw = /* @__PURE__ */ E('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Nw = /* @__PURE__ */ E('<div class="end svelte-1rro77u"><button> </button></div>'), Iw = /* @__PURE__ */ E('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Dw = /* @__PURE__ */ E("<button>Show more</button>"), Fw = /* @__PURE__ */ E("<button> </button>"), jw = /* @__PURE__ */ E('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Bw = /* @__PURE__ */ E('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Hw(n, t) {
  Ot(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(""), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(Dt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ $(Dt(Fc)), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(!1);
  const h = /* @__PURE__ */ Y(() => e(r)?.people.find((ee) => ee.id === e(i)) ?? null), v = /* @__PURE__ */ Y(() => ow(e(r)?.groups ?? [])), g = /* @__PURE__ */ Y(() => e(u) ? [...e(v).likely, ...e(v).others] : e(v).likely), x = (ee) => w(s, ee.message, !0);
  let m = 0;
  async function b() {
    clearTimeout(m);
    try {
      w(r, await Gt.people()), iu(l);
    } catch (ee) {
      x(ee);
    }
    e(r)?.matching && (m = setTimeout(b, 1200));
  }
  async function S(ee) {
    if (e(o)) return !1;
    w(o, !0), w(s, "");
    try {
      const { person: re } = await Gt.name(ee);
      return await b(), ee.action === "rename" && M(re, !0), !0;
    } catch (re) {
      return x(re), !1;
    } finally {
      w(o, !1);
    }
  }
  function M(ee, re = !1) {
    const oe = ee ? `/people?who=${ee}` : "/people";
    re ? history.replaceState(null, "", oe) : history.pushState(null, "", oe), w(i, ee, !0), scrollTo(0, 0);
  }
  dn(() => (b(), () => clearTimeout(m))), Pt(() => {
    document.title = e(h) ? `${e(h).name} · People` : "People";
  });
  var O = Bw();
  zt("popstate", sn, () => w(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var C = Qe(O);
  Yo(C, { title: "People" });
  var B = p(C, 2);
  kt(B, 21, () => e(r)?.people ?? [], (ee) => ee.id, (ee, re) => {
    var oe = Sw(), he = {};
    F(() => {
      he !== (he = e(re).name) && (oe.value = (oe.__value = e(re).name) ?? "");
    }), y(ee, oe);
  });
  var A = p(B, 2), z = f(A);
  {
    var N = (ee) => {
      var re = Mw(), oe = f(re);
      F(() => j(oe, `That did not work: ${e(s) ?? ""}`)), y(ee, re);
    };
    G(z, (ee) => {
      e(s) && ee(N);
    });
  }
  var I = p(z, 2);
  {
    var k = (ee) => {
      var re = Ew();
      y(ee, re);
    };
    G(I, (ee) => {
      e(r)?.failed && ee(k);
    });
  }
  var R = p(I, 2);
  {
    var D = (ee) => {
      var re = Fn(), oe = Qe(re);
      {
        var he = (q) => {
          var Q = Tw();
          y(q, Q);
        };
        G(oe, (q) => {
          e(s) || q(he);
        });
      }
      y(ee, re);
    }, U = (ee) => {
      var re = Aw();
      y(ee, re);
    }, K = (ee) => {
      var re = Rw(), oe = Qe(re), he = p(oe, 2);
      Fs(he, () => e(h).id, (q) => {
        xw(q, {
          get person() {
            return e(h);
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
          onanswer: S,
          onfail: x
        });
      }), V("click", oe, () => M(null)), y(ee, re);
    }, fe = (ee) => {
      var re = jw(), oe = Qe(re);
      {
        var he = (Me) => {
          var Ae = Lw();
          kt(Ae, 21, () => e(r).people, (Je) => Je.id, (Je, Ye) => {
            var tt = Cw(), it = f(tt);
            {
              var xt = (ut) => {
                var Et = Pw();
                F(() => ce(Et, "src", `/f/${e(Ye).face ?? ""}`)), y(ut, Et);
              }, Ne = (ut) => {
                var Et = zw();
                y(ut, Et);
              };
              G(it, (ut) => {
                e(Ye).face ? ut(xt) : ut(Ne, -1);
              });
            }
            var Ue = p(it, 2), ue = f(Ue), de = p(Ue, 2), Ee = f(de), Re = p(de, 2);
            {
              var ct = (ut) => {
                var Et = Ow(), Z = f(Et);
                F((se) => j(Z, `${se ?? ""} to check`), [() => wt(e(Ye).unsure)]), y(ut, Et);
              };
              G(Re, (ut) => {
                e(Ye).unsure && ut(ct);
              });
            }
            F(
              (ut) => {
                j(ue, e(Ye).name), j(Ee, `${ut ?? ""} ${e(Ye).photos === 1 ? "photo" : "photos"}`);
              },
              [() => wt(e(Ye).photos)]
            ), V("click", tt, () => M(e(Ye).id)), y(Je, tt);
          }), y(Me, Ae);
        };
        G(oe, (Me) => {
          e(r).people.length && Me(he);
        });
      }
      var q = p(oe, 2);
      {
        var Q = (Me) => {
          var Ae = Iw(), Je = p(f(Ae), 4);
          kt(Je, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (it) => it.grp, (it, xt) => {
            jc(it, {
              get group() {
                return e(xt);
              },
              get busy() {
                return e(o);
              },
              onanswer: S,
              onfail: x
            });
          });
          var Ye = p(Je, 2);
          {
            var tt = (it) => {
              var xt = Nw(), Ne = f(xt), Ue = f(Ne);
              F((ue) => j(Ue, `Show all ${ue ?? ""}`), [() => wt(e(v).pets.length)]), V("click", Ne, () => w(d, !0)), y(it, xt);
            };
            G(Ye, (it) => {
              e(v).pets.length > a && !e(d) && it(tt);
            });
          }
          y(Me, Ae);
        };
        G(q, (Me) => {
          e(v).pets.length && Me(Q);
        });
      }
      var te = p(q, 2), J = f(te), _e = f(J), Se = p(J, 2), me = f(Se);
      {
        var xe = (Me) => {
          var Ae = an("Finding more photos of the people you named…");
          y(Me, Ae);
        }, Te = (Me) => {
          var Ae = an();
          F((Je) => j(Ae, `${Je ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => wt(e(v).likely.length)]), y(Me, Ae);
        }, Fe = (Me) => {
          var Ae = an("Everybody you seem to know has a name.");
          y(Me, Ae);
        };
        G(me, (Me) => {
          e(r).matching ? Me(xe) : e(v).likely.length ? Me(Te, 1) : Me(Fe, -1);
        });
      }
      var ge = p(Se, 2);
      kt(ge, 17, () => e(g).slice(0, e(c)), (Me) => Me.grp, (Me, Ae) => {
        jc(Me, {
          get group() {
            return e(Ae);
          },
          get busy() {
            return e(o);
          },
          onanswer: S,
          onfail: x
        });
      });
      var ze = p(ge, 2), ne = f(ze);
      {
        var we = (Me) => {
          var Ae = Dw();
          V("click", Ae, () => w(c, e(c) + Fc)), y(Me, Ae);
        };
        G(ne, (Me) => {
          e(g).length > e(c) && Me(we);
        });
      }
      var Ge = p(ne, 2);
      {
        var st = (Me) => {
          var Ae = Fw(), Je = f(Ae);
          F((Ye) => j(Je, `Include ${Ye ?? ""} who look like strangers`), [() => wt(e(v).others.length)]), V("click", Ae, () => w(u, !0)), y(Me, Ae);
        };
        G(Ge, (Me) => {
          e(v).others.length && !e(u) && Me(st);
        });
      }
      F(() => j(_e, e(r).people.length ? "Who else is here" : "Who is here")), y(ee, re);
    };
    G(R, (ee) => {
      e(r) === null ? ee(D) : e(r).ready ? e(h) ? ee(K, 2) : ee(fe, -1) : ee(U, 1);
    });
  }
  y(n, O), Ct();
}
It(["click"]);
_h();
ri();
const qw = { "/add": mg, "/people": Hw, "/out": nw };
qf(qw[location.pathname] ?? O_, { target: document.getElementById("app") });
