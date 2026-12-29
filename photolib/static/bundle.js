var Do = Array.isArray, md = Array.prototype.indexOf, wo = Array.prototype.includes, Fo = Array.from, bd = Object.defineProperty, Ur = Object.getOwnPropertyDescriptor, _d = Object.getOwnPropertyDescriptors, Bc = Object.prototype, wd = Array.prototype, ql = Object.getPrototypeOf, _i = Object.isExtensible;
function yd(n) {
  return typeof n == "function";
}
const Bt = () => {
};
function kd(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Hc() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function Yl(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function kr(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Mn = 2, Jr = 4, jo = 8, qc = 1 << 24, ea = 16, na = 32, Ka = 64, _l = 128, ta = 512, _n = 1024, wn = 2048, va = 4096, Nn = 8192, Kn = 16384, Rr = 32768, wl = 1 << 25, Ga = 65536, yo = 1 << 17, xd = 1 << 18, as = 1 << 19, Sd = 1 << 20, Ma = 1 << 25, Tr = 65536, ko = 1 << 21, Wr = 1 << 22, or = 1 << 23, xr = Symbol("$state"), Md = Symbol("legacy props"), Ed = Symbol(""), Yc = Symbol("attributes"), yl = Symbol("class"), kl = Symbol("style"), xl = Symbol("text"), fo = Symbol("form reset"), Bs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Td = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Uc(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Ad() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Rd(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Pd(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function zd() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Od(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Cd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ld(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Nd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Id() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Dd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Fd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const jd = 1, Bd = 2, Wc = 4, Hd = 8, qd = 16, Yd = 1, Ud = 4, Wd = 8, Kd = 16, Gd = 1, Vd = 2, Xd = 4, Kc = 1, Jd = 2, bn = Symbol("uninitialized"), Zd = "http://www.w3.org/1999/xhtml";
function Qd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function $d() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ef() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Gc(n) {
  return n === this.v;
}
function tf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Vc(n) {
  return !tf(n, this.v);
}
const nf = [];
function wi(n, t = !1, a = !1) {
  return vo(n, /* @__PURE__ */ new Map(), "", nf, null, a);
}
function vo(n, t, a, r, s = null, o = !1) {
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
    if (Do(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = vo(u, t, a, r, null, o));
      }
      return i;
    }
    if (ql(n) === Bc) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = vo(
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
      return vo(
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
function Zr(n) {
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
let wr = [];
function Jc() {
  var n = wr;
  wr = [], kd(n);
}
function ua(n) {
  if (wr.length === 0 && !zs) {
    var t = wr;
    queueMicrotask(() => {
      t === wr && Jc();
    });
  }
  wr.push(n);
}
function af() {
  for (; wr.length > 0; )
    Jc();
}
function Zc(n) {
  var t = Nt;
  if (t === null)
    return jt.f |= or, n;
  if ((t.f & Rr) === 0 && (t.f & Jr) === 0)
    throw n;
  rr(n, t);
}
function rr(n, t) {
  if (!(t !== null && (t.f & Kn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & _l) !== 0) {
        if ((t.f & Rr) === 0)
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
const rf = -7169;
function un(n, t) {
  n.f = n.f & rf | t;
}
function Ul(n) {
  (n.f & ta) !== 0 || n.deps === null ? un(n, _n) : un(n, va);
}
function Qc(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Mn) === 0 || (t.f & Tr) === 0 || (t.f ^= Tr, Qc(
        /** @type {Derived} */
        t.deps
      ));
}
function $c(n, t, a) {
  (n.f & wn) !== 0 ? t.add(n) : (n.f & va) !== 0 && a.add(n), Qc(n.deps), un(n, _n);
}
let no = !1;
function sf(n) {
  var t = no;
  try {
    return no = !1, [n(), no];
  } finally {
    no = t;
  }
}
function Wl(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, ua(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let yi = !1;
function of() {
  yi || (yi = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[fo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function lf(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  Ys(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function Aa(n) {
  var t = jt, a = Nt;
  aa(null), Ta(null);
  try {
    return n();
  } finally {
    aa(t), Ta(a);
  }
}
function cf(n, t, a, r = a) {
  n.addEventListener(t, () => Aa(a));
  const s = (
    /** @type {any} */
    n[fo]
  );
  s ? n[fo] = () => {
    s(), r(!0);
  } : n[fo] = () => r(!0), of();
}
function eu(n) {
  let t = 0, a = Ar(0), r;
  return () => {
    Xl() && (e(a), Bo(() => (t === 0 && (r = fn(() => n(() => Os(a)))), t += 1, () => {
      ua(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, Os(a));
      });
    })));
  };
}
var uf = Ga | as;
function df(n, t, a, r) {
  new ff(n, t, a, r);
}
class ff {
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
  #b = eu(() => (this.#d = Ar(this.#g), () => {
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
      l.b = this, l.f |= _l, r(o);
    }, this.parent = /** @type {Effect} */
    Nt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = ss(() => {
      this.#v();
    }, uf);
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
    ua(s), a && (this.#i = Qn(() => {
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
        ef();
        return;
      }
      a = !0, r && Fd(), this.#i !== null && Mr(this.#i, () => {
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
    t && (this.is_pending = !0, this.#a = Qn(() => t(this.#e)), ua(() => {
      var a = this.#s = document.createDocumentFragment(), r = Ya();
      a.append(r), this.#o = this.#h(() => Qn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, Mr(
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
        Zl(this.#o, t);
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
    var a = Nt, r = jt, s = An;
    Ta(this.#r), aa(this.#r), Zr(this.#r.ctx);
    try {
      return lr.ensure(), t();
    } catch (o) {
      return Zc(o), null;
    } finally {
      Ta(a), aa(r), Zr(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && Mr(this.#a, () => {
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
    this.#x(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, ua(() => {
      this.#u = !1, this.#d && Qr(this.#d, this.#g);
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
    this.#o && (Hn(this.#o), this.#o = null), this.#a && (Hn(this.#a), this.#a = null), this.#i && (Hn(this.#i), this.#i = null);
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
            i.b = this, i.f |= _l, a(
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
    ua(() => {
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
function vf(n, t, a, r) {
  const s = Ls;
  var o = n.filter((g) => !g.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Nt
  ), c = hf(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Kn) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (x) {
        rr(x, i);
      }
      xo();
    }
  }
  var h = tu();
  if (a.length === 0) {
    u.then(() => d([])).finally(h);
    return;
  }
  function v() {
    Promise.all(a.map((g) => /* @__PURE__ */ gf(g))).then(d).catch((g) => rr(g, i)).finally(h);
  }
  u ? u.then(() => {
    c(), v(), xo();
  }) : v();
}
function hf() {
  var n = (
    /** @type {Effect} */
    Nt
  ), t = jt, a = An, r = (
    /** @type {Batch} */
    Lt
  );
  return function(o = !0) {
    Ta(n), aa(t), Zr(a), o && (n.f & Kn) === 0 && (r?.activate(), r?.apply());
  };
}
function xo(n = !0) {
  Ta(null), aa(null), Zr(null), n && Lt?.deactivate();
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
function Ls(n) {
  var t = Mn | wn;
  return Nt !== null && (Nt.f |= as), {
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
const Ms = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function gf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Nt
  );
  r === null && Ad();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = Ar(
    /** @type {V} */
    bn
  ), l = !jt, i = /* @__PURE__ */ new Set();
  return Pf(() => {
    var c = (
      /** @type {Effect} */
      Nt
    ), u = Hc();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (g) => {
        g !== Bs && u.reject(g);
      }).finally(xo);
    } catch (g) {
      u.reject(g), xo();
    }
    var d = (
      /** @type {Batch} */
      Lt
    );
    if (l) {
      if ((c.f & Rr) !== 0)
        var h = tu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(Ms);
      else
        for (const g of i.values())
          g.reject(Ms);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (g, x = void 0) => {
      h?.(), i.delete(u), x !== Ms && (d.activate(), x ? (o.f |= or, Qr(o, x)) : ((o.f & or) !== 0 && (o.f ^= or), Qr(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Ys(() => {
    for (const c of i)
      c.reject(Ms);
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
function q(n) {
  const t = /* @__PURE__ */ Ls(n);
  return wu(t), t;
}
// @__NO_SIDE_EFFECTS__
function Hs(n) {
  const t = /* @__PURE__ */ Ls(n);
  return t.equals = Vc, t;
}
function pf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      Hn(
        /** @type {Effect} */
        t[a]
      );
  }
}
function Kl(n) {
  var t, a = Nt, r = n.parent;
  if (!Va && r !== null && n.v !== bn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (Kn | Nn)) !== 0)
    return Qd(), n.v;
  Ta(r);
  try {
    n.f &= ~Tr, pf(n), t = Su(n);
  } finally {
    Ta(a);
  }
  return t;
}
function nu(n) {
  var t = Kl(n);
  if (!n.equals(t) && (n.wv = ku(), (!Lt?.is_fork || n.deps === null) && (Lt !== null ? (Lt.capture(n, t, !0), Sl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    un(n, _n);
    return;
  }
  Va || (da !== null ? (Xl() || Lt?.is_fork) && da.set(n, t) : Ul(n));
}
function mf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && Aa(() => {
        t.ac.abort(Bs), t.ac = null;
      }), t.fn !== null && (t.teardown = Bt), Ns(t, 0), Jl(t));
}
function au(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && $r(t);
}
let Zo = null, Lr = null, Lt = null, Sl = null, da = null, Ml = null, zs = !1, Qo = !1, Hr = null, ho = null;
var ki = 0;
let bf = 1;
class lr {
  id = bf++;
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
    Lr === null ? Zo = Lr = this : (Lr.#t = this, this.#n = Lr), Lr = this;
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
        un(s, va), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, ki++ > 1e3 && (this.#h(), wf());
    for (const c of this.#c)
      this.#u.delete(c), un(c, wn), this.schedule(c);
    for (const c of this.#u)
      un(c, va), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Hr = [], r = [], s = ho = [];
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
    if (Hr = null, ho = null, this.#b()) {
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
    this.#l.clear(), Sl = this, xi(r), xi(a), Sl = null, this.#i?.resolve();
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
      var o = s.f, l = (o & (na | Ka)) !== 0, i = l && (o & _n) !== 0, c = i || (o & Nn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= _n : (o & Jr) !== 0 ? a.push(s) : Us(s) && ((o & ea) !== 0 && this.#u.add(s), $r(s));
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
      if (s !== null && !((r.f & Mn) !== 0 && (r.f & (wn | va)) === 0))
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
            o & (Wr | ea) && !this.async_deriveds.has(l) && (this.#u.delete(l), un(l, wn), this.schedule(l));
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
    t.v !== bn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & or) === 0 && (this.current.set(t, [a, r]), da?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Lt = this;
  }
  deactivate() {
    Lt = null, da = null;
  }
  flush() {
    try {
      Qo = !0, Lt = this, this.#m();
    } finally {
      ki = 0, Ml = null, Hr = null, ho = null, Qo = !1, Lt = null, da = null, Sr.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(Ms);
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
                (g.f & (ea | Wr)) !== 0 ? h.schedule(g) : h.#v([g]);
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
              (v.f & (Kn | Nn | yo)) === 0 && Gl(v, u, i) && ((v.f & (Wr | ea)) !== 0 ? (un(v, wn), h.schedule(v)) : h.#c.add(v));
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
    this.#d || (this.#d = !0, ua(() => {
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
      !Qo && !zs && ua(() => {
        t.#e || t.flush();
      });
    }
    return Lt;
  }
  apply() {
    {
      da = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ml = t, t.b?.is_pending && (t.f & (Jr | jo | qc)) !== 0 && (t.f & Rr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Hr !== null && a === Nt && (jt === null || (jt.f & Mn) === 0))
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
      t === null ? Zo = a : t.#t = a, a === null ? Lr = t : a.#n = t, this.linked = !1;
    }
  }
}
function _f(n) {
  var t = zs;
  zs = !0;
  try {
    for (var a; ; ) {
      if (af(), Lt === null)
        return (
          /** @type {T} */
          a
        );
      Lt.flush();
    }
  } finally {
    zs = t;
  }
}
function wf() {
  try {
    Cd();
  } catch (n) {
    rr(n, Ml);
  }
}
let Da = null;
function xi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (Kn | Nn)) === 0 && Us(r) && (Da = /* @__PURE__ */ new Set(), $r(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && mu(r), Da?.size > 0)) {
        Sr.clear();
        for (const s of Da) {
          if ((s.f & (Kn | Nn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Da.has(l) && (Da.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Kn | Nn)) === 0 && $r(c);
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
      ) : (o & (Wr | ea)) !== 0 && (o & wn) === 0 && Gl(s, t, r) && (un(s, wn), Vl(
        /** @type {Effect} */
        s
      ));
    }
}
function Gl(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (wo.call(t, s))
        return !0;
      if ((s.f & Mn) !== 0 && Gl(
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
function Vl(n) {
  Lt.schedule(n);
}
function su(n, t) {
  if (!((n.f & na) !== 0 && (n.f & _n) !== 0)) {
    (n.f & wn) !== 0 ? t.d.push(n) : (n.f & va) !== 0 && t.m.push(n), un(n, _n);
    for (var a = n.first; a !== null; )
      su(a, t), a = a.next;
  }
}
function ou(n) {
  un(n, _n);
  for (var t = n.first; t !== null; )
    ou(t), t = t.next;
}
let So = /* @__PURE__ */ new Set();
const Sr = /* @__PURE__ */ new Map();
let lu = !1;
function Ar(n, t) {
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
function ee(n, t) {
  const a = Ar(n);
  return wu(a), a;
}
// @__NO_SIDE_EFFECTS__
function yf(n, t = !1, a = !0) {
  const r = Ar(n);
  return t || (r.equals = Vc), r;
}
function w(n, t, a = !1) {
  jt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!fa || (jt.f & yo) !== 0) && Xc() && (jt.f & (Mn | ea | Wr | yo)) !== 0 && (Ea === null || !Ea.has(n)) && Dd();
  let r = a ? Ft(t) : t;
  return Qr(n, r, ho);
}
function Qr(n, t, a = null) {
  if (!n.equals(t)) {
    Sr.set(n, Va ? t : n.v);
    var r = lr.ensure();
    if (r.capture(n, t), (n.f & Mn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & wn) !== 0 && Kl(s), da === null && Ul(s);
    }
    n.wv = ku(), cu(n, wn, a), Nt !== null && (Nt.f & _n) !== 0 && (Nt.f & (na | Ka)) === 0 && (Jn === null ? Cf([n]) : Jn.push(n)), !r.is_fork && So.size > 0 && !lu && kf();
  }
  return t;
}
function kf() {
  lu = !1;
  for (const n of So) {
    (n.f & _n) !== 0 && un(n, va);
    let t;
    try {
      t = Us(n);
    } catch {
      t = !0;
    }
    t && $r(n);
  }
  So.clear();
}
function iu(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return w(n, a), r;
}
function Os(n) {
  w(n, n.v + 1);
}
function cu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & wn) === 0;
      if (c && un(l, t), (i & yo) !== 0)
        So.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Mn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        da?.delete(u), (i & Tr) === 0 && (i & ta && (Nt === null || (Nt.f & ko) === 0) && (l.f |= Tr), cu(u, va, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & ea) !== 0 && Da !== null && Da.add(d), a !== null ? a.push(d) : Vl(d);
      }
    }
}
function Ft(n) {
  if (typeof n != "object" || n === null || xr in n)
    return n;
  const t = ql(n);
  if (t !== Bc && t !== wd)
    return n;
  var a = /* @__PURE__ */ new Map(), r = Do(n), s = /* @__PURE__ */ ee(0), o = Er, l = (i) => {
    if (Er === o)
      return i();
    var c = jt, u = Er;
    aa(null), Ei(o);
    var d = i();
    return aa(c), Ei(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ ee(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Nd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var h = /* @__PURE__ */ ee(u.value);
          return a.set(c, h), h;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ee(bn));
            a.set(c, d), Os(s);
          }
        } else
          w(u, bn), Os(s);
        return !0;
      },
      get(i, c, u) {
        if (c === xr)
          return n;
        var d = a.get(c), h = c in i;
        if (d === void 0 && (!h || Ur(i, c)?.writable) && (d = l(() => {
          var g = Ft(h ? i[c] : bn), x = /* @__PURE__ */ ee(g);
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
        if (c === xr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== bn || Reflect.has(i, c);
        if (u !== void 0 || Nt !== null && (!d || Ur(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Ft(i[c]) : bn, g = /* @__PURE__ */ ee(v);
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
            x !== void 0 ? w(x, bn) : g in i && (x = l(() => /* @__PURE__ */ ee(bn)), a.set(g + "", x));
          }
        if (h === void 0)
          (!v || Ur(i, c)?.writable) && (h = l(() => /* @__PURE__ */ ee(void 0)), w(h, Ft(u)), a.set(c, h));
        else {
          v = h.v !== bn;
          var m = l(() => Ft(u));
          w(h, m);
        }
        var b = Reflect.getOwnPropertyDescriptor(i, c);
        if (b?.set && b.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(c);
            Number.isInteger(M) && M >= k.v && w(k, M + 1);
          }
          Os(s);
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
        Id();
      }
    }
  );
}
function Si(n) {
  try {
    if (n !== null && typeof n == "object" && xr in n)
      return n[xr];
  } catch {
  }
  return n;
}
function xf(n, t) {
  return Object.is(Si(n), Si(t));
}
var sn, uu, du, fu, vu;
function Sf() {
  if (sn === void 0) {
    sn = window, uu = document, du = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    fu = Ur(t, "firstChild").get, vu = Ur(t, "nextSibling").get, _i(n) && (n[yl] = void 0, n[Yc] = null, n[kl] = void 0, n.__e = void 0), _i(a) && (a[xl] = void 0);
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
function qs(n) {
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
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ qs(a) : a;
  }
}
function p(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ qs(r);
  return r;
}
function Mf(n) {
  n.textContent = "";
}
function hu() {
  return !1;
}
function Ef(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Tf(n) {
  Nt === null && (jt === null && Od(), zd()), Va && Pd();
}
function Af(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function Xa(n, t) {
  var a = Nt;
  a !== null && (a.f & Nn) !== 0 && (n |= Nn);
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
  if ((n & Jr) !== 0)
    Hr !== null ? Hr.push(r) : lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      $r(r);
    } catch (l) {
      throw Hn(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & as) === 0 && (s = s.first, (n & ea) !== 0 && (n & Ga) !== 0 && s !== null && (s.f |= Ga));
  }
  if (s !== null && (s.parent = a, a !== null && Af(s, a), jt !== null && (jt.f & Mn) !== 0 && (n & Ka) === 0)) {
    var o = (
      /** @type {Derived} */
      jt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Xl() {
  return jt !== null && !fa;
}
function Ys(n) {
  const t = Xa(jo, null);
  return un(t, _n), t.teardown = n, t;
}
function Pt(n) {
  Tf();
  var t = (
    /** @type {Effect} */
    Nt.f
  ), a = !jt && (t & na) !== 0 && An !== null && !An.i;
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
  return Xa(Jr | Sd, n);
}
function Rf(n) {
  lr.ensure();
  const t = Xa(Ka | as, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? Mr(t, () => {
      Hn(t), r(void 0);
    }) : (Hn(t), r(void 0));
  });
}
function rs(n) {
  return Xa(Jr, n);
}
function Pf(n) {
  return Xa(Wr | as, n);
}
function Bo(n, t = 0) {
  return Xa(jo | t, n);
}
function D(n, t = [], a = [], r = []) {
  vf(r, t, a, (s) => {
    Xa(jo, () => {
      n(...s.map(e));
    });
  });
}
function ss(n, t = 0) {
  var a = Xa(ea | t, n);
  return a;
}
function Qn(n) {
  return Xa(na | as, n);
}
function pu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = Va, r = jt;
    Mi(!0), aa(null);
    try {
      t.call(null);
    } finally {
      Mi(a), aa(r);
    }
  }
}
function Jl(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && Aa(() => {
      s.abort(Bs);
    });
    var r = a.next;
    (a.f & Ka) !== 0 ? a.parent = null : Hn(a, t), a = r;
  }
}
function zf(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & na) === 0 && Hn(t), t = a;
  }
}
function Hn(n, t = !0) {
  var a = !1;
  (t || (n.f & xd) !== 0) && n.nodes !== null && n.nodes.end !== null && (Of(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= wl, Jl(n, t && !a), Ns(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  pu(n), n.f ^= wl, n.f |= Kn;
  var s = n.parent;
  s !== null && s.first !== null && mu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Of(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ qs(n);
    n.remove(), n = a;
  }
}
function mu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function Mr(n, t, a = !0) {
  var r = [];
  bu(n, r, !0);
  var s = () => {
    a && Hn(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function bu(n, t, a) {
  if ((n.f & Nn) === 0) {
    n.f ^= Nn;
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
function Mo(n) {
  _u(n, !0);
}
function _u(n, t) {
  if ((n.f & Nn) !== 0) {
    n.f ^= Nn, (n.f & _n) === 0 && (un(n, wn), lr.ensure().schedule(n));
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
function Zl(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ qs(a);
      t.append(a), a = s;
    }
}
let go = !1, Va = !1;
function Mi(n) {
  Va = n;
}
let jt = null, fa = !1;
function aa(n) {
  jt = n;
}
let Nt = null;
function Ta(n) {
  Nt = n;
}
let Ea = null;
function wu(n) {
  jt !== null && (Ea ??= /* @__PURE__ */ new Set()).add(n);
}
let jn = null, Wn = 0, Jn = null;
function Cf(n) {
  Jn = n;
}
let yu = 1, yr = 0, Er = yr;
function Ei(n) {
  Er = n;
}
function ku() {
  return ++yu;
}
function Us(n) {
  var t = n.f;
  if ((t & wn) !== 0)
    return !0;
  if (t & Mn && (n.f &= ~Tr), (t & va) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Us(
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
    da === null && un(n, _n);
  }
  return !1;
}
function xu(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(Ea !== null && Ea.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Mn) !== 0 ? xu(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? un(o, wn) : (o.f & _n) !== 0 && un(o, va), Vl(
        /** @type {Effect} */
        o
      ));
    }
}
function Su(n) {
  var t = jn, a = Wn, r = Jn, s = jt, o = Ea, l = An, i = fa, c = Er, u = n.f;
  jn = /** @type {null | Value[]} */
  null, Wn = 0, Jn = null, jt = (u & (na | Ka)) === 0 ? n : null, Ea = null, Zr(n.ctx), fa = !1, Er = ++yr, n.ac !== null && (Aa(() => {
    n.ac.abort(Bs);
  }), n.ac = null);
  try {
    n.f |= ko;
    var d = (
      /** @type {Function} */
      n.fn
    ), h = d();
    n.f |= Rr;
    var v = n.deps, g = Lt?.is_fork;
    if (jn !== null) {
      var x;
      if (g || Ns(n, Wn), v !== null && Wn > 0)
        for (v.length = Wn + jn.length, x = 0; x < jn.length; x++)
          v[Wn + x] = jn[x];
      else
        n.deps = v = jn;
      if (Xl() && (n.f & ta) !== 0)
        for (x = Wn; x < v.length; x++)
          (v[x].reactions ??= []).push(n);
    } else !g && v !== null && Wn < v.length && (Ns(n, Wn), v.length = Wn);
    if (Xc() && Jn !== null && !fa && v !== null && (n.f & (Mn | va | wn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Jn.length; x++)
        xu(
          Jn[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (yr++, s.deps !== null)
        for (let m = 0; m < a; m += 1)
          s.deps[m].rv = yr;
      if (t !== null)
        for (const m of t)
          m.rv = yr;
      Jn !== null && (r === null ? r = Jn : r.push(.../** @type {Source[]} */
      Jn));
    }
    return (n.f & or) !== 0 && (n.f ^= or), h;
  } catch (m) {
    return Zc(m);
  } finally {
    n.f ^= ko, jn = t, Wn = a, Jn = r, jt = s, Ea = o, Zr(l), fa = i, Er = c;
  }
}
function Lf(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = md.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Mn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (jn === null || !wo.call(jn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & ta) !== 0 && (o.f ^= ta, o.f &= ~Tr), o.v !== bn && Ul(o), o.ac !== null && Aa(() => {
      o.ac.abort(Bs), o.ac = null, un(o, wn);
    }), mf(o), Ns(o, 0);
  }
}
function Ns(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Lf(n, a[r]);
}
function $r(n) {
  var t = n.f;
  if ((t & Kn) === 0) {
    un(n, _n);
    var a = Nt, r = go;
    Nt = n, go = (t & (na | Ka)) === 0;
    try {
      (t & (ea | qc)) !== 0 ? zf(n) : Jl(n), pu(n);
      var s = Su(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = yu;
      var o;
    } finally {
      go = r, Nt = a;
    }
  }
}
async function ir() {
  await Promise.resolve(), _f();
}
function e(n) {
  var t = n.f, a = (t & Mn) !== 0;
  if (jt !== null && !fa) {
    var r = Nt !== null && (Nt.f & Kn) !== 0;
    if (!r && (Ea === null || !Ea.has(n))) {
      var s = jt.deps;
      if ((jt.f & ko) !== 0)
        n.rv < yr && (n.rv = yr, jn === null && s !== null && s[Wn] === n ? Wn++ : jn === null ? jn = [n] : jn.push(n));
      else {
        jt.deps ??= [], wo.call(jt.deps, n) || jt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [jt] : wo.call(o, jt) || o.push(jt);
      }
    }
  }
  if (Va && Sr.has(n))
    return Sr.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (Va) {
      var i = l.v;
      return ((l.f & _n) === 0 && l.reactions !== null || Eu(l)) && (i = Kl(l)), Sr.set(l, i), i;
    }
    var c = (l.f & ta) === 0 && !fa && jt !== null && (go || (jt.f & ta) !== 0), u = (l.f & Rr) === 0;
    Us(l) && (c && (l.f |= ta), nu(l)), c && !u && (au(l), Mu(l));
  }
  if (da?.has(n))
    return da.get(n);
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
    if (Sr.has(t) || (t.f & Mn) !== 0 && Eu(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function fn(n) {
  var t = fa;
  try {
    return fa = !0, n();
  } finally {
    fa = t;
  }
}
const Nf = ["touchstart", "touchmove"];
function If(n) {
  return Nf.includes(n);
}
const Es = Symbol("events"), Tu = /* @__PURE__ */ new Set(), El = /* @__PURE__ */ new Set();
function Au(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Tl.call(t, o), !o.cancelBubble)
      return Aa(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? ua(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Df(n, t, a, r = {}) {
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
  t instanceof HTMLMediaElement) && Ys(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[Es] ??= {})[n] = a;
}
function It(n) {
  for (var t = 0; t < n.length; t++)
    Tu.add(n[t]);
  for (var a of El)
    a(n);
}
let Ti = null;
function Tl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Ti = n;
  var l = 0, i = Ti === n && n[Es];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[Es] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    bd(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = jt, h = Nt;
    aa(null), Ta(null);
    try {
      for (var v, g = []; o !== null && o !== t; ) {
        try {
          var x = o[Es]?.[r];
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
      n[Es] = t, delete n.currentTarget, aa(d), Ta(h);
    }
  }
}
const Ff = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function jf(n) {
  return (
    /** @type {string} */
    Ff?.createHTML(n) ?? n
  );
}
function Ru(n) {
  var t = Ef("template");
  return t.innerHTML = jf(n.replaceAll("<!>", "<!---->")), t.content;
}
function es(n, t) {
  var a = (
    /** @type {Effect} */
    Nt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(n, t) {
  var a = (t & Kc) !== 0, r = (t & Jd) !== 0, s, o = !n.startsWith("<!>");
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
      es(i, c);
    } else
      es(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Bf(n, t, a = "svg") {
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
      es(d, h);
    } else
      es(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function qn(n, t) {
  return /* @__PURE__ */ Bf(n, t, "svg");
}
function an(n = "") {
  {
    var t = Ya(n + "");
    return es(t, t), t;
  }
}
function Bn() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = Ya();
  return n.append(t, a), es(t, a), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Al = !0;
function F(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[xl] ??= n.nodeValue) && (n[xl] = a, n.nodeValue = `${a}`);
}
function Hf(n, t) {
  return qf(n, t);
}
const ao = /* @__PURE__ */ new Map();
function qf(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Sf();
  var c = void 0, u = Rf(() => {
    var d = a ?? t.appendChild(Ya());
    df(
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
        o && (x.c = o), s && (r.$$events = s), Al = l, c = n(g, r) || {}, Al = !0, Ct();
      },
      i
    );
    var h = /* @__PURE__ */ new Set(), v = (g) => {
      for (var x = 0; x < g.length; x++) {
        var m = g[x];
        if (!h.has(m)) {
          h.add(m);
          var b = If(m);
          for (const z of [t, document]) {
            var k = ao.get(z);
            k === void 0 && (k = /* @__PURE__ */ new Map(), ao.set(z, k));
            var M = k.get(m);
            M === void 0 ? (z.addEventListener(m, Tl, { passive: b }), k.set(m, 1)) : k.set(m, M + 1);
          }
        }
      }
    };
    return v(Fo(Tu)), El.add(v), () => {
      for (var g of h)
        for (const b of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            ao.get(b)
          ), m = (
            /** @type {number} */
            x.get(g)
          );
          --m == 0 ? (b.removeEventListener(g, Tl), x.delete(g), x.size === 0 && ao.delete(b)) : x.set(g, m);
        }
      El.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Yf.set(c, u), c;
}
let Yf = /* @__PURE__ */ new WeakMap();
class Ho {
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
        Mo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Mo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (Hn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Zl(l, u), u.append(Ya()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Hn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), Mr(l, i, !1)) : i();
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
      a.includes(r) || (Hn(s.effect), this.#t.delete(r));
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
  var r = new Ho(n), s = a ? Ga : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  ss(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Uf = Symbol("NaN");
function Is(n, t, a) {
  var r = new Ho(n);
  ss(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Uf), r.ensure(s, a);
  });
}
function ca(n, t) {
  return t;
}
function Wf(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let h = t[i];
    Mr(
      h,
      () => {
        if (o) {
          if (o.pending.delete(h), o.done.add(h), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Rl(n, Fo(o.done)), v.delete(o), v.size === 0 && (n.outrogroups = null);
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
      Mf(d), d.append(u), n.items.clear();
    }
    Rl(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Rl(n, t, a = !0) {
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
      o.f |= Ma;
      const l = document.createDocumentFragment();
      Zl(o, l);
    } else
      Hn(t[s], a);
  }
}
var Ai;
function kt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Wc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(Ya());
  }
  var d = null, h = /* @__PURE__ */ Hs(() => {
    var z = a();
    return (
      /** @type {V[]} */
      Do(z) ? z : z == null ? [] : Fo(z)
    );
  }), v, g = /* @__PURE__ */ new Map(), x = !0;
  function m(z) {
    (M.effect.f & Kn) === 0 && (M.pending.delete(z), M.fallback = d, Kf(M, v, l, t, r), d !== null && (v.length === 0 ? (d.f & Ma) === 0 ? Mo(d) : (d.f ^= Ma, Ts(d, null, l)) : Mr(d, () => {
      d = null;
    })));
  }
  function b(z) {
    M.pending.delete(z);
  }
  var k = ss(() => {
    v = /** @type {V[]} */
    e(h);
    for (var z = v.length, N = /* @__PURE__ */ new Set(), B = (
      /** @type {Batch} */
      Lt
    ), R = hu(), E = 0; E < z; E += 1) {
      var O = v[E], C = r(O, E), S = x ? null : i.get(C);
      S ? (S.v && Qr(S.v, O), S.i && Qr(S.i, E), R && B.unskip_effect(S.e)) : (S = Gf(
        i,
        x ? l : Ai ??= Ya(),
        O,
        C,
        E,
        s,
        t,
        a
      ), x || (S.e.f |= Ma), i.set(C, S)), N.add(C);
    }
    if (z === 0 && o && !d && (x ? d = Qn(() => o(l)) : (d = Qn(() => o(Ai ??= Ya())), d.f |= Ma)), z > N.size && Rd(), !x)
      if (g.set(B, N), R) {
        for (const [L, j] of i)
          N.has(L) || B.skip_effect(j.e);
        B.oncommit(m), B.ondiscard(b);
      } else
        m(B);
    e(h);
  }), M = { effect: k, items: i, pending: g, outrogroups: null, fallback: d };
  x = !1;
}
function ks(n) {
  for (; n !== null && (n.f & na) === 0; )
    n = n.next;
  return n;
}
function Kf(n, t, a, r, s) {
  var o = (r & Hd) !== 0, l = t.length, i = n.items, c = ks(n.effect.first), u, d = null, h, v = [], g = [], x, m, b, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], m = s(x, k), b = /** @type {EachItem} */
      i.get(m).e, (b.f & Ma) === 0 && (b.nodes?.a?.measure(), (h ??= /* @__PURE__ */ new Set()).add(b));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], m = s(x, k), b = /** @type {EachItem} */
    i.get(m).e, n.outrogroups !== null)
      for (const S of n.outrogroups)
        S.pending.delete(b), S.done.delete(b);
    if ((b.f & Nn) !== 0 && (Mo(b), o && (b.nodes?.a?.unfix(), (h ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & Ma) !== 0)
      if (b.f ^= Ma, b === c)
        Ts(b, null, a);
      else {
        var M = d ? d.next : c;
        b === n.effect.last && (n.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), tr(n, d, b), tr(n, b, M), Ts(b, M, a), d = b, v = [], g = [], c = ks(d.next);
        continue;
      }
    if (b !== c) {
      if (u !== void 0 && u.has(b)) {
        if (v.length < g.length) {
          var z = g[0], N;
          d = z.prev;
          var B = v[0], R = v[v.length - 1];
          for (N = 0; N < v.length; N += 1)
            Ts(v[N], z, a);
          for (N = 0; N < g.length; N += 1)
            u.delete(g[N]);
          tr(n, B.prev, R.next), tr(n, d, B), tr(n, R, z), c = z, d = R, k -= 1, v = [], g = [];
        } else
          u.delete(b), Ts(b, c, a), tr(n, b.prev, b.next), tr(n, b, d === null ? n.effect.first : d.next), tr(n, d, b), d = b;
        continue;
      }
      for (v = [], g = []; c !== null && c !== b; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = ks(c.next);
      if (c === null)
        continue;
    }
    (b.f & Ma) === 0 && v.push(b), d = b, c = ks(b.next);
  }
  if (n.outrogroups !== null) {
    for (const S of n.outrogroups)
      S.pending.size === 0 && (Rl(n, Fo(S.done)), n.outrogroups?.delete(S));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var E = [];
    if (u !== void 0)
      for (b of u)
        (b.f & Nn) === 0 && E.push(b);
    for (; c !== null; )
      (c.f & Nn) === 0 && c !== n.fallback && E.push(c), c = ks(c.next);
    var O = E.length;
    if (O > 0) {
      var C = (r & Wc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < O; k += 1)
          E[k].nodes?.a?.measure();
        for (k = 0; k < O; k += 1)
          E[k].nodes?.a?.fix();
      }
      Wf(n, E, C);
    }
  }
  o && ua(() => {
    if (h !== void 0)
      for (b of h)
        b.nodes?.a?.apply();
  });
}
function Gf(n, t, a, r, s, o, l, i) {
  var c = (l & jd) !== 0 ? (l & qd) === 0 ? /* @__PURE__ */ yf(a, !1, !1) : Ar(a) : null, u = (l & Bd) !== 0 ? Ar(s) : null;
  return {
    v: c,
    i: u,
    e: Qn(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function Ts(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Ma) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ qs(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function tr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Ws(n, t, ...a) {
  var r = new Ho(n);
  ss(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Ga);
}
function Vf(n, t, a) {
  var r = new Ho(n);
  ss(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Ga);
}
const Xf = () => performance.now(), ja = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Xf(),
  tasks: /* @__PURE__ */ new Set()
};
function Pu() {
  const n = ja.now();
  ja.tasks.forEach((t) => {
    t.c(n) || (ja.tasks.delete(t), t.f());
  }), ja.tasks.size !== 0 && ja.tick(Pu);
}
function Jf(n) {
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
function ro(n, t) {
  Aa(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Zf(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Ri(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Zf(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Qf = (n) => n;
function $f(n, t, a) {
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
        i = Eo(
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
function ha(n, t, a, r) {
  var s = (n & Gd) !== 0, o = (n & Vd) !== 0, l = s && o, i = (n & Xd) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, h = t.style.overflow, v, g;
  function x() {
    return Aa(() => u ??= a()(t, r?.() ?? /** @type {P} */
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
      o || v?.abort(), v = Eo(
        t,
        x(),
        g,
        1,
        () => {
          ro(t, "introstart");
        },
        () => {
          ro(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = h;
        }
      );
    },
    out(z) {
      if (!o) {
        z?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Eo(
        t,
        x(),
        v,
        0,
        () => {
          ro(t, "outrostart");
        },
        () => {
          ro(t, "outroend"), z?.();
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
  if ((b.nodes.t ??= []).push(m), s && Al) {
    var k = i;
    if (!k) {
      for (var M = (
        /** @type {Effect | null} */
        b.parent
      ); M && (M.f & Ga) !== 0; )
        for (; (M = M.parent) && (M.f & ea) === 0; )
          ;
      k = !M || (M.f & Rr) !== 0;
    }
    k && rs(() => {
      fn(() => m.in());
    });
  }
}
function Eo(n, t, a, r, s, o) {
  var l = r === 1;
  if (yd(t)) {
    var i, c = !1;
    return ua(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = Eo(n, k, a, r, s, o);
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
      abort: Bt,
      deactivate: Bt,
      reset: Bt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: h, easing: v = Qf } = t;
  var g = [];
  if (l && a === void 0 && (h && h(0, 1), d)) {
    var x = Ri(d(0, 1));
    g.push(x, x);
  }
  var m = () => 1 - r, b = n.animate(g, { duration: u, fill: "forwards" });
  return b.onfinish = () => {
    b.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - k, z = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), N = [];
    if (z > 0) {
      var B = !1;
      if (d)
        for (var R = Math.ceil(z / 16.666666666666668), E = 0; E <= R; E += 1) {
          var O = k + M * v(E / R), C = Ri(d(O, 1 - O));
          N.push(C), B ||= C.overflow === "hidden";
        }
      B && (n.style.overflow = "hidden"), m = () => {
        var S = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          b.currentTime
        );
        return k + M * v(S / z);
      }, h && Jf(() => {
        if (b.playState !== "running") return !1;
        var S = m();
        return h(S, 1 - S), !0;
      });
    }
    b = n.animate(N, { duration: z, fill: "forwards" }), b.onfinish = () => {
      m = () => r, h?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      b && (b.cancel(), b.effect = null, b.onfinish = Bt);
    },
    deactivate: () => {
      o = Bt;
    },
    reset: () => {
      r === 0 && h?.(1, 0);
    },
    t: () => m()
  };
}
function pn(n, t, a) {
  rs(() => {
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
function ev() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = zu(n)) && (r && (r += " "), r += t);
  return r;
}
function qo(n) {
  return typeof n == "object" ? ev(n) : n ?? "";
}
const Pi = [...` 	
\r\f \v\uFEFF`];
function tv(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Pi.includes(r[l - 1])) && (i === r.length || Pi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function zi(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function nv(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += zi(r)), s && (a += zi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Xe(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[yl]
  );
  if (l !== a || l === void 0) {
    var i = tv(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[yl] = a;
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
    n[kl]
  );
  if (s !== t) {
    var o = nv(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[kl] = t;
  } else r && (Array.isArray(r) ? ($o(n, a?.[0], r[0]), $o(n, a?.[1], r[1], "important")) : $o(n, a, r));
  return r;
}
function As(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!Do(t))
      return $d();
    for (var r of n.options)
      r.selected = t.includes(Oi(r));
    return;
  }
  for (r of n.options) {
    var s = Oi(r);
    if (xf(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function so(n) {
  var t = new MutationObserver(() => {
    "__value" in n && As(n, n.__value);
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
  }), Ys(() => {
    t.disconnect();
  });
}
function Oi(n) {
  return "__value" in n ? n.__value : n.value;
}
const av = Symbol("is custom element"), rv = Symbol("is html"), sv = Td ? "progress" : "PROGRESS";
function Ba(n, t) {
  var a = Ql(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== sv) || (n.value = t ?? "");
}
function ov(n, t) {
  var a = Ql(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ce(n, t, a, r) {
  var s = Ql(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Ed] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && lv(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function Ql(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Yc] ??= {
      [av]: n.nodeName.includes("-"),
      [rv]: n.namespaceURI === Zd
    }
  );
}
var Ci = /* @__PURE__ */ new Map();
function lv(n) {
  var t = n.getAttribute("is") || n.nodeName, a = Ci.get(t);
  if (a) return a;
  Ci.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = _d(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = ql(s);
  }
  return a;
}
function Ds(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  cf(n, "input", async (s) => {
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
  fn(t) == null && n.value && (a(el(n) ? tl(n.value) : n.value), Lt !== null && r.add(Lt)), Bo(() => {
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
class $l {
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
          $l.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var iv = /* @__PURE__ */ new $l({
  box: "border-box"
});
function cr(n, t, a) {
  var r = iv.observe(n, () => a(n[t]));
  rs(() => (fn(() => a(n[t])), r));
}
function nl(n, t) {
  return n === t || n?.[xr] === t;
}
function Rn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    An.r
  ), o = (
    /** @type {Effect} */
    Nt
  );
  return rs(() => {
    var l, i;
    return Bo(() => {
      l = i, i = [], fn(() => {
        nl(a(...i), n) || (t(n, ...i), l && nl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & wl; )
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
function cv(n, t, a = t) {
  var r = n === "x", s = () => Aa(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Bo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), rs(s), Ys(() => {
    removeEventListener("scroll", s);
  });
}
function Ou(n, t) {
  lf(window, ["resize"], () => Aa(() => t(window[n])));
}
function ne(n, t, a, r) {
  var s = !0, o = (a & Wd) !== 0, l = (a & Kd) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ Ls(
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
    var v = xr in n || Md in n;
    h = Ur(n, t)?.set ?? (v && t in n ? (N) => n[t] = N : void 0);
  }
  var g, x = !1;
  o ? [g, x] = sf(() => (
    /** @type {V} */
    n[t]
  )) : g = /** @type {V} */
  n[t], g === void 0 && r !== void 0 && (g = d(), h && (Ld(), h(g)));
  var m;
  if (m = () => {
    var N = (
      /** @type {V} */
      n[t]
    );
    return N === void 0 ? d() : (c = !0, N);
  }, (a & Ud) === 0)
    return m;
  if (h) {
    var b = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(N, B) {
        return arguments.length > 0 ? ((!B || b || x) && h(B ? m() : N), N) : m();
      })
    );
  }
  var k = !1, M = ((a & Yd) !== 0 ? Ls : Hs)(() => (k = !1, m()));
  o && e(M);
  var z = (
    /** @type {Effect} */
    Nt
  );
  return (
    /** @type {() => V} */
    (function(N, B) {
      if (arguments.length > 0) {
        const R = B ? e(M) : o ? Ft(N) : N;
        return w(M, R), k = !0, i !== void 0 && (i = R), N;
      }
      return Va && k || (z.f & Kn) !== 0 ? M.v : e(M);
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
function uv(n) {
  An === null && Uc(), dn(() => () => fn(n));
}
const dv = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(dv);
const po = [768, 1536], fv = 0.9, hn = globalThis.document?.documentElement.dataset.hosted !== void 0, Li = globalThis.document?.documentElement.dataset.hosted === "out", Cu = /* @__PURE__ */ new Set();
function vv(n = []) {
  for (const t of n) Cu.add(t);
}
const ei = (n, t) => `/${n}/${t}.webp${Cu.has(t) ? "?hidden" : ""}`, qr = (n, t = hn) => t ? `/p/384/${n}` : ei("t", n), Ni = (n, t = hn) => t ? `/p/160/${n}` : ei("t", n), mr = (n) => po.find((t) => n * fv <= t) ?? po[po.length - 1], To = (n, t = 1 / 0, a = hn) => a ? `/p/${mr(t)}/${n}` : ei(mr(t) === po[0] ? "m" : "d", n);
function hv(n) {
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
const Pl = (n, t = {}) => n + hv(t);
async function Un(n, t = {}) {
  const a = await fetch(Pl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && vv(r.hidden), r;
}
async function Sa(n, t) {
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
function Ii(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Kt = {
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
  counts: (n, t) => Un("/api/triage/counts", { ...Ii(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Un("/api/triage/files"),
  screen: (n, t = {}) => Un("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => Un("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => Un("/api/triage/page", { ...Ii(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Un("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => Sa("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => Sa("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => Sa("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => Sa("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Un("/api/people"),
  faces: (n) => Un("/api/people/faces", n),
  name: (n) => Sa("/api/people", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => Un("/api/out", n),
  hide: (n, t) => Sa("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => Sa("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => Sa("/api/take-out", { photos: n, out: t }),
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
  revealPhoto: (n) => Sa("/api/reveal", { id: n }),
  revealOrigin: (n) => Sa("/api/reveal", { origin: n }),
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
function gv() {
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
const Di = ["B", "KB", "MB", "GB", "TB"];
function Pn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < Di.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Di[a]}`;
}
function wt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [pv, mv] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function Ua(n, t = "long") {
  return (t === "long" ? pv : mv).format(Yo(n));
}
const bv = new Intl.DateTimeFormat(void 0, { month: "long" }), ti = new Intl.DateTimeFormat(void 0, { month: "short" }), _v = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Nu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Yo(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function wv(n) {
  return n ? { name: ti.format(Yo(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function yv(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Yo(n);
  return {
    month: ti.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Nu.format(a)
  };
}
function kv(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = Yo(n), s = n.slice(0, 4), o = _v.format(r), l = Nu.format(r);
  return t && a >= 164 ? [[(a >= 202 ? bv : ti).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const ni = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Iu = "photos.days";
function xv() {
  const n = localStorage.getItem(Iu);
  return ni.some(({ value: t }) => t === n) ? n : "above";
}
function Sv(n) {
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
const Fi = 2e3, Zn = {
  status: () => Na(""),
  drives: () => Na("/drives"),
  shots: () => Na("/shots"),
  pick: () => Na("/pick", {}),
  scan: (n) => Na("/scan", n === void 0 ? {} : { source: n }),
  add: () => Na("/add", {}),
  stop: () => Na("/stop", {}),
  drop: () => Na("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += Fi)
      await Na("/choose", { [n]: t.slice(a, a + Fi) });
  }
}, zl = (n) => `/api/import/t/${n.s}.webp`, Mv = (n) => `/api/import/p/${n.s}.webp`, Ev = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ao = (n) => Ev[n.hint], Du = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", Ol = (n) => n ? Ua(n) : "No reliable date";
function Tv(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Uo(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const Cl = (n, t, a = t + "s") => `${wt(n)} ${n === 1 ? t : a}`, Ll = (n, t) => [n && Cl(n, "photo"), t && Cl(t, "video")].filter(Boolean).join(" and "), Nl = "http://www.w3.org/2000/svg", br = {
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
  ...br,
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
}, Av = [
  { dark: "tint", light: "tintLight", base: br },
  { dark: "sheet", light: "sheetLight", base: Ha },
  { dark: "control", light: "controlLight", base: Ha },
  { dark: "ink", light: "inkLight", base: Ha },
  { dark: "tally", light: "tallyLight", base: Ha },
  { dark: "tallyInk", light: "tallyInkLight", base: Ha }
], Il = /* @__PURE__ */ new Set();
let $n = { ...Ha };
function Rv() {
  return $n;
}
function al(n) {
  $n = Ov(n), ai();
  for (const t of Il) t($n);
  return $n;
}
function Pv(n) {
  return Il.add(n), () => Il.delete(n);
}
function Rs(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function zv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Sn(Rs(n.r, t.r), 0, 255),
    g: Sn(Rs(n.g, t.g), 0, 255),
    b: Sn(Rs(n.b, t.b), 0, 255),
    a: Sn(Rs(n.a, t.a), 0, 1)
  };
}
function Ov(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(Ha))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = zv(t[r], s) : a[r] = Rs(t[r], s);
  return a;
}
function Xn({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${cn(r, 3)})`;
}
function cn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function ji(n, t) {
  const a = 0.4 + Sn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Sn(t, 0, 100) / 100) };
}
function Bi(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Sn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Sn(o ** (0.1 + Sn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Cv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Lv(n, t, a) {
  const r = Sn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const x = g / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const h = [], v = (g, x, m, b) => {
    let k = Math.atan2(g, -x);
    k < 0 && (k += Math.PI * 2);
    let M = Math.atan2(b, m);
    M < 0 && (M += Math.PI * 2);
    const z = cn(Bi(M, a), 3);
    h.push(`rgba(255, 255, 255, ${z}) ${cn(k / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, x, m] of Cv)
    for (let b = 0; b <= u; b++) {
      const [k, M] = d[m ? u - b : b];
      v(g * (i + k), x * (c + M), g * k ** (r - 1), -x * M ** (r - 1));
    }
  return h.push(`rgba(255, 255, 255, ${cn(Bi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${h.join(", ")})`;
}
function ai() {
  const n = $n, t = document.documentElement.style, a = ji(n.refFresnelRange, n.refFresnelHardness), r = ji(n.glareRange, n.glareHardness);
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
function Nv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Iv = 0.75;
function Dv(n, t, a) {
  const r = n / 2, s = t / 2, o = Sn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, g) => Nv(v - r, g - s, r, s, l, o), d = 256, h = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, x = Math.asin(Sn(g * g, 0, 1)), m = Math.asin(Sn(Math.sin(x) / c, 0, 1));
    h[v] = Math.tan(x - m) * i;
  }
  return (v, g) => {
    const x = Math.max(-u(v, g), Iv);
    if (x >= i) return null;
    const m = h[Math.round(x / i * d)];
    if (m === 0) return null;
    const b = 0.75, k = u(v + b, g) - u(v - b, g), M = u(v, g + b) - u(v, g - b), z = Math.hypot(k, M);
    if (z === 0) return null;
    const N = -m / z;
    return { dx: k * N, dy: M * N };
  };
}
function Fv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, h = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let m = 0; m < o; m++)
    for (let b = 0; b < s; b++) {
      const k = r((b + 0.5) / a, (m + 0.5) / a);
      if (!k) continue;
      const M = m * s + b;
      h[M] = k.dx, v[M] = k.dy;
      const z = Math.hypot(k.dx, k.dy);
      z > g && (g = z);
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
const jv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Nr = null, Bv = 0;
function Hv() {
  if (Nr) return Nr;
  const n = document.createElementNS(Nl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), Nr = document.createElementNS(Nl, "defs"), n.appendChild(Nr), document.body.appendChild(n), Nr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${jv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Nr;
}
function mn(n) {
  const t = `glass-refract-${++Bv}`, a = document.createElementNS(Nl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Hv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const h = matchMedia("(pointer: coarse)").matches;
  function v() {
    n.style.setProperty("--glass-pre", $n.blurEdge ? "" : d), n.style.setProperty("--glass-post", $n.blurEdge ? d : "");
  }
  function g() {
    const B = getComputedStyle(n), R = B.borderTopLeftRadius, E = Number.parseFloat(B.getPropertyValue("--glass-roundness"));
    return {
      ...$n,
      shapeRadius: R.endsWith("px") ? Number.parseFloat(R) : $n.shapeRadius,
      shapeRoundness: E ? 2 ** E : $n.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", Lv(r, s, g()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const B = g(), R = Fv(r, s, o, Dv(r, s, B)), E = B.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + sl(R.scale * (1 + E), rl[0], "r") + sl(R.scale, rl[1], "g") + sl(R.scale * (1 - E), rl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v();
    const O = getComputedStyle(n).backdropFilter.includes("url(");
    O || (d = "", v()), n.classList.toggle("bends", O), u = c.map((C) => $n[C]).join(" ");
  }
  function b() {
    h || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const k = new ResizeObserver(([B]) => {
    const R = B.borderBoxSize?.[0], E = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(B.contentRect.width), h: Math.round(B.contentRect.height) };
    E.w === r && E.h === s || (r = E.w, s = E.h, x(), b());
  });
  k.observe(n);
  let M = null;
  function z() {
    M?.removeEventListener("change", z), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", z), b();
  }
  z();
  const N = Pv(() => {
    x(), c.map((B) => $n[B]).join(" ") !== u ? b() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), N(), k.disconnect(), M.removeEventListener("change", z), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var qv = /* @__PURE__ */ T('<h2 class="svelte-6fjrsh"> </h2>'), Yv = /* @__PURE__ */ T("<section><!> <!></section>");
function ri(n, t) {
  let a = ne(t, "title", 3, ""), r = ne(t, "middle", 3, !1);
  var s = Yv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = qv(), h = f(d);
      D(() => F(h, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = p(l, 2);
  Ws(c, () => t.children), pn(s, (u) => mn?.(u)), D(() => o = Xe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var Uv = /* @__PURE__ */ T('<span class="where svelte-7wjaef"> </span>'), Wv = /* @__PURE__ */ qn('<path d="m15 25 6.5 6.5L34 18"></path>'), Kv = /* @__PURE__ */ qn('<path d="M24 14v13M24 33.5v.1"></path>'), Gv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Vv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Xv = /* @__PURE__ */ T('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Jv = /* @__PURE__ */ T('<li class="dim svelte-7wjaef"> </li>'), Zv = /* @__PURE__ */ T('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Qv = /* @__PURE__ */ T('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), $v = /* @__PURE__ */ T('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function eh(n, t) {
  Ot(t, !0);
  const a = (i) => {
    var c = Uv(), u = f(c);
    D(
      (d) => {
        ce(c, "title", t.batch.source), F(u, d);
      },
      [() => Uo(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      Ll(e(r).photos, e(r).videos) || "Nothing new"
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
  ri(n, {
    middle: !0,
    children: (i, c) => {
      var u = $v(), d = Qe(u);
      let h;
      var v = p(f(d));
      {
        var g = (O) => {
          var C = Wv();
          y(O, C);
        }, x = (O) => {
          var C = Kv();
          y(O, C);
        };
        G(v, (O) => {
          e(r).complete ? O(g) : O(x, -1);
        });
      }
      var m = p(d, 2);
      {
        var b = (O) => {
          var C = Gv(), S = p(Qe(C), 2), L = p(f(S));
          a(L), y(O, C);
        }, k = (O) => {
          var C = Vv(), S = p(Qe(C), 2), L = f(S);
          a(L), y(O, C);
        }, M = (O) => {
          var C = Zv(), S = p(Qe(C), 2), L = f(S), j = p(L);
          a(j);
          var W = p(j), K = p(S, 2), ge = f(K);
          kt(ge, 17, () => e(r).problems, (ie) => ie.name + ie.why, (ie, me) => {
            var U = Xv(), V = f(U), Q = f(V), Z = p(V, 2), we = f(Z);
            D(() => {
              F(Q, e(me).name), F(we, e(me).why);
            }), y(ie, U);
          });
          var te = p(ge, 2);
          {
            var se = (ie) => {
              var me = Jv(), U = f(me);
              D((V) => F(U, `and ${V ?? ""} more`), [
                () => wt(e(r).problem_count - e(r).problems.length)
              ]), y(ie, me);
            };
            G(te, (ie) => {
              e(r).problem_count > e(r).problems.length && ie(se);
            });
          }
          D(
            (ie) => {
              F(L, `${ie ?? ""} in `), F(W, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Cl(e(r).problem_count, "file")]
          ), y(O, C);
        };
        G(m, (O) => {
          e(r).complete ? O(b) : e(r).checked ? O(M, -1) : O(k, 1);
        });
      }
      var z = p(m, 2);
      kt(z, 21, () => e(l), ([O, C]) => O, (O, C) => {
        var S = /* @__PURE__ */ q(() => kr(e(C), 2));
        let L = () => e(S)[0], j = () => e(S)[1];
        var W = Qv(), K = f(W), ge = f(K), te = p(K), se = f(te);
        D(() => {
          F(ge, L()), F(se, j());
        }), y(O, W);
      });
      var N = p(z, 2), B = f(N), R = p(B, 2), E = f(R);
      D(() => {
        h = Xe(d, 0, "mark svelte-7wjaef", null, h, { bad: !e(r).complete }), F(E, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", B, function(...O) {
        t.onread?.apply(this, O);
      }), X("click", R, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Ct();
}
It(["click"]);
function Fs(n) {
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const th = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function si(n) {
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
  const o = xs(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = th[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = xs(d)[xs(d).indexOf(t) + u];
    else if (d) {
      const h = xs(d);
      i = o[o.indexOf(u > 0 ? h[h.length - 1] : h[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const h = [...a.querySelectorAll("[data-col]")], v = h[h.indexOf(s) + u], g = v ? xs(v) : [];
      i = g.find((x) => x.dataset.current === "true") ?? g[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function xs(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Ro(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Po(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var nh = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), ah = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function oi(n, t) {
  Ot(t, !0);
  let a = ne(t, "items", 19, () => []), r = ne(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(0);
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
  }), dn(() => Fs(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = ah();
  zt("pointerdown", sn, (d) => e(s) && !e(s).contains(d.target) && r()()), zt("scroll", sn, () => r()()), zt("blur", sn, () => r()()), zt("keydown", sn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  kt(c, 21, a, (d) => d.label, (d, h) => {
    var v = nh(), g = f(v), x = f(g);
    D(() => F(x, e(h).label)), X("click", v, () => i(e(h))), y(d, v);
  }), Rn(c, (d) => w(s, d), () => e(s)), pn(c, (d) => mn?.(d)), D(() => u = Ht(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", c, function(...d) {
    si?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), ha(1, c, () => Ro, () => ({ duration: 140 })), ha(2, c, () => Ro, () => ({ duration: 90 })), y(n, c), Ct();
}
It(["keydown", "contextmenu", "click"]);
var rh = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), sh = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ol(n, t) {
  Ot(t, !0);
  let a = ne(t, "no", 3, "Keep reviewing"), r = ne(t, "lasting", 3, !1), s = /* @__PURE__ */ ee(void 0);
  Pt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = sh(), l = f(o), i = f(l), c = f(i), u = p(i, 2);
  Ws(u, () => t.children);
  var d = p(u, 2), h = f(d);
  {
    var v = (b) => {
      var k = rh(), M = f(k);
      D(() => F(M, a())), X("click", k, function(...z) {
        t.onno?.apply(this, z);
      }), y(b, k);
    };
    G(h, (b) => {
      a() && b(v);
    });
  }
  var g = p(h, 2);
  let x;
  var m = f(g);
  pn(o, (b) => mn?.(b)), Rn(o, (b) => w(s, b), () => e(s)), D(() => {
    ce(o, "aria-label", t.title), F(c, t.title), x = Xe(g, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), F(m, t.yes);
  }), zt("cancel", o, (b) => {
    b.preventDefault(), t.onno();
  }), X("click", o, (b) => b.target === e(s) && t.onno()), X("keydown", o, (b) => b.stopPropagation()), X("click", g, function(...b) {
    t.onyes?.apply(this, b);
  }), y(n, o), Ct();
}
It(["click", "keydown"]);
const hr = 236, oh = 300, Yr = 6, mo = 8, Dl = 12, lh = 42, Hi = 58, Fu = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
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
function ih(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = qi(a, s, r, t)), s = [];
  }, l = ju(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((h) => h.index ?? []));
    a.push({ day: i, top: r, height: Hi, indices: u }), r += Hi;
    for (const d of c) {
      const h = { unit: d, items: d.items, first: !0, last: !0 };
      if (gr([h], t) < hr * 0.8) {
        o();
        const x = [[]];
        for (const b of d.items)
          gr([{ unit: d, items: x.at(-1) }], t) <= hr && x.push([]), x.at(-1).push(b);
        const m = gr([{ unit: d, items: x[0] }], t);
        x.forEach((b, k) => {
          const M = k === x.length - 1;
          r = qi(a, [{ unit: d, items: b, first: !k, last: M }], r, t, m);
        });
        continue;
      }
      const v = gr(s, t), g = gr([...s, h], t);
      s.length && g < hr && hr / g > v / hr && o(), s.push(h), gr(s, t) <= hr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Kr = (n) => n.unit.items.length > 1;
function Bu(n, t) {
  return Kr(n) || Kr(t) ? Dl : Yr;
}
function gr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Yr * (s.items.length - 1) + (Kr(s) ? mo * 2 : 0), o && (a -= Bu(n[o - 1], s));
    for (const l of s.items) r += Fu(l);
  }), r ? a / r : 1 / 0;
}
function qi(n, t, a, r, s = 0) {
  const o = gr(t, r), l = s ? Math.min(o, s) : o <= oh ? o : hr, i = Math.round(l), c = t.some(Kr), { first: u, last: d } = t[0], h = c && u ? lh : 0, v = d ? mo : Yr;
  c && n.at(-1)?.panels?.length === 0 && (a += Dl - Yr);
  const g = [], x = [];
  let m = 0;
  t.forEach((k, M) => {
    M && (m += Bu(t[M - 1], k));
    const z = Math.round(m);
    if (Kr(k) && (m += mo), k.items.forEach((N, B) => {
      B && (m += Yr);
      const R = Math.round(m);
      m += Fu(N) * l, g.push({ index: N.index, twin: N.twin, x: R, y: h, w: Math.round(m) - R, h: i });
    }), Kr(k)) {
      m += mo;
      const { g: N, size: B } = k.unit, R = s ? r : Math.round(m) - z;
      x.push({ g: N, size: B, x: z, w: R, h: h + i + v, label: u, last: d });
    }
  });
  const b = h + i + (c ? v : 0);
  return n.push({ top: a, height: b, tiles: g, panels: x }), a + b + (c ? d ? Dl : 0 : Yr);
}
function ch(n, t, a) {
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
function uh(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function ll(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const bo = {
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
const dh = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Yi(n, t, a, r = Hu(t)) {
  const s = t.filter((l) => bo[n].has(l, r, a)), o = ju(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function fh(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function li(n) {
  try {
    const t = Uint8Array.from(atob(n), (j) => j.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, h = r >> 15, v = Math.max(3, h ? c ? 5 : 7 : r & 7), g = Math.max(3, h ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, m = 0;
    const b = (j, W, K) => {
      const ge = [];
      for (let te = 0; te < W; te++)
        for (let se = te ? 0 : 1; se * W < j * (W - te); se++) {
          const ie = t[x + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          ge.push((ie / 7.5 - 1) * K);
        }
      return ge;
    }, k = b(v, g, i), M = b(3, 3, u * 1.25), z = b(3, 3, d * 1.25), N = v / g, B = Math.max(1, Math.round(N > 1 ? 32 : 32 * N)), R = Math.max(1, Math.round(N > 1 ? 32 / N : 32)), E = document.createElement("canvas");
    E.width = B, E.height = R;
    const O = E.getContext("2d", { willReadFrequently: !0 }), C = O.createImageData(B, R), S = [], L = [];
    for (let j = 0, W = 0; j < R; j++)
      for (let K = 0; K < B; K++, W += 4) {
        let ge = s, te = o, se = l;
        for (let V = 0; V < v; V++) S[V] = Math.cos(Math.PI / B * (K + 0.5) * V);
        for (let V = 0; V < g; V++) L[V] = Math.cos(Math.PI / R * (j + 0.5) * V);
        for (let V = 0, Q = 0; V < g; V++)
          for (let Z = V ? 0 : 1; Z * g < v * (g - V); Z++, Q++)
            ge += k[Q] * S[Z] * L[V] * 2;
        for (let V = 0, Q = 0; V < 3; V++)
          for (let Z = V ? 0 : 1; Z < 3 - V; Z++, Q++) {
            const we = S[Z] * L[V] * 2;
            te += M[Q] * we, se += z[Q] * we;
          }
        const ie = ge - 2 / 3 * te, me = (3 * ge - ie + se) / 2, U = me - se;
        C.data[W] = Math.max(0, Math.min(255, Math.round(255 * me))), C.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * U))), C.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * ie))), C.data[W + 3] = 255;
      }
    return O.putImageData(C, 0, 0), E.toDataURL();
  } catch {
    return null;
  }
}
var vh = /* @__PURE__ */ T("<span> </span>"), hh = /* @__PURE__ */ T('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), gh = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function ph(n, t) {
  Ot(t, !0);
  const a = /* @__PURE__ */ q(() => [
    t.best && "Best",
    Ao(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = gh();
  let s, o;
  var l = f(r), i = f(l), c = p(l, 2);
  kt(c, 20, () => e(a), (g) => g, (g, x) => {
    var m = vh();
    let b;
    var k = f(m);
    D(
      (M) => {
        b = Xe(m, 1, "svelte-1q5l86f", null, b, M), F(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Ao(t.shot) })
      ]
    ), y(g, m);
  });
  var u = p(c, 2), d = f(u);
  {
    var h = (g) => {
      var x = an("Discard");
      y(g, x);
    }, v = (g) => {
      var x = hh(), m = Qe(x), b = f(m);
      D(() => F(b, t.shot.old ? "Turned down before" : "Discarded")), y(g, x);
    };
    G(d, (g) => {
      t.kept ? g(h) : g(v, -1);
    });
  }
  D(
    (g, x) => {
      s = Xe(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ce(r, "data-shot", t.shot.s), ce(r, "data-at", t.box.index), o = Ht(r, "", o, g), ce(l, "aria-label", t.shot.files[0]), ce(i, "src", x), ce(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${li(t.shot.th)})` : null
      }),
      () => zl(t.shot)
    ]
  ), X("contextmenu", r, function(...g) {
    t.onmenu?.apply(this, g);
  }), X("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), X("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), y(n, r), Ct();
}
It(["contextmenu", "click"]);
const qu = "photos.theme", Yu = "dark", mh = { dark: "#000000", light: "#ffffff" };
function Uu(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mh[n]), n;
}
function ii() {
  return document.documentElement.dataset.theme === "light" ? "light" : Yu;
}
function bh() {
  const n = localStorage.getItem(qu);
  return Uu(n === "dark" || n === "light" ? n : Yu);
}
function ci(n) {
  return localStorage.setItem(qu, n), Uu(n);
}
var _h = /* @__PURE__ */ qn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), wh = /* @__PURE__ */ qn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), yh = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Fl(n, t) {
  Ot(t, !0);
  let a = /* @__PURE__ */ ee(Ft(ii()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = yh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = _h();
      y(u, d);
    }, c = (u) => {
      var d = wh();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    ce(s, "title", e(r)), ce(s, "aria-label", e(r));
  }), X("click", s, () => w(a, ci(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Ct();
}
It(["click"]);
var kh = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67"> </h1>'), xh = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Wo(n, t) {
  Ot(t, !0);
  let a = ne(t, "title", 3, "Add photos"), r = ne(t, "children", 3, void 0), s = ne(t, "wide", 3, !1), o = ne(t, "height", 15, 0);
  var l = xh();
  let i;
  var c = f(l), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  {
    var g = (k) => {
      var M = Bn(), z = Qe(M);
      Ws(z, r), y(k, M);
    }, x = (k) => {
      var M = kh(), z = f(M);
      D(() => F(z, a())), y(k, M);
    };
    G(v, (k) => {
      r() ? k(g) : k(x, -1);
    });
  }
  var m = p(h, 2), b = f(m);
  Fl(b, {}), pn(c, (k) => mn?.(k)), rs(() => cr(c, "clientHeight", o)), D(() => i = Xe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), y(n, l), Ct();
}
It(["click"]);
var Sh = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), Mh = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), Eh = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), Th = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Ah = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Rh = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), Ph = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), zh = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Oh = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Ch(n, t) {
  Ot(t, !0);
  const a = 15, r = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? t.group.find((re) => re.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const re = t.members.findIndex((Se) => Se.g === e(r).g), _e = t.members.filter((Se) => Se.g === e(r).g).length, Ke = _e > a ? t.index : re + Math.floor((_e - 1) / 2), st = Math.max(0, Math.min(Ke - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(st, st + a).map((Se, Ee) => ({ item: Se, at: st + Ee }));
  }), l = /* @__PURE__ */ q(() => t.members.map((re, _e) => ({ item: re, at: _e })).filter(({ item: re, at: _e }) => Math.abs(_e - t.index) < 2 || re.g === e(r).g && Math.abs(_e - t.index) < 12));
  let i = /* @__PURE__ */ ee(0), c = /* @__PURE__ */ ee(0);
  function u(re) {
    if (!re.w || !re.h) return { w: e(i), h: e(c) };
    const _e = Math.min(e(i) / re.w, e(c) / re.h);
    return { w: Math.round(re.w * _e), h: Math.round(re.h * _e) };
  }
  let d = /* @__PURE__ */ ee(null);
  Pt(() => {
    e(d).showModal(), e(d).focus();
  });
  let h = /* @__PURE__ */ ee(null);
  Pt(() => {
    t.index, e(h)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Oh(), g = f(v), x = f(g), m = f(x), b = p(x, 2), k = f(b), M = p(b, 2);
  {
    var z = (re) => {
      var _e = Sh(), Ke = f(_e);
      D((st) => F(Ke, st), [() => Ao(e(r))]), y(re, _e);
    }, N = /* @__PURE__ */ q(() => Ao(e(r)));
    G(M, (re) => {
      e(N) && re(z);
    });
  }
  var B = p(M, 4), R = f(B), E = p(B, 2);
  pn(E, (re) => mn?.(re));
  var O = p(g, 2), C = f(O);
  pn(C, (re) => mn?.(re));
  var S = p(C, 2);
  let L;
  var j = f(S);
  kt(j, 21, () => e(l), ({ item: re, at: _e }) => re.s, (re, _e) => {
    let Ke = () => e(_e).item, st = () => e(_e).at;
    const Se = /* @__PURE__ */ q(() => u(Ke()));
    var Ee = Mh();
    let Je, qe;
    D(
      (tt, it) => {
        ce(Ee, "src", tt), Je = Xe(Ee, 1, "svelte-nogjv9", null, Je, { now: st() === t.index }), qe = Ht(Ee, "", qe, it);
      },
      [
        () => Mv(Ke()),
        () => ({
          width: `${e(Se).w ?? ""}px`,
          height: `${e(Se).h ?? ""}px`,
          "background-image": `url(${zl(Ke()) ?? ""})`
        })
      ]
    ), y(re, Ee);
  });
  var W = p(j, 2);
  {
    var K = (re) => {
      var _e = Eh();
      y(re, _e);
    };
    G(W, (re) => {
      e(s) && re(K);
    });
  }
  var ge = p(S, 2);
  {
    var te = (re) => {
      const _e = /* @__PURE__ */ q(() => u(e(s)));
      var Ke = Th(), st = f(Ke), Se = f(st);
      let Ee;
      var Je = p(st, 2), qe = f(Je);
      D(
        (tt) => {
          ce(Se, "src", `/d/${e(s).s ?? ""}.webp?now`), Ee = Ht(Se, "", Ee, {
            width: `${e(_e).w ?? ""}px`,
            height: `${e(_e).h ?? ""}px`
          }), F(qe, `Already in your library${tt ?? ""}`);
        },
        [
          () => e(s).t ? `, ${Ol(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(re, Ke);
    };
    G(ge, (re) => {
      e(s) && re(te);
    });
  }
  var se = p(ge, 2);
  pn(se, (re) => mn?.(re));
  var ie = p(O, 2), me = f(ie);
  kt(me, 21, () => e(o), ({ item: re, at: _e }) => re.s, (re, _e) => {
    let Ke = () => e(_e).item, st = () => e(_e).at;
    var Se = Ah();
    let Ee;
    var Je = f(Se);
    D(
      (qe) => {
        Ee = Xe(Se, 1, "small svelte-nogjv9", null, Ee, {
          now: st() === t.index,
          out: !t.kept[Ke().s],
          linked: st() > 0 && t.members[st() - 1].g === Ke().g
        }), ce(Se, "aria-label", Ke().files[0]), ce(Je, "src", qe);
      },
      [() => zl(Ke())]
    ), X("click", Se, () => t.ongo(st() - t.index)), y(re, Se);
  }), Rn(me, (re) => w(h, re), () => e(h));
  var U = p(me, 2), V = f(U);
  {
    var Q = (re) => {
      var _e = Ph(), Ke = f(_e);
      {
        var st = (Ee) => {
          var Je = Rh(), qe = p(Qe(Je));
          D(() => F(qe, ` of ${t.group.length ?? ""}`)), y(Ee, Je);
        }, Se = (Ee) => {
          var Je = an();
          D((qe) => F(Je, `${qe ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Ee, Je);
        };
        G(Ke, (Ee) => {
          t.best ? Ee(st) : Ee(Se, -1);
        });
      }
      y(re, _e);
    };
    G(V, (re) => {
      t.group.length > 1 && re(Q);
    });
  }
  var Z = p(V, 2);
  let we;
  var Pe = f(Z), be = p(Z, 2), xe = f(be), Re = p(xe), Ge = f(Re), ve = p(be, 2);
  {
    var Ce = (re) => {
      var _e = zh();
      X("click", _e, function(...Ke) {
        t.onbest?.apply(this, Ke);
      }), y(re, _e);
    };
    G(ve, (re) => {
      t.group.length > 1 && re(Ce);
    });
  }
  pn(U, (re) => mn?.(re)), Rn(v, (re) => w(d, re), () => e(d)), D(
    (re, _e, Ke, st) => {
      ce(v, "aria-label", e(r).files[0]), F(m, re), F(k, `${_e ?? ""}${Ke ?? ""} · ${st ?? ""}`), F(R, `${t.index + 1} of ${t.members.length ?? ""}`), C.disabled = t.index === 0, L = Xe(S, 1, "svelte-nogjv9", null, L, { out: !t.kept[e(r).s] }), se.disabled = t.index === t.members.length - 1, we = Xe(Z, 1, "state svelte-nogjv9", null, we, { gone: !t.kept[e(r).s] }), F(Pe, t.kept[e(r).s] ? "Keeping" : "Discarded"), F(xe, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), F(Ge, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => Ol(Du(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Pn(e(r).bytes)
    ]
  ), zt("cancel", v, (re) => {
    re.preventDefault(), t.onclose();
  }), zt("wheel", v, (re) => re.preventDefault()), X("click", E, function(...re) {
    t.onclose?.apply(this, re);
  }), X("click", C, () => t.ongo(-1)), cr(j, "clientWidth", (re) => w(i, re)), cr(j, "clientHeight", (re) => w(c, re)), X("click", se, () => t.ongo(1)), X("click", be, function(...re) {
    t.onflip?.apply(this, re);
  }), y(n, v), Ct();
}
It(["click"]);
var Lh = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Nh = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Ih = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Dh = /* @__PURE__ */ T("<div><!></div>"), Fh = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), jh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), Bh = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Hh = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), qh = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Yh = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Ui = /* @__PURE__ */ T("<li> </li>"), Uh = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Wh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Kh = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), Gh = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Vh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Xh = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Jh(n, t) {
  Ot(t, !0);
  let a = ne(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee(Ft({})), l = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee("all"), u = /* @__PURE__ */ ee([]), d = /* @__PURE__ */ ee(
    0
    // what a key acts on
  ), h = /* @__PURE__ */ ee(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ ee(!1), x = /* @__PURE__ */ ee(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ ee([]), b = /* @__PURE__ */ ee(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ ee(0), M = /* @__PURE__ */ ee(0), z = /* @__PURE__ */ ee(800), N = /* @__PURE__ */ ee(56);
  const B = /* @__PURE__ */ q(() => Hu(e(s))), R = /* @__PURE__ */ q(() => new Set([...e(B).values()].filter(($) => $.length > 1).map(($) => ll($).s))), E = /* @__PURE__ */ q(() => ih(e(u), e(k))), O = /* @__PURE__ */ q(() => e(E).rows.filter(($) => $.top + $.height > e(M) - r && $.top < e(M) + e(z) + r)), C = /* @__PURE__ */ q(() => {
    const $ = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ae of e(s))
      e(o)[ae.s] ? ($.keeping += 1, $.bytes += ae.bytes, ae.k === "video" && ($.videos += 1)) : ae.old || ($.discarding += 1);
    return $;
  }), S = /* @__PURE__ */ q(() => Ll(e(C).keeping - e(C).videos, e(C).videos)), L = /* @__PURE__ */ q(() => Object.keys(bo).map(($) => [
    $,
    e(s).reduce((ae, Ae) => ae + (bo[$].has(Ae, e(B), e(o)) ? 1 : 0), 0)
  ]));
  async function j() {
    try {
      w(s, dh((await Zn.shots()).shots)), w(o, Object.fromEntries(e(s).map(($) => [$.s, $.keep])), !0), e(l) ? w(u, Yi(e(c), e(s), e(o))) : await te(K.view ?? e(c)), w(l, !0);
    } catch ($) {
      w(i, $.message, !0);
    }
  }
  const W = "photos.import.places";
  let K = {};
  const ge = () => {
    e(l) && (K = {
      ...K,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(K)));
  };
  dn(() => {
    const $ = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    $.of === t.batch.created_at && (K = $), j();
  });
  async function te($) {
    ge();
    const ae = $ === e(c) && e(l) ? 0 : K[$] ?? 0;
    w(c, $, !0), w(u, Yi($, e(s), e(o), e(B))), w(d, 0), w(h, v = !1, !0), await ir(), scrollTo(0, ae);
  }
  let se = Promise.resolve();
  function ie($) {
    for (const [ae, Ae] of $) e(o)[ae] = Ae;
    se = se.then(async () => {
      try {
        for (const ae of [!0, !1]) {
          const Ae = $.filter((Le) => Le[1] === ae).map((Le) => Le[0]);
          Ae.length && await Zn.choose(ae ? "keep" : "discard", Ae);
        }
        w(i, "");
      } catch (ae) {
        await j(), w(i, `That was not saved. ${ae.message}`);
      }
    });
  }
  function me($) {
    const ae = $.filter(([Ae, Le]) => e(o)[Ae.s] !== Le).map(([Ae, Le]) => [Ae.s, Le]);
    return ae.length ? (w(m, [
      ...e(m),
      ae.map(([Ae, Le]) => [Ae, !Le])
    ]), ie(ae), !0) : !1;
  }
  function U() {
    const $ = e(m).at(-1);
    if (!$) return;
    w(m, e(m).slice(0, -1)), ie($);
    const ae = e(u).findIndex((Ae) => Ae.s === $[0][0]);
    ae >= 0 && Pe(ae);
  }
  const V = ($, ae) => me(e(B).get($).map((Ae) => [Ae, ae]));
  function Q($) {
    const ae = ll(e(B).get($));
    me(e(B).get($).map((Ae) => [Ae, Ae === ae])), e(g) && e(u).includes(ae) && Pe(e(u).indexOf(ae));
  }
  function Z($) {
    w(d, $, !0), v = w(g, !0);
  }
  function we($) {
    const ae = [
      { label: "Open", run: () => Z(e(u).indexOf($)) },
      {
        label: e(o)[$.s] ? "Discard" : "Keep",
        run: () => me([[$, !e(o)[$.s]]])
      }
    ];
    return e(B).get($.g).length < 2 ? ae : [
      ...ae,
      {
        label: "Keep only the best alike",
        run: () => Q($.g)
      },
      { label: "Keep all alike", run: () => V($.g, !0) },
      { label: "Discard all alike", run: () => V($.g, !1) }
    ];
  }
  async function Pe($) {
    w(d, Math.min(Math.max($, 0), e(u).length - 1), !0), w(h, v = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await ir();
    const ae = be(e(d));
    if (!ae) return;
    const Ae = e(N) + 30;
    ae.top < scrollY ? scrollTo({ top: ae.top - 12 }) : ae.top + ae.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: ae.top + ae.height + Ae - innerHeight + 90 });
  }
  const be = ($) => e(E).rows.find((ae) => ae.tiles?.some((Ae) => Ae.index === $));
  function xe() {
    const $ = be(e(d)), ae = $ && $.top + e(N) + 30 - scrollY;
    return v && $ && ae + $.height > e(N) && ae < innerHeight;
  }
  function Re($) {
    if (!$.movementX && !$.movementY) return;
    const ae = $.target.closest("[data-shot]");
    ae && (w(d, Number(ae.dataset.at), !0), v = !0, w(h, !1));
  }
  function Ge($) {
    if (e(x) || e(b) || !e(u).length || $.altKey || $.metaKey) return;
    const ae = $.key.length === 1 ? $.key.toLowerCase() : $.key, Ae = e(u)[e(d)];
    if ($.ctrlKey) {
      if (ae !== "z") return;
      U();
    } else if (ae === "Escape") w(g, !1);
    else if (ae === "?") w(x, "keys");
    else if (ae === "u") U();
    else {
      if ((ae === "Enter" || ae === " ") && $.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ve.has(ae)) {
        if (!e(g) && !xe()) Pe(re());
        else if (e(g) && (ae === "ArrowUp" || ae === "ArrowDown"))
          Pe(uh(e(u), e(d), ae === "ArrowDown" ? 1 : -1));
        else if (ae.startsWith("Arrow")) Pe(ch(e(E).rows, e(d), ae));
        else if (ae === "Enter" || ae === " ")
          w(g, !e(g)), w(h, !0);
        else if (ae === "a") V(Ae.g, !0);
        else if (ae === "b") Q(Ae.g);
        else if (ae === "k") me([[Ae, !0]]);
        else if ((ae === "x" || ae === "Delete") && $.shiftKey) V(Ae.g, !1);
        else if (ae === "x" || ae === "Delete") {
          const Le = e(o)[Ae.s];
          me([[Ae, !Le]]), Le && e(g) && Pe(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !$.ctrlKey && ae.length === 1 && w(h, v, !0), $.preventDefault();
  }
  const ve = /* @__PURE__ */ new Set([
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
  function Ce($) {
    const ae = $.filter((Ae) => e(u)[Ae].k === "video").length;
    return Ll($.length - ae, ae);
  }
  function re() {
    return e(E).rows.find((ae) => ae.tiles?.some((Ae) => Ae.index !== void 0) && ae.top >= scrollY)?.tiles.find((ae) => ae.index !== void 0).index ?? 0;
  }
  function _e($) {
    const ae = e(B).get($.g), Ae = ae.filter((at) => e(o)[at.s]), Le = $.size < ae.length ? `${$.size} of ${ae.length} alike` : `${ae.length} alike`;
    return {
      several: ae.length > 1,
      says: ae.length > 1 ? Le : "Like one you have",
      twin: ae.length > 1 && ae.some((at) => at.twin) ? "and like one you have" : "",
      keeping: Ae.length < ae.length ? `keeping ${Ae.length ? wt(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === ll(ae),
      all: Ae.length === ae.length,
      none: !Ae.length
    };
  }
  var Ke = Xh();
  zt("keydown", sn, Ge), zt("pagehide", sn, ge);
  var st = Qe(Ke);
  Wo(st, {
    wide: !0,
    get height() {
      return e(N);
    },
    set height($) {
      w(N, $, !0);
    },
    children: ($, ae) => {
      var Ae = Bn(), Le = Qe(Ae);
      kt(Le, 17, () => e(L), ([at, ft]) => at, (at, ft) => {
        var Fe = /* @__PURE__ */ q(() => kr(e(ft), 2));
        let Y = () => e(Fe)[0], he = () => e(Fe)[1];
        var Ie = Bn(), Ue = Qe(Ie);
        {
          var Ze = (He) => {
            var $e = Lh();
            let mt;
            var ze = f($e), nt = p(ze), yt = f(nt);
            D(
              (oe) => {
                mt = Xe($e, 1, "menu", null, mt, { on: e(c) === Y() }), ce($e, "aria-pressed", e(c) === Y()), F(ze, `${bo[Y()].label ?? ""} `), F(yt, oe);
              },
              [() => wt(he())]
            ), X("click", $e, () => te(Y())), y(He, $e);
          };
          G(Ue, (He) => {
            (he() || Y() === "all" || Y() === e(c)) && He(Ze);
          });
        }
        y(at, Ie);
      }), y($, Ae);
    },
    $$slots: { default: !0 }
  });
  var Se = p(st, 2);
  let Ee;
  var Je = f(Se);
  let qe;
  kt(Je, 21, () => e(O), ($) => $.top, ($, ae) => {
    var Ae = Bn(), Le = Qe(Ae);
    {
      var at = (Fe) => {
        var Y = jh();
        let he;
        var Ie = f(Y);
        kt(Ie, 17, () => e(ae).panels, (Ze) => Ze.x, (Ze, He) => {
          var $e = Dh();
          let mt, ze;
          var nt = f($e);
          {
            var yt = (oe) => {
              const pe = /* @__PURE__ */ q(() => _e(e(He)));
              var We = Ih(), Ve = Qe(We), ot = f(Ve), vt = f(ot), St = p(ot, 2);
              {
                var Mt = (_t) => {
                  var ht = an();
                  D((gt) => F(ht, gt), [
                    () => [e(pe).twin, e(pe).keeping].filter(Boolean).join(", ")
                  ]), y(_t, ht);
                };
                G(St, (_t) => {
                  e(He).w > 480 && _t(Mt);
                });
              }
              var pt = p(Ve, 2);
              {
                var dt = (_t) => {
                  var ht = Nh(), gt = Qe(ht), qt = p(gt, 2), Dt = p(qt, 2);
                  D(() => {
                    gt.disabled = e(pe).best, qt.disabled = e(pe).all, Dt.disabled = e(pe).none;
                  }), X("click", gt, () => Q(e(He).g)), X("click", qt, () => V(e(He).g, !0)), X("click", Dt, () => V(e(He).g, !1)), y(_t, ht);
                };
                G(pt, (_t) => {
                  e(pe).several && _t(dt);
                });
              }
              D(() => F(vt, e(pe).says)), y(oe, We);
            };
            G(nt, (oe) => {
              e(He).label && oe(yt);
            });
          }
          D(() => {
            mt = Xe($e, 1, "panel svelte-1bn1j5r", null, mt, { first: e(He).label, last: e(He).last }), ze = Ht($e, "", ze, {
              left: `${e(He).x ?? ""}px`,
              width: `${e(He).w ?? ""}px`,
              height: `${e(He).h ?? ""}px`
            });
          }), y(Ze, $e);
        });
        var Ue = p(Ie, 2);
        kt(Ue, 17, () => e(ae).tiles, (Ze) => Ze.twin ? `twin ${Ze.x}` : e(u)[Ze.index].s, (Ze, He) => {
          var $e = Bn(), mt = Qe($e);
          {
            var ze = (yt) => {
              var oe = Fh();
              let pe;
              var We = f(oe);
              D(() => {
                pe = Ht(oe, "", pe, {
                  left: `${e(He).x ?? ""}px`,
                  top: `${e(He).y ?? ""}px`,
                  width: `${e(He).w ?? ""}px`,
                  height: `${e(He).h ?? ""}px`
                }), ce(We, "src", `/t/${e(He).twin.s ?? ""}.webp?now`);
              }), y(yt, oe);
            }, nt = (yt) => {
              const oe = /* @__PURE__ */ q(() => e(u)[e(He).index]);
              {
                let pe = /* @__PURE__ */ q(() => e(R).has(e(oe).s)), We = /* @__PURE__ */ q(() => e(h) && e(d) === e(He).index);
                ph(yt, {
                  get shot() {
                    return e(oe);
                  },
                  get box() {
                    return e(He);
                  },
                  get kept() {
                    return e(o)[e(oe).s];
                  },
                  get best() {
                    return e(pe);
                  },
                  get focused() {
                    return e(We);
                  },
                  onopen: () => Z(e(He).index),
                  onflip: () => me([[e(oe), !e(o)[e(oe).s]]]),
                  onmenu: (Ve) => {
                    Ve.preventDefault(), w(d, e(He).index, !0), w(b, { x: Ve.clientX, y: Ve.clientY, shot: e(oe) });
                  }
                });
              }
            };
            G(mt, (yt) => {
              e(He).twin ? yt(ze) : yt(nt, -1);
            });
          }
          y(Ze, $e);
        }), D(() => he = Ht(Y, "", he, {
          top: `${e(ae).top ?? ""}px`,
          height: `${e(ae).height ?? ""}px`
        })), y(Fe, Y);
      }, ft = (Fe) => {
        var Y = Bh();
        let he;
        var Ie = f(Y), Ue = p(Ie), Ze = f(Ue);
        D(
          (He, $e) => {
            he = Ht(Y, "", he, { top: `${e(ae).top ?? ""}px` }), F(Ie, `${He ?? ""} `), F(Ze, $e);
          },
          [
            () => Ol(e(ae).day),
            () => Ce(e(ae).indices)
          ]
        ), y(Fe, Y);
      };
      G(Le, (Fe) => {
        e(ae).tiles ? Fe(at) : Fe(ft, -1);
      });
    }
    y($, Ae);
  });
  var tt = p(Je, 2);
  {
    var it = ($) => {
      var ae = Hh(), Ae = f(ae);
      D(() => F(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y($, ae);
    };
    G(tt, ($) => {
      e(l) && !e(u).length && $(it);
    });
  }
  var xt = p(Se, 2);
  {
    var Ne = ($) => {
      var ae = Yh(), Ae = f(ae);
      {
        var Le = (yt) => {
          var oe = qh(), pe = f(oe);
          D(() => F(pe, e(i) || a())), y(yt, oe);
        };
        G(Ae, (yt) => {
          (e(i) || a()) && yt(Le);
        });
      }
      var at = p(Ae, 2), ft = f(at);
      let Fe;
      var Y = p(f(ft)), he = f(Y), Ie = p(Y, 4);
      let Ue;
      var Ze = f(Ie), He = p(ft, 2), $e = p(He, 2), mt = p($e, 2), ze = p(mt, 2), nt = f(ze);
      pn(at, (yt) => mn?.(yt)), D(
        (yt, oe, pe) => {
          Fe = Ht(ft, "", Fe, yt), F(he, oe), Ue = Xe(Ie, 1, "svelte-1bn1j5r", null, Ue, { some: e(C).discarding }), F(Ze, pe), mt.disabled = !e(m).length, ze.disabled = !e(l), F(nt, e(S) ? `Add ${e(S)}` : "Finish");
        },
        [
          () => ({ "--digits": `${wt(e(s).length).length ?? ""}ch` }),
          () => wt(e(C).keeping),
          () => wt(e(C).discarding)
        ]
      ), X("click", He, () => w(x, "cancel")), X("click", $e, () => w(x, "keys")), X("click", mt, U), X("click", ze, () => w(x, "add")), y($, ae);
    };
    G(xt, ($) => {
      (e(l) || e(i)) && $(Ne);
    });
  }
  var Ye = p(xt, 2);
  {
    var ue = ($) => {
      {
        let ae = /* @__PURE__ */ q(() => we(e(b).shot));
        oi($, {
          get x() {
            return e(b).x;
          },
          get y() {
            return e(b).y;
          },
          get items() {
            return e(ae);
          },
          onclose: () => w(b, null)
        });
      }
    };
    G(Ye, ($) => {
      e(b) && $(ue);
    });
  }
  var de = p(Ye, 2);
  {
    var Me = ($) => {
      const ae = /* @__PURE__ */ q(() => e(B).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ q(() => e(R).has(e(u)[e(d)].s));
        Ch($, {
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
            return e(ae);
          },
          ongo: (Le) => Pe(e(d) + Le),
          onflip: () => me([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => Q(e(u)[e(d)].g),
          onclose: () => w(g, !1)
        });
      }
    };
    G(de, ($) => {
      e(g) && e(u)[e(d)] && $(Me);
    });
  }
  var Te = p(de, 2);
  {
    var ct = ($) => {
      {
        let ae = /* @__PURE__ */ q(() => e(S) ? `Add ${e(S)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ q(() => e(S) ? `Add ${e(S)}` : "Finish");
        ol($, {
          get title() {
            return e(ae);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => w(x, ""),
          onyes: async () => {
            w(x, ""), await se, t.onadd();
          },
          children: (Le, at) => {
            var ft = Uh(), Fe = f(ft);
            {
              var Y = ($e) => {
                var mt = Ui(), ze = f(mt);
                D((nt) => F(ze, `${nt ?? ""} will be copied into the library.`), [() => Pn(e(C).bytes)]), y($e, mt);
              };
              G(Fe, ($e) => {
                e(S) && $e(Y);
              });
            }
            var he = p(Fe, 2);
            {
              var Ie = ($e) => {
                var mt = Ui(), ze = f(mt);
                D((nt) => F(ze, `The ${nt ?? ""} discarded will be remembered as turned down.`), [() => wt(e(C).discarding)]), y($e, mt);
              };
              G(he, ($e) => {
                e(C).discarding && $e(Ie);
              });
            }
            var Ue = p(he, 2), Ze = p(f(Ue)), He = f(Ze);
            D(
              ($e) => {
                ce(Ze, "title", t.batch.source), F(He, $e);
              },
              [() => Uo(t.batch.source)]
            ), y(Le, ft);
          },
          $$slots: { default: !0 }
        });
      }
    }, ut = ($) => {
      ol($, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ae, Ae) => {
          var Le = Wh();
          y(ae, Le);
        },
        $$slots: { default: !0 }
      });
    }, Tt = ($) => {
      ol($, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(x, ""),
        onyes: () => w(x, ""),
        children: (ae, Ae) => {
          var Le = Vh(), at = Qe(Le);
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
            ([ft, Fe]) => ft,
            (ft, Fe) => {
              var Y = /* @__PURE__ */ q(() => kr(Fe, 2));
              let he = () => e(Y)[0], Ie = () => e(Y)[1];
              var Ue = Gh(), Ze = Qe(Ue);
              kt(Ze, 20, () => he().split(" "), (mt) => mt, (mt, ze) => {
                var nt = Kh(), yt = f(nt);
                D(() => F(yt, ze)), y(mt, nt);
              });
              var He = p(Ze, 2), $e = f(He);
              D(() => F($e, Ie())), y(ft, Ue);
            }
          ), y(ae, Le);
        },
        $$slots: { default: !0 }
      });
    };
    G(Te, ($) => {
      e(x) === "add" ? $(ct) : e(x) === "cancel" ? $(ut, 1) : e(x) === "keys" && $(Tt, 2);
    });
  }
  D(() => {
    Ee = Ht(Se, "", Ee, { "padding-top": `${e(N) + 30}px` }), qe = Ht(Je, "", qe, { height: `${e(E).height ?? ""}px` });
  }), cv("y", () => e(M), ($) => w(M, $, !0)), Ou("innerHeight", ($) => w(z, $, !0)), X("pointermove", Je, Re), cr(Je, "clientWidth", ($) => w(k, $)), y(n, Ke), Ct();
}
It(["click", "pointermove"]);
var Zh = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Qh = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), $h = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), eg = /* @__PURE__ */ T(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function tg(n, t) {
  Ot(t, !0);
  let a = ne(t, "error", 3, ""), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee(void 0);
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
  ri(n, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var x = eg(), m = p(Qe(x), 2);
      kt(
        m,
        17,
        () => e(s) ?? [],
        (S) => S.path,
        (S, L) => {
          var j = Zh(), W = p(f(j), 2), K = f(W), ge = f(K), te = p(K, 2), se = f(te), ie = p(W, 2), me = f(ie);
          D(
            (U, V) => {
              j.disabled = !!e(l), ce(j, "title", e(L).path), F(ge, e(L).label || "Card"), F(se, `${U ?? ""} · ${V ?? ""} on it`), F(me, e(l) === e(L).path ? "Starting…" : "Find new photos");
            },
            [
              () => Uo(e(L).path, 40),
              () => Pn(e(L).used)
            ]
          ), X("click", j, () => h(e(L).path)), y(S, j);
        },
        (S) => {
          var L = Qh(), j = f(L);
          D(() => F(j, e(s) ? "Put a card in and it will show up here." : "")), y(S, L);
        }
      );
      var b = p(m, 2), k = p(f(b), 2), M = f(k);
      Wl(M);
      var z = p(M, 2), N = f(z), B = p(z, 2);
      let R;
      var E = f(B);
      Rn(B, (S) => w(c, S), () => e(c));
      var O = p(b, 2);
      {
        var C = (S) => {
          var L = $h(), j = f(L);
          D(() => F(j, e(i) || a())), y(S, L);
        };
        G(O, (S) => {
          (e(i) || a()) && S(C);
        });
      }
      D(
        (S, L) => {
          ce(M, "title", e(r)), z.disabled = e(o), F(N, e(o) ? "Choosing…" : "Choose…"), R = Xe(B, 1, "menu", null, R, S), B.disabled = L, F(E, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), zt("submit", b, (S) => {
        S.preventDefault(), h(e(r));
      }), Ds(M, () => e(r), (S) => w(r, S)), X("click", z, d), y(v, x);
    },
    $$slots: { default: !0 }
  }), Ct();
}
It(["click"]);
var ng = /* @__PURE__ */ T('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), ag = /* @__PURE__ */ qn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), rg = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), sg = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), og = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), lg = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), ig = /* @__PURE__ */ T('<button class="menu">Cancel import</button>'), cg = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), ug = /* @__PURE__ */ T('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), dg = /* @__PURE__ */ T('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function fg(n, t) {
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
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Pn(x) : wt(x), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), h = /* @__PURE__ */ q(() => e(d) > 0.05 ? Tv(e(l).left) : ""), v = /* @__PURE__ */ q(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), g = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    ri(n, {
      get title() {
        return e(x);
      },
      children: (m, b) => {
        var k = dg(), M = Qe(k), z = f(M), N = p(M, 2);
        {
          var B = (R) => {
            var E = ug(), O = Qe(E);
            Is(O, () => e(i), (U) => {
              var V = ng();
              let Q;
              var Z = f(V);
              let we;
              D(
                (Pe) => {
                  Q = Xe(V, 1, "track svelte-1p70u5a", null, Q, { unknown: t.running && !e(d) }), ce(V, "aria-label", a[e(o)[e(i)]]), ce(V, "aria-valuenow", Pe), we = Ht(Z, "", we, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(U, V);
            });
            var C = p(O, 2), S = f(C), L = f(S), j = p(S, 2), W = f(j), K = p(C, 2);
            kt(K, 22, () => e(o), (U) => U, (U, V, Q) => {
              var Z = rg();
              let we;
              var Pe = f(Z), be = f(Pe);
              {
                var xe = (Ge) => {
                  var ve = ag();
                  y(Ge, ve);
                };
                G(be, (Ge) => {
                  e(Q) < e(i) && Ge(xe);
                });
              }
              var Re = p(Pe);
              D(() => {
                ce(Z, "aria-current", e(Q) === e(i) ? "step" : void 0), we = Xe(Z, 1, "svelte-1p70u5a", null, we, {
                  done: e(Q) < e(i),
                  now: e(Q) === e(i),
                  still: !t.running
                }), F(Re, ` ${a[V] ?? ""}`);
              }), y(U, Z);
            });
            var ge = p(K, 2);
            {
              var te = (U) => {
                var V = og(), Q = f(V), Z = f(Q), we = f(Z), Pe = p(Z), be = f(Pe), xe = p(Q, 2);
                kt(xe, 17, () => e(v), ([Re, Ge]) => Re, (Re, Ge) => {
                  var ve = /* @__PURE__ */ q(() => kr(e(Ge), 2));
                  let Ce = () => e(ve)[0], re = () => e(ve)[1];
                  var _e = sg(), Ke = f(_e), st = f(Ke), Se = p(Ke), Ee = f(Se);
                  D(
                    (Je) => {
                      Xe(_e, 1, qo(Ce()), "svelte-1p70u5a"), F(st, Je), F(Ee, re());
                    },
                    [
                      () => t.batch?.files ? wt(t.batch.counts[Ce()] ?? 0) : "–"
                    ]
                  ), y(Re, _e);
                }), D(
                  (Re, Ge) => {
                    F(we, Re), F(be, `found${Ge ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? wt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Pn(t.batch.bytes)}` : ""
                  ]
                ), y(U, V);
              };
              G(ge, (U) => {
                e(s) || U(te);
              });
            }
            var se = p(ge, 2);
            {
              var ie = (U) => {
                var V = lg(), Q = p(f(V), 2);
                X("click", Q, function(...Z) {
                  t.onstop?.apply(this, Z);
                }), y(U, V);
              }, me = (U) => {
                var V = cg(), Q = f(V);
                let Z;
                var we = f(Q), Pe = p(Q, 2);
                {
                  var be = (Re) => {
                    var Ge = ig();
                    X("click", Ge, function(...ve) {
                      t.oncancel?.apply(this, ve);
                    }), y(Re, Ge);
                  };
                  G(Pe, (Re) => {
                    e(s) || Re(be);
                  });
                }
                var xe = p(Pe, 2);
                D(
                  (Re) => {
                    Z = Xe(Q, 1, "svelte-1p70u5a", null, Z, Re), F(we, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), X("click", xe, function(...Re) {
                  t.oncontinue?.apply(this, Re);
                }), y(U, V);
              };
              G(se, (U) => {
                t.running ? U(ie) : U(me, -1);
              });
            }
            D(
              (U) => {
                F(L, `${U ?? ""} `), F(W, t.running ? e(h) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(R, E);
          };
          G(N, (R) => {
            t.running !== "drop" && R(B);
          });
        }
        D(
          (R) => {
            ce(M, "title", t.batch?.source), F(z, `${R ?? ""} `);
          },
          [
            () => t.batch ? Uo(t.batch.source, 72) : ""
          ]
        ), y(m, k);
      },
      $$slots: { default: !0 }
    });
  }
  Ct();
}
It(["click"]);
var vg = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), hg = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), gg = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function pg(n, t) {
  Ot(t, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ee(Ft(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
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
  var h = Bn(), v = Qe(h);
  {
    var g = (m) => {
      {
        let b = /* @__PURE__ */ q(() => e(a).error || e(r));
        Jh(m, {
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
      var b = gg(), k = Qe(b);
      Wo(k, {});
      var M = p(k, 2), z = f(M);
      {
        var N = (C) => {
          var S = vg(), L = f(S);
          D(() => F(L, e(r) || "Loading…")), y(C, S);
        }, B = (C) => {
          var S = hg();
          y(C, S);
        }, R = (C) => {
          {
            let S = /* @__PURE__ */ q(() => e(r) || e(a).error);
            tg(C, {
              onscan: (L) => u(() => Zn.scan(L)),
              get error() {
                return e(S);
              }
            });
          }
        }, E = (C) => {
          eh(C, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, O = (C) => {
          {
            let S = /* @__PURE__ */ q(() => e(i) === "start" ? null : e(l)), L = /* @__PURE__ */ q(() => e(r) || e(a).error);
            fg(C, {
              get batch() {
                return e(S);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(L);
              },
              onstop: () => u(Zn.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Zn.add() : Zn.scan()),
              oncancel: () => u(Zn.drop)
            });
          }
        };
        G(z, (C) => {
          e(a) === null ? C(N) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? C(R, 2) : e(i) === "done" && !e(a).running ? C(E, 3) : C(O, -1) : C(B, 1);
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
class mg {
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
const bg = /\(.+\)/, _g = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class wg extends mg {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = bg.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => _g.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Df(s, "change", o)
    );
  }
}
const ts = "G:\\photos", Wi = [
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
      value: t ? `${ts}\\${t}\\${n.key}` : `${ts}\\${n.key}`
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
  const a = n.slice(0, t), r = ts.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function ui(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function yg(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Ki = { width: "wide", height: "tall", long_edge: "on the long side" };
function zo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Ki)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Ki[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function kg(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Ku(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && kg(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const oo = (n, t = Bt, a = Bt, r = Bt, s = Bt) => {
  var o = xg(), l = f(o), i = f(l), c = p(l, 2), u = f(c), d = f(u), h = p(u, 2), v = f(h);
  D(
    (g, x) => {
      Xe(l, 1, qo(t()), "svelte-1vgp6n7"), F(i, a()), F(d, g), F(v, x);
    },
    [
      () => r() === void 0 ? "…" : wt(r()),
      () => r() === void 0 ? "" : Pn(s())
    ]
  ), y(n, o);
};
var xg = /* @__PURE__ */ T('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Sg = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Mg(n, t) {
  Ot(t, !0);
  let a = ne(t, "counts", 3, null), r = ne(t, "files", 3, null), s = ne(t, "filesAt", 3, null), o = ne(t, "stale", 3, !1), l = ne(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var c = Sg(), u = f(c);
  let d;
  var h = p(f(u), 2), v = f(h);
  oo(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = p(v, 2);
  oo(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = p(u, 2), m = p(f(x), 2), b = f(m);
  let k;
  var M = f(b);
  oo(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var z = p(M, 2);
  oo(z, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var N = p(b, 2), B = f(N), R = p(m, 2);
  let E;
  var O = f(R);
  {
    var C = (W) => {
      var K = an("This can take half a minute.");
      y(W, K);
    }, S = (W) => {
      var K = an("Rules changed since this count. Recounting can take half a minute.");
      y(W, K);
    }, L = (W) => {
      var K = an();
      D(() => F(K, `Saved rules only, counted at ${s() ?? ""}.`)), y(W, K);
    }, j = (W) => {
      var K = an("Not counted yet.");
      y(W, K);
    };
    G(O, (W) => {
      e(i) ? W(C) : o() ? W(S, 1) : r() ? W(L, 2) : W(j, -1);
    });
  }
  D(() => {
    d = Xe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Xe(b, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), N.disabled = e(i), F(B, e(i) ? "Counting…" : "Recount"), E = Xe(R, 1, "svelte-1vgp6n7", null, E, { stale: o() });
  }), X("click", N, function(...W) {
    t.onfiles?.apply(this, W);
  }), y(n, c), Ct();
}
It(["click"]);
function Gu(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Eg(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function Tg(n, t, a) {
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
let Gi = "";
var Ag = /* @__PURE__ */ T('<span class="badge"> </span>'), Rg = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Pg = /* @__PURE__ */ T('<button class="link">Name people</button>'), zg = /* @__PURE__ */ T('<button class="link">Clear</button>'), Og = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Cg = /* @__PURE__ */ T('<span class="n"> </span>'), Lg = /* @__PURE__ */ T('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Ng = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), Ig = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Dg = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Xu(n, t) {
  Ot(t, !0);
  let a = ne(t, "dimensions", 19, () => []), r = ne(t, "filters", 19, () => ({})), s = ne(t, "onfilter", 3, () => {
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
  }, i = (N) => {
    const [B, R] = [
      l[a()[N - 1]?.name],
      l[a()[N].name]
    ];
    return B !== void 0 && R !== void 0 && B !== R;
  };
  let c = /* @__PURE__ */ ee(Ft(Gi)), u = /* @__PURE__ */ ee("");
  const d = (N) => r()[N] ?? [], h = /* @__PURE__ */ q(() => a().find((N) => N.name === e(c)) ?? a().find((N) => d(N.name).length > 0) ?? a().find(({ one: N, options: B }) => !N && B.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ q(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ q(() => (e(h)?.options ?? []).filter((N) => e(v).every((B) => N.label.toLowerCase().includes(B))));
  function x(N) {
    w(c, Gi = N, !0), w(u, "");
  }
  function m(N) {
    N.key !== "Escape" || !e(u) || (N.preventDefault(), N.stopPropagation(), w(u, ""));
  }
  var b = Dg(), k = f(b);
  kt(k, 23, a, (N) => N.name, (N, B, R, E) => {
    const O = /* @__PURE__ */ q(() => d(e(B).name).length);
    var C = Rg();
    let S;
    var L = f(C), j = f(L), W = p(L, 2);
    {
      var K = (ge) => {
        var te = Ag(), se = f(te);
        D(() => F(se, e(O))), y(ge, te);
      };
      G(W, (ge) => {
        e(O) && ge(K);
      });
    }
    D(
      (ge) => {
        S = Xe(C, 1, "item kind svelte-19tg5h7", null, S, ge), ce(C, "aria-selected", e(B) === e(h)), ce(C, "data-current", e(B) === e(h)), F(j, e(B).title);
      },
      [
        () => ({
          here: e(B) === e(h),
          starts: i(e(R))
        })
      ]
    ), X("click", C, () => x(e(B).name)), y(N, C);
  });
  var M = p(k, 2);
  {
    var z = (N) => {
      var B = Ig(), R = f(B), E = f(R), O = f(E), C = p(E, 2);
      {
        var S = (se) => {
          var ie = Pg();
          X("click", ie, () => location.assign("/people")), y(se, ie);
        };
        G(C, (se) => {
          e(h).name === "person" && !hn && se(S);
        });
      }
      var L = p(C, 2);
      {
        var j = (se) => {
          var ie = zg();
          X("click", ie, () => s()(e(h).name, [])), y(se, ie);
        }, W = /* @__PURE__ */ q(() => d(e(h).name).length);
        G(L, (se) => {
          e(W) && se(j);
        });
      }
      var K = p(R, 2);
      {
        var ge = (se) => {
          var ie = Og();
          D(() => ce(ie, "aria-label", `Search ${e(h).title ?? ""}`)), X("keydown", ie, m), Ds(ie, () => e(u), (me) => w(u, me)), y(se, ie);
        };
        G(K, (se) => {
          e(h).options.length > o && se(ge);
        });
      }
      var te = p(K, 2);
      kt(
        te,
        21,
        () => e(g),
        (se) => se.value,
        (se, ie) => {
          const me = /* @__PURE__ */ q(() => Eg(e(h), r(), e(ie).value));
          var U = Lg();
          let V;
          var Q = f(U), Z = p(Q, 2), we = f(Z), Pe = p(Z, 2);
          {
            var be = (xe) => {
              var Re = Cg(), Ge = f(Re);
              D((ve) => F(Ge, ve), [() => wt(e(ie).count)]), y(xe, Re);
            };
            G(Pe, (xe) => {
              e(ie).count !== null && xe(be);
            });
          }
          D(() => {
            V = Xe(U, 1, "item", null, V, { on: e(me) }), ce(U, "role", e(h).one ? "radio" : "checkbox"), ce(U, "aria-checked", e(me)), ce(U, "title", e(ie).label), Xe(Q, 1, qo(e(h).one ? "tickmark" : "box")), F(we, e(ie).label);
          }), X("click", U, () => s()(e(h).name, Tg(e(h), r(), e(ie).value))), y(se, U);
        },
        (se) => {
          var ie = Ng(), me = f(ie);
          D((U) => F(me, U), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(se, ie);
        }
      ), D(() => {
        ce(B, "aria-label", e(h).title), F(O, e(h).title), ce(te, "role", e(h).one ? "radiogroup" : null), ce(te, "aria-label", e(h).one ? e(h).title : null);
      }), y(N, B);
    };
    G(M, (N) => {
      e(h) && N(z);
    });
  }
  y(n, b), Ct();
}
It(["click", "keydown"]);
const Ju = "photolib.mix";
function Fg(n, t) {
  return n[t.name] ?? t.start;
}
function jg(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Zu(n) {
  return Object.keys(n).length > 0;
}
function Vi(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Xi(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function Bg(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function Hg() {
  try {
    const n = JSON.parse(localStorage.getItem(Ju) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function qg(n) {
  try {
    localStorage.setItem(Ju, JSON.stringify(n));
  } catch {
  }
  return n;
}
var Yg = /* @__PURE__ */ T('<button class="link">Reset</button>'), Ug = /* @__PURE__ */ T('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Wg = /* @__PURE__ */ T('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Kg = /* @__PURE__ */ T('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Qu(n, t) {
  Ot(t, !0);
  let a = ne(t, "groups", 19, () => []), r = ne(t, "mix", 19, () => ({})), s = ne(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ee(Ft({ ...r() }));
  const l = Lu((k) => s()(k), 220);
  uv(() => l.now(wi(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((k) => k.sliders));
  function c(k, M) {
    w(o, jg(e(o), k, M), !0), l(wi(e(o)));
  }
  function u(k) {
    w(o, k, !0), l.now(k);
  }
  var d = Kg(), h = f(d), v = p(f(h), 2), g = p(v, 2);
  {
    var x = (k) => {
      var M = Yg();
      X("click", M, () => u({})), y(k, M);
    }, m = /* @__PURE__ */ q(() => Zu(e(o)));
    G(g, (k) => {
      e(m) && k(x);
    });
  }
  var b = p(h, 2);
  kt(b, 21, a, (k) => k.title, (k, M) => {
    var z = Wg(), N = f(z), B = f(N), R = p(N, 2);
    kt(R, 17, () => e(M).sliders, (E) => E.name, (E, O) => {
      const C = /* @__PURE__ */ q(() => Fg(e(o), e(O)));
      var S = Ug();
      let L;
      var j = f(S), W = f(j), K = p(j, 2);
      let ge;
      var te = f(K);
      D(
        (se) => {
          ce(S, "title", e(O).about), L = Xe(S, 1, "svelte-1t49skv", null, L, { moved: e(O).name in e(o) }), F(W, e(O).label), ge = Ht(K, "", ge, { "--at": (e(C) + 100) / 200 }), Ba(te, e(C)), ce(te, "aria-label", e(O).label), ce(te, "aria-valuetext", se);
        },
        [
          () => e(C) === 0 ? "Not counted" : `${Math.abs(e(C))}% ${e(C) < 0 ? "less" : "more"}`
        ]
      ), X("input", te, (se) => c(e(O), se.currentTarget.valueAsNumber)), X("dblclick", te, () => c(e(O), e(O).start)), y(E, S);
    }), D(() => F(B, e(M).title)), y(k, z);
  }), X("click", v, () => u(Bg(e(i)))), y(n, d), Ct();
}
It(["click", "input", "dblclick"]);
var Gg = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function Ss(n, t) {
  Ot(t, !0);
  let a = ne(t, "left", 3, 0), r = /* @__PURE__ */ ee(null);
  dn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Gg();
  let o;
  var l = f(s);
  Ws(l, () => t.children), Rn(s, (i) => w(r, i), () => e(r)), pn(s, (i) => mn?.(i)), D(() => {
    ce(s, "aria-label", t.label), o = Ht(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    si?.apply(this, i);
  }), ha(1, s, () => Ro, () => ({ duration: 180 })), ha(2, s, () => Ro, () => ({ duration: 110 })), y(n, s), Ct();
}
It(["keydown"]);
var Vg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Xg = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Jg = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Zg = /* @__PURE__ */ T("<!> <!>", 1), Qg = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), $g = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function $u(n, t) {
  Ot(t, !0);
  let a = ne(t, "offered", 3, null), r = ne(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ne(t, "none", 3, !1), o = ne(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ ee(null);
  function u(z) {
    const N = { ...t.stacking, ...z };
    r().photos > 0 ? w(c, N, !0) : o()(N);
  }
  function d(z) {
    z !== e(i) && u({ level: z === a().default ? null : z });
  }
  var h = $g(), v = f(h), g = p(f(v), 2);
  let x;
  var m = p(v, 2);
  {
    var b = (z) => {
      var N = Zg(), B = Qe(N);
      {
        var R = (C) => {
          var S = Xg(), L = p(f(S), 2);
          kt(L, 21, () => e(l), (K) => K.value, (K, ge) => {
            var te = Vg();
            let se;
            var ie = f(te);
            D(() => {
              se = Xe(te, 1, "segment", null, se, { on: e(ge).value === e(i) }), ce(te, "aria-checked", e(ge).value === e(i)), F(ie, e(ge).label);
            }), X("click", te, () => d(e(ge).value)), y(K, te);
          });
          var j = p(L, 2), W = f(j);
          D((K) => F(W, K), [
            () => e(l).find((K) => K.value === e(i))?.hint ?? ""
          ]), y(C, S);
        };
        G(B, (C) => {
          e(l).length && C(R);
        });
      }
      var E = p(B, 2);
      {
        var O = (C) => {
          var S = Jg();
          y(C, S);
        };
        G(E, (C) => {
          s() && C(O);
        });
      }
      y(z, N);
    };
    G(m, (z) => {
      t.stacking.on && z(b);
    });
  }
  var k = p(m, 2);
  {
    var M = (z) => {
      var N = Qg(), B = f(N), R = f(B), E = p(B, 2), O = f(E), C = p(O, 2);
      D(
        (S) => F(R, `This clears your selection of ${S ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => wt(r().photos)]
      ), X("click", O, () => w(c, null)), X("click", C, () => {
        const S = e(c);
        w(c, null), o()(S);
      }), y(z, N);
    };
    G(k, (z) => {
      e(c) && z(M);
    });
  }
  D(() => {
    ce(v, "aria-checked", t.stacking.on), x = Xe(g, 1, "switch", null, x, { on: t.stacking.on });
  }), X("click", v, () => u({ on: !t.stacking.on })), y(n, h), Ct();
}
It(["click"]);
const gn = 4, os = 220, ed = 380, Oo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Ji = 384, ep = 0.9;
function tp(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Ji ? !1 : Math.max(t, a) * r >= Ji * ep;
}
const np = 3;
function td(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Oo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function Ko(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const di = 28, jl = 34, ap = 24, Co = 28, nd = 14, Zi = 6, rp = 2, sp = 0.375, op = 0.95, lp = 2e-3, ip = 0.01, cp = 0.12, up = 960, dp = 0.02, fp = 800, vp = 640, hp = 1.5, gp = 3, fi = 8;
function qa(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + fi && s < n.length; s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Qi = 2 ** 20;
function pp(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? qa(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const v = Math.round(Ko(n[h]) * Qi) / Qi, g = s ? qa(n, h, s) : u;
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
      const g = d(h + 1, v), x = o ? (Co + gn) * d(h, v) + nd * g : (di - gn) * g;
      return (a - gn * (v - h - 1) - x + i[v - t] - i[h - t]) / (l[v - t] - l[h - t]);
    }
  };
}
function mp(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let m = n, b; m < t; m = b) {
    for (b = m + 1; b < t && !l(b); ) b++;
    (s || !l(m) || o(m, b) < a * op) && u.fill(1, m - n, b - n);
  }
  const d = (m) => m === n || m === t || l(m) || u[m - n] === 1, h = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  h[0] = 0;
  for (let m = n + 1; m <= t; m++) {
    if (!d(m)) continue;
    const b = m === t ? r : l(m), k = u[m - 1 - n];
    for (let M = m - 1; M >= n && !(u[M - n] !== k || k && !s && i(M + 1, m)); M--) {
      if (!d(M)) continue;
      const z = o(M, m);
      let N = Math.log(z / a) ** 2;
      if (z < a && N >= h[m - n]) break;
      let B = 0;
      if (z > a) {
        const E = lp + (b ? ip : cp) * (1 - a / z);
        m === t && !r ? N = 0 : !s && E < N && ([N, B] = [E, 1]);
      }
      s && !l(M) && i(M + 1, m) && (N += dp);
      const R = h[M - n] + N;
      R < h[m - n] && (h[m - n] = R, v[m - n] = M, g[m - n] = B);
    }
  }
  const x = [];
  for (let m = t; m > n; m = x[0].from) {
    const b = v[m - n];
    x.unshift({ from: b, to: m, height: o(b, m), short: g[m - n] === 1 });
  }
  return x;
}
function bp(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - fi, d = pp(n, t, a, o, l, i), h = a <= vp && c >= ed, v = h ? a * hp : c / (1 + sp * c / a), g = h ? a * gp : fp, x = a <= up;
  let m = t, b = t;
  for (; m < u; ) {
    for (; b < u && d.wide(m, b) * v < a * Zi; ) b++;
    const k = d.wide(m, b) * v < a * Zi;
    if (k && !r) break;
    const M = mp(m, b, v, k, x, d);
    k || (M.length = Math.max(1, M.length - rp));
    for (const z of M) {
      const N = z.short || z.height > g;
      s(z.from, z.to, Math.round(N ? v : z.height), N), m = z.to;
    }
  }
  return m;
}
function _o(n, t, a, r, s, o, l = null, i = !1, c = os) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + gn : 0;
  return bp(t, a, r, s, (v, g, x, m = !1) => {
    const b = [];
    for (let M = v; l && M < g; M++) {
      const z = qa(t, M, l), N = M > 0 ? qa(t, M - 1, l) : void 0;
      z !== N && b.push({ at: M, day: z, month: N === void 0 || z?.slice(0, 7) !== N?.slice(0, 7) });
    }
    const k = b.length && !i ? jl + (v > 0 ? ap : 0) : 0;
    n.push({ top: d + k, height: x, from: v, to: g, lead: k, loose: m, days: b, beside: i }), d += k + x + gn;
  }, o, l, i, c);
}
function Wa(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += Co + gn + (l > n.from ? nd : 0) : l > n.from && (o += di - gn));
    const i = td(r, t[l]), c = Math.round(Ko(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + gn;
  }
  return s;
}
function il(n, t, a, r) {
  if (!n.days.length) return [];
  const s = Wa(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - gn - Co;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Co, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - di / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - jl, height: jl };
  });
}
function _p(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function Ps(n, t) {
  return Oo[n] ? _p(t, Oo[n].steps.length) : [];
}
function vi(n, t, a, r) {
  const { steps: s, lean: o } = Oo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, h = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: h(i), open: h(i + np * (u + 1) / t) };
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
const ns = [95, 125, 165, os, 290, ed], hi = ns.flatMap((n, t) => t ? [Math.round(Math.sqrt(ns[t - 1] * n)), n] : [n]);
function Gr(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return hi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const js = ns[0], gi = ns[ns.length - 1], ad = "photos.zoom";
function Cs(n, t, a = ns) {
  const r = Gr(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function rd(n) {
  return 100 * Math.log(n / js) / Math.log(gi / js);
}
function sd(n) {
  return Math.round(js * (gi / js) ** (n / 100));
}
function wp() {
  const n = Number(localStorage.getItem(ad));
  return n >= js && n <= gi ? n : os;
}
function yp(n) {
  return localStorage.setItem(ad, String(n)), n;
}
var kp = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), xp = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function $i(n, t) {
  Ot(t, !0);
  const a = (h, v = Bt, g = Bt, x = Bt, m = Bt, b = Bt, k = Bt, M = Bt, z = Bt) => {
    const N = /* @__PURE__ */ q(() => Cs(t.size, v()));
    var B = kp(), R = f(B), E = f(R);
    D(() => {
      ce(B, "title", x()), ce(B, "aria-label", g()), ce(B, "aria-disabled", e(N) === null), ce(E, "x", m()), ce(E, "y", b()), ce(E, "width", k()), ce(E, "height", M()), ce(E, "rx", z());
    }), X("click", B, () => e(N) !== null && t.onzoom(e(N))), y(h, B);
  }, r = /* @__PURE__ */ q(() => rd(t.size));
  function s(h) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[h.key];
    if (!v) return;
    h.preventDefault();
    const g = Cs(t.size, v, hi);
    g !== null && t.onzoom(g);
  }
  var o = xp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = p(l, 2);
  let c;
  var u = p(f(i), 6), d = p(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), D(
    (h) => {
      c = Ht(i, "", c, { "--at": e(r) / 100 }), ce(u, "aria-valuetext", `${h ?? ""} pixels tall`), Ba(u, e(r));
    },
    [() => Gr(t.size)]
  ), X("keydown", u, s), X("input", u, (h) => t.onzoom(sd(h.currentTarget.valueAsNumber))), y(n, o), Ct();
}
It(["click", "keydown", "input"]);
var Sp = /* @__PURE__ */ T('<span class="badge"> </span>'), Mp = /* @__PURE__ */ T("Filters<!>", 1), Ep = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Tp = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Ap = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Rp = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Pp = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), zp = /* @__PURE__ */ T("<div><!> <!></div>"), Op = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Cp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Lp = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Np = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Ip = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Dp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Fp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), jp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Bp = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Hp = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), qp = /* @__PURE__ */ T('<button class="menu go"> </button>'), Yp = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Up = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Wp = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Kp = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Gp(n, t) {
  Ot(t, !0);
  const a = (ze, nt = Bt, yt) => {
    let oe = /* @__PURE__ */ Hs(() => Yl(yt?.(), !1));
    var pe = Ep();
    let We;
    var Ve = f(pe);
    {
      var ot = (pt) => {
        var dt = an();
        D(() => F(dt, e(xe))), y(pt, dt);
      }, vt = (pt) => {
        var dt = an("Style");
        y(pt, dt);
      }, St = (pt) => {
        var dt = Mp(), _t = p(Qe(dt));
        {
          var ht = (gt) => {
            var qt = Sp(), Dt = f(qt);
            D(() => F(Dt, e(Re))), y(gt, qt);
          };
          G(_t, (gt) => {
            e(Re) && gt(ht);
          });
        }
        y(pt, dt);
      }, Mt = (pt) => {
        var dt = an();
        D(() => F(dt, i().on ? "Stacks" : "Stacks off")), y(pt, dt);
      };
      G(Ve, (pt) => {
        nt() === "sort" ? pt(ot) : nt() === "mix" ? pt(vt, 1) : nt() === "filters" ? pt(St, 2) : pt(Mt, -1);
      });
    }
    D(() => {
      We = Xe(pe, 1, "menu svelte-zne36e", null, We, { open: e(me) === nt(), on: e(oe) }), ce(pe, "aria-expanded", e(me) === nt());
    }), X("click", pe, (pt) => Se(nt(), pt)), y(ze, pe);
  };
  let r = ne(t, "facets", 3, null), s = ne(t, "filters", 19, () => ({})), o = ne(t, "sort", 3, "newest"), l = ne(t, "dates", 3, null), i = ne(t, "stacking", 19, () => ({ on: !1, level: null })), c = ne(t, "total", 3, null), u = ne(t, "tiles", 3, null), d = ne(t, "stacked", 3, null), h = ne(t, "loading", 3, !1), v = ne(t, "day", 3, null), g = ne(t, "selecting", 3, !1), x = ne(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ne(t, "onfilter", 3, () => {
  }), b = ne(t, "onsort", 3, () => {
  }), k = ne(t, "mixes", 3, null), M = ne(t, "mix", 19, () => ({})), z = ne(t, "onmix", 3, () => {
  }), N = ne(t, "ondates", 3, () => {
  }), B = ne(t, "onstack", 3, () => {
  }), R = ne(t, "onzoom", 3, () => {
  }), E = ne(t, "onclear", 3, () => {
  }), O = ne(t, "onday", 3, () => {
  }), C = ne(t, "onleaveday", 3, () => {
  }), S = ne(t, "onselecting", 3, () => {
  }), L = ne(t, "oncopy", 3, () => {
  }), j = ne(t, "ondeselect", 3, () => {
  }), W = ne(t, "onstackthese", 3, null), K = ne(t, "ontakeout", 3, null), ge = ne(t, "seeingOut", 3, !1), te = ne(t, "fixing", 3, !1), se = ne(t, "ontriage", 3, () => {
  }), ie = ne(t, "onsignout", 3, null), me = /* @__PURE__ */ ee(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ ee(null), V = /* @__PURE__ */ ee(0), Q = /* @__PURE__ */ ee(null);
  const Z = /* @__PURE__ */ q(() => u() ?? c()), we = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), Pe = /* @__PURE__ */ q(() => Gu(r(), s())), be = /* @__PURE__ */ q(() => r()?.sorts ?? []), xe = /* @__PURE__ */ q(() => e(be).find((ze) => ze.value === o())?.label ?? o()), Re = /* @__PURE__ */ q(() => Object.values(s()).reduce((ze, nt) => ze + nt.length, 0)), Ge = /* @__PURE__ */ q(() => Vu(e(Pe), s()));
  function ve(ze) {
    m()(ze.dimension, s()[ze.dimension].filter((nt) => nt !== ze.value));
  }
  let Ce = /* @__PURE__ */ ee(!1);
  const re = /* @__PURE__ */ q(() => e(me) === "filters" ? e(Ce) : e(Ge).length > 0), _e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ke = /* @__PURE__ */ q(() => Math.min(_e[e(me)] ?? 0, e(V))), st = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(Q)?.offsetLeft ?? 0) - 13, e(V) - e(Ke))));
  function Se(ze, nt) {
    w(Q, nt.currentTarget, !0), w(Ce, e(Ge).length > 0), w(me, e(me) === ze ? "" : ze, !0);
  }
  function Ee() {
    w(me, ""), e(Q)?.focus({ preventScroll: !0 });
  }
  function Je(ze) {
    ze.key === "Escape" && e(me) && Ee();
  }
  function qe(ze) {
    e(me) && !ze.target.closest(".popover, [aria-haspopup]") && w(me, "");
  }
  function tt(ze) {
    e(me) && !ze.target.closest(".popover, [aria-haspopup]") && w(me, "");
  }
  Pt(() => {
    v()?.day, w(me, "");
  }), dn(() => {
    const ze = new ResizeObserver(([nt]) => {
      const yt = Math.round(nt.borderBoxSize?.[0]?.blockSize ?? nt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", yt + "px");
    });
    return ze.observe(e(U)), () => {
      ze.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var it = Kp();
  zt("keydown", sn, Je), zt("pointerdown", sn, qe), zt("focusin", sn, tt);
  var xt = Qe(it), Ne = f(xt), Ye = f(Ne);
  let ue;
  var de = f(Ye), Me = f(de), Te = f(Me), ct = p(Me, 2), ut = f(ct), Tt = p(ct, 2);
  {
    var $ = (ze) => {
      var nt = Tp(), yt = p(Qe(nt), 2), oe = f(yt), pe = p(yt, 2), We = f(pe);
      D(
        (Ve) => {
          F(oe, Ve), F(We, e(we) === 1 ? "stack" : "stacks");
        },
        [() => wt(e(we))]
      ), y(ze, nt);
    };
    G(Tt, (ze) => {
      e(we) && ze($);
    });
  }
  pn(Ye, (ze) => mn?.(ze));
  var ae = p(Ne, 2), Ae = f(ae);
  let Le;
  var at = f(Ae);
  {
    var ft = (ze) => {
      var nt = Ap(), yt = Qe(nt), oe = f(yt), pe = p(yt, 2), We = f(pe), Ve = p(We, 2), ot = f(Ve), vt = p(Ve, 2), St = p(pe, 2), Mt = f(St);
      a(Mt, () => "stacks", () => !i().on);
      var pt = p(Mt, 2);
      $i(pt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var dt = p(pt, 2);
      Fl(dt, {}), D(
        (_t, ht, gt) => {
          ce(We, "title", _t), We.disabled = !v().previous, F(ot, ht), ce(vt, "title", gt), vt.disabled = !v().next;
        },
        [
          () => v().previous ? Ua(v().previous) : "No earlier photos",
          () => Ua(v().day),
          () => v().next ? Ua(v().next) : "No later photos"
        ]
      ), X("click", oe, () => C()()), X("click", We, () => O()(v().previous)), X("click", vt, () => O()(v().next)), y(ze, nt);
    }, Fe = (ze) => {
      var nt = Op(), yt = Qe(nt), oe = f(yt);
      a(oe, () => "sort");
      var pe = p(oe, 2);
      {
        var We = (Dt) => {
          {
            let Zt = /* @__PURE__ */ q(() => Zu(M()));
            a(Dt, () => "mix", () => e(Zt));
          }
        };
        G(pe, (Dt) => {
          k() && Dt(We);
        });
      }
      var Ve = p(pe, 2);
      a(Ve, () => "filters", () => e(Re) > 0);
      var ot = p(Ve, 2);
      a(ot, () => "stacks", () => !i().on);
      var vt = p(ot, 2);
      let St;
      var Mt = p(vt, 2);
      {
        var pt = (Dt) => {
          var Zt = zp();
          let ke;
          var De = f(Zt);
          kt(De, 17, () => e(Ge), (Wt) => Wt.dimension + " " + Wt.value, (Wt, Yt) => {
            var rn = Rp(), zn = f(rn), Gn = f(zn);
            D(() => {
              ce(rn, "title", `${e(Yt).title ?? ""}: ${e(Yt).label ?? ""}`), ce(rn, "aria-label", `Remove ${e(Yt).title ?? ""}: ${e(Yt).label ?? ""}`), F(Gn, e(Yt).label);
            }), X("click", rn, () => ve(e(Yt))), y(Wt, rn);
          });
          var et = p(De, 2);
          {
            var At = (Wt) => {
              var Yt = Pp();
              X("click", Yt, () => E()()), y(Wt, Yt);
            };
            G(et, (Wt) => {
              e(Ge).length > 1 && Wt(At);
            });
          }
          D(() => ke = Xe(Zt, 1, "chips svelte-zne36e", null, ke, { waiting: !e(re) })), y(Dt, Zt);
        };
        G(Mt, (Dt) => {
          (e(Ge).length || e(re)) && Dt(pt);
        });
      }
      var dt = p(yt, 2), _t = f(dt);
      $i(_t, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var ht = p(_t, 2);
      Fl(ht, {});
      var gt = p(ht, 2);
      let qt;
      D(() => {
        St = Xe(vt, 1, "menu svelte-zne36e", null, St, { on: g() }), ce(vt, "aria-checked", g()), qt = Xe(gt, 1, "menu round svelte-zne36e", null, qt, { open: e(me) === "more" }), ce(gt, "aria-expanded", e(me) === "more");
      }), X("click", vt, () => S()(!g())), X("click", gt, (Dt) => Se("more", Dt)), y(ze, nt);
    };
    G(at, (ze) => {
      v() ? ze(ft) : ze(Fe, -1);
    });
  }
  pn(Ae, (ze) => mn?.(ze));
  var Y = p(Ae, 2);
  {
    var he = (ze) => {
      Ss(ze, {
        label: "Sort",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ke);
        },
        children: (nt, yt) => {
          var oe = Ip(), pe = Qe(oe);
          kt(pe, 23, () => e(be), (ot) => ot.value, (ot, vt, St) => {
            var Mt = Cp();
            let pt;
            var dt = f(Mt), _t = f(dt);
            D(() => {
              pt = Xe(Mt, 1, "item svelte-zne36e", null, pt, {
                pair: e(St) > 0 && e(St) % 2 === 0,
                on: e(vt).value === o()
              }), ce(Mt, "aria-checked", e(vt).value === o()), ce(Mt, "data-current", e(vt).value === o()), F(_t, e(vt).label);
            }), X("click", Mt, () => {
              b()(e(vt).value), Ee();
            }), y(ot, Mt);
          });
          var We = p(pe, 2);
          {
            var Ve = (ot) => {
              var vt = Np(), St = p(f(vt), 2);
              kt(St, 21, () => ni, (Mt) => Mt.value, (Mt, pt) => {
                var dt = Lp();
                let _t;
                var ht = f(dt);
                D(() => {
                  _t = Xe(dt, 1, "segment", null, _t, { on: e(pt).value === l() }), ce(dt, "aria-checked", e(pt).value === l()), F(ht, e(pt).label);
                }), X("click", dt, () => N()(e(pt).value)), y(Mt, dt);
              }), y(ot, vt);
            };
            G(We, (ot) => {
              l() !== null && ot(Ve);
            });
          }
          y(nt, oe);
        },
        $$slots: { default: !0 }
      });
    }, Ie = (ze) => {
      Ss(ze, {
        label: "Style",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ke);
        },
        children: (nt, yt) => {
          Qu(nt, {
            get groups() {
              return k();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Ue = (ze) => {
      Ss(ze, {
        label: "Filters",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ke);
        },
        children: (nt, yt) => {
          Xu(nt, {
            get dimensions() {
              return e(Pe);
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
    }, Ze = (ze) => {
      Ss(ze, {
        label: "Stacks",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ke);
        },
        children: (nt, yt) => {
          {
            let oe = /* @__PURE__ */ q(() => r()?.stacking), pe = /* @__PURE__ */ q(() => !h() && c() !== null && c() === u());
            $u(nt, {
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
                return e(pe);
              },
              get onstack() {
                return B();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, He = (ze) => {
      Ss(ze, {
        label: "More",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ke);
        },
        children: (nt, yt) => {
          var oe = jp(), pe = f(oe);
          {
            var We = (ot) => {
              var vt = Dp();
              X("click", vt, () => ie()()), y(ot, vt);
            }, Ve = (ot) => {
              var vt = Fp(), St = Qe(vt), Mt = p(St, 2), pt = p(Mt, 2), dt = p(pt, 2);
              X("click", St, () => location.assign("/add")), X("click", Mt, () => location.assign("/people")), X("click", pt, () => se()()), X("click", dt, () => location.assign("/out")), y(ot, vt);
            };
            G(pe, (ot) => {
              ie() ? ot(We) : ot(Ve, -1);
            });
          }
          y(nt, oe);
        },
        $$slots: { default: !0 }
      });
    };
    G(Y, (ze) => {
      e(me) === "sort" ? ze(he) : e(me) === "mix" && k() ? ze(Ie, 1) : e(me) === "filters" ? ze(Ue, 2) : e(me) === "stacks" ? ze(Ze, 3) : e(me) === "more" && ze(He, 4);
    });
  }
  Rn(xt, (ze) => w(U, ze), () => e(U));
  var $e = p(xt, 2);
  {
    var mt = (ze) => {
      var nt = Wp(), yt = f(nt);
      {
        var oe = (We) => {
          var Ve = Yp(), ot = Qe(Ve), vt = f(ot), St = f(vt), Mt = p(vt, 2), pt = f(Mt), dt = p(Mt, 2);
          {
            var _t = (De) => {
              var et = Bp(), At = p(Qe(et), 2), Wt = f(At), Yt = p(At, 2), rn = f(Yt);
              D(
                (zn) => {
                  F(Wt, zn), F(rn, x().stacks === 1 ? "stack" : "stacks");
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
              var et = Hp();
              D(() => et.disabled = te()), X("click", et, () => W()()), y(De, et);
            };
            G(ht, (De) => {
              W() && De(gt);
            });
          }
          var qt = p(ht, 2);
          {
            var Dt = (De) => {
              var et = qp(), At = f(et);
              D(() => {
                et.disabled = te(), F(At, ge() ? "Put back" : "Take out");
              }), X("click", et, () => K()()), y(De, et);
            };
            G(qt, (De) => {
              K() && De(Dt);
            });
          }
          var Zt = p(qt, 2), ke = p(Zt, 2);
          D(
            (De) => {
              F(St, De), F(pt, x().photos === 1 ? "photo" : "photos");
            },
            [() => wt(x().photos)]
          ), X("click", Zt, () => L()()), X("click", ke, () => j()()), y(We, Ve);
        }, pe = (We) => {
          var Ve = Up(), ot = p(Qe(Ve), 2);
          X("click", ot, () => S()(!1)), y(We, Ve);
        };
        G(yt, (We) => {
          x().photos ? We(oe) : We(pe, -1);
        });
      }
      pn(nt, (We) => mn?.(We)), ha(1, nt, () => Po, () => ({ duration: 180 })), ha(2, nt, () => Po, () => ({ duration: 120 })), y(ze, nt);
    };
    G($e, (ze) => {
      g() && !v() && ze(mt);
    });
  }
  D(
    (ze) => {
      ue = Xe(Ye, 1, "glass lifts tally svelte-zne36e", null, ue, { paired: i().on, loading: h() }), ce(Ye, "aria-busy", h()), F(Te, ze), F(ut, e(Z) === 1 ? "photo" : "photos"), Le = Xe(Ae, 1, "glass lifts bar svelte-zne36e", null, Le, { chipped: e(re) });
    },
    [() => e(Z) === null ? "…" : wt(e(Z))]
  ), cr(ae, "clientWidth", (ze) => w(V, ze)), y(n, it), Ct();
}
It(["click"]);
function Vp(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Xp(n, { delay: t = 0, duration: a = 400, easing: r = Vp, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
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
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * h}px;padding-${u[1]}: ${k * v}px;margin-${u[0]}: ${k * g}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * m}px;border-${u[1]}-width: ${k * b}px;min-${i}: 0`
  };
}
var Jp = /* @__PURE__ */ qn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Vr(n, t) {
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
  var r = Jp(), s = f(r);
  D(() => ce(s, "d", a[t.name])), y(n, r);
}
var Zp = /* @__PURE__ */ T('<span class="n"> </span>'), Qp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), $p = /* @__PURE__ */ T('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), e1 = /* @__PURE__ */ T('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), t1 = /* @__PURE__ */ T('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out removes them.</p></div>');
function n1(n, t) {
  Ot(t, !0), dn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Everything", "Full screen as well"]
  }, r = /* @__PURE__ */ q(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((h) => {
      const [v, g] = a[h.edge] ?? [`Up to ${h.edge} pixels`, "To zoom in further"];
      return { ...h, name: v, hint: g };
    })
  ]), s = /* @__PURE__ */ q(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ q(() => `${Pn(t.keeping.done)} of ${Pn(t.keeping.total)}`), l = /* @__PURE__ */ q(() => ({
    working: t.keeping.total ? `${e(o)}. Leave this open until it is done.` : "Starting…",
    wifi: `${e(o)}. Goes on when you are on Wi-Fi.`,
    offline: "No connection. Goes on when there is one.",
    full: "There is not enough free space on this phone.",
    kept: "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var i = t1(), c = f(i);
  kt(c, 21, () => e(r), (h) => h.edge, (h, v) => {
    var g = Qp();
    let x;
    var m = f(g), b = f(m), k = p(b), M = f(k), z = p(m, 2);
    {
      var N = (B) => {
        var R = Zp(), E = f(R);
        D((O) => F(E, O), [() => Pn(e(v).bytes)]), y(B, R);
      };
      G(z, (B) => {
        e(v).bytes && B(N);
      });
    }
    D(() => {
      x = Xe(g, 1, "item svelte-1rx2grp", null, x, { on: e(v).edge === t.keeping.level }), ce(g, "aria-checked", e(v).edge === t.keeping.level), F(b, e(v).name), F(M, e(v).hint);
    }), X("click", g, () => e(v).edge !== t.keeping.level && t.onkeep(e(v).edge)), y(h, g);
  });
  var u = p(c, 2);
  {
    var d = (h) => {
      var v = e1(), g = f(v);
      {
        var x = (k) => {
          var M = $p(), z = f(M);
          let N;
          D(() => N = Ht(z, "", N, { width: `${e(s) * 100}%` })), y(k, M);
        };
        G(g, (k) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && k(x);
        });
      }
      var m = p(g, 2), b = f(m);
      D(() => F(b, e(l))), y(h, v);
    };
    G(u, (h) => {
      t.keeping.level && e(l) && h(d);
    });
  }
  y(n, i), Ct();
}
It(["click"]);
var a1 = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
function Ir(n, t) {
  Ot(t, !0);
  let a = ne(t, "slim", 3, !1), r = /* @__PURE__ */ ee(null);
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
  var o = a1();
  let l;
  var i = f(o);
  Ws(i, () => t.children), Rn(o, (c) => w(r, c), () => e(r)), pn(o, (c) => mn?.(c)), D(() => {
    l = Xe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ce(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    si?.apply(this, c);
  }), ha(1, o, () => s, () => ({ duration: 240 })), ha(2, o, () => s, () => ({ duration: 120 })), y(n, o), Ct();
}
It(["keydown"]);
var r1 = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function s1(n, t) {
  Ot(t, !0);
  let a = /* @__PURE__ */ ee(!1);
  const r = /* @__PURE__ */ q(() => rd(t.size) / 100);
  function s(m) {
    const b = Cs(t.size, m);
    b !== null && t.onzoom(b);
  }
  function o(m) {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    b && (m.preventDefault(), m.stopPropagation(), s(b));
  }
  var l = r1();
  let i, c;
  var u = f(l), d = f(u);
  Vr(d, { name: "smaller" });
  var h = p(u, 2), v = p(f(h), 4), g = p(h, 2), x = f(g);
  Vr(x, { name: "larger" }), D(
    (m, b) => {
      i = Xe(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Ht(l, "", c, { "--at": e(r) }), u.disabled = m, ce(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), Ba(v, e(r) * 100), g.disabled = b;
    },
    [
      () => Cs(t.size, -1) === null,
      () => Cs(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", v, (m) => t.onzoom(sd(m.currentTarget.valueAsNumber))), X("keydown", v, o), X("pointerdown", v, () => w(a, !0)), X("pointerup", v, () => w(a, !1)), zt("pointercancel", v, () => w(a, !1)), X("change", v, () => w(a, !1)), X("click", g, () => s(1)), y(n, l), Ct();
}
It([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const Dr = (n, t = Bt, a = Bt, r = Bt, s) => {
  let o = /* @__PURE__ */ Hs(() => Yl(s?.(), !1));
  var l = i1(), i = f(l);
  Vr(i, {
    get name() {
      return t();
    }
  }), D(() => {
    ce(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, ec = (n, t = Bt, a = Bt, r = Bt, s = Bt) => {
  var o = d1();
  kt(o, 21, a, (l) => l.value, (l, i) => {
    var c = u1();
    let u;
    var d = f(c);
    D(() => {
      u = Xe(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ce(c, "aria-checked", e(i).value === r()), F(d, e(i).label);
    }), X("click", c, () => s()(e(i).value)), y(l, c);
  }), D(() => ce(o, "aria-label", t())), y(n, o);
};
var o1 = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), l1 = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), i1 = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), c1 = /* @__PURE__ */ T("<!> <!> <!>", 1), u1 = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), d1 = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), f1 = /* @__PURE__ */ T('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), v1 = /* @__PURE__ */ T('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), h1 = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), g1 = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), p1 = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), m1 = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), b1 = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), _1 = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), w1 = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd"> </button>'), y1 = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), k1 = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), x1 = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), S1 = /* @__PURE__ */ T("<!> <!> <!> <!> <!>", 1), M1 = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), E1 = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), T1 = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), A1 = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), R1 = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), P1 = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), z1 = /* @__PURE__ */ T('<div class="styles svelte-cmxzsd"><!></div>'), O1 = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), C1 = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), L1 = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function N1(n, t) {
  Ot(t, !0);
  const a = (oe, pe = Bt, We = Bt, Ve = Bt, ot) => {
    let vt = /* @__PURE__ */ Hs(() => Yl(ot?.(), 0));
    var St = l1();
    let Mt;
    var pt = f(St);
    Vr(pt, {
      get name() {
        return We();
      }
    });
    var dt = p(pt, 2);
    {
      var _t = (ht) => {
        var gt = o1(), qt = f(gt);
        D(() => F(qt, e(vt))), y(ht, gt);
      };
      G(dt, (ht) => {
        e(vt) && ht(_t);
      });
    }
    D(() => {
      Mt = Xe(St, 1, "tool svelte-cmxzsd", null, Mt, { on: e(V) === pe() }), ce(St, "aria-label", Ve()), ce(St, "aria-expanded", e(V) === pe());
    }), X("click", St, (ht) => qe(pe(), ht)), y(oe, St);
  }, r = (oe) => {
    var pe = c1(), We = Qe(pe);
    a(We, () => "stacks", () => "stacks", () => "Stacks");
    var Ve = p(We, 2);
    a(Ve, () => "zoom", () => "zoom", () => "Zoom");
    var ot = p(Ve, 2);
    Dr(ot, () => e(Pe) === "dark" ? "sun" : "moon", () => e(Pe) === "dark" ? "White background" : "Black background", () => () => w(Pe, ci(e(Pe) === "dark" ? "light" : "dark"), !0)), y(oe, pe);
  };
  let s = ne(t, "facets", 3, null), o = ne(t, "filters", 19, () => ({})), l = ne(t, "sort", 3, "newest"), i = ne(t, "dates", 3, null), c = ne(t, "stacking", 19, () => ({ on: !1, level: null })), u = ne(t, "total", 3, null), d = ne(t, "tiles", 3, null), h = ne(t, "stacked", 3, null), v = ne(t, "loading", 3, !1), g = ne(t, "day", 3, null), x = ne(t, "selecting", 3, !1), m = ne(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ne(t, "onfilter", 3, () => {
  }), k = ne(t, "onsort", 3, () => {
  }), M = ne(t, "mixes", 3, null), z = ne(t, "mix", 19, () => ({})), N = ne(t, "onmix", 3, () => {
  }), B = ne(t, "ondates", 3, () => {
  }), R = ne(t, "onstack", 3, () => {
  }), E = ne(t, "onzoom", 3, () => {
  }), O = ne(t, "onclear", 3, () => {
  }), C = ne(t, "onday", 3, () => {
  }), S = ne(t, "onleaveday", 3, () => {
  }), L = ne(t, "onselecting", 3, () => {
  }), j = ne(t, "oncopy", 3, () => {
  }), W = ne(t, "onstackthese", 3, null), K = ne(t, "ontakeout", 3, null), ge = ne(t, "seeingOut", 3, !1), te = ne(t, "fixing", 3, !1), se = ne(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), ie = ne(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), me = ne(t, "onkeep", 3, () => {
  }), U = ne(t, "onlookkeep", 3, () => {
  }), V = /* @__PURE__ */ ee(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep"
  ), Q = /* @__PURE__ */ ee(0), Z = null, we = /* @__PURE__ */ ee(null), Pe = /* @__PURE__ */ ee(Ft(ii())), be = /* @__PURE__ */ ee(
    !1
    // the corner's icon has opened into its words
  );
  const xe = /* @__PURE__ */ q(() => d() ?? u()), Re = /* @__PURE__ */ q(() => c().on ? h() ?? 0 : 0), Ge = /* @__PURE__ */ q(() => Gu(s(), o())), ve = /* @__PURE__ */ q(() => Vu(e(Ge), o())), Ce = /* @__PURE__ */ q(() => x() && !g()), re = (oe, pe) => `${wt(oe)} ${oe === 1 ? pe : pe + "s"}`, _e = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ke = /* @__PURE__ */ q(() => s()?.sorts ?? []), st = /* @__PURE__ */ q(() => e(Ke).flatMap((oe, pe) => pe % 2 ? [] : [
    {
      name: _e[oe.value] ?? oe.label,
      ways: e(Ke).slice(pe, pe + 2)
    }
  ])), Se = /* @__PURE__ */ q(() => e(st).find(({ ways: oe }) => oe.some((pe) => pe.value === l()))), Ee = /* @__PURE__ */ q(() => e(Ke).find((oe) => oe.value === l())?.label ?? "");
  function Je(oe) {
    b()(oe.dimension, o()[oe.dimension].filter((pe) => pe !== oe.value));
  }
  function qe(oe, pe) {
    Z = pe.currentTarget;
    const { left: We, width: Ve } = Z.getBoundingClientRect();
    w(Q, We + Ve / 2), w(V, e(V) === oe ? "" : oe, !0);
  }
  Pt(() => e(V) ? Fs(() => w(V, "")) : void 0), Pt(() => e(Ce) && !e(V) ? Fs(() => L()(!1)) : void 0);
  function tt(oe) {
    oe.key !== "Escape" || !e(V) || (w(V, ""), Z?.focus({ preventScroll: !0 }));
  }
  function it() {
    e(be) && se()(), w(be, !e(be));
  }
  Pt(() => {
    if (!e(be)) return;
    const oe = setTimeout(() => w(be, !1), 5e3);
    return () => clearTimeout(oe);
  });
  function xt(oe) {
    oe.target.closest(".out") || w(be, !1), !(!e(V) || oe.target.closest(".popover, .pill, .corner")) && (oe.preventDefault(), oe.stopPropagation(), w(V, ""));
  }
  Pt(() => {
    g()?.day, e(Ce), w(V, "");
  }), Pt(() => document.documentElement.style.setProperty("--rail", e(V) ? "hidden" : "visible"));
  const Ne = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  dn(() => {
    const oe = document.documentElement.style, pe = new ResizeObserver(() => oe.setProperty("--header-h", `calc(${e(we).offsetHeight}px - var(--header-top))`));
    pe.observe(e(we));
    for (const [We, Ve] of Object.entries(Ne)) oe.setProperty(We, Ve);
    return () => {
      pe.disconnect();
      for (const We in Ne) oe.removeProperty(We);
    };
  });
  var Ye = L1();
  zt("keydown", sn, tt), zt("click", sn, xt, !0);
  var ue = Qe(Ye), de = f(ue);
  let Me;
  var Te = f(de), ct = p(de, 2), ut = f(ct), Tt = p(ct, 2);
  {
    var $ = (oe) => {
      var pe = f1();
      let We;
      var Ve = f(pe);
      Vr(Ve, { name: "keep" }), D(() => {
        We = Xe(pe, 1, "corner svelte-cmxzsd", null, We, { away: e(be) }), ce(pe, "aria-expanded", e(V) === "keep");
      }), X("click", pe, (ot) => qe("keep", ot)), y(oe, pe);
    };
    G(Tt, (oe) => {
      ie() && !g() && oe($);
    });
  }
  var ae = p(Tt, 2);
  {
    var Ae = (oe) => {
      var pe = v1();
      let We;
      var Ve = f(pe);
      Vr(Ve, { name: "out" }), D(() => {
        We = Xe(pe, 1, "out svelte-cmxzsd", null, We, { open: e(be) }), ce(pe, "aria-expanded", e(be));
      }), X("click", pe, it), y(oe, pe);
    };
    G(ae, (oe) => {
      se() && !g() && oe(Ae);
    });
  }
  var Le = p(ae, 2);
  {
    var at = (oe) => {
      var pe = g1();
      kt(pe, 21, () => e(ve), (We) => We.dimension + " " + We.value, (We, Ve) => {
        var ot = h1(), vt = f(ot), St = f(vt);
        D(() => {
          ce(ot, "aria-label", `Remove ${e(Ve).title ?? ""}: ${e(Ve).label ?? ""}`), F(St, e(Ve).label);
        }), X("click", ot, () => Je(e(Ve))), y(We, ot);
      }), y(oe, pe);
    };
    G(Le, (oe) => {
      e(ve).length && !g() && oe(at);
    });
  }
  Rn(ue, (oe) => w(we, oe), () => e(we));
  var ft = p(ue, 2);
  let Fe;
  var Y = f(ft);
  {
    var he = (oe) => {
      var pe = k1(), We = Qe(pe);
      Dr(We, () => "close", () => "Stop selecting", () => () => L()(!1));
      var Ve = p(We, 2), ot = f(Ve);
      {
        var vt = (dt) => {
          var _t = m1(), ht = Qe(_t), gt = f(ht), qt = p(ht, 2);
          {
            var Dt = (Zt) => {
              var ke = p1(), De = f(ke);
              D((et) => F(De, et), [() => re(m().stacks, "stack")]), y(Zt, ke);
            };
            G(qt, (Zt) => {
              m().stacks && Zt(Dt);
            });
          }
          D((Zt) => F(gt, Zt), [() => re(m().photos, "photo")]), y(dt, _t);
        }, St = (dt) => {
          var _t = b1();
          y(dt, _t);
        };
        G(ot, (dt) => {
          m().photos ? dt(vt) : dt(St, -1);
        });
      }
      var Mt = p(Ve, 2);
      {
        var pt = (dt) => {
          var _t = y1(), ht = Qe(_t), gt = p(ht, 2);
          {
            var qt = (ke) => {
              var De = _1();
              D(() => De.disabled = te()), X("click", De, () => W()()), y(ke, De);
            };
            G(gt, (ke) => {
              W() && ke(qt);
            });
          }
          var Dt = p(gt, 2);
          {
            var Zt = (ke) => {
              var De = w1(), et = f(De);
              D(() => {
                De.disabled = te(), F(et, ge() ? "Put back" : "Take out");
              }), X("click", De, () => K()()), y(ke, De);
            };
            G(Dt, (ke) => {
              K() && ke(Zt);
            });
          }
          X("click", ht, () => j()()), y(dt, _t);
        };
        G(Mt, (dt) => {
          m().photos && dt(pt);
        });
      }
      y(oe, pe);
    }, Ie = (oe) => {
      var pe = x1(), We = Qe(pe);
      Dr(We, () => "close", () => "Back to all photos", () => () => S()());
      var Ve = p(We, 2);
      Dr(Ve, () => "back", () => "Previous day", () => () => C()(g().previous), () => !g().previous);
      var ot = p(Ve, 2);
      Dr(ot, () => "next", () => "Next day", () => () => C()(g().next), () => !g().next);
      var vt = p(ot, 2);
      r(vt), y(oe, pe);
    }, Ue = (oe) => {
      var pe = S1(), We = Qe(pe);
      a(We, () => "filters", () => "filter", () => "Filters", () => e(ve).length);
      var Ve = p(We, 2);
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
      Dr(Mt, () => "select", () => "Select", () => () => L()(!0)), y(oe, pe);
    };
    G(Y, (oe) => {
      e(Ce) ? oe(he) : g() ? oe(Ie, 1) : oe(Ue, -1);
    });
  }
  pn(ft, (oe) => mn?.(oe));
  var Ze = p(ft, 2);
  {
    var He = (oe) => {
      Ir(oe, {
        label: "Filters",
        get from() {
          return e(Q);
        },
        children: (pe, We) => {
          var Ve = E1(), ot = Qe(Ve), vt = p(f(ot), 2);
          {
            var St = (dt) => {
              var _t = M1(), ht = Qe(_t), gt = f(ht), qt = p(ht, 2);
              D((Dt) => F(gt, Dt), [
                () => e(xe) === null ? "" : re(e(xe), "photo")
              ]), X("click", qt, () => O()()), y(dt, _t);
            };
            G(vt, (dt) => {
              e(ve).length && dt(St);
            });
          }
          var Mt = p(ot, 2), pt = f(Mt);
          Xu(pt, {
            get dimensions() {
              return e(Ge);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return b();
            }
          }), y(pe, Ve);
        },
        $$slots: { default: !0 }
      });
    }, $e = (oe) => {
      Ir(oe, {
        label: "Sort",
        get from() {
          return e(Q);
        },
        children: (pe, We) => {
          var Ve = P1(), ot = p(Qe(Ve), 2), vt = f(ot);
          kt(vt, 21, () => e(st), (_t) => _t.name, (_t, ht) => {
            var gt = T1();
            let qt;
            var Dt = f(gt), Zt = f(Dt);
            D(() => {
              qt = Xe(gt, 1, "item svelte-cmxzsd", null, qt, { on: e(ht) === e(Se) }), ce(gt, "aria-checked", e(ht) === e(Se)), F(Zt, e(ht).name);
            }), X("click", gt, () => e(ht) !== e(Se) && k()(e(ht).ways[0].value)), y(_t, gt);
          });
          var St = p(vt, 2);
          {
            var Mt = (_t) => {
              var ht = A1(), gt = f(ht);
              ec(gt, () => "Order", () => e(Se).ways, l, k), y(_t, ht);
            };
            G(St, (_t) => {
              e(Se) && _t(Mt);
            });
          }
          var pt = p(St, 2);
          {
            var dt = (_t) => {
              var ht = R1(), gt = p(f(ht), 2);
              ec(gt, () => "Dates", () => ni, i, B), ha(3, ht, () => Xp, () => ({ duration: 200 })), y(_t, ht);
            };
            G(pt, (_t) => {
              i() !== null && _t(dt);
            });
          }
          y(pe, Ve);
        },
        $$slots: { default: !0 }
      });
    }, mt = (oe) => {
      Ir(oe, {
        label: "Style",
        get from() {
          return e(Q);
        },
        children: (pe, We) => {
          var Ve = z1(), ot = f(Ve);
          Qu(ot, {
            get groups() {
              return M();
            },
            get mix() {
              return z();
            },
            get onmix() {
              return N();
            }
          }), y(pe, Ve);
        },
        $$slots: { default: !0 }
      });
    }, ze = (oe) => {
      Ir(oe, {
        label: "Stacks",
        get from() {
          return e(Q);
        },
        children: (pe, We) => {
          var Ve = O1(), ot = f(Ve);
          {
            let vt = /* @__PURE__ */ q(() => s()?.stacking), St = /* @__PURE__ */ q(() => !v() && u() !== null && u() === d());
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
                return R();
              }
            });
          }
          y(pe, Ve);
        },
        $$slots: { default: !0 }
      });
    }, nt = (oe) => {
      Ir(oe, {
        label: "Keep on this phone",
        get from() {
          return e(Q);
        },
        children: (pe, We) => {
          var Ve = C1(), ot = p(Qe(Ve), 2);
          n1(ot, {
            get keeping() {
              return ie();
            },
            get onkeep() {
              return me();
            },
            get onlook() {
              return U();
            }
          }), y(pe, Ve);
        },
        $$slots: { default: !0 }
      });
    }, yt = (oe) => {
      Ir(oe, {
        label: "Zoom",
        get from() {
          return e(Q);
        },
        slim: !0,
        children: (pe, We) => {
          s1(pe, {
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
    G(Ze, (oe) => {
      e(V) === "filters" ? oe(He) : e(V) === "sort" ? oe($e, 1) : e(V) === "mix" && M() ? oe(mt, 2) : e(V) === "stacks" ? oe(ze, 3) : e(V) === "keep" && ie() ? oe(nt, 4) : e(V) === "zoom" && oe(yt, 5);
    });
  }
  D(
    (oe, pe) => {
      ce(de, "aria-busy", v()), Me = Xe(de, 1, "svelte-cmxzsd", null, Me, { loading: v() }), F(Te, oe), F(ut, pe), Fe = Xe(ft, 1, "glass pill svelte-cmxzsd", null, Fe, { picking: e(Ce) });
    },
    [
      () => g() ? Ua(g().day, "short") : e(xe) === null ? "Photos" : re(e(xe), "photo"),
      () => [
        g() ? e(xe) !== null && re(e(xe), "photo") : e(Ee),
        e(Re) > 0 && re(e(Re), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, Ye), Ct();
}
It(["click"]);
function I1(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const D1 = (n) => n <= 384 ? 64 : n <= 768 ? 32 : 12;
function F1(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function j1(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function B1(n) {
  let t = 0;
  return Object.keys(n).map(Number).sort((a, r) => a - r).map((a) => ({ edge: a, bytes: t += n[a] })).slice(1);
}
const pi = "index.json", H1 = /^pictures-(\d+)$/, mi = () => navigator.storage.getDirectory();
async function q1() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await mi()).keys()
  ) {
    const a = Number(H1.exec(t)?.[1]);
    a && n.push(a);
  }
  return n;
}
async function Y1(n, { create: t = !1 } = {}) {
  const a = await (await mi()).getDirectoryHandle(`pictures-${n}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(pi)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const U1 = async (n) => (await mi()).removeEntry(`pictures-${n}`, { recursive: !0 });
async function od(n, t, a) {
  const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
  await r.write(a), await r.close();
}
const W1 = od, tc = (n, t) => od(n, pi, JSON.stringify(t));
async function K1(n, t) {
  const a = /* @__PURE__ */ new Set([pi, ...t.map(({ name: s }) => s)]), r = [];
  for await (const s of n.keys()) a.has(s) || r.push(s);
  for (const s of r) await n.removeEntry(s);
}
const ld = "photos.keep", ul = "photos.keep.views", G1 = 4, V1 = 3e4, X1 = 5 * 6e4, J1 = 3e3, Z1 = 3e7, nc = () => Math.max(0, Number(localStorage.getItem(ld)) || 0), Q1 = () => "serviceWorker" in navigator && "caches" in window && "createWritable" in (window.FileSystemFileHandle?.prototype ?? {});
class lo extends Error {
}
function $1({ onState: n, onSaid: t, views: a }) {
  const r = { level: nc(), offers: null, state: "", done: 0, total: 0 };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0;
  const c = (E) => {
    Object.assign(r, E), n({ ...r });
  }, u = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), d = () => navigator.serviceWorker.controller, h = () => d()?.postMessage({ kept: !0 });
  function v() {
    return new Promise((E) => {
      const { port1: O, port2: C } = new MessageChannel();
      O.onmessage = ({ data: S }) => E(S), d().postMessage({ ask: "check" }, [C]);
    });
  }
  async function g() {
    if (!d()) return;
    l = Date.now();
    const E = await v();
    t(E), !E.offline && !E.signedOut && m(E.mark);
  }
  async function x(E) {
    const O = await fetch("/api/pictures", { signal: E });
    if (!O.ok) throw new Error(`/api/pictures ${O.status}`);
    const C = await O.json();
    return c({ offers: B1(C.bytes) }), C;
  }
  function m(E = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: O } = s;
    return o = o.then(() => b(O, E)).catch((C) => {
      if (O.aborted) return;
      const S = C?.name === "QuotaExceededError";
      c({ state: S ? "full" : C instanceof lo ? "wifi" : "offline" }), !S && !(C instanceof lo) && (i = setTimeout(() => m(E), V1));
    }), o;
  }
  async function b(E, O) {
    if (E.aborted) return;
    const C = nc();
    c({ level: C });
    for (const V of await q1()) V > C && await U1(V);
    if (h(), !C) return c({ state: "", done: 0, total: 0 });
    const { photos: S, bytes: L } = await x(E), j = [];
    let W = 0, K = 0;
    for (const V of Object.keys(L).map(Number).sort((Q, Z) => Q - Z)) {
      if (V > C || !S.length) continue;
      const { folder: Q, packs: Z } = await Y1(V, { create: !0 }), { good: we, missing: Pe } = j1(S, Z);
      we.length < Z.length && await tc(Q, we), await K1(Q, we);
      const be = { folder: Q, packs: we }, xe = L[V] / S.length;
      K += L[V], W += xe * (S.length - Pe.length);
      for (const Re of F1(Pe, D1(V))) j.push({ size: be, edge: V, list: Re, each: xe });
    }
    if (h(), E.aborted) return;
    const ge = K - W, te = new Set(j.map(({ size: V }) => V));
    let se = performance.now();
    if (c({ done: W, total: K, state: j.length ? "working" : "kept" }), u() && j.length) throw new lo();
    const { quota: ie = 1 / 0, usage: me = 0 } = await navigator.storage?.estimate?.() ?? {};
    if (ge > ie - me) return c({ state: "full" });
    const U = ge > Z1 ? await B() : null;
    try {
      await N(E, O);
      const V = new AbortController(), Q = AbortSignal.any([E, V.signal]), Z = async () => {
        for (let we; !Q.aborted && (we = j.shift()); ) {
          if (u()) throw new lo();
          await z(we, Q), W += we.each * we.list.length, Q.aborted || c({ done: W }), !(performance.now() - se < J1) && (se = performance.now(), await k(we.size));
        }
      };
      try {
        await Promise.all(Array.from({ length: G1 }, Z));
      } finally {
        V.abort();
        for (const we of te) await k(we).catch(() => {
        });
      }
    } finally {
      U?.release().catch(() => {
      });
    }
    E.aborted || c({ state: "kept", done: K });
  }
  async function k({ folder: E, packs: O }) {
    await tc(E, O), h();
  }
  let M = 0;
  async function z({ edge: E, size: O, list: C }, S) {
    const L = await fetch(`/many/${E}/${C.join(",")}`, { signal: S });
    if (!L.ok) throw new Error(`/many ${L.status}`);
    const j = new Uint8Array(await L.arrayBuffer()), W = I1(j);
    if (W.length !== C.length) throw new Error("/many was cut short");
    const K = W.flatMap((te, se) => te ? [{ s: C[se], bytes: j.subarray(...te) }] : []);
    if (!K.length || S.aborted) return;
    const ge = `${Date.now().toString(36)}-${M++}`;
    await W1(O.folder, ge, new Blob(K.map(({ bytes: te }) => te))), O.packs.push({ name: ge, ids: K.map(({ s: te }) => te), sizes: K.map(({ bytes: te }) => te.length) });
  }
  async function N(E, O) {
    const C = a(), S = `${O} ${JSON.stringify(C.map((L) => L(null)))}`;
    if (!(!O || localStorage.getItem(ul) === S)) {
      for (const L of C)
        for (let j = null; ; ) {
          const W = await fetch(L(j), { signal: E, priority: "low" });
          if (!W.ok) throw new Error(`the lists ${W.status}`);
          if (j = (await W.json()).next, !j) break;
        }
      localStorage.setItem(ul, S);
    }
  }
  async function B() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const R = () => {
    document.hidden || !navigator.onLine || (r.state === "offline" || r.state === "wifi" || Date.now() - l > X1) && g();
  };
  return {
    async start() {
      c({}), navigator.serviceWorker.addEventListener("message", ({ data: E }) => t(E)), document.addEventListener("visibilitychange", R), window.addEventListener("online", R), navigator.connection?.addEventListener?.("change", R), await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, d() || await new Promise((E) => navigator.serviceWorker.addEventListener("controllerchange", E, { once: !0 })), await g();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : x().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(E) {
      return localStorage.setItem(ld, String(E)), localStorage.removeItem(ul), E && navigator.storage?.persist?.(), c({ level: E, state: E ? "working" : "" }), d() ? g() : m();
    },
    /** Before signing out, which clears it all, so that nothing is put back meanwhile. */
    halt: () => s.abort()
  };
}
const em = [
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
], ac = "That photo is no longer in the library.", rc = "The file for that photo is not where it should be.", tm = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": ac,
  "/api/reveal 404": ac,
  "/api/reveal 403": rc,
  "/api/reveal 409": rc
};
function nm(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = em.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: tm[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function am(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function rm(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (R) => Math.sqrt(R) * 120, easing: l = am } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var h = sm(n), v = n.clientWidth / a.width / h, g = n.clientHeight / a.height / h, x = t.left + t.width * u, m = t.top + t.height * d, b = a.left + a.width * u, k = a.top + a.height * d, M = (x - b) * v, z = (m - k) * g, N = t.width / a.width, B = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + z * z)) : o,
    easing: l,
    css: (R, E) => {
      var O = E * M, C = E * z, S = R + E * N, L = R + E * B;
      return `transform: ${c} translate(${O}px, ${C}px) scale(${S}, ${L});`;
    }
  };
}
function sm(n) {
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
function om(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function lm(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function im(n) {
  return { action: "remove", photos: [n.s] };
}
function cm(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function um(n) {
  return n?.endsWith("-alone") ?? !1;
}
const dm = 25;
function sc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = Ko(o) * a;
    s + gn + l > t && (r.push([]), s = -gn), r.at(-1).push(l), s += gn + l;
  }
  return r;
}
function oc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(Ko)));
  const o = (d) => {
    const h = sc(n, t, d).length;
    return h * d + gn * (h - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < dm && r < s; d++) {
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
function fm(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const dl = (n) => {
  var t = vm();
  y(n, t);
};
var vm = /* @__PURE__ */ qn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), hm = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), gm = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), pm = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), mm = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), bm = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), _m = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), wm = /* @__PURE__ */ T("<div><!> <!></div>"), ym = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), km = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), xm = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Sm = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Mm = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z"> </button>'), Em = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), Tm = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Am(n, t) {
  Ot(t, !0);
  const a = (ke, De = Bt, et = Bt, At = Bt) => {
    var Wt = hm(), Yt = Qe(Wt), rn = p(Yt, 2);
    let zn;
    D(
      (Gn, ga, Ra) => {
        ce(Yt, "src", Gn), ce(Yt, "decoding", hn && !At() ? "async" : "sync"), ce(rn, "src", ga), ce(rn, "decoding", e(U) >= 0 ? "sync" : "async"), zn = Xe(rn, 1, "svelte-5g1i2z", null, zn, Ra);
      },
      [
        () => qr(De().s),
        () => To(De().s, Math.max(et().w, et().h) * devicePixelRatio),
        () => ({ loaded: e(ge).has(De().id) })
      ]
    ), zt("load", rn, () => w(ge, new Set(e(ge)).add(De().id), !0)), y(ke, Wt);
  };
  let r = ne(t, "frames", 19, () => []), s = ne(t, "cover", 3, null), o = ne(t, "origin", 3, null), l = ne(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ne(t, "caption", 3, async () => null), c = ne(t, "onsameday", 3, null), u = ne(t, "name", 3, null), d = ne(t, "onfix", 3, () => {
  }), h = ne(t, "fixing", 3, !1), v = ne(t, "still", 3, !1), g = ne(t, "back", 3, !1), x = ne(t, "forward", 3, !1), m = ne(t, "onstep", 3, () => {
  }), b = ne(t, "onreveal", 3, null), k = ne(t, "ontakeout", 3, null), M = ne(t, "seeingOut", 3, !1), z = ne(t, "onclose", 3, () => {
  }), N = /* @__PURE__ */ ee(Ft(document.documentElement.clientWidth)), B = /* @__PURE__ */ ee(Ft(document.documentElement.clientHeight));
  const R = 84, E = 44, O = /* @__PURE__ */ q(() => e(N) < 640), C = /* @__PURE__ */ q(() => e(O) ? 64 : 28), S = /* @__PURE__ */ q(() => e(O) ? 12 : 72), L = /* @__PURE__ */ q(() => r().length > 1), j = /* @__PURE__ */ q(() => e(L) ? `${r().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ q(() => r().findIndex((ke) => ke.id === s()));
  let K = /* @__PURE__ */ ee(null), ge = /* @__PURE__ */ ee(Ft(/* @__PURE__ */ new Set()));
  const te = /* @__PURE__ */ q(() => Math.max(0, e(N) - e(S) * 2)), se = /* @__PURE__ */ q(() => Math.max(0, e(B) - e(C) - R)), ie = /* @__PURE__ */ q(() => oc(r(), e(te), e(se)));
  let me = /* @__PURE__ */ ee(null);
  const U = /* @__PURE__ */ q(() => fm(r(), e(me))), V = /* @__PURE__ */ q(() => e(ie).map((ke, De) => De === e(U) ? oc([r()[De]], e(te), e(se))[0] : ke)), Q = /* @__PURE__ */ q(() => e(U) >= 0 ? `${e(U) + 1} of ${r().length}` : `${r().length} photos`), Z = /* @__PURE__ */ q(() => r()[e(U) >= 0 ? e(U) : Math.max(0, e(W))]);
  function we(ke, De, et) {
    const At = ke.id === s() || et === e(U) ? o() : l().get(ke.id);
    return At ? lc(
      {
        x: At.left - e(S),
        y: At.top - e(be) - e(C),
        w: At.width,
        h: At.height
      },
      De
    ) : null;
  }
  let Pe = window.scrollY, be = /* @__PURE__ */ ee(0);
  Pt(() => {
    o(), Pe = window.scrollY;
  });
  let xe = /* @__PURE__ */ ee(null);
  const Re = /* @__PURE__ */ q(() => e(Z)?.id);
  Pt(() => {
    const ke = e(Re);
    let De = !0;
    const et = setTimeout(
      async () => {
        const At = await i()(ke);
        De && w(xe, At, !0);
      },
      90
    );
    return () => {
      De = !1, clearTimeout(et);
    };
  });
  const Ge = 220, ve = 110, Ce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let re = /* @__PURE__ */ ee(null), _e = null, Ke = 0;
  const st = (ke) => e(K)?.querySelectorAll(".frame")[ke];
  function Se() {
    _e?.cancel(), _e = null, w(re, null);
  }
  async function Ee(ke, De) {
    const et = e(K).querySelector(".frames").getBoundingClientRect(), At = st(ke).getBoundingClientRect();
    if (Se(), w(me, De, !0), Ce() || (w(re, r()[ke].id, !0), await ir(), !e(
      K
      // closed meanwhile
    ))) return;
    const Wt = {
      x: At.left - et.left,
      y: At.top - et.top,
      w: At.width,
      h: At.height
    }, Yt = st(ke)?.animate({ transform: [lc(Wt, e(V)[ke]) ?? "none", "none"] }, {
      duration: Ge,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Yt) return Se();
    _e = Yt, Yt.onfinish = () => _e === Yt && Se();
  }
  let Je = !1;
  function qe(ke, De) {
    e(Me) || (Je = De, Ee(ke, { id: r()[ke].id, at: ke }), e(K).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ke = e(U);
    await Ee(ke, null), Je && e(K) && st(ke)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function it(ke) {
    const De = e(U) + ke;
    De < 0 || De >= r().length || (Se(), w(me, { id: r()[De].id, at: De }, !0));
  }
  Pt(() => {
    e(U), r().length < 2 && w(me, null), ir().then(() => {
      document.activeElement === document.body && e(K)?.focus({ preventScroll: !0 });
    });
  });
  const xt = 1600;
  let Ne = /* @__PURE__ */ ee(!1), Ye = 0;
  function ue() {
    w(Ne, !1), clearTimeout(Ye), Ye = setTimeout(() => w(Ne, !0), xt);
  }
  const de = 220;
  let Me = /* @__PURE__ */ ee(!1), Te = 0;
  function ct() {
    e(Me) || (Se(), w(be, window.scrollY - Pe), w(Me, !0), Te = setTimeout(z(), de));
  }
  function ut(ke, De = !1) {
    if (e(Me)) return;
    if (e(U) < 0) {
      m()(ke, De);
      return;
    }
    const et = performance.now();
    De && et - Ke < ve || (Ke = et, it(ke));
  }
  function Tt(ke) {
    const De = [...e(K).querySelectorAll("button:not(:disabled)")].filter((Wt) => Wt.checkVisibility({ visibilityProperty: !0 })), et = De.indexOf(document.activeElement), At = et >= 0 || document.activeElement === e(K);
    (ke.shiftKey ? et > 0 : At && et < De.length - 1) || (ke.preventDefault(), De.at(ke.shiftKey ? -1 : 0)?.focus());
  }
  function $(ke) {
    if (!(ke.altKey || ke.ctrlKey || ke.metaKey)) {
      if (ke.key === "Tab") {
        Tt(ke);
        return;
      }
      if (ke.key === "Escape") {
        e(U) >= 0 && !e(Me) ? tt() : ct();
        return;
      }
      if ((ke.key === "Enter" || ke.key === " ") && ke.target === e(K)) {
        if (ke.preventDefault(), ke.repeat || !e(L)) return;
        e(U) >= 0 ? tt() : qe(Math.max(0, e(W)), !1);
        return;
      }
      ke.key !== "ArrowLeft" && ke.key !== "ArrowRight" || (ke.preventDefault(), ut(ke.key === "ArrowLeft" ? -1 : 1, ke.repeat));
    }
  }
  function ae(ke) {
    ke.button !== 0 || !e(K).contains(ke.target) || ke.target.closest(".frame, .lane, .actions") || ct();
  }
  dn(() => Fs(ct)), Pt(() => e(U) >= 0 ? Fs(() => !e(Me) && tt()) : void 0), dn(() => (e(K)?.focus(), ue(), () => {
    _e?.cancel(), clearTimeout(Ye), clearTimeout(Te);
  }));
  var Ae = Tm();
  zt("keydown", sn, $), zt("pointerdown", sn, ae), zt("pointermove", sn, ue);
  let Le;
  Ht(Ae, "", {}, { "--leave": "220ms" });
  var at = f(Ae);
  let ft, Fe;
  kt(at, 31, r, (ke) => ke.id, (ke, De, et) => {
    var At = wm();
    let Wt, Yt;
    var rn = f(At);
    {
      var zn = (En) => {
        var $t = gm(), In = f($t);
        a(In, () => e(De), () => e(V)[e(et)], () => e(et) === e(W)), D(() => ce($t, "aria-label", e(et) === e(U) ? "Back to the whole stack" : `Enlarge photo ${e(et) + 1} of ${r().length}${e(et) === e(W) ? ", the cover" : ""}`)), X("click", $t, (ra) => e(et) === e(U) ? tt() : qe(e(et), ra.detail === 0)), y(En, $t);
      }, Gn = (En) => {
        var $t = pm(), In = f($t);
        a(In, () => e(De), () => e(V)[e(et)], () => !0), y(En, $t);
      };
      G(rn, (En) => {
        e(L) ? En(zn) : En(Gn, -1);
      });
    }
    var ga = p(rn, 2);
    {
      var Ra = (En) => {
        var $t = _m();
        let In;
        var ra = f($t);
        {
          var Ja = (pa) => {
            var sa = mm(), za = f(sa);
            dl(za), y(pa, sa);
          }, je = (pa) => {
            var sa = bm(), za = f(sa);
            dl(za), X("click", sa, () => d()("cover", e(De))), y(pa, sa);
          };
          G(ra, (pa) => {
            e(et) === e(W) ? pa(Ja) : pa(je, -1);
          });
        }
        var Pa = p(ra, 2);
        D(() => In = Xe($t, 1, "tools svelte-5g1i2z", null, In, {
          small: e(V)[e(et)].w < 264,
          tiny: e(V)[e(et)].w < 130
        })), X("click", Pa, () => d()("remove", e(De))), y(En, $t);
      };
      G(ga, (En) => {
        e(L) && u() && En(Ra);
      });
    }
    D(
      (En, $t) => {
        Wt = Xe(At, 1, "frame svelte-5g1i2z", null, Wt, En), Yt = Ht(At, "", Yt, $t);
      },
      [
        () => ({
          cover: e(et) === e(W),
          large: e(et) === e(U),
          top: e(De).id === e(re),
          flies: e(et) === e(W) || l().has(e(De).id) || e(Me) && e(et) === e(U)
        }),
        () => ({
          left: `${e(V)[e(et)].x ?? ""}px`,
          top: `${e(V)[e(et)].y ?? ""}px`,
          width: `${e(V)[e(et)].w ?? ""}px`,
          height: `${e(V)[e(et)].h ?? ""}px`,
          "--flight": we(e(De), e(V)[e(et)], e(et))
        })
      ]
    ), $f(At, () => rm, () => ({ duration: e(U) >= 0 || Ce() ? 0 : 220 })), y(ke, At);
  });
  var Y = p(at, 2);
  let he;
  var Ie = f(Y);
  {
    var Ue = (ke) => {
      var De = ym(), et = f(De);
      D(() => F(et, e(Q))), y(ke, De);
    };
    G(Ie, (ke) => {
      e(L) && ke(Ue);
    });
  }
  var Ze = p(Ie, 2), He = f(Ze), $e = p(Ze, 2);
  {
    var mt = (ke) => {
      var De = km(), et = Qe(De);
      let At;
      var Wt = f(et);
      dl(Wt);
      var Yt = p(Wt, 1, !0), rn = p(et, 2), zn = f(rn);
      D(() => {
        At = Xe(et, 1, "crown svelte-5g1i2z", null, At, { on: e(U) === e(W) }), ce(et, "aria-disabled", e(U) === e(W)), F(Yt, e(U) === e(W) ? "Cover" : "Make cover"), F(zn, e(O) ? "Take out" : "Take out of stack");
      }), X("click", et, () => e(U) !== e(W) && d()("cover", e(Z))), X("click", rn, () => d()("remove", e(Z))), y(ke, De);
    }, ze = (ke) => {
      var De = xm(), et = p(f(De)), At = f(et);
      D(
        (Wt) => {
          De.disabled = !e(xe)?.day, F(At, Wt);
        },
        [() => e(xe)?.day ? wt(e(xe).count) : ""]
      ), X("click", De, () => c()(s())), y(ke, De);
    };
    G($e, (ke) => {
      e(U) >= 0 && u() ? ke(mt) : c() && ke(ze, 1);
    });
  }
  var nt = p($e, 2);
  {
    var yt = (ke) => {
      var De = Sm();
      D(() => ce(De, "title", e(L) && e(U) < 0 ? "Show the cover in its folder" : null)), X("click", De, () => b()(e(Z))), y(ke, De);
    };
    G(nt, (ke) => {
      b() && !(e(O) && e(U) >= 0) && ke(yt);
    });
  }
  var oe = p(nt, 2);
  {
    var pe = (ke) => {
      var De = Mm(), et = f(De);
      D(() => F(et, M() ? "Put back" : "Take out")), X("click", De, () => k()(e(Z))), y(ke, De);
    };
    G(oe, (ke) => {
      k() && (!e(L) || e(U) >= 0) && ke(pe);
    });
  }
  var We = p(oe, 2);
  {
    var Ve = (ke) => {
      var De = Em(), et = f(De);
      D(() => F(et, e(L) ? "Reset stack" : "Put back in stack")), X("click", De, () => d()("reset")), y(ke, De);
    }, ot = /* @__PURE__ */ q(() => e(U) < 0 && u() && (e(L) || um(u())));
    G(We, (ke) => {
      e(ot) && ke(Ve);
    });
  }
  pn(Y, (ke) => mn?.(ke));
  var vt = p(Y, 2);
  let St, Mt;
  var pt = f(vt);
  pn(pt, (ke) => mn?.(ke));
  var dt = p(vt, 2);
  let _t, ht;
  var gt = f(dt);
  pn(gt, (ke) => mn?.(ke));
  var qt = p(dt, 2);
  let Dt;
  var Zt = f(qt);
  pn(Zt, (ke) => mn?.(ke)), Rn(Ae, (ke) => w(K, ke), () => e(K)), D(
    (ke) => {
      Le = Xe(Ae, 1, "glass pane svelte-5g1i2z", null, Le, {
        resting: e(Ne),
        leaving: e(Me),
        still: v(),
        fixing: h()
      }), ce(Ae, "aria-label", e(j)), ft = Xe(at, 1, "frames svelte-5g1i2z", null, ft, { one: e(U) >= 0, moving: e(re) !== null }), Fe = Ht(at, "", Fe, { inset: `${e(C) ?? ""}px ${e(S) ?? ""}px 84px` }), he = Xe(Y, 1, "glass actions svelte-5g1i2z", null, he, { narrow: e(O) }), F(He, ke), St = Xe(vt, 1, "lane svelte-5g1i2z", null, St, { narrow: e(O) }), Mt = Ht(vt, "", Mt, {
        width: "44px",
        left: `${(e(O) ? e(S) : (e(S) - E) / 2) ?? ""}px`
      }), ce(pt, "title", `${e(U) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(pt, "aria-label", e(U) >= 0 ? "Previous in this stack" : "Previous"), pt.disabled = e(U) >= 0 ? e(U) === 0 : !g(), _t = Xe(dt, 1, "lane svelte-5g1i2z", null, _t, { narrow: e(O) }), ht = Ht(dt, "", ht, {
        width: "44px",
        right: `${(e(O) ? e(S) : (e(S) - E) / 2) ?? ""}px`
      }), ce(gt, "title", `${e(U) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(gt, "aria-label", e(U) >= 0 ? "Next in this stack" : "Next"), gt.disabled = e(U) >= 0 ? e(U) === r().length - 1 : !x(), Dt = Ht(qt, "", Dt, {
        width: "44px",
        right: `${(e(O) ? e(S) : (e(S) - E) / 2) ?? ""}px`
      }), ce(Zt, "title", e(U) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(xe)?.day ? Ua(e(xe).day, e(O) ? "short" : "long") : ""
    ]
  ), X("click", pt, () => ut(-1)), X("click", gt, () => ut(1)), X("click", Zt, ct), cr(Ae, "clientWidth", (ke) => w(N, ke)), cr(Ae, "clientHeight", (ke) => w(B, ke)), y(n, Ae), Ct();
}
It(["click"]);
var Rm = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), Pm = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), zm = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Om = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Cm(n, t) {
  Ot(t, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(null);
  async function o() {
    w(r, !0), w(s, null);
    try {
      w(a, await Kt.probe(), !0);
    } catch (v) {
      w(s, String(v), !0);
    } finally {
      w(r, !1);
    }
  }
  var l = Om(), i = f(l), c = f(i), u = p(i, 2);
  {
    var d = (v) => {
      var g = Rm(), x = f(g);
      D(() => F(x, e(s))), y(v, g);
    }, h = (v) => {
      var g = Bn(), x = Qe(g);
      {
        var m = (k) => {
          var M = Pm(), z = f(M);
          D(
            (N) => F(z, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${N ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, M);
        }, b = (k) => {
          var M = zm(), z = f(M), N = f(z), B = p(z, 2), R = f(B);
          D(
            (E) => {
              F(N, E), F(R, e(a).command);
            },
            [() => wt(e(a).worklist)]
          ), y(k, M);
        };
        G(x, (k) => {
          e(a).worklist === 0 ? k(m) : k(b, -1);
        });
      }
      y(v, g);
    };
    G(u, (v) => {
      e(s) ? v(d) : e(a) && v(h, 1);
    });
  }
  D(() => {
    i.disabled = e(r), F(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), y(n, l), Ct();
}
It(["click"]);
var Lm = /* @__PURE__ */ T("<button> </button>"), Nm = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), Im = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), Dm = /* @__PURE__ */ qn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Fm = /* @__PURE__ */ qn('<path d="m4 4 8 8M12 4l-8 8"></path>'), jm = /* @__PURE__ */ qn('<circle cx="8" cy="8"></circle>'), Bm = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), Hm = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), qm = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), Ym = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Um(n, t) {
  Ot(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null);
  const c = /* @__PURE__ */ q(() => e(r)?.state === "running"), u = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((Z) => Z.state === "failed"));
  Pt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function h() {
    try {
      const Z = await Kt.rebuildStatus();
      w(r, Z, !0), w(o, null), Z.state === "done" && Z.started_at !== e(i) && (w(i, Z.started_at, !0), t.oncomplete?.());
    } catch (Z) {
      w(o, String(Z), !0);
    }
  }
  dn(() => {
    h();
  }), Pt(() => {
    if (!e(c)) return;
    const Z = setInterval(h, 700);
    return () => clearInterval(Z);
  });
  async function v() {
    w(s, !0), w(o, null);
    try {
      w(r, await Kt.rebuild(), !0);
    } catch (Z) {
      w(o, String(Z), !0);
    }
  }
  var g = Ym(), x = Qe(g), m = f(x), b = f(m), k = p(m, 2);
  {
    var M = (Z) => {
      var we = Lm();
      let Pe;
      var be = f(we);
      D(() => {
        Pe = Xe(we, 1, "link svelte-1xjbga", null, Pe, { bad: e(r).state === "failed" }), F(be, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", we, () => w(s, !0)), y(Z, we);
    };
    G(k, (Z) => {
      e(r) && e(r).state !== "idle" && Z(M);
    });
  }
  var z = p(x, 2), N = f(z), B = f(N), R = f(B), E = p(B, 2);
  {
    var O = (Z) => {
      var we = Nm(), Pe = f(we);
      D(() => F(Pe, e(o))), y(Z, we);
    };
    G(E, (Z) => {
      e(o) && Z(O);
    });
  }
  var C = p(E, 2), S = f(C);
  {
    var L = (Z) => {
      var we = an();
      D(() => F(we, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(Z, we);
    }, j = (Z) => {
      var we = an("The grid now matches your rules.");
      y(Z, we);
    }, W = (Z) => {
      var we = an("This can take a few minutes. You can close this and it carries on.");
      y(Z, we);
    };
    G(S, (Z) => {
      e(r)?.state === "failed" ? Z(L) : e(r)?.state === "done" ? Z(j, 1) : e(c) && Z(W, 2);
    });
  }
  var K = p(C, 2);
  {
    var ge = (Z) => {
      var we = Im(), Pe = f(we);
      D(() => F(Pe, e(r).error)), y(Z, we);
    };
    G(K, (Z) => {
      e(r)?.state === "failed" && Z(ge);
    });
  }
  var te = p(K, 2);
  kt(te, 21, () => e(r)?.steps ?? [], ca, (Z, we) => {
    var Pe = Hm(), be = f(Pe), xe = f(be), Re = f(xe);
    {
      var Ge = (tt) => {
        var it = Dm();
        y(tt, it);
      }, ve = (tt) => {
        var it = Fm();
        y(tt, it);
      }, Ce = (tt) => {
        var it = jm();
        D(() => ce(it, "r", e(we).state === "running" ? 4 : 2)), y(tt, it);
      };
      G(Re, (tt) => {
        e(we).state === "done" ? tt(Ge) : e(we).state === "failed" ? tt(ve, 1) : tt(Ce, -1);
      });
    }
    var re = p(be, 2), _e = f(re), Ke = p(_e), st = f(Ke), Se = p(re, 2), Ee = f(Se), Je = p(Se, 2);
    {
      var qe = (tt) => {
        var it = Bm(), xt = p(f(it), 2), Ne = f(xt);
        D(
          (Ye) => {
            it.open = e(we).state === "failed", F(Ne, Ye);
          },
          [() => e(we).log.join(`
`)]
        ), y(tt, it);
      };
      G(Je, (tt) => {
        e(we).log.length && tt(qe);
      });
    }
    D(() => {
      Xe(Pe, 1, qo(e(we).state), "svelte-1xjbga"), F(_e, a[e(we).name] ?? e(we).name), F(st, `, ${e(we).state ?? ""}`), F(Ee, e(we).seconds === null ? "" : e(we).seconds + " s");
    }), y(Z, Pe);
  });
  var se = p(te, 2);
  {
    var ie = (Z) => {
      var we = qm(), Pe = p(f(we), 6), be = f(Pe);
      D(() => F(be, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(Z, we);
    };
    G(se, (Z) => {
      e(u) && Z(ie);
    });
  }
  var me = p(se, 2), U = f(me), V = f(U), Q = p(U, 2);
  Wl(Q), Rn(z, (Z) => w(l, Z), () => e(l)), D(() => {
    m.disabled = e(c), F(b, e(c) ? "Applying…" : "Apply to grid"), F(R, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), F(V, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", m, v), zt("close", z, () => w(s, !1)), X("click", z, (Z) => Z.target === e(l) && w(s, !1)), X("click", Q, () => w(s, !1)), y(n, g), Ct();
}
It(["click"]);
var Wm = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), ic = /* @__PURE__ */ T("<option> </option>"), Km = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Gm = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Vm(n, t) {
  Ot(t, !0);
  let a = ne(t, "candidate", 3, null), r = ne(t, "saving", 3, !1), s = ne(t, "counts", 3, null), o = ne(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), h = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const N = s().candidate_excluded_paths - s().excluded_paths, B = Pn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!N) return "Changes nothing with your current rules.";
    const R = `${wt(Math.abs(N))} ${Math.abs(N) === 1 ? "file" : "files"} (${B})`;
    return N > 0 ? `Excludes ${R} more.` : `Brings back ${R}.`;
  });
  function m(N, B) {
    const R = { ...a(), [N]: B };
    if (N === "column") {
      const E = i[B] ?? ["="];
      E.includes(R.op) || (R.op = E[0]), R.value = d.has(B) ? 0 : "";
    }
    N === "op" && B === "is null" && (R.value = null), N === "value" && d.has(R.column) && (R.value = Number(B) || 0), t.onedit(R);
  }
  var b = Bn(), k = Qe(b);
  {
    var M = (N) => {
      var B = Wm(), R = f(B), E = f(R), O = p(R, 2);
      D((C) => F(E, `Showing ${C ?? ""}.`), [() => zo(a()).toLowerCase()]), X("click", O, function(...C) {
        t.onclear?.apply(this, C);
      }), y(N, B);
    }, z = (N) => {
      var B = Gm(), R = f(B), E = f(R), O = f(E);
      O.value = O.__value = "exclude";
      var C = p(O);
      C.value = C.__value = "include";
      var S;
      so(E);
      var L = p(E, 2);
      kt(L, 21, () => l, ca, (ve, Ce) => {
        var re = ic(), _e = f(re), Ke = {};
        D(() => {
          F(_e, c[e(Ce)]), Ke !== (Ke = e(Ce)) && (re.value = (re.__value = e(Ce)) ?? "");
        }), y(ve, re);
      });
      var j;
      so(L);
      var W = p(L, 2);
      kt(W, 21, () => e(h), ca, (ve, Ce) => {
        var re = ic(), _e = f(re), Ke = {};
        D(() => {
          F(_e, u[e(Ce)]), Ke !== (Ke = e(Ce)) && (re.value = (re.__value = e(Ce)) ?? "");
        }), y(ve, re);
      });
      var K;
      so(W);
      var ge = p(W, 2);
      {
        var te = (ve) => {
          var Ce = Km();
          D(() => Ba(Ce, a().value ?? "")), X("input", Ce, (re) => m("value", re.currentTarget.value)), y(ve, Ce);
        };
        G(ge, (ve) => {
          e(v) && ve(te);
        });
      }
      var se = p(ge, 2), ie = f(se);
      ie.value = ie.__value = "end";
      var me = p(ie);
      me.value = me.__value = "0";
      var U;
      so(se);
      var V = p(R, 2), Q = f(V), Z = f(Q), we = f(Z), Pe = p(Z, 2), be = f(Pe), xe = p(Q, 2), Re = f(xe), Ge = p(xe, 2);
      D(
        (ve, Ce, re) => {
          S !== (S = a().decision ?? "exclude") && (E.value = (E.__value = a().decision ?? "exclude") ?? "", As(E, a().decision ?? "exclude")), j !== (j = a().column) && (L.value = (L.__value = a().column) ?? "", As(L, a().column)), K !== (K = a().op) && (W.value = (W.__value = a().op) ?? "", As(W, a().op)), U !== (U = ve) && (se.value = (se.__value = ve) ?? "", As(se, ve)), F(we, e(x)), ce(Pe, "title", Ce), F(be, re), xe.disabled = r(), F(Re, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => yg(a()),
          () => zo(a())
        ]
      ), X("change", E, (ve) => m("decision", ve.currentTarget.value)), X("change", L, (ve) => m("column", ve.currentTarget.value)), X("change", W, (ve) => m("op", ve.currentTarget.value)), X("change", se, (ve) => m("at", ve.currentTarget.value)), X("click", xe, function(...ve) {
        t.onconfirm?.apply(this, ve);
      }), X("click", Ge, function(...ve) {
        t.onclear?.apply(this, ve);
      }), y(N, B);
    };
    G(k, (N) => {
      a() && t.screen.rule === !1 ? N(M) : a() && N(z, 1);
    });
  }
  y(n, b), Ct();
}
It(["click", "change", "input"]);
var Xm = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), Jm = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), Zm = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), Qm = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function $m(n, t) {
  Ot(t, !0);
  let a = ne(t, "rules", 19, () => []), r = ne(t, "unmatched", 3, null), s = ne(t, "busy", 3, !1);
  var o = Qm(), l = f(o), i = p(f(l));
  {
    var c = (m) => {
      var b = Xm(), k = f(b);
      D(() => F(k, a().length)), y(m, b);
    };
    G(i, (m) => {
      a().length && m(c);
    });
  }
  var u = p(l, 2), d = f(u), h = p(u, 2), v = f(h);
  kt(v, 19, a, (m) => m.id, (m, b, k) => {
    var M = Jm(), z = f(M), N = f(z), B = p(z, 2), R = f(B), E = p(B, 2);
    let O;
    var C = f(E), S = p(E, 2), L = f(S), j = p(S, 2), W = f(j), K = p(W, 2), ge = p(K, 2);
    D(
      (te, se, ie) => {
        F(N, e(k) + 1), ce(B, "title", e(b).predicate), F(R, te), O = Xe(E, 1, "dec svelte-aof9c2", null, O, { exclude: e(b).decision === "exclude" }), F(C, e(b).decision === "exclude" ? "Exclude" : "Keep"), F(L, `${se ?? ""} files · ${ie ?? ""}`), W.disabled = s() || e(k) === 0, ce(W, "aria-label", `Move rule ${e(k) + 1} up`), K.disabled = s() || e(k) === a().length - 1, ce(K, "aria-label", `Move rule ${e(k) + 1} down`), ge.disabled = s(), ce(ge, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => zo(e(b).term),
        () => wt(e(b).paths),
        () => Pn(e(b).bytes)
      ]
    ), X("click", W, () => t.onmove(e(b), e(k) - 1)), X("click", K, () => t.onmove(e(b), e(k) + 1)), X("click", ge, () => t.ondelete(e(b))), y(m, M);
  });
  var g = p(v, 2);
  {
    var x = (m) => {
      var b = Zm(), k = p(f(b), 6), M = f(k);
      D((z, N) => F(M, `${z ?? ""} files · ${N ?? ""}`), [
        () => wt(r().paths),
        () => Pn(r().bytes)
      ]), y(m, b);
    };
    G(g, (m) => {
      r() && m(x);
    });
  }
  D(() => F(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Ct();
}
It(["click"]);
function Lo(n) {
  return n.k ?? n.s;
}
function Fr(n) {
  const t = n.m ?? [n];
  return {
    key: Lo(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function e0(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || t0(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function t0(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function cc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function fl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function n0(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function a0(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${id(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function id(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function r0(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return a0(n) + `
` + a;
}
function s0() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, h, v = null, g = !1, x = os) {
      (!(u === r && d === s && v === o && g === l && x === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = u, s = d, o = v, l = g, i = x), n = c, !(r <= 0) && (a = _o(t, n, a, r, h, s, o, l, i));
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
    step: (c, u, d, h) => o0({ rows: t, items: n, width: r, look: s }, c, u, d, h)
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
function o0({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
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
  const x = (k) => Math.max(k.x - g, g - k.x - k.w, 0);
  return { at: Wa(n[h], t, a, r).reduce(
    (k, M) => x(M) < x(k) ? M : k
  ).index, goal: g };
  function b(k) {
    return Tn(n, k, k)[0];
  }
}
function l0(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: m, top: b }, k) => {
    if (!m) return;
    const M = m.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: m, top: b, end: Math.max(b, Math.min(t, n[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const h = d ? s.find((m) => m.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((m) => {
    const b = { year: m.year, y: g, tall: u + (m === h ? 12 * c : 0), slots: Array(12).fill(null) }, k = m === h ? c : Math.max(0, u - c) / 12;
    for (const M of m.held) {
      const z = Number(M.day.slice(5, 7)) - 1, N = l ? 11 - z : z;
      b.slots[N] = { ...M, y: g + c + N * k, tall: k };
    }
    return g += b.tall, b;
  }), pitch: c, named: d, newest: l };
}
function vl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var i0 = /* @__PURE__ */ T("<b> </b>"), c0 = /* @__PURE__ */ T("<div><span> </span> <!></div>"), u0 = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function d0(n, t) {
  Ot(t, !0);
  let a = ne(t, "months", 19, () => []), r = ne(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ee(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ee(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ee(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ee(
    null
    // the year that is open
  );
  const h = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ q(() => l0(a(), e(h), e(l), e(d))), g = /* @__PURE__ */ q(() => e(v).rungs), x = /* @__PURE__ */ q(() => e(i) === null || !e(g).length ? null : vl(e(v), e(i))), m = /* @__PURE__ */ q(() => {
    const L = Array.from({ length: 12 }, (j, W) => wv(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? L.reverse() : L;
  });
  Pt(() => {
    const L = e(o)?.slice(0, 4);
    if (e(c) || !L) return;
    const j = setTimeout(() => w(d, L, !0), s);
    return () => clearTimeout(j);
  });
  let b = null;
  Pt(() => {
    r() || !a().length || (b = null, fn(M));
  });
  function k({ day: L, top: j }) {
    window.scrollTo(0, j), b = { day: L, y: window.scrollY }, M();
  }
  function M() {
    b?.y !== window.scrollY && (b = null);
    const L = b ? b.day : t.dayAt(window.scrollY);
    L !== void 0 && L?.slice(0, 7) !== e(o)?.slice(0, 7) && w(o, L, !0), e(o) && w(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Pt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), dn(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const z = (L) => Math.max(0, Math.min(e(l), L.clientY - L.currentTarget.getBoundingClientRect().top));
  function N(L) {
    L.button !== 0 || !e(g).length || (L.preventDefault(), L.currentTarget.setPointerCapture(L.pointerId), w(c, !0), w(i, z(L), !0), k(vl(e(v), e(i))));
  }
  function B(L) {
    const j = e(i);
    w(i, z(L), !0), e(c) && e(i) !== j && k(vl(e(v), e(i)));
  }
  function R(L) {
    w(c, !1), w(i, null), L.pointerType !== "mouse" && w(u, !1);
  }
  function E() {
    e(c) || (w(u, !1), w(i, null));
  }
  var O = u0();
  let C, S;
  kt(O, 21, () => a().length > 1 ? e(g) : [], (L) => L.year, (L, j) => {
    const W = /* @__PURE__ */ q(() => e(o)?.startsWith(e(j).year));
    var K = c0();
    let ge, te;
    var se = f(K);
    let ie;
    var me = f(se), U = p(se, 2);
    kt(U, 17, () => e(j).slots, ca, (V, Q, Z) => {
      var we = i0();
      let Pe;
      Ht(we, "", {}, { "--slot": Z + 1 });
      var be = f(we);
      D(
        (xe) => {
          Pe = Xe(we, 1, "svelte-13u5rpl", null, Pe, xe), F(be, e(Q) ? e(m)[Z] : "");
        },
        [
          () => ({
            none: !e(Q),
            here: e(W) && e(Q)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(Q) && e(Q).day === e(x)?.day
          })
        ]
      ), y(V, we);
    }), D(
      (V, Q) => {
        ge = Xe(K, 1, "rung svelte-13u5rpl", null, ge, { open: e(v).named && e(j).year === e(d) }), te = Ht(K, "", te, { "--y": `${e(j).y ?? ""}px` }), ie = Xe(se, 1, "svelte-13u5rpl", null, ie, V), F(me, Q);
      },
      [
        () => ({
          here: e(W),
          aim: e(x)?.day.startsWith(e(j).year)
        }),
        () => e(j).year.slice(2)
      ]
    ), y(L, K);
  }), D(() => {
    C = Xe(O, 1, "edge svelte-13u5rpl", null, C, { using: e(u) }), ce(O, "hidden", r()), S = Ht(O, "", S, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), zt("pointerenter", O, () => w(u, !0)), X("pointerdown", O, N), X("pointermove", O, B), X("pointerup", O, R), zt("pointercancel", O, R), zt("pointerleave", O, E), cr(O, "clientHeight", (L) => w(l, L)), y(n, O), Ct();
}
It(["pointerdown", "pointermove", "pointerup"]);
const _r = 640, f0 = _r * _r / 2, Ia = 32, uc = 24, dc = 8, v0 = 3, h0 = 15e3, g0 = 2, p0 = 4, m0 = 80;
function b0(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let h = [], v = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), m = 0, b = 0, k = 0, M = 0, z = !1, N = !1;
  function B(j) {
    if (!N) {
      h = j.slice(0, Ia * (z ? s.length : uc)), v = new Set(h);
      for (let W = h.length - 1; W >= 0; W--) {
        const K = o.get(h[W]);
        K !== void 0 && (o.delete(h[W]), o.set(h[W], K));
      }
      R();
    }
  }
  function R() {
    const j = performance.now();
    for (; !N && k < v0 && u.length < dc * 2; ) {
      const W = [];
      for (const K of h)
        if (!(o.has(K) || i.has(K) || j - (c.get(K) ?? -1 / 0) < h0) && W.push(K) === dc)
          break;
      if (!W.length) return;
      for (const K of W) i.add(K);
      E(W);
    }
  }
  async function E(j) {
    k++;
    try {
      const W = await fetch("/g?l=" + j.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const K = new Uint8Array(await W.arrayBuffer());
      let ge = j.length;
      j.forEach((te, se) => {
        if (K[se] !== 1) {
          c.set(te, performance.now()), i.delete(te);
          return;
        }
        u.push({ hash: te, data: K.subarray(ge, ge += f0) });
      });
    } catch {
      for (const W of j)
        c.set(W, performance.now()), i.delete(W);
    }
    k--, !N && (u.length && !M && (M = requestAnimationFrame(S)), R());
  }
  function O() {
    for (; !z; ) C();
    if (l.length) return l.pop();
    for (const [j, W] of o)
      if (!(v.has(j) || g.has(j)))
        return o.delete(j), W;
    return null;
  }
  function C() {
    const j = n.createTexture();
    if (n.bindTexture(r, j), n.texStorage3D(r, 1, t, _r, _r, Ia), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(j), z = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const W = s.push(j) * Ia - Ia;
    for (let K = Ia - 1; K >= 0; K--) l.push(W + K);
    z = s.length === uc;
  }
  function S() {
    if (M = 0, N) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const j = performance.now() + 2;
    for (; u.length && d.length < p0 && performance.now() < j; ) {
      for (let W = 0; W < g0 && u.length; ) {
        const { hash: K, data: ge } = u.shift();
        if (i.delete(K), !v.has(K)) continue;
        const te = O();
        if (te === null) {
          c.set(K, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(te / Ia)]), n.compressedTexSubImage3D(r, 0, 0, 0, te % Ia, _r, _r, 1, t, ge), o.set(K, te), x.add(K), W++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (M = requestAnimationFrame(S)), x.size && !b && (b = setTimeout(L, Math.max(0, m + m0 - performance.now()))), R();
  }
  function L() {
    b = 0, m = performance.now();
    const j = x;
    x = /* @__PURE__ */ new Set(), a(j);
  }
  return {
    SIDE: _r,
    want: B,
    /** Where a photograph's is, or null. */
    find(j) {
      const W = o.get(j);
      return W === void 0 ? null : { texture: s[Math.floor(W / Ia)], layer: W % Ia };
    },
    /** These stay where they are until something else is pinned. */
    pin(j) {
      g = j;
    },
    stop() {
      N = !0, cancelAnimationFrame(M), clearTimeout(b), u.length = 0, o.clear();
    }
  };
}
const ar = 256, fc = ar * ar / 2, _0 = 0.9, jr = 256, w0 = 128, y0 = 64, vc = 2, k0 = 2, x0 = 5e3, S0 = 8, M0 = 16, E0 = 4, T0 = 5, hc = 1, gc = [4, 4, 4, 4, 3, 2], hl = 21, bi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, A0 = 12, R0 = `#version 300 es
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
}`, P0 = `#version 300 es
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
function Bl(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function pc(n, t, { x: a, y: r, w: s, h: o }) {
  return vi(n, t, s, o).map(({ rest: l }) => {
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
const Hl = (n) => n > ar * _0;
function z0(n, t, a, r, s) {
  const o = s ? a - t * (1 + hc) : t * hc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function O0(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, R0], [n.FRAGMENT_SHADER, P0]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function C0(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? O0(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set(), v = [];
  let g = 0, x = !1, m = !1;
  r.useProgram(o);
  const b = (Ne) => r.getUniformLocation(o, Ne), k = b("size"), M = b("from"), z = b("to"), N = b("turn"), B = b("spread"), R = b("side"), E = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, E);
  for (const Ne of gc.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const O = b0(r, l, (Ne) => {
    for (const Ye of Ne) Re.has(Ye) && (ve = !0);
    ve && t.arrived();
  }), C = [];
  let S = 0, L = !1, j = 0, W = 0;
  function K() {
    for (; !m && !x && !L && S < vc && S + C.length < vc + k0; ) {
      const Ne = t.next(y0);
      if (!Ne.length) break;
      for (const Ye of Ne) d.add(Ye);
      te(Ne);
    }
    m || S || C.length || (h.size && !x && !W && j < S0 && (W = setTimeout(ge, x0 * 2 ** Math.min(j++, 4))), t.idle());
  }
  function ge() {
    clearTimeout(W), W = 0, L = !1;
    for (const Ne of h) d.delete(Ne);
    h.clear(), K();
  }
  async function te(Ne) {
    S++;
    try {
      const Ye = await fetch("/g?s=" + Ne.join("."));
      if (!Ye.ok) throw new Error(String(Ye.status));
      const ue = new Uint8Array(await Ye.arrayBuffer()), de = Ne.filter((Me, Te) => ue[Te] === 1);
      de.length && (C.push({ hashes: de, data: ue.subarray(Ne.length) }), j = 0), Ne.forEach((Me, Te) => ue[Te] === 1 || h.add(Me));
    } catch {
      for (const Ye of Ne) h.add(Ye);
      L = !0;
    }
    S--, !m && (C.length && me(), K());
  }
  const se = [];
  let ie = 0;
  function me() {
    !ie && !m && (ie = requestAnimationFrame(U));
  }
  function U() {
    if (ie = 0, m) return;
    for (; se.length && r.getSyncParameter(se[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(se.shift());
    const Ne = performance.now() + 2;
    let Ye = !1;
    for (; C.length && !x && se.length < E0 && performance.now() < Ne; ) {
      const ue = C[0], de = g % jr;
      if (de === 0 && !V()) break;
      const Me = Math.min(M0, ue.hashes.length, jr - de);
      r.bindTexture(i, v[Math.floor(g / jr)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        de,
        ar,
        ar,
        Me,
        l,
        ue.data.subarray(0, Me * fc)
      );
      for (const Te of ue.hashes.splice(0, Me))
        u.set(Te, g++), xe.has(Te) && (ve = !0);
      ue.data = ue.data.subarray(Me * fc), ue.hashes.length || C.shift(), se.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ye = !0;
    }
    x && (C.length = 0), Ye && t.arrived(), C.length && me(), K();
  }
  function V() {
    if (v.length >= w0)
      return x = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, ar, ar, jr), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ne), !0);
  }
  let Q = 0, Z = 0, we = 0, Pe = 0, be = !0;
  const xe = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Set();
  let Ge = /* @__PURE__ */ new Set(), ve = !1, Ce = "";
  function re() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Ce && !be) return !1;
    Ce = Ne;
    const { rim: Ye, ink: ue, drops: de, shine: Me, dim: Te } = bi[Ce];
    return r.uniform1f(b("px"), Pe), r.uniform4fv(b("rim"), Ye), r.uniform3fv(b("shadow"), ue), r.uniform3fv(b("drops"), de), r.uniform1f(b("shine"), Me), r.uniform1f(b("dim"), Te), !0;
  }
  function _e(Ne, Ye, ue) {
    Ye === Z && Ne === we && ue === Pe || (Z = Ye, we = Ne, Pe = ue, a.width = Math.round(Ne * ue), a.height = Math.round(Ye * ue), a.style.width = Ne + "px", a.style.height = Ye + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), be = !0);
  }
  function Ke({ rows: Ne, items: Ye, width: ue, look: de, top: Me, upward: Te, vh: ct, whole: ut, between: Tt }) {
    if (m || ue <= 0) return;
    const $ = window.devicePixelRatio || 1, ae = Math.min(ct * T0, Math.ceil(ut), Math.floor(c / $));
    if (a.hidden = ae <= 0, a.hidden) return;
    _e(ue, ae, $), re() && (be = !0);
    const Ae = z0(Me, ct, Z, ut, Te), Le = Me - Q < ct * (Te ? 2 : 0.25) && Q > 0 || Q + Z - Me - ct < ct * (Te ? 0.25 : 2) && Q + Z < ut;
    if (!be && (!Le || Ae === Q)) return;
    be = !1, Q = Ae, a.style.transform = "translateY(" + Q + "px)";
    const at = [], ft = Tt(Q, Q + Z);
    for (let Y = ft ? ft[0] : 0; ft && Y <= ft[1]; Y++) {
      const { top: he, height: Ie } = Ne[Y];
      for (const { index: Ue, x: Ze, w: He, dy: $e } of Wa(Ne[Y], Ye, ue, de)) {
        const mt = { x: Ze, y: he + $e, w: He, h: Ie - $e };
        at.push({ index: Ue, a: mt, b: mt, fade: 0 });
      }
    }
    const Fe = st(at, Ye, de, Q, Q);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, E), r.bufferData(r.ARRAY_BUFFER, Fe.data, r.STREAM_DRAW), Se(Fe);
  }
  function st(Ne, Ye, ue, de, Me) {
    const Te = Pe;
    xe.clear(), Re.clear(), Ge = /* @__PURE__ */ new Set(), ve = !1;
    const ct = [[], []];
    let ut = 0;
    const Tt = (Le, at, ft, Fe, Y, he, Ie) => {
      let Ue = u.get(Le.s);
      Ue === void 0 && (xe.add(Le.s), Ue = u.get(at.s), Le = at);
      let Ze = Ue === void 0 ? null : v[Math.floor(Ue / jr)], He = Ue === void 0 ? -1 : Ue % jr;
      const $e = Hl(Math.max(Fe.w, Fe.h, Y.w, Y.h) * Te);
      if (he <= 0 && ($e || Ue === void 0)) {
        const We = O.find(Le.s);
        We && ({ texture: Ze, layer: He } = We), $e && (We ? Ge : Re).add(Le.s);
      }
      const [mt, ze] = Bl(Le, Fe.w, Fe.h), [nt, yt] = Fe === Y ? [mt, ze] : Bl(Le, Y.w, Y.h), oe = ct[Ie ? 0 : 1][Math.max(0, he)] ??= /* @__PURE__ */ new Map();
      let pe = oe.get(Ze);
      pe || oe.set(Ze, pe = []), pe.push(
        Fe.x * Te,
        (Fe.y - de) * Te,
        Fe.w * Te,
        Fe.h * Te,
        Y.x * Te,
        (Y.y - Me) * Te,
        Y.w * Te,
        Y.h * Te,
        mt,
        ze,
        nt,
        yt,
        He,
        (he < 0 ? 3 : 5) * Te,
        he,
        Ie,
        ft[0],
        ft[1],
        ft[2],
        Math.min(Fe.shown ?? Fe.h, Fe.h) * Te,
        Math.min(Y.shown ?? Y.h, Y.h) * Te
      ), ut++;
    };
    for (const { index: Le, a: at, b: ft, fade: Fe } of Ne) {
      const Y = Ye[Le], he = u.has(Y.s) ? [0, 0, 0] : t.colour(Y);
      if (!he) {
        xe.add(Y.s);
        continue;
      }
      const Ie = Ps(ue, Y);
      if (Tt(Y, Y, he, at, ft, Ie.length ? 0 : -1, Fe), !Ie.length) continue;
      const Ue = pc(ue, Ie.length, at), Ze = at === ft ? Ue : pc(ue, Ie.length, ft);
      Ie.forEach((He, $e) => Tt(He, Y, he, Ue[$e], Ze[$e], $e + 1, Fe));
    }
    for (const Le of ct) Le.reverse();
    const $ = new Float32Array(ut * hl);
    let ae = 0;
    for (const Le of ct.flat())
      for (const at of Le?.values() ?? [])
        $.set(at, ae), ae += at.length;
    const Ae = ct.map(
      (Le) => Le.filter(Boolean).map(
        (at) => [...at].map(([ft, Fe]) => ({ texture: ft, floats: Fe.length }))
      )
    );
    return { data: $, passes: Ae };
  }
  function Se({ passes: Ne }) {
    let Ye = 0;
    for (const ue of Ne)
      for (const de of ue) {
        ue.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(B, A0 * Pe), Ee(Ye, de.reduce((Me, { floats: Te }) => Me + Te, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(B, 0);
        for (const { texture: Me, floats: Te } of de)
          r.bindTexture(i, Me), r.uniform1f(R, v.includes(Me) ? ar : O.SIDE), Ee(Ye, Te), Ye += Te;
      }
  }
  function Ee(Ne, Ye) {
    let ue = Ne * 4;
    gc.forEach((de, Me) => {
      r.vertexAttribPointer(Me, de, r.FLOAT, !1, hl * 4, ue), ue += de * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ye / hl);
  }
  const Je = r.createBuffer();
  let qe = null;
  function tt(Ne, Ye, ue, { width: de, top: Me, vh: Te }) {
    if (m) return;
    const ct = window.devicePixelRatio || 1;
    a.hidden = !1, _e(de, Math.max(Z, Te), ct), (Me < Q || Me + Te > Q + Z) && (Q = Me < Q ? Me : Me + Te - Z, a.style.transform = "translateY(" + Q + "px)"), re(), be = !0, r.bindBuffer(r.ARRAY_BUFFER, Je), (qe?.near !== Ne.near || ve) && (qe = { near: Ne.near, set: st(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, qe.set.data, r.STATIC_DRAW), O.pin(Ge)), r.uniform1f(M, (Ye[0] + Me - Q) * ct), r.uniform1f(z, (Ye[1] + Me - Q) * ct), r.uniform1f(N, ue), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((Q + Z - Me - Te) * ct), a.width, Math.ceil(Te * ct) + 1), Se(qe.set), r.disable(r.SCISSOR_TEST);
  }
  function it() {
    qe = null, O.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(N, 0), be = !0;
  }
  function xt() {
    m = !0, clearTimeout(W), cancelAnimationFrame(ie), C.length = 0, u.clear(), O.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (xt(), t.lost());
  }), n.prepend(a), {
    paint: Ke,
    glide: tt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: it,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: O.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Ge.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      j = 0, L ? ge() : K();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      be = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ve && (be = !0), ve;
    },
    destroy() {
      xt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const vn = 8, pr = 18, nr = 5, No = 24, L0 = 3, N0 = 380, mc = 50, I0 = 16, ud = (n, t, a) => n + (t - n) * a;
function gl(n, t, a, r, s = () => 0) {
  return vi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = ud(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Xr = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, bc = /* @__PURE__ */ new Map();
function D0(n, t) {
  const a = `${n} ${t}`;
  let r = bc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = bi[n];
  r = document.createElement("canvas"), r.width = Math.round((No * 2 + 1) * t), r.height = Math.round((vn * 2 + pr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(vn - u, vn - u, No * 2 + 1 - (vn - u) * 2, 200, nr + u);
  };
  c(0), i.fillStyle = Xr(o);
  for (const [u, d, h] of [l.slice(3), l.slice(0, 3)])
    h && (i.shadowColor = Xr(o, h), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Xr(s, s[3]), i.fill(), bc.set(a, r), r;
}
function F0({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  let v = 0;
  function g(R) {
    R && u.add(R), v ||= requestAnimationFrame((E) => {
      v = 0;
      for (const S of d) S.draw(E);
      const O = performance.now() + L0, C = [...u].map((S) => ({ one: S, near: a(S.el) }));
      C.sort((S, L) => Number(L.near) - Number(S.near));
      for (const { one: S, near: L } of C) {
        if (!L && performance.now() > O) break;
        u.delete(S), S.draw(E);
      }
      (u.size || d.size) && g();
    });
  }
  function x(R, E) {
    s.set(R, E), s.size > r && s.delete(s.keys().next().value);
  }
  function m(R) {
    const E = o.get(R);
    o.delete(R);
    for (const O of E ?? []) O.came(R);
  }
  function b() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: R }) => {
      for (const [E, O] of R)
        O ? x(E, O) : o.has(E) && k(E), s.has(E) && m(E);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const R of [...o.keys()])
        k(R), s.has(R) && m(R);
    }, i;
  }
  function k(R) {
    if (l.has(R)) return;
    const E = new Image();
    if (E.fetchPriority = "low", E.src = n(R), E.complete && E.naturalWidth) {
      x(R, E);
      return;
    }
    l.set(R, E);
    const O = (C) => {
      l.get(R) === E && (l.delete(R), C && x(R, E), m(R));
    };
    E.decode().then(() => O(!0), () => O(!1));
  }
  function M(R) {
    const E = s.get(R);
    return E ? (s.delete(R), s.set(R, E), !0) : !1;
  }
  function z(R, E, O = null) {
    let C = R.filter((L) => !M(L));
    const S = C.length && O ? b() : null;
    S || C.forEach(k), C = C.filter((L) => !s.has(L));
    for (const L of C)
      o.has(L) || o.set(L, /* @__PURE__ */ new Set()), o.get(L).add(E);
    return S && S.postMessage({ need: C, list: O() }), C;
  }
  function N(R, E) {
    const O = o.get(R);
    O?.delete(E), !(!O || O.size) && (o.delete(R), l.get(R)?.removeAttribute("src"), l.delete(R));
  }
  function B() {
    const R = document.createElement("canvas");
    R.className = "deck", R.setAttribute("aria-hidden", "true"), R.hidden = !0;
    const E = R.getContext("2d", { willReadFrequently: !0 }), O = /* @__PURE__ */ new Set();
    let C = null, S = !1, L = 0, j = 0, W = [], K = [];
    const ge = { el: R, came: te, draw: se };
    function te(U) {
      O.delete(U), O.size || g(ge);
    }
    function se(U, V = !1) {
      if (!C) return;
      const { frames: Q, w: Z, h: we, look: Pe, tint: be } = C;
      let xe = !1;
      K = Q.map((Ee, Je) => {
        const qe = Math.min(1, Math.max(0, (U - j - mc - (Je + 1) * I0) / N0));
        return xe ||= qe < 1 && W[Je] !== L, ud(W[Je] ?? 0, L, 1 - (1 - qe) ** 3);
      }), xe ? d.add(ge) : d.delete(ge);
      const Re = window.devicePixelRatio || 1, Ge = gl(Pe, Q.length, Z, we, () => 1), ve = Math.ceil(vn - Ge[Ge.length - 1].y), Ce = Math.round((Z + vn * 2) * Re), re = Math.round((ve + pr) * Re);
      (R.width !== Ce || R.height !== re) && (R.width = Ce, R.height = re, R.style.width = Z + vn * 2 + "px", R.style.height = ve + pr + "px", R.style.top = -ve + "px", R.style.left = -vn + "px");
      const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ke = S ? getComputedStyle(R).getPropertyValue("--accent") : "";
      E.setTransform(1, 0, 0, 1, 0, 0), E.clearRect(0, 0, Ce, re), E.setTransform(Re, 0, 0, Re, vn * Re, ve * Re);
      const st = gl(Pe, Q.length, Z, we, (Ee) => K[Ee]);
      for (let Ee = st.length - 1; Ee >= 0; Ee--)
        ie(st[Ee], Q[Ee], be, Ee + 1, _e, Re, Ke, V);
      if (V) return;
      const Se = E.createLinearGradient(0, nr - 1, 0, pr);
      Se.addColorStop(0, "rgb(0 0 0 / 0)"), Se.addColorStop(1, "rgb(0 0 0 / 1)"), E.globalCompositeOperation = "destination-out", E.fillStyle = Se, E.fillRect(-vn, nr - 1, Z + vn * 2, pr), E.globalCompositeOperation = "source-over";
    }
    function ie({ x: U, y: V, w: Q, h: Z }, we, Pe, be, xe, Re, Ge, ve) {
      const { shine: Ce, dim: re, rim: _e } = bi[xe];
      if (ve) {
        const tt = (it, xt) => {
          E.beginPath(), E.roundRect(U - it, V - it, Q + it * 2, pr - V + nr * 2, nr + it), E.fillStyle = xt, E.fill();
        };
        tt(1, Xr(_e, _e[3])), tt(0, Xr(Pe.map((it) => it * (1 - re * be))));
        return;
      }
      const Ke = D0(xe, Re), st = Math.min(No, Q / 2 + vn) * Re, Se = Math.min(Z, pr - V), Ee = (tt, it, xt, Ne, Ye) => E.drawImage(Ke, tt, 0, it, Ye * Re, xt, V - vn, Ne, Ye);
      Ee(0, st, U - vn, st / Re, vn + Se), Ee(No * Re, Re, U - vn + st / Re, Q + vn * 2 - st * 2 / Re, vn + 1), Ee(Ke.width - st, st, U + Q + vn - st / Re, st / Re, vn + Se);
      const Je = (tt = 0) => E.roundRect(U, V + tt, Q, Se + nr, [nr, nr, 0, 0]);
      E.save(), E.beginPath(), Je(), E.fillStyle = Xr(Pe), E.fill(), E.clip();
      const qe = s.get(we.s);
      if (qe) {
        const [tt, it] = Bl({ w: qe.width, h: qe.height }, Q, Z), [xt, Ne] = [qe.width * tt, qe.height * it], [Ye, ue] = [(qe.width - xt) / 2, (qe.height - Ne) / 2];
        E.drawImage(qe, Ye, ue, xt, Ne * Se / Z, U, V, Q, Se);
      }
      E.globalAlpha = Ge ? 0.5 : re * be, E.fillStyle = Ge || "#000", E.fillRect(U, V, Q, Se), Ce && (E.beginPath(), Je(), Je(1), E.globalAlpha = Ce, E.fillStyle = "#fff", E.fill("evenodd")), E.restore();
    }
    function me() {
      for (const U of O) N(U, ge);
      O.clear();
    }
    return {
      el: R,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(U, V, Q, Z, we, Pe = null) {
        me(), C = { frames: U, w: V, h: Q, look: Z, tint: we ?? [0.12, 0.12, 0.14] }, R.hidden = !1, h.add(ge), [L, j, W] = [0, 0, U.map(() => 0)];
        for (const be of z(U.map(({ s: xe }) => xe), ge, Pe)) O.add(be);
        se(performance.now(), O.size > 0);
      },
      /** The cover is another size. */
      resize(U, V) {
        C && (Object.assign(C, { w: U, h: V }), se(performance.now()));
      },
      hide() {
        C && (me(), C = null, S = !1, R.hidden = !0, h.delete(ge), u.delete(ge), d.delete(ge));
      },
      /** Pointed at, or not any more. */
      open(U) {
        !C || L === Number(U) || ([W, L, j] = [K, Number(U), performance.now()], U || (j -= mc), d.add(ge), g(ge));
      },
      /** Selected, or not any more. */
      wash(U) {
        S !== U && (S = U, C && g(ge));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!C) return /* @__PURE__ */ new Map();
        const U = gl(C.look, C.frames.length, C.w, C.h, (V) => K[V]);
        return new Map(C.frames.map(({ id: V }, Q) => [V, U[Q]]));
      }
    };
  }
  return {
    create: B,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(R, E = !1) {
      if (!R.length && !i) return;
      const C = R.flatMap((S) => S.close ? S.list : []).slice(0, r / 2).reverse().filter((S) => !M(S)).reverse();
      b()?.postMessage({ lists: R.map(({ list: S }) => S), needs: C, waiting: [...o.keys()], first: E });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(R) {
      return new Promise((E) => {
        const O = /* @__PURE__ */ new Set(), C = {
          came(S) {
            O.delete(S), O.size || E();
          }
        };
        for (const S of z(R, C)) O.add(S);
        O.size || E();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const R of h) g(R);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const j0 = 1.35, B0 = 1.55, H0 = 1.1, q0 = 25, Y0 = 15;
function U0({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? q0 : Y0, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, h = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(h) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: h };
}
function _c(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = hi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? B0 : j0));
  return a ? l.find((i) => s(a(i), a(n)) >= H0) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const wc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function W0(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function K0({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function G0(n, t, a, r) {
  const s = (m, b) => {
    const k = m.rows[b];
    return Wa(k, m.items, m.width, m.look).map(({ index: M, x: z, w: N, dy: B }) => ({
      index: M,
      x: z,
      y: k.top + B,
      w: N,
      h: k.height - B,
      top: k.top
    }));
  }, o = Tn(n.rows, ...a), l = Tn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = X0(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), h = [], v = ({ x: m, w: b }) => m + b <= 0 || m >= n.width, g = (m, [b, k]) => m.top + m.height >= b && m.top <= k;
  for (const [m, b] of u) {
    if (!g(n.rows[m], a) && !g(t.rows[b], r)) continue;
    const k = s(n, m), M = s(t, b), z = Math.max(k[0].index, M[0].index), N = Math.min(k[k.length - 1].index, M[M.length - 1].index), B = (R, E) => R[E - R[0].index];
    for (const R of k) {
      const { index: E } = R, O = E >= z && E <= N, C = E < z ? z : N, S = O ? B(M, E) : yc(R, B(k, C), B(M, C));
      h.push({ index: E, a: R, b: S, only: O ? 0 : -1, fade: O || v(S) ? 0 : -1 });
    }
    for (const R of M) {
      const { index: E } = R;
      if (E >= z && E <= N) continue;
      const O = E < z ? z : N, C = yc(R, B(M, O), B(k, O));
      h.push({ index: E, a: C, b: R, only: 1, fade: v(C) ? 0 : 1 });
    }
  }
  const x = (m, b, k, M, z) => {
    const [N, B] = Io(m.rows, i, c);
    for (let R = N; R <= B; R++) {
      if (M.has(R) || !g(m.rows[R], k)) continue;
      const E = J0(m, b, M, R);
      for (const O of s(m, R)) {
        const C = E(O);
        h.push({ index: O.index, a: z < 0 ? O : C, b: z < 0 ? C : O, only: z, fade: z });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), h;
}
function Io(n, t, a) {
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
function V0(n, t, a) {
  let [r] = Io(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function X0(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Io(n, a, r), [c, u] = Io(t, a, r), d = [];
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
function J0(n, t, a, r) {
  const s = t.size / n.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let g = r + v; n.rows[g] && Math.abs(g - r) < 12; g += v)
      if (a.has(g)) return { here: o(n.rows[g]), there: o(t.rows[a.get(g)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, h = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + h - i, top: v.top + h - i });
}
const kc = 2500, Z0 = 6e4, Q0 = 1500, xc = 2, $0 = 200, Sc = 0.5, eb = 2, tb = 2, nb = 3e3, ab = 4, Mc = 1, pl = 2, Ec = 4, rb = 3e7, io = 1.2, co = 110, sb = 40, ob = 2200, Tc = 120, lb = 450, ib = 4, cb = 80, Ac = 150, ub = 900, db = 4, fb = 400, Br = 8, vb = 12, hb = 4, gb = 48, Rc = 4, Pc = 1, pb = 200, ln = /* @__PURE__ */ new WeakMap();
function mb(n) {
  return ln.get(n).photo.getBoundingClientRect();
}
function bb(n) {
  const { cards: t, photo: a, deck: r } = ln.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function _b(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const h = F0({
    address: Ni,
    online: hn,
    seen: (_) => $e.has(Number(_.parentElement?.dataset.index)),
    most: hn ? 1200 : 400
  });
  let v = 0, g = a.look ?? "plain", x = g, m = a.order ?? null, b = a.beside ?? !1, k = a.tall ?? os, M = Gr(k), z = 0, N = null, B = null, R = null, E = null, O = !1, C = !1, S = 0, L = 0, j = 0, W = a.onState || (() => {
  }), K = !0, ge = 0, te = !1, se = !1, ie = null, me = !1;
  function U(_) {
    if (S <= 0) return;
    const A = s.length, I = je ? je.began : M;
    if (v = _o(s, r, v, S, _, g, m, b, I), s.length > A) {
      const H = s[s.length - 1];
      z = H.top + H.height + gn;
      for (const J of s.slice(A)) o.push(...il(J, r, S, g));
    }
    Q();
  }
  function V() {
    if (B === null || O || S <= 0 || v >= B) return 0;
    const _ = s.length ? v / s.length : Math.max(1, S / M), A = s.length ? z / s.length : M + gn, I = Math.round((B - v) / _ * A);
    return Math.max(0, Math.min(I, rb - z));
  }
  function Q() {
    n.style.height = z + V() + "px", t.style.top = Math.max(0, z - 1) + "px";
  }
  function Z() {
    return window.scrollY - n.offsetTop;
  }
  function we(_) {
    for (const J of [c, i])
      for (let fe = J.length - 1; fe >= 0; fe--)
        if (J[fe].classList.contains("stacked") === _) return J.splice(fe, 1)[0];
    const A = document.createElement("div");
    A.className = _ ? "tile stacked" : "tile", A.tabIndex = -1;
    const I = document.createElement("div");
    I.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      ln.get(A).thumbed = !0, qe(A);
    }), H.addEventListener("error", () => A.classList.add("missing")), I.appendChild(H), A.appendChild(I), ln.set(A, { img: H, photo: I, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function Pe(_, A, I = !1) {
    const H = ln.get(A);
    for (const J of [H.img, ...H.cards.map((fe) => fe.firstChild)])
      J.complete || J.removeAttribute("src");
    if (Je(H), H.deck?.hide(), H.asked = H.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(_), He.delete(_), H.kept = I && !A.contains(document.activeElement), H.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function be(_) {
    const A = ln.get(_);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((H) => H.firstChild.complete) && _.classList.add("dealt");
  }
  function xe(_, A) {
    const I = ln.get(_);
    for (!d && !I.deck && (I.deck = h.create(), _.insertBefore(I.deck.el, I.photo)); d && I.cards.length < A; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const J = document.createElement("img");
      J.decoding = "async", J.draggable = !1, J.fetchPriority = "low", J.addEventListener("load", () => {
        H.classList.add("in"), be(_);
      }), J.addEventListener("error", () => be(_)), H.appendChild(J), _.insertBefore(H, _.firstChild), H.style.setProperty("--deep", String(I.cards.length + 1)), I.cards.push(H);
    }
    I.tally || (I.tally = document.createElement("span"), I.tally.className = "tally-chip", I.tally.textContent = "0", I.photo.appendChild(I.tally));
  }
  function Re(_, A, I, H, J, fe) {
    const ye = ln.get(_);
    I.length && xe(_, I.length), _.classList.remove("dealt"), ye.frames = d ? I : [], ye.w = H, ye.h = J, !d && I.length && ye.deck.show(I, H, J, g, ae(A), fe && !Te ? null : () => ot(Number(_.dataset.index)));
    for (const Be of ye.cards)
      Be.hidden || (Be.hidden = !0, Be.className = "print");
    ye.tally && (ye.tally.firstChild.data = String(A.n));
  }
  function Ge(_, A) {
    const I = vi(g, _.frames.length, _.w, _.h);
    _.frames.forEach((H, J) => {
      const fe = _.cards[J];
      fe.dataset.id = String(H.id), fe.className = A ? "print" : "print prompt", fe.style.setProperty("--rest", Ne(I[J].rest)), fe.style.setProperty("--open", Ne(I[J].open)), fe.hidden = !1, fe.firstChild.src = Ni(H.s);
    });
  }
  const ve = /* @__PURE__ */ new Set(), Ce = /* @__PURE__ */ new Map();
  let re = 0;
  const _e = (_, A) => a.sharp && !ve.has(_.s) && tp(_, A.w, A.h, devicePixelRatio);
  function Ke(_ = Z(), A = window.innerHeight) {
    if (!a.sharp || !K || je || d && Te >= io) return;
    const I = d ? 0 : Math.min(A, Te * Ac) * (te ? -1 : 1), H = [];
    for (const [J, fe] of l) {
      const ye = ln.get(fe), Be = r[J];
      if (!ye.edge && !_e(Be, ye)) continue;
      const lt = ye.y + ye.h / 2 - _ - A / 2, rt = Math.abs(lt - I) - ye.h / 2, Et = Math.max(ye.w, ye.h) * devicePixelRatio;
      ye.edge && rt > A * 2 ? (Je(ye), qe(fe)) : mr(Et) > ye.edge && rt < A && H.push({ el: fe, item: Be, away: rt, long: Et });
    }
    H.sort((J, fe) => J.away - fe.away);
    for (const { el: J, item: fe, long: ye } of H.slice(0, ib - re)) st(J, fe.s, ye);
  }
  async function st(_, A, I) {
    const H = ln.get(_), J = new Image();
    Ee(H), H.coming = J;
    const fe = new Promise((ye, Be) => H.halt = Be);
    H.edge = mr(I), J.alt = "", J.draggable = !1, J.src = To(A, I), re++;
    try {
      const ye = J.decode().catch((Be) => {
        if (H.coming !== J || hn || H.edge === mr(1 / 0)) throw Be;
        return H.edge = mr(1 / 0), J.src = To(A), J.decode();
      });
      await Promise.race([ye, fe]), H.coming === J && Se(H, A, J);
    } catch {
      H.coming === J && (H.coming = null, H.sharp || (H.edge = 0, ve.add(A)));
    }
    qe(_), re--, Ke(ct.top, ct.vh);
  }
  function Se(_, A, I) {
    _.sharp?.remove(), _.sharp = I, _.coming = null, _.img.after(I), Ce.delete(A), Ce.set(A, { img: I, edge: _.edge }), Ce.size > cb && Ce.delete(Ce.keys().next().value);
  }
  function Ee(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function Je(_) {
    _.sharp?.remove(), Ee(_), _.sharp = null, _.edge = 0;
  }
  function qe(_) {
    const A = ln.get(_), I = r[Number(_.dataset.index)];
    if (!I || !A.thumbed) return;
    const H = !A.sharp && _.classList.contains("backed") && d?.clear(I.s) && _e(I, A);
    _.classList.toggle("loaded", !H);
  }
  let tt = null, it = 0;
  function xt(_, A) {
    if (!d) return;
    const I = Te === 0;
    if (clearTimeout(it), I || (it = setTimeout(() => {
      !K || je || (Te = 0, xt(Z(), window.innerHeight));
    }, co)), tt && tt.tall === M && tt.still === I && tt.count === s.length && Math.abs(tt.top - _) < A / 4) return;
    tt = { top: _, tall: M, still: I, count: s.length };
    const J = te ? -1 : 1, fe = _ + A / 2 + Te * Ac * J, [ye, Be] = te ? [Rc, Pc] : [Pc, Rc], lt = Tn(s, fe - A * (0.5 + ye), fe + A * (0.5 + Be));
    if (!lt) return d.want([]);
    const rt = [];
    for (let Gt = lt[0]; Gt <= lt[1]; Gt++) {
      const Dn = s[Gt], Vn = (Dn.top + Dn.height / 2 - fe) * J;
      rt.push({ row: Dn, away: Vn < 0 ? -Vn * 2 : Vn });
    }
    rt.sort((Gt, Dn) => Gt.away - Dn.away);
    const Et = [];
    for (const { row: Gt } of rt)
      for (const { index: Dn, w: Vn } of Wa(Gt, r, S, g))
        (Hl(Math.max(Vn, Gt.height) * devicePixelRatio) || I && Et.length < pb) && Et.push(r[Dn].s);
    d.want(Et);
  }
  const Ne = ({ y: _, s: A }) => `translateY(${_.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let Ye = 0;
  function ue(_ = Z()) {
    if (clearTimeout(Ye), Ye = 0, g === "plain" || !K || !d) return;
    const A = window.innerHeight, I = _ - A / 2, H = Tn(s, I, I + A * 2);
    if (H)
      for (let J = s[H[0]].from; J < s[H[1]].to; J++) {
        const fe = ln.get(l.get(J));
        if (!fe || fe.asked || (fe.asked = !0, !fe.frames.length)) continue;
        const ye = l.get(J).classList.contains("backed");
        Ge(fe, Te === 0 && !fe.kept && !ye && $e.has(J));
      }
  }
  let de = 0, Me = 0, Te = 0, ct = { top: 0, vh: window.innerHeight };
  function ut({ top: _, vh: A }) {
    Te < io ? (ue(_), Ke(_, A)) : (d || Ke(_, A), clearTimeout(Ye), Ye = setTimeout(() => {
      Te = 0, ue(), Ke();
    }, co));
  }
  function Tt(_, A, I, H, J, fe) {
    let ye = l.get(_);
    const Be = r[_];
    if (He.delete(_)) {
      const lt = ln.get(ye);
      lt.w = H, lt.h = J, lt.deck?.resize(H, J), ye.classList.contains("loaded") || u.push(_);
    }
    if (!ye) {
      const lt = Ps(g, Be);
      ye = we(lt.length > 0), ye.dataset.index = String(_);
      const rt = ln.get(ye).img;
      Re(ye, Be, lt, H, J, fe), rt.fetchPriority = fe ? "high" : "low", ye.classList.remove("loaded", "missing"), rt.src = qr(Be.s), rt.complete && rt.naturalWidth && (ln.get(ye).thumbed = !0, ye.classList.add("loaded"));
      const Et = d?.has(Be.s) ?? !1;
      ye.classList.toggle("backed", Et);
      const Gt = _e(Be, ln.get(ye)) ? Ce.get(Be.s) : null;
      Gt && !Gt.img.isConnected && Gt.edge >= mr(Math.max(H, J) * devicePixelRatio) && (ln.get(ye).edge = Gt.edge, Se(ln.get(ye), Be.s, Gt.img)), Et || u.push(_), a.fill && a.fill(ye, Be), $(ye), ye.isConnected || n.appendChild(ye), l.set(_, ye);
    }
    ln.get(ye).y = I, ye.style.width = H + "px", ye.style.height = J + "px", ye.style.transform = "translate(" + A + "px," + I + "px)";
  }
  function $(_) {
    ln.get(_).deck?.wash(_.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function ae(_) {
    return _.tint === void 0 && (_.tint = _.th ? a.average(_.th) : null), _.tint;
  }
  function Ae(_, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (ln.get(_).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function Le() {
    j = 0;
    const _ = performance.now() + ab, A = [];
    for (const H of u) {
      const J = l.get(H);
      J && !J.classList.contains("loaded") && A.push(H);
    }
    A.sort((H, J) => Number($e.has(J)) - Number($e.has(H)));
    let I = 0;
    for (; I < A.length && performance.now() < _; ) {
      const H = A[I++];
      Ae(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of A.slice(I)) u.push(H);
    u.length && (j = requestAnimationFrame(Le));
  }
  const at = /* @__PURE__ */ new Map(), ft = [];
  let Fe = "";
  function Y(_, A) {
    const I = o.length ? Tn(o, _ - A, _ + A * 2) : null, H = I ? I.join() : "";
    if (H !== Fe) {
      Fe = H;
      for (const [J, fe] of at)
        I && J >= I[0] && J <= I[1] || (at.delete(J), fe.remove(), ft.push(fe));
      for (let J = I?.[0] ?? 0; I && J <= I[1]; J++) {
        if (at.has(J)) continue;
        const fe = o[J], ye = ft.pop() ?? a.makeHead();
        ye.dataset.head = String(J), he(ye, fe), n.appendChild(ye), at.set(J, ye);
      }
    }
  }
  function he(_, A) {
    _.style.width = A.w + "px", _.style.height = A.height + "px", _.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(_, A, Ue(A.at));
  }
  function Ie() {
    for (const _ of at.values())
      _.remove(), ft.push(_);
    at.clear(), o.length = 0, Fe = "";
  }
  function Ue(_) {
    const A = qa(r, _, m);
    let I = _ + 1;
    for (; I < r.length && qa(r, I, m) === A; ) I++;
    return r.slice(_, I);
  }
  let Ze = 0;
  const He = /* @__PURE__ */ new Set(), $e = /* @__PURE__ */ new Set();
  let mt = 0, ze = 0;
  function nt(_, A, I) {
    cancelAnimationFrame(mt), mt = 0;
    const H = I ? 1 / 0 : performance.now() + tb, J = s[_[0]].from, fe = s[_[1]].to, ye = [];
    for (const Ut of l.keys()) (Ut < J || Ut >= fe) && ye.push(Ut);
    const Be = [];
    for (let Ut = _[0]; Ut <= _[1]; Ut++) Be.push(Ut);
    const lt = window.innerHeight, rt = (Ut) => Ut.top < A + lt && Ut.top + Ut.height > A, Et = (Ut) => rt(Ut) ? 0 : Ut.top < A === te ? 1 : 2;
    Be.sort((Ut, yn) => Et(s[Ut]) - Et(s[yn]) || (te ? yn - Ut : Ut - yn)), $e.clear();
    for (const Ut of Be) {
      if (!rt(s[Ut])) break;
      for (let yn = s[Ut].from; yn < s[Ut].to; yn++) $e.add(yn);
    }
    let Gt = !1, Dn = 0;
    const Vn = !St(A, lt);
    for (const Ut of Be) {
      const yn = s[Ut];
      if (!(!He.size && l.has(yn.from) && l.has(yn.to - 1))) {
        if (!(Vn && rt(yn)) && H < 1 / 0 && (Gt = Dn++ >= eb || performance.now() > H))
          break;
        for (let bs = yn.from; bs < yn.to && ye.length; bs++) {
          const to = ye.pop();
          Pe(to, l.get(to), !0);
        }
        yt(yn, rt(yn));
      }
    }
    for (const Ut of c) Ut.remove();
    for (i.push(...c.splice(0)); ye.length && !(Gt ||= performance.now() > H); ) {
      const Ut = ye.pop();
      Pe(Ut, l.get(Ut));
    }
    Gt && (mt = requestAnimationFrame(() => oe())), u.length && !j && (j = requestAnimationFrame(Le));
  }
  function yt(_, A) {
    for (const I of Wa(_, r, S, g))
      Tt(I.index, I.x, _.top + I.dy, I.w, _.height - I.dy, A);
  }
  function oe(_ = !1) {
    if (!K || je) return;
    const A = window.innerHeight, I = window.scrollY, H = I - n.offsetTop, J = performance.now();
    if (ct = { top: H, vh: A }, I !== de) {
      te = I > 0 && I < de;
      const rt = Math.max(1, J - Me);
      Te += (Math.abs(I - de) / rt - Te) * (1 - Math.exp(-rt / sb)), de = ge = I, Me = J;
    } else J - Me >= co && (Te = 0);
    d?.paint({
      rows: s,
      items: r,
      width: S,
      look: g,
      top: H,
      upward: te,
      vh: A,
      whole: z,
      between: (rt, Et) => Tn(s, rt, Et)
    }), xt(H, A), Y(H, A);
    const fe = St(H, A), ye = fe ? Sc : te ? pl : Mc, Be = fe ? Sc : te ? Mc : pl, lt = Tn(s, H - A * ye, H + A * (1 + Be));
    if (lt) {
      if (I !== Ze && (Ze = I, Yt = te ? Math.max(0, s[lt[0]].from - $0) : s[lt[0]].from), clearTimeout(ze), !_ && Te >= io && fe) {
        clearTimeout(Ye), ze = setTimeout(oe, co);
        return;
      }
      Te && vt(lt, A), nt(lt, H, _), We(lt, A), Te || vt(lt, A), ut(ct);
    }
  }
  const pe = /* @__PURE__ */ new Map();
  function We(_, A) {
    if (d || !a.readAhead || Te < io) return;
    const I = te ? -1 : 1, H = Math.min(Te * ub, A * db), J = s[te ? _[0] : _[1]];
    for (let fe = (te ? _[0] : _[1]) + I; s[fe] && !(Math.abs(s[fe].top - J.top) > H); fe += I)
      for (let ye = s[fe].from; ye < s[fe].to; ye++) {
        const { s: Be } = r[ye];
        if (pe.has(Be)) continue;
        const lt = new Image();
        lt.fetchPriority = "low", lt.src = qr(Be), pe.set(Be, lt);
      }
    for (const [fe, ye] of pe) {
      if (pe.size <= fb) break;
      ye.complete || ye.removeAttribute("src"), pe.delete(fe);
    }
  }
  let Ve = -1;
  function ot(_) {
    const A = _ - _ % Br;
    return r.slice(A, A + Br).flatMap((I) => Ps(g, I).map(({ s: H }) => H));
  }
  function vt(_, A) {
    if (d || !a.readAhead || g === "plain") return;
    const I = te ? _[0] : _[1];
    if (I === Ve) return;
    Ve = I;
    const H = (rt) => {
      const [Et, Gt] = Tn(s, ct.top - A * rt, ct.top + A * (1 + rt)) ?? _;
      return [Math.floor(s[Et].from / Br), Math.ceil(s[Gt].to / Br)];
    }, [J, fe] = H(vb), ye = H(hb), Be = Math.floor(s[I].from / Br), lt = [];
    for (let rt = J; rt < fe; rt++) {
      const Et = (rt - Be) * (te ? -1 : 1);
      lt.push({ k: rt, away: Et < 0 ? -Et * 2 : Et, close: rt >= ye[0] && rt < ye[1] });
    }
    lt.sort((rt, Et) => rt.away - Et.away), lt.length = Math.min(lt.length, gb), h.ahead(lt.map(({ k: rt, close: Et }) => ({ list: ot(rt * Br), close: Et })), Te > 0);
  }
  function St(_, A) {
    const I = d && Tn(s, _, _ + A);
    if (!I) return !1;
    const H = s[I[0]].from, J = s[I[1]].to;
    let fe = 0;
    for (let ye = H; ye < J; ye++) d.has(r[ye].s) || fe++;
    return fe <= (J - H) * 0.1;
  }
  function Mt(_ = Z()) {
    return S <= 0 || !K ? !1 : z - (_ + window.innerHeight) < kc;
  }
  function pt() {
    return a.readAhead && K && S > 0 && !O && r.length < Z0;
  }
  function dt() {
    pt() ? gt(!0) : d ? d.load() : _t();
  }
  function _t() {
    for (let _ = 0; _ < xc; _++) ga();
  }
  let ht = Promise.resolve();
  function gt(_ = !1) {
    return C || O || me || (C = !0, ht = et(_)), ht;
  }
  function qt(_) {
    typeof _.stacks == "number" ? (B = _.stacks, R = typeof _.total == "number" ? _.total : null, E = _.stacked ?? null) : typeof _.total == "number" && (B = _.total);
  }
  function Dt(_, A) {
    for (const I of _.photos) r.push(I);
    N = _.next, O = N === null, qt(_), U(O), d?.spoil(), oe(), d?.load(), W({ loading: !A, count: r.length, exhausted: O, total: B, tiles: R, stacked: E });
  }
  async function Zt() {
    const _ = L, A = ie;
    let I = !1;
    W({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (_ !== L) return;
      const J = [];
      _o(J, H.photos, 0, S, H.next === null, g, A.order, A.beside, M);
      const fe = J.findIndex((Be) => Be.top > window.innerHeight - n.offsetTop), ye = H.photos.slice(0, J[fe < 0 ? J.length - 1 : fe]?.to ?? 0);
      if (await ke(ye, A.pictures), _ !== L) return;
      De(A.order, A.beside), Dt(H, !1);
    } catch (H) {
      if (I = !0, _ !== L) return;
      De(A.order, A.beside), W({ error: String(H) });
    } finally {
      _ === L && (C = !1, W({ loading: !1, count: r.length, exhausted: O, total: B, tiles: R, stacked: E }), !I && !O && Mt() ? gt() : I || dt());
    }
  }
  function ke(_, A) {
    const I = _.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const J = new Image();
      return A.push(J), J.fetchPriority = "high", J.src = qr(H), J.decode().catch(() => {
      });
    });
    return d || I.push(h.ready(_.flatMap((H) => Ps(g, H).map(({ s: J }) => J)))), Promise.race([Promise.all(I), new Promise((H) => setTimeout(H, Q0))]);
  }
  function De(_, A) {
    ie = null, oa(), m = _, b = A;
    for (const [I, H] of Array.from(l)) Pe(I, H);
    h.ahead([]), Ve = -1, r.length = 0, s.length = 0, Ie(), u.length = 0, v = 0, z = 0, $t = Pa = null, N = null, B = null, R = null, E = null, O = !1, n.style.height = "0px", d?.spoil(), ge = 0, K && window.scrollTo(0, 0);
  }
  async function et(_) {
    const A = L;
    let I = !1;
    W({ loading: !_, count: r.length, exhausted: O, total: B, tiles: R, stacked: E });
    try {
      do {
        const H = await a.fetchPage(N);
        if (A !== L) return;
        Dt(H, _);
      } while (!O && Mt());
    } catch (H) {
      I = !0, A === L && W({ error: String(H) });
    } finally {
      A === L && (C = !1, W({ loading: !1, count: r.length, exhausted: O, total: B, tiles: R, stacked: E }), I || dt());
    }
  }
  const At = /* @__PURE__ */ new Set();
  let Wt = 0, Yt = 0;
  function rn(_) {
    for (let A = 0; A < r.length; A++) {
      Yt >= r.length && (Yt = 0);
      const I = _(r[Yt]);
      if (I) return I;
      Yt++;
    }
    return null;
  }
  const zn = () => rn(({ s: _ }) => At.has(_) || d?.has(_) ? null : _);
  function Gn(_) {
    const A = /* @__PURE__ */ new Set(), I = ({ s: fe }) => !A.has(fe) && !d.asked(fe), H = (fe) => I(fe) ? fe.s : null, J = (fe) => Ps(g, fe).find(I)?.s;
    for (const fe of [H, J])
      for (let ye; A.size < _ && (ye = rn(fe)); ) A.add(ye);
    return [...A];
  }
  async function ga() {
    if (!a.readAhead || a.sparing || Wt >= xc) return;
    Wt++;
    let _ = 0;
    for (let A; K && !C && _ < 3 && (A = zn()) !== null; ) {
      At.add(A);
      try {
        await (await fetch(qr(A), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, At.delete(A), await new Promise((I) => setTimeout(I, 1e3));
      }
    }
    Wt--;
  }
  let Ra = 0;
  function En() {
    K && (ge = window.scrollY, !Ra && (Ra = requestAnimationFrame(() => {
      Ra = 0;
      const _ = Z();
      oe(), Qt && er(), Mt(_) && gt();
    })));
  }
  let $t = null;
  function In() {
    const _ = Tn(s, Z(), Z() + window.innerHeight), A = [];
    if (_)
      for (const I of s.slice(_[0], _[1] + 1))
        for (let H = I.from; H < I.to; H++)
          A.push({ id: r[H].id, at: H, offset: I.top - Z() });
    return A;
  }
  function ra() {
    if ($t?.y === window.scrollY) return [$t.anchor];
    const _ = In(), A = _.filter((I) => I.offset >= n.offsetTop);
    return A.length ? A : _;
  }
  function Ja(_, A = null) {
    oa(), Pa = tt = null;
    const I = A ?? In(), H = !d && !_ && g === x;
    x = g;
    for (const [Be, lt] of Array.from(l))
      H && !lt.classList.contains("backed") ? He.add(Be) : Pe(Be, lt);
    s.length = 0, Ie(), u.length = 0, v = 0, z = 0, d?.spoil();
    const J = I.find((Be) => Be.offset >= n.offsetTop) ?? I[0];
    let fe = $t && $t.y === window.scrollY ? $t.anchor : J;
    if (_) {
      _();
      const Be = new Map(r.flatMap((rt, Et) => (rt.m ?? [rt]).map((Gt) => [Gt.id, Et]))), lt = I.filter((rt) => Be.has(rt.id)).map((rt) => ({ ...rt, at: Be.get(rt.id), by: Math.abs(Be.get(rt.id) - rt.at) }));
      fe = lt.reduce((rt, Et) => Et.by < rt.by ? Et : rt, lt[0]);
    }
    U(O);
    const ye = fe && s.find((Be) => Be.to > fe.at);
    ye && window.scrollY > 0 ? (window.scrollTo(0, ye.top + n.offsetTop - fe.offset), $t = { anchor: fe, y: window.scrollY }) : $t = null, oe(!0);
    for (const Be of He) Pe(Be, l.get(Be));
    a.laid?.(), Mt() && gt();
  }
  let je = null, Pa = null;
  const pa = () => K && d !== null && St(Z(), window.innerHeight);
  function sa(_, A) {
    const I = _.rows.find((H) => H.to > A.at) ?? _.rows[_.rows.length - 1];
    return _.middle = A.at < 0 ? 0 : I.top + I.height / 2, _;
  }
  function za(_) {
    const A = -Pr(_), I = Tn(_.rows, A, A + window.innerHeight) ?? [0, 0], { from: H } = _.rows[I[0]], { to: J } = _.rows[I[1]];
    return (fe) => V0(Oa(fe).rows, H, J);
  }
  function Oa(_) {
    let A = je.views.get(_);
    if (A) return A;
    A = _ === je.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= _o(A.rows, r, 0, S, O, g, m, b, _);
    const I = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: _, items: r, width: S, look: g, whole: I.top + I.height + gn }), je.views.set(_, sa(A, je.anchor)), A;
  }
  function ls() {
    const _ = window.scrollY;
    if (!je && Pa?.y === _) return Pa.anchor;
    if (_ <= 0) return { at: -1, y: n.offsetTop };
    const A = (n.offsetTop + window.innerHeight) / 2, [I] = Tn(s, Z() + A, Z() + A), H = (fe) => Math.abs(fe.x + fe.w / 2 - S / 2), { index: J } = Wa(s[I], r, S, g).reduce((fe, ye) => H(ye) < H(fe) ? ye : fe);
    return { at: J, y: s[I].top + s[I].height / 2 - Z() };
  }
  function Go(_) {
    const A = performance.now();
    if (!je) {
      const I = ls(), H = n.offsetTop;
      je = {
        began: M,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: I,
        size: M,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: H,
        foot: document.documentElement.scrollHeight - H - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Za)
      }, je.a = Oa(M), clearTimeout(ze), clearTimeout(Ye), cancelAnimationFrame(mt);
    }
    je.dragged = A - je.since < Tc, je.since = A, k = _, M = Gr(_);
  }
  const Pr = (_) => K0({
    middle: _.middle,
    y: je.anchor.y,
    whole: _.whole,
    head: je.head,
    foot: O ? je.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Ks(_) {
    const A = je.dragged && _ - je.since < Tc;
    let I = A ? k : M;
    if (je.b && !A) {
      const { a: { size: H }, b: { size: J } } = je;
      if (I > Math.min(H, J) && I < Math.max(H, J)) {
        const fe = za(je.a);
        I = wc(fe(M), fe(H), fe(J)) < 0.5 ? H : J;
      }
    }
    for (Object.assign(je, U0(je, I, Math.min(40, _ - je.then), A), { then: _ }); ; ) {
      if (!je.b) {
        const { size: J, a: fe } = je;
        if (J === fe.size) return 0;
        const ye = J > fe.size ? Math.max(J, I) : Math.min(J, I), Be = _c(fe.size, ye, A ? za(fe) : null);
        if (Be === null) return 0;
        je.b = Oa(Be);
      }
      const H = wc(je.size, je.a.size, je.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (je.a = je.b), je.b = null;
    }
  }
  function Za() {
    const _ = performance.now(), A = window.innerHeight, I = window.scrollY;
    if (Math.abs(I - je.y) > A) {
      je.anchor = ls();
      for (const Et of je.views.values()) sa(Et, je.anchor);
      je.near = je.ahead = null;
    } else I !== je.y && (je.anchor = { ...je.anchor, y: je.anchor.y - (I - je.y) });
    je.y = I;
    const H = Ks(_), { a: J } = je, fe = je.b ?? J, ye = [J, fe].map(Pr), Be = (Et) => Et?.a === J && Et.b === fe && Et.spans.every(([Gt, Dn], Vn) => -ye[Vn] >= Gt && A - ye[Vn] <= Dn);
    Be(je.near) ? je.b && Vo(A) : (je.near = Be(je.ahead) ? je.ahead : is(J, fe, A), je.ahead = null, Gs(je.near, A), Vs());
    const { near: lt } = je, rt = I - je.head;
    n.classList.add("zooming"), d.glide(lt, ye.map((Et, Gt) => Et + lt.down[Gt]), H, { width: S, top: rt, vh: A }), Js(ye, H, rt), !je.b && je.size === M && _ - je.since > lb ? zr() : je.frame = requestAnimationFrame(Za);
  }
  function is(_, A, I) {
    const H = I * 0.4, J = [_, A].map(Pr).map((Be) => [-Be - H, I - Be + H]), fe = G0(_, A, J[0], J[1]), ye = Xs(A, 1, fe);
    return _ !== A && ye.push(...Xs(_, 0, fe)), { a: _, b: A, near: fe, items: r, look: g, down: J.map(([Be]) => Be), spans: J, signs: ye };
  }
  function Gs(_, A) {
    const [{ down: I }, H] = [_, A / 2 + A * 0.4], J = [];
    for (const { index: fe, a: ye, b: Be } of _.near)
      Hl(Math.max(ye.w, ye.h, Be.w, Be.h) * devicePixelRatio) && J.push({ s: r[fe].s, away: Math.abs(Be.y + Be.h / 2 - I[1] - H) });
    tt = null, d.want(J.sort((fe, ye) => fe.away - ye.away).map(({ s: fe }) => fe));
  }
  function Vo(_) {
    if (je.ahead) return;
    const { a: A, b: I } = je, H = I.size > A.size ? 1 / 0 : 0;
    let J = !1;
    const fe = za(I), ye = _c(I.size, H, (Be) => je.views.has(Be) ? fe(Be) : J ? H : (J = !0, fe(Be)));
    ye !== null && !J && (je.ahead = is(I, Oa(ye), _));
  }
  function Vs() {
    for (const { el: _ } of je.signs) _.remove();
    je.signs = je.near.signs, n.append(...je.signs.map(({ el: _ }) => _));
  }
  function Xs(_, A, I) {
    const H = /* @__PURE__ */ new Map();
    for (const lt of I)
      (A ? lt.only >= 0 : lt.only < 0) && H.set(lt.index, lt);
    const J = [];
    if (!H.size) return J;
    const fe = Math.max(...H.keys()), ye = Math.min(...H.keys()), Be = _.rows.filter((lt) => lt.to > ye && lt.from <= fe);
    for (const lt of Be.flatMap((rt) => il(rt, r, S, g))) {
      const rt = H.get(lt.at);
      if (!rt) continue;
      const Et = a.makeHead();
      Et.classList.add("adrift"), he(Et, lt);
      const Gt = A ? rt.b : rt.a;
      J.push({ el: Et, box: rt, right: lt.x - Gt.x, down: lt.top - Gt.top });
    }
    return J;
  }
  function Js(_, A, I) {
    for (const { el: H, box: J, right: fe, down: ye } of je.signs) {
      const Be = J.a.top + _[0], lt = J.a.x + (J.b.x - J.a.x) * A + fe, rt = Be + (J.b.top + _[1] - Be) * A + ye + I;
      H.style.transform = "translate(" + lt.toFixed(2) + "px," + rt.toFixed(2) + "px)", J.only && (H.style.opacity = W0(J.only, A).toFixed(3));
    }
  }
  function oa() {
    if (je) {
      cancelAnimationFrame(je.frame);
      for (const { el: _ } of je.signs) _.remove();
      je = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function zr() {
    const { a: _, anchor: A } = je, I = Math.round(je.head - Pr(_));
    if (oa(), _.rows !== s) {
      for (const [H, J] of Array.from(l)) Pe(H, J);
      Ie(), u.length = 0, s.length = 0;
      for (const H of _.rows) {
        s.push(H);
        for (const J of il(H, r, S, g)) o.push(J);
      }
      v = _.packed, z = _.whole, U(O);
    }
    if ($t = null, !K) {
      ge = I;
      return;
    }
    window.scrollY !== I && window.scrollTo(0, I), de = ge = window.scrollY, Me = performance.now(), Te = 0, Pa = { anchor: A, y: window.scrollY }, oe(), a.laid?.(), Mt() && gt();
  }
  function ur() {
    je && (je.a = Oa(M), zr());
  }
  async function Xo() {
    const _ = ++L;
    C = !0, W({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const Be = Tn(s, Z(), Z() + window.innerHeight * (1 + pl));
      return Be ? s[Be[1]].to : 0;
    }, I = [], H = /* @__PURE__ */ new Map(), J = () => {
      if (!me || window.scrollY <= 0) return I.length >= A();
      const Be = ra(), lt = Be.filter((rt) => H.has(rt.id)).map((rt) => H.get(rt.id));
      return lt.length * 2 > Be.length && I.length >= Math.max(...lt) + 2 * In().length;
    };
    let fe = null, ye = !1;
    try {
      do {
        const lt = await a.fetchPage(fe);
        if (_ !== L) return;
        for (const rt of lt.photos) {
          if (me) for (const Et of rt.m ?? [rt]) H.set(Et.id, I.length);
          I.push(rt);
        }
        fe = lt.next, qt(lt);
      } while (fe !== null && !J());
      const Be = me ? ra() : null;
      me = !1, C = !1, N = fe, O = fe === null, Ja(() => {
        r.length = 0;
        for (const lt of I) r.push(lt);
      }, Be);
    } catch (Be) {
      ye = !0, _ === L && W({ error: String(Be) });
    } finally {
      _ === L && (ye && (C = !1), W({ loading: !1, count: r.length, exhausted: O, total: B, tiles: R, stacked: E }), ye || dt());
    }
  }
  function Zs() {
    if (!K) return;
    const _ = n.clientWidth;
    _ === S || _ <= 0 || (S = _, Ja());
  }
  let cs = !1, Qt = null, Qa = 0, Yn = null, $a = !1;
  function dr(_, A) {
    const I = n.getBoundingClientRect();
    return { x: _ - I.left, y: A - I.top };
  }
  function Or(_) {
    Yn || (Yn = document.createElement("div"), Yn.className = "marquee", n.appendChild(Yn)), Yn.hidden = !1, Yn.style.width = _.right - _.left + "px", Yn.style.height = _.bottom - _.top + "px", Yn.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function er() {
    if (!Qt) return;
    const { x: _, y: A } = dr(Qt.cx, Qt.cy);
    if (!Qt.live) {
      if (Math.abs(_ - Qt.ax) < Ec && Math.abs(A - Qt.ay) < Ec) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const I = {
      left: Math.min(Qt.ax, _),
      right: Math.max(Qt.ax, _),
      top: Math.min(Qt.ay, A),
      bottom: Math.max(Qt.ay, A)
    };
    Or(I), a.sweepMove(cl(s, r, S, I, g).map((H) => r[H]));
  }
  function us(_) {
    if (ur(), $a = !1, !cs || _.button !== 0 || _.shiftKey) return;
    const { x: A, y: I } = dr(_.clientX, _.clientY), J = cl(s, r, S, { left: A, top: I, right: A, bottom: I }, g);
    Qt = {
      ax: A,
      ay: I,
      cx: _.clientX,
      cy: _.clientY,
      index: J.length ? J[0] : null,
      live: !1
    }, window.addEventListener("pointermove", fr), window.addEventListener("pointerup", Ca), window.addEventListener("pointercancel", Ca);
  }
  function fr(_) {
    Qt && (Qt.cx = _.clientX, Qt.cy = _.clientY, !Qa && (Qa = requestAnimationFrame(() => {
      Qa = 0, er();
    })));
  }
  function Ca(_) {
    if (!Qt) return;
    window.removeEventListener("pointermove", fr), window.removeEventListener("pointerup", Ca), window.removeEventListener("pointercancel", Ca), cancelAnimationFrame(Qa), Qa = 0, Qt.cx = _.clientX, Qt.cy = _.clientY, er();
    const A = Qt.live;
    Qt = null, Yn && (Yn.hidden = !0), A && ($a = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", us);
  function Cr(_) {
    const A = _.target.closest(".tile");
    if (A || !d) return A;
    const { x: I, y: H } = dr(_.clientX, _.clientY), [J] = cl(s, r, S, { left: I, top: H, right: I, bottom: H }, g);
    return J === void 0 ? null : (oe(!0), l.get(J) ?? null);
  }
  function Qs(_) {
    if ($a) {
      $a = !1;
      return;
    }
    const A = _.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], _);
      return;
    }
    const I = Cr(_);
    if (!I || !n.contains(I)) return;
    const H = Number(I.dataset.index), J = r[H];
    J && a.activate && a.activate(J, _, I, H);
  }
  n.addEventListener("click", Qs);
  let ds = null;
  const Jo = matchMedia("(prefers-reduced-motion: reduce)");
  function vr(_) {
    const A = ln.get(_.target.closest(".tile"));
    for (const H of A?.cards ?? []) H.classList.remove("prompt");
    const I = _.type === "pointerover" && _.pointerType === "mouse" && !Jo.matches ? A?.deck : null;
    I !== ds && (ds?.open(!1), I?.open(!0), ds = I);
  }
  n.addEventListener("pointerover", vr), n.addEventListener("pointerleave", vr);
  const fs = new MutationObserver(h.redraw);
  fs.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function $s(_) {
    const A = a.menu && Cr(_);
    if (!A) return;
    const I = Number(A.dataset.index);
    r[I] && a.menu(r[I], _, A, I);
  }
  n.addEventListener("contextmenu", $s), window.addEventListener("scroll", En, { passive: !0 });
  let vs = 0;
  const hs = new ResizeObserver(() => {
    clearTimeout(vs), vs = setTimeout(Zs, 100);
  });
  hs.observe(n);
  const eo = new IntersectionObserver(
    (_) => {
      K && _.some((A) => A.isIntersecting) && gt();
    },
    { rootMargin: "0px 0px " + kc + "px 0px" }
  );
  eo.observe(t);
  let gs = 3, ps = 0;
  function ms() {
    !a.readAhead || a.sparing || gs-- <= 0 || (tt = null, d = C0(n, {
      next: (_) => K ? Gn(_) : [],
      colour: ae,
      arrived: () => {
        d.freshen() && oe();
      },
      idle: _t,
      lost: () => {
        d = null, oa(), Ja(), dt(), ps = setTimeout(() => {
          ms(), dt();
        }, nb);
      }
    }));
  }
  return S = n.clientWidth, gt(), ms(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, A = !1) {
      L++, me = !1;
      for (const I of ie?.pictures ?? []) I.complete || I.removeAttribute("src");
      if (a.readAhead && r.length) {
        ie = { order: _, beside: A, pictures: [] }, C = !0, ht = Zt();
        return;
      }
      C = !1, De(_, A), oe(), gt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const A = typeof _ == "number" ? _ : null;
      A !== B && (B = A, Q(), W({ total: B }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, A] of at) a.fillHead(A, o[_], Ue(o[_].at));
      if (a.fill)
        for (const [_, A] of l)
          a.fill(A, r[_]), $(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, A = k, I = m, H = b) {
      ie && (Object.assign(ie, { order: I, beside: H }), [I, H] = [m, b]);
      const J = _ === g && I === m && H === b;
      if (!(J && A === k)) {
        if (J && (je || pa())) {
          Go(A);
          return;
        }
        g = _, k = A, M = Gr(A), m = I, b = H, S = n.clientWidth, Ja(), dt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== K && (K = _, ur(), clearTimeout(Ye), _ && (window.scrollTo(0, ge), Zs(), oe(!0), se ? this.refresh() : Mt() ? gt() : dt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return se = !K, se ? Promise.resolve() : (ie ? this.reset(ie.order, ie.beside) : ht = Xo(), ht);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return me = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: r[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const A = (H) => H.id === _ || H.m?.some((J) => J.id === _);
      let I = 0;
      for (; ; ) {
        for (; I < r.length; I++) if (A(r[I])) return I;
        if (O) return -1;
        const H = r.length;
        if (await gt(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      je && (ur(), oe(!0));
      const A = l.get(_);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), ob));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (ur(); _ >= v && !O; ) {
        const J = v;
        if (await gt(), v === J) break;
      }
      const A = s.find((J) => J.to > _);
      if (!A) return null;
      const I = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + A.top - I)), oe(!0);
      const H = l.get(_);
      return H ? { item: r[_], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ur,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      cs = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const A = L, I = qa(r, _, m);
      let H = _;
      for (; H > 0 && qa(r, H - 1, m) === I; ) H--;
      for (; ; ) {
        const J = Ue(H), fe = r.length;
        if (O || H + J.length < fe - fi) return { from: H, day: I, items: J };
        if (await gt(), A !== L || r.length === fe) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, A) {
      return r.slice(Math.min(_, A), Math.max(_, A) + 1);
    },
    destroy() {
      L++, K = !1, n.removeEventListener("click", Qs), n.removeEventListener("pointerover", vr), n.removeEventListener("pointerleave", vr), fs.disconnect(), h.destroy(), n.removeEventListener("contextmenu", $s), clearTimeout(Ye), n.removeEventListener("pointerdown", us), window.removeEventListener("pointermove", fr), window.removeEventListener("pointerup", Ca), window.removeEventListener("pointercancel", Ca), window.removeEventListener("scroll", En), hs.disconnect(), eo.disconnect(), clearTimeout(vs), clearTimeout(ze), clearTimeout(ps), cancelAnimationFrame(mt), cancelAnimationFrame(j), oa(), d?.destroy(), cancelAnimationFrame(Qa), Yn?.remove();
    }
  };
}
var wb = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function zc(n, t) {
  Ot(t, !0);
  let a = ne(t, "key", 3, ""), r = ne(t, "grouped", 3, ""), s = ne(t, "total", 3, null), o = ne(t, "triage", 3, !1), l = ne(t, "look", 3, "plain"), i = ne(t, "tall", 3, os), c = ne(t, "active", 3, !0), u = ne(t, "dated", 3, null), d = ne(t, "dates", 3, "above"), h = ne(t, "excludedDirs", 19, () => []), v = ne(t, "selecting", 3, !1), g = ne(t, "selectedKeys", 19, () => []), x = ne(t, "onActivate", 3, () => {
  }), m = ne(t, "onMenu", 3, null), b = ne(t, "onDay", 3, () => {
  }), k = ne(t, "onOverride", 3, async () => null), M = ne(t, "onExcludeFolder", 3, () => {
  }), z = ne(t, "onState", 3, () => {
  }), N = ne(t, "onSweepStart", 3, () => {
  }), B = ne(t, "onSweepMove", 3, () => {
  }), R = ne(t, "onSweepEnd", 3, () => {
  }), E = /* @__PURE__ */ ee(null), O = /* @__PURE__ */ ee(null), C = /* @__PURE__ */ ee(null), S = null, L = "", j = "";
  const W = /* @__PURE__ */ q(() => new Set(g())), K = { null: "exclude", exclude: "include", include: "clear" };
  function ge(Y) {
    const he = Y.toLowerCase().startsWith(ts.toLowerCase()) ? Y.slice(ts.length + 1) : Y;
    return he.length > 64 ? "…" + he.slice(-64) : he;
  }
  function te(Y) {
    const he = document.createElement("div");
    he.className = "tile-path", Y.appendChild(he);
    const Ie = document.createElement("button");
    Ie.className = "chip", Ie.type = "button", Y.appendChild(Ie);
    const Ue = document.createElement("button");
    Ue.className = "dirchip", Ue.type = "button", Ue.textContent = "Exclude folder", Y.appendChild(Ue);
  }
  function se(Y, he) {
    const Ie = Y.querySelector(".tile-path");
    Ie && (Ie.textContent = he.p ? ge(he.p) : "");
    const Ue = Y.querySelector(".dirchip");
    if (Ue) {
      const He = Wu(he.p ?? ""), $e = He !== "" && ui(h(), He);
      Ue.hidden = He === "", Ue.disabled = $e, Ue.dataset.state = $e ? "exclude" : "none", Ue.title = $e ? `Already excluded: ${He}` : `Exclude everything in ${He}, subfolders too`;
    }
    const Ze = Y.querySelector(".chip");
    Ze && (Ze.dataset.state = he.o || "none", Ze.textContent = he.o === "exclude" ? "Excluded" : he.o === "include" ? "Kept" : "Exclude this file", Ze.title = he.o === "exclude" ? "You excluded this file. Click to keep it" : he.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ie = /* @__PURE__ */ q(() => d() === "off" ? null : u()), me = /* @__PURE__ */ q(() => d() === "beside"), U = s0();
  let V = !0, Q = !1;
  function Z() {
    if (V && e(E).clientWidth > 0) {
      const Y = Gr(i());
      U.update(S.itemsBetween(0, 1 / 0), e(E).clientWidth, l(), Q, e(ie), e(me), Y), V = !1;
    }
    return U;
  }
  const we = (Y) => c() ? Z().dayAt(Y) : void 0;
  let Pe = /* @__PURE__ */ ee(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function be() {
    V = !0, e(ie) && requestIdleCallback(() => {
      e(E) && e(ie) && w(Pe, Z() && Q ? U.months() : []);
    });
  }
  let xe = null;
  function Re(Y) {
    const he = Y.target.closest(".tile");
    if (!he || Y.ctrlKey || Y.altKey || Y.metaKey) return;
    const Ie = Number(he.dataset.index);
    if (Y.key === "Tab" && Y.shiftKey) {
      e(C).tabIndex = -1, setTimeout(() => e(C).tabIndex = 0);
      return;
    }
    if (Y.key === "Enter" || Y.key === " " && v()) {
      Y.preventDefault(), Y.repeat || x()(S.at(Ie).item, he, Ie, Y.shiftKey);
      return;
    }
    const Ue = Z().step(Ie, Y.key, window.innerHeight - e(E).offsetTop, xe);
    Ue && (Y.preventDefault(), xe = Ue.goal, Ue.at !== Ie && Ge(Ue.at));
  }
  async function Ge(Y) {
    ve(Y), S.at(Y).tile || await S.walkTo(Y), S.focus(Y);
  }
  function ve(Y) {
    const { top: he, height: Ie, lead: Ue } = U.rowOf(Y), Ze = he - Ue, He = Ie + Ue, $e = v() ? 78 : 14, mt = Ze + He + e(E).offsetTop + $e - window.innerHeight;
    window.scrollY > Ze ? window.scrollTo(0, Ze) : window.scrollY < mt && window.scrollTo(0, mt);
  }
  function Ce() {
    S.finishZoom();
    const Y = Z().firstBelow(window.scrollY);
    Y >= 0 && Ge(Y);
  }
  function re(Y) {
    const he = Y.target.closest(".tile"), Ie = he && S.at(Number(he.dataset.index)).item;
    if (!Ie) return;
    const Ue = Ie.d ? Ua(Ie.d) : "No date";
    he.setAttribute("role", "button"), he.setAttribute("aria-label", Ie.n > 1 ? `${Ue}, stack of ${Ie.n}` : Ue);
  }
  function _e() {
    e(C).tabIndex = 0, e(C).addEventListener("focus", Ce), e(E).addEventListener("keydown", Re), e(E).addEventListener("pointerdown", () => xe = null), e(E).addEventListener("focusin", re);
  }
  function Ke(Y) {
    const he = document.createElement("span");
    he.className = "tick", Y.appendChild(he);
  }
  function st(Y, he) {
    Y.dataset.selected = e(W).has(Lo(he)) ? "on" : "off";
  }
  function Se() {
    const Y = document.createElement("div");
    Y.className = "day", Y.setAttribute("role", "heading"), Y.setAttribute("aria-level", "2");
    const he = document.createElement("button");
    he.type = "button", he.className = "day-name", he.tabIndex = -1;
    const Ie = document.createElement("button");
    return Ie.type = "button", Ie.className = "day-all", Ie.tabIndex = -1, Y.append(he, Ie), Y;
  }
  function Ee(Y, he, Ie, Ue) {
    const Ze = yv(he, Ie);
    Y.replaceChildren(...["date", "weekday", "month", "year"].map((He) => {
      const $e = document.createElement("span");
      return $e.className = He, $e.textContent = Ze[He], $e;
    })), Y.classList.toggle("first", Ie), Y.classList.toggle("leads", Ue);
  }
  function Je(Y, { day: he, month: Ie, w: Ue, beside: Ze, leads: He }, $e) {
    Y.classList.toggle("beside", Ze === !0);
    const [mt, ze] = Y.children;
    Ze ? Ee(mt, he, Ie, He) : mt.replaceChildren(...kv(he, Ie, Ue).flatMap(([pe, We], Ve) => {
      const ot = document.createElement("strong");
      return ot.textContent = pe, [Ve ? " · " : "", ot, We && " " + We];
    }));
    const nt = he ? Ua(he) : "No date";
    mt.title = v() || !he ? "" : `See only ${nt}`;
    const yt = v() ? $e.filter((pe) => e(W).has(Lo(pe))).length : 0, oe = yt ? yt === $e.length ? "all" : "some" : "none";
    ze.dataset.state = oe, ze.title = oe === "all" ? "Deselect the whole day" : "Select the whole day", ze.setAttribute("aria-label", `Select the whole day, ${nt}`), ze.setAttribute("aria-pressed", oe === "some" ? "mixed" : String(oe === "all"));
  }
  dn(() => (S = _b(e(E), e(O), {
    fetchPage: (Y) => t.fetchPage(Y),
    thumbHash: li,
    average: fh,
    readAhead: !o(),
    sparing: hn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? te : Ke,
    fill: o() ? se : st,
    look: fn(() => l()),
    tall: fn(() => i()),
    order: fn(() => e(ie)),
    beside: fn(() => e(me)),
    makeHead: Se,
    fillHead: Je,
    head: ({ day: Y, at: he }, Ie) => {
      Ie.target.closest(".day-all, .day-name") && b()(Y, he);
    },
    laid: be,
    menu: m() ? (Y, he, Ie, Ue) => {
      he.preventDefault(), m()(Y, Ie, Ue, he.clientX, he.clientY);
    } : null,
    onState: (Y) => {
      Q = Y.exhausted ?? Q, be(), z()(Y);
    },
    sweepStart: (Y, he) => N()(Y, he),
    sweepMove: (Y) => B()(Y),
    sweepEnd: () => R()(),
    activate: async (Y, he, Ie, Ue) => {
      if (he.target.closest(".dirchip")) {
        M()(Y);
        return;
      }
      if (!he.target.closest(".chip")) {
        x()(Y, Ie, Ue, he.shiftKey);
        return;
      }
      const Ze = K[Y.o ?? "null"];
      Y.o = await k()(Y, Ze), se(Ie, Y);
    }
  }), L = a(), j = r(), S.setSweeping(v()), S.setActive(c()), o() || _e(), () => S?.destroy())), Pt(() => {
    S?.setSweeping(v());
  }), Pt(() => {
    const Y = a(), he = r(), Ie = s(), Ue = c(), Ze = l(), He = i(), $e = e(ie), mt = e(me);
    S && (S.setActive(Ue), Ue && (V = !0, Y !== L ? (L = Y, w(Pe, []), S.setLook(Ze, He), S.reset($e, mt)) : (S.setLook(Ze, He, $e, mt), he !== j && S.regroup()), j = he, Ie !== null && S.setTotal(Ie)));
  });
  function qe() {
    S?.finishZoom();
  }
  function tt(Y) {
    return S?.walkTo(Y);
  }
  function it() {
    return S?.refresh();
  }
  function xt(Y) {
    return S?.at(Y);
  }
  function Ne(Y) {
    S?.focus(Y);
  }
  async function Ye(Y) {
    return await S?.indexOf(Y) ?? -1;
  }
  function ue(Y) {
    S?.flash(Y);
  }
  function de(Y, he) {
    return S?.itemsBetween(Y, he) ?? [];
  }
  async function Me(Y) {
    return await S?.dayAround(Y) ?? { from: Y, day: null, items: [] };
  }
  let Te = "";
  Pt(() => {
    const Y = h().join(`
`);
    !S || Y === Te || (Te = Y, S.refill());
  });
  let ct = null, ut = !1;
  Pt(() => {
    const Y = g(), he = v();
    !S || Y === ct && he === ut || (ct = Y, ut = he, S.refill());
  });
  var Tt = {
    finishZoom: qe,
    walkTo: tt,
    refresh: it,
    tileAt: xt,
    focusTile: Ne,
    indexOf: Ye,
    flash: ue,
    itemsBetween: de,
    dayAround: Me
  }, $ = wb();
  zt("resize", sn, () => V = !0);
  var ae = Qe($);
  {
    var Ae = (Y) => {
      {
        let he = /* @__PURE__ */ q(() => !c());
        d0(Y, {
          dayAt: we,
          get months() {
            return e(Pe);
          },
          get hidden() {
            return e(he);
          }
        });
      }
    };
    G(ae, (Y) => {
      e(ie) && Y(Ae);
    });
  }
  var Le = p(ae, 2);
  Rn(Le, (Y) => w(C, Y), () => e(C));
  var at = p(Le, 2);
  let ft;
  var Fe = f(at);
  return Rn(Fe, (Y) => w(O, Y), () => e(O)), Rn(at, (Y) => w(E, Y), () => e(E)), D(() => {
    ce(Le, "hidden", !c()), ft = Xe(at, 1, "canvas", null, ft, { selecting: v() }), ce(at, "hidden", !c());
  }), y(n, $), Ct(Tt);
}
const dd = "photos.stack", Oc = { on: !0, level: null };
function yb(n) {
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
function kb() {
  return yb(localStorage.getItem(dd));
}
function Cc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(dd, JSON.stringify(a)), a;
}
function xb(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function ml(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Sb = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Mb = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), Eb = /* @__PURE__ */ qn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Tb = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Ab = /* @__PURE__ */ qn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Rb = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), Pb = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), zb = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Ob = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Cb(n, t) {
  Ot(t, !0);
  let a = ne(t, "rows", 19, () => []), r = ne(t, "rules", 19, () => []), s = ne(t, "root", 3, null), o = ne(t, "picked", 3, null), l = ne(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function c(x) {
    const m = t.screen.id === 0 && r().find((b) => b.predicate === x.key)?.term;
    return m ? zo(m) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : Ku(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var h = Bn(), v = Qe(h);
  {
    var g = (x) => {
      var m = Ob(), b = f(m), k = f(b), M = f(k);
      {
        var z = (C) => {
          var S = Sb();
          y(C, S);
        };
        G(M, (C) => {
          e(i) && C(z);
        });
      }
      var N = p(M), B = f(N), R = p(N, 3);
      {
        var E = (C) => {
          var S = Mb(), L = f(S);
          D(() => F(L, t.screen.heading[1])), y(C, S);
        };
        G(R, (C) => {
          t.screen.heading[1] && C(E);
        });
      }
      var O = p(b);
      kt(O, 21, a, ca, (C, S, L) => {
        const j = /* @__PURE__ */ q(() => e(u).get(e(S).key));
        var W = zb();
        let K;
        var ge = f(W);
        {
          var te = (ve) => {
            const Ce = /* @__PURE__ */ q(() => l().has(e(S).key));
            var re = Tb(), _e = f(re);
            let Ke;
            var st = f(_e);
            {
              var Se = (Ee) => {
                var Je = Eb();
                y(Ee, Je);
              };
              G(st, (Ee) => {
                e(Ce) && Ee(Se);
              });
            }
            D(
              (Ee) => {
                Ke = Xe(_e, 1, "check svelte-1v3p82v", null, Ke, { on: e(Ce) }), ce(_e, "aria-checked", e(Ce)), ce(_e, "aria-label", `Tick ${Ee ?? ""}`);
              },
              [() => c(e(S))]
            ), X("click", _e, (Ee) => {
              Ee.stopPropagation(), t.oncheck(e(S), L, Ee.shiftKey);
            }), y(ve, re);
          };
          G(ge, (ve) => {
            e(i) && ve(te);
          });
        }
        var se = p(ge), ie = f(se), me = f(ie);
        {
          var U = (ve) => {
            var Ce = Ab(), re = f(Ce);
            D(() => {
              ce(Ce, "aria-label", d[e(j)]), ce(re, "d", e(j) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(ve, Ce);
          };
          G(me, (ve) => {
            e(j) && ve(U);
          });
        }
        var V = p(ie, 2);
        {
          var Q = (ve) => {
            var Ce = Rb(), re = f(Ce);
            D(
              (_e) => {
                ce(Ce, "aria-pressed", o() === e(S).key), F(re, _e);
              },
              [() => c(e(S))]
            ), y(ve, Ce);
          }, Z = (ve) => {
            var Ce = an();
            D((re) => F(Ce, re), [() => c(e(S))]), y(ve, Ce);
          };
          G(V, (ve) => {
            t.screen.sheet !== !1 ? ve(Q) : ve(Z, -1);
          });
        }
        var we = p(se), Pe = f(we), be = p(we), xe = f(be), Re = p(be);
        {
          var Ge = (ve) => {
            var Ce = Pb(), re = f(Ce);
            D(() => F(re, e(S).detail ?? "")), y(ve, Ce);
          };
          G(Re, (ve) => {
            t.screen.heading[1] && ve(Ge);
          });
        }
        D(
          (ve, Ce) => {
            K = Xe(W, 1, "svelte-1v3p82v", null, K, {
              picked: o() === e(S).key,
              clickable: t.screen.sheet !== !1
            }), Xe(ie, 1, `mark ${e(j) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(ie, "title", d[e(j)] ?? ""), F(Pe, ve), F(xe, Ce);
          },
          [() => wt(e(S).paths), () => Pn(e(S).bytes)]
        ), X("click", W, () => t.onpick(e(S))), y(C, W);
      }), D(() => F(B, t.screen.heading[0] ?? "")), y(x, m);
    };
    G(v, (x) => {
      a().length && x(g);
    });
  }
  y(n, h), Ct();
}
It(["click"]);
var Lb = /* @__PURE__ */ qn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Nb = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), Ib = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Db = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Lc(n, t) {
  Ot(t, !0);
  let a = ne(t, "error", 3, !1), r = ne(t, "action", 3, null), s = ne(t, "onclose", 3, () => {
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
  var u = Db();
  let d;
  var h = f(u);
  {
    var v = (z) => {
      var N = Lb();
      y(z, N);
    };
    G(h, (z) => {
      a() && z(v);
    });
  }
  var g = p(h, 2), x = f(g), m = p(g, 2);
  {
    var b = (z) => {
      var N = Nb(), B = f(N);
      D(() => F(B, r().label)), X("click", N, () => {
        r().run(), s()();
      }), y(z, N);
    };
    G(m, (z) => {
      r() && z(b);
    });
  }
  var k = p(m, 2);
  {
    var M = (z) => {
      var N = Ib();
      X("click", N, () => s()()), y(z, N);
    };
    G(k, (z) => {
      a() && z(M);
    });
  }
  pn(u, (z) => mn?.(z)), D(() => {
    d = Xe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), F(x, t.text);
  }), zt("pointerenter", u, i), zt("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), ha(1, u, () => Po, () => ({ duration: 180 })), ha(2, u, () => Po, () => ({ duration: 120 })), y(n, u), Ct();
}
It(["focusin", "focusout", "click"]);
var Fb = /* @__PURE__ */ qn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), jb = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), Bb = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), Hb = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), qb = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), Yb = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Ub = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Wb = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), Kb = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Gb = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Vb = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Xb(n, t) {
  Ot(t, !0);
  let a = ne(t, "version", 3, 0), r = ne(t, "excludedDirs", 19, () => []), s = ne(t, "picked", 3, null), o = ne(t, "busy", 3, !1), l = /* @__PURE__ */ ee(Ft(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ee(Ft(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ee(Ft(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ee(Ft(/* @__PURE__ */ new Set()));
  async function d(k) {
    w(c, new Set(e(c)).add(k), !0);
    const M = await t.onload(k), z = new Map(e(l)), N = new Set(e(u));
    M ? (z.set(k, M), N.delete(k)) : N.add(k), w(l, z, !0), w(u, N, !0), w(c, new Set([...e(c)].filter((B) => B !== k)), !0);
  }
  function h(k) {
    if (e(i).has(k)) {
      w(i, new Set([...e(i)].filter((M) => M !== k)), !0);
      return;
    }
    w(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let v = -1;
  Pt(() => {
    const k = a();
    if (k !== v) {
      v = k, e(i).has(t.root) || w(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const g = /* @__PURE__ */ q(() => {
    const k = [], M = (R, E, O, C, S, L) => {
      const j = e(l).get(R), W = e(i).has(R);
      if (k.push({
        key: R,
        name: E,
        depth: O,
        paths: C,
        bytes: S,
        deeper: L,
        expanded: W,
        here: j?.here ?? null,
        truncated: !!j?.truncated,
        loading: e(c).has(R),
        failed: e(u).has(R),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: ui(r(), R)
      }), !(!W || !j))
        for (const K of j.children)
          M(K.path, K.name, O + 1, K.paths, K.bytes, K.deeper);
    }, z = e(l).get(t.root), N = z ? z.children.reduce((R, E) => R + E.paths, 0) + z.here.paths : 0, B = z ? z.children.reduce((R, E) => R + E.bytes, 0) + z.here.bytes : 0;
    return M(t.root, t.root, 0, N, B, !0), k;
  }), x = 8;
  var m = Vb(), b = p(f(m), 2);
  kt(b, 17, () => e(g), (k) => k.key, (k, M) => {
    var z = Gb(), N = Qe(z);
    let B;
    var R = f(N);
    let E;
    var O = p(R, 2);
    {
      var C = (be) => {
        var xe = jb(), Re = f(xe);
        {
          var Ge = (Ce) => {
            var re = an("…");
            y(Ce, re);
          }, ve = (Ce) => {
            var re = Fb(), _e = f(re);
            D(() => ce(_e, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Ce, re);
          };
          G(Re, (Ce) => {
            e(M).loading ? Ce(Ge) : Ce(ve, -1);
          });
        }
        D(() => {
          ce(xe, "aria-expanded", e(M).expanded), ce(xe, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ce(xe, "title", e(M).expanded ? "Close" : "Open");
        }), X("click", xe, () => h(e(M).key)), y(be, xe);
      }, S = (be) => {
        var xe = Bb();
        y(be, xe);
      };
      G(O, (be) => {
        e(M).deeper ? be(C) : be(S, -1);
      });
    }
    var L = p(O, 2);
    {
      var j = (be) => {
        var xe = Hb(), Re = f(xe);
        D(() => F(Re, e(M).key)), y(be, xe);
      }, W = (be) => {
        var xe = qb(), Re = f(xe);
        D(() => {
          ce(xe, "title", `Show the kept files in ${e(M).key ?? ""}`), F(Re, e(M).name);
        }), X("click", xe, () => t.onpick(e(M))), y(be, xe);
      };
      G(L, (be) => {
        e(M).depth === 0 ? be(j) : be(W, -1);
      });
    }
    var K = p(L, 2), ge = f(K), te = p(K, 2), se = f(te), ie = p(te, 2), me = f(ie);
    {
      var U = (be) => {
        var xe = Yb();
        D(() => {
          xe.disabled = o() || e(M).excluded, ce(xe, "aria-label", `Exclude ${e(M).name ?? ""}`), ce(xe, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), X("click", xe, () => t.onexclude(e(M))), y(be, xe);
      };
      G(me, (be) => {
        e(M).depth > 0 && be(U);
      });
    }
    var V = p(N, 2);
    {
      var Q = (be) => {
        var xe = Ub();
        let Re;
        D((Ge) => Re = Ht(xe, "", Re, Ge), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(be, xe);
      }, Z = (be) => {
        var xe = Wb();
        let Re;
        var Ge = f(xe);
        D(
          (ve, Ce, re) => {
            Re = Ht(xe, "", Re, ve), F(Ge, `${Ce ?? ""} files directly inside · ${re ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
            }),
            () => wt(e(M).here.paths),
            () => Pn(e(M).here.bytes)
          ]
        ), y(be, xe);
      };
      G(V, (be) => {
        e(M).expanded && e(M).failed ? be(Q) : e(M).expanded && e(M).here && e(M).here.paths > 0 && be(Z, 1);
      });
    }
    var we = p(V, 2);
    {
      var Pe = (be) => {
        var xe = Kb();
        let Re;
        D((Ge) => Re = Ht(xe, "", Re, Ge), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), y(be, xe);
      };
      G(we, (be) => {
        e(M).truncated && be(Pe);
      });
    }
    D(
      (be, xe, Re) => {
        B = Xe(N, 1, "row svelte-pucy57", null, B, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), E = Ht(R, "", E, be), F(ge, xe), F(se, Re);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, x) * 11}px` }),
        () => wt(e(M).paths),
        () => Pn(e(M).bytes)
      ]
    ), y(k, z);
  }), y(n, m), Ct();
}
It(["click"]);
var Jb = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), Zb = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Qb = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), $b = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), e_ = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), t_ = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), n_ = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), a_ = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function r_(n, t) {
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
        ["headerSide", "Sides", 0, (j) => Math.floor(j / 2), 1],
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
  let i = /* @__PURE__ */ ee(Ft(Rv())), c = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(Ft(ii())), h = /* @__PURE__ */ ee(Ft(window.innerWidth));
  const v = (j) => e(d) === "light" ? j.light : j.dark, g = (j) => j in br ? br : Ha, x = (j) => `rgba(${j.r}, ${j.g}, ${j.b}, ${j.a})`, m = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
  dn(() => {
    const j = localStorage.getItem(a);
    if (j)
      try {
        w(i, al(JSON.parse(j)), !0);
        return;
      } catch {
      }
    ai();
  });
  function b(j) {
    w(i, al({ ...e(i), ...j }), !0), localStorage.setItem(a, JSON.stringify(e(i))), w(u, !1);
  }
  function k(j) {
    w(i, al(j), !0), localStorage.setItem(a, JSON.stringify(e(i))), w(u, !1);
  }
  function M(j) {
    b({ [j]: g(j)[j] });
  }
  function z() {
    w(d, ci(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function N() {
    await navigator.clipboard.writeText(e(m)), w(u, !0);
  }
  var B = a_();
  let R;
  var E = f(B), O = p(f(E), 4), C = f(O), S = p(E, 2);
  {
    var L = (j) => {
      var W = n_();
      {
        const Ke = (Se, Ee = Bt, Je = Bt, qe = Bt) => {
          var tt = Jb();
          let it;
          D(() => {
            it = Xe(tt, 1, "undo svelte-1hh0fwb", null, it, { idle: !Je() }), ce(tt, "aria-label", `Reset ${Ee() ?? ""}`);
          }), X("click", tt, function(...xt) {
            qe()?.apply(this, xt);
          }), y(Se, tt);
        };
        var K = p(f(W), 2);
        kt(K, 17, () => r, ca, (Se, Ee) => {
          var Je = Qb(), qe = f(Je), tt = f(qe), it = p(qe, 2), xt = f(it), Ne = p(it, 2);
          kt(Ne, 17, () => e(Ee).rows, ca, (Ye, ue) => {
            var de = /* @__PURE__ */ q(() => kr(e(ue), 5));
            let Me = () => e(de)[0], Te = () => e(de)[1], ct = () => e(de)[2], ut = () => e(de)[3], Tt = () => e(de)[4];
            const $ = /* @__PURE__ */ q(() => e(i)[Me()] !== g(Me())[Me()]), ae = /* @__PURE__ */ q(() => typeof ut() == "function" ? ut()(e(h)) : ut());
            var Ae = Zb();
            let Le;
            var at = f(Ae), ft = f(at), Fe = p(at, 2), Y = p(Fe, 2), he = p(Y, 2);
            Ke(he, Te, () => e($), () => () => M(Me())), D(() => {
              Le = Xe(Ae, 1, "row svelte-1hh0fwb", null, Le, { moved: e($) }), F(ft, Te()), ce(Fe, "min", ct()), ce(Fe, "max", e(ae)), ce(Fe, "step", Tt()), ce(Fe, "aria-label", Te()), Ba(Fe, e(i)[Me()]), ce(Y, "min", ct()), ce(Y, "max", e(ae)), ce(Y, "step", Tt()), ce(Y, "aria-label", `${Te() ?? ""} value`), Ba(Y, e(i)[Me()]);
            }), X("input", Fe, (Ie) => b({ [Me()]: Number(Ie.currentTarget.value) })), X("input", Y, (Ie) => b({ [Me()]: Number(Ie.currentTarget.value) })), y(Ye, Ae);
          }), D(() => {
            F(tt, e(Ee).title), F(xt, e(Ee).note);
          }), y(Se, Je);
        });
        var ge = p(K, 2), te = f(ge), se = p(ge, 2), ie = f(se), me = p(se, 2);
        kt(me, 17, () => Av, ca, (Se, Ee) => {
          const Je = /* @__PURE__ */ q(() => v(e(Ee))), qe = /* @__PURE__ */ q(() => e(i)[e(Je)]), tt = /* @__PURE__ */ q(() => e(Ee).base[e(Je)]);
          var it = e_(), xt = f(it), Ne = f(xt), Ye = p(Ne), ue = f(Ye), de = p(xt, 2), Me = f(de), Te = p(de, 2);
          kt(Te, 17, () => o, ca, ($, ae) => {
            var Ae = /* @__PURE__ */ q(() => kr(e(ae), 3));
            let Le = () => e(Ae)[0], at = () => e(Ae)[1], ft = () => e(Ae)[2];
            const Fe = /* @__PURE__ */ q(() => e(qe)[Le()] !== e(tt)[Le()]);
            var Y = $b();
            let he;
            var Ie = f(Y), Ue = f(Ie), Ze = p(Ie, 2), He = p(Ze, 2), $e = p(He, 2);
            Ke($e, at, () => e(Fe), () => () => b({
              [e(Je)]: { ...e(qe), [Le()]: e(tt)[Le()] }
            })), D(() => {
              he = Xe(Y, 1, "row svelte-1hh0fwb", null, he, { moved: e(Fe) }), F(Ue, at()), ce(Ze, "max", ft()), ce(Ze, "step", ft() === 1 ? 0.01 : 1), ce(Ze, "aria-label", `${e(d) ?? ""} ${s[e(Ee).dark].title ?? ""} ${at() ?? ""}`), Ba(Ze, e(qe)[Le()]), ce(He, "max", ft()), ce(He, "step", ft() === 1 ? 0.01 : 1), ce(He, "aria-label", `${e(d) ?? ""} ${s[e(Ee).dark].title ?? ""} ${at() ?? ""} value`), Ba(He, e(qe)[Le()]);
            }), X("input", Ze, (mt) => b({
              [e(Je)]: {
                ...e(qe),
                [Le()]: Number(mt.currentTarget.value)
              }
            })), X("input", He, (mt) => b({
              [e(Je)]: {
                ...e(qe),
                [Le()]: Number(mt.currentTarget.value)
              }
            })), y($, Y);
          });
          var ct = p(Te, 2);
          let ut;
          var Tt = f(ct);
          D(
            ($, ae) => {
              F(Ne, `${s[e(Ee).dark].title ?? ""} `), F(ue, e(d)), F(Me, s[e(Ee).dark].note), ut = Ht(ct, "", ut, $), F(Tt, ae);
            },
            [
              () => ({ background: x(e(qe)) }),
              () => x(e(qe))
            ]
          ), y(Se, it);
        });
        var U = p(me, 2), V = p(f(U), 4);
        let st;
        var Q = f(V), Z = f(Q), we = p(Q, 2);
        Ke(we, () => "Blur at the edge", () => e(i).blurEdge !== br.blurEdge, () => () => M("blurEdge"));
        var Pe = p(U, 2), be = p(f(Pe), 4);
        kt(be, 21, () => l, ca, (Se, Ee) => {
          var Je = /* @__PURE__ */ q(() => kr(e(Ee), 2));
          let qe = () => e(Je)[0], tt = () => e(Je)[1];
          var it = t_(), xt = f(it), Ne = f(xt), Ye = p(xt);
          D(() => {
            F(Ne, qe()), F(Ye, ` — ${tt() ?? ""}`);
          }), y(Se, it);
        });
        var xe = p(Pe, 2), Re = p(f(xe), 4), Ge = f(Re), ve = p(Ge, 2), Ce = p(ve, 2), re = f(Ce), _e = p(Re, 2);
        D(() => {
          F(te, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), F(ie, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), st = Xe(V, 1, "row toggle svelte-1hh0fwb", null, st, { moved: e(i).blurEdge !== br.blurEdge }), ov(Z, e(i).blurEdge), F(re, e(u) ? "Copied" : "Copy"), Ba(_e, e(m));
        }), X("click", se, z), X("change", Z, (Se) => b({ blurEdge: Se.currentTarget.checked })), X("click", Ge, () => k(Ha)), X("click", ve, () => k(br)), X("click", Ce, N);
      }
      y(j, W);
    };
    G(S, (j) => {
      e(c) && j(L);
    });
  }
  D(() => {
    R = Xe(B, 1, "tuner svelte-1hh0fwb", null, R, { folded: !e(c) }), ce(O, "title", e(c) ? "Fold away" : "Open"), F(C, e(c) ? "–" : "+");
  }), Ou("innerWidth", (j) => w(h, j, !0)), X("click", O, () => w(c, !e(c))), y(n, B), Ct();
}
It(["click", "input", "change"]);
function bl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var s_ = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), o_ = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), l_ = /* @__PURE__ */ T('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), i_ = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), c_ = /* @__PURE__ */ T("<h2> </h2>"), u_ = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), d_ = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), f_ = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), v_ = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), h_ = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), g_ = /* @__PURE__ */ T("<!> <!> <!>", 1), p_ = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), m_ = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), b_ = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), __ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), w_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), y_ = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), k_ = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), x_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), S_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), M_ = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), E_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), T_ = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), A_ = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function R_(n, t) {
  Ot(t, !0);
  const a = location.pathname === "/tune", r = new wg("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? N1 : Gp);
  let o = /* @__PURE__ */ ee("grid"), l = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ee(Ft([])), u = /* @__PURE__ */ ee(null), d = /* @__PURE__ */ ee(null), h = /* @__PURE__ */ ee(Ft(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(null), x = /* @__PURE__ */ ee(null), m = /* @__PURE__ */ ee(null), b = /* @__PURE__ */ ee(null), k = /* @__PURE__ */ ee(!1), M = /* @__PURE__ */ ee(!1), z = /* @__PURE__ */ ee(!1), N = /* @__PURE__ */ ee(!1), B = /* @__PURE__ */ ee(Ft({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), R = /* @__PURE__ */ ee(null), E = /* @__PURE__ */ ee(null), O = /* @__PURE__ */ ee(null), C = /* @__PURE__ */ ee(0);
  function S() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let L = /* @__PURE__ */ ee(null), j = /* @__PURE__ */ ee(Ft(S())), W = /* @__PURE__ */ ee("newest");
  const K = /* @__PURE__ */ q(() => e(W) === "newest" || e(W) === "oldest");
  let ge = /* @__PURE__ */ ee(Ft(
    Hg()
    // how much each style counts in Best photos, remembered too
  ));
  const te = /* @__PURE__ */ q(() => e(L)?.mix?.sorts.includes(e(W)) ? e(L).mix.groups : null);
  let se = /* @__PURE__ */ ee(Ft(
    xv()
    // "above" their days, "beside" them, or "off"
  )), ie = /* @__PURE__ */ ee(Ft(kb())), me = /* @__PURE__ */ ee(Ft(
    wp()
    // how large the photographs are drawn, remembered too
  )), U = /* @__PURE__ */ ee(null), V = /* @__PURE__ */ ee(null), Q = /* @__PURE__ */ ee(null), Z = /* @__PURE__ */ ee(null), we = /* @__PURE__ */ ee(Ft({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Pe = /* @__PURE__ */ q(() => e(Q) ? e(Z) : e(V)), be = /* @__PURE__ */ q(() => e(Q) ? e(we) : e(B)), xe = /* @__PURE__ */ q(() => e(o) === "grid" && !e(Q) && e(B).total === null ? e(E) : null);
  let Re = /* @__PURE__ */ ee(null), Ge = /* @__PURE__ */ ee(!1), ve = /* @__PURE__ */ ee(Ft([])), Ce = /* @__PURE__ */ ee(null), re = null;
  const _e = /* @__PURE__ */ q(() => Wi[e(l)]), Ke = /* @__PURE__ */ q(() => e(_e).table !== !1), st = /* @__PURE__ */ q(() => e(Ke) || e(_e).tree === !0), Se = /* @__PURE__ */ q(() => e(_e).sheet !== !1 && (e(d) !== null || !e(st))), Ee = /* @__PURE__ */ q(() => ({
    sort: e(W),
    ...e(te) && { mix: Xi(Vi(e(ge), e(te))) },
    ...Object.fromEntries(Object.entries(e(j)).filter(([, P]) => P.length > 0))
  })), Je = /* @__PURE__ */ q(() => ({ ...e(Ee), ...ml(e(ie)) })), qe = /* @__PURE__ */ q(() => e(j).kind?.length ? { kind: e(j).kind } : {}), tt = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(Q)?.day, ...e(qe) })), it = /* @__PURE__ */ q(() => ({ ...e(tt), ...ml(e(ie)) })), xt = /* @__PURE__ */ q(() => e(ie).on ? "deck" : "plain"), Ne = /* @__PURE__ */ q(() => e(ve).map((P) => P.key)), Ye = /* @__PURE__ */ q(() => n0(e(ve))), ue = /* @__PURE__ */ q(() => id(e(ie)));
  Pt(() => {
    e(ue), fn(() => {
      w(ve, [], !0), e(
        O
        // it would bring back stacks that are gone
      )?.undo && w(O, null);
    });
  }), Pt(() => {
    e(Je), fn(() => {
      w(Ce, null);
    });
  });
  const de = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Me = /* @__PURE__ */ q(() => de(e(Ee))), Te = /* @__PURE__ */ q(() => de(e(Je))), ct = /* @__PURE__ */ q(() => e(_e).rule === !1 || e(h).size === 0 ? [] : e(c).filter((P) => e(h).has(P.key)).map((P) => e(_e).toRule(P, e(i))).filter((P) => P && Ku(e(g)?.rules ?? [], P) !== "exclude")), ut = /* @__PURE__ */ q(() => (e(g)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), Tt = gv();
  function $(P, le = null) {
    const { text: Oe, again: bt, soon: Rt } = nm(P, hn);
    if (hn && le && bt && e(o) === "grid" && !e(Q) && e(B).total === null) {
      const tn = String(P).includes("/api/") ? "Your photos did not load" : Oe;
      w(
        E,
        {
          text: tn,
          soon: Rt,
          retries: new Set(e(E)?.retries).add(le)
        },
        !0
      );
      return;
    }
    const en = new Set(e(R)?.retries);
    le && bt && en.add(le), w(R, { text: Oe, retries: en }, !0);
  }
  function ae() {
    const { retries: P } = e(R);
    w(R, null);
    for (const le of P) le();
  }
  function Ae() {
    for (const P of e(E).retries) P();
  }
  Pt(() => {
    if (!e(xe)?.soon) return;
    const P = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(P);
  });
  async function Le(P, le = null) {
    try {
      return e(R)?.retries.size || w(R, null), await P();
    } catch (Oe) {
      return $(Oe, le), null;
    }
  }
  function at(P, { undo: le = null } = {}) {
    w(O, { text: P, undo: le }, !0);
  }
  const ft = () => e(Pe)?.refresh();
  async function Fe(P) {
    const le = await P;
    return e(R)?.retries.has(ft) && w(R, null), le;
  }
  function Y({ error: P, ...le }) {
    return P && $(P, ft), le;
  }
  const he = Lu(
    () => {
      w(M, !0), Le(async () => {
        const P = e(d), le = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Oe, value: bt } = await Tt(() => Kt.counts(P, le));
        Oe || (w(g, bt, !0), w(x, P, !0));
      }).finally(() => {
        w(M, !1);
      });
    },
    220
  );
  async function Ie() {
    w(m, "loading");
    const P = await Le(() => Kt.files());
    w(m, P, !0), w(k, !1), w(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ue(P = !1) {
    if (e(o) !== "triage" || !e(Ke)) {
      w(c, [], !0);
      return;
    }
    w(N, !0);
    const le = e(_e).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (le.live = "1");
    const Oe = await Le(() => Kt.screen(e(_e).name, le));
    w(c, Oe?.rows ?? [], !0), w(N, !1);
  }
  let Ze = !1;
  Pt(() => {
    e(l), e(o), fn(() => {
      w(u, null), w(d, null), w(i, null), nt(), e(o) === "triage" && (Ue(), he.now(), Ze || (Ze = !0, Ie()));
    });
  }), Pt(() => {
    e(i), fn(() => {
      e(o) === "triage" && (nt(), Ue());
    });
  });
  async function He() {
    await Le(
      async () => {
        w(L, await Kt.facets(), !0);
      },
      He
    );
  }
  dn(He), Pt(() => {
    if (!e(L)) return;
    const P = e(L).stacking?.levels ?? [];
    fn(() => {
      const le = xb(e(ie), P);
      le !== e(ie) && w(ie, Cc(le), !0);
    });
  });
  function $e(P, le) {
    w(j, { ...e(j), [P]: le }, !0);
  }
  function mt(P) {
    if (e(_e).sheet !== !1) {
      if (e(_e).drill && !e(i)) {
        w(u, P.key, !0), w(
          d,
          {
            ...e(_e).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(i, P.key, !0), he();
        return;
      }
      w(u, P.key, !0), w(
        d,
        {
          ...e(_e).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), he();
    }
  }
  function ze(P, le, Oe) {
    const bt = new Set(e(h)), Rt = !bt.has(P.key), en = Oe && e(v) !== null ? e(c).findIndex((Vt) => Vt.key === e(v)) : -1, [tn, Xt] = en < 0 ? [le, le] : en < le ? [en, le] : [le, en];
    for (let Vt = tn; Vt <= Xt; Vt++)
      Rt ? bt.add(e(c)[Vt].key) : bt.delete(e(c)[Vt].key);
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
    ), he();
  }
  function oe(P = !1) {
    w(d, null), w(u, null), P && w(i, null), he.now();
  }
  async function pe() {
    w(
      k,
      !0
      // the distinct-content number now says so on its face
    ), iu(C), await Ue(), he.now();
  }
  async function We() {
    if (!e(d)) return;
    w(z, !0);
    const P = e(d).at === "end" ? void 0 : 0, le = await Le(() => Kt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      },
      P
    ));
    w(z, !1), le && (w(d, null), w(u, null), await pe());
  }
  async function Ve() {
    const P = e(ct);
    if (!P.length) {
      nt();
      return;
    }
    w(z, !0);
    for (const le of P)
      if (!await Le(() => Kt.addRule({
        column: le.column,
        op: le.op,
        value: le.value,
        decision: "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      }))) break;
    w(z, !1), nt(), w(d, null), w(u, null), await pe();
  }
  async function ot(P) {
    if (!P || ui(e(ut), P)) return;
    w(z, !0);
    const le = await Le(() => Kt.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(_e).id} ${e(_e).title}`
    }));
    w(z, !1), le && await pe();
  }
  const vt = (P) => ot(Wu(P.p ?? "")), St = (P) => ot(P.key);
  async function Mt(P) {
    w(z, !0), await Le(() => Kt.deleteRule(P.id)), w(z, !1), await pe();
  }
  async function pt(P, le) {
    w(z, !0), await Le(() => Kt.moveRule(P.id, le)), w(z, !1), await pe();
  }
  async function dt() {
    await Le(async () => {
      w(L, await Kt.facets(), !0);
    });
  }
  async function _t(P, le) {
    const Oe = await Le(() => Kt.override(P.s, le));
    return Oe ? (w(k, !0), he(), Oe.decision) : P.o ?? null;
  }
  let ht = /* @__PURE__ */ ee(null);
  const gt = 15e3;
  let qt = !1;
  const Dt = hn && r.current && Q1() ? $1({
    onState: (P) => w(ht, P, !0),
    onSaid: ke,
    views: Zt
  }) : null;
  function Zt() {
    const P = ml(e(ie)), le = (Oe) => ({
      sort: Oe,
      ...e(L)?.mix?.sorts.includes(Oe) && { mix: Xi(Vi(e(ge), e(L).mix.groups)) }
    });
    return [
      () => Pl("/api/facets"),
      ...[
        { ...le("newest"), ...P },
        { ...le("oldest"), ...P },
        { ...le("best"), ...P },
        ...e(ie).on ? [le("newest")] : []
      ].map((Oe) => (bt) => Pl("/api/photos", Wt(Oe, bt)))
    ];
  }
  function ke({ signedOut: P, released: le, changed: Oe }) {
    P ? location.replace("/login") : le && performance.now() < gt && !e(U) && !e(Re) && !e(Ge) && !e(Q) && !window.scrollY ? location.reload() : Oe && (qt = !0, De());
  }
  async function De() {
    !qt || e(U) || (qt = !1, e(Q) && e(V)?.refresh(), e(Pe)?.refresh(), w(L, await Kt.facets().catch(() => null) ?? e(L), !0));
  }
  Pt(() => {
    e(U) || fn(De);
  });
  let et = !1;
  Pt(() => {
    et || !Dt || !e(L) || e(B).total === null || (et = !0, Dt.start().catch(() => {
    }));
  });
  function At() {
    return Dt?.halt(), Le(Kt.signOut);
  }
  const Wt = (P, le) => ({ limit: le ? 1e3 : 200, ...P, ...le || {} });
  async function Yt(P) {
    if (e(o) !== "grid") return Kt.page(e(d), P);
    const le = e(Te), Oe = await Fe(Kt.photos(Wt(e(Je), P)));
    return e(ve).length && le === e(Te) && w(ve, e0(e(ve), Oe.photos.map(Fr)), !0), Oe;
  }
  const rn = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function zn(P, le, Oe, bt = !1) {
    if (e(o) === "grid") {
      if (e(Ge) && !e(Q)) {
        if (bt && e(Ce) !== null) {
          const Rt = e(V)?.itemsBetween(e(Ce), Oe) ?? [];
          w(ve, fl(e(ve), Rt.map(Fr), !ga(P)), !0);
        } else
          w(ve, cc(e(ve), Fr(P)), !0);
        w(Ce, Oe, !0);
        return;
      }
      Gn(P, le, Oe);
      return;
    }
    Le(() => Kt.revealOrigin(P.id));
  }
  function Gn(P, le, Oe) {
    w(
      U,
      {
        name: P.k ?? null,
        frames: rn(P),
        cover: P.id,
        origin: le && mb(le),
        prints: le ? bb(le) : /* @__PURE__ */ new Map(),
        at: Oe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const ga = (P) => e(ve).some((le) => le.key === Lo(P));
  function Ra(P, le) {
    re = {
      from: e(ve),
      adding: P === null || !ga(P)
    }, le !== null && w(Ce, le, !0);
  }
  function En(P) {
    w(ve, fl(re.from, P.map(Fr), re.adding), !0);
  }
  function $t() {
    re = null;
  }
  function In() {
    w(ve, [], !0), w(Ce, null);
  }
  function ra() {
    const P = e(ve);
    In(), !(P.length < 2) && at("Selection cleared", {
      undo: () => {
        w(Ge, !0), w(ve, P, !0);
      }
    });
  }
  function Ja(P, le) {
    w(Ge, !0), w(ve, cc(e(ve), Fr(P)), !0), w(Ce, le, !0);
  }
  async function je(P, le = !1) {
    const Oe = e(Te), { from: bt, items: Rt } = await e(V)?.dayAround(P) ?? { from: P, items: [] };
    !Rt.length || Oe !== e(Te) || (w(Ge, !0), w(ve, fl(e(ve), Rt.map(Fr), le || !Rt.every(ga)), !0), w(Ce, bt, !0));
  }
  function Pa(P, le) {
    e(Ge) ? je(le) : P && er({ day: P }, le);
  }
  const pa = /* @__PURE__ */ q(() => e(U) !== null && bl(e(U).at, -1, e(be).count, e(be).exhausted) !== null), sa = /* @__PURE__ */ q(() => e(U) !== null && bl(e(U).at, 1, e(be).count, e(be).exhausted) !== null), za = 120;
  let Oa = !1, ls = 0;
  async function Go(P, le = !1) {
    const Oe = performance.now();
    if (!e(U) || Oa || le && Oe - ls < za) return;
    const bt = bl(e(U).at, P, e(be).count, e(be).exhausted);
    if (bt !== null) {
      ls = Oe, Oa = !0;
      try {
        const Rt = await e(Pe)?.walkTo(bt);
        if (!Rt || !e(U)) return;
        Gn(Rt.item, Rt.tile, bt), e(U).still = !0;
      } finally {
        Oa = !1;
      }
    }
  }
  Pt(() => {
    const P = e(U)?.at;
    if (P === void 0 || hn && !e(U).still) return;
    const le = setTimeout(
      () => {
        for (const Oe of [P + 1, P - 1]) {
          const bt = Oe >= 0 && Oe < e(be).count ? e(Pe)?.tileAt(Oe)?.item : null;
          bt && !(hn && bt.m) && (new Image().src = To(bt.s));
        }
      },
      200
    );
    return () => clearTimeout(le);
  });
  async function Pr() {
    const P = e(U)?.at ?? null;
    w(U, null), await ir(), P !== null && e(Pe)?.focusTile(P);
  }
  function Ks(P) {
    Le(() => Kt.revealPhoto(P.id));
  }
  let Za = /* @__PURE__ */ ee(!1);
  const is = (P) => Gs(() => Kt.fixStack(P));
  async function Gs(P) {
    if (e(Za)) return !1;
    w(Za, !0);
    try {
      return await Le(async () => (await P(), !0)) ? (e(
        Q
        // hidden, so it waits until it is shown
      ) && e(V)?.refresh(), await e(Pe)?.refresh(), !0) : !1;
    } finally {
      w(Za, !1);
    }
  }
  async function Vo(P, le) {
    const { frames: Oe, cover: bt, taken: Rt } = e(U), en = P === "cover" ? lm(Oe, le) : P === "remove" ? im(le) : cm(Oe, Rt);
    if (!await is(en)) return;
    at(P === "reset" && Oe.length === 1 ? "Put back in its stack" : Xs[P]);
    const tn = P === "remove" ? Oe.filter((Vt) => Vt.id !== le.id) : Oe, Xt = P === "cover" ? le : tn.find((Vt) => Vt.id === bt) ?? tn[0];
    await Vs(Xt) && (e(U).taken = P === "remove" ? [...Rt, le.s] : P === "reset" ? [] : Rt);
  }
  async function Vs(P) {
    if (!e(U)) return !1;
    const le = P ? await e(Pe)?.indexOf(P.id) ?? -1 : -1;
    if (!e(U)) return !1;
    if (le < 0)
      return w(U, null), !1;
    const { item: Oe, tile: bt } = e(Pe).tileAt(le);
    return Gn(Oe, bt, le), e(U).still = !0, !0;
  }
  const Xs = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Js = "out", oa = /* @__PURE__ */ q(() => e(j).kind?.includes(Js) ?? !1);
  async function zr(P, le) {
    if (!await Gs(() => Kt.takeOut(P, le))) return !1;
    at(`${wt(P.length)} ${P.length === 1 ? "photo" : "photos"} ${le ? "taken out" : "put back"}`, { undo: () => zr(P, !le) }), await He();
    const Oe = e(L)?.dimensions.find((bt) => bt.name === "kind")?.options ?? [];
    return e(oa) && !Oe.some((bt) => bt.value === Js) && $e("kind", []), !0;
  }
  async function ur() {
    await zr(e(ve).flatMap((P) => P.shas), !e(oa)) && In();
  }
  async function Xo(P) {
    const { frames: le, cover: Oe } = e(U);
    if (!await zr([P.s], !e(oa))) return;
    const bt = le.filter((Rt) => Rt.id !== P.id);
    await Vs(bt.find((Rt) => Rt.id === Oe) ?? bt[0]);
  }
  async function Zs() {
    const [P] = e(ve)[0].ids, { photos: le } = e(Ye);
    if (!await is(om(e(ve)))) return;
    In(), at(`Stacked ${wt(le)} photos`);
    const Oe = await e(V)?.indexOf(P) ?? -1;
    Oe >= 0 && e(V).flash(Oe);
  }
  function cs(P, le, Oe, bt, Rt) {
    w(Re, { item: P, tile: le, at: Oe, x: bt, y: Rt }, !0);
  }
  function Qt() {
    const P = e(Re)?.at ?? null;
    w(Re, null), P !== null && e(Pe)?.focusTile(P);
  }
  function Qa({ item: P, tile: le, at: Oe }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => Gn(P, le, Oe)
      },
      ...e(Q) ? [] : [
        {
          label: "Same day",
          run: () => er({ photo: P.id }, Oe)
        }
      ],
      ...hn ? [] : [{ label: "Show in folder", run: () => Ks(P) }],
      ...e(Q) ? [] : [
        {
          label: ga(P) ? "Deselect" : "Select",
          run: () => Ja(P, Oe)
        }
      ],
      ...e(Ge) && !e(Q) && e(K) && e(se) !== "off" ? [{ label: "Select whole day", run: () => je(Oe, !0) }] : []
    ];
  }
  const Yn = (P) => Kt.day({ photo: P, ...e(qe) }).catch(() => null), $a = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function dr(P, le) {
    const Oe = await Le(() => Kt.day({ ...P, ...e(qe) }), le);
    return Oe && !Oe.day && at("That photo has no date, so it is not in any day"), Oe?.day ? Oe : null;
  }
  let Or = null;
  async function er(P, le) {
    const Oe = await dr(P, () => er(P, le));
    if (!Oe || e(Q)) return;
    const bt = P.photo ?? null;
    w(U, null), Or = le, e(
      V
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: bt, entered: !0 }, "", $a(Oe.day)), w(Q, { ...Oe, photo: bt }, !0);
  }
  async function us(P) {
    const le = await dr({ day: P }, () => us(P));
    !le || !e(Q) || (history.replaceState({ ...history.state, photo: null }, "", $a(le.day)), w(Q, { ...le, photo: null }, !0));
  }
  function fr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", $a(null)), Ca();
  }
  async function Ca() {
    w(U, null), w(Re, null), e(Q) && (w(Q, null), await ir(), Or !== null && e(V)?.flash(Or), Or = null);
  }
  async function Cr() {
    const P = new URLSearchParams(location.search).get("day"), le = P ? await dr({ day: P }, Cr) : null;
    if (!le) {
      Ca();
      return;
    }
    w(U, null), w(Re, null), w(Q, { ...le, photo: history.state?.photo ?? null }, !0);
  }
  dn(Cr), Pt(() => {
    const P = e(Q)?.photo, le = e(Z);
    !P || !le || fn(async () => {
      const Oe = await le.indexOf(P);
      Oe < 0 || e(Q)?.photo !== P || (await le.walkTo(Oe), le.flash(Oe));
    });
  });
  const Qs = (P) => Fe(Kt.photos({ limit: 500, ...e(it), ...P || {} }));
  async function ds() {
    const { photos: P } = e(Ye);
    try {
      await navigator.clipboard.writeText(r0(
        {
          stacking: e(ie),
          sort: e(W),
          filters: e(j)
        },
        e(ve)
      )), at(`Copied the ${P === 1 ? "id" : "ids"} of ${wt(P)} ${P === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        R,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Jo(P) {
    P.key !== "Escape" || e(o) !== "grid" || e(U) || e(Re) || document.querySelector(".popover") || (e(Q) ? fr() : e(ve).length ? ra() : w(Ge, !1));
  }
  Pt(() => {
    document.title = e(Q) ? `${Ua(e(Q).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var vr = A_();
  zt("popstate", sn, Cr), zt("keydown", sn, Jo, !0);
  var fs = Qe(vr);
  {
    var $s = (P) => {
      var le = l_(), Oe = f(le);
      {
        var bt = (tn) => {
          var Xt = s_();
          y(tn, Xt);
        }, Rt = (tn) => {
          var Xt = o_(), Vt = Qe(Xt), Jt = f(Vt), ma = p(Vt, 2);
          D(() => F(Jt, e(xe).text)), X("click", ma, Ae), y(tn, Xt);
        };
        G(Oe, (tn) => {
          e(xe).soon ? tn(bt) : tn(Rt, -1);
        });
      }
      var en = p(Oe, 2);
      X("click", en, At), y(P, le);
    }, vs = (P) => {
      var le = Bn(), Oe = Qe(le);
      {
        let bt = /* @__PURE__ */ q(() => e(K) ? e(se) : null), Rt = /* @__PURE__ */ q(() => !hn && e(ie).on && e(ve).length > 1 ? Zs : null), en = /* @__PURE__ */ q(() => Li ? ur : null), tn = /* @__PURE__ */ q(() => hn ? At : null);
        Vf(Oe, () => e(s), (Xt, Vt) => {
          Vt(Xt, {
            get facets() {
              return e(L);
            },
            get filters() {
              return e(j);
            },
            get sort() {
              return e(W);
            },
            get dates() {
              return e(bt);
            },
            get stacking() {
              return e(ie);
            },
            get total() {
              return e(be).total;
            },
            get tiles() {
              return e(be).tiles;
            },
            get stacked() {
              return e(be).stacked;
            },
            get loading() {
              return e(be).loading;
            },
            get day() {
              return e(Q);
            },
            onday: us,
            onleaveday: fr,
            get selecting() {
              return e(Ge);
            },
            get selectedTally() {
              return e(Ye);
            },
            onfilter: $e,
            onsort: (Jt) => w(W, Jt, !0),
            get mixes() {
              return e(te);
            },
            get mix() {
              return e(ge);
            },
            onmix: (Jt) => w(ge, qg(Jt), !0),
            ondates: (Jt) => w(se, Sv(Jt), !0),
            onstack: (Jt) => w(ie, Cc(Jt), !0),
            get size() {
              return e(me);
            },
            onzoom: (Jt) => w(me, yp(Jt), !0),
            onclear: () => w(j, {}, !0),
            onselecting: (Jt) => {
              w(Ge, Jt, !0), Jt || ra();
            },
            oncopy: ds,
            get onstackthese() {
              return e(Rt);
            },
            get ontakeout() {
              return e(en);
            },
            get seeingOut() {
              return e(oa);
            },
            get fixing() {
              return e(Za);
            },
            ondeselect: ra,
            ontriage: () => w(o, "triage"),
            get onsignout() {
              return e(tn);
            },
            get keeping() {
              return e(ht);
            },
            onkeep: (Jt) => Dt.keep(Jt),
            onlookkeep: () => Dt.look()
          });
        });
      }
      y(P, le);
    };
    G(fs, (P) => {
      e(xe) ? P($s) : e(o) === "grid" && P(vs, 1);
    });
  }
  var hs = p(fs, 2);
  {
    var eo = (P) => {
      r_(P, {});
    };
    G(hs, (P) => {
      a && P(eo);
    });
  }
  var gs = p(hs, 2);
  let ps;
  var ms = f(gs);
  {
    var _ = (P) => {
      var le = p_(), Oe = f(le), bt = p(Oe, 4);
      kt(bt, 21, () => Wi, ca, (on, kn, _a) => {
        var nn = i_();
        let Fn;
        var la = f(nn), La = f(la), xn = p(la, 1, !0);
        D(() => {
          Fn = Xe(nn, 1, "nav svelte-1n46o8q", null, Fn, { on: _a === e(l) }), ce(nn, "aria-current", _a === e(l) ? "page" : void 0), F(La, e(kn).id), F(xn, e(kn).title);
        }), X("click", nn, () => w(l, _a, !0)), y(on, nn);
      });
      var Rt = p(bt, 2);
      {
        var en = (on) => {
          var kn = c_(), _a = f(kn);
          D(() => F(_a, e(_e).picker)), y(on, kn);
        };
        G(Rt, (on) => {
          e(_e).picker && on(en);
        });
      }
      var tn = p(Rt, 2);
      {
        var Xt = (on) => {
          var kn = g_(), _a = Qe(kn);
          {
            var nn = (xn) => {
              var On = v_(), Cn = f(On);
              {
                var ia = (ya) => {
                  var ka = u_(), Ln = Qe(ka), xa = /* @__PURE__ */ q(() => oe.bind(null, !0)), _s = p(Ln, 2), ws = f(_s);
                  D(() => F(ws, `in ${e(i) ?? ""}`)), X("click", Ln, function(...ys) {
                    e(xa)?.apply(this, ys);
                  }), y(ya, ka);
                }, wa = (ya) => {
                  var ka = f_(), Ln = Qe(ka), xa = f(Ln), _s = p(Ln, 2);
                  {
                    var ws = (ys) => {
                      var pd = d_();
                      y(ys, pd);
                    };
                    G(_s, (ys) => {
                      e(c)[0]?.scope === "whole inventory" && ys(ws);
                    });
                  }
                  D(() => F(xa, e(_e).relive)), X("click", Ln, () => Ue(!0)), y(ya, ka);
                };
                G(Cn, (ya) => {
                  e(_e).drill && e(i) ? ya(ia) : ya(wa, -1);
                });
              }
              y(xn, On);
            };
            G(_a, (xn) => {
              (e(_e).drill && e(i) || e(_e).relive) && xn(nn);
            });
          }
          var Fn = p(_a, 2);
          {
            var la = (xn) => {
              var On = h_();
              y(xn, On);
            };
            G(Fn, (xn) => {
              e(N) && xn(la);
            });
          }
          var La = p(Fn, 2);
          {
            let xn = /* @__PURE__ */ q(() => e(g)?.rules ?? []);
            Cb(La, {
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
                return e(h);
              },
              get rules() {
                return e(xn);
              },
              get picked() {
                return e(u);
              },
              onpick: mt,
              oncheck: ze
            });
          }
          y(on, kn);
        };
        G(tn, (on) => {
          e(Ke) && on(Xt);
        });
      }
      var Vt = p(tn, 2);
      {
        var Jt = (on) => {
          Xb(on, {
            get root() {
              return ts;
            },
            get version() {
              return e(C);
            },
            get excludedDirs() {
              return e(ut);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(z);
            },
            onload: (kn) => Le(() => Kt.tree(kn)),
            onpick: mt,
            onexclude: St
          });
        };
        G(Vt, (on) => {
          e(_e).tree && on(Jt);
        });
      }
      var ma = p(Vt, 2);
      {
        let on = /* @__PURE__ */ q(() => e(g)?.rules ?? []), kn = /* @__PURE__ */ q(() => e(g)?.unmatched ?? null);
        $m(ma, {
          get rules() {
            return e(on);
          },
          get unmatched() {
            return e(kn);
          },
          get busy() {
            return e(z);
          },
          ondelete: Mt,
          onmove: pt
        });
      }
      var ba = p(ma, 2);
      Um(ba, { oncomplete: dt }), X("click", Oe, () => w(o, "grid")), y(P, le);
    };
    G(ms, (P) => {
      e(o) === "triage" && P(_);
    });
  }
  var A = p(ms, 2), I = f(A);
  {
    var H = (P) => {
      var le = k_(), Oe = Qe(le), bt = f(Oe), Rt = p(Oe, 2), en = f(Rt), tn = p(Rt, 2);
      Mg(tn, {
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
          return e(k);
        },
        get busy() {
          return e(M);
        },
        onfiles: Ie
      });
      var Xt = p(tn, 2);
      {
        var Vt = (nn) => {
          Cm(nn, {});
        };
        G(Xt, (nn) => {
          e(_e).name === "dimensions" && nn(Vt);
        });
      }
      var Jt = p(Xt, 2);
      {
        var ma = (nn) => {
          var Fn = m_(), la = f(Fn), La = f(la), xn = p(la, 2), On = f(xn);
          {
            var Cn = (Ln) => {
              var xa = an("Already excluded.");
              y(Ln, xa);
            }, ia = (Ln) => {
              var xa = an();
              D(
                (_s, ws) => F(xa, `Saves ${_s ?? ""} exclude ${e(ct).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${ws ?? ""}`),
                [
                  () => wt(e(ct).length),
                  () => e(ct).length < e(h).size ? ` ${wt(e(h).size - e(ct).length)} already excluded.` : ""
                ]
              ), y(Ln, xa);
            };
            G(On, (Ln) => {
              e(ct).length ? Ln(ia, -1) : Ln(Cn);
            });
          }
          var wa = p(xn, 2), ya = f(wa), ka = p(wa, 2);
          D(
            (Ln, xa) => {
              F(La, `${Ln ?? ""} ticked`), wa.disabled = e(z) || !e(ct).length, F(ya, xa), ka.disabled = e(z);
            },
            [
              () => wt(e(h).size),
              () => e(z) ? "Saving…" : `Exclude ${wt(e(ct).length)}`
            ]
          ), X("click", wa, Ve), X("click", ka, nt), y(nn, Fn);
        };
        G(Jt, (nn) => {
          e(h).size && nn(ma);
        });
      }
      var ba = p(Jt, 2);
      {
        let nn = /* @__PURE__ */ q(() => e(x) === e(d) ? e(g) : null);
        Vm(ba, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(_e);
          },
          get saving() {
            return e(z);
          },
          get counts() {
            return e(nn);
          },
          get busy() {
            return e(M);
          },
          onedit: yt,
          onconfirm: We,
          onclear: oe
        });
      }
      var on = p(ba, 2);
      {
        var kn = (nn) => {
          var Fn = b_(), la = f(Fn), La = f(la);
          {
            var xn = (Cn) => {
              var ia = an("No kept files match.");
              y(Cn, ia);
            }, On = (Cn) => {
              var ia = an();
              D((wa) => F(ia, `${wa ?? ""} files${e(B).loading ? " · loading…" : ""}`), [() => wt(e(B).total ?? e(B).count)]), y(Cn, ia);
            };
            G(La, (Cn) => {
              e(B).exhausted && !e(B).count ? Cn(xn) : Cn(On, -1);
            });
          }
          y(nn, Fn);
        }, _a = (nn) => {
          var Fn = y_(), la = f(Fn);
          {
            var La = (On) => {
              var Cn = __();
              y(On, Cn);
            }, xn = (On) => {
              var Cn = w_(), ia = Qe(Cn), wa = f(ia), ya = p(ia, 2), ka = f(ya);
              D(() => {
                F(wa, `${e(_e).prompt ?? ""} on the left`), F(ka, `Its files appear here${e(_e).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(On, Cn);
            };
            G(la, (On) => {
              e(_e).sheet === !1 ? On(La) : On(xn, -1);
            });
          }
          y(nn, Fn);
        };
        G(on, (nn) => {
          e(Se) ? nn(kn) : nn(_a, -1);
        });
      }
      D(() => {
        F(bt, e(_e).title), F(en, e(_e).blurb);
      }), y(P, le);
    };
    G(I, (P) => {
      e(o) === "triage" && P(H);
    });
  }
  var J = p(I, 2);
  {
    var fe = (P) => {
      var le = Bn(), Oe = Qe(le);
      Is(Oe, () => e(o), (bt) => {
        {
          let Rt = /* @__PURE__ */ q(() => e(o) === "grid" ? e(ue) : ""), en = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), tn = /* @__PURE__ */ q(() => e(o) === "triage"), Xt = /* @__PURE__ */ q(() => e(o) === "grid" && e(Ge)), Vt = /* @__PURE__ */ q(() => e(o) === "grid" ? e(xt) : "plain"), Jt = /* @__PURE__ */ q(() => e(o) === "grid" ? e(me) : void 0), ma = /* @__PURE__ */ q(() => !e(Q)), ba = /* @__PURE__ */ q(() => e(o) === "grid" && e(K) ? e(W) : null), on = /* @__PURE__ */ q(() => e(o) === "grid" ? cs : null);
          Rn(
            zc(bt, {
              get key() {
                return e(Me);
              },
              get grouped() {
                return e(Rt);
              },
              fetchPage: Yt,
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
                return e(Xt);
              },
              get selectedKeys() {
                return e(Ne);
              },
              get look() {
                return e(Vt);
              },
              get tall() {
                return e(Jt);
              },
              get active() {
                return e(ma);
              },
              get dated() {
                return e(ba);
              },
              get dates() {
                return e(se);
              },
              onDay: Pa,
              get onMenu() {
                return e(on);
              },
              onActivate: zn,
              onOverride: _t,
              onExcludeFolder: vt,
              onSweepStart: Ra,
              onSweepMove: En,
              onSweepEnd: $t,
              onState: (kn) => w(B, { ...e(B), ...Y(kn) }, !0)
            }),
            (kn) => w(V, kn, !0),
            () => e(V)
          );
        }
      }), y(P, le);
    };
    G(J, (P) => {
      (e(Se) || e(o) === "grid") && P(fe);
    });
  }
  var ye = p(J, 2);
  {
    var Be = (P) => {
      var le = T_(), Oe = f(le);
      {
        var bt = (Xt) => {
          var Vt = x_(), Jt = p(Qe(Vt), 2);
          X("click", Jt, fr), y(Xt, Vt);
        }, Rt = (Xt) => {
          var Vt = S_(), Jt = p(Qe(Vt), 2);
          X("click", Jt, () => w(j, {}, !0)), y(Xt, Vt);
        }, en = /* @__PURE__ */ q(() => Object.values(e(j)).some((Xt) => Xt.length)), tn = (Xt) => {
          var Vt = E_(), Jt = p(Qe(Vt), 2);
          {
            var ma = (ba) => {
              var on = M_();
              X("click", on, () => location.assign("/add")), y(ba, on);
            };
            G(Jt, (ba) => {
              hn || ba(ma);
            });
          }
          y(Xt, Vt);
        };
        G(Oe, (Xt) => {
          e(Q) ? Xt(bt) : e(en) ? Xt(Rt, 1) : Xt(tn, -1);
        });
      }
      y(P, le);
    };
    G(ye, (P) => {
      e(o) === "grid" && e(be).total === 0 && !e(be).loading && P(Be);
    });
  }
  var lt = p(ye, 2);
  {
    var rt = (P) => {
      {
        let le = /* @__PURE__ */ q(() => JSON.stringify(e(tt)));
        Rn(
          zc(P, {
            get key() {
              return e(le);
            },
            get grouped() {
              return e(ue);
            },
            fetchPage: Qs,
            get look() {
              return e(xt);
            },
            get tall() {
              return e(me);
            },
            onMenu: cs,
            onActivate: zn,
            onState: (Oe) => w(we, { ...e(we), ...Y(Oe) }, !0)
          }),
          (Oe) => w(Z, Oe, !0),
          () => e(Z)
        );
      }
    };
    G(lt, (P) => {
      e(Q) && P(rt);
    });
  }
  var Et = p(gs, 2);
  {
    var Gt = (P) => {
      {
        let le = /* @__PURE__ */ q(() => hn ? null : e(U).name), Oe = /* @__PURE__ */ q(() => e(Q) ? null : (en) => er({ photo: en }, e(U).at)), bt = /* @__PURE__ */ q(() => hn ? null : Ks), Rt = /* @__PURE__ */ q(() => Li ? Xo : null);
        Am(P, {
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
            return e(le);
          },
          get still() {
            return e(U).still;
          },
          get fixing() {
            return e(Za);
          },
          onfix: Vo,
          caption: Yn,
          get onsameday() {
            return e(Oe);
          },
          get back() {
            return e(pa);
          },
          get forward() {
            return e(sa);
          },
          onstep: Go,
          get onreveal() {
            return e(bt);
          },
          get ontakeout() {
            return e(Rt);
          },
          get seeingOut() {
            return e(oa);
          },
          onclose: Pr
        });
      }
    };
    G(Et, (P) => {
      e(U) && P(Gt);
    });
  }
  var Dn = p(Et, 2);
  {
    var Vn = (P) => {
      {
        let le = /* @__PURE__ */ q(() => Qa(e(Re)));
        oi(P, {
          get x() {
            return e(Re).x;
          },
          get y() {
            return e(Re).y;
          },
          get items() {
            return e(le);
          },
          onclose: Qt
        });
      }
    };
    G(Dn, (P) => {
      e(Re) && P(Vn);
    });
  }
  var Ut = p(Dn, 2);
  let yn;
  var bs = f(Ut);
  {
    var to = (P) => {
      {
        let le = /* @__PURE__ */ q(() => e(R)?.text), Oe = /* @__PURE__ */ q(() => e(R)?.retries.size ? { label: "Try again", run: ae } : null);
        Lc(P, {
          error: !0,
          get text() {
            return e(le);
          },
          get action() {
            return e(Oe);
          },
          onclose: () => w(R, null)
        });
      }
    };
    G(bs, (P) => {
      e(R) && P(to);
    });
  }
  var hd = p(bs, 2);
  {
    var gd = (P) => {
      var le = Bn(), Oe = Qe(le);
      Is(Oe, () => e(O), (bt) => {
        {
          let Rt = /* @__PURE__ */ q(() => e(O)?.text), en = /* @__PURE__ */ q(() => e(O)?.undo ? { label: "Undo", run: e(O).undo } : null);
          Lc(bt, {
            get text() {
              return e(Rt);
            },
            get action() {
              return e(en);
            },
            onclose: () => w(O, null)
          });
        }
      }), y(P, le);
    };
    G(hd, (P) => {
      e(O) && P(gd);
    });
  }
  D(() => {
    ps = Xe(gs, 1, "shell", null, ps, { bare: e(o) === "grid" }), yn = Xe(Ut, 1, "status", null, yn, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(U) || e(Ge) && !e(Q))
    });
  }), y(n, vr), Ct();
}
It(["click"]);
const uo = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Nc(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function P_(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Ic({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function z_(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const O_ = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Dc = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var C_ = /* @__PURE__ */ T('<span class="svelte-g686va"> </span>'), L_ = /* @__PURE__ */ T('<button class="svelte-g686va"> <!></button>'), N_ = /* @__PURE__ */ T('<button class="svelte-g686va">Select</button>'), I_ = /* @__PURE__ */ T('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), D_ = /* @__PURE__ */ T('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), F_ = /* @__PURE__ */ T('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), j_ = /* @__PURE__ */ T('<p class="failed svelte-g686va" role="alert"> </p>'), B_ = /* @__PURE__ */ T('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), H_ = /* @__PURE__ */ T('<span class="told svelte-g686va">Hidden from Claude</span>'), q_ = /* @__PURE__ */ T('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Y_ = /* @__PURE__ */ T('<span class="none svelte-g686va"> </span>'), U_ = /* @__PURE__ */ T('<span class="badge svelte-g686va"> </span>'), W_ = /* @__PURE__ */ T("<button><!> <!></button>"), K_ = /* @__PURE__ */ T('<p class="svelte-g686va">Loading…</p>'), G_ = /* @__PURE__ */ T('<p class="svelte-g686va"> </p>'), V_ = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong>'), X_ = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), J_ = /* @__PURE__ */ T('<div class="foot svelte-g686va" role="status"><!></div>'), Z_ = /* @__PURE__ */ T('<img class="large svelte-g686va" alt=""/>'), Q_ = /* @__PURE__ */ T('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function $_(n, t) {
  Ot(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ ee((() => {
    const ue = new URLSearchParams(location.search).get("list");
    return uo.find((de) => de.list === ue) ?? uo[0];
  })()), o = /* @__PURE__ */ ee([]), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null), c = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(""), d = null, h = /* @__PURE__ */ ee(null), v = 0, g = /* @__PURE__ */ ee(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, m = /* @__PURE__ */ ee(!1), b = /* @__PURE__ */ ee(!1), k = /* @__PURE__ */ ee([]), M = /* @__PURE__ */ ee(""), z = /* @__PURE__ */ ee(
    null
    // `{x, y, s}`
  );
  const N = /* @__PURE__ */ q(() => e(b) || e(s).list === "rules");
  async function B(ue = !1) {
    if (ue && (e(c) || !e(l))) return;
    const de = ue ? v : ++v;
    w(c, !0), w(u, "");
    try {
      const Me = await Kt.out({ list: e(s).list, ...ue ? e(l) : {} });
      if (de !== v) return;
      w(o, ue ? [...e(o), ...Me.photos] : Me.photos), w(l, Me.next), Me.counts && w(i, Me.counts);
    } catch (Me) {
      de === v && w(u, Me.message, !0);
    } finally {
      de === v && w(c, !1);
    }
  }
  function R(ue) {
    history.replaceState(null, "", ue === uo[0] ? "/out" : `/out?list=${ue.list}`), w(s, ue), w(o, []), w(l, null), d = null, w(k, []), j(), scrollTo(0, 0), B();
  }
  async function E(ue, de) {
    j();
    const Me = ue.shiftKey ? d : null;
    if (e(N)) {
      w(k, P_(e(k), Nc(e(o), de, Me))), d = de;
      return;
    }
    const Te = Me === null ? !e(o)[de].hidden : e(o)[Me].hidden, ct = Nc(e(o), de, Me);
    d = de;
    try {
      const ut = await Kt.hide(ct, Te);
      w(o, z_(e(o), ut.photos, ut.hidden)), w(i, { ...e(i), marked: ut.marked }), w(u, "");
    } catch (ut) {
      w(u, ut.message, !0);
    }
  }
  async function O(ue) {
    try {
      await navigator.clipboard.writeText(ue.join(`
`)), w(M, ue.length === 1 ? "ID copied" : `${wt(ue.length)} IDs copied`, !0), setTimeout(() => w(M, ""), 2e3);
    } catch (de) {
      w(u, de.message, !0);
    }
  }
  function C(ue) {
    w(b, ue, !0), w(k, []), d = null;
  }
  function S() {
    w(m, !1), j();
  }
  function L(ue, de) {
    if (ue.pointerType !== "mouse" || de.hidden && !e(m) || !de.th) return;
    const Me = ue.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const Te = Me.right + 540 < document.documentElement.clientWidth;
        w(g, {
          src: Ic(de, { large: !0, show: e(m) }),
          x: Te ? Me.right + 10 : Math.max(10, Me.left - 530),
          y: Math.max(10, Math.min(Me.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function j() {
    clearTimeout(x), w(g, null);
  }
  dn(() => (document.title = "Triaged out", B(), j)), Pt(() => {
    if (e(o), !e(h) || !e(l)) return;
    const ue = new IntersectionObserver(([de]) => de.isIntersecting && B(!0), { rootMargin: "1200px" });
    return ue.observe(e(h)), () => ue.disconnect();
  });
  var W = Q_();
  zt("scroll", sn, j), zt("blur", sn, S), zt("visibilitychange", uu, () => document.hidden && S());
  var K = Qe(W);
  Wo(K, { title: "Triaged out" });
  var ge = p(K, 2), te = f(ge), se = f(te);
  kt(se, 17, () => uo, (ue) => ue.list, (ue, de) => {
    var Me = L_(), Te = f(Me), ct = p(Te);
    {
      var ut = (Tt) => {
        var $ = C_(), ae = f($);
        D((Ae) => F(ae, Ae), [() => wt(e(i)[e(de).list])]), y(Tt, $);
      };
      G(ct, (Tt) => {
        e(i) && Tt(ut);
      });
    }
    D(() => {
      ce(Me, "aria-pressed", e(de) === e(s)), F(Te, e(de).title);
    }), X("click", Me, () => R(e(de))), y(ue, Me);
  });
  var ie = p(se, 2), me = f(ie);
  {
    var U = (ue) => {
      var de = N_();
      D(() => ce(de, "aria-pressed", e(b))), X("click", de, () => C(!e(b))), y(ue, de);
    };
    G(me, (ue) => {
      e(s).list !== "rules" && ue(U);
    });
  }
  var V = p(me, 2), Q = f(V), Z = p(te, 2), we = f(Z), Pe = p(we);
  {
    var be = (ue) => {
      var de = an();
      D((Me) => F(de, `Another ${Me ?? ""} have no preview to show.`), [() => wt(e(i).no_preview)]), y(ue, de);
    };
    G(Pe, (ue) => {
      e(s).list === "rules" && e(i)?.no_preview && ue(be);
    });
  }
  var xe = p(Z, 2);
  {
    var Re = (ue) => {
      var de = I_();
      y(ue, de);
    }, Ge = (ue) => {
      var de = D_();
      y(ue, de);
    };
    G(xe, (ue) => {
      e(N) ? ue(Re) : e(s).list === "picked" && ue(Ge, 1);
    });
  }
  var ve = p(xe, 2);
  {
    var Ce = (ue) => {
      var de = F_();
      y(ue, de);
    };
    G(ve, (ue) => {
      e(m) && ue(Ce);
    });
  }
  var re = p(ve, 2);
  {
    var _e = (ue) => {
      var de = j_(), Me = f(de);
      D(() => F(Me, `That did not work: ${e(u) ?? ""}`)), y(ue, de);
    };
    G(re, (ue) => {
      e(u) && ue(_e);
    });
  }
  var Ke = p(re, 2);
  kt(Ke, 23, () => e(o), (ue) => ue.s, (ue, de, Me) => {
    var Te = W_();
    let ct, ut;
    var Tt = f(Te);
    {
      var $ = (Fe) => {
        var Y = B_(), he = p(f(Y), 2);
        {
          var Ie = (Ue) => {
            var Ze = an("Hidden from Claude");
            y(Ue, Ze);
          };
          G(he, (Ue) => {
            e(s).list !== "rules" && Ue(Ie);
          });
        }
        y(Fe, Y);
      }, ae = (Fe) => {
        var Y = q_(), he = Qe(Y), Ie = p(he, 2);
        {
          var Ue = (Ze) => {
            var He = H_();
            y(Ze, He);
          };
          G(Ie, (Ze) => {
            e(de).hidden && e(s).list !== "rules" && Ze(Ue);
          });
        }
        D((Ze) => ce(he, "src", Ze), [() => Ic(e(de), { show: e(m) })]), y(Fe, Y);
      }, Ae = (Fe) => {
        var Y = Y_(), he = f(Y);
        D(() => F(he, e(de).name ?? "No preview")), y(Fe, Y);
      };
      G(Tt, (Fe) => {
        e(de).hidden && !e(m) ? Fe($) : e(de).th ? Fe(ae, 1) : Fe(Ae, -1);
      });
    }
    var Le = p(Tt, 2);
    {
      var at = (Fe) => {
        var Y = U_(), he = f(Y);
        D((Ie) => F(he, Ie), [() => Dc(e(de))]), y(Fe, Y);
      }, ft = /* @__PURE__ */ q(() => Dc(e(de)));
      G(Le, (Fe) => {
        e(ft) && Fe(at);
      });
    }
    D(
      (Fe, Y, he) => {
        ct = Xe(Te, 1, "photo svelte-g686va", null, ct, Fe), ce(Te, "aria-pressed", Y), ce(Te, "aria-label", `${e(de).name ?? "Unnamed" ?? ""}${e(de).hidden ? ", hidden from Claude" : ""}`), ce(Te, "title", e(de).name), ut = Ht(Te, "", ut, he);
      },
      [
        () => ({
          hidden: e(de).hidden,
          selected: e(k).includes(e(de).s)
        }),
        () => e(N) ? e(k).includes(e(de).s) : e(de).hidden,
        () => ({
          "--shape": O_(e(de)),
          "background-image": e(de).hidden && !e(m) && e(de).th ? `url(${li(e(de).th)})` : null
        })
      ]
    ), X("click", Te, (Fe) => E(Fe, e(Me))), zt("pointerenter", Te, (Fe) => L(Fe, e(de))), zt("pointerleave", Te, j), X("contextmenu", Te, (Fe) => {
      Fe.preventDefault(), j(), w(z, { x: Fe.clientX, y: Fe.clientY, s: e(de).s });
    }), y(ue, Te);
  });
  var st = p(Ke, 2);
  {
    var Se = (ue) => {
      var de = K_();
      y(ue, de);
    }, Ee = (ue) => {
      var de = G_(), Me = f(de);
      D(() => F(Me, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(ue, de);
    };
    G(st, (ue) => {
      e(c) ? ue(Se) : !e(o).length && !e(u) && ue(Ee, 1);
    });
  }
  var Je = p(st, 2);
  Rn(Je, (ue) => w(h, ue), () => e(h));
  var qe = p(ge, 2);
  {
    var tt = (ue) => {
      var de = Bn(), Me = Qe(de);
      Is(Me, () => e(z), (Te) => {
        {
          let ct = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ut) => () => O([ut]))(e(z).s)
            }
          ]);
          oi(Te, {
            get x() {
              return e(z).x;
            },
            get y() {
              return e(z).y;
            },
            get items() {
              return e(ct);
            },
            onclose: () => w(z, null)
          });
        }
      }), y(ue, de);
    };
    G(qe, (ue) => {
      e(z) && ue(tt);
    });
  }
  var it = p(qe, 2);
  {
    var xt = (ue) => {
      var de = J_(), Me = f(de);
      {
        var Te = (ut) => {
          var Tt = V_(), $ = f(Tt);
          D(() => F($, e(M))), y(ut, Tt);
        }, ct = (ut) => {
          var Tt = X_(), $ = Qe(Tt), ae = f($), Ae = p($, 2), Le = f(Ae), at = p(Ae, 2);
          D(
            (ft) => {
              F(ae, `${ft ?? ""} selected`), F(Le, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => wt(e(k).length)]
          ), X("click", Ae, () => O(e(k))), X("click", at, () => w(k, [])), y(ut, Tt);
        };
        G(Me, (ut) => {
          e(M) ? ut(Te) : ut(ct, -1);
        });
      }
      y(ue, de);
    };
    G(it, (ue) => {
      (e(k).length || e(M)) && ue(xt);
    });
  }
  var Ne = p(it, 2);
  {
    var Ye = (ue) => {
      var de = Z_();
      let Me;
      D(() => {
        ce(de, "src", e(g).src), Me = Ht(de, "", Me, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), y(ue, de);
    };
    G(Ne, (ue) => {
      e(g) && ue(Ye);
    });
  }
  D(() => {
    ce(V, "aria-pressed", e(m)), F(Q, e(m) ? "Blur hidden photos" : "Show hidden photos"), F(we, `${e(s).about ?? ""} `);
  }), X("click", V, () => e(m) ? S() : w(m, !0)), y(n, W), Ct();
}
It(["click", "contextmenu"]);
var ew = /* @__PURE__ */ T('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), tw = /* @__PURE__ */ T('<img class="whole svelte-1v0n1ex" alt=""/>'), nw = /* @__PURE__ */ T('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function fd(n, t) {
  Ot(t, !0);
  let a = ne(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ne(t, "onpress", 3, () => {
  }), s = ne(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ ee(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(x, m) {
    if (x.pointerType !== "mouse") return;
    const b = x.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const k = b.right + 340 < document.documentElement.clientWidth;
        w(
          l,
          {
            s: m.s,
            x: k ? b.right + 10 : b.left - 330,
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
  var d = nw();
  zt("scroll", sn, u);
  var h = Qe(d);
  kt(h, 23, () => t.faces, (x) => x.id, (x, m, b) => {
    var k = ew();
    let M;
    var z = f(k);
    D(
      (N, B, R) => {
        ce(k, "aria-pressed", N), ce(k, "aria-label", `Face ${e(b) + 1}${B ?? ""}`), M = Xe(k, 1, "svelte-1v0n1ex", null, M, R), ce(z, "src", `/f/${e(m).id ?? ""}`);
      },
      [
        () => a().has(e(m).id),
        () => a().has(e(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(m).id) })
      ]
    ), X("click", k, () => r()(e(m))), zt("pointerenter", k, (N) => c(N, e(m))), zt("pointerleave", k, u), y(x, k);
  });
  var v = p(h, 2);
  {
    var g = (x) => {
      var m = tw();
      let b;
      D(
        (k) => {
          ce(m, "src", k), b = Ht(m, "", b, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => qr(e(l).s)]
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
function aw(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const sr = (n) => n.trim().split(/\s+/).join(" ");
function rw(n, t, a, r) {
  return r.size ? { action: "name", name: sr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: sr(n), grp: t.grp };
}
const sw = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function ow(n) {
  return sw.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function vd(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var lw = /* @__PURE__ */ T('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), iw = /* @__PURE__ */ T('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), cw = /* @__PURE__ */ T('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function jc(n, t) {
  Ot(t, !0);
  let a = ne(t, "busy", 3, !1), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ ee(Ft(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      w(s, null), w(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      w(s, (await Kt.faces({ grp: t.group.grp })).faces, !0);
    } catch (R) {
      t.onfail(R);
    }
  }
  function i(R) {
    R.preventDefault(), sr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(rw(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = cw(), u = f(c);
  kt(u, 20, () => t.group.faces.slice(0, 8), (R) => R, (R, E) => {
    var O = lw();
    D(() => ce(O, "src", `/f/${E ?? ""}`)), y(R, O);
  });
  var d = p(u, 2), h = f(d), v = p(h, 2), g = p(d, 2), x = f(g), m = f(x), b = p(x, 2), k = f(b), M = p(b, 2), z = f(M), N = p(g, 2);
  {
    var B = (R) => {
      var E = iw(), O = f(E), C = f(O), S = p(O, 2);
      fd(S, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (L) => w(o, vd(e(o), L.id), !0)
      }), D((L) => F(C, L), [
        () => e(o).size ? `${wt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(R, E);
    };
    G(N, (R) => {
      e(s) && R(B);
    });
  }
  D(
    (R, E) => {
      ce(h, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ce(h, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), v.disabled = R, F(m, `${E ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ce(b, "aria-expanded", e(s) !== null), F(k, e(s) ? "Hide them" : "See them all"), M.disabled = a(), F(z, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !sr(e(r)),
      () => wt(t.group.photos)
    ]
  ), zt("submit", d, i), Ds(h, () => e(r), (R) => w(r, R)), X("click", b, l), X("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Ct();
}
It(["click"]);
var uw = /* @__PURE__ */ T('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), dw = /* @__PURE__ */ T('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), fw = /* @__PURE__ */ T('<p class="svelte-16n09hc">Loading…</p>'), vw = /* @__PURE__ */ T('<p class="svelte-16n09hc"> </p>'), hw = /* @__PURE__ */ T('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), gw = /* @__PURE__ */ T('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), pw = /* @__PURE__ */ T("<button> </button>"), mw = /* @__PURE__ */ T('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), bw = /* @__PURE__ */ T('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), _w = /* @__PURE__ */ T('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function ww(n, t) {
  Ot(t, !0);
  let a = ne(t, "busy", 3, !1), r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(Ft(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ ee(""), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(!1);
  Pt(() => {
    t.version;
    const S = t.person.id;
    let L = !0;
    return Kt.faces({ person: S }).then(
      (j) => {
        if (!L) return;
        w(r, j.faces);
        const W = new Set(e(r).map((K) => K.id));
        w(s, new Set([...e(s)].filter((K) => W.has(K))), !0);
      },
      (j) => L && t.onfail(j)
    ), () => L = !1;
  });
  const c = /* @__PURE__ */ q(() => ow(e(r) ?? [])), u = (S) => w(s, vd(e(s), S.id), !0);
  async function d(S) {
    await t.onanswer(S) && (w(s, /* @__PURE__ */ new Set(), !0), w(o, ""));
  }
  async function h(S) {
    S.preventDefault();
    const L = sr(e(l));
    if (!L || L === t.person.name) return w(i, !1);
    const j = t.people.find((W) => W.id !== t.person.id && W.name.toLowerCase() === L.toLowerCase());
    j && !confirm(`${j.name} is already here. Make ${t.person.name} and ${j.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: L }) && w(i, !1);
  }
  function v() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const g = (S) => t.onanswer({ action: "yes", person: t.person.id, faces: S });
  var x = _w(), m = Qe(x), b = f(m);
  {
    var k = (S) => {
      var L = uw(), j = f(L);
      Wl(j);
      var W = p(j, 2), K = p(W, 2);
      D(() => W.disabled = a()), zt("submit", L, h), Ds(j, () => e(l), (ge) => w(l, ge)), X("click", K, () => w(i, !1)), y(S, L);
    }, M = (S) => {
      var L = dw(), j = Qe(L), W = f(j), K = p(j, 2), ge = f(K), te = p(K, 2), se = p(te, 2);
      D(
        (ie) => {
          F(W, t.person.name), F(ge, `See ${ie ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), se.disabled = a();
        },
        [() => wt(t.person.photos)]
      ), X("click", K, () => location.assign(`/?person=${t.person.id}`)), X("click", te, () => (w(l, t.person.name, !0), w(i, !0))), X("click", se, v), y(S, L);
    };
    G(b, (S) => {
      e(i) ? S(k) : S(M, -1);
    });
  }
  var z = p(m, 2);
  {
    var N = (S) => {
      var L = fw();
      y(S, L);
    }, B = (S) => {
      var L = vw(), j = f(L);
      D(() => F(j, `No faces are ${t.person.name ?? ""}’s any more.`)), y(S, L);
    }, R = (S) => {
      var L = gw(), j = Qe(L);
      kt(j, 21, () => e(c), (ge) => ge.level, (ge, te) => {
        var se = hw(), ie = f(se), me = p(ie), U = f(me);
        D(
          (V) => {
            F(ie, `${e(te).title ?? ""} `), F(U, V);
          },
          [() => wt(e(te).faces.length)]
        ), X("click", se, () => document.getElementById(e(te).level)?.scrollIntoView({ behavior: "smooth" })), y(ge, se);
      });
      var W = p(j, 2), K = f(W);
      D(() => F(K, `Press the ones that are not ${t.person.name ?? ""}.`)), y(S, L);
    };
    G(z, (S) => {
      e(r) === null ? S(N) : e(c).length ? S(R, -1) : S(B, 1);
    });
  }
  var E = p(z, 2);
  kt(E, 17, () => e(c), (S) => S.level, (S, L) => {
    const j = /* @__PURE__ */ q(() => e(L).faces.filter((Q) => !e(s).has(Q.id)).map((Q) => Q.id));
    var W = mw(), K = f(W), ge = f(K), te = f(ge), se = p(ge, 2);
    {
      var ie = (Q) => {
        var Z = pw(), we = f(Z);
        D(() => {
          Z.disabled = a() || !e(j).length, F(we, e(j).length < e(L).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", Z, () => g(e(j))), y(Q, Z);
      };
      G(se, (Q) => {
        e(L).level !== "said" && Q(ie);
      });
    }
    var me = p(K, 2), U = f(me), V = p(me, 2);
    fd(V, {
      get faces() {
        return e(L).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), D(() => {
      ce(W, "id", e(L).level), F(te, e(L).title), F(U, e(L).about);
    }), y(S, W);
  });
  var O = p(E, 2);
  {
    var C = (S) => {
      var L = bw(), j = f(L), W = f(j), K = p(j, 2), ge = f(K), te = p(K, 2), se = p(te, 2), ie = p(se, 2);
      D(
        (me, U) => {
          F(W, me), K.disabled = a(), F(ge, `Not ${t.person.name ?? ""}`), se.disabled = U;
        },
        [
          () => wt(e(s).size),
          () => a() || !sr(e(o))
        ]
      ), zt("submit", L, (me) => {
        me.preventDefault(), sr(e(o)) && d({
          action: "name",
          name: sr(e(o)),
          faces: [...e(s)]
        });
      }), X("click", K, () => d({
        action: "not",
        person: t.person.id,
        faces: [...e(s)]
      })), Ds(te, () => e(o), (me) => w(o, me)), X("click", ie, () => w(s, /* @__PURE__ */ new Set(), !0)), y(S, L);
    };
    G(O, (S) => {
      e(s).size && S(C);
    });
  }
  y(n, x), Ct();
}
It(["click"]);
var yw = /* @__PURE__ */ T("<option></option>"), kw = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert"> </p>'), xw = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Sw = /* @__PURE__ */ T('<p class="svelte-1rro77u">Loading…</p>'), Mw = /* @__PURE__ */ T('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Ew = /* @__PURE__ */ T('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Tw = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Aw = /* @__PURE__ */ T('<span class="blank svelte-1rro77u"></span>'), Rw = /* @__PURE__ */ T('<span class="unsure svelte-1rro77u"> </span>'), Pw = /* @__PURE__ */ T('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), zw = /* @__PURE__ */ T('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Ow = /* @__PURE__ */ T('<div class="end svelte-1rro77u"><button> </button></div>'), Cw = /* @__PURE__ */ T('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Lw = /* @__PURE__ */ T("<button>Show more</button>"), Nw = /* @__PURE__ */ T("<button> </button>"), Iw = /* @__PURE__ */ T('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Dw = /* @__PURE__ */ T('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Fw(n, t) {
  Ot(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(""), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(Ft(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ ee(Ft(Fc)), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(!1);
  const h = /* @__PURE__ */ q(() => e(r)?.people.find((te) => te.id === e(i)) ?? null), v = /* @__PURE__ */ q(() => aw(e(r)?.groups ?? [])), g = /* @__PURE__ */ q(() => e(u) ? [...e(v).likely, ...e(v).others] : e(v).likely), x = (te) => w(s, te.message, !0);
  let m = 0;
  async function b() {
    clearTimeout(m);
    try {
      w(r, await Kt.people()), iu(l);
    } catch (te) {
      x(te);
    }
    e(r)?.matching && (m = setTimeout(b, 1200));
  }
  async function k(te) {
    if (e(o)) return !1;
    w(o, !0), w(s, "");
    try {
      const { person: se } = await Kt.name(te);
      return await b(), te.action === "rename" && M(se, !0), !0;
    } catch (se) {
      return x(se), !1;
    } finally {
      w(o, !1);
    }
  }
  function M(te, se = !1) {
    const ie = te ? `/people?who=${te}` : "/people";
    se ? history.replaceState(null, "", ie) : history.pushState(null, "", ie), w(i, te, !0), scrollTo(0, 0);
  }
  dn(() => (b(), () => clearTimeout(m))), Pt(() => {
    document.title = e(h) ? `${e(h).name} · People` : "People";
  });
  var z = Dw();
  zt("popstate", sn, () => w(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var N = Qe(z);
  Wo(N, { title: "People" });
  var B = p(N, 2);
  kt(B, 21, () => e(r)?.people ?? [], (te) => te.id, (te, se) => {
    var ie = yw(), me = {};
    D(() => {
      me !== (me = e(se).name) && (ie.value = (ie.__value = e(se).name) ?? "");
    }), y(te, ie);
  });
  var R = p(B, 2), E = f(R);
  {
    var O = (te) => {
      var se = kw(), ie = f(se);
      D(() => F(ie, `That did not work: ${e(s) ?? ""}`)), y(te, se);
    };
    G(E, (te) => {
      e(s) && te(O);
    });
  }
  var C = p(E, 2);
  {
    var S = (te) => {
      var se = xw();
      y(te, se);
    };
    G(C, (te) => {
      e(r)?.failed && te(S);
    });
  }
  var L = p(C, 2);
  {
    var j = (te) => {
      var se = Bn(), ie = Qe(se);
      {
        var me = (U) => {
          var V = Sw();
          y(U, V);
        };
        G(ie, (U) => {
          e(s) || U(me);
        });
      }
      y(te, se);
    }, W = (te) => {
      var se = Mw();
      y(te, se);
    }, K = (te) => {
      var se = Ew(), ie = Qe(se), me = p(ie, 2);
      Is(me, () => e(h).id, (U) => {
        ww(U, {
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
          onanswer: k,
          onfail: x
        });
      }), X("click", ie, () => M(null)), y(te, se);
    }, ge = (te) => {
      var se = Iw(), ie = Qe(se);
      {
        var me = (Se) => {
          var Ee = zw();
          kt(Ee, 21, () => e(r).people, (Je) => Je.id, (Je, qe) => {
            var tt = Pw(), it = f(tt);
            {
              var xt = (ut) => {
                var Tt = Tw();
                D(() => ce(Tt, "src", `/f/${e(qe).face ?? ""}`)), y(ut, Tt);
              }, Ne = (ut) => {
                var Tt = Aw();
                y(ut, Tt);
              };
              G(it, (ut) => {
                e(qe).face ? ut(xt) : ut(Ne, -1);
              });
            }
            var Ye = p(it, 2), ue = f(Ye), de = p(Ye, 2), Me = f(de), Te = p(de, 2);
            {
              var ct = (ut) => {
                var Tt = Rw(), $ = f(Tt);
                D((ae) => F($, `${ae ?? ""} to check`), [() => wt(e(qe).unsure)]), y(ut, Tt);
              };
              G(Te, (ut) => {
                e(qe).unsure && ut(ct);
              });
            }
            D(
              (ut) => {
                F(ue, e(qe).name), F(Me, `${ut ?? ""} ${e(qe).photos === 1 ? "photo" : "photos"}`);
              },
              [() => wt(e(qe).photos)]
            ), X("click", tt, () => M(e(qe).id)), y(Je, tt);
          }), y(Se, Ee);
        };
        G(ie, (Se) => {
          e(r).people.length && Se(me);
        });
      }
      var U = p(ie, 2);
      {
        var V = (Se) => {
          var Ee = Cw(), Je = p(f(Ee), 4);
          kt(Je, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (it) => it.grp, (it, xt) => {
            jc(it, {
              get group() {
                return e(xt);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var qe = p(Je, 2);
          {
            var tt = (it) => {
              var xt = Ow(), Ne = f(xt), Ye = f(Ne);
              D((ue) => F(Ye, `Show all ${ue ?? ""}`), [() => wt(e(v).pets.length)]), X("click", Ne, () => w(d, !0)), y(it, xt);
            };
            G(qe, (it) => {
              e(v).pets.length > a && !e(d) && it(tt);
            });
          }
          y(Se, Ee);
        };
        G(U, (Se) => {
          e(v).pets.length && Se(V);
        });
      }
      var Q = p(U, 2), Z = f(Q), we = f(Z), Pe = p(Z, 2), be = f(Pe);
      {
        var xe = (Se) => {
          var Ee = an("Finding more photos of the people you named…");
          y(Se, Ee);
        }, Re = (Se) => {
          var Ee = an();
          D((Je) => F(Ee, `${Je ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => wt(e(v).likely.length)]), y(Se, Ee);
        }, Ge = (Se) => {
          var Ee = an("Everybody you seem to know has a name.");
          y(Se, Ee);
        };
        G(be, (Se) => {
          e(r).matching ? Se(xe) : e(v).likely.length ? Se(Re, 1) : Se(Ge, -1);
        });
      }
      var ve = p(Pe, 2);
      kt(ve, 17, () => e(g).slice(0, e(c)), (Se) => Se.grp, (Se, Ee) => {
        jc(Se, {
          get group() {
            return e(Ee);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Ce = p(ve, 2), re = f(Ce);
      {
        var _e = (Se) => {
          var Ee = Lw();
          X("click", Ee, () => w(c, e(c) + Fc)), y(Se, Ee);
        };
        G(re, (Se) => {
          e(g).length > e(c) && Se(_e);
        });
      }
      var Ke = p(re, 2);
      {
        var st = (Se) => {
          var Ee = Nw(), Je = f(Ee);
          D((qe) => F(Je, `Include ${qe ?? ""} who look like strangers`), [() => wt(e(v).others.length)]), X("click", Ee, () => w(u, !0)), y(Se, Ee);
        };
        G(Ke, (Se) => {
          e(v).others.length && !e(u) && Se(st);
        });
      }
      D(() => F(we, e(r).people.length ? "Who else is here" : "Who is here")), y(te, se);
    };
    G(L, (te) => {
      e(r) === null ? te(j) : e(r).ready ? e(h) ? te(K, 2) : te(ge, -1) : te(W, 1);
    });
  }
  y(n, z), Ct();
}
It(["click"]);
bh();
ai();
const jw = { "/add": pg, "/people": Fw, "/out": $_ };
Hf(jw[location.pathname] ?? R_, { target: document.getElementById("app") });
